/**
 * NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG — BỘ ĐIỀU KHIỂN ES6 THUẦN V3 (CHẠY MƯỢT CPU)
 * ============================================================================
 * - Nạp trực tiếp từ window.LIENHOA_SITE_DATA (./data/site-data.js)
 * - Render Mâm Xoay 5 Đĩa Tròn Hero, Bộ Đếm Số Odometer, Vòng Cọ Xanh Tứ Tuyệt
 * - Tối ưu ngầm 4 hành trình thực khách, 41 món chay + Lọc khẩu vị + 7 Mâm cỗ
 * - 4 vị trí Video (preload="none", tự ngắt video khác khi phát), Lightbox, FAQ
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
  let activeTaste = "all";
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
      listEl.innerHTML = `<p style="font-size:0.9rem;color:var(--text-sub);margin-top:0.4rem;">Chưa có món chọn trước (Quý khách có thể giữ bàn ngay hoặc chọn trước món ở mục Thực đơn).</p>`;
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

  /* ── Render Hero Odometer, Mâm Xoay 5 Đĩa Tròn, 4 Hành Trình & Đảo Buffet ── */
  function renderHeroAndJourneys() {
    const metricsBar = $("#heroMetricsBar");
    if (metricsBar && Array.isArray(DATA.hero?.metrics)) {
      metricsBar.innerHTML = DATA.hero.metrics
        .map((m) => {
          const numTxt = m.num || m.value || "";
          const supTxt = m.sup || "";
          return `
            <div class="hero-odo-item">
              <strong class="hero-odo-num">
                <span>${esc(numTxt)}</span>${supTxt ? `<sup>${esc(supTxt)}</sup>` : ""}
              </strong>
              <span class="hero-odo-lbl">${esc(m.label)}</span>
            </div>
          `;
        })
        .join("");
    }

    const orbitalStage = $("#heroOrbitalStage");
    if (orbitalStage && Array.isArray(DATA.hero?.orbitalDishes)) {
      orbitalStage.innerHTML = DATA.hero.orbitalDishes
        .map(
          (od) => `
          <button type="button" class="orbital-plate pos-${esc(od.pos)}" data-quick-view="${esc(od.dishId)}" aria-label="Xem món ${esc(od.label)}">
            <img src="${esc(od.image)}" alt="${esc(od.label)}" width="240" height="240" ${fallbackAttr(od.fallback)}>
            <span class="orbital-plate-cap">${esc(od.label)}</span>
          </button>
        `
        )
        .join("");
    }

    const jGrid = $("#journeyCardsGrid");
    if (jGrid && Array.isArray(DATA.journeyCards)) {
      jGrid.innerHTML = DATA.journeyCards
        .map(
          (j) => `
          <article class="journey-card">
            <div class="journey-icon-row">
              <span class="journey-icon" aria-hidden="true">${esc(j.icon)}</span>
              <span class="journey-tag">${esc(j.tag)}</span>
            </div>
            <h3 class="balance-text">${balanceVi(j.title)}</h3>
            <p>${esc(j.desc)}</p>
            <button type="button" class="journey-cta-btn" data-journey-id="${esc(j.id)}">
              ${esc(j.ctaText)} →
            </button>
          </article>
        `
        )
        .join("");
    }

    const bf = DATA.buffetShowcase;
    if (bf) {
      if ($("#buffetPriceAdult")) $("#buffetPriceAdult").textContent = bf.priceAdult;
      if ($("#buffetPriceNote")) $("#buffetPriceNote").textContent = bf.priceNote;

      const mainBox = $("#buffetMainPhotoBox");
      if (mainBox && bf.mainPhoto) {
        mainBox.setAttribute("data-lightbox-src", bf.mainPhoto.fallback || bf.mainPhoto.src);
        mainBox.setAttribute("data-lightbox-cap", bf.mainPhoto.caption);
        mainBox.innerHTML = `
          <img src="${esc(bf.mainPhoto.src)}" alt="${esc(bf.mainPhoto.caption)}" width="760" height="520" loading="lazy" ${fallbackAttr(bf.mainPhoto.fallback)}>
          <span class="zoom-hint">🔍 Phóng to Đảo Suối Sen</span>
        `;
      }

      const galStrip = $("#buffetGalleryStrip");
      if (galStrip && Array.isArray(bf.gallery)) {
        galStrip.innerHTML = bf.gallery
          .map(
            (g) => `
            <button type="button" data-lightbox-src="${esc(g.fallback || g.src)}" data-lightbox-cap="${esc(g.caption)}" aria-label="${esc(g.caption)}">
              <img src="${esc(g.src)}" alt="${esc(g.caption)}" width="220" height="165" loading="lazy" ${fallbackAttr(g.fallback)}>
            </button>
          `
          )
          .join("");
      }

      const stGrid = $("#buffetStationsGrid");
      if (stGrid && Array.isArray(bf.stations)) {
        stGrid.innerHTML = bf.stations
          .map(
            (st) => `
            <div class="buffet-station-item">
              <strong>${esc(st.icon)} ${esc(st.name)}</strong>
              <p>${esc(st.items)}</p>
            </div>
          `
          )
          .join("");
      }
    }
  }

  /* ── Render Giá trị cốt lõi, 5 Chuẩn Bếp Lành, Trải nghiệm & Không gian ── */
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

    const cleanGrid = $("#cleanStandardsGrid");
    if (cleanGrid && Array.isArray(DATA.cleanStandards)) {
      cleanGrid.innerHTML = DATA.cleanStandards
        .map(
          (c) => `
          <div class="clean-std-item">
            <span class="clean-std-num">Chuẩn ${esc(c.code)}</span>
            <strong>${esc(c.title)}</strong>
            <p>${esc(c.detail)}</p>
          </div>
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
              <h3 class="balance-text" style="font-size:clamp(1.4rem,2.4vw,1.9rem);color:var(--brand-heading);margin-bottom:0.75rem;">${balanceVi(r.title)}</h3>
              <p style="color:var(--text-sub);margin-bottom:1.25rem;">${esc(cleanNote(r.text))}</p>
              <a href="#bookingSection" class="lh-btn lh-btn-pill-groove">
                <span>Đặt bàn trải nghiệm</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </a>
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
                <button type="button" class="btn-zone-white" data-choose-zone="${esc(cleanNote(z.name))}">
                  📍 Đặt khu vực này →
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  /* ── Render Đĩa Tròn Vòng Cọ Xanh, Bộ lọc Khẩu vị & Thực đơn 41 món ── */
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
            <div class="fav-ring-frame" data-quick-view="${esc(m.id)}">
              <img src="${esc(m.image)}" alt="${esc(m.name)}" width="320" height="320" loading="lazy" ${fallbackAttr(m.imageFallback)}>
            </div>
            <div class="fav-mini-body">
              <h4 class="balance-text">${balanceVi(m.name)}</h4>
              <div class="fav-mini-price">${formatMoney(m.price)}</div>
              <button type="button" class="lh-btn lh-btn-primary" style="margin-top:auto;width:100%;padding:0.5rem 0.85rem;" data-add-cart="${esc(m.id)}">
                <span>+ Chọn món</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        `
        )
        .join("");
    }

    renderTastePills();
    renderCategoryTabs();
    renderMenuGrid();
  }

  function renderTastePills() {
    const wrap = $("#tasteFilterPills");
    if (!wrap || !Array.isArray(DATA.tasteFilters)) return;
    wrap.innerHTML = DATA.tasteFilters
      .map((tf) => {
        const on = activeTaste === tf.id;
        return `
          <button type="button" class="taste-pill ${on ? "active" : ""}" data-taste-id="${esc(tf.id)}" aria-pressed="${on}">
            ${esc(tf.label)}
          </button>
        `;
      })
      .join("");
  }

  function renderCategoryTabs() {
    const tabs = $("#menuCatTabs");
    if (!tabs || !DATA.categories) return;
    tabs.innerHTML = DATA.categories
      .map((c) => {
        const count = (DATA.menu || []).filter((m) => {
          if (c.id !== "all" && m.category !== c.id) return false;
          if (activeTaste !== "all" && !(m.tasteTags || []).includes(activeTaste)) return false;
          return true;
        }).length;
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
      if (activeTaste !== "all" && !(m.tasteTags || []).includes(activeTaste)) return false;
      if (!qRaw) return true;
      const fullText = `${m.name} ${m.desc} ${m.ingredients || ""} ${m.healthNote} ${m.suitability || ""} ${m.badge || ""}`;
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
            ${m.suitability ? `<span class="dish-suitability-tag">${esc(m.suitability)}</span>` : ""}
            <div class="dish-top-row">
              <h3 class="balance-text">${balanceVi(m.name)}</h3>
              <span class="dish-price-tag">${formatMoney(m.price)}</span>
            </div>
            <p class="dish-desc-txt">${esc(cleanNote(m.desc))}</p>
            <p class="dish-health-txt">🌿 ${esc(cleanNote(m.healthNote))}</p>
            <div class="dish-btn-pair">
              <button type="button" class="lh-btn lh-btn-outline" style="padding-inline:0.65rem;" data-quick-view="${esc(m.id)}">
                Chi tiết
              </button>
              <button type="button" class="lh-btn lh-btn-primary" style="padding-inline:0.65rem;" data-add-cart="${esc(m.id)}">
                <span>+ Chọn món</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ── Render Tiệc cưới & 7 Mâm cỗ chi tiết, Căn bếp, Reels, Cẩm nang & FAQ ── */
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
            <button type="button" class="lh-btn lh-btn-pill-white" data-open-video="${esc(ev.src)}" data-video-poster="${esc(ev.poster)}" data-video-title="${esc(ev.title)}">
              ▶ ${esc(ev.title)}
            </button>
          `
          )
          .join("");
      }

      const fGrid = $("#feastPackagesGrid");
      if (fGrid && Array.isArray(fw.packages)) {
        fGrid.innerHTML = fw.packages
          .map((pkg) => {
            const samplePreview = Array.isArray(pkg.sampleDishes)
              ? pkg.sampleDishes.slice(0, 4)
              : [];
            const moreCount =
              Array.isArray(pkg.sampleDishes) && pkg.sampleDishes.length > 4
                ? pkg.sampleDishes.length - 4
                : 0;
            return `
              <article class="lh-dish-card">
                <div class="dish-img-box" data-feast-detail="${esc(pkg.id)}">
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
                  <p class="dish-desc-txt">${esc(cleanNote(pkg.desc))}</p>
                  ${
                    samplePreview.length
                      ? `<ul class="feast-preview-list">
                          ${samplePreview.map((d) => `<li>• ${esc(d)}</li>`).join("")}
                          ${moreCount > 0 ? `<li style="color:var(--brand-heading);font-weight:700;">+ ${moreCount} món khác trong mâm...</li>` : ""}
                        </ul>`
                      : ""
                  }
                  <div class="dish-btn-pair">
                    <button type="button" class="lh-btn lh-btn-outline" style="padding-inline:0.6rem;" data-feast-detail="${esc(pkg.id)}">
                      Xem thực đơn
                    </button>
                    <button type="button" class="lh-btn lh-btn-primary" style="padding-inline:0.6rem;" data-select-feast="${esc(pkg.id)}">
                      <span>+ Chọn cỗ</span>
                      <span class="btn-arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            `;
          })
          .join("");
      }
    }

    // Người sáng lập & Trong căn bếp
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
            <strong style="display:block;color:var(--brand-heading);">${esc(t.name)}</strong>
            <span style="font-size:0.84rem;color:var(--text-sub);">${esc(cleanNote(t.role))}</span>
          </article>
        `
        )
        .join("");
    }

    // Tin tức & Cẩm nang sống lành (Nút viên thuốc xanh lá Đọc tiếp →)
    const seoGrid = $("#seoArticlesGrid");
    if (seoGrid && Array.isArray(DATA.seoArticles)) {
      seoGrid.innerHTML = DATA.seoArticles
        .map(
          (a) => `
          <article class="seo-card">
            <img src="${esc(a.image)}" alt="${esc(a.title)}" width="400" height="300" loading="lazy" ${fallbackAttr(a.imageFallback)}>
            <div class="seo-card-body">
              <small style="font-weight:700;color:var(--brand-heading);">${esc(a.tag)} • ${esc(a.readTime)}</small>
              <h3 class="balance-text">${balanceVi(a.title)}</h3>
              <p>${esc(a.excerpt)}</p>
              <button type="button" class="lh-btn lh-btn-primary" style="margin-top:auto;align-self:flex-start;min-height:40px;padding:0.42rem 1.05rem;" data-read-article="${esc(a.id)}">
                <span>Đọc tiếp</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        `
        )
        .join("");
    }

    // Câu hỏi thường gặp (FAQ Accordion)
    const faqList = $("#faqAccordionList");
    if (faqList && Array.isArray(DATA.faqs)) {
      faqList.innerHTML = DATA.faqs
        .map(
          (f, i) => `
          <details class="lh-faq-item" ${i === 0 ? "open" : ""}>
            <summary>
              <span>${esc(f.q)}</span>
              <span class="faq-toggle-icon" aria-hidden="true">+</span>
            </summary>
            <div class="lh-faq-answer">${esc(f.a)}</div>
          </details>
        `
        )
        .join("");
    }
  }

  /* ── Hộp thoại Modal đa năng ── */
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

    // Menu di động & liên kết menu con
    const nav = $("#mainNavMenu");
    const burger = $("#btnBurgerToggle");
    burger?.addEventListener("click", () => {
      const open = nav?.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(Boolean(open)));
    });
    $$(".nav-item, .dropdown-link").forEach((a) =>
      a.addEventListener("click", () => {
        nav?.classList.remove("open");
        burger?.setAttribute("aria-expanded", "false");
      })
    );

    // Giỏ món trên Header -> cuộn xuống khu vực đặt bàn
    $("#btnOpenCartJump")?.addEventListener("click", () => {
      $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Đặt nhanh suất Buffet 119.000đ từ khu vực Đảo Buffet
    $("#btnBookBuffetQuick")?.addEventListener("click", () => {
      addToCart("buffet-hang-ngay", true);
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

    // Bộ lọc nhanh theo khẩu vị (Taste Filters)
    $("#tasteFilterPills")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-taste-id]");
      if (!btn) return;
      activeTaste = btn.dataset.tasteId || "all";
      renderTastePills();
      renderCategoryTabs();
      renderMenuGrid();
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
      activeTaste = "all";
      searchQuery = "";
      if ($("#menuSearchInput")) $("#menuSearchInput").value = "";
      renderTastePills();
      renderCategoryTabs();
      renderMenuGrid();
    });

    // Thẻ ghi chú nhanh 1 chạm trong biểu mẫu đặt bàn
    $$("[data-note-append]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const noteEl = $("#bookNote");
        const phrase = chip.dataset.noteAppend || "";
        if (!noteEl || !phrase) return;
        const cur = noteEl.value.trim();
        if (!cur.toLowerCase().includes(phrase.toLowerCase())) {
          noteEl.value = cur ? `${cur}; ${phrase}` : phrase;
          chip.classList.add("active");
          toast(`Đã thêm ghi chú: ${phrase}`);
        }
      });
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

    // Ủy quyền click toàn trang
    document.addEventListener("click", (e) => {
      // 1. Điều hướng thông minh từ 4 Thẻ Hành Trình Nhu Cầu
      const jBtn = e.target.closest("[data-journey-id]");
      if (jBtn) {
        const card = (DATA.journeyCards || []).find((x) => x.id === jBtn.dataset.journeyId);
        if (!card) return;
        if (card.actionType === "book-preset") {
          const zSel = $("#bookZone");
          if (zSel && card.presetZone) {
            const opt = Array.from(zSel.options).find((o) => o.value.includes("Tầng 2"));
            if (opt) zSel.value = opt.value;
          }
          if ($("#bookNote") && card.presetNote && !$("#bookNote").value.trim()) {
            $("#bookNote").value = card.presetNote;
          }
          toast("Đã chọn sẵn khu vực Bàn Trà Thiền Tầng 2 yên tĩnh!");
          $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (card.actionType === "scroll-target" && card.targetSelector) {
          $(card.targetSelector)?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (card.actionType === "filter-taste" && card.tasteFilter) {
          activeCat = "all";
          activeTaste = card.tasteFilter;
          renderTastePills();
          renderCategoryTabs();
          renderMenuGrid();
          toast("Đã lọc danh sách món ăn phù hợp theo nhu cầu của quý khách!");
          $("#menuSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      // 2. Chi tiết món ăn & Nguyên liệu dưỡng sinh (Quick View)
      const qvBtn = e.target.closest("[data-quick-view]");
      if (qvBtn) {
        const dish = (DATA.menu || []).find((m) => m.id === qvBtn.dataset.quickView);
        if (!dish) return;
        openModal(`
          <div style="display:grid;gap:0.95rem;">
            <img src="${esc(dish.image)}" alt="${esc(dish.name)}" style="width:100%;max-height:360px;object-fit:cover;border-radius:16px;" ${fallbackAttr(dish.imageFallback)}>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
              ${dish.badge ? `<span class="eyebrow-tag" style="margin:0;">${esc(dish.badge)}</span>` : ""}
              ${dish.suitability ? `<span class="dish-suitability-tag" style="margin:0;padding:0.32rem 0.75rem;">${esc(dish.suitability)}</span>` : ""}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <h3 class="balance-text" style="font-size:1.42rem;color:var(--brand-heading);">${balanceVi(dish.name)}</h3>
              <span class="dish-price-tag" style="font-size:1.35rem;">${formatMoney(dish.price)}</span>
            </div>
            <p style="color:var(--text-sub);">${esc(cleanNote(dish.desc))}</p>
            ${
              dish.ingredients
                ? `<div class="modal-info-box">🥢 <strong>Nguyên liệu tuyển chọn:</strong> ${esc(dish.ingredients)}</div>`
                : ""
            }
            <p class="dish-health-txt" style="margin:0;">🌿 <strong>Giá trị dưỡng sinh:</strong> ${esc(cleanNote(dish.healthNote))}</p>
            <div style="font-size:0.84rem;color:var(--text-sub);">🪷 Hỗ trợ chế biến riêng <strong>Không Ngũ Vị Tân (không hành, tỏi)</strong> khi quý khách dặn trước trong phiếu đặt bàn.</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
              <button type="button" class="lh-btn lh-btn-pill-groove" style="flex:1 1 200px;" data-add-cart="${esc(dish.id)}">
                <span>+ Chọn món vào giỏ đặt bàn</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </button>
              <a href="#bookingSection" class="lh-btn lh-btn-outline" onclick="document.getElementById('btnCloseLhModal').click();">
                Đi tới phiếu đặt bàn
              </a>
            </div>
          </div>
        `);
        return;
      }

      // 3. Chi tiết thực đơn từng gói Mâm cỗ (500k -> 1.000k)
      const fdBtn = e.target.closest("[data-feast-detail]");
      if (fdBtn) {
        const pkg = (DATA.feastAndWedding?.packages || []).find((p) => p.id === fdBtn.dataset.feastDetail);
        if (!pkg) return;
        openModal(`
          <div style="display:grid;gap:0.95rem;">
            <img src="${esc(pkg.image)}" alt="${esc(pkg.name)}" style="width:100%;max-height:360px;object-fit:cover;border-radius:16px;" ${fallbackAttr(pkg.imageFallback)}>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
              <span class="feast-chip">🍲 ${esc(pkg.dishCount)}</span>
              <span class="feast-chip">👨‍👩‍👧‍👦 ${esc(pkg.guests)}</span>
              ${pkg.badge ? `<span class="dish-suitability-tag" style="margin:0;">${esc(pkg.badge)}</span>` : ""}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <h3 class="balance-text" style="font-size:1.42rem;color:var(--brand-heading);">${balanceVi(pkg.name)}</h3>
              <span class="dish-price-tag" style="font-size:1.38rem;">${formatMoney(pkg.price)}</span>
            </div>
            <p style="color:var(--text-sub);">${esc(cleanNote(pkg.desc))}</p>
            ${
              Array.isArray(pkg.sampleDishes)
                ? `<div>
                    <strong style="display:block;color:var(--brand-heading);margin-bottom:0.5rem;">📋 Thực đơn các món tiêu biểu trong mâm:</strong>
                    <ul class="modal-feast-checklist">
                      ${pkg.sampleDishes.map((d) => `<li>✓ ${esc(d)}</li>`).join("")}
                    </ul>
                  </div>`
                : ""
            }
            <p style="font-size:0.86rem;color:var(--text-sub);">💡 Gia chủ có thể linh hoạt đổi món tương đương theo khẩu vị gia đình hoặc dặn nấu riêng Không Ngũ Vị Tân để dâng cúng Phật &amp; gia tiên trang nghiêm.</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
              <button type="button" class="lh-btn lh-btn-pill-groove" style="flex:1 1 220px;" data-select-feast="${esc(pkg.id)}" onclick="document.getElementById('btnCloseLhModal').click();">
                <span>+ Chọn gói mâm này (${formatMoney(pkg.price)})</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </button>
              <a href="tel:0933286133" class="lh-btn lh-btn-outline">📞 Gọi tư vấn thực đơn</a>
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
            <img src="${esc(lbEl.dataset.lightboxSrc)}" alt="${esc(lbEl.dataset.lightboxCap || "Hình ảnh Liên Hoa Chay")}" style="max-height:74vh;margin:0 auto;border-radius:14px;">
            ${
              lbEl.dataset.lightboxCap
                ? `<figcaption style="margin-top:0.75rem;color:var(--text-sub);font-weight:600;">${esc(lbEl.dataset.lightboxCap)}</figcaption>`
                : ""
            }
          </figure>
        `);
        return;
      }

      const artBtn = e.target.closest("[data-read-article]");
      if (artBtn) {
        const art = (DATA.seoArticles || []).find((a) => a.id === artBtn.dataset.readArticle);
        if (!art) return;
        openModal(`
          <article style="display:grid;gap:0.95rem;">
            <span class="eyebrow-tag" style="justify-self:start;margin:0;">${esc(art.tag)} • ${esc(art.readTime)}</span>
            <h3 class="balance-text" style="font-size:1.45rem;color:var(--brand-heading);">${balanceVi(art.title)}</h3>
            <img src="${esc(art.image)}" alt="${esc(art.title)}" style="width:100%;max-height:330px;object-fit:cover;border-radius:16px;" ${fallbackAttr(art.imageFallback)}>
            ${(art.content || []).map((p) => `<p style="color:var(--text-main);">${esc(p)}</p>`).join("")}
            <div style="padding-top:0.5rem;">
              <a href="#bookingSection" class="lh-btn lh-btn-pill-groove" onclick="document.getElementById('btnCloseLhModal').click();">
                <span>Đặt bàn / Đặt mâm cỗ Liên Hoa Chay</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        `);
      }
    });
  }

  /* ── Khởi chạy ── */
  applyFontScale(fontIdx, false);
  renderHeroAndJourneys();
  renderValuesAndSpaces();
  renderFavoritesAndTabs();
  renderFeastsFounderAndWellness();
  renderCartSync();
  bindAllEvents();
})();
