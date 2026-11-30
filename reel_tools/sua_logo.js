// Thay logo cũ / thêm logo RankerToolAI mới (logo B, đúng như header của site) vào video đã dựng.
//   node reel_tools/sua_logo.js thu|lam [tên video...]   thu = xuất vào _logo_thu; lam = ghi đè (bản gốc giữ trong _logo_goc, chạy lại an toàn)
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const V = 'C:/Users/Admin/Videos/RankerToolAI_reels', LOGO = path.join(__dirname, 'logo_rta_lockup.png'); // 700x140
const LAM = process.argv[2] === 'lam', chon = process.argv.slice(3);
const GOC = path.join(V, '_logo_goc'), THU = path.join(V, '_logo_thu');
[GOC, THU].forEach((d) => fs.mkdirSync(d, { recursive: true }));
const CU = ['joiin_voice_reel_c_v1_r2', 'joiin_voice_reel_b_v1_r2', 'dropmagic_reel_v1_hd', 'joiin_calc_reel_v1_hd', 'joiin_template_reel_v2_hd']; // có logo cũ
const MOI = ['viktor_reel_v1', 'bf5_deals_reel_v1_hb', 'bf_still_live_reel_v1', 'cliptalk_reel_v1', 'pictory_bf_reel_v1_r2', 'handoff_reel_v1', 'nordpass_bf_reel_v1_r2', 'answerthis_reel_v1', 'writehuman_reel_v1', 'higgsfield_reel_v1']; // chưa có logo
const FPS = 10;
const dai = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
// tỉ lệ điểm ảnh màu cam (chữ "RankerTool" cũ / nút CTA) trong 1 vùng, theo từng khung 1/FPS giây
function doCam(f, x, y, w, h) {
  const W = Math.round(w / 2), H = Math.round(h / 2);
  const b = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-vf', `fps=${FPS},crop=${w}:${h}:${x}:${y},scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 5e8 });
  const n = W * H * 3, out = [];
  for (let k = 0; k + n <= b.length; k += n) { let c = 0; for (let i = k; i < k + n; i += 3) { const r = b[i], g = b[i + 1], bl = b[i + 2]; if (r > 45 && r > g * 1.3 && g > bl * 1.6) c++; } out.push(c / (W * H)); }
  return out;
}
const khoang = (a, nguong, noi = 1.2) => { // gộp thành các khoảng [từ, đến]; khe ngắn (cảnh mờ dần) thì nối liền
  const r = []; a.forEach((v, i) => { if (v < nguong) return; const t = i / FPS; const l = r[r.length - 1]; if (l && t - l[1] < noi) l[1] = t + 1 / FPS; else r.push([t, t + 1 / FPS]); });
  return r.filter((k) => k[1] - k[0] > 0.3);
};
const bat = (ks) => ks.map(([a, b]) => `between(t,${Math.max(0, a - 0.12).toFixed(2)},${(b + 0.12).toFixed(2)})`).join('+');

for (const ten of [...CU, ...MOI]) {
  if (chon.length && !chon.includes(ten)) continue;
  const out = path.join(V, ten + '.mp4'), goc = path.join(GOC, ten + '.mp4');
  const src = fs.existsSync(goc) ? goc : out, D = dai(src);
  let fc;
  if (CU.includes(ten)) {
    let v = '0:v', i = 0; fc = '';
    for (const y of [104, 214]) { // logo cũ nằm ở 1 trong 2 độ cao
      let ks = khoang(doCam(src, 410, y + 10, 320, 70), 0.06);
      if (!ks.length) continue;
      ks = ks.map(([a, b]) => [a < 0.6 ? 0 : a, b > D - 0.6 ? D + 1 : b]);
      console.log(ten, 'logo cũ y=' + y, JSON.stringify(ks));
      const e = bat(ks), n = ++i;
      // vá nền bằng dải màu ngay cạnh logo (đúng màu từng khung), rồi đặt logo mới
      fc += `[0:v]crop=16:96:256:${y},scale=560:96[n${n}];[1:v]scale=-2:88[l${n}];[${v}][n${n}]overlay=260:${y}:enable='${e}'[a${n}];[a${n}][l${n}]overlay=(W-w)/2:${y + 4}:enable='${e}'[v${n}];`;
      v = `v${n}`;
    }
    if (!i) { console.log('KHÔNG thấy logo cũ:', ten); continue; }
    fc = fc.slice(0, -1); fc = fc.replace(/\[v\d+\]$/, '[v]');
  } else {
    const a = doCam(src, 120, 720, 800, 110); // nút CTA cam ở cảnh cuối
    let i = a.length - 1; while (i >= 0 && a[i] < 0.5) i--; while (i >= 0 && a[i] > 0.5) i--;
    const t0 = (i + 1) / FPS;
    console.log(ten, 'CTA từ', t0, '/', D.toFixed(1));
    if (D - t0 < 1 || D - t0 > 9) { console.log('  BỎ QUA: không chắc cảnh kết'); continue; }
    // trước cảnh kết: logo nhỏ góc trên (trong vùng an toàn); cảnh kết: logo lớn trên nút
    fc = `[1:v]split[p][q];[p]scale=-2:62,format=rgba,colorchannelmixer=aa=0.92[s];[q]scale=-2:116,format=rgba,fade=in:st=0:d=0.35:alpha=1,setpts=PTS+${t0.toFixed(2)}/TB[b];[0:v][s]overlay=80:236:enable='lt(t,${(t0 - 0.25).toFixed(2)})'[x];[x][b]overlay=76:540:eof_action=pass:enable='gte(t,${t0.toFixed(2)})'[v]`;
  }
  const tam = path.join(THU, ten + '.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-loop', '1', '-framerate', '30', '-t', String(D), '-i', LOGO, '-filter_complex', fc, '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-threads', '2', '-c:a', 'copy', '-t', String(D), '-movflags', '+faststart', tam], { stdio: 'inherit' });
  if (LAM) { if (!fs.existsSync(goc)) fs.copyFileSync(out, goc); fs.copyFileSync(tam, out); fs.unlinkSync(tam); console.log('  đã thay', ten); }
}
