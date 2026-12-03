/**
 * NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG — BỘ ĐIỀU KHIỂN TINH TUYỂN NHÂN VĂN V5
 * ============================================================================
 * - Không hiển thị giá tiền: Tôn vinh trọn vẹn Thông Điệp Ý Nghĩa & Giá Trị Dưỡng Sinh
 * - Thuật toán Lịch Âm Việt Nam (GMT+7) tự động nhắc ngày Rằm / Mùng 1 & nhận diện lịch theo ngày
 * - Widget "Gieo Duyên An Lành" rút câu chúc ngẫu nhiên & gửi kèm khi giữ bàn
 * - Chuyển ngữ sâu 1 chạm: Tiếng Việt (VN) • Tiếng Trung (中文) • Tiếng Anh (EN)
 * - Thu gọn thông minh 44 tuyệt phẩm (9 món tiêu biểu ban đầu + Nút bung trọn bộ)
 * - Ngăn kéo Khay Thực Đơn Chọn Trước + Thiệp In Thực Đơn A4/PDF + Thẻ Đưa Tài Xế 3 ngữ
 * - Giữ bàn 3 kênh chống rớt đơn (Zalo + Tin nhắn SMS điền sẵn + Webhook)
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

  const formatMeaning = (item, fallback = "Thưởng chay hoan hỷ") =>
    cleanNote(item?.meaningTag || item?.meaningText || item?.badge || fallback);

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
    const dow = dateObj.getDay(); // 0=CN, 1=Thứ 2, 4=Thứ 5
    const lunar = solarToLunarVi(dd, mm, yy, 7);
    const dowNames = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    const dowLabel = dowNames[dow];

    // Ưu tiên Đại lễ Rằm & Mùng 1 trước nếu trùng Thứ 2 hoặc Thứ 5
    if (lunar.day === 1 || lunar.day === 15) {
      const occ = lunar.day === 1 ? "Mùng 1 đầu tháng" : `Rằm tháng ${lunar.month}`;
      return {
        mode: "lunar-buffet",
        dowLabel,
        lunar,
        ticketId: "buffet-ram-mung-1",
        summaryHtml: `🌕 <strong>${dowLabel} (${lunar.day}/${lunar.month} Âm lịch — Đại lễ ${occ}):</strong> Đảo Buffet Suối Sen 40+ món thượng phẩm — <strong>159.000đ / khách</strong> (Trưa 11:00–13:30 &amp; Tối 18:00–20:30).`
      };
    }

    if (dow === 1) {
      return {
        mode: "green-monday",
        dowLabel,
        lunar,
        ticketId: "buffet-thu-2-xanh",
        summaryHtml: `🌿 <strong>${dowLabel} (${lunar.day}/${lunar.month} Âm lịch — Thứ 2 Xanh):</strong> Ưu đãi đặc biệt Đảo Buffet Suối Sen 35+ món — chỉ <strong>99.000đ / khách</strong> (Trưa 11:00–13:30 &amp; Tối 18:00–20:30).`
      };
    }

    if (dow === 4) {
      return {
        mode: "happy-thursday",
        dowLabel,
        lunar,
        ticketId: "buffet-thu-5-vui-ve",
        summaryHtml: `🎉 <strong>${dowLabel} (${lunar.day}/${lunar.month} Âm lịch — Thứ 5 Vui Vẻ Giảm 20%):</strong> Đảo Buffet Suối Sen 35+ món giảm 20% từ 129k chỉ còn <strong>103.000đ / khách</strong> (Trưa 11:00–13:30 &amp; Tối 18:00–20:30).`
      };
    }

    return {
      mode: "regular-buffet",
      dowLabel,
      lunar,
      ticketId: "buffet-hang-ngay",
      summaryHtml: `🪷 <strong>${dowLabel} (${lunar.day}/${lunar.month} Âm lịch — Buffet Các Ngày Trong Tuần):</strong> Phục vụ Đảo Buffet Suối Sen 35+ món &amp; Quầy Chè 9 vị — <strong>129.000đ / khách</strong> (Trưa 11:00–13:30 &amp; Tối 18:00–20:30).`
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
        msg = `🌕 <strong>Hôm nay đại lễ ${occasion} Âm lịch!</strong> Đảo Buffet Suối Sen 40+ món thượng phẩm: <strong>159.000đ / khách</strong> — Kính chúc quý khách thân khỏe tâm an!`;
      } else if (info.mode === "green-monday") {
        msg = `🌿 <strong>Hôm nay Thứ 2 Xanh (${lunar.day}/${lunar.month} ÂL)!</strong> Đảo Buffet Suối Sen ưu đãi đặc biệt chỉ <strong>99.000đ / khách</strong> • Mở cửa Trưa 11:00 &amp; Tối 18:00.`;
      } else if (info.mode === "happy-thursday") {
        msg = `🎉 <strong>Hôm nay Thứ 5 Vui Vẻ (${lunar.day}/${lunar.month} ÂL)!</strong> Giảm 20% vé Buffet chỉ còn <strong>103.000đ / khách</strong> (giá gốc 129k) • Mời anh chị ghé Liên Hoa!`;
      } else if (lunar.day < 15) {
        const left = 15 - lunar.day;
        msg = `🪷 Hôm nay ${info.dowLabel} (<strong>${lunar.day}/${lunar.month} ÂL</strong> — Còn ${left} ngày tới Rằm 159k): Đảo Buffet Suối Sen <strong>129k/khách</strong> • Thứ 2 Xanh 99k • T5 -20% (103k).`;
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
        msg = `🪷 Hôm nay ${info.dowLabel} (<strong>${lunar.day}/${lunar.month} ÂL</strong> — Còn ${daysToNextM1} ngày tới Mùng 1: 159k): Đảo Buffet Suối Sen <strong>129k/khách</strong> • Thứ 2 Xanh 99k • T5 -20% (103k).`;
      }
      el.innerHTML = msg;
    } catch {
      /* Giữ nguyên dòng mặc định */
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

  /* ── Trạng thái cỡ chữ A-/A+, Ngôn ngữ, Khay thực đơn, Lời chúc & Mở rộng ── */
  const FONT_KEY = "lh_pro_font_idx";
  const CART_KEY = "lh_pro_cart_v2";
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
  let menuViewMode = "cards"; // "cards" | "editorial"
  let blessingIdx = 0;
  let galleryList = [];
  let galleryIdx = -1;

  /* ── Trạng thái Đón Khách Trực Tiếp theo giờ Việt Nam (GMT+7) ── */
  function renderLiveOpenStatus() {
    const badge = $("#liveOpenBadge");
    const txtEl = $("#liveOpenText");
    if (!badge || !txtEl) return;
    try {
      const now = new Date();
      const vnMs = now.getTime() + (now.getTimezoneOffset() + 420) * 60000;
      const vn = new Date(vnMs);
      const mins = vn.getHours() * 60 + vn.getMinutes();
      const isLunch = mins >= 11 * 60 && mins <= 13 * 60 + 30;
      const isDinner = mins >= 18 * 60 && mins <= 20 * 60 + 30;

      if (isLunch || isDinner) {
        badge.classList.add("is-open");
        txtEl.textContent = isLunch
          ? "Đang mở cửa ca Trưa (tới 13:30)"
          : "Đang mở cửa ca Tối (tới 20:30)";
      } else {
        badge.classList.remove("is-open");
        if (mins < 11 * 60) {
          txtEl.textContent = "Bếp đang ninh củ quả • Mở cửa 11:00";
        } else if (mins < 18 * 60) {
          txtEl.textContent = "Đón ca Tối lúc 18:00 • Giữ bàn 24/7";
        } else {
          txtEl.textContent = "Nhận giữ bàn 24/7 • Mở cửa 11:00 mai";
        }
      }
    } catch {
      /* Giữ nguyên nhãn mặc định */
    }
  }

  /* ── Bộ Tính Dấu Ấn Xanh Đất Mẹ (Poore & Nemecek 2018 / rpared/vfootprint) ── */
  function initGreenImpactCalculator() {
    const slider = $("#greenMealsRange");
    const countEl = $("#greenMealsCount");
    const waterEl = $("#impactWaterVal");
    const co2El = $("#impactCo2Val");
    const landEl = $("#impactLandVal");
    const msgEl = $("#impactMessageText");
    if (!slider || !waterEl || !co2El || !landEl) return;

    const updateImpact = (meals) => {
      const n = Math.max(1, Math.min(500, parseInt(meals, 10) || 4));
      slider.value = String(Math.min(200, n));
      if (countEl) countEl.textContent = String(n);
      const water = Math.round(n * 1350);
      const co2 = (n * 2.5).toFixed(1).replace(".", ",");
      const land = (n * 1.0).toFixed(1).replace(".", ",");
      waterEl.textContent = `${water.toLocaleString("vi-VN")} lít`;
      co2El.textContent = `${co2} kg CO₂`;
      landEl.textContent = `${land} m²`;

      if (msgEl) {
        if (n >= 80) {
          msgEl.textContent = `🪷 Một đại tiệc ${n} suất thuần chay tại Liên Hoa lan tỏa thiện tâm sâu rộng — tiết kiệm hơn ${water.toLocaleString("vi-VN")} lít nước ngọt và cắt giảm ${co2} kg CO₂ cho Đất Mẹ.`;
        } else if (n >= 20) {
          msgEl.textContent = `🪷 Duy trì ${n} bữa ăn chay thanh tịnh giúp thân tâm nhẹ nhõm và bảo tồn trọn vẹn ${land} m² không gian xanh tự nhiên.`;
        } else {
          msgEl.textContent = `🪷 Chỉ với ${n} bữa chay an lành cùng người thân, bạn đã gửi lời tri ân thiết thực tới Đất Mẹ và nuôi dưỡng sức khỏe bền lâu.`;
        }
      }

      $$("[data-impact-meals]").forEach((btn) => {
        btn.classList.toggle("active", parseInt(btn.dataset.impactMeals, 10) === n);
      });
    };

    slider.addEventListener("input", (e) => updateImpact(e.target.value));
    $$("[data-impact-meals]").forEach((btn) => {
      btn.addEventListener("click", () => updateImpact(btn.dataset.impactMeals));
    });
    updateImpact(4);
  }

  /* ── Tải tệp Lịch Hẹn .ICS chuẩn RFC 5545 (Apple / Google / Outlook Calendar) ── */
  function downloadBookingIcs() {
    const dStr = $("#bookDate")?.value || new Date().toISOString().slice(0, 10);
    const tStr = $("#bookTime")?.value || "11:30";
    const guests = $("#bookGuests")?.value || "Gia đình sum vầy";
    const zone = $("#bookZone")?.value || "Nhà hàng Chay Liên Hoa Hải Dương";
    const [yy, mm, dd] = dStr.split("-").map((x) => parseInt(x, 10));
    const [hh, mi] = tStr.split(":").map((x) => parseInt(x, 10));
    const pad = (v) => String(v).padStart(2, "0");

    const startLocal = `${yy}${pad(mm)}${pad(dd)}T${pad(hh)}${pad(mi)}00`;
    const endHour = Math.min(23, hh + 2);
    const endLocal = `${yy}${pad(mm)}${pad(dd)}T${pad(endHour)}${pad(mi)}00`;
    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";

    const entries = getCartEntries();
    const menuLine =
      entries.length > 0
        ? `Thuc don chon truoc: ${entries.map((e) => `${e.item.name} x${e.qty}`).join("; ")}`
        : "Thuong chay tai Dao Buffet Suoi Sen / Goi mon tai quan";

    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Lien Hoa Chay Hai Duong//Mindful Dining//VI",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:lienhoachay-${Date.now()}@lienhoachayhaiduong.vn`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Ho_Chi_Minh:${startLocal}`,
      `DTEND;TZID=Asia/Ho_Chi_Minh:${endLocal}`,
      "SUMMARY:Thưởng Chay Tại Nhà Hàng Chay Liên Hoa Hải Dương",
      "LOCATION:Lô 94.7 Đường Trường Chinh (Đối diện Hoàng Quốc Việt), P. Tứ Minh, TP. Hải Dương",
      `DESCRIPTION:Quy mô: ${guests} | Không gian: ${zone} | Hotline Ms. Thạo: 0933.286.133 | ${menuLine}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lich-hen-lien-hoa-chay-${dStr}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Đã tải tệp Lịch hẹn (.ics) — Chạm để thêm vào Lịch điện thoại!");
  }

  /* ── Hộp Phóng To Triển Lãm Ảnh Đa Chiều (Lightbox Gallery Prev / Next) ── */
  function openGalleryLightbox(src, caption = "") {
    const seen = new Set();
    galleryList = [];
    $$("[data-lightbox-src]").forEach((el) => {
      const s = el.dataset.lightboxSrc;
      if (s && !seen.has(s)) {
        seen.add(s);
        galleryList.push({ src: s, cap: el.dataset.lightboxCap || "Hình ảnh Nhà hàng Chay Liên Hoa Hải Dương" });
      }
    });
    galleryIdx = galleryList.findIndex((x) => x.src === src);
    if (galleryIdx < 0) {
      galleryList.unshift({ src, cap: caption || "Hình ảnh Liên Hoa Chay" });
      galleryIdx = 0;
    }
    renderGalleryLightboxSlide();
  }

  function renderGalleryLightboxSlide() {
    const item = galleryList[galleryIdx];
    if (!item) return;
    const total = galleryList.length;
    openModal(`
      <figure style="text-align:center;">
        <img src="${esc(item.src)}" alt="${esc(item.cap)}" style="max-height:70vh;margin:0 auto;border-radius:14px;">
        ${item.cap ? `<figcaption style="margin-top:0.75rem;color:var(--text-sub);font-weight:600;">${esc(item.cap)}</figcaption>` : ""}
        ${
          total > 1
            ? `<div class="lightbox-nav-bar">
                <button type="button" class="lightbox-nav-btn" data-lb-step="-1">‹ Ảnh trước</button>
                <span class="lightbox-counter">Ảnh ${galleryIdx + 1} / ${total}</span>
                <button type="button" class="lightbox-nav-btn" data-lb-step="1">Ảnh sau ›</button>
              </div>`
            : ""
        }
      </figure>
    `);
  }

  function renderZenBlessing(step = 0) {
    const list = DATA.zenBlessings || [];
    const el = $("#zenBlessingText");
    if (!el || list.length === 0) return;
    blessingIdx = (blessingIdx + step + list.length) % list.length;
    el.style.opacity = "0";
    setTimeout(() => {
      el.textContent = list[blessingIdx];
      el.style.opacity = "1";
    }, step === 0 ? 0 : 120);
  }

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
      const names = { vi: "Tiếng Việt", zh: "中文（素食静心菜单）", en: "English" };
      toast(`Ngôn ngữ: ${names[lang] || lang}`);
    }
  }

  /* ── Quản lý Khay Thực Đơn Chọn Trước (Không dùng giá tiền, hiển thị Thông Điệp Ý Nghĩa) ── */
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
    toast(`Đã thêm "${found.name}" (${formatMeaning(found)}) vào Khay thực đơn!`);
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
            <div style="font-size:0.8rem;color:var(--brand-heading);font-weight:600;">🪷 ${esc(formatMeaning(item))} • Số lượng chọn: ${qty}</div>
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

  function renderCartSync() {
    const entries = getCartEntries();
    const count = entries.reduce((s, e) => s + e.qty, 0);

    if ($("#headerCartCount")) $("#headerCartCount").textContent = String(count);
    if ($("#bookingCartCount")) $("#bookingCartCount").textContent = String(count);
    if ($("#cartDrawerTotalValue")) $("#cartDrawerTotalValue").textContent = `${count} mục (${entries.length} món)`;

    const listEl = $("#bookingCartItems");
    const drawerEl = $("#cartDrawerItems");
    const totalRow = $("#bookingCartTotalRow");
    const clearBtn = $("#btnClearAllCart");
    const perPersonEl = $("#bookingPerPersonBadge");
    const drawerPerPersonEl = $("#drawerPerPersonText");

    if (entries.length === 0) {
      const emptyHtml = `<p style="font-size:0.9rem;color:var(--text-sub);margin-top:0.4rem;">Chưa chọn trước món nào (Quý khách có thể điền thông tin giữ bàn ngay hoặc chạm <em>“+ Chọn món”</em> trong thực đơn).</p>`;
      if (listEl) listEl.innerHTML = emptyHtml;
      if (drawerEl) {
        drawerEl.innerHTML = `<div style="text-align:center;padding:2rem 0.75rem;color:var(--text-sub);">
          <div style="font-size:2rem;margin-bottom:0.4rem;">🪷</div>
          <p>Khay thực đơn đang trống. Bấm chọn suất Buffet hoặc món yêu thích để nhà hàng chuẩn bị chu đáo nhất cho đoàn mình!</p>
        </div>`;
      }
      if (totalRow) totalRow.hidden = true;
      if (clearBtn) clearBtn.hidden = true;
      if (perPersonEl) perPersonEl.textContent = "";
      if (drawerPerPersonEl) drawerPerPersonEl.textContent = "";
      return;
    }

    const badgeTxt = `${entries.length} món / ${count} phần đã chọn`;
    if (perPersonEl) perPersonEl.textContent = badgeTxt;
    if (drawerPerPersonEl) drawerPerPersonEl.textContent = "🪷 Bếp Liên Hoa chuẩn bị tươi mới & giữ bàn chu toàn";

    if (clearBtn) clearBtn.hidden = false;
    if (totalRow) totalRow.hidden = false;

    const html = buildCartLineHtml(entries);
    if (listEl) listEl.innerHTML = html;
    if (drawerEl) drawerEl.innerHTML = html;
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

  /* ── Render Hero, Dải món di động, 4 Hành Trình & Đảo Buffet ── */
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
          <strong>Đảo Buffet Suối Sen 35+ Món Tươi Nóng</strong>
          <span>Thứ 2 Xanh 99k • T5 -20% (103k) • Ngày thường 129k • Rằm/M1: 159k</span>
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
      if ($("#buffetSpiritBannerTitle") && bf.spiritBannerTitle) {
        $("#buffetSpiritBannerTitle").textContent = bf.spiritBannerTitle;
      }
      if ($("#buffetSpiritBannerPill") && bf.spiritBannerPill) {
        $("#buffetSpiritBannerPill").textContent = bf.spiritBannerPill;
      }
      if ($("#buffetSpiritNote") && bf.spiritNote) {
        $("#buffetSpiritNote").textContent = bf.spiritNote;
      }
      if ($("#buffetRotationNote") && bf.rotationNote) {
        $("#buffetRotationNote").innerHTML = `🪷 <strong>Tâm huyết bếp Liên Hoa:</strong> ${esc(bf.rotationNote)}`;
      }

      const tiersGrid = $("#buffetTicketTiersGrid");
      if (tiersGrid && Array.isArray(bf.ticketTiers)) {
        tiersGrid.innerHTML = bf.ticketTiers
          .map(
            (t) => `
            <article class="buffet-tier-card ${esc(t.themeClass || "")}">
              <div class="buffet-tier-top-row">
                <span class="buffet-tier-badge">${esc(t.badge)}</span>
                ${t.discountTag ? `<span class="buffet-tier-discount">${esc(t.discountTag)}</span>` : ""}
              </div>
              <h3 class="balance-text">${balanceVi(t.title)}</h3>
              ${
                t.priceAmount
                  ? `<div class="buffet-tier-price-row">
                      <strong class="buffet-tier-amount">${esc(t.priceAmount)}</strong>
                      ${t.oldPrice ? `<span class="buffet-tier-old-price">${esc(t.oldPrice)}</span>` : ""}
                      <span class="buffet-tier-unit">${esc(t.priceUnit || "/ khách")}</span>
                    </div>`
                  : ""
              }
              <span class="buffet-tier-meaning">✨ ${esc(t.meaningText || t.priceText || "Ăn An Lành – Sống Hạnh Phúc")}</span>
              <p>${esc(t.detail)}</p>
              ${
                t.itemId
                  ? `<div class="buffet-tier-cta">
                      <button type="button" class="buffet-tier-btn" data-add-item="${esc(t.itemId)}" data-scroll-booking="true">${esc(t.ctaLabel || "+ Giữ bàn ngay")}</button>
                    </div>`
                  : ""
              }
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
                <span>Khám phá Đảo Buffet Suối Sen</span>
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
                  📍 Giữ bàn khu vực này →
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  /* ── Render Tứ Tuyệt Vòng Cọ Xanh, Bộ lọc Khẩu vị & Thực đơn 44 món ── */
  function renderFavoritesAndTabs() {
    const favGrid = $("#favoritesGrid");
    if (favGrid && DATA.favoriteDishIds) {
      const favItems = DATA.favoriteDishIds
        .map((id) => DATA.menu.find((m) => m.id === id))
        .filter(Boolean);

      favGrid.innerHTML = favItems
        .map((m) => {
          const msgTxt = formatMeaning(m);
          return `
            <article class="fav-mini-card">
              <div class="fav-ring-frame" data-quick-view="${esc(m.id)}">
                <img src="${esc(m.image)}" alt="${esc(m.name)}" width="320" height="320" loading="lazy" ${fallbackAttr(m.imageFallback)}>
              </div>
              <div class="fav-mini-body">
                <h4 class="balance-text">${balanceVi(m.name)}</h4>
                <div class="fav-mini-price">✨ ${esc(msgTxt)}</div>
                <button type="button" class="lh-btn lh-btn-primary" style="margin-top:auto;width:100%;padding:0.5rem 0.85rem;" data-add-cart="${esc(m.id)}">
                  <span>+ Chọn vào khay</span>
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
      const fullText = `${m.name} ${m.meaningTag || ""} ${m.desc} ${m.ingredients || ""} ${m.healthNote} ${m.suitability || ""} ${m.badge || ""}`;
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

    const canCollapse =
      menuViewMode === "cards" &&
      activeCat === "all" &&
      activeTaste === "all" &&
      !qRaw &&
      fullFiltered.length > COLLAPSED_MENU_LIMIT;
    const visibleList = canCollapse && !isMenuExpanded ? fullFiltered.slice(0, COLLAPSED_MENU_LIMIT) : fullFiltered;

    grid.classList.toggle("is-editorial", menuViewMode === "editorial");

    if (expandWrap && expandTxt) {
      if (canCollapse) {
        expandWrap.hidden = false;
        const hiddenCnt = fullFiltered.length - COLLAPSED_MENU_LIMIT;
        expandTxt.textContent = isMenuExpanded
          ? "Thu gọn danh sách thực đơn ↑"
          : `Xem trọn bộ ${fullFiltered.length} tuyệt phẩm (+${hiddenCnt} món) ↓`;
      } else {
        expandWrap.hidden = true;
      }
    }

    if (menuViewMode === "editorial") {
      grid.innerHTML = visibleList
        .map((m) => {
          const msgTxt = formatMeaning(m);
          return `
            <article class="lh-editorial-item">
              <div class="ed-top-line">
                <span class="ed-dish-name" data-quick-view="${esc(m.id)}">${esc(m.name)}</span>
                <span class="ed-leader" aria-hidden="true"></span>
                <span class="ed-meaning">✨ ${esc(msgTxt)}</span>
              </div>
              <p class="ed-desc">${esc(cleanNote(m.desc))}</p>
              <div class="ed-foot-row">
                <span class="ed-meta">🌿 ${esc(m.suitability || m.badge || "Thuần thực vật tươi sạch")}</span>
                <div class="ed-actions">
                  <button type="button" class="ed-mini-btn" data-quick-view="${esc(m.id)}">Chi tiết</button>
                  <button type="button" class="ed-mini-btn ed-primary" data-add-cart="${esc(m.id)}">+ Chọn</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
      return;
    }

    grid.innerHTML = visibleList
      .map((m) => {
        const isTicket = m.category === "buffet";
        const msgTxt = formatMeaning(m);
        const btnLabel = isTicket ? "+ Chọn trải nghiệm" : "+ Chọn món";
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
                <span class="meaning-pill-tag">✨ ${esc(msgTxt)}</span>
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

  /* ── Render Tiệc cưới & 8 Mâm cỗ chi tiết, Căn bếp, Reels, Cẩm nang & FAQ ── */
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
                    <span class="meaning-pill-tag">✨ ${esc(formatMeaning(pkg))}</span>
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
                      <span>+ Chọn mâm cỗ</span>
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

  function printBlessedMenuCard() {
    const entries = getCartEntries();
    const blessing = (DATA.zenBlessings || [])[blessingIdx] || "“Ăn An Lành – Sống Hạnh Phúc.”";
    const name = $("#bookName")?.value.trim() || "Quý khách & Gia đình";
    const phone = $("#bookPhone")?.value.trim() || "";
    const d = $("#bookDate")?.value || "";
    const t = $("#bookTime")?.value || "11:30";
    const guests = $("#bookGuests")?.value || "Gia đình sum vầy";
    const zone = $("#bookZone")?.value || "Sảnh Tầng 1 / Phòng Trà Tầng 2";

    const rowsHtml =
      entries.length > 0
        ? entries
            .map(
              ({ item, qty }, idx) => `
              <tr>
                <td style="padding:9px;border:1px solid #cce2c9;text-align:center;">${idx + 1}</td>
                <td style="padding:9px;border:1px solid #cce2c9;">
                  <strong style="color:#145A1B;">${esc(item.name)}</strong>
                  ${
                    item.healthNote
                      ? `<div style="font-size:12px;color:#3d533f;margin-top:3px;">🌿 ${esc(item.healthNote)}</div>`
                      : ""
                  }
                  ${
                    Array.isArray(item.sampleDishes)
                      ? `<div style="font-size:12px;color:#444;margin-top:4px;">${item.sampleDishes.map(esc).join(" • ")}</div>`
                      : ""
                  }
                </td>
                <td style="padding:9px;border:1px solid #cce2c9;text-align:center;font-weight:bold;">${qty}</td>
                <td style="padding:9px;border:1px solid #cce2c9;color:#145A1B;font-weight:600;">✨ ${esc(formatMeaning(item))}</td>
              </tr>`
            )
            .join("")
        : `
          <tr>
            <td style="padding:9px;border:1px solid #cce2c9;text-align:center;">1</td>
            <td style="padding:9px;border:1px solid #cce2c9;"><strong>Đảo Buffet Suối Sen Khói Sương (35–40+ Món Chay Tươi Nóng)</strong><br><span style="font-size:12px;color:#444;">Mở hằng ngày: Thứ 2 Xanh 99k • Thứ 5 -20% (103k) • Ngày thường 129k • Rằm &amp; Mùng 1: 159k</span></td>
            <td style="padding:9px;border:1px solid #cce2c9;text-align:center;">—</td>
            <td style="padding:9px;border:1px solid #cce2c9;color:#145A1B;font-weight:600;">✨ Ăn Bao Nhiêu – Lấy Bấy Nhiêu</td>
          </tr>
          <tr>
            <td style="padding:9px;border:1px solid #cce2c9;text-align:center;">2</td>
            <td style="padding:9px;border:1px solid #cce2c9;"><strong>08 Thực Đơn Mâm Cỗ Chay Gia Tiên &amp; Lẩu Củ Quả Ninh 8 Giờ</strong><br><span style="font-size:12px;color:#444;">Hỗ trợ nấu riêng Không Ngũ Vị Tân theo tâm nguyện</span></td>
            <td style="padding:9px;border:1px solid #cce2c9;text-align:center;">—</td>
            <td style="padding:9px;border:1px solid #cce2c9;color:#145A1B;font-weight:600;">✨ Trọn Vẹn Hiếu Kính</td>
          </tr>`;

    const win = window.open("", "_blank", "width=880,height=720");
    if (!win) {
      toast("Vui lòng cho phép mở cửa sổ để in Thiệp Thực Đơn.");
      return;
    }
    win.document.write(`<!DOCTYPE html>
      <html lang="vi"><head><meta charset="UTF-8"><title>Thiệp Thực Đơn Chay — Nhà Hàng Chay Liên Hoa Hải Dương</title></head>
      <body style="font-family:Arial,sans-serif;padding:28px;color:#182019;line-height:1.55;max-width:820px;margin:0 auto;border:3px double #1B9A08;border-radius:14px;">
        <div style="border-bottom:2px solid #1B9A08;padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <h2 style="margin:0;color:#145A1B;">🪷 NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG</h2>
            <div style="font-size:13px;">Ăn An Lành – Sống Hạnh Phúc • Lô 94.7 Đường Trường Chinh, P. Tứ Minh, TP. Hải Dương</div>
            <div style="font-size:13px;">Hotline / Zalo: <strong>0933.286.133</strong> (Ms. Thạo) – 090.418.4986 • https://lienhoachayhaiduong.vn</div>
          </div>
          <button onclick="window.print()" style="background:#1B9A08;color:#fff;border:none;padding:8px 16px;border-radius:99px;font-weight:bold;cursor:pointer;">🖨️ In / Lưu Thiệp</button>
        </div>
        <h3 style="margin:0 0 8px;color:#145A1B;">THIỆP THỰC ĐƠN THƯỞNG CHAY &amp; THÔNG ĐIỆP AN LÀNH</h3>
        <div style="background:#FCF9F2;border-left:4px solid #D4941C;padding:10px 14px;font-style:italic;color:#145A1B;margin-bottom:14px;">
          ${esc(blessing)}
        </div>
        <div style="background:#F3F9F2;padding:12px;border-radius:8px;border:1px solid #CFE5CA;font-size:13.5px;margin-bottom:16px;">
          <div><strong>Quý khách / Gia chủ:</strong> ${esc(name)} ${phone ? `(${esc(phone)})` : ""}</div>
          <div><strong>Thời gian dự kiến:</strong> ${esc(t)} ngày ${esc(d)} • <strong>Quy mô:</strong> ${esc(guests)} • <strong>Không gian:</strong> ${esc(zone)}</div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:13.5px;margin-bottom:14px;">
          <thead>
            <tr style="background:#E7F6E5;color:#145A1B;">
              <th style="padding:9px;border:1px solid #cce2c9;">STT</th>
              <th style="padding:9px;border:1px solid #cce2c9;text-align:left;">Món ăn / Thực đơn đã chọn</th>
              <th style="padding:9px;border:1px solid #cce2c9;">SL</th>
              <th style="padding:9px;border:1px solid #cce2c9;text-align:left;">Thông điệp ý nghĩa</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div style="font-size:12.5px;color:#3E543E;border-top:1px dashed #9fc59b;padding-top:10px;">
          🌿 <strong>Cam kết bếp Liên Hoa:</strong> 100% nguyên liệu thực vật tươi sạch mỗi sớm, nước dùng củ quả ninh chậm 8 tiếng, không mì chính công nghiệp. Hân hạnh được đón tiếp!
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

  /* ── Thanh tiến trình đọc trang, Header dính thu gọn, ScrollSpy báo mục đang xem & Nút lên đầu trang ── */
  function initScrollEnhancements() {
    const bar = $("#readingProgressBar");
    const topBtn = $("#btnScrollTop");
    const header = $("#topHeader");
    const sectionIds = [
      "buffetShowcaseSection",
      "menuSection",
      "feastSection",
      "spaceSection",
      "wellnessSection",
      "bookingSection"
    ];
    const trackedSections = sectionIds
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((x) => x.el);
    let lastActiveId = "";
    let ticking = false;

    const updateActiveNav = (scrollTop) => {
      const probe = scrollTop + 150;
      let currentId = "";
      for (const s of trackedSections) {
        if (s.el.offsetTop <= probe) {
          currentId = s.id;
        }
      }
      if (currentId === lastActiveId) return;
      lastActiveId = currentId;

      $$(".nav-menu .nav-item").forEach((a) => {
        const href = a.getAttribute("href") || "";
        a.classList.toggle("active", Boolean(currentId && href === `#${currentId}`));
      });

      const qNav = $("#mobileQuickNav");
      $$("#mobileQuickNav .mqn-pill").forEach((pill) => {
        const on = Boolean(currentId && pill.dataset.sectionLink === currentId);
        pill.classList.toggle("active", on);
        if (on && qNav && qNav.scrollWidth > qNav.clientWidth) {
          const targetLeft = pill.offsetLeft - (qNav.clientWidth - pill.clientWidth) / 2;
          qNav.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
        }
      });
    };

    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      if (bar) bar.style.width = `${pct.toFixed(1)}%`;
      if (header) header.classList.toggle("is-scrolled", scrollTop > 44);
      if (topBtn) topBtn.classList.toggle("visible", scrollTop > 520);
      updateActiveNav(scrollTop);
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    topBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    update();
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

    // Widget Thông Điệp An Lành Hôm Nay
    $("#btnShuffleBlessing")?.addEventListener("click", () => {
      renderZenBlessing(1);
    });
    $("#btnAttachBlessing")?.addEventListener("click", () => {
      const quote = (DATA.zenBlessings || [])[blessingIdx] || "";
      const noteEl = $("#bookNote");
      if (noteEl && quote && !noteEl.value.includes(quote)) {
        const cur = noteEl.value.trim();
        noteEl.value = cur ? `${cur}\nLời chúc kèm thiệp: ${quote}` : `Lời chúc kèm thiệp: ${quote}`;
      }
      toast("Đã đính kèm lời chúc an lành vào phiếu giữ bàn!");
      $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Thẻ đưa tài xế, Tải lịch hẹn .ICS & In Thiệp Thực Đơn
    $("#btnShowDriverCard")?.addEventListener("click", openDriverCardModal);
    $("#btnDownloadIcs")?.addEventListener("click", downloadBookingIcs);
    $("#btnPrintCartQuote")?.addEventListener("click", printBlessedMenuCard);
    $("#btnDrawerPrintQuote")?.addEventListener("click", printBlessedMenuCard);

    // Chuyển chế độ Xem Thẻ Ảnh vs Thực Đơn Giấy Fine-Dining
    $$("#menuViewToggle [data-view-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        menuViewMode = btn.dataset.viewMode || "cards";
        $$("#menuViewToggle [data-view-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        renderMenuGrid();
        toast(menuViewMode === "editorial" ? "Đã chuyển sang chế độ Thực đơn giấy Fine-Dining!" : "Đã chuyển sang chế độ Thẻ ảnh trực quan!");
      });
    });

    // Chuyển đổi ngôn ngữ VN / 中文 / EN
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

    // Ngăn Kéo Khay Thực Đơn Chọn Trước (Slide-over Drawer)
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

    // Đặt nhanh từ Hero & Khu Đảo Buffet
    $("#btnHeroQuickBuffet")?.addEventListener("click", () => {
      if (!cart["buffet-hang-ngay"]) addToCart("buffet-hang-ngay", false);
      $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    $("#btnBookBuffetQuick")?.addEventListener("click", () => {
      addToCart("buffet-hang-ngay", true);
    });

    // Nút Thu gọn / Bung mở toàn bộ 44 món
    $("#btnToggleFullMenu")?.addEventListener("click", () => {
      isMenuExpanded = !isMenuExpanded;
      renderMenuGrid();
      if (!isMenuExpanded) {
        $("#menuSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Hộp chiếu phim Hero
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

    // Thẻ ghi chú nhanh 1 chạm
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

    // Làm trống khay
    $("#btnClearAllCart")?.addEventListener("click", () => {
      cart = {};
      saveCart();
      toast("Đã làm trống khay thực đơn.");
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
          <h3 class="balance-text" style="margin-bottom:0.85rem;">Quét Mã QR Zalo Giữ Bàn Liên Hoa&nbsp;Chay</h3>
          <img src="${esc(DATA.brand.contact.qrZalo)}" alt="Mã QR Zalo Liên Hoa Chay Hải Dương" style="max-width:260px;margin:0 auto 1rem;border-radius:12px;border:1px solid var(--border-warm);">
          <p style="color:var(--text-sub);">Mở khung chat Zalo với <strong>Ms. Thạo (0933.286.133)</strong> rồi bấm <strong>Dán (Paste)</strong> để gửi phiếu giữ bàn.</p>
        </div>
      `);
    });

    // Gửi biểu mẫu Giữ bàn 4 Kênh Doanh Thu (Mã đơn LH-... + Honeypot + GAS Sheets/Telegram + Zalo + SMS)
    $("#smartBookingForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const sales = window.LPN_SALES_ENGINE;
      if (sales && sales.isHoneypotTripped()) {
        return;
      }

      const name = $("#bookName")?.value.trim() || "Quý khách";
      const phone = $("#bookPhone")?.value.trim() || "";
      const d = $("#bookDate")?.value || "";
      const t = $("#bookTime")?.value || "";
      const guests = $("#bookGuests")?.value || "4 người (Gia đình sum vầy)";
      const zone = $("#bookZone")?.value || "";
      const note = $("#bookNote")?.value.trim() || "";
      const meta = sales ? sales.buildOrderMeta() : { code: "LH-NEW", channelLabel: "Giữ bàn", extraText: "", address: "" };

      const entries = getCartEntries();
      const itemsSummary = entries
        .map((x) => `  - ${x.item.name} × ${x.qty} (${formatMeaning(x.item)})`)
        .join("\n");
      const cartBlock =
        entries.length > 0
          ? `📋 Khay thực đơn / Mâm cỗ quan tâm:\n${itemsSummary}`
          : "📋 Hình thức: Thưởng chay Đảo Suối Sen / Nhờ nhà hàng tư vấn món phù hợp tại quán.";

      const msg = [
        `🪷 ĐƠN ${meta.code} — ${meta.channelLabel.toUpperCase()} — LIÊN HOA CHAY HẢI DƯƠNG`,
        `• Quý khách: ${name} (${phone})`,
        `• Thời gian: ${t} ngày ${d}`,
        `• Quy mô đoàn: ${guests}`,
        zone ? `• Không gian: ${zone}` : "",
        meta.extraText ? `• Chi tiết kênh đặt: ${meta.extraText}` : "",
        note ? `• Lời dặn bếp: ${note}` : "",
        cartBlock
      ]
        .filter(Boolean)
        .join("\n");

      await copySafe(msg);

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

      if (sales) {
        sales.onOrderCreated({
          orderCode: meta.code,
          channelId: meta.channelId,
          channelLabel: meta.channelLabel,
          name,
          phone,
          date: d,
          time: t,
          guests,
          zone,
          zoneOrAddress: meta.address || zone,
          note: [meta.extraText, note].filter(Boolean).join(" | "),
          itemsSummary,
          msg
        });
      } else if (DATA.bookingWebhookUrl && DATA.bookingWebhookUrl.startsWith("https://")) {
        fetch(DATA.bookingWebhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone, date: d, time: t, guests, zone, note, msg })
        }).catch(() => {});
      }

      toast(`Đã tạo mã đơn ${meta.code}! Bấm Dán trong Zalo hoặc gửi SMS tự điền.`);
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

    // Đóng Modal & Drawer bằng phím Escape + chuyển ảnh Lightbox bằng phím mũi tên
    $("#btnCloseLhModal")?.addEventListener("click", closeModal);
    $("#lhModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "lhModalBackdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeCartDrawer();
        galleryIdx = -1;
      } else if (galleryIdx >= 0 && !$("#lhModalBackdrop")?.hidden) {
        if (e.key === "ArrowLeft") {
          galleryIdx = (galleryIdx - 1 + galleryList.length) % galleryList.length;
          renderGalleryLightboxSlide();
        } else if (e.key === "ArrowRight") {
          galleryIdx = (galleryIdx + 1) % galleryList.length;
          renderGalleryLightboxSlide();
        }
      }
    });

    // Ủy quyền click toàn trang
    document.addEventListener("click", (e) => {
      // Chọn nhanh suất Buffet / Tiếp khách từ nút quick-pack hoặc Bảng giá 4 mức Buffet
      const quickItemBtn = e.target.closest("[data-add-item]");
      if (quickItemBtn) {
        addToCart(quickItemBtn.dataset.addItem, false);
        if (quickItemBtn.dataset.scrollBooking === "true") {
          $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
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

      // 2. Chi tiết món ăn & Thông điệp dưỡng sinh (Quick View)
      const qvBtn = e.target.closest("[data-quick-view]");
      if (qvBtn) {
        const dish = (DATA.menu || []).find((m) => m.id === qvBtn.dataset.quickView);
        if (!dish) return;
        const msgTxt = formatMeaning(dish);
        openModal(`
          <div style="display:grid;gap:0.95rem;">
            <img src="${esc(dish.image)}" alt="${esc(dish.name)}" style="width:100%;max-height:360px;object-fit:cover;border-radius:16px;" ${fallbackAttr(dish.imageFallback)}>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
              ${dish.badge ? `<span class="eyebrow-tag" style="margin:0;">${esc(dish.badge)}</span>` : ""}
              ${dish.inBuffet ? `<span class="dish-suitability-tag" style="margin:0;padding:0.32rem 0.75rem;">🪷 Phục vụ trên Đảo Buffet Suối Sen</span>` : ""}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
              <h3 class="balance-text" style="font-size:1.42rem;color:var(--brand-heading);">${balanceVi(dish.name)}</h3>
              <span class="meaning-pill-tag" style="font-size:0.9rem;padding:0.3rem 0.85rem;">✨ ${esc(msgTxt)}</span>
            </div>
            <p style="color:var(--text-sub);">${esc(cleanNote(dish.desc))}</p>
            ${
              dish.ingredients
                ? `<div class="modal-info-box">🥢 <strong>Nguyên liệu tuyển chọn:</strong> ${esc(dish.ingredients)}</div>`
                : ""
            }
            <p class="dish-health-txt" style="margin:0;">🌿 <strong>Giá trị dưỡng sinh:</strong> ${esc(cleanNote(dish.healthNote))}</p>
            <div style="font-size:0.84rem;color:var(--text-sub);">🪷 Hỗ trợ chế biến riêng <strong>Không Ngũ Vị Tân (không hành, tỏi)</strong> khi quý khách dặn trước trong phiếu giữ bàn.</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
              <button type="button" class="lh-btn lh-btn-pill-groove" style="flex:1 1 200px;" data-add-cart="${esc(dish.id)}">
                <span>+ Chọn vào khay thực đơn</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
              </button>
              <a href="#bookingSection" class="lh-btn lh-btn-outline" onclick="document.getElementById('btnCloseLhModal').click();">
                Đi tới phiếu giữ bàn
              </a>
            </div>
          </div>
        `);
        return;
      }

      // 3. Chi tiết thực đơn từng gói Mâm cỗ (Ảnh chụp mâm thật + Danh sách món + Thông điệp ý nghĩa)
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
              <span class="meaning-pill-tag" style="font-size:0.92rem;padding:0.3rem 0.85rem;">✨ ${esc(formatMeaning(pkg))}</span>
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
            <p style="font-size:0.86rem;color:var(--text-sub);">💡 Gia chủ được linh hoạt chọn món kho/mặn (Nấm kho tiêu xanh / Sườn chua ngọt / Bò kho + bánh bao), món canh (Canh măng / Canh chua / Canh chuối đậu) và dặn nấu riêng Không Ngũ Vị Tân.</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
              <button type="button" class="lh-btn lh-btn-pill-groove" style="flex:1 1 220px;" data-select-feast="${esc(pkg.id)}" onclick="document.getElementById('btnCloseLhModal').click();">
                <span>+ Chọn thực đơn mâm cỗ này</span>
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

      const lbStepBtn = e.target.closest("[data-lb-step]");
      if (lbStepBtn && galleryList.length > 0) {
        const step = parseInt(lbStepBtn.dataset.lbStep, 10) || 1;
        galleryIdx = (galleryIdx + step + galleryList.length) % galleryList.length;
        renderGalleryLightboxSlide();
        return;
      }

      const lbEl = e.target.closest("[data-lightbox-src]");
      if (lbEl) {
        openGalleryLightbox(lbEl.dataset.lightboxSrc, lbEl.dataset.lightboxCap || "Hình ảnh Liên Hoa Chay");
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
                <span>Giữ bàn thưởng chay / Đặt mâm cỗ Liên Hoa</span>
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
  renderLiveOpenStatus();
  renderLunarRibbon();
  renderHeroAndJourneys();
  renderZenBlessing(0);
  renderValuesAndSpaces();
  renderFavoritesAndTabs();
  renderFeastsFounderAndWellness();
  renderCartSync();
  initGreenImpactCalculator();
  if (currentLang !== "vi") applyLanguage(currentLang, false);
  bindAllEvents();
  initScrollEnhancements();
})();
