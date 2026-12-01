#!/usr/bin/env node
/**
 * Zetamaths — Lanceur d'application locale (zéro dépendance)
 * Démarre un serveur HTTP local ultra-léger et ouvre l'application dans une fenêtre dédiée.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = __dirname;
const HOST = '127.0.0.1';
const BASE_PORT = Number(process.env.PORT) || 4173;
const NO_OPEN = process.argv.includes('--no-open');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8'
};

function createServer() {
  return http.createServer((req, res) => {
    const rawPath = (req.url || '/').split('?')[0];
    const cleanRel = decodeURIComponent(rawPath === '/' ? '/index.html' : rawPath);
    const resolved = path.resolve(ROOT, '.' + cleanRel);

    if (!resolved.startsWith(ROOT)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Accès refusé');
      return;
    }

    fs.stat(resolved, (err, stat) => {
      if (err || !stat.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Fichier introuvable');
        return;
      }
      const ext = path.extname(resolved).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(resolved).pipe(res);
    });
  });
}

function tryOpenAppWindow(url) {
  const platform = process.platform;
  const trySpawn = (cmd, args) => {
    try {
      const child = spawn(cmd, args, { detached: true, stdio: 'ignore' });
      child.unref();
      return true;
    } catch (e) {
      return false;
    }
  };

  if (platform === 'win32') {
    const candidates = [
      path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(process.env.PROGRAMFILES || 'C:\\Program Files', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(process.env.PROGRAMFILES || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe')
    ];
    for (const exe of candidates) {
      if (exe && fs.existsSync(exe) && trySpawn(exe, ['--app=' + url])) return;
    }
    trySpawn('cmd', ['/c', 'start', '', url]);
    return;
  }

  if (platform === 'darwin') {
    const macBrowsers = [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'
    ];
    for (const exe of macBrowsers) {
      if (fs.existsSync(exe) && trySpawn(exe, ['--app=' + url])) return;
    }
    trySpawn('open', [url]);
    return;
  }

  // Linux
  for (const bin of ['google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge']) {
    if (trySpawn(bin, ['--app=' + url])) return;
  }
  trySpawn('xdg-open', [url]);
}

function startListening(port, attemptsLeft) {
  const server = createServer();
  server.on('error', err => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      startListening(port + 1, attemptsLeft - 1);
    } else {
      console.error('Erreur serveur:', err.message);
      process.exit(1);
    }
  });
  server.listen(port, HOST, () => {
    const url = `http://${HOST}:${port}/`;
    console.log('');
    console.log('  Zetamaths');
    console.log('  Application prête sur : ' + url);
    console.log('  (Laissez cette fenêtre ouverte pendant votre séance, Ctrl+C pour fermer)');
    console.log('');
    if (!NO_OPEN) tryOpenAppWindow(url);
  });
}

startListening(BASE_PORT, 15);
