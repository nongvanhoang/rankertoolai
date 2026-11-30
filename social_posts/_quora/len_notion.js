// Đưa bộ trả lời Quora tuần (file .html) lên Notion, thành trang con dưới Trung tâm điều hành.
// Dùng: node len_notion.js tuan_2026-11-30.html
const fs = require('fs');
const path = require('path');
const h = require('C:/Users/Admin/TongQuan/trung_tam/hub.js');

const file = path.resolve(__dirname, process.argv[2] || '');
const html = fs.readFileSync(file, 'utf8');
const giai = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim();
const tieuDe = giai(html.match(/<h1>([\s\S]*?)<\/h1>/)[1]);
const huongDan = [...(html.match(/<ol>([\s\S]*?)<\/ol>/) || ['', ''])[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => giai(m[1]));
const the = [...html.matchAll(/<div class="card"><span class="tag[^"]*">([\s\S]*?)<\/span>\s*<h2>([\s\S]*?)<\/h2>[\s\S]*?href="([^"]+)"[\s\S]*?<pre>([\s\S]*?)<\/pre>/g)]
  .map((m) => ({ nhan: giai(m[1]), ten: giai(m[2]), tim: m[3].replace(/&amp;/g, '&'), bai: giai(m[4]) }));
if (!the.length) throw new Error('Không đọc được bài nào trong file');

const rt = (text, link) => ({ type: 'text', text: { content: text, link: link ? { url: link } : null } });
const chia = (s) => { const out = []; for (let i = 0; i < s.length; i += 1900) out.push(rt(s.slice(i, i + 1900))); return out; };
const blocks = [
  { object: 'block', type: 'callout', callout: { icon: { emoji: '📋' }, rich_text: [rt('Mỗi ngày 1 bài, khoảng 2 phút. Rê chuột vào khung chữ xám → bấm "Copy" ở góc phải → dán vào Quora.')] } },
  { object: 'block', type: 'heading_3', heading_3: { rich_text: [rt('Cách đăng mỗi bài')] } },
  ...huongDan.map((t) => ({ object: 'block', type: 'numbered_list_item', numbered_list_item: { rich_text: [rt(t)] } })),
  { object: 'block', type: 'divider', divider: {} },
];
for (const c of the) {
  blocks.push(
    { object: 'block', type: 'heading_2', heading_2: { rich_text: [rt(`${c.nhan} · ${c.ten}`)] } },
    { object: 'block', type: 'paragraph', paragraph: { rich_text: [rt('🔎 Tìm câu hỏi trên Quora', c.tim)] } },
    { object: 'block', type: 'code', code: { language: 'plain text', rich_text: chia(c.bai) } },
    { object: 'block', type: 'to_do', to_do: { rich_text: [rt('Đã đăng (dán link câu trả lời vào đây)')], checked: false } },
  );
}

(async () => {
  const hubId = h.HUB_URL.split('/').pop().replace(/^(\w{8})(\w{4})(\w{4})(\w{4})(\w{12})$/, '$1-$2-$3-$4-$5');
  const p = await h.notion('POST', '/pages', {
    parent: { page_id: hubId }, icon: { emoji: '💬' },
    properties: { title: { title: [rt(tieuDe)] } },
    children: blocks.slice(0, 100),
  });
  console.log(`Đã tạo: ${p.url} (${the.length} bài)`);
})();
