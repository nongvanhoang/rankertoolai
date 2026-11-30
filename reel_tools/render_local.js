// Chụp từng khung 1 trang HTML 1080x1920 bằng Chrome trên máy → MP4 câm (không cần dịch vụ ngoài).
//   node render_local.js <index.html> <out.mp4> [fps=30] [thời lượng]
// Trang có window.__seek(t) (async) dùng hàm đó; trang HyperFrames (window.__timelines.main + data-start/duration) cũng chạy được.
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const { pathToFileURL } = require('url');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
async function render(html, out, fps = 30, dai) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'rl_')), port = 9400 + Math.floor(Math.random() * 400);
  const ch = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files', '--mute-audio', '--window-size=1080,1920', 'about:blank'], { stdio: 'ignore' });
  let ws;
  try {
    let tab; for (let i = 0; i < 60 && !tab; i++) { await new Promise((r) => setTimeout(r, 500)); try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); } catch (_) { /* chờ Chrome */ } }
    if (!tab) throw new Error('Chrome không mở được');
    ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
    let id = 0; const cho = new Map();
    ws.onmessage = (m) => { const j = JSON.parse(m.data); if (j.id && cho.has(j.id)) { const [ok, no] = cho.get(j.id); cho.delete(j.id); j.error ? no(new Error(j.error.message)) : ok(j.result); } };
    const goi = (method, params = {}) => new Promise((ok, no) => { const i = ++id; cho.set(i, [ok, no]); ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async (expression) => { const r = await goi('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails.exception || r.exceptionDetails).slice(0, 400)); return r.result.value; };
    await goi('Page.enable');
    await goi('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
    await goi('Page.navigate', { url: pathToFileURL(path.resolve(html)).href });
    for (let i = 0; i < 120; i++) { await new Promise((r) => setTimeout(r, 500)); if (await ev('document.readyState==="complete" && !!(window.__seek || (window.__timelines && window.__timelines.main))').catch(() => false)) break; }
    await ev('document.fonts.ready.then(()=>1)');
    // MỞ ĐẦU NGAY (28/11): các khung trước mốc T chụp ở thời điểm T → khung đầu tiên đã đủ câu mở (tiếng không đổi).
    // Trang HyperFrames mặc định T=1.2s; trang tự có __seek thì chỉ bật khi đặt window.__MO_DAU. Đặt window.__MO_DAU=0 để tắt.
    const MO = await ev('window.__MO_DAU != null ? +window.__MO_DAU : (window.__seek ? 0 : 1.2)');
    await ev(`if(!window.__seek){window.__seek=(t)=>{document.querySelectorAll('.clip').forEach(e=>{const a=+e.dataset.start,b=a+ +e.dataset.duration;e.style.visibility=(t>=a&&t<b)?'visible':'hidden'});window.__timelines.main.seek(t)}};1`);
    const D = dai || await ev('window.__D || +(document.querySelector("[data-composition-id]")||{dataset:{duration:0}}).dataset.duration');
    const N = Math.round(D * fps);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-threads', '2', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const xong = new Promise((ok, no) => ff.on('close', (c) => (c ? no(new Error('ffmpeg ' + c)) : ok())));
    for (let i = 0; i < N; i++) {
      await ev(`Promise.resolve(window.__seek(${Math.max(i / fps, MO).toFixed(4)})).then(()=>new Promise(r=>requestAnimationFrame(()=>r(1))))`);
      const s = await goi('Page.captureScreenshot', { format: 'jpeg', quality: 96 });
      if (!ff.stdin.write(Buffer.from(s.data, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
      if (i % 150 === 0) console.log(`khung ${i}/${N}`);
    }
    ff.stdin.end(); await xong; console.log('xong', out, D + 's');
  } finally { try { ws && ws.close(); } catch (_) { /* */ } ch.kill(); }
}
module.exports = { render };
if (require.main === module) render(process.argv[2], process.argv[3], +(process.argv[4] || 30), +process.argv[5] || 0).catch((e) => { console.error(e.message); process.exit(1); });
