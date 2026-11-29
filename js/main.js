/**
 * NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG — BỘ ĐIỀU KHIỂN ES6 THUẦN (CHẠY MƯỢT CPU)
 * ============================================================================
 * - Nạp trực tiếp từ window.LIENHOA_SITE_DATA (./data/site-data.js)
 * - Quick View, Tìm kiếm có dấu & không dấu, Đếm món từng nhóm, Giỏ đặt tạm
 * - 4 vị trí Video (preload="none", tự ngắt video khác khi phát), Lightbox ảnh
 * - Đặt bàn 1 chạm tự động sao chép phiếu vào bộ nhớ tạm & mở Zalo
 * ============================================================================
 */

(() => {
  "use strict";

  const DATA = window.LIENHOA_SITE_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s = "") =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const cleanNote = (s = "") =>
    String(s)
      .replace(/\s*•?\s*\[CHỜ[^\]]*\]/gi, "")
      .trim();

  const balanceVi = (s = "") => {
    const cleaned = esc(cleanNote(s));
    return cleaned.replace(/\s+(\S+)$/, "&nbsp;$1");
  };

  const formatMoney = (n) =>
    typeof n === "number" && n > 0 ? n.toLocaleString("vi-VN") + "đ" : "Liên hệ";

  const stripDiacritics = (s = "") =>
    String(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();

  const fallbackAttr = (fb) =>
    fb ? `onerror="this.onerror=null;this.src='${esc(fb)}';"` : "";

  function toast(msg) {
    const zone = $("#toastZone");
    if (!zone) return;
    const el = document.createElement("div");
    el.className = "toast-pill";
    el.textContent = msg;
    zone.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  function copySafe(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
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

  /* ── Trạng thái cỡ chữ A-/A+ & Giỏ chọn món ── */
  const FONT_KEY = "lh_pro_font_idx";
  const CART_KEY = "lh_pro_cart_v1";
  const SCALES = [0.94, 1, 1.12, 1.22];

  let fontIdx = 1;
  try {
    const saved = parseInt(localStorage.getItem(FONT_KEY) || "1", 10);
    if (!Number.isNaN(saved) && saved >= 0 && saved < SCALES.length) fontIdx = saved;
  } catch {
    fontIdx = 1;
  }

  let cart = {};
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY) || "{}") || {};
  } catch {
    cart = {};
  }

  let activeCat = "all";
  let searchQuery = "";

  function applyFontScale(idx, notifyUser = false) {
    fontIdx = Math.max(0, Math.min(SCALES.length - 1, idx));
    const scale = SCALES[fontIdx];
    document.documentElement.style.setProperty("--font-scale", String(scale));
    try {
      localStorage.setItem(FONT_KEY, String(fontIdx));
    } catch {
      /* ignore */
    }
    if (notifyUser) {
      toast(`Cỡ chữ hiển thị: ${Math.round(scale * 100)}%`);
    }
  }

  /* ── Quản lý Giỏ món đồng bộ sang Form Đặt bàn ── */
  function getAllOrderable() {
    const dishes = DATA.menu || [];
    const feasts = (DATA.feastAndWedding?.packages || []).map((p) => ({
      ...p,
      isFeast: true
    }));
    return [...dishes, ...feasts];
  }

  function getCartEntries() {
    const map = new Map(getAllOrderable().map((x) => [x.id, x]));
    return Object.entries(cart)
      .filter(([id, qty]) => qty > 0 && map.has(id))
      .map(([id, qty]) => ({ item: map.get(id), qty }));
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
    renderCartSync();
  }

  function addToCart(id, scrollBooking = false) {
    const found = getAllOrderable().find((x) => x.id === id);
    if (!found) return;
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    toast(`Đã thêm "${found.name}" vào giỏ đặt bàn!`);
    if (scrollBooking) {
      $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function stepCartQty(id, delta) {
    const next = (cart[id] || 0) + delta;
    if (next <= 0) delete cart[id];
    else cart[id] = next;
    saveCart();
  }

  function renderCartSync() {
    const entries = getCartEntries();
    const count = entries.reduce((s, e) => s + e.qty, 0);
    const total = entries.reduce((s, e) => s + e.item.price * e.qty, 0);

    if ($("#headerCartCount")) $("#headerCartCount").textContent = String(count);
    if ($("#bookingCartCount")) $("#bookingCartCount").textContent = String(count);

    const listEl = $("#bookingCartItems");
    const totalRow = $("#bookingCartTotalRow");
    const clearBtn = $("#btnClearAllCart");
    if (!listEl) return;

    if (entries.length === 0) {
      listEl.innerHTML = `<p style="font-size:0.9rem;color:var(--text-sub);margin-top:0.4rem;">Chưa có món chọn trước (Quý khách có thể đặt bàn ngay hoặc chọn trước món ở mục Thực đơn).</p>`;
      if (totalRow) totalRow.hidden = true;
      if (clearBtn) clearBtn.hidden = true;
      return;
    }

    if (clearBtn) clearBtn.hidden = false;
    if (totalRow) {
      totalRow.hidden = false;
      if ($("#bookingCartTotalValue")) $("#bookingCartTotalValue").textContent = formatMoney(total);
    }

    listEl.innerHTML = entries
      .map(
        ({ item, qty }) => `
        <div class="cart-item-line">
          <div>
            <strong>${esc(item.name)}</strong>
            <div style="font-size:0.8rem;color:var(--text-sub);">${formatMoney(item.price)} × ${qty} = ${formatMoney(item.price * qty)}</div>
          </div>
          <div class="qty-stepper">
            <button type="button" class="btn-step-qty" data-step-id="${esc(item.id)}" data-delta="-1" aria-label="Giảm ${esc(item.name)}">−</button>
            <strong style="min-width:20px;text-align:center;">${qty}</strong>
            <button type="button" class="btn-step-qty" data-step-id="${esc(item.id)}" data-delta="1" aria-label="Tăng ${esc(item.name)}">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  /* ── Render Phân khu 3 & 4: Giá trị cốt lõi, Trải nghiệm & Không gian ── */
  function renderValuesAndSpaces() {
    const valGrid = $("#coreValuesGrid");
    if (valGrid && DATA.coreValues) {
      valGrid.innerHTML = DATA.coreValues
        .map(
          (v) => `
          <article class="value-card">
            <div class="value-icon" aria-hidden="true">${esc(v.icon)}</div>
            <h3 class="balance-text">${balanceVi(v.title)}</h3>
            <p>${esc(cleanNote(v.desc))}</p>
          </article>
        `
        )
        .join("");
    }

    const expBox = $("#experienceRowsContainer");
    if (expBox && DATA.experienceRows) {
      expBox.innerHTML = DATA.experienceRows
        .map(
          (r, idx) => `
          <div class="exp-row ${idx % 2 === 1 ? "reverse" : ""}">
            <div class="exp-media">
              <img src="${esc(r.imageMain)}" alt="${esc(r.title)}" width="640" height="440" loading="lazy" ${fallbackAttr(r.imageMainFallback)} data-lightbox-src="${esc(r.imageMainFallback || r.imageMain)}" data-lightbox-cap="${esc(r.title)}">
              <img src="${esc(r.imageSub)}" alt="${esc(r.badge)}" width="400" height="440" loading="lazy" ${fallbackAttr(r.imageSubFallback)} data-lightbox-src="${esc(r.imageSubFallback || r.imageSub)}" data-lightbox-cap="${esc(r.badge)}">
            </div>
            <div>
              <span class="eyebrow-tag">${esc(r.badge)}</span>
              <h3 class="balance-text" style="font-size:clamp(1.4rem,2.4vw,1.9rem);margin-bottom:0.75rem;">${balanceVi(r.title)}</h3>
              <p style="color:var(--text-sub);margin-bottom:1.15rem;">${esc(cleanNote(r.text))}</p>
              <a href="#bookingSection" class="lh-btn lh-btn-outline">Đặt bàn trải nghiệm</a>
            </div>
          </div>
        `
        )
        .join("");
    }

    const zonesGrid = $("#zonesGrid");
    if (zonesGrid && DATA.spaces?.zones) {
      zonesGrid.innerHTML = DATA.spaces.zones
        .map((z) => {
          const mainImg = z.images[0];
          return `
            <article class="zone-card">
              <div class="zone-main-photo" data-lightbox-src="${esc(mainImg.fallback || mainImg.src)}" data-lightbox-cap="${esc(mainImg.caption)}">
                <img src="${esc(mainImg.src)}" alt="${esc(z.name)}" width="600" height="380" loading="lazy" ${fallbackAttr(mainImg.fallback)}>
                <span class="zoom-hint">🔍 Phóng to</span>
              </div>
              <div class="zone-thumbs">
                ${z.images
                  .map(
                    (im) => `
                    <button type="button" data-lightbox-src="${esc(im.fallback || im.src)}" data-lightbox-cap="${esc(im.caption)}" aria-label="Xem ảnh ${esc(im.caption)}">
                      <img src="${esc(im.src)}" alt="${esc(im.caption)}" width="180" height="135" loading="lazy" ${fallbackAttr(im.fallback)}>
                    </button>
                  `
                  )
                  .join("")}
              </div>
              <div class="zone-content">
                <div class="zone-cap">${esc(cleanNote(z.capacity))}</div>
                <h3 class="balance-text">${balanceVi(z.name)}</h3>
                <p>${esc(cleanNote(z.desc))}</p>
                <button type="button" class="lh-btn lh-btn-outline" style="width:100%;" data-choose-zone="${esc(cleanNote(z.name))}">
                  Đặt khu vực này
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  /* ── Render Phân khu 5: Món yêu thích nhất & Thực đơn thông minh ── */
  function renderFavoritesAndTabs() {
    const favGrid = $("#favoritesGrid");
    if (favGrid && DATA.favoriteDishIds) {
      const favItems = DATA.favoriteDishIds
        .map((id) => DATA.menu.find((m) => m.id === id))
        .filter(Boolean);

      favGrid.innerHTML = favItems
        .map(
          (m) => `
          <article class="fav-mini-card">
            <img src="${esc(m.image)}" alt="${esc(m.name)}" width="400" height="300" loading="lazy" ${fallbackAttr(m.imageFallback)} data-quick-view="${esc(m.id)}">
            <div class="fav-mini-body">
              <h4 class="balance-text">${balanceVi(m.name)}</h4>
              <div class="fav-mini-price">${formatMoney(m.price)}</div>
              <button type="button" class="lh-btn lh-btn-primary" style="margin-top:auto;width:100%;padding:0.5rem 0.75rem;" data-add-cart="${esc(m.id)}">
                + Chọn món
              </button>
            </div>
          </article>
        `
        )
        .join("");
    }

    renderCategoryTabs();
    renderMenuGrid();
  }

  function renderCategoryTabs() {
    const tabs = $("#menuCatTabs");
    if (!tabs || !DATA.categories) return;
    tabs.innerHTML = DATA.categories
      .map((c) => {
        const count =
          c.id === "all"
            ? DATA.menu.length
            : DATA.menu.filter((m) => m.category === c.id).length;
        const on = activeCat === c.id;
        return `
          <button type="button" role="tab" aria-selected="${on}" class="cat-tab ${on ? "active" : ""}" data-cat-id="${esc(c.id)}">
            <span>${esc(c.name)}</span>
            <span class="cat-count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderMenuGrid() {
    const grid = $("#menuGrid");
    const empty = $("#menuEmptyNotice");
    if (!grid) return;

    const qRaw = searchQuery.trim().toLowerCase();
    const qNorm = stripDiacritics(qRaw);

    const list = (DATA.menu || []).filter((m) => {
      if (activeCat !== "all" && m.category !== activeCat) return false;
      if (!qRaw) return true;
      const fullText = `${m.name} ${m.desc} ${m.healthNote} ${m.badge || ""}`;
      return (
        fullText.toLowerCase().includes(qRaw) ||
        stripDiacritics(fullText).includes(qNorm)
      );
    });

    if (list.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    grid.innerHTML = list
      .map(
        (m) => `
        <article class="lh-dish-card">
          <div class="dish-img-box" data-quick-view="${esc(m.id)}">
            <img src="${esc(m.image)}" alt="${esc(m.name)}" width="600" height="450" loading="lazy" ${fallbackAttr(m.imageFallback)}>
            ${m.badge ? `<span class="dish-pill">${esc(m.badge)}</span>` : ""}
          </div>
          <div class="dish-info">
            <div class="dish-top-row">
              <h3 class="balance-text">${balanceVi(m.name)}</h3>
              <span class="dish-price-tag">${formatMoney(m.price)}</span>
            </div>
            <p class="dish-desc-txt">${esc(cleanNote(m.desc))}</p>
            <p class="dish-health-txt">🌿 ${esc(cleanNote(m.healthNote))}</p>
            <div class="dish-btn-pair">
              <button type="button" class="lh-btn lh-btn-outline" style="padding-inline:0.75rem;" data-quick-view="${esc(m.id)}">
                Xem nhanh
              </button>
              <button type="button" class="lh-btn lh-btn-primary" style="padding-inline:0.75rem;" data-add-cart="${esc(m.id)}">
                + Chọn món
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ── Render Phân khu 6, 7, 8: Tiệc cưới & 7 Mâm cỗ, Căn bếp, Reels & SEO ── */
  function renderFeastsFounderAndWellness() {
    const fw = DATA.feastAndWedding;
    if (fw) {
      if ($("#feastPolicyList") && Array.isArray(fw.policies)) {
        $("#feastPolicyList").innerHTML = fw.policies
          .map((p) => `<li>✓ ${esc(cleanNote(p))}</li>`)
          .join("");
      }

      if ($("#extraEventVideoButtons") && Array.isArray(fw.extraEventVideos)) {
        $("#extraEventVideoButtons").innerHTML = fw.extraEventVideos
          .map(
            (ev) => `
            <button type="button" class="lh-btn lh-btn-ghost-light" data-open-video="${esc(ev.src)}" data-video-poster="${esc(ev.poster)}" data-video-title="${esc(ev.title)}">
              ▶ ${esc(ev.title)}
            </button>
          `
          )
          .join("");
      }

      const fGrid = $("#feastPackagesGrid");
      if (fGrid && Array.isArray(fw.packages)) {
        fGrid.innerHTML = fw.packages
          .map(
            (pkg) => `
            <article class="lh-dish-card">
              <div class="dish-img-box" data-lightbox-src="${esc(pkg.imageFallback || pkg.image)}" data-lightbox-cap="${esc(pkg.name)} — ${formatMoney(pkg.price)}">
                <img src="${esc(pkg.image)}" alt="${esc(pkg.name)}" width="600" height="450" loading="lazy" ${fallbackAttr(pkg.imageFallback)}>
                ${pkg.badge ? `<span class="dish-pill">${esc(pkg.badge)}</span>` : ""}
              </div>
              <div class="dish-info">
                <div class="feast-meta-row">
                  <span class="feast-chip">🍲 ${esc(pkg.dishCount)}</span>
                  <span class="feast-chip">👨‍👩‍👧‍👦 ${esc(pkg.guests)}</span>
                </div>
                <div class="dish-top-row">
                  <h3 class="balance-text">${balanceVi(pkg.name)}</h3>
                  <span class="dish-price-tag">${formatMoney(pkg.price)}</span>
                </div>
                <p class="dish-desc-txt" style="margin-bottom:1rem;">${esc(cleanNote(pkg.desc))}</p>
                <button type="button" class="lh-btn lh-btn-primary" style="margin-top:auto;width:100%;" data-select-feast="${esc(pkg.id)}">
                  Chọn gói này (${formatMoney(pkg.price)})
                </button>
              </div>
            </article>
          `
          )
          .join("");
      }
    }

    // Người sáng lập & Trong căn bếp (hiển thị duy nhất 1 lần)
    const fk = DATA.founderAndKitchen;
    if (fk) {
      if ($("#founderQuote")) $("#founderQuote").innerHTML = balanceVi(fk.quote);
      if ($("#founderParagraphs") && Array.isArray(fk.paragraphs)) {
        $("#founderParagraphs").innerHTML = fk.paragraphs
          .map((p) => `<p>${esc(cleanNote(p))}</p>`)
          .join("");
      }
      if ($("#kitchenPhotosStrip") && Array.isArray(fk.kitchenPhotos)) {
        $("#kitchenPhotosStrip").innerHTML = fk.kitchenPhotos
          .map(
            (kp) => `
            <figure class="kitchen-card">
              <img src="${esc(kp.src)}" alt="${esc(kp.caption)}" width="480" height="360" loading="lazy" ${fallbackAttr(kp.fallback)} data-lightbox-src="${esc(kp.fallback || kp.src)}" data-lightbox-cap="${esc(kp.caption)}">
              <figcaption>${esc(kp.caption)}</figcaption>
            </figure>
          `
          )
          .join("");
      }
    }

    // Dải Video ngắn 9:16 (Vị trí Video 4 — preload="none")
    const reelsEl = $("#reelsTrack");
    if (reelsEl && Array.isArray(DATA.shortReels)) {
      reelsEl.innerHTML = DATA.shortReels
        .map(
          (v) => `
          <article class="reel-card">
            <div class="reel-video-wrap">
              <video controls preload="none" playsinline poster="${esc(v.poster)}">
                <source src="${esc(v.src)}" type="video/mp4">
              </video>
            </div>
            <div class="reel-caption">
              <small>${esc(v.tag)}</small>
              <strong>${esc(v.title)}</strong>
            </div>
          </article>
        `
        )
        .join("");
    }

    // Đánh giá 5 sao thực khách
    const revGrid = $("#reviewsGrid");
    if (revGrid && Array.isArray(DATA.testimonials)) {
      revGrid.innerHTML = DATA.testimonials
        .map(
          (t) => `
          <article class="review-card">
            <div class="stars-5" aria-label="${t.rating} sao">${"★".repeat(t.rating || 5)}</div>
            <p style="font-style:italic;margin-bottom:0.9rem;">“${esc(cleanNote(t.quote))}”</p>
            <strong style="display:block;color:var(--brand-green);">${esc(t.name)}</strong>
            <span style="font-size:0.84rem;color:var(--text-sub);">${esc(cleanNote(t.role))}</span>
          </article>
        `
        )
        .join("");
    }

    // Góc Sống Lành SEO Hải Dương
    const seoGrid = $("#seoArticlesGrid");
    if (seoGrid && Array.isArray(DATA.seoArticles)) {
      seoGrid.innerHTML = DATA.seoArticles
        .map(
          (a) => `
          <article class="seo-card">
            <img src="${esc(a.image)}" alt="${esc(a.title)}" width="400" height="300" loading="lazy" ${fallbackAttr(a.imageFallback)}>
            <div class="seo-card-body">
              <small style="font-weight:700;color:var(--accent-bronze-text);">${esc(a.tag)} • ${esc(a.readTime)}</small>
              <h3 class="balance-text">${balanceVi(a.title)}</h3>
              <p>${esc(a.excerpt)}</p>
              <button type="button" class="lh-btn lh-btn-outline" style="margin-top:auto;align-self:flex-start;min-height:40px;padding:0.4rem 0.9rem;" data-read-article="${esc(a.id)}">
                Đọc bài viết →
              </button>
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  /* ── Hộp thoại Modal đa năng (Quick View / Video / Lightbox / Bài viết) ── */
  function openModal(html) {
    const bd = $("#lhModalBackdrop");
    const body = $("#lhModalBody");
    if (!bd || !body) return;
    body.innerHTML = html;
    bd.hidden = false;
    bd.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const bd = $("#lhModalBackdrop");
    const body = $("#lhModalBody");
    if (!bd) return;
    if (body) {
      $$("video", body).forEach((v) => v.pause());
      body.innerHTML = "";
    }
    bd.hidden = true;
    bd.setAttribute("aria-hidden", "true");
  }

  /* ── Kết nối sự kiện toàn trang ── */
  function bindAllEvents() {
    // Ngày mặc định là hôm nay
    const dateInput = $("#bookDate");
    if (dateInput && !dateInput.value) {
      const now = new Date();
      const iso = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
      dateInput.value = iso;
      dateInput.min = iso;
    }

    // Nút chỉnh cỡ chữ A- / A+
    $("#btnFontMinus")?.addEventListener("click", () => applyFontScale(fontIdx - 1, true));
    $("#btnFontPlus")?.addEventListener("click", () => applyFontScale(fontIdx + 1, true));

    // Menu di động
    const nav = $("#mainNavMenu");
    const burger = $("#btnBurgerToggle");
    burger?.addEventListener("click", () => {
      const open = nav?.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(Boolean(open)));
    });
    $$(".nav-item").forEach((a) =>
      a.addEventListener("click", () => {
        nav?.classList.remove("open");
        burger?.setAttribute("aria-expanded", "false");
      })
    );

    // Giỏ món trên Header -> cuộn xuống khu vực đặt bàn
    $("#btnOpenCartJump")?.addEventListener("click", () => {
      $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Hộp chiếu phim Hero (Vị trí Video 1)
    $("#btnPlayHeroFilm")?.addEventListener("click", () => {
      const h = DATA.hero;
      openModal(`
        <div>
          <span class="eyebrow-tag">Phim Giới Thiệu Chính Thức</span>
          <h3 class="balance-text" style="font-size:1.38rem;margin-bottom:0.85rem;">${balanceVi(h.filmTitle)}</h3>
          <div class="video-frame">
            <video controls autoplay preload="none" playsinline poster="${esc(h.filmPoster)}">
              <source src="${esc(h.filmSrc)}" type="video/mp4">
            </video>
          </div>
        </div>
      `);
    });

    // Lọc danh mục & Tìm kiếm có dấu / không dấu
    $("#menuCatTabs")?.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-cat-id]");
      if (!tab) return;
      activeCat = tab.dataset.catId;
      renderCategoryTabs();
      renderMenuGrid();
    });

    $("#menuSearchInput")?.addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      renderMenuGrid();
    });

    $("#btnResetSearch")?.addEventListener("click", () => {
      activeCat = "all";
      searchQuery = "";
      if ($("#menuSearchInput")) $("#menuSearchInput").value = "";
      renderCategoryTabs();
      renderMenuGrid();
    });

    // Làm trống giỏ món
    $("#btnClearAllCart")?.addEventListener("click", () => {
      cart = {};
      saveCart();
      toast("Đã làm trống giỏ chọn món.");
    });

    // Sao chép địa chỉ & STK ngân hàng
    $("#btnCopyAddr")?.addEventListener("click", async () => {
      await copySafe(DATA.brand.contact.address);
      toast("Đã sao chép địa chỉ Nhà hàng Liên Hoa Chay!");
    });

    $("#btnCopyStk")?.addEventListener("click", async () => {
      await copySafe(DATA.brand.payment.accountNumber);
      toast("Đã sao chép số tài khoản ACB: 8611338668!");
    });

    $("#btnShowZaloQr")?.addEventListener("click", () => {
      openModal(`
        <div style="text-align:center;">
          <span class="eyebrow-tag">Danh Thiếp Zalo Chính Thức</span>
          <h3 class="balance-text" style="margin-bottom:0.85rem;">Quét Mã QR Zalo Đặt Bàn Liên Hoa&nbsp;Chay</h3>
          <img src="${esc(DATA.brand.contact.qrZalo)}" alt="Mã QR Zalo Liên Hoa Chay Hải Dương" style="max-width:260px;margin:0 auto 1rem;border-radius:12px;border:1px solid var(--border-warm);">
          <p style="color:var(--text-sub);">Mở khung chat Zalo với <strong>Ms. Thạo (0933.286.133)</strong> rồi bấm <strong>Dán (Paste)</strong> để gửi phiếu đặt bàn.</p>
        </div>
      `);
    });

    // Gửi biểu mẫu Đặt bàn 1 chạm -> Tự chép bộ nhớ tạm + Hiện nút Mở Zalo dán gửi ngay
    $("#smartBookingForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#bookName")?.value.trim() || "Quý khách";
      const phone = $("#bookPhone")?.value.trim() || "";
      const d = $("#bookDate")?.value || "";
      const t = $("#bookTime")?.value || "";
      const guests = $("#bookGuests")?.value || "4 người";
      const zone = $("#bookZone")?.value || "";
      const note = $("#bookNote")?.value.trim() || "";

      const entries = getCartEntries();
      const total = entries.reduce((s, x) => s + x.item.price * x.qty, 0);
      const cartBlock =
        entries.length > 0
          ? [
              "📋 Món ăn / Mâm cỗ đã chọn:",
              ...entries.map((x) => `  - ${x.item.name} × ${x.qty} (${formatMoney(x.item.price * x.qty)})`),
              `💰 Tổng tạm tính: ${formatMoney(total)}`
            ].join("\n")
          : "📋 Thực đơn: Chọn món trực tiếp tại nhà hàng hoặc nhờ quán tư vấn thêm.";

      const msg = [
        "🪷 ĐẶT BÀN / ĐẶT MÂM CỖ — LIÊN HOA CHAY HẢI DƯƠNG",
        `• Khách hàng: ${name} (${phone})`,
        `• Thời gian: ${t} ngày ${d}`,
        `• Số khách: ${guests}`,
        zone ? `• Khu vực: ${zone}` : "",
        note ? `• Ghi chú: ${note}` : "",
        cartBlock
      ]
        .filter(Boolean)
        .join("\n");

      await copySafe(msg);
      if ($("#compiledBookingText")) $("#compiledBookingText").textContent = msg;
      if ($("#bookingSuccessPanel")) $("#bookingSuccessPanel").hidden = false;

      toast("Đã sao chép phiếu đặt bàn! Bấm Dán trong Zalo để gửi ngay.");
      try {
        window.open(DATA.brand.contact.zaloUrl, "_blank", "noopener,noreferrer");
      } catch {
        /* Đã có nút Mở Zalo dán gửi ngay bên dưới */
      }
    });

    // Tự ngắt các video khác khi 1 video bất kỳ bắt đầu phát
    document.addEventListener(
      "play",
      (e) => {
        if (e.target && e.target.tagName === "VIDEO") {
          $$("video").forEach((other) => {
            if (other !== e.target && !other.paused) other.pause();
          });
        }
      },
      true
    );

    // Đóng Modal
    $("#btnCloseLhModal")?.addEventListener("click", closeModal);
    $("#lhModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "lhModalBackdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Ủy quyền click toàn trang (Quick View, Thêm giỏ, Chọn gói cỗ, Chọn tầng, Lightbox, Bài viết)
    document.addEventListener("click", (e) => {
      const qvBtn = e.target.closest("[data-quick-view]");
      if (qvBtn) {
        const dish = (DATA.menu || []).find((m) => m.id === qvBtn.dataset.quickView);
        if (!dish) return;
        openModal(`
          <div style="display:grid;gap:1rem;">
            <img src="${esc(dish.image)}" alt="${esc(dish.name)}" style="width:100%;max-height:360px;object-fit:cover;border-radius:14px;" ${fallbackAttr(dish.imageFallback)}>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <h3 class="balance-text" style="font-size:1.45rem;">${balanceVi(dish.name)}</h3>
              <span class="dish-price-tag" style="font-size:1.35rem;">${formatMoney(dish.price)}</span>
            </div>
            <p style="color:var(--text-sub);">${esc(cleanNote(dish.desc))}</p>
            <p class="dish-health-txt" style="margin:0;">🌿 <strong>Công dụng sức khỏe:</strong> ${esc(cleanNote(dish.healthNote))}</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
              <button type="button" class="lh-btn lh-btn-primary" style="flex:1 1 200px;" data-add-cart="${esc(dish.id)}">
                + Chọn món vào giỏ đặt bàn
              </button>
              <a href="#bookingSection" class="lh-btn lh-btn-outline" onclick="document.getElementById('btnCloseLhModal').click();">
                Đi tới phiếu đặt bàn
              </a>
            </div>
          </div>
        `);
        return;
      }

      const addBtn = e.target.closest("[data-add-cart]");
      if (addBtn) {
        addToCart(addBtn.dataset.addCart, false);
        return;
      }

      const feastBtn = e.target.closest("[data-select-feast]");
      if (feastBtn) {
        addToCart(feastBtn.dataset.selectFeast, true);
        return;
      }

      const stepBtn = e.target.closest("[data-step-id]");
      if (stepBtn) {
        stepCartQty(stepBtn.dataset.stepId, parseInt(stepBtn.dataset.delta, 10) || 0);
        return;
      }

      const zoneBtn = e.target.closest("[data-choose-zone]");
      if (zoneBtn) {
        const zName = zoneBtn.dataset.chooseZone || "";
        const sel = $("#bookZone");
        if (sel) {
          const opt = Array.from(sel.options).find((o) => zName.includes(o.value.split("—")[0].trim()));
          if (opt) sel.value = opt.value;
        }
        toast(`Đã chọn khu vực: ${zName}`);
        $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const vidBtn = e.target.closest("[data-open-video]");
      if (vidBtn) {
        openModal(`
          <div>
            <span class="eyebrow-tag">Video Thực Tế Tại Liên Hoa Chay</span>
            <h3 class="balance-text" style="font-size:1.35rem;margin-bottom:0.85rem;">${balanceVi(vidBtn.dataset.videoTitle || "")}</h3>
            <div class="video-frame">
              <video controls autoplay preload="none" playsinline poster="${esc(vidBtn.dataset.videoPoster || "")}">
                <source src="${esc(vidBtn.dataset.openVideo)}" type="video/mp4">
              </video>
            </div>
          </div>
        `);
        return;
      }

      const lbEl = e.target.closest("[data-lightbox-src]");
      if (lbEl) {
        openModal(`
          <figure style="text-align:center;">
            <img src="${esc(lbEl.dataset.lightboxSrc)}" alt="${esc(lbEl.dataset.lightboxCap || "")}" style="max-height:74vh;margin-inline:auto;border-radius:12px;">
            <figcaption style="margin-top:0.75rem;font-weight:600;">${esc(lbEl.dataset.lightboxCap || "")}</figcaption>
          </figure>
        `);
        return;
      }

      const artBtn = e.target.closest("[data-read-article]");
      if (artBtn) {
        const art = (DATA.seoArticles || []).find((a) => a.id === artBtn.dataset.readArticle);
        if (!art) return;
        openModal(`
          <article>
            <span class="eyebrow-tag">${esc(art.tag)} • ${esc(art.readTime)}</span>
            <h3 class="balance-text" style="font-size:1.45rem;margin-bottom:0.95rem;">${balanceVi(art.title)}</h3>
            <img src="${esc(art.image)}" alt="${esc(art.title)}" style="width:100%;max-height:340px;object-fit:cover;border-radius:12px;margin-bottom:1rem;" ${fallbackAttr(art.imageFallback)}>
            <div style="display:grid;gap:0.85rem;color:var(--text-sub);">
              ${(art.content || []).map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
          </article>
        `);
      }
    });
  }

  /* ── Khởi chạy ── */
  applyFontScale(fontIdx, false);
  renderValuesAndSpaces();
  renderFavoritesAndTabs();
  renderFeastsFounderAndWellness();
  renderCartSync();
  bindAllEvents();
})();
