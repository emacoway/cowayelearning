/**
 * COWAY VINA E-LEARNING — CORE CONFIG, AUTH, FAVICON, PASSWORD PROMPT & API CLIENT (v2.3)
 * Tác giả & Quản trị: Nguyễn Đức Lương - 0966545091 - luongnd@cowayvina.com.vn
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

    // 3. CẤU HÌNH LIÊN KẾT HỖ TRỢ HP & HỆ SINH THÁI COWAY:
    AI_ASSISTANT_URL: 'https://ducluong1990.github.io/cowayfaq/index.html#tro-ly',
    COWAY_HUB_URL: 'https://ducluong1990.github.io/cowayvinahub/',
    FAQ_URL: 'https://ducluong1990.github.io/cowayfaq/index.html',

    HOTLINE: '0966545091',
    ZALO_URL: 'https://zalo.me/0966545091',
    FANPAGE_URL: 'https://www.facebook.com/cowayvina.hanoi',
    FORMSUBMIT_URL: 'https://formsubmit.co/ducluong1990@gmail.com',

    // 4. THÔNG TIN NGƯỜI TẠO WEBSITE:
    CREATOR_NAME: 'Nguyễn Đức Lương',
    CREATOR_PHONE: '0966545091',
    CREATOR_EMAIL: 'luongnd@cowayvina.com.vn',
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

  /* ==================== GẮN LOGO FAVICON CHO MỌI TRANG ==================== */
  function mountFavicon() {
    const iconHref = CONFIG.FAVICON_URL ? CONFIG.FAVICON_URL : DEFAULT_SVG_FAVICON;
    const iconType = CONFIG.FAVICON_URL
      ? (CONFIG.FAVICON_URL.indexOf('.svg') !== -1 ? 'image/svg+xml' : 'image/png')
      : 'image/svg+xml';

    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = iconType;
    link.href = iconHref;

    let appleLink = document.querySelector("link[rel='apple-touch-icon']");
    if (!appleLink) {
      appleLink = document.createElement('link');
      appleLink.rel = 'apple-touch-icon';
      document.head.appendChild(appleLink);
    }
    appleLink.href = iconHref;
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
      placeholder: placeholderText || 'Nhập mật khẩu',
      autocomplete: useCssMask ? 'off' : 'new-password',
      autocorrect: 'off',
      autocapitalize: 'off',
      spellcheck: 'false'
    });

    const toggleBtn = el('button', {
      type: 'button',
      className: 'pass-toggle-btn',
      text: 'Hiện',
      onClick: function () {
        if (useCssMask) {
          const isShown = input.classList.toggle('unmasked');
          toggleBtn.textContent = isShown ? 'Ẩn' : 'Hiện';
        } else {
          const isPass = input.type === 'password';
          input.type = isPass ? 'text' : 'password';
          toggleBtn.textContent = isPass ? 'Ẩn' : 'Hiện';
        }
        input.focus();
      }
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
      try { return JSON.parse(raw); } catch (e) {}
    }
    const today = new Date().toISOString().slice(0, 10);
    const seed = {
      settings: {
        welcome_title: 'Welcome! Coway E-Learning',
        welcome_subtitle: 'Hệ thống đào tạo trực tuyến dành cho Health Planner — Coway Vina',
        pass_threshold: '85',
        notify_email: CONFIG.NOTIFY_EMAIL,
        email_on_fail: 'TRUE',
        quiz_question_count: '20',
        quiz_ratio_easy: '60',
        quiz_ratio_medium: '25',
        quiz_ratio_hard: '15'
      },
      users: [
        { hp_code: 'ADMIN', full_name: 'Nguyễn Đức Lương', password: 'Coway@2026', role: 'admin', created_date: today, team: 'Training Admin', status: 'active', first_study_date: today, last_study_date: today },
        { hp_code: 'HP001', full_name: 'Học Viên Mẫu HP01', password: '123456', role: 'hp', created_date: today, team: 'HM Team 01', status: 'active', first_study_date: today, last_study_date: today }
      ],
      lessons: [],
      progress: [],
      quiz_logs: [],
      news_refs: []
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
      const u = db.users.find(function (x) { return x.hp_code.toUpperCase() === user.hp_code.toUpperCase(); });
      if (!u || u.password !== payload.old_password) return { ok: false, message: 'Mật khẩu hiện tại chưa chính xác.' };
      u.password = payload.new_password;
      saveDemoStore(db);
      return { ok: true, message: 'Đã đổi mật khẩu thành công.' };
    }

    const user = sess ? sess.user : db.users[0];
    if (action === 'get_app_data') {
      const safeLessons = db.lessons.filter(function (l) { return l.status === 'active'; }).map(function (l) {
        const qz = JSON.parse(l.quiz_json || '[]').map(function (q, idx) {
          return { bank_index: idx, index: idx, q: q.q, options: q.options, level: q.level || 'easy' };
        });
        return Object.assign({}, l, { is_required: l.category_id !== 'CAT11', questions: qz });
      });
      const myProg = db.progress.filter(function (p) { return p.hp_code === user.hp_code; });
      const quizCfg = {
        count: Number(db.settings.quiz_question_count || 20),
        easy: Number(db.settings.quiz_ratio_easy || 60),
        medium: Number(db.settings.quiz_ratio_medium || 25),
        hard: Number(db.settings.quiz_ratio_hard || 15)
      };
      return { ok: true, pass_threshold: Number(db.settings.pass_threshold || 85), quiz_config: quizCfg, categories: DEFAULT_CATEGORIES, user: user, lessons: safeLessons, progress: myProg, news_refs: db.news_refs };
    }
    if (action === 'admin_get_all') {
      return { ok: true, settings: db.settings, categories: DEFAULT_CATEGORIES, users: db.users, lessons: db.lessons, progress: db.progress, quiz_logs: db.quiz_logs, news_refs: db.news_refs };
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

  /* ==================== HỘP HỎI & MODAL ĐỔI MẬT KHẨU GỌN NHẸ CHO HP ==================== */
  function openChangePasswordModal() {
    let modal = document.getElementById('cw-pw-modal');
    if (modal) {
      modal.classList.add('show');
      return;
    }

    const oldField = createMaskedPasswordInput('cw-old-pw', 'Nhập mật khẩu đang dùng');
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
        toast('Vui lòng điền đầy đủ 3 ô mật khẩu.');
        return;
      }
      if (newVal.length < 6) {
        toast('Mật khẩu mới cần có ít nhất 6 ký tự.');
        return;
      }
      if (newVal !== cfmVal) {
        toast('Mật khẩu mới nhập lại chưa khớp.');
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
          toast((res && res.message) || 'Không đổi được mật khẩu.');
        }
      } catch (err) {
        toast('Lỗi kết nối máy chủ. Vui lòng thử lại.');
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Lưu mật khẩu mới';
      }
    });

    const card = el('div', { className: 'modal-card', style: 'max-width:420px' }, [
      el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem' }, [
        el('h3', { className: 'card-title', style: 'margin:0', text: 'Đổi mật khẩu tài khoản' }),
        el('button', { type: 'button', className: 'btn btn-outline btn-sm', text: 'Đóng', onClick: closeModal })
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
        el('label', { className: 'form-label', for: 'cw-cfm-pw', text: 'Xác nhận mật khẩu mới' }),
        cfmField.wrap
      ]),
      saveBtn
    ]);

    modal = el('div', { id: 'cw-pw-modal', className: 'modal-backdrop show', role: 'dialog', 'aria-modal': 'true' }, [card]);
    document.body.appendChild(modal);
  }

  function mountPasswordPrompt(sess, headerHost) {
    if (!sess || !sess.user || sess.user.role === 'admin') return;
    if (sessionStorage.getItem('cw_show_pw_prompt') !== '1') return;
    if (document.getElementById('cw-pw-prompt-bar')) return;

    const bar = el('div', { id: 'cw-pw-prompt-bar', className: 'pw-prompt-bar' }, [
      el('div', { className: 'pw-prompt-inner' }, [
        el('span', { className: 'pw-prompt-text', text: 'Bạn có muốn thay đổi mật khẩu không?' }),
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
            className: 'btn btn-outline btn-sm',
            text: 'Không',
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
          text: 'Đổi MK',
          title: 'Đổi mật khẩu tài khoản',
          onClick: openChangePasswordModal
        }));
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

      mountPasswordPrompt(sess, headerHost);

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
    createMaskedPasswordInput: createMaskedPasswordInput,
    openChangePasswordModal: openChangePasswordModal,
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
