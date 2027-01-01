// Thông tin riêng của môn Lịch sử Đảng Cộng sản Việt Nam
import { CHAPTERS } from './chapters';
import { FORMULAS } from './data/formulas.js';

export default {
  key: 'lsd-on-v2',
  brand: 'Ôn LSĐ',
  pageTitle: 'Ôn Lịch sử Đảng Cộng sản Việt Nam',
  heroTitle: 'Ôn thi Lịch sử Đảng Cộng sản Việt Nam',
  heroLead: 'Đọc lý thuyết 3 chương theo từng mục, thuộc các mốc và sơ đồ, rồi luyện trắc nghiệm đến khi hết câu sai. Các mốc lớn cần thuộc lòng trước khi vào phòng thi:',
  heroHtml: `
<div class="circuit" aria-label="Các mốc lớn của lịch sử Đảng">
<div class="node"><b>1930</b><small>Thành lập Đảng (6/1 – 7/2/1930)</small></div>
<div class="arr"><span class="h">→</span><span class="v">↓</span></div>
<div class="node"><b>1945</b><small>Cách mạng Tháng Tám</small></div>
<div class="arr"><span class="h">→</span><span class="v">↓</span></div>
<div class="node"><b>1975</b><small>Giải phóng miền Nam, thống nhất</small></div>
<div class="arr"><span class="h">→</span><span class="v">↓</span></div>
<div class="node hot"><b>1986</b><small>Đại hội VI – Đổi mới</small></div>
</div>
<div class="stages" style="grid-template-columns:repeat(3,1fr)"><span>Chương 1 · 1930 – 1945</span><span>Chương 2 · 1945 – 1975</span><span>Chương 3 · 1975 – nay</span></div>
<div class="wbar" aria-label="Sự ra đời của Đảng">
<div class="c" style="flex:1">Chủ nghĩa Mác – Lênin<small>Nguyễn Ái Quốc truyền bá</small></div>
<div class="vv" style="flex:1">Phong trào công nhân<small>kết hợp với</small></div>
<div class="m" style="flex:1">Phong trào yêu nước<small>→ Đảng Cộng sản Việt Nam ra đời</small></div>
</div>`,
  chapters: CHAPTERS,
  formulas: FORMULAS,
  formulaTab: 'Sơ đồ & mốc',
  sources: [['all', 'Câu soạn từ slide', 'Soạn từ slide 3 chương, giải thích cả 4 đáp án.', () => true]],
  srcTag: null,
  quizBlurb: 'Luyện tập hoặc thi thử có đồng hồ, câu soạn từ slide, giải thích cả 4 đáp án.',
  footer: 'Câu hỏi và lý thuyết soạn từ slide bài giảng 3 chương môn Lịch sử Đảng Cộng sản Việt Nam; đáp án theo slide. Câu có ⚠ là chỗ slide khác với tài liệu khác. Kết quả làm bài được lưu trên trình duyệt của bạn.',
};
