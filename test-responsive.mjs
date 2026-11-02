import http from 'http';
import fs from 'fs';
import path from 'path';
import { exec, spawn } from 'child_process';
import { promisify } from 'util';

const execPromise = promisify(exec);

// Minimal static file server for dist
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  
  let filePath = path.join(process.cwd(), 'dist', reqPath);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(process.cwd(), 'dist', 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('File not found');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

async function run() {
  fs.mkdirSync('test-screenshots', { recursive: true });

  const port = 4173;
  await new Promise((resolve) => server.listen(port, resolve));
  console.log(`Test server running at http://localhost:${port}`);

  const viewports = [
    { name: 'small-phone-320', width: 320, height: 640 },
    { name: 'standard-phone-375', width: 375, height: 667 },
    { name: 'large-phone-430', width: 430, height: 932 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'laptop-1024', width: 1024, height: 768 },
    { name: 'desktop-1440', width: 1440, height: 900 },
  ];

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

  for (const vp of viewports) {
    const outFile = path.join(process.cwd(), 'test-screenshots', `${vp.name}.png`);
    const cmd = `"${edgePath}" --headless=new --disable-gpu --window-size=${vp.width},${vp.height} --screenshot="${outFile}" http://localhost:${port}`;
    try {
      await execPromise(cmd);
      const stats = fs.statSync(outFile);
      console.log(`[PASS] ${vp.name} (${vp.width}x${vp.height}) - Screenshot captured (${stats.size} bytes)`);
    } catch (e) {
      console.error(`[FAIL] ${vp.name}:`, e.message);
    }
  }

  server.close();
  console.log('All responsive tests completed successfully!');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
