/**
 * COWAY VINA E-LEARNING — CORE CONFIG, AUTH, SAFE DOM & API CLIENT
 * Tác giả & Quản trị: Nguyễn Đức Lương - 0966545091 - luongnd@cowayvina.com.vn
 */
(function () {
  'use strict';

  const CONFIG = {
    // 1. DÁN LINK GOOGLE APPS SCRIPT WEB APP (.../exec) CỦA BẠN VÀO ĐÂY:
    GAS_API_URL: 'https://script.google.com/macros/s/AKfycbxoxXrS9v5HmEe2hryn0-MkoCmlC3MlP_KA-92l10LIn4FdvQOm_luOGNjW2FuKNVTw0w/exec',

    // 2. CẤU HÌNH LIÊN HỆ, HỖ TRỢ & FANPAGE TẬP TRUNG:
    HOTLINE: '0966545091',
    ZALO_URL: 'https://zalo.me/0966545091',
    FANPAGE_URL: 'https://www.facebook.com/cowayvina.hanoi', // Thay bằng link Fanpage Facebook của bạn
    COWAY_HUB_URL: 'https://ducluong1990.github.io/cowayvinahub/',
    FORMSUBMIT_URL: 'https://formsubmit.co/ducluong1990@gmail.com',

    // 3. THÔNG TIN NGƯỜI TẠO WEBSITE:
    CREATOR_NAME: 'Nguyễn Đức Lương',
    CREATOR_PHONE: '0966545091',
    CREATOR_EMAIL: 'luongnd@cowayvina.com.vn',
    NOTIFY_EMAIL: 'ducluong1990@gmail.com'
  };

  const DEFAULT_CATEGORIES = [
    { id: 'CAT01', name: '1. Tổng quan Coway Global & Coway Vina' },
    { id: 'CAT02', name: '2. Heart Service' },
    { id: 'CAT03', name: '3. Đội ngũ Coway' },
    { id: 'CAT04', name: '4. Hệ thống máy lọc không khí' },
    { id: 'CAT05', name: '5. Hệ thống máy lọc nước' },
    { id: 'CAT06', name: '6. CCP' },
    { id: 'CAT07', name: '7. Quy chế tuân thủ' },
    { id: 'CAT08', name: '8. Dữ liệu cá nhân' },
    { id: 'CAT09', name: '9. Gói SP/DV, Thanh toán, Khu vực, Key-in & Net Sales' },
    { id: 'CAT10', name: '10. Chính sách bán hàng và chính sách hoa hồng' },
    { id: 'CAT11', name: '11. Hệ thống video kỹ năng mềm' }
  ];

  function isDemoMode() {
    return !CONFIG.GAS_API_URL || CONFIG.GAS_API_URL.indexOf('https://script.google.com/') !== 0;
  }

  /* ==================== SAFE DOM BUILDER (CHỐNG XSS) ==================== */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        const val = attrs[k];
        if (val === null || val === undefined) return;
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
        if (c === null || c === undefined) return;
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

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec || 0)));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? '0' + m : String(m)) + ':' + (r < 10 ? '0' + r : String(r));
  }

  function toast(msg) {
    const old = document.getElementById('cw-toast');
    if (old) old.remove();
    const box = el('div', { id: 'cw-toast', className: 'toast-box', text: msg });
    document.body.appendChild(box);
    setTimeout(function () {
      if (box.parentNode) box.remove();
    }, 3600);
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
  }

  function requireAuth(adminOnly) {
    const sess = getSession();
    if (!sess || !sess.token || !sess.user) {
      window.location.replace('index.html');
      return null;
    }
    if (adminOnly && sess.user.role !== 'admin') {
      window.location.replace('learn.html');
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
          toast('Vui lòng điền đầy đủ thông tin bắt buộc.');
          inputs[i].focus();
          return;
        }
      }
    });
  }

  /* ==================== DỮ LIỆU CHẠY THỬ CỤC BỘ (DEMO FALLBACK) ==================== */
  function getDemoStore() {
    const key = 'cw_demo_db_v1';
    const raw = localStorage.getItem(key);
    if (raw) {
      try { return JSON.parse(raw); } catch (e) { /* khởi tạo lại bên dưới */ }
    }
    const today = new Date().toISOString().slice(0, 10);
    const seed = {
      settings: {
        welcome_title: 'Welcome! Coway E-Learning',
        welcome_subtitle: 'Hệ thống đào tạo trực tuyến dành cho Health Planner — Coway Vina',
        pass_threshold: '85',
        notify_email: CONFIG.NOTIFY_EMAIL,
        email_on_fail: 'TRUE'
      },
      users: [
        { hp_code: 'ADMIN', full_name: 'Nguyễn Đức Lương', password: 'Coway@2026', role: 'admin', created_date: today, team: 'Training Admin', status: 'active', first_study_date: today, last_study_date: today },
        { hp_code: 'HP001', full_name: 'Học Viên Mẫu HP01', password: '123456', role: 'hp', created_date: today, team: 'HM Team 01', status: 'active', first_study_date: today, last_study_date: today }
      ],
      lessons: [
        {
          lesson_id: 'L001',
          category_id: 'CAT01',
          category_name: '1. Tổng quan Coway Global & Coway Vina',
          title: 'Bài 1: Giới thiệu Tổng quan Coway & Quy tắc học E-Learning',
          youtube_id: 'M7lc1UVf-VE',
          duration_sec: 180,
          checkpoint_interval: 50,
          manual_checkpoints: '',
          order_num: 1,
          status: 'active',
          quiz_json: JSON.stringify([
            { q: 'Thương hiệu Coway được thành lập tại quốc gia nào?', options: ['Hàn Quốc', 'Nhật Bản', 'Đức', 'Mỹ'], answer: 0 },
            { q: 'Dịch vụ bảo dưỡng định kỳ chuyên nghiệp của Coway tên là gì?', options: ['Fast Care', 'Heart Service', 'Home Clean', 'Aqua Care'], answer: 1 },
            { q: 'Nhân sự trực tiếp bảo dưỡng sản phẩm định kỳ tại nhà khách hàng là ai?', options: ['HP', 'HM', 'Cody', 'Admin'], answer: 2 },
            { q: 'Tỷ lệ trả lời đúng tối thiểu để Pass mỗi bài kiểm tra là bao nhiêu?', options: ['50%', '70%', '80%', '85% trở lên'], answer: 3 },
            { q: 'Khi video tạm dừng sau mỗi 45-75 giây, HP cần thao tác gì?', options: ['Tắt trang web', 'Bấm nút Tiếp tục để học tiếp', 'Tua qua cuối bài', 'Đổi sang ứng dụng khác'], answer: 1 },
            { q: 'Hai ngành hàng chủ lực của Coway Vina là gì?', options: ['Tivi & Tủ lạnh', 'Máy lọc nước & Máy lọc không khí', 'Máy giặt & Điều hòa', 'Điện thoại & Máy tính'], answer: 1 },
            { q: 'Kho nội dung mẫu chuẩn hóa cho HP tham khảo được đặt tại đâu?', options: ['Ô Tham Khảo — Coway Vina Hub', 'Nguồn tự phát', 'Không có', 'Bỏ qua'], answer: 0 }
          ])
        }
      ],
      progress: [],
      quiz_logs: [],
      news_refs: [
        { item_id: 'REF01', type: 'ref', tag: 'Kho Content HP', title: 'Coway Vina Hub — Kho Content & Tư liệu chuẩn cho HP', summary: 'Tổng hợp nội dung truyền thông, kịch bản tư vấn và thông tin sản phẩm cho đội ngũ HP.', content_or_url: CONFIG.COWAY_HUB_URL, published_date: today, status: 'active' },
        { item_id: 'NEWS01', type: 'news', tag: 'Thông báo', title: 'Triển khai cổng đào tạo Coway E-Learning cho HP', summary: 'HP được chủ động chọn thứ tự bài học và cần đạt tối thiểu 85% điểm kiểm tra cuối mỗi bài.', content_or_url: 'Anh/chị HP có thể chọn học bất kỳ chuyên đề nào trước theo nhu cầu công việc. Hãy xem hết thời lượng video, bấm xác nhận tại các chặng 45-75 giây và hoàn thành bài kiểm tra đạt từ 85% trở lên để hệ thống ghi nhận Pass.', published_date: today, status: 'active' }
      ]
    };
    localStorage.setItem(key, JSON.stringify(seed));
    return seed;
  }

  function saveDemoStore(db) {
    localStorage.setItem('cw_demo_db_v1', JSON.stringify(db));
  }

  function demoApiRouter(action, payload) {
    const db = getDemoStore();
    const sess = getSession();
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19);

    if (action === 'public_config') {
      return { ok: true, welcome_title: db.settings.welcome_title, welcome_subtitle: db.settings.welcome_subtitle };
    }
    if (action === 'login') {
      const code = String(payload.hp_code || '').trim().toUpperCase();
      const pass = String(payload.password || '').trim();
      const u = db.users.find(function (x) { return x.hp_code.toUpperCase() === code; });
      if (!u) return { ok: false, message: 'Không tìm thấy Mã HP (Thử HP001 / 123456 hoặc ADMIN / Coway@2026).' };
      if (u.password !== pass) return { ok: false, message: 'Mật khẩu chưa đúng.' };
      u.first_study_date = u.first_study_date || now;
      u.last_study_date = now;
      saveDemoStore(db);
      return { ok: true, token: 'DEMO_TOKEN_' + Date.now(), user: u };
    }

    const user = sess ? sess.user : db.users[0];
    if (action === 'get_app_data') {
      const safeLessons = db.lessons.filter(function (l) { return l.status === 'active'; }).map(function (l) {
        const qz = JSON.parse(l.quiz_json || '[]').map(function (q, idx) { return { index: idx, q: q.q, options: q.options }; });
        return Object.assign({}, l, { questions: qz });
      });
      const myProg = db.progress.filter(function (p) { return p.hp_code === user.hp_code; });
      return { ok: true, pass_threshold: Number(db.settings.pass_threshold || 85), categories: DEFAULT_CATEGORIES, user: user, lessons: safeLessons, progress: myProg, news_refs: db.news_refs };
    }

    if (action === 'save_video_progress') {
      const key = user.hp_code + '__' + payload.lesson_id;
      let rec = db.progress.find(function (p) { return p.record_key === key; });
      const les = db.lessons.find(function (l) { return l.lesson_id === payload.lesson_id; }) || { title: '' };
      if (!rec) {
        rec = { record_key: key, hp_code: user.hp_code, full_name: user.full_name, lesson_id: payload.lesson_id, lesson_title: les.title, video_completed: Boolean(payload.video_completed), watched_sec: payload.watched_sec || 0, best_score: 0, attempts: 0, pass_status: 'PENDING', first_study_at: now, passed_at: '', updated_at: now };
        db.progress.push(rec);
      } else {
        rec.video_completed = rec.video_completed || Boolean(payload.video_completed);
        rec.watched_sec = Math.max(Number(rec.watched_sec || 0), Number(payload.watched_sec || 0));
        rec.updated_at = now;
      }
      saveDemoStore(db);
      return { ok: true };
    }

    if (action === 'submit_quiz') {
      const les = db.lessons.find(function (l) { return l.lesson_id === payload.lesson_id; });
      const qList = JSON.parse(les.quiz_json || '[]');
      let correct = 0;
      qList.forEach(function (q, i) { if (Number(payload.answers[i]) === Number(q.answer)) correct++; });
      const pct = Math.round((correct / qList.length) * 1000) / 10;
      const threshold = Number(db.settings.pass_threshold || 85);
      const passed = (correct / qList.length) * 100 >= threshold;
      db.quiz_logs.unshift({ timestamp: now, hp_code: user.hp_code, full_name: user.full_name, lesson_id: les.lesson_id, lesson_title: les.title, correct_count: correct, total_questions: qList.length, score_percent: pct, result: passed ? 'PASS' : 'CHƯA ĐẠT', study_seconds: payload.study_seconds || 0 });
      const key = user.hp_code + '__' + les.lesson_id;
      let rec = db.progress.find(function (p) { return p.record_key === key; });
      if (!rec) {
        rec = { record_key: key, hp_code: user.hp_code, full_name: user.full_name, lesson_id: les.lesson_id, lesson_title: les.title, video_completed: true, watched_sec: payload.study_seconds || 0, best_score: pct, attempts: 1, pass_status: passed ? 'PASS' : 'FAIL', first_study_at: now, passed_at: passed ? now : '', updated_at: now };
        db.progress.push(rec);
      } else {
        rec.video_completed = true;
        rec.best_score = Math.max(Number(rec.best_score || 0), pct);
        rec.attempts = Number(rec.attempts || 0) + 1;
        if (passed) { rec.pass_status = 'PASS'; rec.passed_at = rec.passed_at || now; }
        else if (rec.pass_status !== 'PASS') rec.pass_status = 'FAIL';
        rec.updated_at = now;
      }
      saveDemoStore(db);
      const passedCount = db.progress.filter(function (p) { return p.hp_code === user.hp_code && p.pass_status === 'PASS'; }).length;
      return { ok: true, correct_count: correct, total_questions: qList.length, score_percent: pct, pass_threshold: threshold, passed: passed, overall_passed_count: passedCount, overall_total_lessons: db.lessons.length, overall_percent: Math.round((passedCount / (db.lessons.length || 1)) * 100) };
    }

    if (action === 'admin_get_all') {
      return { ok: true, settings: db.settings, categories: DEFAULT_CATEGORIES, users: db.users, lessons: db.lessons, progress: db.progress, quiz_logs: db.quiz_logs, news_refs: db.news_refs };
    }
    if (action === 'admin_save_user') {
      const u = payload.user;
      const code = String(u.hp_code || '').trim().toUpperCase();
      const idx = db.users.findIndex(function (x) { return x.hp_code.toUpperCase() === code; });
      if (idx >= 0) {
        db.users[idx] = Object.assign({}, db.users[idx], u, { hp_code: code, password: u.password || db.users[idx].password });
      } else {
        db.users.push(Object.assign({ first_study_date: '', last_study_date: '' }, u, { hp_code: code, password: u.password || '123456' }));
      }
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_bulk_users') {
      (payload.users || []).forEach(function (u) { demoApiRouter('admin_save_user', { user: u }); });
      return { ok: true, added: (payload.users || []).length, updated: 0 };
    }
    if (action === 'admin_delete_user') {
      db.users = db.users.filter(function (x) { return x.hp_code !== payload.hp_code || x.hp_code === 'ADMIN'; });
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_save_lesson') {
      const l = payload.lesson;
      const id = l.lesson_id || ('L' + Date.now());
      const cat = DEFAULT_CATEGORIES.find(function (c) { return c.id === l.category_id; }) || DEFAULT_CATEGORIES[0];
      const obj = Object.assign({}, l, { lesson_id: id, category_name: cat.name, quiz_json: typeof l.quiz_json === 'string' ? l.quiz_json : JSON.stringify(l.quiz_json || []) });
      const idx = db.lessons.findIndex(function (x) { return x.lesson_id === id; });
      if (idx >= 0) db.lessons[idx] = obj; else db.lessons.push(obj);
      saveDemoStore(db);
      return { ok: true, lesson_id: id };
    }
    if (action === 'admin_delete_lesson') {
      db.lessons = db.lessons.filter(function (x) { return x.lesson_id !== payload.lesson_id; });
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_save_news_ref') {
      const item = payload.item;
      const id = item.item_id || ('ITEM' + Date.now());
      const obj = Object.assign({ status: 'active' }, item, { item_id: id });
      const idx = db.news_refs.findIndex(function (x) { return x.item_id === id; });
      if (idx >= 0) db.news_refs[idx] = obj; else db.news_refs.unshift(obj);
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_delete_news_ref') {
      db.news_refs = db.news_refs.filter(function (x) { return x.item_id !== payload.item_id; });
      saveDemoStore(db);
      return { ok: true };
    }
    if (action === 'admin_save_settings') {
      db.settings = Object.assign({}, db.settings, payload.settings || {});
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

  /* ==================== DỰNG HEADER, FOOTER & FLOATING CTA ==================== */
  function mountShell(activePage) {
    const sess = getSession();
    const headerHost = document.getElementById('app-header');
    const footerHost = document.getElementById('app-footer');

    if (isDemoMode() && headerHost) {
      const banner = el('div', {
        className: 'demo-banner',
        text: 'Chế độ xem thử cục bộ (Tài khoản mẫu: HP001 / 123456 hoặc ADMIN / Coway@2026) — Hãy dán link Google Apps Script vào common.js để lưu dữ liệu thật.'
      });
      document.body.insertBefore(banner, document.body.firstChild);
    }

    if (headerHost) {
      clearEl(headerHost);
      const navItems = [];
      if (sess && sess.user) {
        navItems.push({ id: 'learn', label: 'Khóa học E-Learning', href: 'learn.html' });
        navItems.push({ id: 'info', label: 'Tin tức & Tham khảo', href: 'info.html' });
        if (sess.user.role === 'admin') {
          navItems.push({ id: 'admin', label: 'Quản trị Admin', href: 'admin.html' });
        }
      }

      const navLinks = navItems.map(function (it) {
        return el('a', {
          href: it.href,
          className: 'nav-link' + (activePage === it.id ? ' active' : ''),
          text: it.label
        });
      });

      const rightBox = el('div', { className: 'user-pill' });
      if (sess && sess.user) {
        rightBox.appendChild(el('span', { className: 'user-badge desktop-only', text: sess.user.hp_code + ' • ' + sess.user.full_name }));
        rightBox.appendChild(el('button', {
          type: 'button',
          className: 'btn btn-outline btn-sm',
          text: 'Đăng xuất',
          onClick: function () {
            clearSession();
            window.location.replace('index.html');
          }
        }));
      }

      const inner = el('div', { className: 'header-inner' }, [
        el('a', { href: sess ? 'learn.html' : 'index.html', className: 'brand-mark' }, [
          el('span', { className: 'brand-dot', text: 'CW' }),
          el('span', { text: 'Coway E-Learning' })
        ]),
        el('nav', { className: 'top-nav', 'aria-label': 'Điều hướng chính' }, navLinks),
        rightBox
      ]);
      headerHost.appendChild(inner);

      // Thanh điều hướng đáy gọn nhẹ trên điện thoại
      if (sess && sess.user) {
        const mNav = el('nav', { className: 'mobile-bottom-nav', 'aria-label': 'Điều hướng di động' }, navItems.map(function (it) {
          return el('a', {
            href: it.href,
            className: 'm-nav-item' + (activePage === it.id ? ' active' : ''),
            text: it.id === 'learn' ? 'Học tập' : (it.id === 'info' ? 'Tin & Hub' : 'Quản trị')
          });
        }));
        document.body.appendChild(mNav);
      }
    }

    if (footerHost) {
      clearEl(footerHost);
      footerHost.appendChild(el('p', {
        text: 'Coway Vina E-Learning • Người tạo & Quản trị: ' + CONFIG.CREATOR_NAME + ' — ĐT/Zalo: ' + CONFIG.CREATOR_PHONE + ' — Email: ' + CONFIG.CREATOR_EMAIL
      }));
    }

   // Cụm nút CTA Hỗ trợ HP nổi (Trợ lý AI, Bộ Content, FAQ)
    const ctaWrap = el('div', { className: 'floating-cta', id: 'floating-cta' });
    const closeCtaMenu = function () { ctaWrap.classList.remove('open'); };
    const ctaList = el('div', { className: 'cta-list' }, [
      el('a', {
        href: 'https://ducluong1990.github.io/cowayfaq/index.html#tro-ly',
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'cta-item',
        text: 'Trợ lý AI',
        onClick: closeCtaMenu
      }),
      el('a', {
        href: 'https://ducluong1990.github.io/cowayvinahub/',
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'cta-item',
        text: 'Bộ Content',
        onClick: closeCtaMenu
      }),
      el('a', {
        href: 'https://ducluong1990.github.io/cowayfaq/index.html',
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

  function extractYoutubeId(input) {
    const str = String(input || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
    const m = str.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : str;
  }

  window.CowayApp = {
    CONFIG: CONFIG,
    DEFAULT_CATEGORIES: DEFAULT_CATEGORIES,
    el: el,
    clearEl: clearEl,
    sanitizeText: sanitizeText,
    formatTime: formatTime,
    toast: toast,
    getSession: getSession,
    setSession: setSession,
    clearSession: clearSession,
    requireAuth: requireAuth,
    bindFormSubmitValidation: bindFormSubmitValidation,
    apiCall: apiCall,
    mountShell: mountShell,
    extractYoutubeId: extractYoutubeId
  };
})();
