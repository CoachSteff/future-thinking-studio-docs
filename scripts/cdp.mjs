// A tiny Chrome DevTools Protocol driver for taking the guide's screenshots.
// No dependencies: it starts Google Chrome headless and talks to it over Node's built-in WebSocket.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Set CHROME_PORT when this Chrome does not write DevToolsActivePort (newer headless builds) or to keep off a port in use.
const PORT = process.env.CHROME_PORT ?? '0';

export async function launch({ width = 1280, height = 800, scale = 1.5 } = {}) {
  const profile = mkdtempSync(join(tmpdir(), 'fts-shots-'));
  const proc = spawn(CHROME, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--lang=en-GB',
    '--force-prefers-reduced-motion',
    `--window-size=${width},${height}`,
    'about:blank',
  ], { stdio: 'ignore' });

  let port = PORT;
  if (port === '0') {
    const portFile = join(profile, 'DevToolsActivePort');
    for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
    port = readFileSync(portFile, 'utf8').split('\n')[0];
  } else {
    for (let i = 0; i < 100; i++) {
      if (await fetch(`http://127.0.0.1:${port}/json/version`).then((r) => r.ok, () => false)) break;
      await sleep(100);
    }
  }
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const page = targets.find((t) => t.type === 'page');

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      pending.set(n, { resolve, reject });
      ws.send(JSON.stringify({ id: n, method, params }));
    });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });

  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(`${r.exceptionDetails.text}: ${expression.slice(0, 120)}`);
    return r.result.value;
  };

  // Finds an element by CSS selector, or by visible text / aria-label with "text=...", and returns its centre.
  const locate = async (target, nth = 0) => {
    const rect = await evaluate(`(() => {
      const t = ${JSON.stringify(target)};
      let els;
      if (t.startsWith('text=')) {
        const want = t.slice(5);
        els = [...document.querySelectorAll('button, a, [role=menuitem], [role=tab], label, text, summary, li, h2, h3, span, div, p, option')]
          .filter((e) => (e.getAttribute('aria-label') ?? '').trim() === want || (e.textContent ?? '').trim() === want || (e.getAttribute('title') ?? '').trim() === want)
          .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
      } else els = [...document.querySelectorAll(t)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
      const e = els[${nth}];
      if (!e) return null;
      e.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
      const r = e.getBoundingClientRect();
      return { x: r.x, y: r.y, w: r.width, h: r.height };
    })()`);
    if (!rect) throw new Error(`Not found: ${target}`);
    return rect;
  };

  const mouse = async (type, x, y, clickCount = 1, button = 'left') =>
    send('Input.dispatchMouseEvent', { type, x, y, button, clickCount, buttons: type === 'mouseReleased' ? 0 : 1 });

  const api = {
    send,
    evaluate,
    locate,
    sleep,
    async goto(url, wait = 900) {
      await send('Page.navigate', { url });
      await sleep(wait);
    },
    async clickAt(x, y, clickCount = 1) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      for (let c = 1; c <= clickCount; c++) {
        await mouse('mousePressed', x, y, c);
        await mouse('mouseReleased', x, y, c);
      }
      await sleep(250);
    },
    async click(target, { nth = 0, dx = 0.5, dy = 0.5, count = 1 } = {}) {
      const r = await locate(target, nth);
      await api.clickAt(r.x + r.w * dx, r.y + r.h * dy, count);
    },
    async drag(from, to, steps = 12) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: from.x, y: from.y });
      await mouse('mousePressed', from.x, from.y);
      for (let i = 1; i <= steps; i++) {
        const x = from.x + ((to.x - from.x) * i) / steps;
        const y = from.y + ((to.y - from.y) * i) / steps;
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'left', buttons: 1 });
        await sleep(16);
      }
      await mouse('mouseReleased', to.x, to.y);
      await sleep(250);
    },
    async key(key, code = key, modifiers = 0) {
      const text = key.length === 1 ? key : undefined;
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, modifiers, text, windowsVirtualKeyCode: VK[key] });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, modifiers, windowsVirtualKeyCode: VK[key] });
      await sleep(200);
    },
    async type(text) {
      await send('Input.insertText', { text });
      await sleep(200);
    },
    async shot(file, clip) {
      const params = { format: 'png', captureBeyondViewport: false };
      if (clip) params.clip = { ...clip, scale: 1 };
      const { data } = await send('Page.captureScreenshot', params);
      writeFileSync(file, Buffer.from(data, 'base64'));
    },
    async close() {
      ws.close();
      proc.kill();
      await sleep(300);
      rmSync(profile, { recursive: true, force: true });
    },
  };
  return api;
}

const VK = { Escape: 27, Enter: 13, ArrowRight: 39, ArrowLeft: 37, ArrowUp: 38, ArrowDown: 40, ' ': 32, Delete: 46, Backspace: 8, Tab: 9 };
