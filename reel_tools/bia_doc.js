// Ảnh bìa dọc 1080x1920 cho video ngắn (30/11/2026) — theo nguyên tắc 25/11: 1 tiêu điểm, 3-5 chữ to, tương phản mạnh,
// đọc được khi thu nhỏ, không mặt AI. Mọi chữ/hình chính nằm trong vùng giữa y 280–1640 (lưới TikTok/IG cắt 3:4).
//   node bia_doc.js [--thu] [key...]   → Videos/RankerToolAI_reels/covers/<key>_bia.jpg  (--thu: ghi vào covers/_xem_thu/)
// dang_bai/bia.js tự ưu tiên <key>_bia.jpg → YouTube Shorts (thumbnails.set), TikTok RTA (Zernio cover image), Instagram (cover_url).
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const { pathToFileURL } = require('url');
const U = (f) => pathToFileURL(f).href;
const COVERS = 'C:/Users/Admin/Videos/RankerToolAI_reels/covers/';
const V = 'C:/Users/Admin/Videos/RankerToolAI_reels/', Y = 'C:/Users/Admin/RankerToolAI_youtube/videos/';
const RN_LOGO = 'C:/Users/Admin/RankerToolAI_reels/social_videos/rankernest_gifts-under100_v1_hb/logo.svg';
const THU = process.argv.includes('--thu');
const OUT = THU ? COVERS + '_xem_thu/' : COVERS;

// màu: nền / chữ lớn / nền hộp / chữ hộp / viền thẻ
const T = {
  vang: ['#ffd60a', '#111', '#111', '#fff', '#111'],
  cam: ['#ff6a13', '#fff', '#111', '#ffd60a', '#111'],
  xanh: ['#1d4ed8', '#fff', '#ffd60a', '#111', '#0b1b4d'],
  den: ['#0d0d0d', '#ffd60a', '#ff6a13', '#fff', '#ffd60a'],
  hong: ['#ff4d6d', '#fff', '#111', '#fff', '#111'],
  kem: ['#fff4e6', '#111', '#ff4d6d', '#fff', '#111'],
  xanhla: ['#0f766e', '#fff', '#ffd60a', '#111', '#042f2e'],
};
// [key, file, chủ đề màu, [dòng chữ lớn], chữ trong hộp]
const r = (k) => V + k + '.mp4', s = (bo, n) => Y + `${bo}/xuat/shorts/${n}.mp4`;
const DS = [
  ['invoicing_tools_reel_v1', r('invoicing_tools_reel_v1'), 'vang', ['INVOICING', '$9.99/MO'], 'UNLIMITED CLIENTS'],
  ['cyber_monday_reel_v1', r('cyber_monday_reel_v1'), 'den', ['CYBER', 'MONDAY'], '5 AI DEALS STILL LIVE'],
  ['leave_tools_reel_v1', r('leave_tools_reel_v1'), 'xanh', ['LEAVE +', 'SHIFTS'], '$2.50 A USER'],
  ['handoff_reel_v1', r('handoff_reel_v1'), 'cam', ['VOICE NOTE', '→ ESTIMATE'], 'FOR CONTRACTORS'],
  ['dropmagic_reel_v1_hb_nhac', r('dropmagic_reel_v1_hb_nhac'), 'vang', ['1 LINK →', 'SHOPIFY'], 'FULL PRODUCT PAGE'],
  ['nordpass_bf_reel_v1_r2', r('nordpass_bf_reel_v1_r2'), 'den', ['NORDPASS', 'UP TO 58%'], 'BLACK FRIDAY: LAST WEEK'],
  ['joiin_calc_reel_v1_hb_nhac', r('joiin_calc_reel_v1_hb_nhac'), 'xanh', ['2, 10 OR 50', 'COMPANIES?'], 'WHAT CONSOLIDATION COSTS'],
  ['answerthis_reel_v1', r('answerthis_reel_v1'), 'cam', ['250M+', 'PAPERS'], 'CITED ANSWERS'],
  ['joiin_template_reel_v2_hb_nhac', r('joiin_template_reel_v2_hb_nhac'), 'vang', ['FREE EXCEL', 'TEMPLATE'], 'CONSOLIDATE 3 COMPANIES'],
  ['dropmagic_reel_v1_hd', r('dropmagic_reel_v1_hd'), 'den', ['SAVE', 'THIS'], 'LINK → SHOPIFY IN 3 STEPS'],
  ['writehuman_reel_v1', r('writehuman_reel_v1'), 'xanh', ['STIFF AI', 'DRAFTS?'], 'HUMANIZER + 2 DETECTORS'],
  ['joiin_calc_reel_v1_hd', r('joiin_calc_reel_v1_hd'), 'vang', ['SAVE', 'THIS'], 'BEFORE YOU PAY FOR CONSOLIDATION'],
  ['billingnow_chat_reel_v1', r('billingnow_chat_reel_v1'), 'cam', ['TYPE IT.', 'GET AN INVOICE'], 'AI DRAFTS IT'],
  ['joiin_template_reel_v2_hd', r('joiin_template_reel_v2_hd'), 'xanh', ['SAVE', 'THIS'], 'FREE 3-COMPANY TEMPLATE'],
  ['billingnow_paid_reel_v1', r('billingnow_paid_reel_v1'), 'den', ['UNPAID', 'INVOICES?'], 'SENT · PAID · OVERDUE'],
  ['billingnow_bill_reel_v1', r('billingnow_bill_reel_v1'), 'vang', ['UPLOAD', 'A BILL'], 'AI FILLS IT IN'],
  ['joiin_voice_reel_b_v1_r2', r('joiin_voice_reel_b_v1_r2'), 'cam', ['MONTH-END', 'PAIN?'], "INTERCOMPANY WON'T CANCEL"],
  ['higgsfield_reel_v1', r('higgsfield_reel_v1'), 'den', ['KLING + VEO', 'ONE PLAN'], 'MANY AI VIDEO MODELS'],
  ['02_elevenlabs_s1', s('02_elevenlabs', 's1'), 'vang', ['TYPED TEXT', '→ VOICE'], 'ELEVENLABS FREE PLAN'],
  ['02_elevenlabs_s3', s('02_elevenlabs', 's3'), 'xanh', ['STABILITY', 'SETTING'], 'EXPLAINED IN 20 SECONDS'],
  ['05_merlin_s1', s('05_merlin', 's1'), 'vang', ['SWITCH AI', 'MID-CHAT'], 'WITH MERLIN'],
  ['05_merlin_s3', s('05_merlin', 's3'), 'cam', ['AI ANSWERS', '+ SOURCES'], 'MERLIN RESEARCH MODE'],
  ['30_sharpapi_s1', s('30_sharpapi', 's1'), 'den', ['75% AI?'], 'AN API SCORED THIS SENTENCE'],
  ['30_sharpapi_s2', s('30_sharpapi', 's2'), 'xanh', ['SENTIMENT', 'BY TOPIC'], 'REVIEW API, TESTED'],
  ['25_quickbooks_consolidate_s1', s('25_quickbooks_consolidate', 's1'), 'vang', ['QUICKBOOKS', "CAN'T"], 'COMBINE YOUR COMPANIES'],
  ['25_quickbooks_consolidate_s2', s('25_quickbooks_consolidate', 's2'), 'xanh', ['2 COMPANIES', '1 EXCEL'], '5 STEPS'],
  ['26_insightful_vs_mera_s1', s('26_insightful_vs_mera', 's1'), 'cam', ['$3 VS $8'], 'PER USER: THE CATCH'],
  ['26_insightful_vs_mera_s2', s('26_insightful_vs_mera', 's2'), 'den', ['10 PEOPLE', 'WHAT IT COSTS'], 'EMPLOYEE MONITORING'],
  ['01_pictory_s1', s('01_pictory', 's1'), 'vang', ['BLOG POST', '→ VIDEO'], 'WITH AI'],
  ['01_pictory_s3', s('01_pictory', 's3'), 'cam', ['WRONG', 'CLIP?'], "HERE'S THE FIX"],
  ['27_leave_management_s1', s('27_leave_management', 's1'), 'xanh', ['$2.50', 'A USER'], 'LEAVE + TIMESHEETS + SHIFTS'],
  ['27_leave_management_s2', s('27_leave_management', 's2'), 'den', ['CHEAPEST', 'TRACKER?'], 'THERE IS A CATCH'],
  ['28_invoicing_software_s1', s('28_invoicing_software', 's1'), 'vang', ['$45 OR', '$9.99?'], 'INVOICING FOR 3 PEOPLE'],
  ['28_invoicing_software_s2', s('28_invoicing_software', 's2'), 'cam', ['FREE', 'INVOICING'], 'REALLY FREE'],
  ['29_joiin_tutorial_s1', s('29_joiin_tutorial', 's1'), 'xanh', ['2 COMPANIES', '→ 1 P&L'], 'STEP BY STEP'],
  // RankerNest
  ['21_rn_dashcam_s2', s('21_rn_dashcam', 's2'), 'kem', ['UBER/LYFT', 'DRIVERS'], 'CHECK THIS FIRST'],
  ['21_rn_dashcam_s3', s('21_rn_dashcam', 's3'), 'hong', ['REAL COST'], 'OF A DASH CAM'],
  ['22_rn_qua_ngan_sach_s1', s('22_rn_qua_ngan_sach', 's1'), 'hong', ['FAR', 'AWAY?'], 'THE GIFT THAT CONNECTS'],
  ['22_rn_qua_ngan_sach_s2', s('22_rn_qua_ngan_sach', 's2'), 'kem', ['$25 GIFT'], '17,500+ RATINGS'],
  ['22_rn_qua_ngan_sach_s3', s('22_rn_qua_ngan_sach', 's3'), 'xanhla', ['NINJA', 'SLUSHI'], '2 THINGS TO KNOW'],
  ['rankernest_gifts-cleaning_v1_hb', r('rankernest_gifts-cleaning_v1_hb'), 'hong', ['WEEKEND', 'BACK'], 'GIFTS FOR CLEANING HATERS'],
  ['rankernest_gifts-budget_v1_hc', r('rankernest_gifts-budget_v1_hc'), 'kem', ['STUCK ON', 'A GIFT?'], 'START WITH THE BUDGET'],
  ['rankernest_gifts-practical_v1_hc', r('rankernest_gifts-practical_v1_hc'), 'xanhla', ['CAR +', 'FRONT DOOR'], 'PRACTICAL GIFTS'],
  ['rankernest_gifts-wfh_v1_hc', r('rankernest_gifts-wfh_v1_hc'), 'hong', ['HOME', 'OFFICE'], 'GIFTS FOR REMOTE WORKERS'],
  ['rankernest_dermsilk_v1', r('rankernest_dermsilk_v1'), 'kem', ['LEGIT?'], 'DERMSILK SKINCARE'],
  ['rankernest_gifts-cleaning_v1_hc', r('rankernest_gifts-cleaning_v1_hc'), 'xanhla', ['$179.99', 'OR $799.99?'], 'WHICH CLEANING GIFT'],
  ['rankernest_rexing-code_v1', r('rankernest_rexing-code_v1'), 'hong', ['10% OFF'], 'CODE RANKERNEST10'],
];

const icon = `<svg viewBox="0 0 512 512" width="72" height="72"><rect width="512" height="512" rx="112" fill="#ea580c"/><rect x="108" y="270" width="80" height="140" rx="14" fill="#fff" fill-opacity=".75"/><rect x="216" y="190" width="80" height="220" rx="14" fill="#fff"/><rect x="324" y="300" width="80" height="110" rx="14" fill="#fff" fill-opacity=".75"/><path d="M256 70l18 38 42 6-30 29 7 42-37-20-37 20 7-42-30-29 42-6z" fill="#fff"/></svg>`;
function logo(rn, mau) {
  if (rn) return `<div class="logo" style="color:${mau}"><img src="${U(RN_LOGO)}" style="width:72px;height:72px;${mau === '#111' ? 'filter:brightness(0)' : ''}">RankerNest</div>`;
  return `<div class="logo" style="color:${mau}">${icon}RankerToolAI</div>`;
}

// khung giàu chi tiết nhất ở 35% / 50% / 65% độ dài video
function khung(file, tmp, key) {
  const d = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString()) || 10;
  let tot = null;
  for (const p of [0.35, 0.5, 0.65]) {
    const f = path.join(tmp, `${key}_${p}.jpg`);
    try { execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(d * p), '-i', file, '-frames:v', '1', '-q:v', '2', f]); } catch (_) { continue; }
    const kb = fs.statSync(f).size;
    if (!tot || kb > tot.kb) tot = { f, kb };
  }
  return tot && tot.f;
}

function html(rn, mauKey, lon, hop, anh) {
  const [nen, chu, nenHop, chuHop, vien] = T[mauKey];
  const toi = ['den', 'xanh', 'cam', 'hong', 'xanhla'].includes(mauKey);
  return `<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@800;900&display=block" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:${nen};font-family:Inter}
.logo{position:absolute;left:70px;top:300px;display:flex;align-items:center;gap:18px;font:800 46px Inter}
.lon{position:absolute;left:70px;top:410px;width:940px;color:${chu};font:900 210px/0.92 Inter;letter-spacing:-.05em;text-transform:uppercase}
.lon div{white-space:nowrap}
.hop{position:absolute;left:70px;max-width:940px;background:${nenHop};color:${chuHop};font:900 70px/1.05 Inter;letter-spacing:-.03em;padding:22px 34px 28px;border-radius:22px}
.the{position:absolute;left:90px;width:900px;height:520px;border:10px solid ${vien};border-radius:40px;overflow:hidden;background:#fff;transform:rotate(-2.5deg);box-shadow:0 30px 60px rgba(0,0,0,${toi ? '.45' : '.28'})}
.the img{width:100%;height:100%;object-fit:cover;object-position:center 45%}
.mui{position:absolute;right:60px;width:170px;height:170px;border-radius:50%;background:${rn ? '#111' : '#ea580c'};border:10px solid #fff;color:#fff;display:grid;place-items:center;font:900 100px Inter;box-shadow:0 14px 40px rgba(0,0,0,.35)}
</style><body>${logo(rn, chu)}<div class="lon" id="lon">${lon.map((l) => `<div>${l}</div>`).join('')}</div><div class="hop" id="hop">${hop}</div>
${anh ? `<div class="the" id="the"><img src="${U(anh)}"></div><div class="mui" id="mui">▶</div>` : ''}
<script>
document.fonts.ready.then(()=>{
const lon=document.getElementById('lon'),hop=document.getElementById('hop'),the=document.getElementById('the'),mui=document.getElementById('mui');
let c=210;const rong=()=>Math.max(...[...lon.children].map(d=>d.scrollWidth));
while(rong()>940&&c>90){c-=4;lon.style.fontSize=c+'px'}
let h=70;while(hop.scrollWidth>940&&h>40){h-=2;hop.style.fontSize=h+'px'}
const y=410+lon.offsetHeight+30;hop.style.top=y+'px';
if(the){const t=Math.min(y+hop.offsetHeight+60,1640-520);the.style.top=t+'px';mui.style.top=(t+520-120)+'px'}
document.body.dataset.xong=1;});
</script>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const chon = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'biadoc_')), port = 9851;
  const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  try {
    let tab; for (let i = 0; i < 60 && !tab; i++) { await new Promise((ok) => setTimeout(ok, 500)); try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); } catch (_) { /* chờ */ } }
    const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((ok) => { ws.onopen = ok; }); let id = 0; const cho = new Map();
    ws.onmessage = (m) => { const j = JSON.parse(m.data); if (cho.has(j.id)) { cho.get(j.id)(j.result || {}); cho.delete(j.id); } };
    const goi = (method, params = {}) => new Promise((ok) => { const i = ++id; cho.set(i, ok); ws.send(JSON.stringify({ id: i, method, params })); });
    await goi('Page.enable');
    await goi('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
    for (const [key, file, mau, lon, hop] of DS) {
      if (chon.length && !chon.includes(key)) continue;
      if (!fs.existsSync(file)) { console.log('⚠️ thiếu video', key); continue; }
      const dich = OUT + key + '_bia.jpg';
      if (!THU && fs.existsSync(dich)) { console.log('= đã có', key); continue; }
      const anh = khung(file, prof, key);
      const f = path.join(prof, key + '.html');
      fs.writeFileSync(f, html(/rn|rankernest/.test(key), mau, lon, hop, anh));
      await goi('Page.navigate', { url: U(f) }); await new Promise((ok) => setTimeout(ok, 1800));
      await goi('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
      await new Promise((ok) => setTimeout(ok, 300));
      const sc = await goi('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
      fs.writeFileSync(dich, Buffer.from(sc.data, 'base64'));
      console.log('✅', key, Math.round(sc.data.length * 0.75 / 1024) + 'KB');
    }
    ws.close();
  } finally { ch.kill(); }
})().catch((e) => { console.error(e); process.exit(1); });
