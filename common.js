/**
 * COWAY VINA E-LEARNING — CORE CONFIG, AUTH, CURRICULUM (MẢNG / LỘ TRÌNH), SHELL & API CLIENT (v3.0)
 * Tác giả & Quản trị: Nguyễn Đức Lương - 0966545091 - luongnd@cowayvina.com.vn
 *
 * v3.0:
 *  - Giao diện mới (font Inter, header 5 mục, footer liên kết).
 *  - 3 mảng đào tạo: Cody • HP • Nội bộ, phân quyền theo tài khoản.
 *  - Lộ trình (chuyên đề) có ảnh, mô tả, cờ "cần hoàn thành" — chỉnh được từ trang Admin.
 *  - Cấu hình mảng/lộ trình/phân quyền được lưu như 1 mục hệ thống (type = sys_config)
 *    trong bảng Tin tức & Tham khảo, nên KHÔNG cần sửa Google Apps Script.
 */
(function () {
  'use strict';

  const CONFIG = {
    // 1. LINK GOOGLE APPS SCRIPT WEB APP ĐANG CHẠY CỦA BẠN:
    GAS_API_URL: 'https://script.google.com/macros/s/AKfycbxoxXrS9v5HmEe2hryn0-MkoCmlC3MlP_KA-92l10LIn4FdvQOm_luOGNjW2FuKNVTw0w/exec',

    // 2. LOGO TRÊN TAB TRÌNH DUYỆT (FAVICON):
    // Để trống '' sẽ tự động hiện logo vuông xanh Coway (CW).
    // Nếu bạn tải file ảnh logo riêng lên GitHub (ví dụ 'logo.png'), chỉ cần điền 'logo.png' vào đây:
    FAVICON_URL: '',
    // Logo hiển thị ở đầu trang (để trống = ô vuông CW). Có thể đổi trong Admin › Trang chủ & Giao diện.
    LOGO_URL: '',
    // Ảnh nền trang đăng nhập cho máy chưa từng đăng nhập (để trống = img/login-bg.svg)
    LOGIN_BG_URL: '',

    // 3. CẤU HÌNH LIÊN KẾT HỖ TRỢ HP & HỆ SINH THÁI COWAY:
    AI_ASSISTANT_URL: 'https://emacoway.github.io/cowayfaq/index.html#tro-ly',
    COWAY_HUB_URL: 'https://emacoway.github.io/cowayvinahub/',
    FAQ_URL: 'https://emacoway.github.io/cowayfaq/index.html',

    HOTLINE: '0966545091',
    ZALO_URL: 'https://zalo.me/0966545091',
    FANPAGE_URL: 'https://www.facebook.com/cowayvina.hanoi',
    FORMSUBMIT_URL: 'https://formsubmit.co/ducluong1990@gmail.com',

    // 4. THÔNG TIN NGƯỜI TẠO WEBSITE:
    CREATOR_NAME: 'Nguyễn Đức Lương',
    CREATOR_PHONE: '0966545091',
    CREATOR_EMAIL: 'edu_infor@cowayvina.com.vn',
    NOTIFY_EMAIL: 'ducluong1990@gmail.com'
  };

  // Biểu tượng Favicon SVG màu xanh Coway sắc nét mặc định
  const DEFAULT_SVG_FAVICON = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#00a8e8"/><stop offset="100%" stop-color="#006ba6"/>' +
    '</linearGradient></defs>' +
    '<rect width="64" height="64" rx="15" fill="url(#g)"/>' +
    '<text x="32" y="41" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="26" fill="#ffffff">CW</text>' +
    '</svg>'
  );

  // Giữ lại danh sách 11 chuyên đề HP cũ (tương thích ngược với dữ liệu bài học đã có)
  const DEFAULT_CATEGORIES = [
    { id: 'CAT01', name: '1. Tổng quan Coway Global & Coway Vina', required: true },
    { id: 'CAT02', name: '2. Heart Service', required: true },
    { id: 'CAT03', name: '3. Đội ngũ Coway', required: true },
    { id: 'CAT04', name: '4. Hệ thống máy lọc không khí', required: true },
    { id: 'CAT05', name: '5. Hệ thống máy lọc nước', required: true },
    { id: 'CAT06', name: '6. CCP', required: true },
    { id: 'CAT07', name: '7. Quy chế tuân thủ', required: true },
    { id: 'CAT08', name: '8. Dữ liệu cá nhân', required: true },
    { id: 'CAT09', name: '9. Gói SP/DV, Thanh toán, Khu vực, Key-in & Net Sales', required: true },
    { id: 'CAT10', name: '10. Chính sách bán hàng và chính sách hoa hồng', required: true },
    { id: 'CAT11', name: '11. Hệ thống video kỹ năng mềm', required: false }
  ];

  /* ==================== MẢNG ĐÀO TẠO & LỘ TRÌNH MẶC ĐỊNH ==================== */
  // Ảnh có sẵn trong thư mục img/ (Admin có thể chọn hoặc dán link ảnh khác)
  const IMAGE_LIBRARY = [
    'img/track-cody.svg', 'img/track-hp.svg', 'img/track-noibo.svg',
    'img/m-overview.svg', 'img/m-heart.svg', 'img/m-team.svg', 'img/m-air.svg', 'img/m-water.svg',
    'img/m-ccp.svg', 'img/m-compliance.svg', 'img/m-privacy.svg', 'img/m-payment.svg',
    'img/m-commission.svg', 'img/m-softskill.svg', 'img/m-cody-role.svg', 'img/m-homecare.svg',
    'img/m-tools.svg', 'img/m-airtech.svg', 'img/m-safety.svg', 'img/m-culture.svg',
    'img/m-docs.svg', 'img/m-laptop.svg', 'img/lesson-default.svg', 'img/news.svg',
    'img/ema.svg', 'img/hub.svg', 'img/g-training-1.svg', 'img/g-training-2.svg',
    'img/g-honor-1.svg', 'img/g-honor-2.svg', 'img/g-activity-1.svg', 'img/g-activity-2.svg', 'img/avatar.svg',
    'img/banner-1.svg', 'img/banner-2.svg', 'img/hero.svg', 'img/login-bg.svg', 'img/locked.svg',
    'img/track-ctlt.svg', 'img/m-repair.svg', 'img/m-electric.svg'
  ];

  const TONES = ['cream', 'sky', 'mint', 'peach', 'lilac', 'rose', 'ice'];

  const DEFAULT_CURRICULUM = {
    version: 2,
    saved_at: '',
    defaultTracks: ['HP'],
    home: {
      hero_title: 'Học nhẹ nhàng,\ntiến bộ mỗi ngày',
      hero_sub: 'Không gian học tập của gia đình Coway Vina — học mọi lúc, trên mọi thiết bị.',
      // Banner trượt ngang: image = ảnh nền toàn khung, bg = màu nền khi không có ảnh,
      // art = ảnh minh họa bên phải (tùy chọn), text = 'light' (chữ trắng) hoặc 'dark' (chữ đậm)
      slides: [
        { title: 'Học nhẹ nhàng,\ntiến bộ mỗi ngày', sub: 'Không gian học tập của gia đình Coway Vina — học mọi lúc, trên mọi thiết bị.', btn_text: 'Vào chương trình học', btn_link: 'learn.html', image: 'img/banner-1.svg', bg: '#1f6fa8', art: '', text: 'light' },
        { title: '3 mảng đào tạo\nCody • HP • Nội bộ', sub: 'Mỗi mảng một lộ trình riêng, bài học ngắn và dễ hiểu.', btn_text: 'Xem lộ trình', btn_link: 'learn.html', image: '', bg: '#fdf0dc', art: 'img/track-cody.svg', text: 'dark' },
        { title: 'Gặp gỡ\nđội ngũ EMA', sub: 'Những người luôn đồng hành cùng bạn trên hành trình học tập.', btn_text: 'Tìm hiểu thêm', btn_link: 'ema.html', image: '', bg: '#e2f4e1', art: 'img/ema.svg', text: 'dark' }
      ],
      intro_title: 'Giới thiệu chung',
      intro_text: 'Coway E-Learning giúp bạn nắm vững sản phẩm, dịch vụ và kỹ năng làm việc tại Coway Vina qua những bài học video ngắn, dễ hiểu.',
      highlights: [
        { icon: 'play', title: 'Video ngắn gọn', text: 'Mỗi bài chỉ vài phút, xem trên điện thoại hay máy tính đều tiện.' },
        { icon: 'path', title: 'Lộ trình rõ ràng', text: 'Biết mình đang ở đâu và bước tiếp theo là gì.' },
        { icon: 'heart', title: 'Luôn có người đồng hành', text: 'Đội ngũ EMA sẵn sàng hỗ trợ khi bạn cần.' }
      ]
    },
    ema: {
      hero_title: 'Đội ngũ EMA',
      hero_sub: 'Những người xây dựng nội dung và đồng hành cùng bạn trên hành trình học tập tại Coway Vina.',
      intro: 'EMA là đội ngũ phụ trách đào tạo tại Coway Vina. Chúng mình xây dựng bài học, tổ chức lớp đào tạo và hỗ trợ mỗi thành viên phát triển mỗi ngày.',
      mission: 'Giúp mỗi thành viên Coway Vina tự tin với sản phẩm, dịch vụ và kỹ năng — để mang sức khỏe đến từng gia đình Việt.',
      goals: [
        { icon: 'book', title: 'Chuẩn hóa kiến thức', text: 'Nội dung đào tạo thống nhất, cập nhật và dễ hiểu.' },
        { icon: 'users', title: 'Đồng hành mỗi ngày', text: 'Luôn sẵn sàng giải đáp và hỗ trợ khi bạn cần.' },
        { icon: 'star', title: 'Ghi nhận & vinh danh', text: 'Tôn vinh những cá nhân học tốt, làm tốt.' },
        { icon: 'heart', title: 'Lan tỏa văn hóa Coway', text: 'Gắn kết đội ngũ bằng sự tận tâm và tử tế.' }
      ],
      members: [
        { name: 'Nguyễn Đức Lương', role: 'Quản trị hệ thống & Đào tạo', desc: '', photo: '', phone: '0966545091', email: 'edu_infor@cowayvina.com.vn' }
      ],
      gallery_training: [
        { image: 'img/g-training-1.svg', caption: 'Lớp đào tạo sản phẩm (ảnh minh họa)', date: '' },
        { image: 'img/g-training-2.svg', caption: 'Workshop kỹ năng tư vấn (ảnh minh họa)', date: '' }
      ],
      gallery_honors: [
        { image: 'img/g-honor-1.svg', caption: 'Vinh danh học viên xuất sắc (ảnh minh họa)', date: '' },
        { image: 'img/g-honor-2.svg', caption: 'Trao chứng nhận hoàn thành (ảnh minh họa)', date: '' }
      ],
      gallery_activities: [
        { image: 'img/g-activity-1.svg', caption: 'Team building EMA (ảnh minh họa)', date: '' },
        { image: 'img/g-activity-2.svg', caption: 'Mừng sinh nhật đội ngũ (ảnh minh họa)', date: '' }
      ]
    },
    tracks: [
      { id: 'CODY', name: 'Cody', tagline: 'Kỹ thuật & chăm sóc tại nhà', desc: 'Lắp đặt, vệ sinh và chăm sóc thiết bị cho khách hàng.', image: 'img/track-cody.svg', tone: 'cream', sequential: false, order: 1 },
      { id: 'HP', name: 'HP', tagline: 'Health Planner — Tư vấn sức khỏe', desc: 'Sản phẩm, chính sách và kỹ năng tư vấn cho Health Planner.', image: 'img/track-hp.svg', tone: 'sky', sequential: false, order: 2 },
      { id: 'NOIBO', name: 'Nội bộ', tagline: 'Đồng nghiệp văn phòng', desc: 'Văn hóa, quy trình và công cụ làm việc tại Coway Vina.', image: 'img/track-noibo.svg', tone: 'mint', sequential: false, order: 3 },
      { id: 'CTLT', name: 'CT & LT', tagline: 'Kỹ thuật viên lắp đặt & sửa chữa', desc: 'Lắp đặt chuẩn, chẩn đoán và sửa chữa máy cho khách hàng.', image: 'img/track-ctlt.svg', tone: 'peach', sequential: false, order: 4 }
    ],
    modules: [
      { id: 'CAT01', track: 'HP', name: 'Tổng quan Coway', desc: 'Câu chuyện Coway Global & Coway Vina.', image: 'img/m-overview.svg', required: true, order: 1 },
      { id: 'CAT02', track: 'HP', name: 'Heart Service', desc: 'Dịch vụ chăm sóc định kỳ cho khách hàng.', image: 'img/m-heart.svg', required: true, order: 2 },
      { id: 'CAT03', track: 'HP', name: 'Đội ngũ Coway', desc: 'Vai trò của HP, HM và Cody.', image: 'img/m-team.svg', required: true, order: 3 },
      { id: 'CAT04', track: 'HP', name: 'Máy lọc không khí', desc: 'Công nghệ màng lọc và các dòng máy.', image: 'img/m-air.svg', required: true, order: 4 },
      { id: 'CAT05', track: 'HP', name: 'Máy lọc nước', desc: 'Công nghệ lọc và các dòng máy.', image: 'img/m-water.svg', required: true, order: 5 },
      { id: 'CAT06', track: 'HP', name: 'Chương trình CCP', desc: 'Chương trình và nghiệp vụ CCP.', image: 'img/m-ccp.svg', required: true, order: 6 },
      { id: 'CAT07', track: 'HP', name: 'Quy chế tuân thủ', desc: 'Chuẩn mực thương hiệu Coway.', image: 'img/m-compliance.svg', required: true, order: 7 },
      { id: 'CAT08', track: 'HP', name: 'Dữ liệu cá nhân', desc: 'Bảo vệ thông tin khách hàng.', image: 'img/m-privacy.svg', required: true, order: 8 },
      { id: 'CAT09', track: 'HP', name: 'Gói dịch vụ & Thanh toán', desc: 'Gói SP/DV, khu vực, Key-in & Net Sales.', image: 'img/m-payment.svg', required: true, order: 9 },
      { id: 'CAT10', track: 'HP', name: 'Chính sách bán hàng', desc: 'Chính sách bán hàng và hoa hồng HP.', image: 'img/m-commission.svg', required: true, order: 10 },
      { id: 'CAT11', track: 'HP', name: 'Kỹ năng mềm', desc: 'Tư vấn và chăm sóc khách hàng.', image: 'img/m-softskill.svg', required: false, order: 11 },

      { id: 'CODY01', track: 'CODY', name: 'Vai trò của Cody', desc: 'Công việc và giá trị của một Cody.', image: 'img/m-cody-role.svg', required: true, order: 1 },
      { id: 'CODY02', track: 'CODY', name: 'Heart Service tại nhà', desc: 'Quy trình chăm sóc tại nhà khách hàng.', image: 'img/m-homecare.svg', required: true, order: 2 },
      { id: 'CODY03', track: 'CODY', name: 'Kỹ thuật máy lọc nước', desc: 'Lắp đặt, thay lõi và vệ sinh.', image: 'img/m-tools.svg', required: true, order: 3 },
      { id: 'CODY04', track: 'CODY', name: 'Kỹ thuật máy lọc không khí', desc: 'Thay màng lọc và bảo dưỡng.', image: 'img/m-airtech.svg', required: true, order: 4 },
      { id: 'CODY05', track: 'CODY', name: 'An toàn lao động', desc: 'Làm việc an toàn mỗi ngày.', image: 'img/m-safety.svg', required: true, order: 5 },
      { id: 'CODY06', track: 'CODY', name: 'Giao tiếp với khách hàng', desc: 'Tạo thiện cảm trong mỗi lần ghé thăm.', image: 'img/m-softskill.svg', required: false, order: 6 },

      { id: 'NB01', track: 'NOIBO', name: 'Văn hóa Coway', desc: 'Giá trị và cách chúng ta làm việc cùng nhau.', image: 'img/m-culture.svg', required: true, order: 1 },
      { id: 'NB02', track: 'NOIBO', name: 'Nội quy & Quy trình', desc: 'Những quy định cần biết.', image: 'img/m-docs.svg', required: true, order: 2 },
      { id: 'NB03', track: 'NOIBO', name: 'Công cụ làm việc', desc: 'Hệ thống và phần mềm nội bộ.', image: 'img/m-laptop.svg', required: false, order: 3 },
      { id: 'NB04', track: 'NOIBO', name: 'Bảo mật thông tin', desc: 'Giữ an toàn dữ liệu công ty.', image: 'img/m-privacy.svg', required: true, order: 4 },

      { id: 'CTLT01', track: 'CTLT', name: 'Quy trình lắp đặt chuẩn', desc: 'Các bước lắp đặt đúng chuẩn Coway.', image: 'img/m-tools.svg', required: true, order: 1 },
      { id: 'CTLT02', track: 'CTLT', name: 'Lắp đặt máy lọc nước', desc: 'Đấu nối, kiểm tra và bàn giao máy.', image: 'img/m-water.svg', required: true, order: 2 },
      { id: 'CTLT03', track: 'CTLT', name: 'Lắp đặt máy lọc không khí', desc: 'Lắp đặt, cài đặt và hướng dẫn sử dụng.', image: 'img/m-airtech.svg', required: true, order: 3 },
      { id: 'CTLT04', track: 'CTLT', name: 'Chẩn đoán & sửa chữa', desc: 'Nhận biết lỗi thường gặp và cách xử lý.', image: 'img/m-repair.svg', required: true, order: 4 },
      { id: 'CTLT05', track: 'CTLT', name: 'An toàn điện & nước', desc: 'Làm việc an toàn tại nhà khách hàng.', image: 'img/m-electric.svg', required: true, order: 5 },
      { id: 'CTLT06', track: 'CTLT', name: 'Giao tiếp với khách hàng', desc: 'Lịch sự, gọn gàng trong mỗi lần ghé thăm.', image: 'img/m-softskill.svg', required: false, order: 6 }
    ],
    lessonMeta: {},
    newsMeta: {},
    access: {},
    theme: {
      logo: '',
      logo_has_text: false,
      favicon: '',
      login_bg: '',
      sections: {
        intro: { color: '#ffffff', image: '', overlay: 0 },
        programs: { color: '#eef6fc', image: '', overlay: 0 },
        news: { color: '#eef6fc', image: '', overlay: 0 }
      }
    }
  };

  const SYS_CONFIG_TYPE = 'sys_config';
  const SYS_CONFIG_TITLE = 'curriculum';

  function isDemoMode() {
    return !CONFIG.GAS_API_URL || CONFIG.GAS_API_URL.indexOf('https://script.google.com/') !== 0;
  }

  /* ==================== SAFE DOM BUILDER (CHỐNG XSS) ==================== */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        const val = attrs[k];
        if (val === null || val === undefined || val === false) return;
        if (k === 'className') node.className = String(val);
        else if (k === 'text') node.textContent = String(val);
        else if (k.indexOf('on') === 0 && typeof val === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(k, String(val));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (c === null || c === undefined || c === false) return;
        node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      });
    } else if (typeof children === 'string') {
      node.textContent = children;
    }
    return node;
  }

  function clearEl(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function sanitizeText(str) {
    return String(str || '')
      .replace(/[<>]/g, '')
      .replace(/javascript:/gi, '')
      .trim();
  }

  // Đổi link chia sẻ Google Drive thành link ảnh hiển thị được
  function normalizeImageUrl(url) {
    const s = String(url || '').trim();
    const m = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([a-zA-Z0-9_-]{20,})/);
    if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1600';
    return s;
  }

  // Chỉ cho phép ảnh nội bộ (img/...) hoặc link https:// — chặn data:/javascript:
  function safeImageUrl(url, fallback) {
    const s = normalizeImageUrl(url);
    if (/^https:\/\/[^\s"'<>]+$/i.test(s)) return s;
    if (/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s) && s.length < 60000) return s;
    if (/^(\.\/)?img\/[a-z0-9_\-./]+\.(svg|png|jpe?g|webp|gif)$/i.test(s)) return s;
    return fallback === undefined ? 'img/lesson-default.svg' : fallback;
  }

  function imgEl(url, alt, className, fallback) {
    const fb = fallback || 'img/lesson-default.svg';
    const node = el('img', { src: safeImageUrl(url, fb), alt: alt || '', className: className || '', loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' });
    node.addEventListener('error', function onErr() {
      node.removeEventListener('error', onErr);
      node.src = fb;
    });
    return node;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec || 0)));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? '0' + m : String(m)) + ':' + (r < 10 ? '0' + r : String(r));
  }

  function toast(msg) {
    const old = document.getElementById('cw-toast');
    if (old) old.remove();
    const box = el('div', { id: 'cw-toast', className: 'toast-box', role: 'status', text: msg });
    document.body.appendChild(box);
    setTimeout(function () {
      if (box.parentNode) box.remove();
    }, 3600);
  }

  /* ==================== BỘ ICON NÉT MẢNH (SVG TĨNH) ==================== */
  const ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    back: '<path d="M15 6l-6 6 6 6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 16l-4-4 4-4M6 12h10"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
    home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h6M7 12h10M7 16h10"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    path: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.8 9.8 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    sparkle: '<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>'
  };

  function icon(name, size) {
    const s = size || 18;
    const span = document.createElement('span');
    span.className = 'ico';
    span.setAttribute('aria-hidden', 'true');
    // Nội dung SVG là hằng số định nghĩa sẵn ở trên (không lấy từ dữ liệu người dùng)
    span.innerHTML = '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
    return span;
  }

  /* ==================== GẮN LOGO FAVICON CHO MỌI TRANG ==================== */
  /* ==================== LOGO, BIỂU TƯỢNG WEB & ẢNH NỀN ĐĂNG NHẬP ==================== */
  // Lưu trên máy (không xóa khi đăng xuất) để trang đăng nhập cũng hiện đúng logo/ảnh nền
  function getBrand() {
    let b = {};
    try { b = JSON.parse(localStorage.getItem('cw_brand') || '{}') || {}; } catch (e) { b = {}; }
    return {
      logo: b.logo || CONFIG.LOGO_URL || '',
      logo_has_text: Boolean(b.logo ? b.logo_has_text : false),
      favicon: b.favicon || CONFIG.FAVICON_URL || '',
      login_bg: b.login_bg || CONFIG.LOGIN_BG_URL || ''
    };
  }

  function brandMarkChildren(brand) {
    const b = brand || getBrand();
    const kids = [];
    const logo = b.logo ? safeImageUrl(b.logo, '') : '';
    if (logo) kids.push(el('img', { src: logo, alt: 'Coway E-Learning', className: 'brand-logo' + (b.logo_has_text ? ' wide' : ''), referrerpolicy: 'no-referrer' }));
    else kids.push(el('span', { className: 'brand-dot', text: 'CW' }));
    if (!(logo && b.logo_has_text)) {
      kids.push(el('span', { className: 'brand-text' }, [
        el('span', { className: 'brand-word', text: 'coway' }),
        el('span', { className: 'brand-sub', text: 'E-Learning' })
      ]));
    }
    return kids;
  }

  function mountFavicon() {
    const b = getBrand();
    const custom = safeImageUrl(b.favicon || b.logo, '');
    const iconHref = custom || DEFAULT_SVG_FAVICON;
    let iconType = 'image/png';
    if (!custom || /\.svg(\?|$)/i.test(custom)) iconType = 'image/svg+xml';
    else if (/^data:image\/(\w+)/.test(custom)) iconType = 'image/' + custom.match(/^data:image\/(\w+)/)[1];

    document.querySelectorAll("link[rel*='icon']").forEach(function (n) {
      if (n.rel !== 'apple-touch-icon') n.remove();
    });
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = iconType;
    link.href = iconHref;
    document.head.appendChild(link);

    let appleLink = document.querySelector("link[rel='apple-touch-icon']");
    if (!appleLink) {
      appleLink = document.createElement('link');
      appleLink.rel = 'apple-touch-icon';
      document.head.appendChild(appleLink);
    }
    appleLink.href = iconHref;
  }

  // Cập nhật logo/biểu tượng theo cấu hình mới nhất (gọi sau khi tải dữ liệu)
  function applyBrand(theme) {
    if (!theme) return;
    const next = {
      logo: theme.logo || '',
      logo_has_text: Boolean(theme.logo_has_text),
      favicon: theme.favicon || '',
      login_bg: theme.login_bg || ''
    };
    const prev = localStorage.getItem('cw_brand') || '';
    const str = JSON.stringify(next);
    try { localStorage.setItem('cw_brand', str); } catch (e) {}
    if (prev === str) return;
    mountFavicon();
    document.querySelectorAll('.brand-mark').forEach(function (node) {
      clearEl(node);
      brandMarkChildren(getBrand()).forEach(function (c) { node.appendChild(c); });
    });
  }

  /* ==================== TẠO Ô MẬT KHẨU CHỐNG HỘP THOẠI ĐEN CHROME ==================== */
  function supportsCssMask() {
    return Boolean(
      (window.CSS && CSS.supports && CSS.supports('-webkit-text-security', 'disc')) ||
      ('webkitTextSecurity' in document.documentElement.style)
    );
  }

  function createMaskedPasswordInput(inputId, placeholderText) {
    const useCssMask = supportsCssMask();
    const input = el('input', {
      type: useCssMask ? 'text' : 'password',
      id: inputId,
      className: 'form-control' + (useCssMask ? ' pass-mask' : ''),
      placeholder: placeholderText || 'Mật khẩu',
      autocomplete: useCssMask ? 'off' : 'new-password',
      autocorrect: 'off',
      autocapitalize: 'off',
      spellcheck: 'false'
    });

    const toggleBtn = el('button', {
      type: 'button',
      className: 'pass-toggle-btn',
      'aria-label': 'Hiện mật khẩu',
      title: 'Hiện / ẩn mật khẩu'
    }, [icon('eye', 20)]);

    toggleBtn.addEventListener('click', function () {
      let shown;
      if (useCssMask) {
        shown = input.classList.toggle('unmasked');
      } else {
        shown = input.type === 'password';
        input.type = shown ? 'text' : 'password';
      }
      clearEl(toggleBtn);
      toggleBtn.appendChild(icon(shown ? 'eyeOff' : 'eye', 20));
      toggleBtn.setAttribute('aria-label', shown ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
      input.focus();
    });

    const wrap = el('div', { className: 'pass-wrap' }, [input, toggleBtn]);
    return { wrap: wrap, input: input };
  }

  /* ==================== QUẢN LÝ PHIÊN ĐĂNG NHẬP ==================== */
  function getSession() {
    try {
      const raw = localStorage.getItem('cw_elearning_session');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(token, user) {
    localStorage.setItem('cw_elearning_session', JSON.stringify({ token: token, user: user }));
  }

  function clearSession() {
    localStorage.removeItem('cw_elearning_session');
    sessionStorage.removeItem('cw_show_pw_prompt');
    sessionStorage.removeItem('cw_app_cache');
    Object.keys(localStorage).forEach(function (k) {
      if (k.indexOf('cw_last_app_') === 0) localStorage.removeItem(k);
    });
  }

  function requireAuth(adminOnly) {
    const sess = getSession();
    if (!sess || !sess.token || !sess.user) {
      window.location.replace('index.html');
      return null;
    }
    if (adminOnly && sess.user.role !== 'admin') {
      window.location.replace('home.html');
      return null;
    }
    return sess;
  }

  /* ==================== KIỂM TRA BIỂU MẪU FORMSUBMIT ==================== */
  function bindFormSubmitValidation(formEl) {
    if (!formEl) return;
    formEl.addEventListener('submit', function (ev) {
      const honey = formEl.querySelector('input[name="_honey"]');
      if (honey && honey.value) {
        ev.preventDefault();
        return;
      }
      const inputs = formEl.querySelectorAll('input[type="text"], input[type="tel"], input[type="email"], textarea');
      for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].name === '_honey') continue;
        inputs[i].value = sanitizeText(inputs[i].value);
        if (inputs[i].hasAttribute('required') && !inputs[i].value) {
          ev.preventDefault();
          toast('Bạn điền giúp đủ các ô cần thiết nhé.');
          inputs[i].focus();
          return;
        }
      }
    });
  }

  /* ==================== CẤU HÌNH MẢNG / LỘ TRÌNH / PHÂN QUYỀN ==================== */
  function deepCopy(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function decodeEntities(str) {
    return String(str || '')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&#x27;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  }

  /*
   * CÁCH LƯU CẤU HÌNH (v3.1):
   * - Cấu hình được nén Base64 và chia thành nhiều mảnh nhỏ, mỗi mảnh là 1 mục "Tài liệu tham khảo"
   *   (type = ref) với nội dung bắt đầu bằng "CWCFG1|". Máy chủ không cần hỗ trợ loại mục mới.
   * - Nhận diện theo nội dung (không phụ thuộc type), nên dù máy chủ đổi type vẫn đọc được.
   * - Vẫn đọc được bản lưu kiểu cũ (type = sys_config / title = curriculum) để tương thích.
   */
  const CFG_PREFIX = 'CWCFG1|';

  function utf8ToB64url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64urlToUtf8(b64) {
    let s = String(b64 || '').replace(/[^A-Za-z0-9\-_]/g, '').replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  // Mảnh cấu hình: CWCFG1|<saved_at>|<thứ tự>|<tổng số mảnh>|<độ dài>|<dữ liệu>
  function parseChunk(item) {
    const raw = String((item && item.content_or_url) || '').trim();
    if (raw.indexOf(CFG_PREFIX) !== 0) return null;
    const parts = raw.split('|');
    if (parts.length < 6) return { item: item, broken: true };
    const data = parts.slice(5).join('|');
    return {
      item: item,
      savedAt: parts[1],
      idx: Number(parts[2]),
      total: Number(parts[3]),
      len: Number(parts[4]),
      data: data,
      intact: data.length === Number(parts[4])
    };
  }

  function parseLegacyItem(item) {
    const raw = String((item && item.content_or_url) || '').trim();
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) {}
    try { return JSON.parse(decodeEntities(raw)); } catch (e2) {}
    return null;
  }

  function isLegacyConfig(item) {
    if (!item) return false;
    if (String(item.type || '').toLowerCase() === SYS_CONFIG_TYPE) return true;
    const t = String(item.title || '').trim().toLowerCase();
    const c = String(item.content_or_url || '').trim();
    return t === SYS_CONFIG_TITLE && (c.charAt(0) === '{' || c.indexOf('&') === 0);
  }

  function isSysConfigItem(item) {
    if (!item) return false;
    if (String(item.content_or_url || '').trim().indexOf(CFG_PREFIX) === 0) return true;
    return isLegacyConfig(item);
  }

  // Bỏ các mục cấu hình hệ thống khỏi danh sách tin tức / tham khảo hiển thị
  function publicNewsRefs(items) {
    return (items || []).filter(function (i) { return !isSysConfigItem(i); });
  }

  function findConfigItems(items) {
    return (items || []).filter(isSysConfigItem);
  }

  // Đọc cấu hình mới nhất còn nguyên vẹn
  function readConfig(newsRefs) {
    const groups = {};
    let best = null;
    let bestTime = '';
    (newsRefs || []).forEach(function (it) {
      const ch = parseChunk(it);
      if (ch && !ch.broken) {
        (groups[ch.savedAt] = groups[ch.savedAt] || []).push(ch);
        return;
      }
      if (isLegacyConfig(it)) {
        const parsed = parseLegacyItem(it);
        if (parsed) {
          const t = String(parsed.saved_at || '0');
          if (!best || t >= bestTime) { best = parsed; bestTime = t; }
        }
      }
    });
    Object.keys(groups).forEach(function (savedAt) {
      const list = groups[savedAt];
      const total = list[0].total;
      const byIdx = {};
      list.forEach(function (c) { if (c.intact) byIdx[c.idx] = c; });
      for (let i = 0; i < total; i++) if (!byIdx[i]) return;
      try {
        let b64 = '';
        for (let i = 0; i < total; i++) b64 += byIdx[i].data;
        const parsed = JSON.parse(b64urlToUtf8(b64));
        if (!best || savedAt >= bestTime) { best = parsed; bestTime = savedAt; }
      } catch (e) {}
    });
    return { config: best, savedAt: best ? bestTime : '' };
  }

  function normalizeCurriculum(parsed) {
    const base = deepCopy(DEFAULT_CURRICULUM);
    if (!parsed || typeof parsed !== 'object') return base;
    const out = Object.assign(base, parsed);
    out.home = Object.assign(deepCopy(DEFAULT_CURRICULUM.home), parsed.home || {});
    if (!Array.isArray(out.home.highlights) || !out.home.highlights.length) out.home.highlights = deepCopy(DEFAULT_CURRICULUM.home.highlights);
    if (!Array.isArray(out.home.slides) || !out.home.slides.length) {
      out.home.slides = deepCopy(DEFAULT_CURRICULUM.home.slides);
      if (parsed.home && parsed.home.hero_title && parsed.home.hero_title !== DEFAULT_CURRICULUM.home.hero_title) {
        out.home.slides[0].title = parsed.home.hero_title;
        out.home.slides[0].sub = parsed.home.hero_sub || out.home.slides[0].sub;
      }
    }
    const pt = parsed.theme || {};
    out.theme = Object.assign(deepCopy(DEFAULT_CURRICULUM.theme), pt);
    out.theme.sections = deepCopy(DEFAULT_CURRICULUM.theme.sections);
    Object.keys(out.theme.sections).forEach(function (k) {
      out.theme.sections[k] = Object.assign(out.theme.sections[k], (pt.sections && pt.sections[k]) || {});
    });
    if (!out.newsMeta || typeof out.newsMeta !== 'object') out.newsMeta = {};
    out.ema = Object.assign(deepCopy(DEFAULT_CURRICULUM.ema), parsed.ema || {});
    ['members', 'goals', 'gallery_training', 'gallery_honors', 'gallery_activities'].forEach(function (k) {
      if (!Array.isArray(out.ema[k])) out.ema[k] = deepCopy(DEFAULT_CURRICULUM.ema[k] || []);
    });
    if (!Array.isArray(out.tracks) || !out.tracks.length) out.tracks = deepCopy(DEFAULT_CURRICULUM.tracks);
    if (!Array.isArray(out.modules)) out.modules = deepCopy(DEFAULT_CURRICULUM.modules);
    // Nâng cấp cấu hình cũ (v1): thêm sẵn mảng CT & LT một lần (Admin có thể xóa nếu không dùng)
    if (Number(parsed.version || 1) < 2) {
      if (!out.tracks.some(function (t) { return t.id === 'CTLT'; })) {
        const maxOrder = out.tracks.reduce(function (m, t) { return Math.max(m, Number(t.order || 0)); }, 0);
        const ct = deepCopy(DEFAULT_CURRICULUM.tracks.find(function (t) { return t.id === 'CTLT'; }));
        ct.order = maxOrder + 1;
        out.tracks.push(ct);
        DEFAULT_CURRICULUM.modules.filter(function (m) { return m.track === 'CTLT'; }).forEach(function (m) {
          if (!out.modules.some(function (x) { return x.id === m.id; })) out.modules.push(deepCopy(m));
        });
      }
      out.version = 2;
    }
    if (!out.lessonMeta || typeof out.lessonMeta !== 'object') out.lessonMeta = {};
    if (!out.access || typeof out.access !== 'object') out.access = {};
    if (!Array.isArray(out.defaultTracks)) out.defaultTracks = ['HP'];
    out.tracks.sort(function (a, b) { return Number(a.order || 0) - Number(b.order || 0); });
    out.modules.sort(function (a, b) { return Number(a.order || 0) - Number(b.order || 0); });
    return out;
  }

  // Lấy cấu hình mới nhất từ danh sách tin tức & tham khảo
  function getCurriculum(newsRefs) {
    return normalizeCurriculum(readConfig(newsRefs).config);
  }

  function slugTrack(str) {
    return String(str || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  // Nhận diện mảng theo mã hoặc theo tên (VD: "CT & LT", "Nội bộ", "noibo")
  function matchTrackId(cur, raw) {
    const key = slugTrack(raw);
    if (!key) return '';
    const hit = (cur.tracks || []).find(function (t) { return slugTrack(t.id) === key || slugTrack(t.name) === key; });
    return hit ? hit.id : '';
  }

  function splitTrackList(raw) {
    if (Array.isArray(raw)) return raw.map(function (x) { return String(x).trim().toUpperCase(); }).filter(Boolean);
    return String(raw || '').split(/[,|;\s]+/).map(function (x) { return x.trim().toUpperCase(); }).filter(Boolean);
  }

  // Các mảng mà tài khoản được phép học
  function userTracks(user, cur) {
    const curr = cur || normalizeCurriculum(null);
    const allIds = curr.tracks.map(function (t) { return t.id; });
    if (!user) return [];
    if (String(user.role) === 'admin') return allIds;
    const code = String(user.hp_code || '').toUpperCase();
    let list = null;
    if (curr.access && Object.prototype.hasOwnProperty.call(curr.access, code)) list = splitTrackList(curr.access[code]);
    else if (user.tracks) list = splitTrackList(user.tracks);
    else list = splitTrackList(curr.defaultTracks);
    return list.filter(function (id) { return allIds.indexOf(id) !== -1; });
  }

  function trackById(cur, id) {
    return (cur.tracks || []).find(function (t) { return t.id === id; }) || null;
  }

  function moduleById(cur, id) {
    return (cur.modules || []).find(function (m) { return m.id === id; }) || null;
  }

  function modulesOfTrack(cur, trackId) {
    return (cur.modules || []).filter(function (m) { return m.track === trackId; });
  }

  function lessonDisplay(cur, lesson) {
    const meta = (cur.lessonMeta && cur.lessonMeta[String(lesson.lesson_id)]) || {};
    const mod = moduleById(cur, lesson.category_id);
    return {
      summary: meta.summary || lesson.summary || '',
      image: meta.image || lesson.image_url || (mod && mod.image) || 'img/lesson-default.svg'
    };
  }

  // Lưu cấu hình (tài khoản admin) bằng action có sẵn admin_save_news_ref — không cần sửa Apps Script.
  async function saveCurriculum(cur, onStep) {
    const step = typeof onStep === 'function' ? onStep : function () {};
    const payload = deepCopy(cur);
    payload.saved_at = new Date().toISOString();
    const b64 = utf8ToB64url(JSON.stringify(payload));
    const today = new Date().toISOString().slice(0, 10);

    // Thử mảnh lớn trước; nếu máy chủ cắt bớt nội dung thì tự chia nhỏ hơn
    let sizes = [4000, 1500, 600];
    const known = Number(localStorage.getItem('cw_cfg_chunk') || 0);
    if (known && sizes.indexOf(known) > 0) sizes = sizes.slice(sizes.indexOf(known));
    let lastProblem = '';
    for (let s = 0; s < sizes.length; s++) {
      const size = sizes[s];
      const pieces = [];
      for (let i = 0; i < b64.length; i += size) pieces.push(b64.slice(i, i + size));
      const savedAt = payload.saved_at + (s ? '#' + s : '');

      for (let i = 0; i < pieces.length; i++) {
        step('Đang lưu ' + (i + 1) + '/' + pieces.length + '...');
        const res = await apiCall('admin_save_news_ref', {
          item: {
            item_id: '',
            type: 'ref',
            tag: 'Hệ thống',
            title: 'Cấu hình hệ thống ' + (i + 1) + '/' + pieces.length + ' — không xóa',
            summary: 'Dữ liệu cấu hình Mảng, Lộ trình, Trang chủ, Đội ngũ EMA',
            content_or_url: CFG_PREFIX + savedAt + '|' + i + '|' + pieces.length + '|' + pieces[i].length + '|' + pieces[i],
            published_date: today,
            status: 'active'
          }
        });
        if (!res || !res.ok) return { ok: false, message: (res && res.message) || 'Máy chủ từ chối lưu cấu hình.' };
      }

      step('Đang kiểm tra...');
      const after = await apiCall('admin_get_all', {});
      const info = readConfig(after && after.news_refs);
      const mine = findConfigItems(after && after.news_refs).map(parseChunk).filter(function (c) { return c && c.savedAt === savedAt; });

      if (info.savedAt === savedAt) {
        try { localStorage.setItem('cw_cfg_chunk', String(size)); } catch (e) {}
        // Dọn các bản cấu hình cũ
        step('Đang dọn bản cũ...');
        const keepIds = mine.map(function (c) { return String(c.item.item_id); });
        const toDelete = findConfigItems(after.news_refs).filter(function (it) {
          return keepIds.indexOf(String(it.item_id)) === -1 && it.item_id !== undefined && it.item_id !== '';
        });
        for (let k = 0; k < toDelete.length; k++) {
          try { await apiCall('admin_delete_news_ref', { item_id: toDelete[k].item_id }); } catch (e) {}
        }
        sessionStorage.removeItem('cw_app_cache');

        // Kiểm tra học viên có nhận được cấu hình không
        let warning = '';
        try {
          const app = await apiCall('get_app_data', {});
          if (readConfig(app && app.news_refs).savedAt !== savedAt) {
            warning = 'Đã lưu, nhưng trang học viên chưa nhận được cấu hình (máy chủ lọc mục Tham khảo trong get_app_data).';
          }
        } catch (e) {}
        return { ok: true, warning: warning };
      }

      // Thất bại: xóa các mảnh vừa tạo rồi thử lại với mảnh nhỏ hơn
      for (let k = 0; k < mine.length; k++) {
        try { await apiCall('admin_delete_news_ref', { item_id: mine[k].item.item_id }); } catch (e) {}
      }
      if (!mine.length) {
        lastProblem = 'Máy chủ báo lưu thành công nhưng không thấy mục cấu hình khi tải lại.';
        break;
      }
      lastProblem = 'Máy chủ cắt bớt hoặc thay đổi nội dung khi lưu.';
    }
    return { ok: false, message: lastProblem + ' Hãy gửi file Apps Script (Code.gs) cho người hỗ trợ kỹ thuật.' };
  }


  /* ==================== TÍNH TIẾN ĐỘ THEO MẢNG / LỘ TRÌNH ==================== */
  function isPass(p) {
    return p && String(p.pass_status).toUpperCase() === 'PASS';
  }

  function computeTrackProgress(cur, trackId, lessons, progress) {
    const track = trackById(cur, trackId);
    const progMap = {};
    (progress || []).forEach(function (p) { progMap[String(p.lesson_id)] = p; });
    const mods = modulesOfTrack(cur, trackId).map(function (m) {
      const ls = (lessons || []).filter(function (l) { return l.category_id === m.id; })
        .sort(function (a, b) { return Number(a.order_num || 0) - Number(b.order_num || 0); });
      const passed = ls.filter(function (l) { return isPass(progMap[String(l.lesson_id)]); }).length;
      const started = ls.some(function (l) {
        const p = progMap[String(l.lesson_id)];
        return p && (Number(p.watched_sec || 0) > 0 || Number(p.attempts || 0) > 0);
      });
      return {
        module: m,
        lessons: ls,
        total: ls.length,
        passed: passed,
        done: ls.length > 0 && passed === ls.length,
        started: started,
        locked: false
      };
    });
    // Học tuần tự: lộ trình phía sau mở khi các lộ trình cần hoàn thành phía trước đã xong
    if (track && track.sequential) {
      let blocked = false;
      mods.forEach(function (st) {
        st.locked = blocked;
        if (st.module.required && st.total > 0 && !st.done) blocked = true;
      });
    }
    const req = mods.filter(function (s) { return s.module.required && s.total > 0; });
    const reqDone = req.filter(function (s) { return s.done; }).length;
    const totalLessons = mods.reduce(function (a, s) { return a + s.total; }, 0);
    const passedLessons = mods.reduce(function (a, s) { return a + s.passed; }, 0);
    return {
      modules: mods,
      requiredTotal: req.length,
      requiredDone: reqDone,
      percent: req.length ? Math.round((reqDone / req.length) * 100) : 0,
      totalLessons: totalLessons,
      passedLessons: passedLessons,
      progMap: progMap
    };
  }

  /* ==================== DỮ LIỆU CHẠY THỬ CỤC BỘ (DEMO FALLBACK) ==================== */
  function demoQuiz(topic) {
    const out = [];
    for (let i = 1; i <= 6; i++) {
      out.push({
        q: topic + ' — câu hỏi mẫu số ' + i + ': chọn đáp án A',
        options: ['Đáp án A (đúng)', 'Đáp án B', 'Đáp án C', 'Đáp án D'],
        answer: 0,
        level: i <= 4 ? 'easy' : (i === 5 ? 'medium' : 'hard')
      });
    }
    return JSON.stringify(out);
  }

  function getDemoStore() {
    const key = 'cw_demo_db_v3';
    const raw = localStorage.getItem(key);
    if (raw) {
      try { return JSON.parse(raw); } catch (e) {}
    }
    const today = new Date().toISOString().slice(0, 10);
    const sampleVideo = 'M7lc1UVf-VE';
    const seed = {
      settings: {
        welcome_title: 'Welcome! Coway E-Learning',
        welcome_subtitle: 'Không gian học tập trực tuyến của Coway Vina',
        pass_threshold: '85',
        notify_email: CONFIG.NOTIFY_EMAIL,
        email_on_fail: 'TRUE',
        quiz_question_count: '5',
        quiz_ratio_easy: '60',
        quiz_ratio_medium: '25',
        quiz_ratio_hard: '15'
      },
      users: [
        { hp_code: 'ADMIN', full_name: 'Nguyễn Đức Lương', password: 'Coway@2026', role: 'admin', created_date: today, team: 'Training Admin', status: 'active', first_study_date: today, last_study_date: today },
        { hp_code: 'HP001', full_name: 'Học Viên Mẫu HP01', password: '123456', role: 'hp', created_date: today, team: 'HM Team 01', status: 'active', first_study_date: today, last_study_date: today, tracks: 'HP' },
        { hp_code: 'CODY01', full_name: 'Cody Mẫu 01', password: '123456', role: 'hp', created_date: today, team: 'Cody Hà Nội', status: 'active', first_study_date: today, last_study_date: today, tracks: 'CODY' }
      ],
      lessons: [
        { lesson_id: 'L001', category_id: 'CAT01', category_name: 'Tổng quan Coway', order_num: 1, title: 'Coway Global — Câu chuyện thương hiệu', youtube_id: sampleVideo, duration_sec: 120, checkpoint_interval: 60, manual_checkpoints: '', quiz_json: demoQuiz('Coway Global'), status: 'active' },
        { lesson_id: 'L002', category_id: 'CAT01', category_name: 'Tổng quan Coway', order_num: 2, title: 'Coway Vina — Hành trình tại Việt Nam', youtube_id: sampleVideo, duration_sec: 120, checkpoint_interval: 60, manual_checkpoints: '', quiz_json: demoQuiz('Coway Vina'), status: 'active' },
        { lesson_id: 'L003', category_id: 'CAT04', category_name: 'Máy lọc không khí', order_num: 1, title: 'Công nghệ màng lọc Coway', youtube_id: sampleVideo, duration_sec: 120, checkpoint_interval: 60, manual_checkpoints: '', quiz_json: demoQuiz('Màng lọc'), status: 'active' },
        { lesson_id: 'L004', category_id: 'CAT11', category_name: 'Kỹ năng mềm', order_num: 1, title: 'Lắng nghe khách hàng', youtube_id: sampleVideo, duration_sec: 120, checkpoint_interval: 60, manual_checkpoints: '', quiz_json: demoQuiz('Kỹ năng'), status: 'active' },
        { lesson_id: 'L005', category_id: 'CODY01', category_name: 'Vai trò của Cody', order_num: 1, title: 'Một ngày làm việc của Cody', youtube_id: sampleVideo, duration_sec: 120, checkpoint_interval: 60, manual_checkpoints: '', quiz_json: demoQuiz('Cody'), status: 'active' }
      ],
      progress: [],
      quiz_logs: [],
      news_refs: [
        { item_id: 'N001', type: 'news', tag: 'Thông báo', title: 'Chào mừng bạn đến với giao diện học tập mới', summary: 'Gọn gàng hơn, dễ nhìn hơn và học theo từng mảng.', content_or_url: 'Giao diện mới giúp bạn tìm bài học nhanh hơn. Chúc bạn học vui!', published_date: today, status: 'active' },
        { item_id: 'N002', type: 'news', tag: 'Sản phẩm', title: 'Ra mắt dòng máy lọc nước mới', summary: 'Tìm hiểu nhanh điểm nổi bật của dòng máy mới.', content_or_url: 'Nội dung chi tiết đang được cập nhật trong lộ trình Máy lọc nước.', published_date: today, status: 'active' },
        { item_id: 'R001', type: 'ref', tag: 'Tham khảo', title: 'Website Coway Vina', summary: 'Thông tin sản phẩm chính thức.', content_or_url: 'https://cowayvina.com.vn', published_date: today, status: 'active' }
      ]
    };
    localStorage.setItem(key, JSON.stringify(seed));
    return seed;
  }

  function saveDemoStore(db) {
    localStorage.setItem('cw_demo_db_v3', JSON.stringify(db));
  }

  function demoApiRouter(action, payload) {
    const db = getDemoStore();
    const sess = getSession();
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const findUser = function (code) {
      return db.users.find(function (x) { return x.hp_code.toUpperCase() === String(code || '').toUpperCase(); });
    };

    if (action === 'public_config') {
      return { ok: true, welcome_title: db.settings.welcome_title, welcome_subtitle: db.settings.welcome_subtitle };
    }
    if (action === 'login') {
      const code = String(payload.hp_code || '').trim().toUpperCase();
      const pass = String(payload.password || '').trim();
      const u = findUser(code);
      if (!u) return { ok: false, message: 'Không tìm thấy Mã HP.' };
      if (u.password !== pass) return { ok: false, message: 'Mật khẩu chưa đúng.' };
      u.first_study_date = u.first_study_date || now;
      u.last_study_date = now;
      saveDemoStore(db);
      return { ok: true, token: 'DEMO_TOKEN_' + Date.now(), user: u };
    }
    if (action === 'change_password') {
      const user = sess ? sess.user : null;
      if (!user) return { ok: false, message: 'Chưa đăng nhập.' };
      const u = findUser(user.hp_code);
      if (!u || u.password !== payload.old_password) return { ok: false, message: 'Mật khẩu hiện tại chưa chính xác.' };
      u.password = payload.new_password;
      saveDemoStore(db);
      return { ok: true, message: 'Đã đổi mật khẩu thành công.' };
    }

    const user = (sess && findUser(sess.user.hp_code)) || db.users[0];
    const activeNews = db.news_refs.filter(function (n) { return n.status !== 'deleted'; });

    if (action === 'get_app_data') {
      const safeLessons = db.lessons.filter(function (l) { return l.status === 'active'; }).map(function (l) {
        const qz = JSON.parse(l.quiz_json || '[]').map(function (q, idx) {
          return { bank_index: idx, index: idx, q: q.q, options: q.options, level: q.level || 'easy' };
        });
        const copy = Object.assign({}, l, { is_required: l.category_id !== 'CAT11', questions: qz });
        delete copy.quiz_json;
        return copy;
      });
      const myProg = db.progress.filter(function (p) { return p.hp_code === user.hp_code; });
      const quizCfg = {
        count: Number(db.settings.quiz_question_count || 20),
        easy: Number(db.settings.quiz_ratio_easy || 60),
        medium: Number(db.settings.quiz_ratio_medium || 25),
        hard: Number(db.settings.quiz_ratio_hard || 15)
      };
      const safeUser = Object.assign({}, user);
      delete safeUser.password;
      return { ok: true, pass_threshold: Number(db.settings.pass_threshold || 85), quiz_config: quizCfg, categories: DEFAULT_CATEGORIES, user: safeUser, lessons: safeLessons, progress: myProg, news_refs: activeNews };
    }
    if (action === 'save_video_progress') {
      let p = db.progress.find(function (x) { return x.hp_code === user.hp_code && String(x.lesson_id) === String(payload.lesson_id); });
      const les = db.lessons.find(function (l) { return String(l.lesson_id) === String(payload.lesson_id); });
      if (!p) {
        p = { hp_code: user.hp_code, full_name: user.full_name, lesson_id: payload.lesson_id, lesson_title: les ? les.title : '', watched_sec: 0, video_completed: false, best_score: 0, attempts: 0, pass_status: '' };
        db.progress.push(p);
      }
      p.watched_sec = Math.max(Number(p.watched_sec || 0), Number(payload.watched_sec || 0));
      p.video_completed = Boolean(p.video_completed === true || payload.video_completed === true);
      user.last_study_date = now;
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'submit_quiz') {
      const les = db.lessons.find(function (l) { return String(l.lesson_id) === String(payload.lesson_id); });
      if (!les) return { ok: false, message: 'Không tìm thấy bài học.' };
      const bank = JSON.parse(les.quiz_json || '[]');
      const subs = payload.submissions || [];
      let correct = 0;
      subs.forEach(function (s) {
        const q = bank[Number(s.bank_index)];
        if (q && Number(q.answer) === Number(s.choice)) correct++;
      });
      const threshold = Number(db.settings.pass_threshold || 85);
      const pct = subs.length ? Math.round((correct / subs.length) * 100) : 0;
      const passed = pct >= threshold;
      let p = db.progress.find(function (x) { return x.hp_code === user.hp_code && String(x.lesson_id) === String(les.lesson_id); });
      if (!p) {
        p = { hp_code: user.hp_code, full_name: user.full_name, lesson_id: les.lesson_id, lesson_title: les.title, watched_sec: 0, video_completed: true, best_score: 0, attempts: 0, pass_status: '' };
        db.progress.push(p);
      }
      p.attempts = Number(p.attempts || 0) + 1;
      p.best_score = Math.max(Number(p.best_score || 0), pct);
      if (passed) p.pass_status = 'PASS';
      else if (p.pass_status !== 'PASS') p.pass_status = 'FAIL';
      db.quiz_logs.push({ timestamp: now, hp_code: user.hp_code, full_name: user.full_name, lesson_id: les.lesson_id, lesson_title: les.title, correct_count: correct, total_questions: subs.length, score_percent: pct, result: passed ? 'PASS' : 'FAIL', study_seconds: payload.study_seconds || 0 });
      saveDemoStore(db);
      return { ok: true, passed: passed, score_percent: pct, correct_count: correct, total_questions: subs.length, pass_threshold: threshold };
    }

    // ---- Các action quản trị (demo) ----
    if (action.indexOf('admin_') === 0 && (!user || user.role !== 'admin')) {
      return { ok: false, message: 'Chỉ dành cho quản trị viên.' };
    }
    if (action === 'admin_get_all') {
      return { ok: true, settings: db.settings, categories: DEFAULT_CATEGORIES, users: db.users, lessons: db.lessons, progress: db.progress, quiz_logs: db.quiz_logs, news_refs: activeNews };
    }
    if (action === 'admin_save_user' || action === 'admin_bulk_users') {
      const list = action === 'admin_save_user' ? [payload.user] : (payload.users || []);
      list.forEach(function (u) {
        const ex = findUser(u.hp_code);
        if (ex) Object.assign(ex, u);
        else db.users.push(Object.assign({ first_study_date: '', last_study_date: '' }, u));
      });
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_delete_user') {
      db.users = db.users.filter(function (u) { return u.hp_code.toUpperCase() !== String(payload.hp_code).toUpperCase(); });
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_save_lesson') {
      const les = payload.lesson || {};
      if (!les.lesson_id) les.lesson_id = 'L' + Date.now() + Math.random().toString(36).slice(2, 5);
      const ex = db.lessons.find(function (l) { return String(l.lesson_id) === String(les.lesson_id); });
      if (ex) Object.assign(ex, les);
      else db.lessons.push(les);
      saveDemoStore(db);
      return { ok: true, lesson_id: les.lesson_id };
    }
    if (action === 'admin_delete_lesson') {
      db.lessons = db.lessons.filter(function (l) { return String(l.lesson_id) !== String(payload.lesson_id); });
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_save_news_ref') {
      const it = Object.assign({}, payload.item || {});
      if (!it.item_id) it.item_id = 'N' + Date.now() + Math.random().toString(36).slice(2, 6);
      const ex = db.news_refs.find(function (n) { return n.item_id === it.item_id; });
      if (ex) Object.assign(ex, it);
      else db.news_refs.unshift(it);
      saveDemoStore(db);
      return { ok: true, item_id: it.item_id };
    }
    if (action === 'admin_delete_news_ref') {
      db.news_refs = db.news_refs.filter(function (n) { return n.item_id !== payload.item_id; });
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_save_settings') {
      Object.assign(db.settings, payload.settings || {});
      saveDemoStore(db);
      return { ok: true };
    }
    return { ok: false, message: 'Chưa hỗ trợ action: ' + action };
  }

  /* ==================== GỌI API GOOGLE APPS SCRIPT ==================== */
  async function apiCall(action, payload) {
    const sess = getSession();
    const bodyObj = Object.assign({}, payload || {}, {
      action: action,
      token: sess ? sess.token : ''
    });

    if (isDemoMode()) {
      return demoApiRouter(action, bodyObj);
    }

    const res = await fetch(CONFIG.GAS_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(bodyObj)
    });
    const data = await res.json();
    if (data && data.authError) {
      clearSession();
      window.location.replace('index.html');
      throw new Error(data.message || 'Hết phiên đăng nhập.');
    }
    return data;
  }

  function lastAppKey() {
    const sess = getSession();
    return 'cw_last_app_' + (sess && sess.user ? String(sess.user.hp_code).toUpperCase() : 'GUEST');
  }

  // Bản dữ liệu gần nhất trên máy (để trang hiện ra ngay, sau đó tự cập nhật)
  function getCachedAppData() {
    try {
      const cached = JSON.parse(localStorage.getItem(lastAppKey()) || 'null');
      return cached && cached.ok ? cached : null;
    } catch (e) {
      return null;
    }
  }

  // Dữ liệu học tập dùng chung (có bộ nhớ đệm ngắn trong phiên để chuyển trang nhanh)
  async function loadAppData(force) {
    const CACHE_KEY = 'cw_app_cache';
    if (!force) {
      try {
        const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
        if (cached && cached.t && Date.now() - cached.t < 90 * 1000 && cached.data) return cached.data;
      } catch (e) {}
    }
    const res = await apiCall('get_app_data', {});
    if (res && res.ok) {
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data: res })); } catch (e) {}
      try { localStorage.setItem(lastAppKey(), JSON.stringify(res)); } catch (e) {}
      try { applyBrand(getCurriculum(res.news_refs).theme); } catch (e) {}
    }
    return res;
  }

  function invalidateAppData() {
    sessionStorage.removeItem('cw_app_cache');
  }

  /* ==================== BANNER TRƯỢT NGANG ==================== */
  function safeLink(url) {
    const s = String(url || '').trim();
    if (/^https:\/\/[^\s"'<>]+$/i.test(s)) return s;
    if (/^[a-z0-9_\-]+\.html(#[\w\-%./]*)?$/i.test(s)) return s;
    if (/^#[\w\-]*$/.test(s)) return s;
    return '';
  }

  function mountSlider(host, slides, opts) {
    const o = opts || {};
    if (!host) return null;
    if (host._sliderTimer) clearInterval(host._sliderTimer);
    clearEl(host);
    const list = (slides || []).filter(function (sl) { return sl && (sl.title || sl.image || sl.art); });
    if (!list.length) { host.style.display = 'none'; return null; }
    host.style.display = '';

    const track = el('div', { className: 'slider-track' });
    list.forEach(function (sl, i) {
      const light = sl.text === 'light';
      const bgColor = /^#[0-9a-f]{6}$/i.test(String(sl.bg || '')) ? sl.bg : '#d6eefb';
      const img = sl.image ? safeImageUrl(sl.image, '') : '';
      const art = sl.art ? safeImageUrl(sl.art, '') : '';
      const link = safeLink(sl.btn_link);
      const slide = el('div', {
        className: 'slide ' + (light ? 'text-light' : 'text-dark'),
        role: 'group',
        'aria-roledescription': 'slide',
        'aria-label': (i + 1) + ' / ' + list.length
      });
      slide.style.backgroundColor = bgColor;
      if (img) {
        const sImg = el('img', { src: img, alt: '', className: 'slide-bg', referrerpolicy: 'no-referrer', loading: i === 0 ? 'eager' : 'lazy' });
        sImg.addEventListener('error', function () { sImg.remove(); });
        slide.appendChild(sImg);
      }
      const textBox = el('div', { className: 'slide-text' }, [
        i === 0 && o.hello ? el('span', { className: 'eyebrow', style: 'margin-bottom:0.8rem', text: o.hello }) : null,
        el(i === 0 ? 'h1' : 'h2', { className: 'slide-title', text: sl.title || '' }),
        sl.sub ? el('p', { className: 'slide-sub', text: sl.sub }) : null,
        sl.btn_text && link ? el('a', {
          href: link,
          className: 'btn-slide',
          target: /^https:/i.test(link) ? '_blank' : null,
          rel: /^https:/i.test(link) ? 'noopener noreferrer' : null
        }, [sl.btn_text, icon('chevron', 18)]) : null
      ]);
      slide.appendChild(el('div', { className: 'slide-inner' + (art ? '' : ' no-art') }, [
        textBox,
        art ? el('div', { className: 'slide-art' }, [el('img', { src: art, alt: '', referrerpolicy: 'no-referrer' })]) : null
      ]));
      track.appendChild(slide);
    });
    host.appendChild(track);

    let index = 0;
    const dots = el('div', { className: 'slider-dots', role: 'tablist' });
    function go(n) {
      index = (n + list.length) % list.length;
      track.style.transform = 'translateX(' + (-100 * index) + '%)';
      Array.prototype.forEach.call(dots.children, function (d, k) {
        d.classList.toggle('active', k === index);
        d.setAttribute('aria-selected', k === index ? 'true' : 'false');
      });
    }
    function restart() {
      if (host._sliderTimer) clearInterval(host._sliderTimer);
      if (list.length < 2) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      host._sliderTimer = setInterval(function () { go(index + 1); }, o.interval || 6000);
    }

    if (list.length > 1) {
      list.forEach(function (_, k) {
        dots.appendChild(el('button', { type: 'button', role: 'tab', 'aria-label': 'Banner ' + (k + 1), onClick: function () { go(k); restart(); } }));
      });
      host.appendChild(el('button', { type: 'button', className: 'slider-nav slider-prev', 'aria-label': 'Banner trước', onClick: function () { go(index - 1); restart(); } }, [icon('back', 22)]));
      host.appendChild(el('button', { type: 'button', className: 'slider-nav slider-next', 'aria-label': 'Banner sau', onClick: function () { go(index + 1); restart(); } }, [icon('chevron', 22)]));
      host.appendChild(dots);

      // Vuốt ngang trên điện thoại
      let startX = null;
      host.onpointerdown = function (ev) { startX = ev.clientX; };
      host.onpointerup = function (ev) {
        if (startX === null) return;
        const dx = ev.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 50) { go(index + (dx < 0 ? 1 : -1)); restart(); }
      };
      host.onmouseenter = function () { if (host._sliderTimer) clearInterval(host._sliderTimer); };
      host.onmouseleave = restart;
    }
    go(Math.min(o.start || 0, list.length - 1));
    restart();
    return { go: go, current: function () { return index; } };
  }

  /* ==================== HỘP HỎI & MODAL ĐỔI MẬT KHẨU GỌN NHẸ ==================== */
  function openChangePasswordModal() {
    let modal = document.getElementById('cw-pw-modal');
    if (modal) {
      modal.classList.add('show');
      return;
    }

    const oldField = createMaskedPasswordInput('cw-old-pw', 'Mật khẩu đang dùng');
    const newField = createMaskedPasswordInput('cw-new-pw', 'Tối thiểu 6 ký tự');
    const cfmField = createMaskedPasswordInput('cw-cfm-pw', 'Nhập lại mật khẩu mới');

    const saveBtn = el('button', {
      type: 'button',
      className: 'btn btn-primary btn-block',
      text: 'Lưu mật khẩu mới'
    });

    const closeModal = function () {
      modal.classList.remove('show');
      oldField.input.value = '';
      newField.input.value = '';
      cfmField.input.value = '';
    };

    saveBtn.addEventListener('click', async function () {
      const oldVal = oldField.input.value.trim();
      const newVal = newField.input.value.trim();
      const cfmVal = cfmField.input.value.trim();

      if (!oldVal || !newVal || !cfmVal) {
        toast('Bạn điền đủ 3 ô mật khẩu giúp mình nhé.');
        return;
      }
      if (newVal.length < 6) {
        toast('Mật khẩu mới cần có ít nhất 6 ký tự.');
        return;
      }
      if (newVal !== cfmVal) {
        toast('Mật khẩu nhập lại chưa khớp.');
        return;
      }

      saveBtn.disabled = true;
      saveBtn.textContent = 'Đang cập nhật...';
      try {
        const res = await apiCall('change_password', {
          old_password: oldVal,
          new_password: newVal
        });
        if (res && res.ok) {
          toast('Đã đổi mật khẩu thành công!');
          sessionStorage.removeItem('cw_show_pw_prompt');
          const bar = document.getElementById('cw-pw-prompt-bar');
          if (bar) bar.remove();
          closeModal();
        } else {
          toast((res && res.message) || 'Chưa đổi được mật khẩu.');
        }
      } catch (err) {
        toast('Kết nối đang chậm, bạn thử lại sau ít phút nhé.');
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Lưu mật khẩu mới';
      }
    });

    const card = el('div', { className: 'modal-card', style: 'max-width:420px' }, [
      el('div', { className: 'modal-head' }, [
        el('h3', { className: 'card-title', style: 'margin:0', text: 'Đổi mật khẩu' }),
        el('button', { type: 'button', className: 'icon-btn', 'aria-label': 'Đóng', text: '✕', onClick: closeModal })
      ]),
      el('div', { className: 'form-group' }, [
        el('label', { className: 'form-label', for: 'cw-old-pw', text: 'Mật khẩu hiện tại' }),
        oldField.wrap
      ]),
      el('div', { className: 'form-group' }, [
        el('label', { className: 'form-label', for: 'cw-new-pw', text: 'Mật khẩu mới' }),
        newField.wrap
      ]),
      el('div', { className: 'form-group' }, [
        el('label', { className: 'form-label', for: 'cw-cfm-pw', text: 'Nhập lại mật khẩu mới' }),
        cfmField.wrap
      ]),
      saveBtn
    ]);

    modal = el('div', { id: 'cw-pw-modal', className: 'modal-backdrop show', role: 'dialog', 'aria-modal': 'true' }, [card]);
    modal.addEventListener('click', function (ev) { if (ev.target === modal) closeModal(); });
    document.body.appendChild(modal);
  }

  function mountPasswordPrompt(sess, headerHost) {
    if (!sess || !sess.user || sess.user.role === 'admin') return;
    if (sessionStorage.getItem('cw_show_pw_prompt') !== '1') return;
    if (document.getElementById('cw-pw-prompt-bar')) return;

    const bar = el('div', { id: 'cw-pw-prompt-bar', className: 'pw-prompt-bar' }, [
      el('div', { className: 'pw-prompt-inner' }, [
        el('span', { className: 'pw-prompt-text' }, [icon('key', 16), ' Bạn có muốn đổi mật khẩu cho riêng mình không?']),
        el('div', { style: 'display:flex;gap:0.45rem;align-items:center' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-primary btn-sm',
            text: 'Đổi mật khẩu',
            onClick: function () {
              openChangePasswordModal();
            }
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-ghost btn-sm',
            text: 'Để sau',
            onClick: function () {
              sessionStorage.removeItem('cw_show_pw_prompt');
              bar.remove();
            }
          })
        ])
      ])
    ]);

    if (headerHost && headerHost.nextSibling) {
      headerHost.parentNode.insertBefore(bar, headerHost.nextSibling);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }
  }

  /* ==================== DỰNG HEADER, FOOTER & FLOATING CTA ==================== */
  function initials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'CW';
    const last = parts[parts.length - 1];
    return (last.charAt(0) + (parts.length > 1 ? parts[0].charAt(0) : '')).toUpperCase();
  }

  function buildUserMenu(sess) {
    const wrap = el('div', { className: 'user-menu' });
    const trigger = el('button', { type: 'button', className: 'user-trigger', 'aria-haspopup': 'true', 'aria-expanded': 'false' }, [
      el('span', { className: 'avatar', text: initials(sess.user.full_name) }),
      el('span', { className: 'user-name desktop-only', text: sess.user.full_name || sess.user.hp_code }),
      el('span', { className: 'caret desktop-only' }, [icon('chevron', 14)])
    ]);
    const dropdown = el('div', { className: 'user-dropdown', role: 'menu' }, [
      el('div', { className: 'ud-head' }, [
        el('strong', { text: sess.user.full_name || sess.user.hp_code }),
        el('span', { className: 'text-muted', text: 'Mã: ' + sess.user.hp_code + (sess.user.role === 'admin' ? ' • Quản trị' : '') })
      ]),
      el('button', { type: 'button', className: 'ud-item', role: 'menuitem', onClick: function () { close(); openChangePasswordModal(); } }, [icon('key', 16), 'Đổi mật khẩu']),
      el('button', {
        type: 'button', className: 'ud-item', role: 'menuitem',
        onClick: function () { clearSession(); window.location.replace('index.html'); }
      }, [icon('logout', 16), 'Đăng xuất'])
    ]);
    function close() {
      wrap.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }
    trigger.addEventListener('click', function (ev) {
      ev.stopPropagation();
      const open = wrap.classList.toggle('open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (ev) { if (!wrap.contains(ev.target)) close(); });
    wrap.appendChild(trigger);
    wrap.appendChild(dropdown);
    return wrap;
  }

  function mountShell(activePage) {
    mountFavicon();

    const sess = getSession();
    const headerHost = document.getElementById('app-header');
    const footerHost = document.getElementById('app-footer');

    if (isDemoMode() && headerHost) {
      const banner = el('div', {
        className: 'demo-banner',
        text: 'Chế độ xem thử cục bộ — Hãy dán link Google Apps Script vào common.js để lưu dữ liệu thật.'
      });
      document.body.insertBefore(banner, document.body.firstChild);
    }

    const navItems = [];
    if (sess && sess.user) {
      navItems.push({ id: 'home', label: 'Giới thiệu chung', short: 'Trang chủ', icon: 'home', href: 'home.html' });
      navItems.push({ id: 'ema', label: 'Đội ngũ EMA', short: 'EMA', icon: 'users', href: 'ema.html' });
      navItems.push({ id: 'learn', label: 'Chương trình học', short: 'Học tập', icon: 'book', href: 'learn.html' });
      navItems.push({ id: 'info', label: 'Tin tức & Tham khảo', short: 'Tin tức', icon: 'news', href: 'info.html' });
      if (sess.user.role === 'admin') {
        navItems.push({ id: 'admin', label: 'Quản trị Admin', short: 'Quản trị', icon: 'settings', href: 'admin.html' });
      }
    }

    if (headerHost) {
      clearEl(headerHost);

      const topbar = el('div', { className: 'topbar desktop-only' }, [
        el('div', { className: 'topbar-inner' }, [
          el('a', { href: 'tel:' + CONFIG.HOTLINE, className: 'topbar-link' }, [icon('phone', 15), 'Hỗ trợ đào tạo: ', el('strong', { text: CONFIG.HOTLINE })]),
          el('div', { className: 'topbar-right' }, [
            el('a', { href: CONFIG.ZALO_URL, target: '_blank', rel: 'noopener noreferrer', className: 'topbar-link', text: 'Zalo' }),
            el('a', { href: CONFIG.FANPAGE_URL, target: '_blank', rel: 'noopener noreferrer', className: 'topbar-link', text: 'Fanpage' }),
            el('a', { href: CONFIG.COWAY_HUB_URL, target: '_blank', rel: 'noopener noreferrer', className: 'topbar-link', text: 'Coway Vina Hub' })
          ])
        ])
      ]);

      const navLinks = navItems.map(function (it) {
        return el('a', {
          href: it.href,
          className: 'nav-link' + (activePage === it.id ? ' active' : ''),
          'data-nav': it.id,
          text: it.label
        });
      });

      const rightBox = el('div', { className: 'header-right' });
      if (sess && sess.user) rightBox.appendChild(buildUserMenu(sess));

      const inner = el('div', { className: 'header-inner' }, [
        el('a', { href: sess ? 'home.html' : 'index.html', className: 'brand-mark', 'aria-label': 'Coway E-Learning — Trang chủ' }, brandMarkChildren()),
        el('nav', { className: 'top-nav', 'aria-label': 'Điều hướng chính' }, navLinks),
        rightBox
      ]);
      headerHost.appendChild(topbar);
      headerHost.appendChild(inner);

      mountPasswordPrompt(sess, headerHost);

      if (sess && sess.user) {
        const mNav = el('nav', { className: 'mobile-bottom-nav', 'aria-label': 'Điều hướng di động' }, navItems.map(function (it) {
          return el('a', {
            href: it.href,
            className: 'm-nav-item' + (activePage === it.id ? ' active' : ''),
            'data-nav': it.id
          }, [icon(it.icon, 20), el('span', { text: it.short })]);
        }));
        document.body.appendChild(mNav);
      }
    }

    if (footerHost) {
      clearEl(footerHost);
      const linkCol = function (title, links) {
        return el('div', { className: 'footer-col' }, [
          el('h4', { text: title })
        ].concat(links.map(function (l) {
          return el('a', { href: l.href, target: l.ext ? '_blank' : null, rel: l.ext ? 'noopener noreferrer' : null, text: l.label });
        })));
      };
      footerHost.appendChild(el('div', { className: 'footer-inner' }, [
        el('div', { className: 'footer-brand' }, [
          el('div', { className: 'brand-mark' }, brandMarkChildren()),
          el('p', { text: 'Học nhẹ nhàng, tiến bộ mỗi ngày cùng Coway Vina.' })
        ]),
        linkCol('Hỗ trợ', [
          { label: 'Hotline: ' + CONFIG.HOTLINE, href: 'tel:' + CONFIG.HOTLINE },
          { label: 'Zalo hỗ trợ', href: CONFIG.ZALO_URL, ext: true },
          { label: 'Fanpage Coway Vina', href: CONFIG.FANPAGE_URL, ext: true }
        ]),
        linkCol('Hệ sinh thái', [
          { label: 'Trợ lý AI', href: CONFIG.AI_ASSISTANT_URL, ext: true },
          { label: 'Coway Vina Hub', href: CONFIG.COWAY_HUB_URL, ext: true },
          { label: 'FAQ', href: CONFIG.FAQ_URL, ext: true }
        ])
      ]));
      footerHost.appendChild(el('p', {
        className: 'footer-bottom',
        text: 'Coway Vina E-Learning • Người tạo & Quản trị: EMA Team — Email: ' + CONFIG.CREATOR_EMAIL
      }));
    }

    // Cụm nút CTA Hỗ trợ HP nổi (Trợ lý AI, Bộ Content, FAQ) — GIỮ NGUYÊN
    const ctaWrap = el('div', { className: 'floating-cta', id: 'floating-cta' });
    const closeCtaMenu = function () { ctaWrap.classList.remove('open'); };
    const ctaList = el('div', { className: 'cta-list' }, [
      el('a', {
        href: CONFIG.AI_ASSISTANT_URL,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'cta-item',
        text: 'Trợ lý AI',
        onClick: closeCtaMenu
      }),
      el('a', {
        href: CONFIG.COWAY_HUB_URL,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'cta-item',
        text: 'Bộ Content',
        onClick: closeCtaMenu
      }),
      el('a', {
        href: CONFIG.FAQ_URL,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'cta-item',
        text: 'FAQ',
        onClick: closeCtaMenu
      })
    ]);
    const toggleBtn = el('button', {
      type: 'button',
      className: 'cta-toggle',
      text: 'Hỗ trợ HP',
      onClick: function () {
        ctaWrap.classList.toggle('open');
      }
    });
    ctaWrap.appendChild(ctaList);
    ctaWrap.appendChild(toggleBtn);
    document.body.appendChild(ctaWrap);
  }

  // Đánh dấu menu đang xem (dùng cho home.html khi cuộn tới #ema)
  function setActiveNav(id) {
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === id);
    });
  }

  function sectionTitle(text, sub) {
    return el('div', { className: 'section-head' }, [
      el('h2', { className: 'section-title' }, [el('span', { text: text }), icon('sparkle', 22)]),
      sub ? el('p', { className: 'section-sub', text: sub }) : null
    ]);
  }

  function newsImage(cur, item) {
    const meta = (cur && cur.newsMeta && cur.newsMeta[String(item.item_id)]) || {};
    return meta.image || item.image_url || 'img/news.svg';
  }

  // Tô nền cho 1 phần trang: màu, ảnh (phủ kín) và lớp phủ màu lên ảnh
  function applySectionBg(sectionEl, cfg) {
    if (!sectionEl || !cfg) return;
    const color = /^#[0-9a-f]{6}$/i.test(String(cfg.color || '')) ? cfg.color : '';
    sectionEl.style.backgroundColor = color;
    sectionEl.classList.add('has-bg');
    sectionEl.querySelectorAll(':scope > .sec-bg, :scope > .sec-overlay').forEach(function (n) { n.remove(); });
    const img = cfg.image ? safeImageUrl(cfg.image, '') : '';
    if (img) {
      const bgImg = el('img', { src: img, alt: '', className: 'sec-bg', referrerpolicy: 'no-referrer', 'aria-hidden': 'true' });
      bgImg.addEventListener('error', function () { bgImg.remove(); });
      sectionEl.insertBefore(bgImg, sectionEl.firstChild);
      const op = Math.max(0, Math.min(90, Number(cfg.overlay || 0)));
      if (op > 0) {
        const ov = el('div', { className: 'sec-overlay', 'aria-hidden': 'true' });
        ov.style.backgroundColor = color || '#ffffff';
        ov.style.opacity = String(op / 100);
        sectionEl.insertBefore(ov, sectionEl.children[1] || null);
      }
    }
  }

  function extractYoutubeId(input) {
    const str = String(input || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
    const m = str.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : str;
  }

  window.CowayApp = {
    CONFIG: CONFIG,
    DEFAULT_CATEGORIES: DEFAULT_CATEGORIES,
    DEFAULT_CURRICULUM: DEFAULT_CURRICULUM,
    IMAGE_LIBRARY: IMAGE_LIBRARY,
    TONES: TONES,
    isDemoMode: isDemoMode,
    el: el,
    clearEl: clearEl,
    icon: icon,
    imgEl: imgEl,
    safeImageUrl: safeImageUrl,
    sanitizeText: sanitizeText,
    formatTime: formatTime,
    toast: toast,
    createMaskedPasswordInput: createMaskedPasswordInput,
    openChangePasswordModal: openChangePasswordModal,
    getSession: getSession,
    setSession: setSession,
    clearSession: clearSession,
    requireAuth: requireAuth,
    bindFormSubmitValidation: bindFormSubmitValidation,
    apiCall: apiCall,
    loadAppData: loadAppData,
    getCachedAppData: getCachedAppData,
    normalizeImageUrl: normalizeImageUrl,
    invalidateAppData: invalidateAppData,
    mountShell: mountShell,
    setActiveNav: setActiveNav,
    sectionTitle: sectionTitle,
    extractYoutubeId: extractYoutubeId,
    getBrand: getBrand,
    applyBrand: applyBrand,
    brandMarkChildren: brandMarkChildren,
    newsImage: newsImage,
    applySectionBg: applySectionBg,
    mountSlider: mountSlider,
    safeLink: safeLink,
    // Mảng / lộ trình
    getCurriculum: getCurriculum,
    normalizeCurriculum: normalizeCurriculum,
    saveCurriculum: saveCurriculum,
    publicNewsRefs: publicNewsRefs,
    isSysConfigItem: isSysConfigItem,
    userTracks: userTracks,
    splitTrackList: splitTrackList,
    slugTrack: slugTrack,
    matchTrackId: matchTrackId,
    trackById: trackById,
    moduleById: moduleById,
    modulesOfTrack: modulesOfTrack,
    lessonDisplay: lessonDisplay,
    computeTrackProgress: computeTrackProgress,
    isPass: isPass
  };
})();
