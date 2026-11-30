/**
 * NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG — BỘ ĐIỀU KHIỂN ĐỆ NHẤT BUFFET V4
 * ============================================================================
 * - Thuật toán Lịch Âm Việt Nam (GMT+7) tự động đếm ngược tới Rằm & Mùng 1
 * - Chuyển ngữ tức thì 1 chạm: Tiếng Việt (VN) • Tiếng Trung (中文) • Tiếng Anh (EN)
 * - Đảo Buffet Suối Sen 119.000đ tâm điểm số 1 + Chọn nhanh gói 2/4/6/10 vé
 * - Thu gọn thông minh 41 món (9 món tiêu biểu trên di động + Nút bung trọn bộ)
 * - Ngăn kéo Giỏ đặt bàn nổi (Slide-over Cart Drawer) + Mã VietQR ACB động
 * - Đặt bàn 3 kênh chống rớt khách lớn tuổi (Zalo + Tin nhắn SMS điền sẵn + Webhook)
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

  const formatMoney = (n, labelFallback = "Có trên Đảo Buffet") =>
    typeof n === "number" && n > 0 ? n.toLocaleString("vi-VN") + "đ" : labelFallback;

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

  /* ==========================================================================
     THUẬT TOÁN LỊCH ÂM VIỆT NAM (MÚI GIỜ GMT+7) NHẮC NGÀY RẰM & MÙNG 1
     ========================================================================== */
  function jdFromDate(dd, mm, yy) {
    const a = Math.floor((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd =
      dd +
      Math.floor((153 * m + 2) / 5) +
      365 * y +
      Math.floor(y / 4) -
      Math.floor(y / 100) +
      Math.floor(y / 400) -
      32045;
    if (jd < 2299161) {
      jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
    }
    return jd;
  }

  function getNewMoonDay(k, timeZone) {
    const T = k / 1236.85;
    const T2 = T * T;
    const T3 = T2 * T;
    const dr = Math.PI / 180;
    let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 += 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    const deltat =
      T < -11
        ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
        : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Math.floor(Jd1 + C1 - deltat + 0.5 + timeZone / 24);
  }

  function getSunLongitude(jdn, timeZone) {
    const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
    const T2 = T * T;
    const dr = Math.PI / 180;
    const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    L -= Math.PI * 2 * Math.floor(L / (Math.PI * 2));
    return Math.floor((L / Math.PI) * 6);
  }

  function getLunarMonth11(yy, timeZone) {
    const off = jdFromDate(31, 12, yy) - 2415021;
    const k = Math.floor(off / 29.530588853);
    let nm = getNewMoonDay(k, timeZone);
    if (getSunLongitude(nm, timeZone) >= 9) nm = getNewMoonDay(k - 1, timeZone);
    return nm;
  }

  function getLeapMonthOffset(a11, timeZone) {
    const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last = 0;
    let i = 1;
    let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
    do {
      last = arc;
      i++;
      arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
    } while (arc !== last && i < 14);
    return i - 1;
  }

  function solarToLunarVi(dd, mm, yy, timeZone = 7) {
    const dayNumber = jdFromDate(dd, mm, yy);
    const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
    let monthStart = getNewMoonDay(k + 1, timeZone);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k, timeZone);
    let a11 = getLunarMonth11(yy, timeZone);
    let b11 = a11;
    let lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = getLunarMonth11(yy - 1, timeZone);
    } else {
      lunarYear = yy + 1;
      b11 = getLunarMonth11(yy + 1, timeZone);
    }
    const lunarDay = dayNumber - monthStart + 1;
    const diff = Math.floor((monthStart - a11) / 29);
    let lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
      if (diff >= leapMonthDiff) lunarMonth = diff + 10;
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { day: lunarDay, month: lunarMonth, year: lunarYear };
  }

  function getScheduleForDate(dateObj) {
    const dd = dateObj.getDate();
    const mm = dateObj.getMonth() + 1;
    const yy = dateObj.getFullYear();
    const dow = dateObj.getDay(); // 0=CN, 3=Thứ 4, 6=Thứ 7
    const lunar = solarToLunarVi(dd, mm, yy, 7);
    const dowNames = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    const dowLabel = dowNames[dow];

    if (lunar.day === 1 || lunar.day === 15) {
      const occ = lunar.day === 1 ? "Mùng 1 đầu tháng" : `Rằm tháng ${lunar.month}`;
      return {
        mode: "lunar-buffet",
        dowLabel,
        lunar,
        adultPrice: 169000,
        childPrice: 85000,
        ticketId: "buffet-ram-mung-1",
        summaryHtml: `🌕 <strong>${dowLabel} (${lunar.day}/${lunar.month} Âm lịch — Đại lễ ${occ}):</strong> Phục vụ <strong>Đại Tiệc Buffet 40+ món</strong> • Người lớn <strong>169.000đ</strong> • Trẻ em (1m–1,3m) <strong>85.000đ</strong> • Dưới 1m <strong>Miễn phí</strong> (Trưa từ 11h00 &amp; Tối từ 18h00).`
      };
    }

    if (dow === 3 || dow === 6 || dow === 0) {
      return {
        mode: "regular-buffet",
        dowLabel,
        lunar,
        adultPrice: 129000,
        childPrice: 65000,
        ticketId: "buffet-hang-ngay",
        summaryHtml: `🪷 <strong>${dowLabel} (${lunar.day}/${lunar.month} Âm lịch — Ngày Buffet Suối Sen):</strong> Phục vụ <strong>Buffet 35+ món</strong> • Người lớn <strong>129.000đ</strong> • Trẻ em (1m–1,3m) <strong>65.000đ</strong> • Dưới 1m <strong>Miễn phí</strong> (Trưa từ 11h00 &amp; Tối từ 18h00).`
      };
    }

    return {
      mode: "alacarte",
      dowLabel,
      lunar,
      adultPrice: 129000,
      childPrice: 65000,
      ticketId: "buffet-hang-ngay",
      summaryHtml: `🍲 <strong>${dowLabel} (${lunar.day}/${lunar.month} Âm lịch):</strong> Phục vụ <strong>Menu Gọi Món Nóng, Lẩu Chay Ninh 8 Giờ (từ 229k) &amp; Đặt Mâm Cỗ / Tiệc Đoàn</strong>. <em>(Đảo Buffet mở vào Thứ 4, Thứ 7, Chủ Nhật: 129k &amp; Rằm/Mùng 1: 169k)</em>.`
    };
  }

  function renderLunarRibbon() {
    const el = $("#lunarLiveText");
    if (!el) return;
    try {
      const now = new Date();
      const info = getScheduleForDate(now);
      const lunar = info.lunar;

      let msg = "";
      if (info.mode === "lunar-buffet") {
        const occasion = lunar.day === 1 ? "Mùng 1 đầu tháng" : "Ngày Rằm tháng " + lunar.month;
        msg = `🌕 <strong>Hôm nay ${occasion} Âm lịch!</strong> Đại Tiệc Buffet 40+ món: Người lớn <strong>169.000đ</strong> • Trẻ em (1m–1,3m) <strong>85.000đ</strong> • Dưới 1m <strong>Miễn phí</strong>!`;
      } else if (info.mode === "regular-buffet") {
        msg = `🪷 <strong>Hôm nay ${info.dowLabel} (${lunar.day}/${lunar.month} ÂL) có Đảo Buffet 35+ món!</strong> Người lớn <strong>129.000đ</strong> • Trẻ em (1m–1,3m) <strong>65.000đ</strong> • Dưới 1m <strong>Miễn phí</strong>.`;
      } else if (lunar.day < 15) {
        const left = 15 - lunar.day;
        msg = `🪷 Hôm nay ${info.dowLabel} (<strong>${lunar.day}/${lunar.month} ÂL</strong> — Còn ${left} ngày tới Rằm): Phục vụ <strong>Gọi món, Lẩu chay &amp; Đặt cỗ</strong> • Buffet mở <strong>T4, T7, CN (129k)</strong> &amp; <strong>Rằm/M1 (169k)</strong>.`;
      } else {
        let daysToNextM1 = 1;
        for (let step = 1; step <= 16; step++) {
          const probe = new Date(now.getTime() + step * 86400000);
          const lProbe = solarToLunarVi(probe.getDate(), probe.getMonth() + 1, probe.getFullYear(), 7);
          if (lProbe.day === 1) {
            daysToNextM1 = step;
            break;
          }
        }
        msg = `🪷 Hôm nay ${info.dowLabel} (<strong>${lunar.day}/${lunar.month} ÂL</strong> — Còn ${daysToNextM1} ngày tới Mùng 1): Phục vụ <strong>Gọi món, Lẩu chay &amp; Đặt cỗ</strong> • Buffet mở <strong>T4, T7, CN (129k)</strong> &amp; <strong>Rằm/M1 (169k)</strong>.`;
      }
      el.innerHTML = msg;
    } catch {
      /* Giữ nguyên dòng mặc định nếu thiết bị lỗi ngày giờ */
    }
  }

  function updateDateScheduleNotice() {
    const noticeEl = $("#dateScheduleNotice");
    const dateInput = $("#bookDate");
    if (!noticeEl || !dateInput || !dateInput.value) return;
    const parts = dateInput.value.split("-").map((x) => parseInt(x, 10));
    if (parts.length !== 3 || parts.some(Number.isNaN)) return;
    const picked = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
    const info = getScheduleForDate(picked);
    noticeEl.innerHTML = info.summaryHtml;
    noticeEl.classList.toggle("is-lunar-feast", info.mode === "lunar-buffet");
  }

  /* ── Trạng thái cỡ chữ A-/A+, Ngôn ngữ, Giỏ món & Mở rộng thực đơn ── */
  const FONT_KEY = "lh_pro_font_idx";
  const CART_KEY = "lh_pro_cart_v1";
  const LANG_KEY = "lh_pro_lang_v1";
  const SCALES = [0.94, 1, 1.12, 1.22];
  const COLLAPSED_MENU_LIMIT = 9;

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

  let currentLang = "vi";
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang && DATA.i18n?.[savedLang]) currentLang = savedLang;
  } catch {
    currentLang = "vi";
  }

  let activeCat = "all";
  let activeTaste = "all";
  let searchQuery = "";
  let isMenuExpanded = false;
  let qrMode = "deposit30"; // "deposit30" | "full100"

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

  function applyLanguage(lang, notify = false) {
    const dict = DATA.i18n?.[lang];
    if (!dict) return;
    currentLang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
    }
    $$("[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        if (el.tagName === "H1" || el.tagName === "H2" || el.tagName === "H3" || el.parentElement?.tagName === "H1") {
          el.innerHTML = balanceVi(dict[key]);
        } else {
          el.textContent = dict[key];
        }
      }
    });
    if (notify) {
      const names = { vi: "Tiếng Việt", zh: "中文（素食自助菜单）", en: "English" };
      toast(`Ngôn ngữ: ${names[lang] || lang}`);
    }
  }

  /* ── Quản lý Giỏ món đồng bộ: Form Đặt bàn + Ngăn kéo nổi + Mã VietQR ACB động ── */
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
      .filter(([id, qty]) => qty > 0 && map.has(id) && map.get(id).price > 0)
      .map(([id, qty]) => ({ item: map.get(id), qty }));
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
    renderCartSync();
    updateDynamicVietQr();
  }

  function addBuffetTickets(qty = 1, openDrawer = false, ticketId = "buffet-hang-ngay") {
    cart[ticketId] = (cart[ticketId] || 0) + qty;
    saveCart();
    const found = getAllOrderable().find((x) => x.id === ticketId);
    const label = found ? `${found.name} (${formatMoney(found.price)}/vé)` : "vé Buffet Suối Sen";
    toast(`Đã thêm ${qty} ${label} vào giỏ!`);
    if (openDrawer) openCartDrawer();
  }

  function addToCart(id, scrollBooking = false) {
    const found = getAllOrderable().find((x) => x.id === id);
    if (!found) return;

    // Nếu khách bấm chọn một món thuộc quầy Buffet (price = 0) -> tự thêm vé Buffet phù hợp & ghi chú món yêu thích!
    if (!found.price || found.price <= 0) {
      let targetTicket = "buffet-hang-ngay";
      const dateInput = $("#bookDate");
      if (dateInput?.value) {
        const parts = dateInput.value.split("-").map((x) => parseInt(x, 10));
        if (parts.length === 3 && !parts.some(Number.isNaN)) {
          const info = getScheduleForDate(new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
          targetTicket = info.ticketId;
        }
      }
      if (!cart[targetTicket]) {
        cart[targetTicket] = 2;
      }
      const noteEl = $("#bookNote");
      if (noteEl && !noteEl.value.includes(found.name)) {
        const cur = noteEl.value.trim();
        noteEl.value = cur ? `${cur}; Quan tâm món: ${found.name}` : `Quan tâm món: ${found.name}`;
      }
      saveCart();
      toast(`Món "${found.name}" có trên Đảo Buffet — Đã chuẩn bị vé Buffet trong giỏ!`);
      if (scrollBooking) {
        $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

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

  function buildCartLineHtml(entries) {
    return entries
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

  function estimateGuestHeadcount() {
    const gVal = $("#bookGuests")?.value || "";
    const m = gVal.match(/(\d+)/);
    return m ? Math.max(1, parseInt(m[1], 10)) : 4;
  }

  function renderCartSync() {
    const entries = getCartEntries();
    const count = entries.reduce((s, e) => s + e.qty, 0);
    const total = entries.reduce((s, e) => s + e.item.price * e.qty, 0);

    if ($("#headerCartCount")) $("#headerCartCount").textContent = String(count);
    if ($("#bookingCartCount")) $("#bookingCartCount").textContent = String(count);
    if ($("#cartDrawerTotalValue")) $("#cartDrawerTotalValue").textContent = formatMoney(total, "0đ");

    const listEl = $("#bookingCartItems");
    const drawerEl = $("#cartDrawerItems");
    const totalRow = $("#bookingCartTotalRow");
    const clearBtn = $("#btnClearAllCart");
    const perPersonEl = $("#bookingPerPersonBadge");
    const drawerPerPersonEl = $("#drawerPerPersonText");

    if (entries.length === 0) {
      const emptyHtml = `<p style="font-size:0.9rem;color:var(--text-sub);margin-top:0.4rem;">Chưa chọn trước vé/món (Quý khách có thể điền thông tin giữ bàn ngay hoặc bấm <em>“+ Vé NL 129k”</em>).</p>`;
      if (listEl) listEl.innerHTML = emptyHtml;
      if (drawerEl) {
        drawerEl.innerHTML = `<div style="text-align:center;padding:2rem 0.75rem;color:var(--text-sub);">
          <div style="font-size:2rem;margin-bottom:0.4rem;">🪷</div>
          <p>Giỏ đang trống. Bấm <strong>“+ NL 129k”</strong> hoặc <strong>“+ Trẻ em 65k”</strong> ở trên để chọn nhanh vé Buffet Suối Sen!</p>
        </div>`;
      }
      if (totalRow) totalRow.hidden = true;
      if (clearBtn) clearBtn.hidden = true;
      if (perPersonEl) perPersonEl.textContent = "";
      if (drawerPerPersonEl) drawerPerPersonEl.textContent = "";
      return;
    }

    const headcount = estimateGuestHeadcount();
    const avgPerPerson = Math.round(total / Math.max(1, headcount));
    const perPersonTxt = `≈ ${formatMoney(avgPerPerson)} / người (${headcount} khách)`;
    if (perPersonEl) perPersonEl.textContent = perPersonTxt;
    if (drawerPerPersonEl) drawerPerPersonEl.textContent = perPersonTxt;

    if (clearBtn) clearBtn.hidden = false;
    if (totalRow) {
      totalRow.hidden = false;
      if ($("#bookingCartTotalValue")) $("#bookingCartTotalValue").textContent = formatMoney(total, "0đ");
    }

    const html = buildCartLineHtml(entries);
    if (listEl) listEl.innerHTML = html;
    if (drawerEl) drawerEl.innerHTML = html;
  }

  /* ── Tự động sinh mã VietQR ACB điền sẵn số tiền cọc / thanh toán ── */
  function updateDynamicVietQr() {
    const imgEl = $("#dynamicVietQrImg");
    const statusEl = $("#dynamicQrStatusText");
    if (!imgEl || !statusEl) return;

    const entries = getCartEntries();
    const total = entries.reduce((s, e) => s + e.item.price * e.qty, 0);
    if (total <= 0) {
      imgEl.src = DATA.brand.payment.qrImage;
      statusEl.textContent = "Quét mã chuyển khoản nhanh (Hỗ trợ hóa đơn VAT)";
      return;
    }

    const amount = qrMode === "deposit30" ? Math.round((total * 0.3) / 1000) * 1000 : total;
    const rawPhone = ($("#bookPhone")?.value || "").replace(/\D/g, "");
    const rawName = stripDiacritics($("#bookName")?.value || "Khach")
      .replace(/[^a-z0-9 ]/gi, "")
      .trim()
      .slice(0, 14);
    const memo = `LIENHOA ${rawPhone || rawName}`.trim();
    const accName = encodeURIComponent(DATA.brand.payment.accountHolder);
    const dynamicUrl = `https://img.vietqr.io/image/ACB-${DATA.brand.payment.accountNumber}-compact2.png?amount=${amount}&addInfo=${encodeURIComponent(memo)}&accountName=${accName}`;

    imgEl.src = dynamicUrl;
    imgEl.setAttribute("data-lightbox-src", dynamicUrl);
    statusEl.textContent =
      qrMode === "deposit30"
        ? `Mã QR đã điền sẵn cọc 30%: ${formatMoney(amount)}`
        : `Mã QR đã điền sẵn 100%: ${formatMoney(amount)}`;
  }

  function openCartDrawer() {
    const bd = $("#cartDrawerBackdrop");
    if (!bd) return;
    bd.hidden = false;
    bd.setAttribute("aria-hidden", "false");
  }

  function closeCartDrawer() {
    const bd = $("#cartDrawerBackdrop");
    if (!bd) return;
    bd.hidden = true;
    bd.setAttribute("aria-hidden", "true");
  }

  /* ── Render Hero, Dải món di động, 4 Hành Trình & Đảo Buffet 3 Hạng Vé ── */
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

    const mobileAppetite = $("#heroMobileAppetite");
    if (mobileAppetite && Array.isArray(DATA.hero?.orbitalDishes)) {
      const top4 = DATA.hero.orbitalDishes.slice(0, 4);
      mobileAppetite.innerHTML = `
        <div class="hma-avatars">
          ${top4.map((d) => `<img src="${esc(d.image)}" alt="${esc(d.label)}" width="46" height="46" ${fallbackAttr(d.fallback)}>`).join("")}
        </div>
        <div class="hma-info">
          <strong>129.000đ (T4, T7, CN) • Trẻ em 65k</strong>
          <span>Rằm &amp; Mùng 1: 169k • Bé dưới 1m Miễn phí</span>
        </div>
      `;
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
      if ($("#buffetRotationNote") && bf.rotationNote) {
        $("#buffetRotationNote").innerHTML = `🔄 <strong>Lịch đổi món tươi mỗi ngày:</strong> ${esc(bf.rotationNote)}`;
      }

      const tiersGrid = $("#buffetTicketTiersGrid");
      if (tiersGrid && Array.isArray(bf.ticketTiers)) {
        tiersGrid.innerHTML = bf.ticketTiers
          .map(
            (t) => `
            <article class="buffet-tier-card">
              <span class="buffet-tier-badge">${esc(t.badge)}</span>
              <h3 class="balance-text">${balanceVi(t.title)}</h3>
              <strong class="buffet-tier-price">${esc(t.priceText)}</strong>
              <p>${esc(t.detail)}</p>
            </article>
          `
          )
          .join("");
      }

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
              <a href="#buffetShowcaseSection" class="lh-btn lh-btn-pill-groove">
                <span>Trải nghiệm Đảo Buffet 129k</span>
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

  /* ── Render Đĩa Tròn Vòng Cọ Xanh, Bộ lọc Khẩu vị & Thực đơn 41 món (Thu gọn thông minh) ── */
  function renderFavoritesAndTabs() {
    const favGrid = $("#favoritesGrid");
    if (favGrid && DATA.favoriteDishIds) {
      const favItems = DATA.favoriteDishIds
        .map((id) => DATA.menu.find((m) => m.id === id))
        .filter(Boolean);

      favGrid.innerHTML = favItems
        .map((m) => {
          const pTxt = m.price > 0 ? formatMoney(m.price) : m.priceLabel || "Có trên Đảo Buffet";
          return `
            <article class="fav-mini-card">
              <div class="fav-ring-frame" data-quick-view="${esc(m.id)}">
                <img src="${esc(m.image)}" alt="${esc(m.name)}" width="320" height="320" loading="lazy" ${fallbackAttr(m.imageFallback)}>
              </div>
              <div class="fav-mini-body">
                <h4 class="balance-text">${balanceVi(m.name)}</h4>
                <div class="fav-mini-price">${esc(pTxt)}</div>
                <button type="button" class="lh-btn lh-btn-primary" style="margin-top:auto;width:100%;padding:0.5rem 0.85rem;" data-add-cart="${esc(m.id)}">
                  <span>${m.price > 0 ? "+ Chọn món" : "+ Đặt Buffet"}</span>
                  <span class="btn-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          `;
        })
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
    const expandWrap = $("#menuExpandWrap");
    const expandTxt = $("#btnToggleFullMenuText");
    if (!grid) return;

    const qRaw = searchQuery.trim().toLowerCase();
    const qNorm = stripDiacritics(qRaw);

    const fullFiltered = (DATA.menu || []).filter((m) => {
      if (activeCat !== "all" && m.category !== activeCat) return false;
      if (activeTaste !== "all" && !(m.tasteTags || []).includes(activeTaste)) return false;
      if (!qRaw) return true;
      const fullText = `${m.name} ${m.desc} ${m.ingredients || ""} ${m.healthNote} ${m.suitability || ""} ${m.badge || ""}`;
      return (
        fullText.toLowerCase().includes(qRaw) ||
        stripDiacritics(fullText).includes(qNorm)
      );
    });

    if (fullFiltered.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.hidden = false;
      if (expandWrap) expandWrap.hidden = true;
      return;
    }
    if (empty) empty.hidden = true;

    // Thu gọn thông minh khi đang xem "Tất cả món" và không lọc/tìm kiếm
    const canCollapse = activeCat === "all" && activeTaste === "all" && !qRaw && fullFiltered.length > COLLAPSED_MENU_LIMIT;
    const visibleList = canCollapse && !isMenuExpanded ? fullFiltered.slice(0, COLLAPSED_MENU_LIMIT) : fullFiltered;

    if (expandWrap && expandTxt) {
      if (canCollapse) {
        expandWrap.hidden = false;
        const hiddenCnt = fullFiltered.length - COLLAPSED_MENU_LIMIT;
        expandTxt.textContent = isMenuExpanded
          ? "Thu gọn danh sách thực đơn ↑"
          : `Xem trọn bộ ${fullFiltered.length} món trên Đảo Buffet & Thực đơn (+${hiddenCnt} món) ↓`;
      } else {
        expandWrap.hidden = true;
      }
    }

    grid.innerHTML = visibleList
      .map((m) => {
        const hasPrice = m.price > 0;
        const isTicket = m.category === "buffet";
        const priceDisplay = hasPrice
          ? `<span class="dish-price-tag">${formatMoney(m.price)}</span>`
          : `<span class="dish-price-tag in-buffet-label">${esc(m.priceLabel || "Có trên Đảo Buffet")}</span>`;
        const btnLabel = hasPrice ? (isTicket ? "+ Chọn vé" : "+ Chọn món") : "+ Đặt Buffet";
        return `
          <article class="lh-dish-card">
            <div class="dish-img-box" data-quick-view="${esc(m.id)}">
              <img src="${esc(m.image)}" alt="${esc(m.name)}" width="600" height="450" loading="lazy" ${fallbackAttr(m.imageFallback)}>
              ${m.badge ? `<span class="dish-pill">${esc(m.badge)}</span>` : ""}
              ${m.inBuffet && !isTicket ? `<span class="dish-buffet-tag">🪷 Có trên Đảo Buffet</span>` : ""}
            </div>
            <div class="dish-info">
              ${m.suitability ? `<span class="dish-suitability-tag">${esc(m.suitability)}</span>` : ""}
              <div class="dish-top-row">
                <h3 class="balance-text">${balanceVi(m.name)}</h3>
                ${priceDisplay}
              </div>
              <p class="dish-desc-txt">${esc(cleanNote(m.desc))}</p>
              <p class="dish-health-txt">🌿 ${esc(cleanNote(m.healthNote))}</p>
              <div class="dish-btn-pair">
                <button type="button" class="lh-btn lh-btn-outline" style="padding-inline:0.65rem;" data-quick-view="${esc(m.id)}">
                  Chi tiết
                </button>
                <button type="button" class="lh-btn lh-btn-primary" style="padding-inline:0.65rem;" data-add-cart="${esc(m.id)}">
                  <span>${btnLabel}</span>
                  <span class="btn-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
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

  function openDriverCardModal() {
    openModal(`
      <div class="driver-card-box">
        <span class="eyebrow-tag" style="margin-bottom:0.45rem;">🚕 Thẻ Đưa Tài Xế • 出租车问路卡 • Taxi Card</span>
        <h3 class="balance-text" style="font-size:1.36rem;color:var(--brand-heading);margin-bottom:0.55rem;">Bác Tài Cho Tôi Đến Nhà Hàng Chay Liên&nbsp;Hoa</h3>
        <div style="background:#FFF;padding:0.9rem 1rem;border-radius:12px;border:1px solid var(--border-warm);margin-bottom:0.85rem;">
          <p style="font-size:1.08rem;font-weight:800;color:#111;margin-bottom:0.35rem;">📍 Lô 94.7 Đường Trường Chinh, Phường Tứ Minh, TP. Hải Dương</p>
          <p style="font-size:0.95rem;color:var(--brand-heading);font-weight:700;margin-bottom:0.35rem;">👉 Đối diện đường Hoàng Quốc Việt (Gần KCN Đại An, mặt tiền lớn đỗ ô tô thoải mái)</p>
          <p style="font-size:0.92rem;color:#333;">📞 Điện thoại hỏi đường (Ms. Thạo): <strong>0933.286.133</strong> – <strong>090.418.4986</strong></p>
        </div>
        <div style="font-size:0.86rem;color:var(--text-sub);margin-bottom:0.95rem;">
          <div>🇨🇳 <strong>中文说明：</strong>请司机送我到海阳市长征大道 94.7 号「莲花素食餐厅」（四明坊，黄国越路对面，近大安工业园）。问路电话：0933.286.133。</div>
          <div style="margin-top:0.3rem;">🇬🇧 <strong>For Guests:</strong> Show this screen to your taxi/Grab driver to go directly to Lien Hoa Vegan Restaurant (Lot 94.7 Truong Chinh Blvd, Hai Duong).</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
          <a href="${esc(DATA.brand.contact.mapsSearchUrl)}" target="_blank" rel="noopener noreferrer" class="lh-btn lh-btn-pill-groove" style="flex:1 1 200px;">
            <span>🗺️ Mở định vị Google Maps</span>
            <span class="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href="tel:0933286133" class="lh-btn lh-btn-outline">📞 Gọi 0933.286.133</a>
        </div>
      </div>
    `);
  }

  function printQuoteAndMenu() {
    const entries = getCartEntries();
    const total = entries.reduce((s, e) => s + e.item.price * e.qty, 0);
    const vat8 = Math.round(total * 0.08);
    const totalWithVat = total + vat8;
    const headcount = estimateGuestHeadcount();
    const name = $("#bookName")?.value.trim() || "Quý khách / Quý cơ quan";
    const phone = $("#bookPhone")?.value.trim() || "";
    const d = $("#bookDate")?.value || "";
    const t = $("#bookTime")?.value || "11:30";
    const guests = $("#bookGuests")?.value || `${headcount} khách`;
    const zone = $("#bookZone")?.value || "Sảnh Tầng 1 / Phòng Trà Tầng 2";

    const rowsHtml =
      entries.length > 0
        ? entries
            .map(
              ({ item, qty }, idx) => `
              <tr>
                <td style="padding:8px;border:1px solid #ccc;text-align:center;">${idx + 1}</td>
                <td style="padding:8px;border:1px solid #ccc;">
                  <strong>${esc(item.name)}</strong>
                  ${
                    Array.isArray(item.sampleDishes)
                      ? `<div style="font-size:12px;color:#444;margin-top:4px;">${item.sampleDishes.map(esc).join(" • ")}</div>`
                      : ""
                  }
                </td>
                <td style="padding:8px;border:1px solid #ccc;text-align:center;">${qty}</td>
                <td style="padding:8px;border:1px solid #ccc;text-align:right;">${formatMoney(item.price)}</td>
                <td style="padding:8px;border:1px solid #ccc;text-align:right;"><strong>${formatMoney(item.price * qty)}</strong></td>
              </tr>`
            )
            .join("")
        : `
          <tr>
            <td style="padding:8px;border:1px solid #ccc;text-align:center;">1</td>
            <td style="padding:8px;border:1px solid #ccc;">Vé Buffet Thứ 4, Thứ 7 &amp; Chủ Nhật (Người lớn / Trẻ em 1m–1,3m)</td>
            <td style="padding:8px;border:1px solid #ccc;text-align:center;">—</td>
            <td style="padding:8px;border:1px solid #ccc;text-align:right;">129.000đ / 65.000đ</td>
            <td style="padding:8px;border:1px solid #ccc;text-align:right;">Theo số khách thực tế</td>
          </tr>
          <tr>
            <td style="padding:8px;border:1px solid #ccc;text-align:center;">2</td>
            <td style="padding:8px;border:1px solid #ccc;">Vé Đại Tiệc Buffet Ngày Rằm &amp; Mùng 1 (Người lớn / Trẻ em 1m–1,3m)</td>
            <td style="padding:8px;border:1px solid #ccc;text-align:center;">—</td>
            <td style="padding:8px;border:1px solid #ccc;text-align:right;">169.000đ / 85.000đ</td>
            <td style="padding:8px;border:1px solid #ccc;text-align:right;">Trẻ dưới 1m Miễn phí</td>
          </tr>`;

    const win = window.open("", "_blank", "width=880,height=720");
    if (!win) {
      toast("Vui lòng cho phép mở cửa sổ để in báo giá / thực đơn.");
      return;
    }
    win.document.write(`<!DOCTYPE html>
      <html lang="vi"><head><meta charset="UTF-8"><title>Báo Giá & Thực Đơn — Nhà Hàng Chay Liên Hoa Hải Dương</title></head>
      <body style="font-family:Arial,sans-serif;padding:28px;color:#182019;line-height:1.5;max-width:820px;margin:0 auto;">
        <div style="border-bottom:2px solid #1B9A08;padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <h2 style="margin:0;color:#145A1B;">NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG</h2>
            <div style="font-size:13px;">CÔNG TY TNHH LIÊN HOA SINH THÁI • Lô 94.7 Đường Trường Chinh, P. Tứ Minh, TP. Hải Dương</div>
            <div style="font-size:13px;">Hotline / Zalo: <strong>0933.286.133</strong> (Ms. Thạo) – 090.418.4986 • Web: https://lienhoachayhaiduong.vn</div>
          </div>
          <button onclick="window.print()" style="background:#1B9A08;color:#fff;border:none;padding:8px 16px;border-radius:99px;font-weight:bold;cursor:pointer;">🖨️ In / Lưu PDF</button>
        </div>
        <h3 style="margin:0 0 10px;color:#145A1B;">PHIẾU TẠM TÍNH ĐẶT BÀN / MÂM CỖ &amp; BÁO GIÁ ĐOÀN</h3>
        <div style="background:#F7FAF5;padding:12px;border-radius:8px;border:1px solid #CFE5CA;font-size:13.5px;margin-bottom:16px;">
          <div><strong>Khách hàng / Đơn vị:</strong> ${esc(name)} ${phone ? `(${esc(phone)})` : ""}</div>
          <div><strong>Thời gian dự kiến:</strong> ${esc(t)} ngày ${esc(d)} • <strong>Quy mô:</strong> ${esc(guests)} • <strong>Khu vực:</strong> ${esc(zone)}</div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:13.5px;margin-bottom:14px;">
          <thead>
            <tr style="background:#EAF6E6;color:#145A1B;">
              <th style="padding:8px;border:1px solid #ccc;">STT</th>
              <th style="padding:8px;border:1px solid #ccc;text-align:left;">Hạng mục Vé Buffet / Món ăn / Gói Mâm cỗ</th>
              <th style="padding:8px;border:1px solid #ccc;">SL</th>
              <th style="padding:8px;border:1px solid #ccc;text-align:right;">Đơn giá</th>
              <th style="padding:8px;border:1px solid #ccc;text-align:right;">Thành tiền</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        ${
          total > 0
            ? `<div style="text-align:right;font-size:14px;margin-bottom:16px;">
                <div>Tổng cộng trước thuế: <strong>${formatMoney(total)}</strong> (Bình quân ≈ ${formatMoney(Math.round(total / Math.max(1, headcount)))}/khách)</div>
                <div>Thuế GTGT (VAT 8% khi lấy hóa đơn công ty): <strong>${formatMoney(vat8)}</strong></div>
                <div style="font-size:16px;color:#145A1B;margin-top:4px;">Tổng cộng gồm VAT 8%: <strong>${formatMoney(totalWithVat)}</strong></div>
              </div>`
            : ""
        }
        <div style="font-size:12.5px;color:#444;border-top:1px dashed #bbb;padding-top:10px;">
          <strong>Thông tin chuyển khoản đặt cọc chính chủ:</strong> Ngân hàng Á Châu (ACB) – PGD Thành Đông • STK: <strong>8611338668</strong> • Chủ TK: <strong>CONG TY TNHH LIEN HOA SINH THAI</strong>.
        </div>
      </body></html>`);
    win.document.close();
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
    updateDateScheduleNotice();
    dateInput?.addEventListener("change", updateDateScheduleNotice);
    $("#bookGuests")?.addEventListener("change", renderCartSync);

    // Thẻ đưa tài xế & In báo giá thực đơn
    $("#btnShowDriverCard")?.addEventListener("click", openDriverCardModal);
    $("#btnPrintCartQuote")?.addEventListener("click", printQuoteAndMenu);
    $("#btnDrawerPrintQuote")?.addEventListener("click", printQuoteAndMenu);

    // Chuyển đổi ngôn ngữ VI / 中文 / EN
    $$("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang || "vi", true));
    });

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

    // Nút Giỏ món trên Header -> Mở Ngăn Kéo Giỏ Đặt Bàn Nổi (Slide-over Drawer)
    $("#btnOpenCartJump")?.addEventListener("click", openCartDrawer);
    $("#btnCloseCartDrawer")?.addEventListener("click", closeCartDrawer);
    $("#cartDrawerBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "cartDrawerBackdrop") closeCartDrawer();
    });
    $("#btnDrawerProceedBooking")?.addEventListener("click", () => {
      closeCartDrawer();
      $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      $("#bookName")?.focus();
    });
    $("#btnDrawerJumpVietQr")?.addEventListener("click", () => {
      closeCartDrawer();
      $("#vietqrSmartCard")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    // Đặt nhanh vé Buffet từ Hero & Khu Đảo Buffet
    $("#btnHeroQuickBuffet")?.addEventListener("click", () => {
      if (!cart["buffet-hang-ngay"]) addBuffetTickets(2, false);
      $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    $("#btnBookBuffetQuick")?.addEventListener("click", () => {
      addBuffetTickets(1, false);
      $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Chuyển chế độ VietQR (Cọc 30% vs Đủ 100%) & cập nhật theo SĐT/Tên
    $$("[data-qr-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        qrMode = btn.dataset.qrMode || "deposit30";
        $$("[data-qr-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        updateDynamicVietQr();
      });
    });
    $("#bookPhone")?.addEventListener("change", updateDynamicVietQr);
    $("#bookName")?.addEventListener("change", updateDynamicVietQr);

    // Nút Thu gọn / Bung mở toàn bộ 41 món
    $("#btnToggleFullMenu")?.addEventListener("click", () => {
      isMenuExpanded = !isMenuExpanded;
      renderMenuGrid();
      if (!isMenuExpanded) {
        $("#menuSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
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

    // Gửi biểu mẫu Đặt bàn 3 Kênh Chống Rớt Đơn (Zalo + SMS tự điền + Webhook ngầm)
    $("#smartBookingForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#bookName")?.value.trim() || "Quý khách";
      const phone = $("#bookPhone")?.value.trim() || "";
      const d = $("#bookDate")?.value || "";
      const t = $("#bookTime")?.value || "";
      const guests = $("#bookGuests")?.value || "4 người ăn Buffet";
      const zone = $("#bookZone")?.value || "";
      const note = $("#bookNote")?.value.trim() || "";

      const entries = getCartEntries();
      const total = entries.reduce((s, x) => s + x.item.price * x.qty, 0);
      const cartBlock =
        entries.length > 0
          ? [
              "📋 Vé Buffet / Món / Mâm cỗ:",
              ...entries.map((x) => `  - ${x.item.name} × ${x.qty} (${formatMoney(x.item.price * x.qty)})`),
              `💰 Tổng tạm tính (chưa gồm VAT 8%): ${formatMoney(total)}`
            ].join("\n")
          : "📋 Hình thức: Đặt giữ bàn trước — Nhờ nhà hàng tư vấn theo lịch Buffet (129k / 169k) hoặc Gọi món.";

      const msg = [
        "🪷 ĐẶT BÀN / VÉ BUFFET — LIÊN HOA CHAY HẢI DƯƠNG",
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
      updateDynamicVietQr();

      if ($("#compiledBookingText")) $("#compiledBookingText").textContent = msg;
      if ($("#btnSmsDirectSend")) {
        const isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent || "");
        const sep = isIOS ? "&" : "?";
        $("#btnSmsDirectSend").setAttribute(
          "href",
          `sms:${DATA.brand.contact.phonePrimaryRaw}${sep}body=${encodeURIComponent(msg)}`
        );
      }
      if ($("#bookingSuccessPanel")) $("#bookingSuccessPanel").hidden = false;

      // Nếu chủ quán đã gắn link Webhook Google Trang Tính -> đẩy đơn tự động ngầm 100%
      if (DATA.bookingWebhookUrl && DATA.bookingWebhookUrl.startsWith("https://")) {
        fetch(DATA.bookingWebhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone, date: d, time: t, guests, zone, note, total, msg })
        }).catch(() => {});
      }

      toast("Đã chép phiếu đặt bàn! Bấm Dán trong Zalo hoặc gửi SMS tự điền.");
      try {
        window.open(DATA.brand.contact.zaloUrl, "_blank", "noopener,noreferrer");
      } catch {
        /* Đã có nút Zalo & SMS ngay bên dưới */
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

    // Đóng Modal & Drawer bằng phím Escape
    $("#btnCloseLhModal")?.addEventListener("click", closeModal);
    $("#lhModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "lhModalBackdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeCartDrawer();
      }
    });

    // Ủy quyền click toàn trang
    document.addEventListener("click", (e) => {
      // Chọn nhanh gói vé Buffet Người lớn / Trẻ em / Rằm-Mùng 1
      const bfPackBtn = e.target.closest("[data-add-buffet-qty]");
      if (bfPackBtn) {
        const q = parseInt(bfPackBtn.dataset.addBuffetQty, 10) || 1;
        addBuffetTickets(q, false, "buffet-hang-ngay");
        return;
      }

      const bfChildBtn = e.target.closest("[data-add-buffet-child]");
      if (bfChildBtn) {
        const q = parseInt(bfChildBtn.dataset.addBuffetChild, 10) || 1;
        addBuffetTickets(q, false, "buffet-tre-em");
        return;
      }

      const bfRamBtn = e.target.closest("[data-add-buffet-ram]");
      if (bfRamBtn) {
        const q = parseInt(bfRamBtn.dataset.addBuffetRam, 10) || 1;
        addBuffetTickets(q, false, "buffet-ram-mung-1");
        return;
      }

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
        const pTxt = dish.price > 0 ? formatMoney(dish.price) : dish.priceLabel || "Có trên Đảo Buffet";
        openModal(`
          <div style="display:grid;gap:0.95rem;">
            <img src="${esc(dish.image)}" alt="${esc(dish.name)}" style="width:100%;max-height:360px;object-fit:cover;border-radius:16px;" ${fallbackAttr(dish.imageFallback)}>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
              ${dish.badge ? `<span class="eyebrow-tag" style="margin:0;">${esc(dish.badge)}</span>` : ""}
              ${dish.inBuffet ? `<span class="dish-suitability-tag" style="margin:0;padding:0.32rem 0.75rem;">🪷 Phục vụ trên Đảo Buffet Suối Sen</span>` : ""}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <h3 class="balance-text" style="font-size:1.42rem;color:var(--brand-heading);">${balanceVi(dish.name)}</h3>
              <span class="dish-price-tag ${dish.price > 0 ? "" : "in-buffet-label"}" style="font-size:${dish.price > 0 ? "1.35rem" : "0.9rem"};">${esc(pTxt)}</span>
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
                <span>${dish.price > 0 ? "+ Chọn vào giỏ đặt bàn" : "+ Đặt vé Buffet ngay"}</span>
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

      // 3. Chi tiết thực đơn từng gói Mâm cỗ (500k -> 1.100k — Kèm ảnh chụp Mâm thật & Bảng thực đơn gốc)
      const fdBtn = e.target.closest("[data-feast-detail]");
      if (fdBtn) {
        const pkg = (DATA.feastAndWedding?.packages || []).find((p) => p.id === fdBtn.dataset.feastDetail);
        if (!pkg) return;
        const mediaHtml = pkg.boardImage
          ? `<div class="feast-modal-media-grid">
              <figure data-lightbox-src="${esc(pkg.imageFallback || pkg.image)}" data-lightbox-cap="${esc(pkg.name)} — Ảnh chụp mâm cỗ thực tế">
                <img src="${esc(pkg.image)}" alt="${esc(pkg.name)}" ${fallbackAttr(pkg.imageFallback)}>
                <figcaption>📸 Ảnh chụp mâm cỗ thực tế (chạm phóng to)</figcaption>
              </figure>
              <figure data-lightbox-src="${esc(pkg.boardImageFallback || pkg.boardImage)}" data-lightbox-cap="${esc(pkg.name)} — Bảng thực đơn gốc Liên Hoa Chay">
                <img src="${esc(pkg.boardImage)}" alt="Bảng thực đơn ${esc(pkg.name)}" ${fallbackAttr(pkg.boardImageFallback)}>
                <figcaption>📜 Bảng thực đơn gốc của nhà hàng (chạm phóng to)</figcaption>
              </figure>
            </div>`
          : `<img src="${esc(pkg.image)}" alt="${esc(pkg.name)}" style="width:100%;max-height:360px;object-fit:cover;border-radius:16px;" ${fallbackAttr(pkg.imageFallback)}>`;

        openModal(`
          <div style="display:grid;gap:0.95rem;">
            ${mediaHtml}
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
                    <strong style="display:block;color:var(--brand-heading);margin-bottom:0.5rem;">📋 Danh sách món chính thức trên mâm cỗ:</strong>
                    <ul class="modal-feast-checklist">
                      ${pkg.sampleDishes.map((d) => `<li>✓ ${esc(d)}</li>`).join("")}
                    </ul>
                  </div>`
                : ""
            }
            <p style="font-size:0.86rem;color:var(--text-sub);">💡 Gia chủ được chọn món kho/mặn (Nấm kho tiêu xanh / Sườn chua ngọt / Bò kho + bánh bao), món canh (Canh măng / Canh chua / Canh chuối đậu) và dặn nấu riêng Không Ngũ Vị Tân.</p>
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
                <span>Đặt vé Buffet / Mâm cỗ Liên Hoa Chay</span>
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
  renderLunarRibbon();
  renderHeroAndJourneys();
  renderValuesAndSpaces();
  renderFavoritesAndTabs();
  renderFeastsFounderAndWellness();
  renderCartSync();
  updateDynamicVietQr();
  if (currentLang !== "vi") applyLanguage(currentLang, false);
  bindAllEvents();
})();
