"use strict";

const CONFIG = {
  pa: "9947138555@cnrb",
  pn: "Vinod K V Chikitsa Sahaya Committee",
  cu: "INR",
  returnDelayMs: 1500,
  // Paste your Google Apps Script Web App URL here to save payments to Google Sheets
  logEndpoint: "https://script.google.com/macros/s/AKfycbyDb0O_oJU96Voz3C1oWASXTNSfziIaDPNo9TGK97Y1_F5NbSf-stifyVc_dV9LO2ag/exec",
  shareUrl: "https://support-vinod.vercel.app/",
  storageKey: "vinod_donor_name"
};

const I18N = {
  en: {
    langBtn: "മലയാളം",
    viewPoster: "View appeal poster",
    nameLabel: "Your name",
    namePlaceholder: "Enter your name",
    anonLabel: "Donate anonymously",
    noNameEntered: "No name entered",
    enterNameBtn: "Enter name",
    continueAnonBtn: "Continue anonymously",
    appsLabel: "Or open directly on iPhone / Android",
    qrOpen: "Paying from another device? Show QR code",
    qrClose: "Hide QR code",
    scanHint: "Scan with any UPI app",
    bankToggleOpen: "Prefer bank transfer? View Account & IFSC",
    bankToggleClose: "Hide bank details",
    shareBtn: "Share on WhatsApp",
    openingApp: "Opening app..."
  },
  ml: {
    langBtn: "EN",
    viewPoster: "അഭ്യർത്ഥന പോസ്റ്റർ കാണുക",
    nameLabel: "നിങ്ങളുടെ പേര്",
    namePlaceholder: "പേര് നൽകുക",
    anonLabel: "പേര് വെളിപ്പെടുത്താതെ നൽകുക",
    noNameEntered: "പേര് നൽകിയിട്ടില്ല",
    enterNameBtn: "പേര് നൽകുക",
    continueAnonBtn: "പേര് കൂടാതെ തുടരുക",
    appsLabel: "അല്ലെങ്കിൽ ആപ്പ് തിരഞ്ഞെടുക്കുക",
    qrOpen: "മറ്റൊരു ഫോണിൽ നിന്നോ? QR കോഡ് കാണുക",
    qrClose: "QR കോഡ് മറയ്ക്കുക",
    scanHint: "ഏതെങ്കിലും UPI ആപ്പ് ഉപയോഗിച്ച് സ്കാൻ ചെയ്യുക",
    bankToggleOpen: "ബാങ്ക് അക്കൗണ്ട് & IFSC കാണുക",
    bankToggleClose: "ബാങ്ക് വിവരങ്ങൾ മറയ്ക്കുക",
    shareBtn: "WhatsApp-ൽ ഷെയർ ചെയ്യുക",
    openingApp: "ആപ്പ് തുറക്കുന്നു..."
  }
};

let currentLang = "en";

const params = new URLSearchParams(window.location.search);

const elements = {
  payerName: document.getElementById("payerName"),
  anonCheck: document.getElementById("anonCheck"),
  nameNudge: document.getElementById("nameNudge"),
  nudgeEnterName: document.getElementById("nudgeEnterName"),
  nudgeContinueAnon: document.getElementById("nudgeContinueAnon"),
  amountInput: document.getElementById("amountInput"),
  genericUpiBtn: document.getElementById("genericUpiBtn"),
  gpayBtn: document.getElementById("gpayBtn"),
  phonepeBtn: document.getElementById("phonepeBtn"),
  paytmBtn: document.getElementById("paytmBtn"),
  bhimBtn: document.getElementById("bhimBtn"),
  presetButtons: document.querySelectorAll(".preset-btn"),
  copyBtn: document.getElementById("copyBtn"),
  upiIdText: document.getElementById("upiIdText"),
  qrToggle: document.getElementById("qrToggle"),
  qrPanel: document.getElementById("qrPanel"),
  qrImage: document.getElementById("qrImage"),
  confirmBackdrop: document.getElementById("confirmBackdrop"),
  confirmAsk: document.getElementById("confirmAsk"),
  confirmThanks: document.getElementById("confirmThanks"),
  confirmText: document.getElementById("confirmText"),
  thanksText: document.getElementById("thanksText"),
  lateNameWrap: document.getElementById("lateNameWrap"),
  lateNameInput: document.getElementById("lateNameInput"),
  btnSaveLateName: document.getElementById("btnSaveLateName"),
  btnYes: document.getElementById("btnYes"),
  btnNo: document.getElementById("btnNo"),
  btnDone: document.getElementById("btnDone"),
  langToggle: document.getElementById("langToggle"),
  bankToggle: document.getElementById("bankToggle"),
  bankPanel: document.getElementById("bankPanel"),
  bankCopyBtns: document.querySelectorAll(".bank-copy"),
  sharePageBtn: document.getElementById("sharePageBtn"),
  shareThanksBtn: document.getElementById("shareThanksBtn")
};

let paymentStartedAt = 0;
let selectedApp = "";
let amountType = "Custom";
let lastAttemptId = "";
let lastTimeInAppSec = 0;
let pendingPayHref = "";
let isOpeningApp = false;
let openingResetTimer = null;

function getPayeeId() {
  return params.get("pa") || CONFIG.pa;
}

function getPayeeName() {
  return params.get("pn") || CONFIG.pn;
}

function fitAmountWidth() {
  const len = Math.max((elements.amountInput.value || "0").length, 1);
  elements.amountInput.style.width = `${Math.min(len + 0.6, 8.5)}ch`;
}

function syncPresetActiveState() {
  const current = String(Number(elements.amountInput.value));
  elements.presetButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.amount === current);
  });
}

function formatINR(value) {
  const num = Number(value);
  if (!num || num <= 0) return "";
  return `₹${num.toLocaleString("en-IN")}`;
}

function getEffectiveName() {
  if (elements.anonCheck.checked) return "";
  return elements.payerName.value.trim();
}

function buildQueryString() {
  const upiParams = new URLSearchParams();
  upiParams.set("pa", getPayeeId());
  upiParams.set("pn", getPayeeName());

  if (elements.amountInput.value && Number(elements.amountInput.value) > 0) {
    upiParams.set("am", Number(elements.amountInput.value).toFixed(2));
  }

  upiParams.set("cu", CONFIG.cu);

  const name = getEffectiveName();
  if (name) upiParams.set("tn", `Payment by ${name}`);

  return upiParams.toString();
}

function updateUI() {
  fitAmountWidth();
  syncPresetActiveState();

  const formatted = formatINR(elements.amountInput.value);
  elements.genericUpiBtn.textContent = formatted ? `Pay ${formatted}` : "Pay with UPI";

  const queryString = buildQueryString();
  const genericUpiUrl = `upi://pay?${queryString}`;

  elements.genericUpiBtn.href = genericUpiUrl;
  elements.gpayBtn.href = `tez://upi/pay?${queryString}`;
  elements.phonepeBtn.href = `phonepe://pay?${queryString}`;
  elements.paytmBtn.href = `paytmmp://pay?${queryString}`;
  elements.bhimBtn.href = `bhim://upi/pay?${queryString}`;

  elements.qrImage.src =
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(genericUpiUrl)}`;
}

async function copyUpiId() {
  const id = getPayeeId();
  try {
    await navigator.clipboard.writeText(id);
  } catch {
    const input = document.createElement("input");
    input.value = id;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
  }

  elements.upiIdText.textContent = "Copied!";
  elements.copyBtn.classList.add("copied");
  setTimeout(() => {
    elements.upiIdText.textContent = id;
    elements.copyBtn.classList.remove("copied");
  }, 1800);
}

function getDeviceInfo() {
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "Android";
  if (/iphone|ipad|ipod/i.test(ua)) return "iPhone / iOS";
  return "Desktop";
}

function logPayment(status) {
  if (!CONFIG.logEndpoint) return;

  const payload = {
    attemptId: lastAttemptId,
    timestamp: new Date().toISOString(),
    name: getEffectiveName() || "Anonymous",
    amount: elements.amountInput.value || "",
    amountType,
    app: selectedApp || "Unknown",
    status,
    timeInAppSec: lastTimeInAppSec,
    device: getDeviceInfo(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
    language: navigator.language || "",
    screen: `${window.screen.width}x${window.screen.height}`,
    referrer: document.referrer || "Direct"
  };

  fetch(CONFIG.logEndpoint, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  }).catch(() => {
    // Logging must never block the donor's thank-you flow
  });
}

function resetOpeningState() {
  isOpeningApp = false;
  if (openingResetTimer) {
    clearTimeout(openingResetTimer);
    openingResetTimer = null;
  }
  [
    elements.genericUpiBtn,
    elements.gpayBtn,
    elements.phonepeBtn,
    elements.paytmBtn,
    elements.bhimBtn
  ].forEach((el) => el.classList.remove("is-opening"));

  const formatted = formatINR(elements.amountInput.value);
  elements.genericUpiBtn.textContent = formatted ? `Pay ${formatted}` : "Pay with UPI";
}

function markPaymentStarted(appName) {
  selectedApp = appName;
  paymentStartedAt = Date.now();
  lastAttemptId = Math.random().toString(36).slice(2, 8).toUpperCase();
  lastTimeInAppSec = 0;

  isOpeningApp = true;
  elements.genericUpiBtn.textContent = I18N[currentLang].openingApp;
  [
    elements.genericUpiBtn,
    elements.gpayBtn,
    elements.phonepeBtn,
    elements.paytmBtn,
    elements.bhimBtn
  ].forEach((el) => el.classList.add("is-opening"));

  if (openingResetTimer) clearTimeout(openingResetTimer);
  openingResetTimer = setTimeout(resetOpeningState, 2500);
}

function maybeShowConfirm() {
  if (!paymentStartedAt) return;
  const elapsedMs = Date.now() - paymentStartedAt;
  if (elapsedMs < CONFIG.returnDelayMs) return;

  resetOpeningState();
  lastTimeInAppSec = Math.round(elapsedMs / 1000);

  const amt = formatINR(elements.amountInput.value);
  elements.confirmText.textContent = amt
    ? `Please confirm whether your payment of ${amt} went through in your UPI app.`
    : "Please confirm whether your donation went through in your UPI app.";
  elements.thanksText.textContent = amt
    ? `Thank you for your generous donation of ${amt} to ${CONFIG.pn}.`
    : `Your support for ${CONFIG.pn} means a lot.`;

  elements.confirmAsk.classList.remove("hidden");
  elements.confirmThanks.classList.add("hidden");
  elements.confirmBackdrop.classList.add("open");
  paymentStartedAt = 0;
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  elements.langToggle.textContent = dict.langBtn;
  elements.payerName.placeholder = dict.namePlaceholder;
  elements.lateNameInput.placeholder = dict.namePlaceholder;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  elements.qrToggle.textContent = elements.qrPanel.classList.contains("open")
    ? dict.qrClose
    : dict.qrOpen;
  elements.bankToggle.textContent = elements.bankPanel.classList.contains("open")
    ? dict.bankToggleClose
    : dict.bankToggleOpen;
}

function init() {
  const savedName = localStorage.getItem(CONFIG.storageKey) || "";
  if (params.get("name")) {
    elements.payerName.value = params.get("name");
  } else if (savedName) {
    elements.payerName.value = savedName;
  }
  elements.amountInput.value = params.get("am") || "";
  elements.upiIdText.textContent = getPayeeId();

  const shareText = encodeURIComponent(
    `Support Vinod K V Chikitsa Sahaya Committee. Tap to donate securely via any UPI app:\n${CONFIG.shareUrl}`
  );
  const waShareHref = `https://wa.me/?text=${shareText}`;
  elements.sharePageBtn.href = waShareHref;
  elements.shareThanksBtn.href = waShareHref;

  elements.langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ml" : "en");
  });

  elements.bankToggle.addEventListener("click", () => {
    const isOpen = elements.bankPanel.classList.toggle("open");
    elements.bankToggle.textContent = isOpen
      ? I18N[currentLang].bankToggleClose
      : I18N[currentLang].bankToggleOpen;
  });

  elements.bankCopyBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const input = document.createElement("input");
        input.value = value;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = value;
        btn.classList.remove("copied");
      }, 1500);
    });
  });

  elements.presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      elements.amountInput.value = btn.dataset.amount;
      amountType = "Preset";
      updateUI();
    });
  });

  elements.payerName.addEventListener("input", () => {
    elements.nameNudge.classList.add("hidden");
    elements.payerName.classList.remove("highlight");
    const val = elements.payerName.value.trim();
    if (val) {
      localStorage.setItem(CONFIG.storageKey, val);
    } else {
      localStorage.removeItem(CONFIG.storageKey);
    }
    updateUI();
  });

  elements.anonCheck.addEventListener("change", () => {
    const isAnon = elements.anonCheck.checked;
    elements.payerName.disabled = isAnon;
    elements.nameNudge.classList.add("hidden");
    elements.payerName.classList.remove("highlight");
    updateUI();
  });

  elements.nudgeEnterName.addEventListener("click", () => {
    elements.nameNudge.classList.add("hidden");
    elements.payerName.focus();
  });

  elements.nudgeContinueAnon.addEventListener("click", () => {
    elements.anonCheck.checked = true;
    elements.payerName.disabled = true;
    elements.nameNudge.classList.add("hidden");
    elements.payerName.classList.remove("highlight");
    updateUI();
    markPaymentStarted(selectedApp || "UPI Chooser");
  });

  elements.amountInput.addEventListener("input", () => {
    amountType = "Custom";
    updateUI();
  });
  elements.copyBtn.addEventListener("click", copyUpiId);

  elements.qrToggle.addEventListener("click", () => {
    const isOpen = elements.qrPanel.classList.toggle("open");
    elements.qrToggle.textContent = isOpen
      ? "Hide QR code"
      : "Paying from another device? Show QR code";
  });

  const payTriggers = [
    { el: elements.genericUpiBtn, name: "UPI Chooser" },
    { el: elements.gpayBtn, name: "GPay" },
    { el: elements.phonepeBtn, name: "PhonePe" },
    { el: elements.paytmBtn, name: "Paytm" },
    { el: elements.bhimBtn, name: "BHIM" }
  ];

  payTriggers.forEach(({ el, name }) => {
    el.addEventListener("click", (e) => {
      if (isOpeningApp) {
        e.preventDefault();
        return;
      }
      if (!elements.anonCheck.checked && !elements.payerName.value.trim()) {
        e.preventDefault();
        selectedApp = name;
        pendingPayHref = el.href;
        elements.nudgeContinueAnon.href = pendingPayHref;
        elements.nameNudge.classList.remove("hidden");
        elements.payerName.classList.add("highlight");
        elements.payerName.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      markPaymentStarted(name);
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") maybeShowConfirm();
  });
  window.addEventListener("focus", maybeShowConfirm);

  elements.btnYes.addEventListener("click", () => {
    logPayment("Paid (User Confirmed)");
    elements.confirmAsk.classList.add("hidden");
    elements.confirmThanks.classList.remove("hidden");

    const needsLateName = !elements.anonCheck.checked && !elements.payerName.value.trim();
    elements.lateNameWrap.classList.toggle("hidden", !needsLateName);
    if (needsLateName) elements.lateNameInput.value = "";
  });

  elements.btnSaveLateName.addEventListener("click", () => {
    const lateName = elements.lateNameInput.value.trim();
    if (!lateName) return;
    elements.payerName.value = lateName;
    logPayment("Paid (Name Added After)");
    elements.lateNameWrap.classList.add("hidden");
  });

  elements.btnNo.addEventListener("click", () => {
    logPayment("Not Completed");
    elements.confirmBackdrop.classList.remove("open");
  });

  elements.btnDone.addEventListener("click", () => {
    elements.confirmBackdrop.classList.remove("open");
  });

  updateUI();
}

init();
