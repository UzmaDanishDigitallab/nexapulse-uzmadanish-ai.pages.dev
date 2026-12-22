const WEB3FORMS_KEY = "1d970a28-244f-47ce-86f9-974c1177577a";
const UPI_ID = "digitalailab@nyes";
const PAYEE_NAME = "UzmaDanish Digital AI Lab";

function buildUpiUrl(amount, note) {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: PAYEE_NAME,
    am: String(amount),
    cu: "INR",
    tn: note
  });
  return `upi://pay?${params.toString()}`;
}

function injectModal() {
  if (document.getElementById("payModal")) return;
  const div = document.createElement("div");
  div.id = "payModal";
  div.className = "modal";
  div.setAttribute("role", "dialog");
  div.setAttribute("aria-modal", "true");
  div.setAttribute("aria-labelledby", "modalTitle");
  div.innerHTML = `
    <div class="modal-box">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h3 id="modalTitle" style="margin:0;">Checkout</h3>
        <button class="btn btn-ghost" onclick="closePayModal()">✕</button>
      </div>
      <div class="danger-box" style="margin:12px 0;">
        <strong>⚠ Safety First:</strong> <strong>Do NOT use Public Wi-Fi</strong> during payment. Verify payee name <strong>${PAYEE_NAME}</strong> before entering your UPI PIN.
      </div>
      <div style="display:flex; gap:14px; align-items:center; flex-wrap:wrap;">
        <img id="upiQrImg" alt="UPI QR Code" width="132" height="132" style="border-radius:12px; background:#fff; padding:6px;" />
        <div style="flex:1; min-width:200px;">
          <div style="font-size:12px; color:var(--muted);">UPI ID</div>
          <div style="display:flex; gap:8px; align-items:center; margin:4px 0 10px;">
            <strong style="color:var(--gold);">${UPI_ID}</strong>
            <button type="button" class="btn btn-ghost" style="padding:6px 10px; font-size:12px;" onclick="copyUpi(this)">Copy</button>
          </div>
          <a id="upiGenericLink" class="btn btn-gold" style="width:100%;">Pay via Any UPI App →</a>
        </div>
      </div>
      <div class="app-grid">
        <a id="gpayLink" class="btn btn-ghost" style="font-size:12px;">GPay</a>
        <a id="phonepeLink" class="btn btn-ghost" style="font-size:12px;">PhonePe</a>
        <a id="paytmLink" class="btn btn-ghost" style="font-size:12px;">Paytm</a>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; font-size:12px;">
        <a href="https://payhip.com/UzmaDanishDigitalAILabs" target="_blank" rel="sponsored noopener noreferrer" class="btn btn-cyan" style="padding:7px 10px;">Payhip</a>
        <a href="https://uzmadanishailabs.gumroad.com/" target="_blank" rel="sponsored noopener noreferrer" class="btn btn-cyan" style="padding:7px 10px;">Gumroad</a>
        <a href="https://www.amazon.in/stores/Uzma-Danish/author/B0HGR92DZK" target="_blank" rel="sponsored noopener noreferrer" class="btn btn-cyan" style="padding:7px 10px;">Amazon</a>
        <a href="https://play.google.com/store/books/details?id=dZwEEgAAQBAJ" target="_blank" rel="sponsored noopener noreferrer" class="btn btn-cyan" style="padding:7px 10px;">Play Books</a>
      </div>
      <form id="orderForm">
        <input type="hidden" name="access_key" value="${WEB3FORMS_KEY}" />
        <input type="hidden" name="subject" value="New Direct UPI E-Book Order — UzmaDanish Lab" />
        <input type="checkbox" name="botcheck" style="display:none;" tabindex="-1" autocomplete="off" />
        <input type="hidden" id="orderItem" name="book_or_bundle" />
        <input type="hidden" id="orderAmount" name="amount_inr" />
        <input class="field" type="text" name="name" placeholder="Your Full Name" required />
        <input class="field" type="text" name="email_or_whatsapp" placeholder="Email Address OR WhatsApp Number (for delivery)" required />
        <input class="field" type="text" name="utr_number" placeholder="12-Digit UPI UTR / Transaction Ref" required />
        <button type="submit" class="btn btn-gold" style="width:100%;">Submit Order &amp; Request Delivery</button>
        <div id="orderStatus" style="margin-top:10px; font-size:13px;"></div>
      </form>
    </div>
  `;
  document.body.appendChild(div);

  document.getElementById("orderForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("orderStatus");
    status.textContent = "Submitting order...";
    const data = Object.fromEntries(new FormData(e.target).entries());
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (json.success) {
        status.style.color = "#e0b35a";
        status.textContent = "Order received! Verify credit in your UPI app, then deliver within 15–30 mins.";
        e.target.reset();
      } else {
        throw new Error(json.message || "Submission failed");
      }
    } catch (err) {
      status.style.color = "#f87171";
      status.textContent = "Could not send automatically. Please retry or check connection.";
    }
  });
}

function openPayModal(title, amount) {
  injectModal();
  const upiUrl = buildUpiUrl(amount, title);
  const query = upiUrl.replace("upi://pay?", "");
  document.getElementById("modalTitle").textContent = `${title} — ₹${amount}`;
  document.getElementById("orderItem").value = title;
  document.getElementById("orderAmount").value = amount;
  document.getElementById("upiGenericLink").href = upiUrl;
  document.getElementById("gpayLink").href = `tez://upi/pay?${query}`;
  document.getElementById("phonepeLink").href = `phonepe://pay?${query}`;
  document.getElementById("paytmLink").href = `paytmmp://pay?${query}`;
  document.getElementById("upiQrImg").src =
    `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(upiUrl)}`;
  document.getElementById("payModal").classList.add("open");
}

function closePayModal() {
  document.getElementById("payModal")?.classList.remove("open");
}

function copyUpi(btn) {
  navigator.clipboard?.writeText(UPI_ID).then(() => {
    if (!btn) return;
    btn.textContent = "Copied ✓";
    setTimeout(() => (btn.textContent = "Copy"), 1500);
  });
}

function calcROI() {
  const inv = parseFloat(document.getElementById("calcInvest")?.value || 0);
  const entry = parseFloat(document.getElementById("calcEntry")?.value || 0);
  const exit = parseFloat(document.getElementById("calcExit")?.value || 0);
  const out = document.getElementById("calcOutput");
  if (!out) return;
  if (inv <= 0 || entry <= 0 || exit <= 0) { out.textContent = "Enter valid positive numbers."; return; }
  const finalVal = (inv / entry) * exit;
  const pnl = finalVal - inv;
  const roi = (pnl / inv) * 100;
  out.textContent = `Final: $${finalVal.toFixed(2)} | P/L: ${pnl >= 0 ? "+" : ""}$${pnl.toFixed(2)} (${roi >= 0 ? "+" : ""}${roi.toFixed(2)}%)`;
}

async function loadCryptoTicker() {
  const el = document.getElementById("livePrices");
  if (!el) return;
  const cacheKey = "ud_crypto_cache_v1";
  const cached = localStorage.getItem(cacheKey);
  if (cached) el.textContent = cached;
  try {
    const r = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,solana,binancecoin,ethereum&vs_currencies=usd");
    if (!r.ok) return;
    const d = await r.json();
    const txt = `💎 BTC $${d.bitcoin.usd} • SOL $${d.solana.usd} • BNB $${d.binancecoin.usd} • ETH $${d.ethereum.usd}`;
    el.textContent = txt;
    localStorage.setItem(cacheKey, txt);
  } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  loadCryptoTicker();
  calcROI();
});

function toggleNav() {
  const nav = document.getElementById("mainNav");
  const btn = document.querySelector(".nav-toggle");
  if (!nav) return;
  const open = nav.classList.toggle("open");
  btn?.setAttribute("aria-expanded", open ? "true" : "false");
}

function calcPositionSize() {
  const cap = parseFloat(document.getElementById("riskCap")?.value || 0);
  const pct = parseFloat(document.getElementById("riskPct")?.value || 0);
  const slPct = parseFloat(document.getElementById("slPct")?.value || 0);
  const out = document.getElementById("posOutput");
  if (!out) return;
  if (cap <= 0 || pct <= 0 || slPct <= 0) {
    out.textContent = "Enter valid positive values.";
    return;
  }
  const maxLoss = cap * (pct / 100);
  const posSize = maxLoss / (slPct / 100);
  out.textContent = `Max Loss: $${maxLoss.toFixed(2)} | Recommended Position Size: $${posSize.toFixed(2)}`;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePayModal();
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-share]");
  if (!btn) return;
  const data = { title: document.title, url: location.href };
  if (navigator.share) {
    navigator.share(data).catch(() => {});
  } else {
    navigator.clipboard?.writeText(location.href).then(() => {
      btn.textContent = "Link copied ✓";
    });
  }
});

/* v7: live ticker refresh every 60s */
document.addEventListener("DOMContentLoaded", function () {
  const el = document.getElementById("livePrices");
  if (!el) return;
  const coins = [["bitcoin", "BTC"], ["solana", "SOL"], ["binancecoin", "BNB"], ["ethereum", "ETH"]];
  const fmt = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: n < 10 ? 4 : 2 });
  const key = "ud_crypto_cache_v2";
  async function refreshPrices() {
    try {
      const url = "https://api.coingecko.com/api/v3/simple/price?ids=" + coins.map(c => c[0]).join(",") + "&vs_currencies=usd";
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      const txt = coins.map(([id, sym]) => sym + " " + fmt(j[id].usd)).join(" \u2022 ");
      el.textContent = txt;
      localStorage.setItem(key, txt);
    } catch (e) {
      const cached = localStorage.getItem(key);
      if (cached) el.textContent = cached;
    }
  }
  refreshPrices();
  setInterval(refreshPrices, 60000);
});
