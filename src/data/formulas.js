// Sơ đồ & mốc cần nhớ, lấy từ 3 file slide.
// Chỉ dùng ký hiệu có trong slide: dấu = + → => và các chữ viết tắt slide dùng
// (ĐCS, CSĐ, ĐDCSĐ, ANCSĐ, CSLĐ, QTCS, DTVN, NDVN, ĐQ, ĐQXL, PK, ĐCPK, GCVS, TS, TTS, CM, CMTG, GPDT, CMGPDT,
//  DCND, VT16, MB, MN, CTĐB, HNTW, ĐH, TW, BCT, NQ, CNH, HĐH, TKQĐ, KTTT, QHSX, NN, KT, VH, XH, HTCT, LLCM…).
// f: các dòng công thức (chuỗi, hoặc [nhãn, công thức]); k: giải thích [ký hiệu, nghĩa]; note: ghi chú.
export const FORMULAS = [
  // ---------- Chương 1 ----------
  { ch: 1, title: 'Sự ra đời của ĐCS Việt Nam', f: ['ĐCS Việt Nam = CN Mác – Lênin + Phong trào công nhân + Phong trào yêu nước'], k: [
    ['Phong trào yêu nước', 'nét đặc thù Việt Nam'],
  ] },
  { ch: 1, title: 'Hai mâu thuẫn cơ bản thời Pháp thuộc', f: ['DTVN – ĐQ Pháp (chủ yếu)', 'NDVN (nông dân) – ĐCPK'], k: [
    ['DTVN · NDVN', 'dân tộc Việt Nam · nhân dân Việt Nam'],
    ['ĐQ · ĐCPK', 'đế quốc xâm lược · địa chủ phong kiến'],
  ] },
  { ch: 1, title: 'Tổ chức tiền thân → 3 tổ chức cộng sản (1929)', f: ['Tâm tâm xã → Cộng sản đoàn → Hội VN Cách mạng Thanh niên', 'Hội VN Cách mạng Thanh niên → Đông Dương CSĐ + An Nam CSĐ', 'Tân Việt → Đông Dương CSLĐ'], k: [
    ['Mốc', 'Tâm tâm xã (1923) → Cộng sản đoàn (3/1925) → Hội VN Cách mạng Thanh niên (6/1925)'],
    ['Đông Dương CSĐ', '17/6/1929, 312 Khâm Thiên'],
    ['An Nam CSĐ', '8/1929'],
    ['Đông Dương CSLĐ', 'Đông Dương Cộng sản liên đoàn (9/1929)'],
    ['3/1929', 'chi bộ cộng sản đầu tiên: 5D Hàm Long, Hà Nội'],
  ], note: 'Hội VN Cách mạng Thanh niên: 3 vai trò = truyền bá Mác – Lênin + đào tạo cán bộ + lãnh đạo phong trào.' },
  { ch: 1, title: 'Hội nghị thành lập Đảng – 5 điểm lớn', f: ['Thành phần = 1 ĐB QTCS + 2 ĐB ĐDCSĐ + 2 ĐB ANCSĐ', '1. Hợp nhất các nhóm cộng sản', '2. Tên: ĐCS Việt Nam', '3. Chính cương + Điều lệ sơ lược', '4. Kế hoạch thống nhất trong nước', '5. Ban TW lâm thời 9 người'], k: [
    ['Thời gian', '6/1 – 7/2/1930, Hương Cảng; ĐB QTCS là Nguyễn Ái Quốc'],
    ['ĐB · QTCS', 'đại biểu · Quốc tế cộng sản'],
    ['Ban TW lâm thời', 'trong đó có 2 ĐB chi bộ cộng sản Trung Quốc ở Đông Dương'],
  ] },
  { ch: 1, title: 'Cương lĩnh 2/1930 – 6 nội dung', f: ['Phương hướng: TS dân quyền CM + Thổ địa CM → XH cộng sản', 'Nhiệm vụ = Chính trị + KT + VH – XH', 'Lực lượng = Toàn thể dân tộc (công – nông nòng cốt)', 'Lãnh đạo = GCVS, Đảng là đội tiên phong', 'CM Việt Nam = bộ phận CMTG'], k: [
    ['Chính trị', 'đánh đổ ĐQ Pháp + PK → độc lập; chính phủ & quân đội công nông'],
    ['Lực lượng', 'lôi kéo TTS, trí thức, trung nông; lợi dụng/trung lập phú nông, trung tiểu địa chủ, TB An Nam'],
    ['GCVS · CMTG', 'giai cấp vô sản · cách mạng thế giới (nhất là vô sản Pháp)'],
  ], note: 'Ý nghĩa: đáp ứng yêu cầu của ND + ngọn cờ đoàn kết + vận dụng đúng Mác – Lênin.' },
  { ch: 1, title: 'Cương lĩnh 2/1930 và Luận cương 10/1930', f: ['Giống: phương hướng + bạo lực CM + GCVS lãnh đạo + bộ phận CMTG', 'Luận cương: "thổ địa là cái cốt"; động lực = công + nông', 'Hạn chế => chưa đoàn kết rộng rãi'], k: [
    ['Luận cương', 'Trần Phú; đổi tên → ĐCS Đông Dương'],
    ['Hạn chế', 'không đặt chống ĐQ lên hàng đầu; đánh giá sai TTS, TS dân tộc, địa chủ vừa & nhỏ'],
  ] },
  { ch: 1, title: 'Các thời kỳ đấu tranh 1930–1945', f: ['1930–31 → 1932–35 → 1936–39 → 1939–45', '1930–31 => Tổng diễn tập lần 1', '1936–39 => Tổng diễn tập lần 2', '1939–45 => trực tiếp dẫn tới CM tháng Tám'], k: [
    ['1930–31', 'Xô viết Nghệ Tĩnh (1/5/1930): cao trào đầu tiên, chính quyền công nông'],
    ['1932–35', 'khôi phục; ĐH I (27–31/3/1935, Ma Cao): 3 nhiệm vụ, Tổng Bí thư Lê Hồng Phong'],
    ['1936–39', 'HN TW 7/1936 (Thượng Hải): kẻ thù = phản động thuộc địa; đòi tự do, dân chủ, cơm áo, hòa bình; công khai – hợp pháp'],
    ['1939–45', 'chuyển hướng chiến lược'],
  ] },
  { ch: 1, title: 'Chuyển hướng chỉ đạo chiến lược 1939–1941', f: ['11/1939: GPDT lên trước; tạm gác CM ruộng đất', '5/1941: GPDT lên hàng đầu + Việt Minh + Khởi nghĩa vũ trang'], k: [
    ['HN TW 11/1939', 'Bà Điểm; Mặt trận thống nhất DT phản đế ĐD; chuyển sang bí mật, bất hợp pháp'],
    ['HN TW 8 (5/1941)', 'lập Việt Minh 19/5/1941; Hội phản đế → Hội cứu quốc; chuẩn bị khởi nghĩa vũ trang'],
  ], note: '11/1939 = bước đầu chuyển hướng; 5/1941 = hoàn chỉnh.' },
  { ch: 1, title: 'Mốc 1944–1945 đến Tổng khởi nghĩa', f: ['12/1944 → 3/1945 → 8/1945 → 2/9/1945'], k: [
    ['22/12/1944', 'Đội VN Tuyên truyền Giải phóng quân – 34 đội viên – "chính trị trọng hơn quân sự"'],
    ['9–12/3/1945', 'Đình Bảng: Chỉ thị "Nhật – Pháp bắn nhau..." → kẻ thù: phát xít Nhật; cao trào kháng Nhật cứu nước'],
    ['13–15/8/1945', 'Ủy ban khởi nghĩa; Hội nghị toàn quốc (Tân Trào): "Phản đối xâm lược! Hoàn toàn độc lập! Chính quyền nhân dân!"'],
    ['14–28/8/1945', 'Tổng khởi nghĩa (15 ngày)'],
    ['2/9/1945', 'Bác Hồ đọc TNĐL (Tuyên ngôn Độc lập)'],
  ] },
  { ch: 1, title: 'CM tháng Tám: nguyên nhân + bài học', f: ['Nguyên nhân = Khách quan + Chủ quan', 'Chủ quan = Đảng lãnh đạo + 15 năm chuẩn bị + toàn dân', 'Bài học = 6'], k: [
    ['Khách quan', 'Nhật đầu hàng Đồng minh'],
    ['6 bài học', 'cờ độc lập dân tộc + toàn dân trên nền công – nông + lợi dụng mâu thuẫn kẻ thù + bạo lực CM + nghệ thuật khởi nghĩa & thời cơ + Đảng Mác – Lênin đủ sức lãnh đạo'],
  ] },

  // ---------- Chương 2 ----------
  { ch: 2, title: 'Sau CM tháng Tám – “ngàn cân treo sợi tóc”', f: ['3 thứ giặc = Giặc đói + Giặc dốt + Giặc ngoại xâm', 'Bắc VT16: 20 vạn Tưởng', 'Nam VT16: 1 vạn Anh + Pháp', '+ 6 vạn Nhật'], k: [
    ['VT16', 'vĩ tuyến 16'],
    ['Bắc VT16', 'quân Tưởng + Việt Quốc, Việt Cách'],
    ['Nam VT16', 'Pháp quay lại (23/9/1945 đánh Sài Gòn)'],
    ['6 vạn Nhật', 'chờ giải giáp (theo HN Pốtxđam 7–8/1945)'],
  ] },
  { ch: 2, title: 'Chỉ thị “Kháng chiến kiến quốc” (25/11/1945)', f: ['Khẩu hiệu: “Dân tộc trên hết, Tổ quốc trên hết”', 'Kẻ thù chính = thực dân Pháp', 'Biện pháp = Chính trị + KT + VH'], k: [
    ['Đối ngoại', 'thêm bạn bớt thù; Tưởng → “Hoa – Việt thân thiện”; Pháp → độc lập chính trị, nhân nhượng KT'],
    ['Chính trị', 'bầu Quốc hội 6/1/1946, Hiến pháp 1946'],
    ['KT', 'tuần lễ vàng, hũ gạo, tăng gia'],
    ['VH', 'bình dân học vụ'],
  ] },
  { ch: 2, title: 'Sách lược hòa hoãn 1945–1946', f: ['9/1945 → 3/1946: Hòa Tưởng + Đánh Pháp', '3/1946 → 12/1946: Hòa Pháp + Đuổi Tưởng', '6/3 → 9/3 → 14/9/1946'], k: [
    ['28/2/1946', 'Hiệp ước Hoa – Pháp → đổi đối tượng hòa hoãn'],
    ['6/3 → 9/3 → 14/9', 'Hiệp định sơ bộ → chỉ thị “Hòa để tiến” → Tạm ước (nhân nhượng cuối cùng)'],
  ], note: 'Bài học: giữ vững lãnh đạo Đảng + đoàn kết dựa vào dân + lợi dụng mâu thuẫn kẻ thù.' },
  { ch: 2, title: 'Đường lối kháng chiến chống Pháp', f: ['Mục tiêu: Đánh Pháp → Thống nhất + Độc lập', 'Nhiệm vụ = GPDT + Dân chủ mới', 'Phương châm = Toàn dân + Toàn diện + Trường kỳ + Tự lực cánh sinh'], k: [
    ['3 văn kiện', 'Toàn dân kháng chiến (12/12/1946) + Lời kêu gọi (HCM, 19/12/1946) + Kháng chiến nhất định thắng lợi (Trường Chinh, 1947)'],
    ['Trường kỳ', 'lâu dài'],
    ['Tự lực cánh sinh', 'dựa vào sức mình là chính'],
  ] },
  { ch: 2, title: 'Mốc quân sự chống Pháp', f: ['1947 → 1950 → 1953–54 → 7/5/1954 → 21/7/1954'], k: [
    ['1947', 'Việt Bắc thu đông → phá “đánh nhanh thắng nhanh”'],
    ['1950', 'Biên giới thu đông (kế hoạch Rơve) → giành chủ động chiến lược ở Bắc Bộ'],
    ['1953–54', 'kế hoạch Nava (18 tháng, “chuyển bại thành thắng”) → Đông Xuân 1953–1954; 6/12/1953 quyết định mở Điện Biên Phủ'],
    ['7/5/1954', 'Điện Biên Phủ toàn thắng'],
    ['Giơnevơ', '75 ngày; 20/7/1954 Hiệp định đình chỉ chiến sự; 21/7/1954 Tuyên bố cuối cùng (Mỹ không ký) → vĩ tuyến 17'],
  ] },
  { ch: 2, title: 'ĐH II (11–19/2/1951) = “Đại hội kháng chiến”', f: ['ĐCS Đông Dương → mỗi nước 1 đảng; VN: Đảng Lao động Việt Nam', 'Tính chất XH = DCND + 1 phần thuộc địa + nửa PK', 'Đối tượng chính = ĐQ Pháp + can thiệp Mỹ; phụ = PK phản động', 'Động lực = Công nhân + Nông dân + TTS + TS dân tộc + địa chủ yêu nước'], k: [
    ['Địa điểm', 'Chiêm Hóa – Tuyên Quang; HCM Chủ tịch Đảng, Trường Chinh Tổng Bí thư'],
    ['DCND', 'dân chủ nhân dân'],
  ] },
  { ch: 2, title: 'HNTW 1954–1959 → ĐH III', f: ['HNTW 6 → NQ BCT 9/1954 → HNTW 13 → 14 → 15 → 16'], k: [
    ['HNTW 6 (7/1954)', 'Mỹ = kẻ thù chính'],
    ['NQ BCT 9/1954', 'đấu tranh vũ trang → chính trị'],
    ['HNTW 13 (12/1957)', '2 chiến lược CM'],
    ['HNTW 14 (11/1958)', 'kế hoạch 3 năm 1958–1960'],
    ['HNTW 15 (1/1959)', 'khởi nghĩa giành chính quyền, chính trị + vũ trang → Đồng khởi 1959–1960'],
    ['HNTW 16 (4/1959)', '2 NQ: hợp tác hóa NN + cải tạo công thương nghiệp TB tư doanh'],
  ] },
  { ch: 2, title: 'ĐH III (9/1960): 1 Đảng – 2 chiến lược – 2 miền', f: ['MB: CM XHCN => quyết định nhất', 'MN: CM DTDCND => quyết định trực tiếp', 'Mục tiêu chung = Hòa bình + Thống nhất'], k: [
    ['MB · MN', 'miền Bắc (hậu thuẫn, căn cứ địa) · miền Nam (trực tiếp giải phóng MN)'],
    ['DTDCND', 'dân tộc dân chủ nhân dân'],
    ['Quan hệ', 'mật thiết, thúc đẩy lẫn nhau'],
    ['Từ 1965', 'HNTW 11, 12: MN = tiền tuyến lớn, MB = hậu phương lớn'],
  ] },
  { ch: 2, title: '4 chiến lược chiến tranh của Mỹ ở MN', f: ['Đơn phương → CTĐB → Cục bộ → Việt Nam hóa'], k: [
    ['Đơn phương', '1954–1960 → bị phá bởi Đồng khởi'],
    ['CTĐB', 'Chiến tranh đặc biệt (1961–1965) → phá sản cơ bản: Bình Giã, An Lão, Ba Gia, Đồng Xoài'],
    ['Cục bộ', '1965–1968 + chiến tranh phá hoại MB → Mậu Thân 1968'],
    ['Việt Nam hóa', '1969–1975 → Paris 27/1/1973 (Mỹ cút) → Xuân 1975 (ngụy nhào), 30/4/1975'],
  ] },
  { ch: 2, title: 'Ý nghĩa – Nguyên nhân – Bài học chống Mỹ', f: ['Ý nghĩa = Dân tộc + Quốc tế', 'Nguyên nhân = Đảng + Hậu phương MB + Cả nước + Đoàn kết quốc tế', 'Bài học = 2 ngọn cờ + Phương pháp đúng + xây dựng LLCM + Chỉ đạo của TW'], k: [
    ['Dân tộc', 'quét sạch xâm lược + hoàn thành CM DTDCND cả nước'],
    ['Quốc tế', 'thúc đẩy CMGPDT + CMTG'],
    ['2 ngọn cờ', 'độc lập dân tộc + CNXH'],
    ['LLCM', 'lực lượng cách mạng'],
  ], note: 'Chống Pháp – 5 bài học: đường lối đúng; kết hợp chống ĐQ + PK; hoàn thiện phương thức lãnh đạo; xây dựng lực lượng vũ trang; xây dựng Đảng.' },

  // ---------- Chương 3 ----------
  { ch: 3, title: 'Thống nhất đất nước về mặt nhà nước (1975–1976)', f: ['11/1975 → 4/1976 → 7/1976 → 12/1976'], k: [
    ['15–21/11/1975', 'Hội nghị hiệp thương chính trị Bắc – Nam (Sài Gòn)'],
    ['25/4/1976', 'Tổng tuyển cử bầu Quốc hội chung'],
    ['24/6 – 3/7/1976', 'Kỳ họp 1 Quốc hội: tên nước Cộng hòa XHCN Việt Nam; Thủ đô Hà Nội; Sài Gòn → Thành phố Hồ Chí Minh'],
    ['12/1976', 'ĐH IV: đổi tên Đảng thành ĐCS Việt Nam'],
  ] },
  { ch: 3, title: 'Đường lối CNH trước đổi mới', f: ['ĐH III → HNTW 7 (khóa III) → ĐH IV → ĐH V'], k: [
    ['ĐH III (9/1960)', 'CNH XHCN = nhiệm vụ trung tâm suốt TKQĐ'],
    ['HNTW 7 khóa III (6/1962)', 'ưu tiên CN nặng hợp lý + kết hợp công nghiệp – NN + CN nhẹ song song'],
    ['ĐH IV (12/1976)', 'ưu tiên CN nặng hợp lý trên cơ sở phát triển NN + CN nhẹ'],
    ['ĐH V (3/1982)', 'NN = mặt trận hàng đầu; CN nặng có mức độ, vừa sức => trên thực tế không làm đúng'],
    ['CN · NN', 'công nghiệp · nông nghiệp'],
  ] },
  { ch: 3, title: '5 đặc trưng CNH trước đổi mới', f: ['1. KT khép kín, hướng nội, thiên CN nặng', '2. Lao động + Tài nguyên + Viện trợ XHCN', '3. Kế hoạch hóa tập trung, không thừa nhận thị trường', '4. Chủ lực = Nhà nước + doanh nghiệp nhà nước', '5. Ham nhanh, ham lớn, không quan tâm hiệu quả'] },
  { ch: 3, title: 'Cơ chế kế hoạch hóa tập trung, quan liêu, bao cấp', f: ['Bao cấp = Qua giá + Qua tem phiếu + Qua cấp phát vốn', '=> khủng hoảng KT – XH'], k: [
    ['Đặc điểm', 'mệnh lệnh hành chính + chỉ tiêu pháp lệnh; can thiệp sâu, không chịu trách nhiệm vật chất; coi nhẹ hàng hóa – tiền tệ (“cấp phát – giao nộp”); bộ máy cồng kềnh'],
    ['Ý nghĩa', 'tập trung tối đa nguồn lực cho mục tiêu chủ yếu'],
    ['Hạn chế', 'thủ tiêu cạnh tranh, kìm hãm khoa học – công nghệ, triệt tiêu động lực'],
  ] },
  { ch: 3, title: 'Các bước đột phá đổi mới (1979–1988)', f: ['8/1979 → 1/1981 → 6/1985 → 12/1986 → 4/1988'], k: [
    ['8/1979', 'HNTW 6 khóa IV: làm cho sản xuất “bung ra” (đột phá 1)'],
    ['1/1981', 'Chỉ thị 100: khoán sản phẩm đến nhóm & người lao động'],
    ['6/1985', 'HNTW 8 khóa V: giá – lương – tiền, xóa bao cấp (đột phá 2)'],
    ['12/1986', 'ĐH VI: đổi mới toàn diện'],
    ['4/1988', 'NQ 10 (khoán 10): hộ xã viên là đơn vị KT tự chủ'],
  ], note: 'Các mốc 1979, 1981, 1985, 1988 là kiến thức chuẩn trong giáo trình; slide chỉ ghi chung “đổi mới từng phần 1979–1985”.' },
  { ch: 3, title: 'ĐH VI (12/1986) – quyết tâm đổi mới', f: ['Nhìn thẳng + Đánh giá đúng + Nói rõ sự thật', '3 chương trình KT = Lương thực, thực phẩm + Hàng tiêu dùng + Hàng xuất khẩu'], k: [
    ['Cơ cấu KT', 'bố trí lại cơ cấu KT đi đôi với đổi mới cơ chế quản lý'],
    ['Khác', 'phê phán sai lầm CNH 1960–1985; KT hàng hóa nhiều thành phần'],
  ] },
  { ch: 3, title: 'Nhận thức về KTTT qua các ĐH', f: ['ĐH VI → VII → VIII → IX … XIII'], k: [
    ['VI (1986) · VII (1991)', 'KT hàng hóa nhiều thành phần'],
    ['VIII (1996)', '+ vận hành theo cơ chế thị trường, có NN quản lý, định hướng XHCN'],
    ['IX (2001) → XIII (2021)', 'KTTT định hướng XHCN = MÔ HÌNH KT TỔNG QUÁT'],
    ['CNH', 'ĐH VIII: đẩy mạnh CNH, HĐH; ĐH IX–X: rút ngắn; ĐH XIII: khoa học – công nghệ, đổi mới sáng tạo, CM công nghiệp 4.0'],
  ] },
  { ch: 3, title: 'KTTT định hướng XHCN (ĐH X)', f: ['KT nhà nước + KT tập thể = nền tảng', 'Phân phối = Theo lao động (chủ đạo) + Theo vốn + Phúc lợi', 'Quản lý = ND làm chủ + NN quản lý + Đảng lãnh đạo'], k: [
    ['Mục đích', 'dân giàu, nước mạnh, dân chủ, công bằng, văn minh'],
    ['Thành phần', 'KT nhà nước chủ đạo; KT tập thể củng cố; KT tư nhân = động lực quan trọng; KT có vốn ĐT nước ngoài khuyến khích'],
    ['XH', 'tiến bộ, công bằng ngay trong từng bước'],
    ['NN', 'nhà nước pháp quyền XHCN'],
  ] },
  { ch: 3, title: 'Đặc trưng CNXH: Cương lĩnh 1991 → 2011', f: ['Cương lĩnh 1991 = 6 đặc trưng', 'Cương lĩnh 2011 = 6 (điều chỉnh) + 2 mới'], k: [
    ['6 (1991)', 'ND lao động làm chủ · KT phát triển cao + công hữu tư liệu sản xuất chủ yếu · VH tiên tiến, đậm đà bản sắc · con người giải phóng · dân tộc bình đẳng · hữu nghị với các nước'],
    ['2 mới (2011)', 'dân giàu, nước mạnh, dân chủ, công bằng, văn minh + NN pháp quyền XHCN của dân, do dân, vì dân, do ĐCS lãnh đạo'],
    ['Điều chỉnh KT', '“công hữu tư liệu sản xuất chủ yếu” → “QHSX tiến bộ phù hợp”'],
  ] },
  { ch: 3, title: 'HTCT – VH – đối ngoại', f: ['HTCT = Đảng + NN + Mặt trận Tổ quốc + 5 đoàn thể', 'Đảng lãnh đạo + NN quản lý + ND làm chủ', '“Chuyên chính vô sản” → “HTCT” (3/1989)'], k: [
    ['HTCT', 'hệ thống chính trị'],
    ['5 đoàn thể', 'Công đoàn, Đoàn Thanh niên, Phụ nữ, Cựu chiến binh, Nông dân'],
    ['3/1989', 'HNTW 6 khóa VI'],
    ['VH', '1943 dân tộc – khoa học – đại chúng → ĐH III nội dung XHCN, tính dân tộc → đổi mới: tiên tiến, đậm đà bản sắc dân tộc'],
    ['Đối ngoại', 'ĐH VI hợp tác với tất cả → ĐH VII “muốn là bạn” → ĐH IX “sẵn sàng là bạn, đối tác tin cậy”'],
    ['Mốc', 'LHQ 20/9/1977 · SEV 29/6/1978 · Mỹ bỏ cấm vận 3/2/1994 · ASEAN 28/7/1995 · WTO 11/1/2007 (thành viên 150)'],
  ] },
];
