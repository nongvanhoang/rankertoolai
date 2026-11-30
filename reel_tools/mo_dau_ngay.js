// MỞ ĐẦU NGAY (28/11/2026): khung đầu tiên hiện luôn đủ câu mở, không còn màn trống/chữ hiện dần.
// Cách làm: lấy khung ở giây T (lúc câu mở đã hiện đủ), giữ đứng yên từ 0 → T, sau đó chạy tiếp video gốc từ T.
// Tiếng giữ nguyên 100% (không cắt lời), độ dài video không đổi.
//   node C:/Users/Admin/RankerToolAI_reels/reel_tools/mo_dau_ngay.js <file.mp4> <T giây> [--thu]   → bản gốc cất vào _mo_dau_goc/ cạnh file
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [file, Ts] = process.argv.slice(2), T = +Ts, THU = process.argv.includes('--thu');
if (!file || !(T > 0 && T <= 2)) { console.log('dùng: node mo_dau_ngay.js <file.mp4> <T 0–2 giây>'); process.exit(1); }
const info = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate,width,height', '-of', 'json', file], { encoding: 'utf8' })).streams[0];
const fps = info.r_frame_rate;
const goc = path.join(path.dirname(file), '_mo_dau_goc', path.basename(file));
const nguon = fs.existsSync(goc) ? goc : file; // chạy lại thì luôn làm từ bản gốc
const ra = THU ? file.replace(/\.mp4$/, '_thu_mo_dau.mp4') : file.replace(/\.mp4$/, '._tam.mp4');
const vf = `[0:v]fps=${fps},split[a][b];[a]trim=start=${T}:duration=0.2,setpts=PTS-STARTPTS,select='eq(n\\,0)',loop=loop=-1:size=1:start=0,trim=duration=${T},setpts=N/(${fps})/TB[f];` +
  `[b]trim=start=${T},setpts=PTS-STARTPTS[r];[f][r]concat=n=2:v=1:a=0,format=yuv420p[v]`;
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', nguon, '-filter_complex', vf, '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-c:a', 'copy', '-movflags', '+faststart', ra]);
if (!THU) {
  if (!fs.existsSync(goc)) { fs.mkdirSync(path.dirname(goc), { recursive: true }); fs.copyFileSync(file, goc); }
  fs.renameSync(ra, file);
  // ảnh bìa tự chọn cũ không còn đúng khung → xoá bộ nhớ để lần đăng sau chọn lại
  const TU = 'C:/Users/Admin/Videos/RankerToolAI_reels/covers/_tu_dong', ten = path.basename(file, '.mp4');
  const thu = /[\\/]xuat[\\/]shorts[\\/]/.test(file) ? path.basename(path.dirname(path.dirname(path.dirname(file)))) + '_' + ten : ten;
  for (const f of [thu + '.json', thu + '.jpg']) { try { fs.unlinkSync(path.join(TU, f)); } catch (_) {} }
}
console.log('xong', ra === file ? file : (THU ? ra : file), 'T=' + T);
