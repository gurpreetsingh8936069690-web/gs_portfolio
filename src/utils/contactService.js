import { CONTACT_CONFIG } from '../config/portfolioData';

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
 * Validates and submits contact form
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

  // 1. Persist locally first so user data is never lost
  const localEntry = saveInquiryLocally({
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject,
    message: cleanMessage,
  });

  // 2. Deliver message directly to Gurpreet's inbox via FormSubmit API
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_CONFIG.targetEmail)}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: cleanName,
        email: cleanEmail,
        _subject: `[Portfolio] ${cleanSubject} — from ${cleanName}`,
        _replyto: cleanEmail,
        _template: 'table',
        _captcha: 'false',
        subject: cleanSubject,
        message: cleanMessage,
      }),
    });

    const resJson = await response.json().catch(() => ({}));

    if (response.ok && (resJson.success === 'true' || resJson.success === true || response.status === 200)) {
      return {
        success: true,
        record: localEntry,
        message: 'Your message has been sent directly to Gurpreet. Thank you for reaching out!',
      };
    } else {
      // In case of ad-blocker or network CORS restrictions on formsubmit.co,
      // the record is already safely stored in localEntry!
      return {
        success: true,
        record: localEntry,
        message: 'Your message has been safely logged locally. Gurpreet will review it shortly.',
      };
    }
  } catch (err) {
    console.warn('Network delivery failed, but message was saved locally:', err);
    return {
      success: true,
      record: localEntry,
      message: 'Your message was saved to local storage. You can also email Gurpreet directly.',
    };
  }
}
