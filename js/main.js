/**
 * LIÊN HOA CHAY HẢI DƯƠNG — CLEAN F&B CONVERSION ENGINE (2026 TOP-TIER EDITION)
 * =============================================================================
 * - 0 Canvas GPU drain, 0 API-key localStorage risk, 0 XSS (strict HTML escaping)
 * - Default Light Rice-Paper Theme (#FAF7F2) + High-contrast A+ Elderly Mode
 * - On-demand Media Hub loading to keep initial mobile load ultra-fast (< 700 KB)
 */
(() => {
  "use strict";

  const DATA = window.LIENHOA_DATA;
  if (!DATA) return;
  const I18N = window.LIENHOA_I18N || {};

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatMoney = (val) =>
    typeof val === "number" && val > 0 ? val.toLocaleString("vi-VN") + "đ" : "Liên hệ";

  const stripAccents = (str = "") =>
    String(str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();

  function showToast(msg) {
    const box = $("#toastContainer");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast-msg";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {
      /* ignore */
    }
    ta.remove();
  }

  /* ------------------------------------------------------------------
     1. I18N HELPERS
     ------------------------------------------------------------------ */
  function detectDefaultLang() {
    try {
      const saved = localStorage.getItem("lienhoa_lang");
      if (saved && (saved === "vi" || I18N[saved])) return saved;
    } catch {
      /* ignore */
    }
    const nav = (navigator.language || "").toLowerCase();
    if (nav.startsWith("zh-tw") || nav.startsWith("zh-hk") || nav.startsWith("zh-hant")) return "zh-TW";
    if (nav.startsWith("zh")) return "zh-CN";
    return "vi";
  }

  let currentLang = detectDefaultLang();
  const tPack = () => (currentLang !== "vi" ? I18N[currentLang] : null);
  const tUI = (key, fallback) => tPack()?.ui?.[key] ?? fallback;

  const getDishView = (m) => {
    const tr = tPack()?.menu?.[m.id];
    if (!tr) return m;
    return { ...m, name: tr.name, badge: tr.badge, desc: tr.desc, healthNote: tr.health };
  };

  const getSetView = (s) => {
    const tr = tPack()?.catering?.[s.id];
    if (!tr) return s;
    return { ...s, name: tr.name, guests: tr.guests, desc: tr.desc };
  };

  /* ------------------------------------------------------------------
     2. ZEN SINGING BOWL (ON-DEMAND AUDIO + WEBAUDIO FALLBACK)
     ------------------------------------------------------------------ */
  let zenAudioCtx = null;
  function playZenBellFallback() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!zenAudioCtx) zenAudioCtx = new AudioCtx();
      if (zenAudioCtx.state === "suspended") zenAudioCtx.resume();
      const now = zenAudioCtx.currentTime;
      const master = zenAudioCtx.createGain();
      master.gain.setValueAtTime(0.45, now);
      master.connect(zenAudioCtx.destination);
      [
        { freq: 216, gain: 0.4, dur: 4.5 },
        { freq: 598, gain: 0.18, dur: 3.2 }
      ].forEach((p) => {
        const osc = zenAudioCtx.createOscillator();
        const g = zenAudioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(p.freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(p.gain, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + p.dur + 0.05);
      });
    } catch {
      /* ignore */
    }
  }

  function playZenBell() {
    const btn = $("#btnZenBell");
    if (btn) {
      btn.classList.add("ringing");
      setTimeout(() => btn.classList.remove("ringing"), 2400);
    }
    const audio = $("#zenBellAudio");
    if (audio) {
      try {
        audio.currentTime = 0;
        audio.volume = 0.85;
        const p = audio.play();
        if (p && typeof p.catch === "function") p.catch(playZenBellFallback);
      } catch {
        playZenBellFallback();
      }
    } else {
      playZenBellFallback();
    }
    showToast("🔔 Tiếng chuông an lạc ngân vang — Thân tâm thanh tịnh");
  }

  /* ------------------------------------------------------------------
     3. CART / MÂM MÓN ĂN & 4 CURATED ONE-TAP COMBOS
     ------------------------------------------------------------------ */
  const STORAGE_KEY = "lienhoa_tray_v2";
  let tray = {};
  try {
    tray = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch {
    tray = {};
  }

  const COMBOS = {
    "combo-2": {
      label: "Combo Đôi Bạn Thanh Đạm (2 người)",
      items: {
        "tau-hu-lien-hoa": 1,
        "com-hat-sen-la-sen": 1,
        "goi-ngo-sen": 1,
        "tra-hoa-cuc-mat-ong": 1
      }
    },
    "combo-4": {
      label: "Combo Gia Đình Sum Vầy (4 người)",
      items: {
        "lau-nam-lien-hoa": 1,
        "tau-hu-lien-hoa": 1,
        "goi-ngo-sen": 1,
        "cha-gio-nam": 1
      }
    },
    "combo-elder": {
      label: "Combo Dưỡng Sinh Mềm Dịu (3–4 người)",
      items: {
        "tau-hu-lien-hoa": 1,
        "dau-hu-non-sot-dong-co": 1,
        "com-hat-sen-la-sen": 1,
        "canh-duong-sinh-nam-sen": 1,
        "tra-hoa-cuc-mat-ong": 1
      }
    },
    "combo-ram": {
      label: "Mâm Cỗ Cúng Rằm Truyền Thống (6–8 người)",
      items: {
        "set-650": 1
      }
    }
  };

  const allOrderable = () => [
    ...(DATA.menu || []),
    ...(DATA.cateringSets || []).map((s) => ({
      id: s.id,
      name: `${s.name} (${s.guests})`,
      price: s.price,
      image: s.image,
      desc: s.desc
    }))
  ];

  function getTrayEntries() {
    const map = new Map(allOrderable().map((x) => [x.id, x]));
    return Object.entries(tray)
      .filter(([id, qty]) => qty > 0 && map.has(id))
      .map(([id, qty]) => ({ item: map.get(id), qty }));
  }

  function saveTray() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tray));
    } catch {
      /* ignore */
    }
    renderTray();
  }

  function addToTray(id) {
    const item = allOrderable().find((x) => x.id === id);
    if (!item) return;
    tray[id] = (tray[id] || 0) + 1;
    saveTray();
    showToast(`Đã thêm "${item.name}" vào mâm`);
  }

  function addComboToTray(comboId) {
    const combo = COMBOS[comboId];
    if (!combo) return;
    Object.entries(combo.items).forEach(([id, qty]) => {
      tray[id] = (tray[id] || 0) + qty;
    });
    saveTray();
    openCart();
    showToast(`Đã thêm "${combo.label}" vào Mâm!`);
  }

  function updateQty(id, delta) {
    const next = (tray[id] || 0) + delta;
    if (next <= 0) delete tray[id];
    else tray[id] = next;
    saveTray();
  }

  function renderTray() {
    const entries = getTrayEntries();
    const totalCount = entries.reduce((s, e) => s + e.qty, 0);
    const totalAmount = entries.reduce((s, e) => s + e.item.price * e.qty, 0);

    ["#cartCountBadge", "#mbCartCount"].forEach((sel) => {
      const el = $(sel);
      if (el) el.textContent = String(totalCount);
    });

    const container = $("#cartItemsContainer");
    if (container) {
      if (entries.length === 0) {
        container.innerHTML = `<p class="cart-empty-msg">Mâm món ăn đang trống.<br>Hãy chọn món từ Thực đơn, Combo 1 chạm hoặc Set Cỗ nhé!</p>`;
      } else {
        container.innerHTML = entries
          .map(
            ({ item, qty }) => `
            <div class="cart-item-row">
              <div class="cart-item-info">
                <strong>${esc(item.name)}</strong>
                <span>${formatMoney(item.price)} × ${qty} = ${formatMoney(item.price * qty)}</span>
              </div>
              <div class="qty-ctrl">
                <button type="button" data-qty-id="${esc(item.id)}" data-delta="-1" aria-label="Giảm số lượng">−</button>
                <span>${qty}</span>
                <button type="button" data-qty-id="${esc(item.id)}" data-delta="1" aria-label="Tăng số lượng">+</button>
              </div>
            </div>
          `
          )
          .join("");
      }
    }

    const people = Math.max(1, parseInt($("#cartPeopleInput")?.value || "4", 10) || 1);
    if ($("#cartTotalAmount")) $("#cartTotalAmount").textContent = formatMoney(totalAmount);
    if ($("#cartPerPersonAmount")) {
      $("#cartPerPersonAmount").textContent = formatMoney(Math.round(totalAmount / people));
    }

    const preview = $("#reserveTrayPreview");
    if (preview) {
      if (entries.length === 0) {
        preview.hidden = true;
      } else {
        preview.hidden = false;
        preview.innerHTML =
          `<strong>Mâm đã chọn (${totalCount} món • ${formatMoney(totalAmount)}):</strong><br>` +
          entries.map((e) => `• ${esc(e.item.name)} × ${e.qty}`).join("<br>");
      }
    }
  }

  /* ------------------------------------------------------------------
     4. RENDER SECTIONS (SPOTLIGHT, MENU, CATERING, REVIEWS, BLOG)
     ------------------------------------------------------------------ */
  const imgFallback = `onerror="if(this.src.endsWith('.webp')){this.onerror=null;this.src=this.src.slice(0,-5)+'.jpg';}"`;

  function renderSpotlight() {
    const grid = $("#spotlightGrid");
    if (!grid) return;
    const ids = DATA.spotlightIds || [];
    const tags = [
      { label: "Món Ký Danh Số 1", cls: "" },
      { label: "Thanh Tao Bổ Dưỡng", cls: "pink" },
      { label: "Tinh Hoa Thực Dưỡng", cls: "gold" }
    ];
    const items = ids.map((id) => DATA.menu.find((m) => m.id === id)).filter(Boolean);

    grid.innerHTML = items
      .map((raw, idx) => {
        const m = getDishView(raw);
        const tag = tags[idx] || tags[0];
        const addLbl = tUI("addToTray", "+ Thêm Vào Mâm");
        return `
          <article class="spotlight-card">
            <div class="spotlight-img-wrap" data-quick-view="${esc(m.id)}">
              <img src="${esc(m.image)}" alt="${esc(m.name)}" width="640" height="480" loading="lazy" ${imgFallback}>
              <span class="spotlight-tag ${tag.cls}">${esc(m.badge || tag.label)}</span>
            </div>
            <div class="spotlight-body">
              <div class="dish-title-row">
                <h3 class="dish-name" data-quick-view="${esc(m.id)}">${esc(m.name)}</h3>
                <span class="dish-price">${formatMoney(m.price)}</span>
              </div>
              <p class="dish-desc">${esc(m.desc)}</p>
              <div class="spotlight-card-footer">
                <span class="portion-info">🌿 ${esc(m.healthNote)}</span>
                <button type="button" class="btn-spotlight-add" data-add-dish="${esc(m.id)}">${esc(addLbl)}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  let activeCat = "all";
  let searchQuery = "";

  function renderCategoryPills() {
    const box = $("#categoryPills");
    if (!box) return;
    const countOf = (id) =>
      id === "all" ? DATA.menu.length : DATA.menu.filter((m) => m.category === id).length;

    box.innerHTML = DATA.categories
      .map((c) => {
        const catName = tPack()?.categories?.[c.id] || c.name;
        return `
          <button type="button" class="cat-pill ${activeCat === c.id ? "active" : ""}" data-cat="${esc(c.id)}">
            <span>${esc(catName)}</span>
            <span class="pill-badge">${countOf(c.id)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderMenu() {
    const grid = $("#menuGrid");
    const empty = $("#menuEmptyState");
    if (!grid) return;

    const q = stripAccents(searchQuery.trim());
    const list = DATA.menu
      .map((raw) => ({ raw, view: getDishView(raw) }))
      .filter(({ raw, view }) => {
        const okCat = activeCat === "all" || raw.category === activeCat;
        if (!okCat) return false;
        if (!q) return true;
        return stripAccents(`${raw.name} ${view.name} ${raw.desc} ${view.desc} ${view.healthNote}`).includes(q);
      });

    if (list.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    const addLbl = tUI("addShort", "+ Chọn món");
    grid.innerHTML = list
      .map(({ view: m }) => {
        const badgeHtml = m.badge ? `<span class="menu-card-badge">${esc(m.badge)}</span>` : "";
        return `
          <article class="menu-card">
            <div class="menu-card-media" data-quick-view="${esc(m.id)}">
              <img src="${esc(m.image)}" alt="${esc(m.name)}" width="640" height="480" loading="lazy" ${imgFallback}>
              ${badgeHtml}
            </div>
            <div class="menu-card-body">
              <h3 data-quick-view="${esc(m.id)}">${esc(m.name)}</h3>
              <p>${esc(m.desc)}</p>
              <div class="dish-tags">
                <span class="dish-tag-chip">🌱 100% Thuần Chay</span>
              </div>
              <div class="menu-card-foot">
                <span class="dish-price">${formatMoney(m.price)}</span>
                <button type="button" class="btn-spotlight-add" data-add-dish="${esc(m.id)}">${esc(addLbl)}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCatering() {
    const grid = $("#cateringGrid");
    if (!grid) return;
    const addSetLbl = tUI("addSet", "+ Đặt Mâm Này");
    grid.innerHTML = (DATA.cateringSets || [])
      .map((raw) => {
        const s = getSetView(raw);
        return `
          <article class="menu-card">
            <div class="menu-card-media" data-zoom-src="${esc(s.image)}" data-zoom-cap="${esc(s.name)} — ${formatMoney(s.price)}">
              <img src="${esc(s.image)}" alt="${esc(s.name)}" width="640" height="480" loading="lazy" ${imgFallback}>
              <span class="menu-card-badge">🪷 ${esc(s.guests)}</span>
            </div>
            <div class="menu-card-body">
              <h3>${esc(s.name)}</h3>
              <p>${esc(s.desc)}</p>
              <div class="menu-card-foot">
                <span class="dish-price">${formatMoney(s.price)}</span>
                <button type="button" class="btn-spotlight-add" data-add-dish="${esc(s.id)}">${esc(addSetLbl)}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderReviewsAndBlog() {
    const revGrid = $("#reviewsGrid");
    if (revGrid) {
      revGrid.innerHTML = (DATA.testimonials || [])
        .map(
          (t) => `
          <article class="review-card">
            <div class="stars-gold" aria-label="${t.rating} sao">${"★".repeat(t.rating)}</div>
            <p class="review-quote">“${esc(t.quote)}”</p>
            <div class="review-author">
              <strong>${esc(t.name)}</strong>
              <span>${esc(t.role)}</span>
            </div>
          </article>
        `
        )
        .join("");
    }

    const blogGrid = $("#blogGrid");
    if (blogGrid) {
      const readLbl = tUI("readMore", "Đọc bài viết →");
      blogGrid.innerHTML = (DATA.articles || [])
        .map((raw) => {
          const tr = currentLang !== "vi" ? I18N[currentLang]?.articles?.[raw.id] : null;
          const a = tr ? { ...raw, ...tr } : raw;
          return `
            <article class="blog-card">
              <img src="${esc(a.image)}" alt="${esc(a.title)}" width="640" height="360" loading="lazy" ${imgFallback}>
              <div class="blog-card-body">
                <div class="blog-tag">${esc(a.tag)} • ${esc(a.readTime)}</div>
                <h3>${esc(a.title)}</h3>
                <p>${esc(a.excerpt)}</p>
                <button type="button" class="btn-read-blog" data-article-id="${esc(a.id)}">${esc(readLbl)}</button>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------
     5. LIVE OPEN STATUS & MINDFUL QUOTE
     ------------------------------------------------------------------ */
  function updateLiveOpenStatus() {
    const el = $("#liveOpenStatus");
    if (!el) return;
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const isOpen = (mins >= 660 && mins <= 810) || (mins >= 1080 && mins <= 1230);

    if (currentLang === "zh-CN") {
      el.textContent = isOpen ? "🟢 营业中 (11:00–13:30 & 18:00–20:30)" : "11:00–13:30 & 18:00–20:30";
    } else if (currentLang === "zh-TW") {
      el.textContent = isOpen ? "🟢 營業中 (11:00–13:30 & 18:00–20:30)" : "11:00–13:30 & 18:00–20:30";
    } else {
      el.textContent = isOpen
        ? "🟢 Đang mở cửa (11:00–13:30 & 18:00–20:30)"
        : "Giờ mở cửa: 11:00–13:30 & 18:00–20:30";
    }
  }

  let quoteIdx = 0;
  function drawMindfulQuote() {
    const quotes = DATA.mindfulQuotes || [];
    if (quotes.length === 0) return;
    quoteIdx = (quoteIdx + 1 + Math.floor(Math.random() * Math.max(1, quotes.length - 1))) % quotes.length;
    const q = quotes[quoteIdx];
    if ($("#activeQuoteText")) $("#activeQuoteText").textContent = `“${q.quote}”`;
    if ($("#activeQuoteAuthor")) $("#activeQuoteAuthor").textContent = `— ${q.author}`;

    const dish = DATA.menu.find((m) => m.id === q.dishId);
    const box = $("#mindfulDishSuggest");
    if (dish && box) {
      box.innerHTML = `
        <span>Gợi ý hợp duyên: <strong>${esc(dish.name)}</strong> (${formatMoney(dish.price)})</span>
        <button type="button" class="btn-spotlight-add" data-add-dish="${esc(dish.id)}">+ Thêm món gợi ý</button>
      `;
    }
  }

  /* ------------------------------------------------------------------
     6. ON-DEMAND MEDIA HUB (17 VIDEOS & 240+ PHOTOS)
     ------------------------------------------------------------------ */
  let mediaScriptPromise = null;
  let videoLimit = 6;
  let galleryLimit = 12;
  let galleryCat = "all";

  function ensureMediaLoaded() {
    if (window.LIENHOA_MEDIA) return Promise.resolve(window.LIENHOA_MEDIA);
    if (mediaScriptPromise) return mediaScriptPromise;
    mediaScriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "./js/media-data.js?v=20261128a";
      s.onload = () => resolve(window.LIENHOA_MEDIA || {});
      s.onerror = () => reject(new Error("Failed to load media-data.js"));
      document.body.appendChild(s);
    });
    return mediaScriptPromise;
  }

  function getFilteredGallery() {
    const all = window.LIENHOA_MEDIA?.photoArchive || DATA.gallery || [];
    return galleryCat === "all" ? all : all.filter((g) => g.category === galleryCat);
  }

  function renderVideos() {
    const grid = $("#videoShowcaseGrid");
    const vids = window.LIENHOA_MEDIA?.videos || [];
    if (!grid || vids.length === 0) return;
    const fsLabel = currentLang === "vi" ? "⛶ Toàn Màn Hình" : "⛶ 全屏";
    const visible = vids.slice(0, videoLimit);

    grid.innerHTML = visible
      .map(
        (v) => `
        <article class="video-card">
          <div class="video-media-wrap">
            <video id="vid-${esc(v.id)}" controls preload="none" playsinline poster="${esc(v.poster)}">
              <source src="${esc(v.src)}" type="video/mp4">
            </video>
            <button type="button" class="btn-video-play-center" data-play-vid="vid-${esc(v.id)}" aria-label="Phát video ${esc(v.title)}">▶</button>
            <button type="button" class="btn-video-fullscreen" data-fullscreen-vid="vid-${esc(v.id)}">${esc(fsLabel)}</button>
          </div>
          <div class="video-card-body">
            <span class="video-tag">🎬 ${esc(v.tag)}</span>
            <h4>${esc(v.title)}</h4>
          </div>
        </article>
      `
      )
      .join("");

    $$("video", grid).forEach((vid) => {
      vid.addEventListener("play", () => {
        $$("video", grid).forEach((other) => {
          if (other !== vid && !other.paused) other.pause();
        });
        const bell = $("#zenBellAudio");
        if (bell && !bell.paused) bell.pause();
        vid.parentElement?.classList.add("playing");
      });
      const onStop = () => vid.parentElement?.classList.remove("playing");
      vid.addEventListener("pause", onStop);
      vid.addEventListener("ended", onStop);
    });

    const moreBtn = $("#btnLoadMoreVideos");
    if (moreBtn) {
      const rem = vids.length - visible.length;
      moreBtn.hidden = rem <= 0;
      if (rem > 0) moreBtn.textContent = `🎬 Xem Thêm Video (${rem})`;
    }
  }

  function renderGalleryTabs() {
    const tabs = $("#galleryFilterTabs");
    if (!tabs) return;
    const all = window.LIENHOA_MEDIA?.photoArchive || DATA.gallery || [];
    const cats = ["all", ...new Set(all.map((g) => g.category))];
    tabs.innerHTML = cats
      .map((c) => {
        const count = c === "all" ? all.length : all.filter((g) => g.category === c).length;
        const label = c === "all" ? "Tất cả ảnh" : c;
        return `
          <button type="button" class="cat-pill ${galleryCat === c ? "active" : ""}" data-gcat="${esc(c)}">
            <span>${esc(label)}</span>
            <span class="pill-badge">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderGallery() {
    const grid = $("#galleryGrid");
    if (!grid) return;
    const filtered = getFilteredGallery();
    const visible = filtered.slice(0, galleryLimit);
    grid.innerHTML = visible
      .map(
        (g, idx) => `
        <figure class="gallery-thumb" data-lb-index="${idx}">
          <img src="${esc(g.src)}" alt="${esc(g.title)}" width="400" height="300" loading="lazy">
          <figcaption>${esc(g.title)}</figcaption>
        </figure>
      `
      )
      .join("");

    const moreBtn = $("#btnLoadMoreGallery");
    if (moreBtn) {
      const rem = filtered.length - visible.length;
      moreBtn.hidden = rem <= 0;
      if (rem > 0) moreBtn.textContent = `Xem Thêm Ảnh (còn ${rem} ảnh)`;
    }
  }

  /* ------------------------------------------------------------------
     7. BANQUET SIMULATOR (100% REAL SET IDS)
     ------------------------------------------------------------------ */
  function chooseRealCateringPlan(guests) {
    if (guests <= 5) return { id: "set-500", name: "Mâm Cỗ Chay An Lạc (500k)", price: 500000, trays: 1 };
    if (guests === 6) return { id: "set-600", name: "Mâm Cỗ Chay Viên Mãn (600k)", price: 600000, trays: 1 };
    if (guests <= 8) return { id: "set-650", name: "Mâm Cỗ Cúng Rằm Truyền Thống (650k)", price: 650000, trays: 1 };
    if (guests <= 10) return { id: "set-800", name: "Mâm Cỗ Chay Hưng Thịnh (800k)", price: 800000, trays: 1 };
    const trays = Math.ceil(guests / 8);
    return { id: "set-650", name: "Mâm Cỗ Cúng Rằm Truyền Thống (650k/mâm)", price: 650000, trays };
  }

  function initBanquetSimulator() {
    const range = $("#simGuestsRange");
    const label = $("#simGuestsLabel");
    const serviceSel = $("#simServiceSelect");
    const totalEl = $("#simTotalAmount");
    const recEl = $("#simRecommendText");
    const btnAdd = $("#btnSimAddToTray");
    if (!range || !label || !serviceSel || !totalEl || !recEl || !btnAdd) return;

    const updateSim = () => {
      const guests = parseInt(range.value, 10) || 8;
      const mode = serviceSel.value;
      label.textContent = `${guests} khách`;
      let total = 0;
      let rec = "";

      if (mode === "buffet") {
        total = guests * 119000;
        rec = `Gợi ý: ${guests} vé Buffet Chay Liên Hoa (119.000đ/người), thưởng thức 35+ món thanh đạm.`;
      } else if (mode === "alacarte") {
        const pots = Math.max(1, Math.ceil(guests / 4));
        total = pots * (249000 + 65000 + 85000);
        rec = `Gợi ý: ${pots} nồi Lẩu Nấm Liên Hoa + ${pots} Tàu hũ ký danh + ${pots} Cơm hạt sen lá sen cho ${guests} người.`;
      } else {
        const plan = chooseRealCateringPlan(guests);
        total = plan.trays * plan.price;
        rec = `Gợi ý: ${plan.trays} × ${plan.name} trang nghiêm, đủ đầy cho ${guests} thực khách.`;
      }

      totalEl.textContent = formatMoney(total);
      recEl.textContent = rec;
    };

    range.addEventListener("input", updateSim);
    serviceSel.addEventListener("change", updateSim);
    btnAdd.addEventListener("click", () => {
      const guests = parseInt(range.value, 10) || 8;
      const mode = serviceSel.value;
      if (mode === "buffet") {
        tray["buffet-hang-ngay"] = (tray["buffet-hang-ngay"] || 0) + guests;
      } else if (mode === "catering") {
        const plan = chooseRealCateringPlan(guests);
        tray[plan.id] = (tray[plan.id] || 0) + plan.trays;
      } else {
        const pots = Math.max(1, Math.ceil(guests / 4));
        tray["lau-nam-lien-hoa"] = (tray["lau-nam-lien-hoa"] || 0) + pots;
        tray["tau-hu-lien-hoa"] = (tray["tau-hu-lien-hoa"] || 0) + pots;
        tray["com-hat-sen-la-sen"] = (tray["com-hat-sen-la-sen"] || 0) + pots;
      }
      saveTray();
      openCart();
      showToast(`Đã thêm dự toán cho ${guests} khách vào Mâm!`);
    });
    updateSim();
  }

  /* ------------------------------------------------------------------
     8. DRAWER, MODALS & LIGHTBOX
     ------------------------------------------------------------------ */
  const cartOverlay = $("#cartDrawerOverlay");
  const reserveOverlay = $("#reserveModalOverlay");
  const detailOverlay = $("#detailModalOverlay");
  const zaloOverlay = $("#zaloModalOverlay");
  const lbOverlay = $("#lightboxOverlay");
  let lbIdx = 0;
  let lbIsCustom = false;

  function openCart() {
    if (!cartOverlay) return;
    cartOverlay.classList.add("open");
    cartOverlay.setAttribute("aria-hidden", "false");
  }
  function closeCart() {
    if (!cartOverlay) return;
    cartOverlay.classList.remove("open");
    cartOverlay.setAttribute("aria-hidden", "true");
  }

  function openReserve() {
    renderTray();
    if (!reserveOverlay) return;
    reserveOverlay.classList.add("open");
    reserveOverlay.setAttribute("aria-hidden", "false");
  }
  function closeReserve() {
    if (!reserveOverlay) return;
    reserveOverlay.classList.remove("open");
    reserveOverlay.setAttribute("aria-hidden", "true");
  }

  function openDetail(html) {
    const body = $("#detailModalBody");
    if (!body || !detailOverlay) return;
    body.innerHTML = html;
    detailOverlay.classList.add("open");
    detailOverlay.setAttribute("aria-hidden", "false");
  }
  function closeDetail() {
    if (!detailOverlay) return;
    detailOverlay.classList.remove("open");
    detailOverlay.setAttribute("aria-hidden", "true");
  }

  function openZaloModal(compiledMsg = "") {
    if (!zaloOverlay) return;
    const wrap = $("#zaloCompiledMsgWrap");
    const pre = $("#zaloCompiledMsgText");
    if (compiledMsg && wrap && pre) {
      pre.textContent = compiledMsg;
      wrap.hidden = false;
    } else if (wrap) {
      wrap.hidden = true;
    }
    zaloOverlay.classList.add("open");
    zaloOverlay.setAttribute("aria-hidden", "false");
  }
  function closeZaloModal() {
    if (!zaloOverlay) return;
    zaloOverlay.classList.remove("open");
    zaloOverlay.setAttribute("aria-hidden", "true");
  }

  function openLightboxIdx(idx) {
    const list = getFilteredGallery();
    if (!lbOverlay || list.length === 0) return;
    lbIsCustom = false;
    lbIdx = (idx + list.length) % list.length;
    const g = list[lbIdx];
    $("#lbImg").src = g.src;
    $("#lbCaption").textContent = `${g.title} (${lbIdx + 1}/${list.length})`;
    lbOverlay.classList.add("open");
    lbOverlay.setAttribute("aria-hidden", "false");
  }

  function openLightboxCustom(src, cap) {
    if (!lbOverlay) return;
    lbIsCustom = true;
    $("#lbImg").src = src;
    $("#lbCaption").textContent = cap || "";
    lbOverlay.classList.add("open");
    lbOverlay.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lbOverlay) return;
    lbOverlay.classList.remove("open");
    lbOverlay.setAttribute("aria-hidden", "true");
  }

  /* ------------------------------------------------------------------
     9. ACB VIETQR PAYMENT & DYNAMIC QR DOWNLOAD
     ------------------------------------------------------------------ */
  const BASE_ACB_QR = "./assets/images/qr-acb-lienhoa.jpg";
  let currentQrUrl = BASE_ACB_QR;
  let currentQrAmount = 0;

  function setAcbQr(amount, note) {
    const acbQrImg = $("#acbQrImage");
    const acbQrStatus = $("#acbQrStatusText");
    const dlBtn = $("#btnDownloadAcbQr");
    if (!acbQrImg) return;

    const amt = parseInt(amount, 10) || 0;
    currentQrAmount = amt;

    if (amt <= 0) {
      currentQrUrl = BASE_ACB_QR;
      acbQrImg.src = BASE_ACB_QR;
      if (acbQrStatus) acbQrStatus.textContent = "Mã QR chính thức • Quét trực tiếp bằng app Ngân hàng";
      if (dlBtn) {
        dlBtn.setAttribute("href", BASE_ACB_QR);
        dlBtn.setAttribute("download", "VietQR-ACB-LienHoaChay-8611338668.jpg");
      }
      return;
    }

    const cleanNote = (note || "Dat coc Lien Hoa Chay").trim();
    const url = `https://img.vietqr.io/image/ACB-8611338668-compact2.png?amount=${amt}&addInfo=${encodeURIComponent(cleanNote)}&accountName=CONG%20TY%20TNHH%20LIEN%20HOA%20SINH%20THAI`;
    currentQrUrl = url;
    acbQrImg.src = url;
    if (acbQrStatus) acbQrStatus.textContent = `VietQR động: ${formatMoney(amt)} • Nội dung: ${cleanNote}`;
    if (dlBtn) {
      dlBtn.setAttribute("href", url);
      dlBtn.setAttribute("download", `VietQR-ACB-8611338668-${amt}.png`);
    }
  }

  async function handleDownloadAcbQr(e) {
    if (currentQrAmount <= 0 || currentQrUrl === BASE_ACB_QR) {
      showToast("Đang tải ảnh mã VietQR ACB chính thức...");
      return;
    }
    e.preventDefault();
    try {
      const resp = await fetch(currentQrUrl, { mode: "cors" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `VietQR-ACB-8611338668-${currentQrAmount}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
      showToast(`Đã tải mã VietQR động (${formatMoney(currentQrAmount)})!`);
    } catch {
      const a = document.createElement("a");
      a.href = BASE_ACB_QR;
      a.download = "VietQR-ACB-LienHoaChay-8611338668.jpg";
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast("Đã tải mã QR ACB chuẩn (nhập số tiền khi quét).");
    }
  }

  /* ------------------------------------------------------------------
     10. MULTI-LANGUAGE (VI / 简 / 繁)
     ------------------------------------------------------------------ */
  let viSnapshot = null;
  const SNAP_SELECTORS = [
    ".hero-desc",
    "#spotlightSection .section-subtitle",
    "#spotlightSection .section-title",
    "#spotlightSection .section-desc",
    "#menuSection .section-subtitle",
    "#menuSection .section-title",
    "#cateringSection .section-subtitle",
    "#cateringSection .section-title",
    "#cateringSection .section-desc",
    "#spaceSection .section-subtitle",
    "#spaceSection .section-title",
    ".space-text",
    "#reviewsSection .section-subtitle",
    "#reviewsSection .section-title",
    ".blog-block .section-subtitle",
    ".blog-block .section-title",
    "#locationSection .section-subtitle",
    "#locationSection .loc-title",
    "#locHoursText",
    "#cartDrawerTitle",
    "#resModalTag",
    "#modalReserveTitle"
  ];

  function saveViSnapshot() {
    if (viSnapshot) return;
    viSnapshot = {};
    SNAP_SELECTORS.forEach((sel) => {
      const el = $(sel);
      if (el) viSnapshot[sel] = el.innerHTML;
    });
    viSnapshot.nav = $$("#navLinks .nav-item").map((el) => el.textContent);
    viSnapshot.searchPh = $("#menuSearchInput")?.placeholder || "";
  }

  function applyLanguage(lang) {
    saveViSnapshot();
    currentLang = lang === "vi" || I18N[lang] ? lang : "vi";
    try {
      localStorage.setItem("lienhoa_lang", currentLang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = currentLang;
    $$(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === currentLang));

    const pack = tPack();
    if (pack?.ui) {
      const u = pack.ui;
      if (u.heroDesc && $(".hero-desc")) $(".hero-desc").innerHTML = u.heroDesc;
      if (u.spotSub && $("#spotlightSection .section-subtitle")) $("#spotlightSection .section-subtitle").textContent = u.spotSub;
      if (u.spotTitle && $("#spotlightSection .section-title")) $("#spotlightSection .section-title").textContent = u.spotTitle;
      if (u.spotDesc && $("#spotlightSection .section-desc")) $("#spotlightSection .section-desc").textContent = u.spotDesc;
      if (u.menuSub && $("#menuSection .section-subtitle")) $("#menuSection .section-subtitle").textContent = u.menuSub;
      if (u.menuTitle && $("#menuSection .section-title")) $("#menuSection .section-title").textContent = u.menuTitle;
      if (u.searchPh && $("#menuSearchInput")) $("#menuSearchInput").placeholder = u.searchPh;
      if (u.catSub && $("#cateringSection .section-subtitle")) $("#cateringSection .section-subtitle").textContent = u.catSub;
      if (u.catTitle && $("#cateringSection .section-title")) $("#cateringSection .section-title").textContent = u.catTitle;
      if (u.catDesc && $("#cateringSection .section-desc")) $("#cateringSection .section-desc").textContent = u.catDesc;
      if (u.spaceSub && $("#spaceSection .section-subtitle")) $("#spaceSection .section-subtitle").textContent = u.spaceSub;
      if (u.spaceTitle && $("#spaceSection .section-title")) $("#spaceSection .section-title").textContent = u.spaceTitle;
      if (u.spaceDesc && $(".space-text")) $(".space-text").innerHTML = u.spaceDesc;
      if (u.revSub && $("#reviewsSection .section-subtitle")) $("#reviewsSection .section-subtitle").textContent = u.revSub;
      if (u.revTitle && $("#reviewsSection .section-title")) $("#reviewsSection .section-title").textContent = u.revTitle;
      if (u.blogSub && $(".blog-block .section-subtitle")) $(".blog-block .section-subtitle").textContent = u.blogSub;
      if (u.blogTitle && $(".blog-block .section-title")) $(".blog-block .section-title").textContent = u.blogTitle;
      if (u.locSub && $("#locationSection .section-subtitle")) $("#locationSection .section-subtitle").textContent = u.locSub;
      if (u.locTitle && $("#locationSection .loc-title")) $("#locationSection .loc-title").textContent = u.locTitle;
      if (u.locHoursVal && $("#locHoursText")) $("#locHoursText").textContent = u.locHoursVal;
      if (u.cartTitle && $("#cartDrawerTitle")) $("#cartDrawerTitle").textContent = u.cartTitle;
      if (u.resTag && $("#resModalTag")) $("#resModalTag").textContent = u.resTag;
      if (u.resTitle && $("#modalReserveTitle")) $("#modalReserveTitle").textContent = u.resTitle;
    } else if (viSnapshot) {
      SNAP_SELECTORS.forEach((sel) => {
        const el = $(sel);
        if (el && viSnapshot[sel] !== undefined) el.innerHTML = viSnapshot[sel];
      });
      if ($("#menuSearchInput")) $("#menuSearchInput").placeholder = viSnapshot.searchPh;
    }

    updateLiveOpenStatus();
    renderSpotlight();
    renderCategoryPills();
    renderMenu();
    renderCatering();
    renderReviewsAndBlog();
    renderTray();
    if (!$("#mediaTabVideos")?.hidden) renderVideos();
  }

  /* ------------------------------------------------------------------
     11. GLOBAL EVENT BINDING
     ------------------------------------------------------------------ */
  function bindEvents() {
    // 1. Default Light Theme & Persistence
    let savedTheme = "light";
    try {
      savedTheme = localStorage.getItem("lienhoa_theme_v3") || "light";
    } catch {
      /* ignore */
    }
    document.documentElement.setAttribute("data-theme", savedTheme === "dark" ? "dark" : "light");

    $("#btnThemeToggle")?.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("lienhoa_theme_v3", next);
      } catch {
        /* ignore */
      }
      showToast(next === "light" ? "☀️ Giao diện Sáng Giấy Dó thanh tịnh" : "🌙 Giao diện Tối Ấm Áp dịu mắt");
    });

    // 2. Large Font A+ Mode
    try {
      if (localStorage.getItem("lienhoa_large_font") === "1") {
        document.documentElement.classList.add("large-font");
        $("#btnFontToggle")?.setAttribute("aria-pressed", "true");
      }
    } catch {
      /* ignore */
    }

    $("#btnFontToggle")?.addEventListener("click", (e) => {
      const on = document.documentElement.classList.toggle("large-font");
      e.currentTarget.setAttribute("aria-pressed", String(on));
      try {
        localStorage.setItem("lienhoa_large_font", on ? "1" : "0");
      } catch {
        /* ignore */
      }
      showToast(on ? "Đã bật cỡ chữ lớn dễ đọc" : "Đã về cỡ chữ tiêu chuẩn");
    });

    // 3. Zen Bell
    $("#btnZenBell")?.addEventListener("click", playZenBell);
    $("#btnZenBellMobile")?.addEventListener("click", () => {
      $("#navLinks")?.classList.remove("open");
      playZenBell();
    });

    // 4. Mobile Navigation
    const navLinks = $("#navLinks");
    const btnHamburger = $("#btnHamburger");
    btnHamburger?.addEventListener("click", () => {
      const isOpen = navLinks?.classList.toggle("open");
      btnHamburger.setAttribute("aria-expanded", String(Boolean(isOpen)));
    });
    $$(".nav-item").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks?.classList.remove("open");
        btnHamburger?.setAttribute("aria-expanded", "false");
      })
    );

    // 5. Language Switcher
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
        navLinks?.classList.remove("open");
      });
    });

    // 6. Menu Search & Category Filter
    $("#menuSearchInput")?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
    $("#btnResetMenu")?.addEventListener("click", () => {
      searchQuery = "";
      activeCat = "all";
      if ($("#menuSearchInput")) $("#menuSearchInput").value = "";
      renderCategoryPills();
      renderMenu();
    });
    $("#categoryPills")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCat = btn.dataset.cat;
      renderCategoryPills();
      renderMenu();
    });

    // 7. Print Menu
    $("#btnPrintMenu")?.addEventListener("click", () => window.print());

    // 8. Mindful Quote
    $("#btnDrawCard")?.addEventListener("click", drawMindfulQuote);

    // 9. On-Demand Media Hub Tabs
    $$("[data-media-tab]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const target = btn.dataset.mediaTab;
        const vidPanel = $("#mediaTabVideos");
        const photoPanel = $("#mediaTabPhotos");
        const wasActive = btn.classList.contains("active");

        $$("[data-media-tab]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });

        if (wasActive) {
          if (vidPanel) vidPanel.hidden = true;
          if (photoPanel) photoPanel.hidden = true;
          return;
        }

        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        try {
          await ensureMediaLoaded();
          if (target === "videos") {
            if (photoPanel) photoPanel.hidden = true;
            if (vidPanel) vidPanel.hidden = false;
            renderVideos();
          } else {
            if (vidPanel) vidPanel.hidden = true;
            if (photoPanel) photoPanel.hidden = false;
            renderGalleryTabs();
            renderGallery();
          }
        } catch {
          showToast("Không thể tải thư viện tư liệu, vui lòng thử lại.");
        }
      });
    });

    $("#btnLoadMoreVideos")?.addEventListener("click", () => {
      videoLimit += 6;
      renderVideos();
    });
    $("#btnLoadMoreGallery")?.addEventListener("click", () => {
      galleryLimit += 16;
      renderGallery();
    });
    $("#galleryFilterTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gcat]");
      if (!btn) return;
      galleryCat = btn.dataset.gcat;
      galleryLimit = 12;
      renderGalleryTabs();
      renderGallery();
    });

    // 10. Cart Drawer & VietQR Link from Cart
    $("#btnOpenCartDrawer")?.addEventListener("click", openCart);
    $("#mbCartBtn")?.addEventListener("click", openCart);
    $("#btnCloseCartDrawer")?.addEventListener("click", closeCart);
    cartOverlay?.addEventListener("click", (e) => {
      if (e.target === cartOverlay) closeCart();
    });
    $("#cartPeopleInput")?.addEventListener("input", renderTray);

    $("#btnDrawerToReserve")?.addEventListener("click", () => {
      closeCart();
      openReserve();
    });

    $("#btnDrawerToVietQr")?.addEventListener("click", () => {
      const total = getTrayEntries().reduce((s, e) => s + e.item.price * e.qty, 0);
      closeCart();
      if (total > 0) {
        $$(".qr-amt-chip").forEach((c) => c.classList.toggle("active", c.dataset.amount === "tray"));
        setAcbQr(total, "Thanh toan mam chay Lien Hoa");
        showToast(`Đã tạo mã VietQR theo Mâm: ${formatMoney(total)}`);
      }
    });

    $("#btnCheckoutZalo")?.addEventListener("click", async () => {
      const entries = getTrayEntries();
      if (entries.length === 0) {
        showToast("Mâm món đang trống, hãy chọn ít nhất 1 món nhé!");
        return;
      }
      const total = entries.reduce((s, e) => s + e.item.price * e.qty, 0);
      const msg =
        "🪷 ĐẶT MÓN — LIÊN HOA CHAY HẢI DƯƠNG\n" +
        entries.map((e) => `• ${e.item.name} × ${e.qty}`).join("\n") +
        `\n💰 Tổng tạm tính: ${formatMoney(total)}`;
      await copyTextSafe(msg);
      showToast("Đã sao chép thực đơn! Quét QR hoặc mở Zalo để gửi.");
      closeCart();
      openZaloModal(msg);
    });

    // 11. Reservation Modal & Form
    ["#btnOpenReserveModal", "#btnHeroReserve", "#btnSpaceReserve", "#mbReserveBtn"].forEach((s) => {
      $(s)?.addEventListener("click", openReserve);
    });
    $("#btnCloseReserveModal")?.addEventListener("click", closeReserve);
    reserveOverlay?.addEventListener("click", (e) => {
      if (e.target === reserveOverlay) closeReserve();
    });

    const resTime = $("#resTime");
    if (resTime && !resTime.value) {
      const d = new Date(Date.now() + 3600000);
      d.setMinutes(0, 0, 0);
      resTime.value = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    }

    $("#reserveForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const entries = getTrayEntries();
      const total = entries.reduce((s, x) => s + x.item.price * x.qty, 0);
      const trayTxt =
        entries.length > 0
          ? "\n📋 Món đã chọn:\n" +
            entries.map((x) => `- ${x.item.name} × ${x.qty}`).join("\n") +
            `\n💰 Tạm tính: ${formatMoney(total)}`
          : "";

      const msg = [
        "🪷 ĐẶT BÀN — LIÊN HOA CHAY HẢI DƯƠNG",
        `• Khách hàng: ${$("#resName")?.value.trim() || ""} (${$("#resPhone")?.value.trim() || ""})`,
        `• Số khách: ${$("#resGuests")?.value || "4"} người`,
        `• Loại hình: ${$("#resType")?.value || ""}`,
        `• Thời gian: ${($("#resTime")?.value || "").replace("T", " ")}`,
        $("#resNote")?.value.trim() ? `• Ghi chú: ${$("#resNote").value.trim()}` : "",
        trayTxt
      ]
        .filter(Boolean)
        .join("\n");

      await copyTextSafe(msg);
      showToast("Đã tổng hợp & sao chép phiếu đặt bàn!");
      closeReserve();
      openZaloModal(msg);
    });

    // 12. Zalo Business Card Modal
    ["#btnFabZalo", "#mbZaloBtn", "#btnHeroZalo", "#btnOpenZaloQrFromLoc"].forEach((s) => {
      $(s)?.addEventListener("click", () => openZaloModal(""));
    });
    $("#btnCloseZaloModal")?.addEventListener("click", closeZaloModal);
    zaloOverlay?.addEventListener("click", (e) => {
      if (e.target === zaloOverlay) closeZaloModal();
    });
    $("#btnCopyCompiledReserve")?.addEventListener("click", async () => {
      const txt = $("#zaloCompiledMsgText")?.textContent || "";
      if (!txt) return;
      await copyTextSafe(txt);
      showToast("Đã sao chép nội dung đặt bàn!");
    });
    $("#btnJumpToPaymentFromModal")?.addEventListener("click", closeZaloModal);

    // 13. ACB VietQR Controls (Zoom + Copy STK + Dynamic QR + Safe Download)
    $("#btnCopyAcbStk")?.addEventListener("click", async () => {
      await copyTextSafe("8611338668");
      showToast("Đã sao chép số tài khoản");
    });

    $("#btnZoomAcbQr")?.addEventListener("click", () => {
      const img = $("#acbQrImage");
      if (!img) return;
      openLightboxCustom(img.src, "VietQR ACB — 8611338668 — CONG TY TNHH LIEN HOA SINH THAI");
    });

    $("#btnDownloadAcbQr")?.addEventListener("click", handleDownloadAcbQr);

    $$(".qr-amt-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = chip.dataset.amount;
        if (val === "tray") {
          const total = getTrayEntries().reduce((s, e) => s + e.item.price * e.qty, 0);
          if (total <= 0) {
            showToast("Mâm món đang trống, hãy chọn món hoặc nhập số tiền!");
            return;
          }
          $$(".qr-amt-chip").forEach((c) => c.classList.remove("active"));
          chip.classList.add("active");
          setAcbQr(total, "Thanh toan mam chay Lien Hoa");
          showToast(`Đã tạo VietQR theo mâm: ${formatMoney(total)}`);
        } else {
          $$(".qr-amt-chip").forEach((c) => c.classList.remove("active"));
          chip.classList.add("active");
          const num = parseInt(val, 10) || 0;
          setAcbQr(num, num > 0 ? `Dat coc ${num} Lien Hoa Chay` : "");
        }
      });
    });

    $("#btnGenerateDynamicQr")?.addEventListener("click", () => {
      const amt = parseInt($("#qrCustomAmount")?.value || "0", 10);
      const note = $("#qrCustomNote")?.value || "Dat coc Lien Hoa Chay";
      if (!amt || amt < 1000) {
        showToast("Vui lòng nhập số tiền hợp lệ (tối thiểu 1.000đ)");
        return;
      }
      $$(".qr-amt-chip").forEach((c) => c.classList.remove("active"));
      setAcbQr(amt, note);
      showToast(`Đã tạo mã VietQR ${formatMoney(amt)}`);
    });

    // 14. Location Copy & Driver Card
    $("#btnCopyAddress")?.addEventListener("click", async () => {
      await copyTextSafe(DATA.brand.contact.address);
      showToast("Đã sao chép địa chỉ Liên Hoa Chay!");
    });

    $("#btnDriverCard")?.addEventListener("click", () => {
      openDetail(`
        <span class="zen-flower-tag">🚕 ĐƯA TÀI XẾ TAXI / GRAB XEM</span>
        <div class="driver-card-box">
          <div class="driver-card-eyebrow">NHÀ HÀNG CHAY LIÊN HOA</div>
          <div class="driver-card-addr">${esc(DATA.brand.contact.address)}</div>
          <div class="driver-card-phone">📞 0933.286.133 (Ms. Thạo) – 090.418.4986</div>
        </div>
        <p class="reserve-note">Giờ đón khách: 11:00 – 13:30 &amp; 18:00 – 20:30</p>
      `);
    });

    // 15. Detail Modal & Lightbox Controls
    $("#btnCloseDetailModal")?.addEventListener("click", closeDetail);
    detailOverlay?.addEventListener("click", (e) => {
      if (e.target === detailOverlay) closeDetail();
    });

    $("#lbClose")?.addEventListener("click", closeLightbox);
    lbOverlay?.addEventListener("click", (e) => {
      if (e.target === lbOverlay) closeLightbox();
    });
    $("#lbPrev")?.addEventListener("click", () => {
      if (!lbIsCustom) openLightboxIdx(lbIdx - 1);
    });
    $("#lbNext")?.addEventListener("click", () => {
      if (!lbIsCustom) openLightboxIdx(lbIdx + 1);
    });

    // 16. Delegated Clicks (Add Dish, Add Combo, Quick View, Blog Reader, Video Play, Gallery Lightbox)
    document.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-dish]");
      if (addBtn) {
        addToTray(addBtn.dataset.addDish);
        return;
      }

      const comboBtn = e.target.closest("[data-combo-id]");
      if (comboBtn) {
        addComboToTray(comboBtn.dataset.comboId);
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-id]");
      if (qtyBtn) {
        updateQty(qtyBtn.dataset.qtyId, parseInt(qtyBtn.dataset.delta, 10) || 0);
        return;
      }

      const qv = e.target.closest("[data-quick-view]");
      if (qv) {
        const raw = DATA.menu.find((m) => m.id === qv.dataset.quickView);
        if (!raw) return;
        const m = getDishView(raw);
        openDetail(`
          <img src="${esc(m.image)}" alt="${esc(m.name)}" class="detail-dish-img" ${imgFallback}>
          <span class="zen-flower-tag">${esc(m.badge || "Ẩm Thực Thuần Chay")}</span>
          <div class="detail-dish-head">
            <h3 class="detail-dish-title">${esc(m.name)}</h3>
            <span class="dish-price">${formatMoney(m.price)}</span>
          </div>
          <p class="detail-dish-desc">${esc(m.desc)}</p>
          <p class="reserve-note">🌿 ${esc(m.healthNote)}</p>
          <button type="button" class="btn-submit-reserve" data-add-dish="${esc(m.id)}">+ Thêm Món Này Vào Mâm</button>
        `);
        return;
      }

      const zoomEl = e.target.closest("[data-zoom-src]");
      if (zoomEl) {
        openLightboxCustom(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomCap || "");
        return;
      }

      const artBtn = e.target.closest("[data-article-id]");
      if (artBtn) {
        const raw = (DATA.articles || []).find((x) => x.id === artBtn.dataset.articleId);
        if (!raw) return;
        const tr = currentLang !== "vi" ? I18N[currentLang]?.articles?.[raw.id] : null;
        const a = tr ? { ...raw, ...tr } : raw;
        openDetail(`
          <img src="${esc(a.image)}" alt="${esc(a.title)}" class="detail-dish-img" ${imgFallback}>
          <span class="zen-flower-tag">${esc(a.tag)} • ${esc(a.readTime)}</span>
          <h3 class="detail-dish-title">${esc(a.title)}</h3>
          <div style="margin-top:12px;">
            ${(a.content || []).map((p) => `<p class="detail-article-p">${esc(p)}</p>`).join("")}
          </div>
        `);
        return;
      }

      const lbThumb = e.target.closest("[data-lb-index]");
      if (lbThumb) {
        openLightboxIdx(parseInt(lbThumb.dataset.lbIndex, 10) || 0);
        return;
      }

      const playBtn = e.target.closest("[data-play-vid]");
      if (playBtn) {
        const vid = document.getElementById(playBtn.dataset.playVid);
        if (vid) vid.play().catch(() => {});
        return;
      }

      const fsBtn = e.target.closest("[data-fullscreen-vid]");
      if (fsBtn) {
        const vid = document.getElementById(fsBtn.dataset.fullscreenVid);
        if (vid?.requestFullscreen) vid.requestFullscreen().catch(() => {});
      }
    });

    // 17. Escape Key Closes Topmost Overlay
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (lbOverlay?.classList.contains("open")) return closeLightbox();
      if (zaloOverlay?.classList.contains("open")) return closeZaloModal();
      if (detailOverlay?.classList.contains("open")) return closeDetail();
      if (reserveOverlay?.classList.contains("open")) return closeReserve();
      if (cartOverlay?.classList.contains("open")) return closeCart();
      navLinks?.classList.remove("open");
    });
  }

  /* ------------------------------------------------------------------
     12. INITIALIZE
     ------------------------------------------------------------------ */
  const yearEl = $("#yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderSpotlight();
  renderCategoryPills();
  renderMenu();
  renderCatering();
  renderReviewsAndBlog();
  renderTray();
  updateLiveOpenStatus();
  drawMindfulQuote();
  initBanquetSimulator();
  bindEvents();

  if (currentLang !== "vi") {
    applyLanguage(currentLang);
  }
})();
