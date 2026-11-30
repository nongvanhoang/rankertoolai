// Gắn link video YouTube (đã đăng) vào trang Quora tuần trên Notion, ngay dưới ảnh của từng bài.
// Bài nào chưa có video thì lấy link từ nhật ký máy tự đăng (TongQuan/dang_bai/nhat_ky.json) khi video đã lên.
// Dùng: node gan_video.js   (chạy lại nhiều lần được: bài nào đã có video thì bỏ qua)
const fs = require('fs');
const h = require('C:/Users/Admin/TongQuan/trung_tam/hub.js');
const PAGE = '428a464ec06a8187bfd1d19b32aacd6f';
// thứ tự bài trên trang (0 = Thứ 2 ...) → link cố định hoặc mã dòng lịch để tra nhật ký
const BAI = [
  { url: 'https://www.youtube.com/shorts/oM0NKJAetZQ' },  // QuickBooks: 3 lỗi khi gộp bằng Excel
  { ma: '20261130rta2' },                                // Hóa đơn: reel 30/11
  { ma: '20261201rta2' },                                // Nghỉ phép: reel 1/12
  { url: 'https://www.youtube.com/watch?v=2WMvWDDhdYM' }, // Merlin (đã gắn 30/11)
  { url: 'https://www.youtube.com/watch?v=s0RsTt5STHM' }, // Dash cam (đã gắn 30/11)
];
const txt = (b) => (b[b.type].rich_text || []).map((t) => t.plain_text).join('');
(async () => {
  const nk = JSON.parse(fs.readFileSync('C:/Users/Admin/TongQuan/dang_bai/nhat_ky.json', 'utf8'));
  const kids = (await h.notion('GET', `/blocks/${PAGE}/children?page_size=100`)).results;
  const anh = kids.map((b, i) => [b, i]).filter(([b]) => b.type === 'image');
  let thieu = 0;
  for (let k = 0; k < anh.length && k < BAI.length; k++) {
    const [b, i] = anh[k];
    if (kids[i + 1] && kids[i + 1].type === 'paragraph' && txt(kids[i + 1]).startsWith('🎬')) continue; // đã có
    const r = BAI[k].ma && nk.da_dang['yt:' + BAI[k].ma];
    const url = BAI[k].url || (r && (r.url || r.link));
    if (!url) { console.log(`Bài ${k + 1}: video chưa lên YouTube`); thieu++; continue; }
    await h.notion('PATCH', `/blocks/${PAGE}/children`, { after: b.id, children: [{ object: 'block', type: 'paragraph', paragraph: { rich_text: [
      { type: 'text', text: { content: '🎬 Video (không bắt buộc): ' } }, { type: 'text', text: { content: url, link: { url } } },
      { type: 'text', text: { content: ' (dán link này vào câu trả lời thì Quora tự hiện khung video. Chỉ dán khi câu hỏi thật sự hợp, vì như vậy câu trả lời sẽ có 2 link.)' } }] } }] });
    console.log(`Bài ${k + 1}: đã gắn ${url}`);
  }
  process.exit(thieu ? 2 : 0);
})().catch((e) => { console.error(e.message); process.exit(1); });
