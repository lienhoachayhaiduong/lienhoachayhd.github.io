/**
 * MÔ-ĐUN CHỐT ĐƠN TỰ HÀNH 24/7 — LIÊN HOA CHAY HẢI DƯƠNG
 * ============================================================================
 * 1. Phễu chốt đơn 4 Tab doanh thu (Buffet / Mâm Cỗ Cúng / Tiệc Cưới-Đoàn / Giao Món)
 * 2. Sinh Mã Đơn Riêng (LH-YYMMDD-XXX) + Lưu lịch sử đơn trong localStorage
 * 3. Chống spam Honeypot + Đẩy đơn & đo lường phễu ngầm qua Trạm Trung Chuyển GAS
 * 4. Trợ Lý Bán Hàng AI Lai 2 Tầng (Tầng 1 cục bộ 0đ từ kho thật D:\Lienhoa +
 *    Tầng 2 gọi Proxy ẩn DeepSeek -> dự phòng Gemini) kèm nút "Áp dụng vào phiếu"
 * ============================================================================
 */

(() => {
  "use strict";

  const DATA = window.LIENHOA_SITE_DATA;
  if (!DATA) return;

  const CFG = DATA.salesConfig || {};
  const AI = DATA.aiKnowledge || {};
  const ORDERS_KEY = "lh_recent_orders_v1";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const esc = (s = "") =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const normVi = (s = "") =>
    String(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();

  let activeFunnel = "buffet";
  let aiSessionTurns = 0;

  const FUNNEL_META = {
    buffet: { label: "Giữ bàn Đảo Buffet / Tại quán", defaultZone: "Tầng 1" },
    feast: { label: "Đặt Mâm Cỗ Cúng (Rằm / Mùng 1 / Giỗ)", defaultZone: "Giao mâm cỗ" },
    event: { label: "Đặt Tiệc Cưới / Mừng Thọ / Đoàn Công Ty", defaultZone: "Phòng Tiệc" },
    delivery: { label: "Đặt Món Nóng / Lẩu Giao Tận Nhà", defaultZone: "Giao mâm cỗ" }
  };

  function generateOrderCode() {
    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const rnd = String(Math.floor(100 + Math.random() * 900));
    return `LH-${yy}${mm}${dd}-${rnd}`;
  }

  function loadRecentOrders() {
    try {
      const arr = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveRecentOrder(order) {
    try {
      const list = loadRecentOrders().filter((x) => x.code !== order.code);
      list.unshift(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(list.slice(0, 3)));
    } catch {
      /* ignore */
    }
    renderRecentOrders();
  }

  function renderRecentOrders() {
    const box = $("#recentOrdersBox");
    const listEl = $("#recentOrdersList");
    if (!box || !listEl) return;
    const list = loadRecentOrders();
    if (list.length === 0) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    listEl.innerHTML = list
      .map(
        (o) => `
        <div class="recent-order-row">
          <div>
            <span class="order-code-badge">${esc(o.code)}</span>
            <strong style="margin-left:6px;">${esc(o.channel)}</strong>
          </div>
          <span style="color:var(--text-sub);">${esc(o.time)} • ${esc(o.date)} (${esc(o.guests)})</span>
        </div>
      `
      )
      .join("");
  }

  /* ── Điều khiển 4 Tab Doanh Thu trong Form Đặt Bàn ── */
  function switchSalesFunnel(funnelId, silent = false) {
    if (!FUNNEL_META[funnelId]) return;
    activeFunnel = funnelId;
    $$("#salesFunnelTabs [data-funnel]").forEach((btn) => {
      const on = btn.dataset.funnel === funnelId;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    $$(".funnel-extra-box").forEach((box) => {
      box.hidden = box.dataset.funnelPanel !== funnelId;
    });

    const zSel = $("#bookZone");
    const kw = FUNNEL_META[funnelId].defaultZone;
    if (zSel && kw) {
      const opt = Array.from(zSel.options).find((o) => o.value.includes(kw) || o.text.includes(kw));
      if (opt) zSel.value = opt.value;
    }

    if (!silent) trackEvent("switch_funnel", funnelId);
  }

  function collectFunnelDetails() {
    const parts = [];
    if (activeFunnel === "buffet") {
      const shift = $("#fnBuffetShift")?.value;
      const kids = $("#fnBuffetKids")?.value;
      if (shift) parts.push(`Ca dùng bữa: ${shift}`);
      if (kids && kids !== "Không có trẻ em") parts.push(`Trẻ em: ${kids}`);
    } else if (activeFunnel === "feast") {
      const kho = $("#fnFeastKho")?.value;
      const canh = $("#fnFeastCanh")?.value;
      const addr = $("#fnFeastAddress")?.value.trim();
      if (kho) parts.push(`Chọn món mặn/kho: ${kho}`);
      if (canh) parts.push(`Chọn món canh: ${canh}`);
      if (addr) parts.push(`Địa chỉ nhận mâm: ${addr}`);
    } else if (activeFunnel === "event") {
      const evType = $("#fnEventType")?.value;
      const tables = $("#fnEventTables")?.value.trim();
      const trial = $("#fnEventTrial")?.checked;
      if (evType) parts.push(`Sự kiện: ${evType}`);
      if (tables) parts.push(`Số mâm/bàn dự kiến: ${tables}`);
      if (trial) parts.push("Có nhu cầu đặt thử mâm trước sự kiện");
    } else if (activeFunnel === "delivery") {
      const addr = $("#fnDeliveryAddress")?.value.trim();
      const slot = $("#fnDeliverySlot")?.value;
      if (addr) parts.push(`Địa chỉ giao tại Hải Dương: ${addr}`);
      if (slot) parts.push(`Khung giờ giao: ${slot}`);
    }
    return {
      channelId: activeFunnel,
      channelLabel: FUNNEL_META[activeFunnel]?.label || "Giữ bàn",
      extraText: parts.join(" | "),
      address:
        activeFunnel === "feast"
          ? $("#fnFeastAddress")?.value.trim() || ""
          : activeFunnel === "delivery"
          ? $("#fnDeliveryAddress")?.value.trim() || ""
          : ""
    };
  }

  /* ── Đo lường phễu 0 đồng (chỉ gửi khi chủ quán đã gắn proxyEndpoint) ── */
  function trackEvent(eventName, detail = "") {
    const endpoint = CFG.proxyEndpoint || DATA.bookingWebhookUrl || "";
    if (!endpoint || !endpoint.startsWith("https://")) return;
    fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "track", event: eventName, detail })
    }).catch(() => {});
  }

  /* ── Công khai API cho main.js gọi khi gửi phiếu giữ bàn ── */
  window.LPN_SALES_ENGINE = {
    isHoneypotTripped() {
      const hp = $("#websiteHpTrap");
      return Boolean(hp && hp.value.trim() !== "");
    },
    buildOrderMeta() {
      const code = generateOrderCode();
      const fd = collectFunnelDetails();
      return { code, ...fd };
    },
    onOrderCreated(payload) {
      saveRecentOrder({
        code: payload.orderCode,
        channel: payload.channelLabel,
        date: payload.date,
        time: payload.time,
        guests: payload.guests
      });
      if ($("#generatedOrderCode")) {
        $("#generatedOrderCode").textContent = payload.orderCode;
      }
      const endpoint = CFG.proxyEndpoint || DATA.bookingWebhookUrl || "";
      if (endpoint && endpoint.startsWith("https://")) {
        fetch(endpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "order", ...payload })
        }).catch(() => {});
      }
    },
    switchFunnel: switchSalesFunnel
  };

  /* ==========================================================================
     TRỢ LÝ BÁN HÀNG AI LAI 2 TẦNG (Tầng 1 cục bộ 0đ + Tầng 2 Proxy Ẩn)
     ========================================================================== */
  function appendAiMessage(role, text, preset = null) {
    const box = $("#aiMessagesBox");
    if (!box) return;
    const div = document.createElement("div");
    div.className = `ai-msg ${role}`;
    div.textContent = text;

    if (role === "bot" && preset && preset.label) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ai-apply-preset-btn";
      btn.textContent = preset.label;
      btn.addEventListener("click", () => applyAiPreset(preset));
      div.appendChild(document.createElement("br"));
      div.appendChild(btn);
    }

    box.appendChild(div);
    if (role === "bot") {
      box.scrollTop = Math.max(0, div.offsetTop - 10);
    } else {
      box.scrollTop = box.scrollHeight;
    }
  }

  function applyAiPreset(preset) {
    if (preset.funnel) switchSalesFunnel(preset.funnel, true);
    if (preset.itemId) {
      const btn = document.querySelector(`[data-add-cart="${preset.itemId}"], [data-select-feast="${preset.itemId}"], [data-add-item="${preset.itemId}"]`);
      if (btn) btn.click();
    }
    if (preset.zoneKeyword) {
      const zSel = $("#bookZone");
      if (zSel) {
        const opt = Array.from(zSel.options).find((o) => o.value.includes(preset.zoneKeyword));
        if (opt) zSel.value = opt.value;
      }
    }
    if (preset.note) {
      const noteEl = $("#bookNote");
      if (noteEl && !noteEl.value.includes(preset.note)) {
        const cur = noteEl.value.trim();
        noteEl.value = cur ? `${cur}; ${preset.note}` : preset.note;
      }
    }
    closeAiPanel();
    $("#bookingSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    $("#bookName")?.focus();
    trackEvent("ai_apply_preset", preset.funnel || "general");
  }

  function matchLocalIntent(question) {
    const q = normVi(question);
    const intents = AI.intents || [];
    let best = null;
    let bestScore = 0;
    for (const intent of intents) {
      let score = 0;
      for (const kw of intent.keywords || []) {
        if (q.includes(kw)) score += kw.length >= 6 ? 2 : 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = intent;
      }
    }
    return best;
  }

  async function askAiConcierge(rawQuestion, forcedIntentId = "") {
    const maxChars = CFG.maxAiQuestionChars || 300;
    const maxTurns = CFG.maxAiTurnsPerSession || 12;
    const q = String(rawQuestion || "").trim().slice(0, maxChars);
    if (!q) return;

    appendAiMessage("user", q);
    trackEvent("ai_ask", forcedIntentId || q.slice(0, 40));

    // Nếu là nút bấm nhanh (Tầng 1 — 0đ, tức thì < 50ms)
    if (forcedIntentId) {
      const exact = (AI.intents || []).find((x) => x.id === forcedIntentId);
      if (exact) {
        appendAiMessage("bot", exact.reply, exact.preset || null);
        return;
      }
    }

    // Kiểm tra giới hạn lượt hỏi chống spam
    if (aiSessionTurns >= maxTurns) {
      appendAiMessage(
        "bot",
        "Dạ, để Ms. Thạo tư vấn sâu hơn theo đúng nhu cầu của đoàn mình, anh/chị nhắn trực tiếp Zalo 0933.286.133 hoặc bấm nút bên dưới để điền phiếu giữ bàn nhé ạ!",
        { label: "🪷 Mở phiếu giữ bàn nhanh", funnel: "buffet" }
      );
      return;
    }
    aiSessionTurns++;

    // Tầng 2: Thử gọi Trạm Trung Chuyển Proxy Ẩn (nếu đã cấu hình proxyEndpoint hoặc localhost giả lập)
    const endpoint = CFG.proxyEndpoint || (window.__LPN_LOCAL_AI_PROXY || "");
    if (endpoint && (endpoint.startsWith("https://") || endpoint.startsWith("http://127.0.0.1"))) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "chat", message: q })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && data.reply) {
            const matched = matchLocalIntent(q);
            appendAiMessage("bot", data.reply, matched?.preset || null);
            return;
          }
        }
      } catch {
        /* Tự hạ êm về Tầng 1, tuyệt đối không báo lỗi trước mặt khách */
      }
    }

    // Dự phòng tức thì Tầng 1 (Khớp từ khóa thông minh không dấu)
    const matched = matchLocalIntent(q);
    if (matched) {
      appendAiMessage("bot", matched.reply, matched.preset || null);
      return;
    }

    appendAiMessage(
      "bot",
      "Dạ em đã ghi nhận câu hỏi của quý khách! Để bếp trưởng và Ms. Thạo tư vấn chính xác nhất theo nhu cầu riêng, quý khách có thể bấm giữ bàn hoặc gọi/nhắn Zalo 0933.286.133 ạ.",
      { label: "🪷 Điền phiếu giữ bàn & nhận tư vấn", funnel: "buffet" }
    );
  }

  function openAiPanel() {
    const panel = $("#aiConciergePanel");
    if (!panel) return;
    panel.hidden = false;
    panel.setAttribute("aria-hidden", "false");
    $("#aiChatInput")?.focus();
    trackEvent("ai_open", "concierge");
  }

  function closeAiPanel() {
    const panel = $("#aiConciergePanel");
    if (!panel) return;
    panel.hidden = true;
    panel.setAttribute("aria-hidden", "true");
  }

  function initAiConcierge() {
    const chipsBox = $("#aiQuickChips");
    const msgBox = $("#aiMessagesBox");
    if (msgBox && AI.welcome) {
      appendAiMessage("bot", AI.welcome);
    }
    if (chipsBox && Array.isArray(AI.quickQuestions)) {
      chipsBox.innerHTML = AI.quickQuestions
        .map((q) => `<button type="button" class="ai-q-chip" data-ai-qid="${esc(q.id)}">${esc(q.label)}</button>`)
        .join("");

      chipsBox.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-ai-qid]");
        if (!chip) return;
        askAiConcierge(chip.textContent.trim(), chip.dataset.aiQid);
      });
    }

    $("#aiConciergeTrigger")?.addEventListener("click", () => {
      const panel = $("#aiConciergePanel");
      if (panel?.hidden) openAiPanel();
      else closeAiPanel();
    });
    $("#btnCloseAiPanel")?.addEventListener("click", closeAiPanel);

    $("#aiChatForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = $("#aiChatInput");
      if (!inp) return;
      const val = inp.value.trim();
      if (!val) return;
      inp.value = "";
      askAiConcierge(val);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAiPanel();
    });
  }

  /* ── Khởi chạy Mô-đun Chốt Đơn ── */
  function init() {
    const eb = $("#earlyBirdRibbonText");
    if (eb && CFG.earlyBirdRibbon) eb.textContent = CFG.earlyBirdRibbon;

    $$("#salesFunnelTabs [data-funnel]").forEach((btn) => {
      btn.addEventListener("click", () => switchSalesFunnel(btn.dataset.funnel));
    });

    switchSalesFunnel("buffet", true);
    renderRecentOrders();
    initAiConcierge();

    // Ghi nhận đo lường phễu ẩn khi khách bấm nút Gọi hoặc Zalo
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href^='tel:'], a[href*='zalo.me']");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      trackEvent(href.startsWith("tel:") ? "click_call" : "click_zalo", href);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
