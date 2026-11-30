// Tạo trang Quora tuần trên Notion (dưới Trung tâm điều hành) từ file JSON: chữ + ảnh + link video.
// Dùng:  node lam_tuan.js tuan_2026-12-07.json            → tạo trang, ghi page_id vào file JSON
//        node lam_tuan.js tuan_2026-12-07.json --video    → chỉ gắn link video còn thiếu (video đăng sau)
// JSON: { tieu_de, bai: [{ nhan, ten, tim, bai, anh, video_url | video_ma, video_ngay }] }
//   video_ma = Mã dòng Lịch nội dung (vd "yt:26_insightful_vs_mera" hoặc "20261203rta1") → tra link YouTube trong nhat_ky.json
const fs = require('fs');
const path = require('path');
const h = require('C:/Users/Admin/TongQuan/trung_tam/hub.js');
const NT = h.userEnv('NOTION_TOKEN');
const fileJson = path.resolve(__dirname, process.argv[2] || '');
const D = JSON.parse(fs.readFileSync(fileJson, 'utf8'));
const CHI_VIDEO = process.argv.includes('--video');
const HUB = '41ea464e-c06a-81ea-9c82-d95dda35399d';

const rt = (content, url) => ({ type: 'text', text: { content, link: url ? { url } : null } });
const chia = (s) => { const o = []; for (let i = 0; i < s.length; i += 1900) o.push(rt(s.slice(i, i + 1900))); return o; };
const p = (...r) => ({ object: 'block', type: 'paragraph', paragraph: { rich_text: r } });
const txt = (b) => ((b[b.type] || {}).rich_text || []).map((t) => t.plain_text).join('');
const VIDEO_GHI_CHU = ' (dán link này vào câu trả lời thì Quora tự hiện khung video. Chỉ dán khi câu hỏi thật sự hợp, vì như vậy câu trả lời sẽ có 2 link.)';

function linkVideo(b) {
  if (b.video_url) return b.video_url;
  if (!b.video_ma) return '';
  const nk = JSON.parse(fs.readFileSync('C:/Users/Admin/TongQuan/dang_bai/nhat_ky.json', 'utf8'));
  const r = nk.da_dang['yt:' + b.video_ma];
  return r ? (r.url || r.link || '') : '';
}
async function upload(f) {
  const u = await h.notion('POST', '/file_uploads', { filename: path.basename(f), content_type: 'image/jpeg' });
  const fd = new FormData(); fd.append('file', new Blob([fs.readFileSync(f)], { type: 'image/jpeg' }), path.basename(f));
  const r = await fetch(`https://api.notion.com/v1/file_uploads/${u.id}/send`, { method: 'POST', headers: { Authorization: `Bearer ${NT}`, 'Notion-Version': '2025-09-03' }, body: fd });
  if (!r.ok) throw new Error('upload ảnh lỗi: ' + (await r.text()).slice(0, 200));
  return u.id;
}
const dongVideo = (url) => p(rt('🎬 Video (không bắt buộc): '), rt(url, url), rt(VIDEO_GHI_CHU));

async function ganVideo(pageId) {
  const kids = (await h.notion('GET', `/blocks/${pageId}/children?page_size=100`)).results;
  let thieu = 0, k = -1;
  for (const b of kids) {
    if (b.type === 'heading_2') k++;
    if (b.type === 'paragraph' && txt(b).startsWith('⏳ Video')) {
      const url = linkVideo(D.bai[k]);
      if (!url) { console.log(`Bài ${k + 1}: video chưa lên YouTube`); thieu++; continue; }
      await h.notion('PATCH', `/blocks/${pageId}/children`, { after: b.id, children: [dongVideo(url)] });
      await h.notion('DELETE', `/blocks/${b.id}`);
      console.log(`Bài ${k + 1}: đã gắn ${url}`);
    }
  }
  return thieu;
}

(async () => {
  if (CHI_VIDEO) { if (!D.page_id) throw new Error('chưa có page_id'); process.exitCode = (await ganVideo(D.page_id)) ? 2 : 0; return; }
  const blocks = [
    { object: 'block', type: 'callout', callout: { icon: { emoji: '📋' }, rich_text: [rt('Mỗi ngày 1 bài, khoảng 3 phút. Rê chuột vào khung chữ xám → bấm "Copy" → dán vào Quora. Tải ảnh (••• trên ảnh → Download) rồi chèn vào cuối bài, trên dòng Disclosure.')] } },
    { object: 'block', type: 'heading_3', heading_3: { rich_text: [rt('Cách đăng mỗi bài')] } },
    ...[
      'Bấm "🔎 Tìm câu hỏi trên Quora". Chọn câu hỏi giống nhất mà nhiều người theo dõi và còn ít câu trả lời hay.',
      'Bấm Answer → Copy chữ trong khung xám → dán → chèn ảnh → Post.',
      'Giữ nguyên dòng Disclosure ở cuối (quy định của Quora).',
      'Không dán cùng một bài vào nhiều câu hỏi (Quora coi là spam).',
    ].map((t) => ({ object: 'block', type: 'numbered_list_item', numbered_list_item: { rich_text: [rt(t)] } })),
    { object: 'block', type: 'divider', divider: {} },
  ];
  for (const b of D.bai) {
    blocks.push(
      { object: 'block', type: 'heading_2', heading_2: { rich_text: [rt(`${b.nhan} · ${b.ten}`)] } },
      p(rt('🔎 Tìm câu hỏi trên Quora', b.tim)),
      { object: 'block', type: 'code', code: { language: 'plain text', rich_text: chia(b.bai) } },
    );
    if (b.anh) blocks.push(p(rt('🖼️ Ảnh đăng kèm:')), { object: 'block', type: 'image', image: { type: 'file_upload', file_upload: { id: await upload(b.anh) } } });
    const url = linkVideo(b);
    if (url) blocks.push(dongVideo(url));
    else if (b.video_ma) blocks.push(p(rt(`⏳ Video lên YouTube ngày ${b.video_ngay || '?'}, máy sẽ tự gắn link vào đây.`)));
    blocks.push({ object: 'block', type: 'to_do', to_do: { rich_text: [rt('Đã đăng (dán link câu trả lời vào đây)')], checked: false } });
  }
  const pg = await h.notion('POST', '/pages', { parent: { page_id: HUB }, icon: { emoji: '💬' }, properties: { title: { title: [rt(D.tieu_de)] } }, children: blocks.slice(0, 100) });
  D.page_id = pg.id; fs.writeFileSync(fileJson, JSON.stringify(D, null, 2));
  console.log(`Đã tạo: ${pg.url} (${D.bai.length} bài)`);
})().catch((e) => { console.error(e.message); process.exit(1); });
