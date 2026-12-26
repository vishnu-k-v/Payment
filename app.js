"use strict";

const CONFIG = {
  pa: "9947138555@cnrb",
  pn: "Vinod K V Chikitsa Sahaya Committee",
  cu: "INR",
  returnDelayMs: 1500
};

const params = new URLSearchParams(window.location.search);

const elements = {
  payerName: document.getElementById("payerName"),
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
  btnYes: document.getElementById("btnYes"),
  btnNo: document.getElementById("btnNo"),
  btnDone: document.getElementById("btnDone")
};

let paymentStartedAt = 0;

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

function buildQueryString() {
  const upiParams = new URLSearchParams();
  upiParams.set("pa", getPayeeId());
  upiParams.set("pn", getPayeeName());

  if (elements.amountInput.value && Number(elements.amountInput.value) > 0) {
    upiParams.set("am", Number(elements.amountInput.value).toFixed(2));
  }

  upiParams.set("cu", CONFIG.cu);

  const name = elements.payerName.value.trim();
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

function markPaymentStarted() {
  paymentStartedAt = Date.now();
}

function maybeShowConfirm() {
  if (!paymentStartedAt) return;
  if (Date.now() - paymentStartedAt < CONFIG.returnDelayMs) return;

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

function init() {
  if (params.get("name")) elements.payerName.value = params.get("name");
  elements.amountInput.value = params.get("am") || "";
  elements.upiIdText.textContent = getPayeeId();

  elements.presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      elements.amountInput.value = btn.dataset.amount;
      updateUI();
    });
  });

  elements.payerName.addEventListener("input", updateUI);
  elements.amountInput.addEventListener("input", updateUI);
  elements.copyBtn.addEventListener("click", copyUpiId);

  elements.qrToggle.addEventListener("click", () => {
    const isOpen = elements.qrPanel.classList.toggle("open");
    elements.qrToggle.textContent = isOpen
      ? "Hide QR code"
      : "Paying from another device? Show QR code";
  });

  const payTriggers = [
    elements.genericUpiBtn,
    elements.gpayBtn,
    elements.phonepeBtn,
    elements.paytmBtn,
    elements.bhimBtn
  ];

  payTriggers.forEach((el) => el.addEventListener("click", markPaymentStarted));

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") maybeShowConfirm();
  });
  window.addEventListener("focus", maybeShowConfirm);

  elements.btnYes.addEventListener("click", () => {
    elements.confirmAsk.classList.add("hidden");
    elements.confirmThanks.classList.remove("hidden");
  });

  elements.btnNo.addEventListener("click", () => {
    elements.confirmBackdrop.classList.remove("open");
  });

  elements.btnDone.addEventListener("click", () => {
    elements.confirmBackdrop.classList.remove("open");
  });

  updateUI();
}

init();
