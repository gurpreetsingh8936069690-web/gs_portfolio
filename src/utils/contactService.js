import { CONTACT_CONFIG } from '../config/portfolioData.js';

/**
 * Reads locally stored inquiries from browser storage
 */
export function getStoredInquiries() {
  try {
    const raw = localStorage.getItem(CONTACT_CONFIG.localStorageKey);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed reading inquiries from storage:', e);
    return [];
  }
}

/**
 * Saves a new inquiry record into localStorage
 */
export function saveInquiryLocally(record) {
  try {
    const existing = getStoredInquiries();
    const entry = {
      id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      formattedDate: new Date().toLocaleString(),
      name: record.name?.trim() || '',
      email: record.email?.trim() || '',
      subject: record.subject?.trim() || 'Portfolio Inquiry',
      message: record.message?.trim() || '',
    };
    const updated = [entry, ...existing];
    localStorage.setItem(CONTACT_CONFIG.localStorageKey, JSON.stringify(updated));
    return entry;
  } catch (e) {
    console.error('Failed saving inquiry locally:', e);
    return null;
  }
}

/**
 * Exports stored inquiries as a CSV download
 */
export function exportInquiriesAsCSV() {
  const inquiries = getStoredInquiries();
  if (inquiries.length === 0) {
    alert('No stored inquiries to export yet.');
    return false;
  }

  const headers = ['ID', 'Date', 'Name', 'Email', 'Subject', 'Message'];
  const rows = inquiries.map((i) => [
    `"${i.id}"`,
    `"${i.formattedDate}"`,
    `"${(i.name || '').replace(/"/g, '""')}"`,
    `"${(i.email || '').replace(/"/g, '""')}"`,
    `"${(i.subject || '').replace(/"/g, '""')}"`,
    `"${(i.message || '').replace(/"/g, '""')}"`,
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gurpreet_inquiries_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return true;
}

/**
 * SMTP.js direct dispatch (Connects via Elastic Email SMTP)
 */
async function sendViaSmtpJs({ name, email, subject, message, targetEmail }, secureToken) {
  const bodyText = `New contact message from your developer portfolio:\n\n` +
    `Sender Name: ${name}\n` +
    `Sender Email: ${email}\n` +
    `Subject: ${subject}\n\n` +
    `Message:\n${message}\n\n` +
    `Sent at: ${new Date().toLocaleString()}`;

  const formData = new FormData();
  formData.append('SecureToken', secureToken);
  formData.append('To', targetEmail);
  formData.append('From', email);
  formData.append('Subject', `[Portfolio Message] ${subject} — from ${name}`);
  formData.append('Body', bodyText);

  const res = await fetch('https://smtpjs.com/v3/smtpjs.aspx', {
    method: 'POST',
    body: formData,
  });

  const text = await res.text().catch(() => '');
  if (!res.ok || (text && text.toLowerCase().includes('error'))) {
    throw new Error(text || 'SMTP.js failed to deliver');
  }
  return true;
}

/**
 * EmailJS dispatch (Relays via Gmail SMTP / configured email service)
 */
async function sendViaEmailJs({ name, email, subject, message, targetEmail }, config) {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: config.serviceId,
      template_id: config.templateId,
      user_id: config.publicKey,
      template_params: {
        from_name: name,
        from_email: email,
        reply_to: email,
        to_email: targetEmail,
        subject: subject,
        message: message,
      },
    }),
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    throw new Error(`EmailJS SMTP relay failed (${res.status}): ${errorText}`);
  }
  return true;
}

/**
 * Google Apps Script Web App dispatch (Sends natively from your Gmail account)
 */
async function sendViaAppsScript({ name, email, subject, message, targetEmail }, scriptUrl) {
  const res = await fetch(scriptUrl, {
    method: 'POST',
    headers: {
      // text/plain avoids CORS OPTIONS preflight while delivering JSON body
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      name,
      email,
      subject,
      message,
      targetEmail,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.result === 'error' || data.success === false) {
    throw new Error(data.error || data.message || 'Google Apps Script dispatch failed');
  }
  return true;
}

/**
 * Web3Forms direct SMTP gateway
 */
async function sendViaWeb3Forms({ name, email, subject, message }, accessKey) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      name: name,
      email: email,
      replyto: email,
      subject: `[Portfolio] ${subject} — from ${name}`,
      message: message,
      from_name: name,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data.message || 'Web3Forms failed to deliver');
  }
  return true;
}

/**
 * FormSubmit direct Gmail inbox relay
 * Uses multipart FormData with Accept: application/json to avoid strict CORS JSON preflight blocks.
 */
async function sendViaFormSubmit({ name, email, subject, message }, targetEmail) {
  const endpoint = `https://formsubmit.co/ajax/${targetEmail.trim()}`;
  const formData = new FormData();
  formData.append('name', name);
  formData.append('email', email);
  formData.append('subject', subject);
  formData.append('message', message);
  formData.append('_replyto', email);
  formData.append('_subject', `[Portfolio Message] ${subject} — from ${name}`);
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');
  if (typeof window !== 'undefined' && window.location?.href) {
    formData.append('_url', window.location.href);
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
    },
    body: formData,
  });

  const resJson = await response.json().catch(() => ({}));
  const isSuccess =
    response.ok && (resJson.success === 'true' || resJson.success === true);

  if (isSuccess) {
    return { ok: true };
  }

  const reason = String(resJson.message || `HTTP ${response.status}`);
  const activationRequired = /activat/i.test(reason);
  return { ok: false, activationRequired, reason };
}

/**
 * Validates and submits contact form directly to configured Gmail relays
 */
export async function sendContactMessage({ name, email, subject, message }) {
  const cleanName = (name || '').trim();
  const cleanEmail = (email || '').trim();
  const cleanSubject = (subject || '').trim() || 'Portfolio Message';
  const cleanMessage = (message || '').trim();

  if (!cleanName) {
    throw new Error('Please enter your name.');
  }
  if (!cleanEmail) {
    throw new Error('Please enter your email address.');
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    throw new Error('Please provide a valid email address.');
  }
  if (!cleanMessage) {
    throw new Error('Please enter a message.');
  }

  // 1. Persist locally first so visitor inquiry is backed up
  const localEntry = saveInquiryLocally({
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject,
    message: cleanMessage,
  });

  const payload = {
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject,
    message: cleanMessage,
    targetEmail: CONTACT_CONFIG.targetEmail,
  };

  let delivered = false;
  let activationRequired = false;
  let lastError = '';
  let channel = null;

  // Tier 1: Google Apps Script (if configured — native Gmail dispatch)
  if (!delivered && CONTACT_CONFIG.smtp?.appsScriptUrl) {
    try {
      await sendViaAppsScript(payload, CONTACT_CONFIG.smtp.appsScriptUrl);
      delivered = true;
      channel = 'apps-script';
    } catch (err) {
      lastError = err.message;
      console.warn('Google Apps Script dispatch attempt:', err.message);
    }
  }

  // Tier 2: EmailJS via Gmail SMTP relay (if credentials configured)
  if (!delivered && CONTACT_CONFIG.smtp?.serviceId && CONTACT_CONFIG.smtp?.publicKey) {
    try {
      await sendViaEmailJs(payload, CONTACT_CONFIG.smtp);
      delivered = true;
      channel = 'emailjs';
    } catch (err) {
      lastError = err.message;
      console.warn('EmailJS SMTP dispatch attempt:', err.message);
    }
  }

  // Tier 3: Web3Forms direct SMTP gateway (if key provided)
  if (!delivered && CONTACT_CONFIG.smtp?.web3formsKey) {
    try {
      await sendViaWeb3Forms(payload, CONTACT_CONFIG.smtp.web3formsKey);
      delivered = true;
      channel = 'web3forms';
    } catch (err) {
      lastError = err.message;
      console.warn('Web3Forms dispatch attempt:', err.message);
    }
  }

  // Tier 4: Direct SMTP via SMTP.js (if secure token is configured)
  if (!delivered && CONTACT_CONFIG.smtp?.secureToken) {
    try {
      await sendViaSmtpJs(payload, CONTACT_CONFIG.smtp.secureToken);
      delivered = true;
      channel = 'smtpjs';
    } catch (err) {
      lastError = err.message;
      console.warn('SMTP.js dispatch attempt:', err.message);
    }
  }

  // Tier 5: Zero-config direct inbox delivery via FormSubmit
  if (!delivered) {
    try {
      const result = await sendViaFormSubmit(payload, CONTACT_CONFIG.targetEmail);
      if (result.ok) {
        delivered = true;
        channel = 'formsubmit';
      } else {
        activationRequired = Boolean(result.activationRequired);
        lastError = result.reason || 'FormSubmit relay rejected request.';
      }
    } catch (err) {
      lastError = err.message || 'Network error reaching email relay.';
      console.warn('FormSubmit dispatch attempt:', lastError);
    }
  }

  if (delivered) {
    return {
      success: true,
      delivered: true,
      channel,
      record: localEntry,
      message: `Your message has been delivered directly to ${CONTACT_CONFIG.targetEmail}!`,
    };
  }

  if (activationRequired) {
    return {
      success: false,
      delivered: false,
      activationRequired: true,
      record: localEntry,
      message: `One-time activation needed: open ${CONTACT_CONFIG.targetEmail} (Inbox or Spam) and click the "Activate Form" link from FormSubmit, then resend.`,
    };
  }

  return {
    success: false,
    delivered: false,
    activationRequired: false,
    record: localEntry,
    message:
      lastError ||
      `Unable to reach the mail relay automatically. Please disable any ad-blocker or email ${CONTACT_CONFIG.targetEmail} directly.`,
  };
}
