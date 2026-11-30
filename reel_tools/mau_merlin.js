// VIDEO MẪU kiểu mới (25/11/2026): màn hình thật + zoom + phụ đề từng từ + nhạc nền + tiếng động.   node mau_merlin.js a|b [--khung]
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const { render } = require('./render_local.js');
const KIEU = process.argv[2] || 'a';
const W = path.join(__dirname, '..', 'social_videos', 'merlin_mau_v1_' + KIEU), FR = path.join(W, 'f');
const Q = 'C:/Users/Admin/RankerToolAI_youtube/videos/05_merlin/quay/goc/';
const PY = 'C:/Users/Admin/tools/kokoro/.venv/Scripts/python.exe', TTS = 'C:/Users/Admin/RankerToolAI/social_agent/video/tts_kokoro.py';
const ff = (a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]);
fs.rmSync(FR, { recursive: true, force: true });
fs.mkdirSync(FR, { recursive: true });

// ---- lời đọc (mọi câu đều thấy được trên màn hình quay thật)
const LOI = [
  ['h', KIEU === 'a' ? 'I made two AI models battle, in one chat.' : 'Wait. You can swap the AI, mid chat?'],
  ['s1', 'I asked GPT for three Black Friday subject lines.'],
  ['s2', 'Okay. Short, clean, a bit flat.'],
  ['s3', 'Then I swapped to DeepSeek. Same chat.'],
  ['s4', 'It kept the context, got playful, and added the code I asked for.'],
  ['s5', 'So who wins? Comment one, or two.'],
  ['s6', 'I used the free plan. Full review, link in bio.'],
];
const CHU = { h: KIEU === 'a' ? 'I made two AI models battle, in one chat.' : 'Wait. You can swap the AI, mid-chat?' };
fs.writeFileSync(path.join(W, 'script.txt'), LOI.map(([i, t]) => `${i}|${t}`).join('\n'));
if (!fs.existsSync(path.join(W, 'lines.json')) || process.argv.includes('--giong')) execFileSync(PY, [TTS, path.join(W, 'script.txt'), W, 'af_heart', '1.1'], { stdio: 'inherit' });
// cắt khoảng lặng đầu/cuối từng câu cho nhịp nhanh
const dur = {};
for (const [i] of LOI) { const o = path.join(W, i + '_c.wav'); ff(['-i', path.join(W, i + '.wav'), '-af', 'silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse', o]); dur[i] = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o]).toString(); }
const DUOI = { h: 0.2, s1: 0.18, s2: 0.2, s3: 0.22, s4: 0.25, s5: 0.4, s6: 0.9 };
let t = 0.1; const S = {}, VO = {};
for (const [i] of LOI) { S[i] = { a: i === 'h' ? 0 : t - 0.06 }; VO[i] = t; t += dur[i] + DUOI[i]; }
const ids = LOI.map((x) => x[0]); ids.forEach((i, k) => { S[i].b = k < ids.length - 1 ? S[ids[k + 1]].a : t; });
const D = +t.toFixed(2);
console.log('thời lượng', D, JSON.stringify(S));

// ---- khung hình quay thật: lấy ở 15 khung/giây, giữ nguyên nét
const clip = (ten, file, ss, to, [x, y, w, h], rong) => { const n = path.join(FR, ten + '_%03d.jpg'); ff(['-ss', String(ss), '-to', String(to), '-i', Q + file, '-vf', `crop=${w}:${h}:${x}:${y},fps=15,scale=${rong}:-2:flags=lanczos`, '-q:v', '2', n]); return fs.readdirSync(FR).filter((f) => f.startsWith(ten + '_')).length; };
const TL1 = [500, 300, 640, 226], TL2 = [500, 282, 760, 264];
const N = {
  tl1: clip('tl1', 'buoc4.mp4', 1, 1.15, TL1, 1280), tl2: clip('tl2', 'buoc4.mp4', 49, 49.15, TL2, 1400),
  go: clip('go', 'buoc3.mp4', 6.5, 12.5, [500, 400, 1000, 720], 1400),
  moh: clip('moh', 'buoc4.mp4', 27.0, 32.4, [400, 150, 1120, 806], 1400),
  cho: clip('cho', 'buoc4.mp4', 43.2, 48.4, [500, 190, 1000, 560], 1400),
};

// ---- phụ đề từng từ: chia thời gian theo số chữ
const cau = [];
for (const [i, txt] of LOI) {
  const ws = (CHU[i] || txt).split(' '), tong = ws.reduce((a, w) => a + w.length + (/[.,?]$/.test(w) ? 4 : 1.5), 0); let c = VO[i];
  const w = ws.map((x) => { const d = dur[i] * (x.length + (/[.,?]$/.test(x) ? 4 : 1.5)) / tong; const o = { x, a: +c.toFixed(3), b: +(c + d).toFixed(3) }; c += d; return o; });
  for (let k = 0; k < w.length; k += 4) { const g = w.slice(k, k + 4); cau.push({ a: g[0].a, b: k + 4 < w.length ? w[k + 4].a : S[i].b, w: g, i }); }
}
fs.copyFileSync(path.join(__dirname, 'logo_rta_lockup.png'), path.join(W, 'logo.png'));

const html = `<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;800;900&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#050a18;color:#fff;font-family:Inter,sans-serif}
#w{position:absolute;inset:0;overflow:hidden}.g{position:absolute;width:1000px;height:1000px;border-radius:50%;filter:blur(130px);opacity:.38}
#g1{background:#f97316;left:-380px;top:100px}#g2{background:#1d4ed8;right:-400px;bottom:150px}
#logo{position:absolute;left:60px;top:228px;width:300px;opacity:.95}
.sc{position:absolute;inset:0;visibility:hidden}
h1{position:absolute;left:60px;right:60px;top:322px;font-weight:900;font-size:104px;line-height:1.02;letter-spacing:-.035em}
h1 b{color:#fbbf24}.tag{position:absolute;left:60px;top:322px;display:inline-flex;align-items:center;gap:18px;font-weight:800;font-size:46px;background:#0d1630;border:3px solid #24365f;border-radius:999px;padding:16px 36px}
.tag i{width:22px;height:22px;border-radius:50%}.k1{background:#10b981}.k2{background:#4d6bfe}
.card{position:absolute;left:40px;width:1000px;border-radius:34px;overflow:hidden;background:#f5f5f5;box-shadow:0 30px 90px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.12)}
.card img{display:block;width:100%;transform-origin:0 0}
.num{position:absolute;right:26px;top:22px;width:92px;height:92px;border-radius:26px;display:grid;place-items:center;font-weight:900;font-size:60px;color:#fff}
.vs{position:absolute;left:50%;width:170px;height:170px;margin-left:-85px;border-radius:50%;background:linear-gradient(135deg,#fbbf24,#f97316);color:#1a0d02;display:grid;place-items:center;font-weight:900;font-size:78px;box-shadow:0 0 80px rgba(249,115,22,.8)}
#cap{position:absolute;left:50px;right:50px;top:1345px;text-align:center;font-weight:900;font-size:76px;line-height:1.16;letter-spacing:-.02em;text-shadow:0 6px 22px #000,0 0 6px #000}
#cap span{display:inline-block;margin:0 10px;color:#fff}#cap span.on{color:#fbbf24}
#hl{position:absolute;border:8px solid #f97316;border-radius:22px;box-shadow:0 0 0 2000px rgba(5,10,24,.45)}
#bar{position:absolute;left:0;top:0;height:12px;background:linear-gradient(90deg,#f97316,#fbbf24)}
#fl{position:absolute;inset:0;background:#fff;opacity:0}
.btn{position:absolute;left:60px;right:60px;border-radius:36px;background:linear-gradient(90deg,#f97316,#fbbf24);color:#1a0d02;font-weight:900;font-size:70px;padding:48px 56px}
</style><div id="w"><div class="g" id="g1"></div><div class="g" id="g2"></div>
<div class="sc" id="h"><h1>${KIEU === 'a' ? 'GPT <b>vs</b><br>DeepSeek' : 'Swap the AI<br><b>mid-chat?</b>'}</h1><div class="card" id="hA" style="top:570px"><img src="f/tl1_001.jpg"><div class="num k1">1</div></div><div class="card" id="hB" style="top:950px"><img src="f/tl2_001.jpg"><div class="num k2">2</div></div><div class="vs" id="hv" style="top:858px;left:82%;width:140px;height:140px;margin-left:-70px;font-size:62px">${KIEU === 'a' ? 'VS' : '⇄'}</div></div>
<div class="sc" id="s1"><div class="tag"><i class="k1"></i>Model 1 · GPT 6 Luna</div><div class="card" id="c1" style="top:470px;height:720px"><img id="i1"></div></div>
<div class="sc" id="s2"><div class="tag"><i class="k1"></i>GPT 6 Luna · answer</div><div class="card" id="c2" style="top:600px;height:400px"><img src="f/tl1_001.jpg"></div></div>
<div class="sc" id="s3"><div class="tag"><i class="k2"></i>Swap the model</div><div class="card" id="c3" style="top:470px;height:720px"><img id="i3"><div id="hl" style="left:262px;top:478px;width:232px;height:138px"></div></div></div>
<div class="sc" id="s4"><div class="tag"><i class="k2"></i>DeepSeek v4.1 Flash · same chat</div><div class="card" id="c4" style="top:560px;height:500px"><img id="i4"></div></div>
<div class="sc" id="s5"><h1 style="font-size:112px">Who <b>wins?</b></h1><div class="card" id="vA" style="top:500px"><img src="f/tl1_001.jpg"><div class="num k1">1</div></div><div class="card" id="vB" style="top:890px"><img src="f/tl2_001.jpg"><div class="num k2">2</div></div></div>
<div class="sc" id="s6"><img id="lg" src="logo.png" style="position:absolute;left:60px;top:520px;width:720px"><div class="btn" id="bt" style="top:730px">Full Merlin AI review →</div><div id="ur" style="position:absolute;left:60px;top:950px;font-weight:800;font-size:56px">rankertoolai.com/review/<span style="color:#fbbf24">merlin-ai</span></div><div style="position:absolute;left:60px;top:1050px;font-weight:600;font-size:36px;color:#94a3b8">#ad · affiliate links · AI voiceover · real screen recording</div></div>
<img id="logo" src="logo.png"><div id="cap"></div><div id="bar"></div><div id="fl"></div></div>
<script>
const S=${JSON.stringify(S)},C=${JSON.stringify(cau)},N=${JSON.stringify(N)};window.__D=${D};
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),bk=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const IM={};for(const k of ['go','moh','cho'])IM[k]=Array.from({length:N[k]},(_,i)=>{const m=new Image();m.src='f/'+k+'_'+String(i+1).padStart(3,'0')+'.jpg';return m});
const ready=Promise.all([...document.images].filter(i=>i.src).concat(...Object.values(IM)).map(m=>m.decode().catch(()=>0)));
const dat=(el,k,p)=>{const a=IM[k];el.src=a[Math.min(a.length-1,Math.max(0,Math.floor(p*(a.length-1))))].src};
// phóng ảnh tới điểm (fx,fy tính theo tỉ lệ ảnh)
const zoom=(img,s,fx,fy)=>{const r=img.parentElement,W=r.clientWidth,H=r.clientHeight,h=W*(img.naturalHeight/img.naturalWidth||.7);const x=cl(W/2-fx*W*s,W-W*s,0),y=cl(H/2-fy*h*s,Math.min(0,H-h*s),0);img.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'};
window.__seek=async t=>{await ready;
 $('g1').style.transform='translate('+(t*18)+'px,'+(t*34)+'px)';$('g2').style.transform='translate('+(-t*16)+'px,'+(-t*30)+'px)';
 $('bar').style.width=(t/__D*100)+'%';
 let cur='h';for(const k in S){const on=t>=S[k].a&&t<S[k].b;$(k).style.visibility=on?'visible':'hidden';if(on)cur=k}
 const L=t-S[cur].a,P=cl(L/(S[cur].b-S[cur].a)),dec=[];
 const e=$(cur);e.style.transform='scale('+(1.10-.10*eo(L/.28))+')';
 $('fl').style.opacity=cur==='h'?0:cl(.35-L*2.6,0,.35);
 $('logo').style.opacity=cur==='s6'?0:.95;
 if(cur==='h'){const q=cl((L-.0)/.4);$('hA').style.transform='translateX('+(-1100*(1-eo(q+.45)))+'px) rotate('+(-2.2+P)+'deg)';$('hB').style.transform='translateX('+(1100*(1-eo(q+.45)))+'px) rotate('+(2.2-P)+'deg)';$('hv').style.transform='scale('+bk((L-.28)/.35)*(1+.06*Math.sin(L*11))+')';}
 if(cur==='s1'){dat($('i1'),'go',cl(P*1.1));dec.push($('i1'));}
 if(cur==='s2')zoom($('c2').firstElementChild,1.02+.2*eo(P*1.3),.36,.5);
 if(cur==='s3'){dat($('i3'),'moh',cl(P*1.0));dec.push($('i3'));const z=eo((L-.75)/.4);$('hl').style.opacity=z;$('hl').style.transform='scale('+(1.5-.5*z)*(1+.03*Math.sin(L*14))+')';}
 if(cur==='s4'){const half=.42;if(P<half){dat($('i4'),'cho',P/half)}else if(!$('i4').src.endsWith('tl2_001.jpg'))$('i4').src='f/tl2_001.jpg';dec.push($('i4'));}
 for(const i of dec)await i.decode().catch(()=>0);
 if(cur==='s1')zoom($('i1'),1+.1*P,.44,.3);if(cur==='s3')zoom($('i3'),1,.5,.5);if(cur==='s4'){if(P<.42)zoom($('i4'),1.12,.36,.45);else zoom($('i4'),1.02+.1*eo((P-.42)/.4),.42,.5);}
 if(cur==='s5'){$('vA').style.transform='translateY('+(160*(1-bk(L/.35)))+'px) scale('+(1+.015*Math.sin(t*6))+')';$('vB').style.transform='translateY('+(220*(1-bk((L-.12)/.35)))+'px) scale('+(1+.015*Math.sin(t*6+3))+')'}
 if(cur==='s6'){$('lg').style.transform='translateY('+(50*(1-eo(L/.35)))+'px)';$('bt').style.transform='scale('+(.8+.2*bk((L-.1)/.4))*(1+.018*Math.sin(Math.max(0,L-.6)*7))+')'}
 const c=C.find(c=>t>=c.a&&t<c.b);$('cap').innerHTML=c?c.w.map(w=>'<span class="'+(t>=w.a&&t<w.b+.02?'on':'')+'" style="transform:scale('+(t>=w.a&&t<w.b?1+.12*(1-eo((t-w.a)/.16)):1)+')">'+w.x+'</span>').join(''):'';
};
</script>`;
fs.writeFileSync(path.join(W, 'index.html'), html);

(async () => {
  const cam = path.join(W, 'cam.mp4');
  if (!process.argv.includes('--am')) await render(path.join(W, 'index.html'), cam, 30, D);
  // ---- âm thanh: giọng + nhạc nền (Mixkit, được dùng thương mại) tự nhỏ khi có giọng + tiếng động tự tạo
  const sf = { // [bộ tạo, bộ lọc, mức]
    vut: ['anoisesrc=d=0.42:c=pink:r=48000:a=0.9', 'highpass=f=500,lowpass=f=6500,afade=t=in:d=0.2,afade=t=out:st=0.2:d=0.22', 0.5],
    dap: ['sine=f=62:d=0.4:r=48000', 'afade=t=out:d=0.4,volume=3', 0.8],
    bam: ['anoisesrc=d=0.03:c=white:r=48000:a=0.8', 'highpass=f=1800,afade=t=out:d=0.03', 0.5],
    ting: ['sine=f=1320:d=0.6:r=48000', 'afade=t=out:d=0.6', 0.28],
  };
  const su = [['vut', 0.0], ['dap', 0.3]];
  for (const k of ['s1', 's2', 's3', 's4', 's5', 's6']) su.push(['vut', Math.max(0, S[k].a - 0.15)]);
  for (let x = S.s1.a + 0.15; x < S.s1.a + (S.s1.b - S.s1.a) * 0.55; x += 0.11) su.push(['bam', x]); // tiếng gõ phím
  su.push(['bam', S.s3.a + 0.75], ['ting', S.s3.a + 0.8], ['ting', S.s4.a + (S.s4.b - S.s4.a) * 0.42], ['dap', S.s5.a + 0.1], ['ting', S.s6.a + 0.2]);
  const inp = ['-i', cam], L = []; let n = 0;
  for (const [i] of LOI) { inp.push('-i', path.join(W, i + '_c.wav')); n++; L.push(`[${n}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(VO[i] * 1000)}:all=1[g${n}]`); }
  const gv = LOI.map((_, k) => `[g${k + 1}]`).join('') + `amix=inputs=${LOI.length}:normalize=0,apad,atrim=0:${D},acompressor=threshold=-18dB:ratio=3:attack=5:release=90,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000[gv];[gv]asplit[gv1][gv2]`;
  inp.push('-ss', '29', '-t', String(D + 1), '-i', path.join(__dirname, 'music/cache/175.mp3')); n++;
  const nh = `[${n}:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.34,afade=t=in:d=0.2,afade=t=out:st=${(D - 0.7).toFixed(2)}:d=0.7,atrim=0:${D}[nh0];[nh0][gv2]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=260[nh]`;
  const S2 = [];
  su.forEach(([k, at]) => { inp.push('-f', 'lavfi', '-i', sf[k][0]); n++; L.push(`[${n}:a]${sf[k][1]},volume=${sf[k][2]},aformat=channel_layouts=stereo,adelay=${Math.round(at * 1000)}:all=1[x${n}]`); S2.push(`[x${n}]`); });
  const fc = [...L, gv, nh, `${S2.join('')}amix=inputs=${S2.length}:normalize=0,volume=0.55,apad,atrim=0:${D}[fx]`, `[gv1][nh][fx]amix=inputs=3:normalize=0,alimiter=limit=0.84,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[a]`].join(';');
  const out = `C:/Users/Admin/Videos/RankerToolAI_reels/_mau/merlin_mau_v1_${KIEU}.mp4`; fs.mkdirSync(path.dirname(out), { recursive: true });
  ff([...inp, '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(D), '-movflags', '+faststart', out]);
  console.log('XONG', out);
})().catch((e) => { console.error(e.message.slice(0, 1500)); process.exit(1); });
