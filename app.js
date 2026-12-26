"use strict";

const CONFIG = {
  pa: "9947138555@cnrb",
  pn: "Vinod K V Chikitsa Sahaya Committee",
  cu: "INR",
  returnDelayMs: 1500,
  logEndpoint: "https://script.google.com/macros/s/AKfycbzjqlD09ya8EPePrHTLkjSDNUbQ7TgBvNbfVI44HWWc9kTjbCgHjfm-G8qdq5Gd5hzo/exec",
  shareUrl: "https://support-vinod.vercel.app/",
  storageKey: "vinod_donor_name"
};

const I18N = {
  en: {
    noticeTitle: "Payment Notice",
    noticeText: "Due to ongoing payment issues, please pay directly in any UPI app (GPay, PhonePe, Paytm, BHIM) by copying and pasting the UPI ID below, or use the QR code / bank transfer details.",
    directUpiLabel: "UPI ID (tap to copy & paste in your app)",
    viewAppeal: "View Appeal",
    committeeTitle: "Vinod K V Chikitsa Sahaya Committee",
    trustPill: "Verified Committee • Direct to Bank A/C",
    appealDetailsToggle: "Appeal Details",
    appealInlineBody: "Official medical relief appeal managed by the Vinod K V Chikitsa Sahaya Committee. All funds go directly to Kerala Grameen Bank A/C 40669101061789.",
    hospitalDetails: "Aster ID: 501977422 • Dr. Sudeep Vaniyath • Aster MIMS, Calicut",
    viewPosterFull: "View appeal poster →",
    enterAmountLabel: "Enter amount",
    amountError: "Please enter an amount",
    nameLabel: "Your name",
    namePlaceholder: "Full name",
    anonLabel: "Donate anonymously",
    noNameEntered: "No name entered",
    enterNameBtn: "Enter name",
    continueAnonBtn: "Continue anonymously",
    payViaUpiApp: "Pay via UPI App",
    showQr: "Show QR Code",
    bankIfsc: "Bank & IFSC",
    shareBtn: "Share on WhatsApp",
    qrSheetTitle: "Scan UPI QR Code",
    scanHint: "Scan with GPay, PhonePe, Paytm, or any UPI app",
    bankSheetTitle: "Bank Transfer Details",
    posterSheetTitle: "Appeal Poster",
    chooseAppTitle: "Choose UPI App",
    fallbackTitle: "Copy UPI ID & Pay",
    fallbackSub: "Some UPI apps block direct web links. Copy the UPI ID below and paste it inside GPay, PhonePe, Paytm, or BHIM:",
    proceedToPay: "Proceed to Pay",
    donatePrefix: "Donate ",
    openingApp: "Opening app...",
    confirmTitle: "Did your payment succeed?",
    btnNo: "No, Try Again",
    btnYes: "Yes, Paid",
    recentTitle: "Recent Contributions",
    recentPrivacy: "Names hidden"
  },
  ml: {
    noticeTitle: "പേയ്‌മെന്റ് അറിയിപ്പ്",
    noticeText: "നിലവിലുള്ള പേയ്‌മെന്റ് തടസ്സങ്ങൾ കാരണം, താഴെയുള്ള UPI ID പകർത്തി ഏതെങ്കിലും UPI ആപ്പിൽ (GPay, PhonePe, Paytm, BHIM) നേരിട്ട് പേസ്റ്റ് ചെയ്ത് നൽകുക. അല്ലെങ്കിൽ QR കോഡോ ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങളോ ഉപയോഗിക്കുക.",
    directUpiLabel: "UPI ID (പകർത്താൻ ടാപ്പ് ചെയ്യുക)",
    viewAppeal: "അഭ്യർത്ഥന കാണുക",
    committeeTitle: "വിനോദ് കെ വി ചികിത്സാ സഹായ സമിതി",
    trustPill: "അംഗീകൃത സമിതി • നേരിട്ട് ബാങ്ക് അക്കൗണ്ടിലേക്ക്",
    appealDetailsToggle: "അഭ്യർത്ഥന വിവരങ്ങൾ",
    appealInlineBody: "വിനോദ് കെ വി ചികിത്സാ സഹായ സമിതിയുടെ ഔദ്യോഗിക അഭ്യർത്ഥന. എല്ലാ സംഭാവനകളും നേരിട്ട് കേരള ഗ്രാമീൺ ബാങ്ക് അക്കൗണ്ട് 40669101061789-ലേക്ക് എത്തുന്നു.",
    hospitalDetails: "ആസ്റ്റർ ഐ.ഡി: 501977422 • ഡോ. സുദീപ് വാണിയത്ത് • ആസ്റ്റർ മിംസ്, കോഴിക്കോട്",
    viewPosterFull: "അഭ്യർത്ഥന പോസ്റ്റർ കാണുക →",
    enterAmountLabel: "തുക നൽകുക",
    amountError: "ദയവായി തുക നൽകുക",
    nameLabel: "നിങ്ങളുടെ പേര്",
    namePlaceholder: "മുഴുവൻ പേര്",
    anonLabel: "പേര് വെളിപ്പെടുത്താതെ സഹായിക്കുക",
    noNameEntered: "പേര് നൽകിയിട്ടില്ല",
    enterNameBtn: "പേര് നൽകുക",
    continueAnonBtn: "പേര് കൂടാതെ തുടരുക",
    payViaUpiApp: "യു.പി.ഐ ആപ്പ് വഴി നൽകുക",
    showQr: "QR കോഡ് കാണുക",
    bankIfsc: "ബാങ്ക് & IFSC",
    shareBtn: "വാട്സാപ്പിൽ പങ്കിടുക",
    qrSheetTitle: "UPI QR കോഡ് സ്കാൻ ചെയ്യുക",
    scanHint: "ഏതെങ്കിലും UPI ആപ്പ് ഉപയോഗിച്ച് സ്കാൻ ചെയ്യുക",
    bankSheetTitle: "ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങൾ",
    posterSheetTitle: "അഭ്യർത്ഥന പോസ്റ്റർ",
    chooseAppTitle: "UPI ആപ്പ് തിരഞ്ഞെടുക്കുക",
    fallbackTitle: "UPI ID പകർത്തി നൽകുക",
    fallbackSub: "ചില ആപ്പുകൾ നേരിട്ടുള്ള ലിങ്കുകൾ തടയാറുണ്ട്. താഴെയുള്ള UPI ID പകർത്തി GPay, PhonePe, Paytm അല്ലെങ്കിൽ BHIM-ൽ പേസ്റ്റ് ചെയ്ത് നൽകുക:",
    proceedToPay: "പേയ്‌മെന്റ് തുടരുക",
    donatePrefix: "സംഭാവന ചെയ്യുക ",
    openingApp: "ആപ്പ് തുറക്കുന്നു...",
    confirmTitle: "പേയ്‌മെന്റ് വിജയകരമായോ?",
    btnNo: "ഇല്ല, വീണ്ടും ശ്രമിക്കുക",
    btnYes: "അതെ, നൽകി",
    recentTitle: "സമീപകാല സംഭാവനകൾ",
    recentPrivacy: "പേരുകൾ മറച്ചിരിക്കുന്നു"
  }
};

let currentLang = "en";
let paymentStartedAt = 0;
let selectedApp = "";
let amountType = "Custom";
let lastAttemptId = "";
let lastTimeInAppSec = 0;
let isOpeningApp = false;
let openingResetTimer = null;
let toastTimer = null;

const params = new URLSearchParams(window.location.search);

const el = {
  langEnBtn: document.getElementById("langEnBtn"),
  langMlBtn: document.getElementById("langMlBtn"),
  copyBtn: document.getElementById("copyBtn"),
  upiIdText: document.getElementById("upiIdText"),
  appealToggleBtn: document.getElementById("appealToggleBtn"),
  appealDetailsPanel: document.getElementById("appealDetailsPanel"),
  inlinePosterBtn: document.getElementById("inlinePosterBtn"),
  amountInput: document.getElementById("amountInput"),
  amountError: document.getElementById("amountError"),
  presetButtons: document.querySelectorAll(".preset-btn"),
  donorNameWrapper: document.getElementById("donorNameWrapper"),
  payerName: document.getElementById("payerName"),
  anonCheck: document.getElementById("anonCheck"),
  nameNudge: document.getElementById("nameNudge"),
  nudgeEnterName: document.getElementById("nudgeEnterName"),
  nudgeContinueAnon: document.getElementById("nudgeContinueAnon"),
  genericUpiBtn: document.getElementById("genericUpiBtn"),
  primaryPayLabel: document.getElementById("primaryPayLabel"),
  appButtons: document.querySelectorAll(".app-btn[data-scheme]"),
  openQrSheetBtn: document.getElementById("openQrSheetBtn"),
  openBankSheetBtn: document.getElementById("openBankSheetBtn"),
  sheetBackdrop: document.getElementById("sheetBackdrop"),
  qrSheet: document.getElementById("qrSheet"),
  bankSheet: document.getElementById("bankSheet"),
  posterSheet: document.getElementById("posterSheet"),
  chooseAppSheet: document.getElementById("chooseAppSheet"),
  chooseAppGrid: document.getElementById("chooseAppGrid"),
  fallbackSheet: document.getElementById("fallbackSheet"),
  fallbackCopyBtn: document.getElementById("fallbackCopyBtn"),
  fallbackOpenAppBtn: document.getElementById("fallbackOpenAppBtn"),
  copyOpenHint: document.getElementById("copyOpenHint"),
  fallbackBankBtn: document.getElementById("fallbackBankBtn"),
  fallbackQrBtn: document.getElementById("fallbackQrBtn"),
  fallbackPaidBtn: document.getElementById("fallbackPaidBtn"),
  qrImage: document.getElementById("qrImage"),
  bankCopyBtns: document.querySelectorAll(".bank-copy"),
  sharePageBtn: document.getElementById("sharePageBtn"),
  recentCard: document.getElementById("recentCard"),
  recentToggleBtn: document.getElementById("recentToggleBtn"),
  recentList: document.getElementById("recentList"),
  confirmBackdrop: document.getElementById("confirmBackdrop"),
  confirmText: document.getElementById("confirmText"),
  btnYes: document.getElementById("btnYes"),
  btnNo: document.getElementById("btnNo"),
  toast: document.getElementById("toast")
};

function getPayeeId() {
  return params.get("pa") || CONFIG.pa;
}

function getPayeeName() {
  return params.get("pn") || CONFIG.pn;
}

function hasValidAmount() {
  return Number(el.amountInput.value) > 0;
}

function formatINR(value) {
  const num = Number(value);
  if (!num || num <= 0) return "";
  return `₹${num.toLocaleString("en-IN")}`;
}

function getEffectiveName() {
  if (el.anonCheck.checked) return "";
  return el.payerName.value.trim();
}

function fitAmountWidth() {
  const len = Math.max((el.amountInput.value || "0").length, 1);
  el.amountInput.style.width = `${Math.min(len + 0.6, 8.5)}ch`;
}

function syncPresetActiveState() {
  const current = String(Number(el.amountInput.value));
  el.presetButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.amount === current);
  });
}

function buildQueryString(includeAmount = false) {
  const parts = [
    `pa=${encodeURIComponent(getPayeeId())}`,
    `pn=${encodeURIComponent(getPayeeName())}`
  ];
  if (includeAmount && hasValidAmount()) {
    parts.push(`am=${encodeURIComponent(Number(el.amountInput.value).toFixed(2))}`);
  }
  parts.push(`cu=${encodeURIComponent(CONFIG.cu)}`);
  return parts.join("&");
}

function updateQrImage() {
  if (el.qrSheet.hidden) return;
  const genericUpiUrl = `upi://pay?${buildQueryString(true)}`;
  el.qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(genericUpiUrl)}`;
}

function updateUI() {
  fitAmountWidth();
  syncPresetActiveState();

  const valid = hasValidAmount();
  el.genericUpiBtn.classList.toggle("is-disabled", !valid);
  el.appButtons.forEach((btn) => btn.classList.toggle("is-disabled", !valid));
  if (valid) el.amountError.classList.add("hidden");

  const formatted = formatINR(el.amountInput.value);
  const dict = I18N[currentLang];
  el.primaryPayLabel.textContent = formatted ? `${dict.donatePrefix}${formatted}` : dict.proceedToPay;

  const queryString = buildQueryString();
  el.genericUpiBtn.href = `upi://pay?${queryString}`;
  el.appButtons.forEach((btn) => {
    btn.href = `${btn.dataset.scheme}?${queryString}`;
  });

  updateQrImage();
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, 2000);
}

async function copyText(text, msg) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
  }
  showToast(msg);
}

function openSheet(sheetEl) {
  el.qrSheet.hidden = true;
  el.bankSheet.hidden = true;
  el.posterSheet.hidden = true;
  if (el.chooseAppSheet) el.chooseAppSheet.hidden = true;
  if (el.fallbackSheet) el.fallbackSheet.hidden = true;
  el.sheetBackdrop.hidden = false;
  sheetEl.hidden = false;
  if (sheetEl === el.qrSheet) updateQrImage();
}

function closeSheets() {
  el.sheetBackdrop.hidden = true;
  el.qrSheet.hidden = true;
  el.bankSheet.hidden = true;
  el.posterSheet.hidden = true;
  if (el.chooseAppSheet) el.chooseAppSheet.hidden = true;
  if (el.fallbackSheet) el.fallbackSheet.hidden = true;
}

const APP_HOME_SCHEMES = {
  "GPay": "tez://",
  "PhonePe": "phonepe://",
  "Paytm": "paytmmp://",
  "BHIM": "bhim://",
  "super.money": "super://",
  "CRED": "credpay://",
  "Amazon Pay": "amazonpay://",
  "MobiKwik": "mobikwik://"
};

function openCopyAndLaunchSheet(appName) {
  selectedApp = appName || "UPI";
  copyText(getPayeeId(), `UPI ID copied: ${getPayeeId()}`);

  const amt = formatINR(el.amountInput.value);
  if (el.copyOpenHint) {
    el.copyOpenHint.textContent = currentLang === "ml"
      ? `UPI ID പകർത്തി! ${selectedApp} തുറന്ന് സെർച്ച് ബോക്സിൽ പേസ്റ്റ് ചെയ്ത് ${amt || "തുക"} നൽകുക.`
      : `UPI ID copied! Open ${selectedApp}, paste it in the search box, and pay ${amt || "your amount"}.`;
  }
  if (el.fallbackOpenAppBtn) {
    const scheme = APP_HOME_SCHEMES[selectedApp] || "";
    el.fallbackOpenAppBtn.href = scheme || "#";
    el.fallbackOpenAppBtn.textContent = currentLang === "ml"
      ? `${selectedApp} തുറക്കുക`
      : `Open ${selectedApp}`;
    el.fallbackOpenAppBtn.hidden = !scheme;
  }

  openSheet(el.fallbackSheet);
}

function openChooseAppSheet() {
  if (!el.chooseAppGrid || !el.chooseAppSheet) return;
  el.chooseAppGrid.innerHTML = "";
  el.appButtons.forEach((srcBtn) => {
    const clone = srcBtn.cloneNode(true);
    clone.removeAttribute("id");
    clone.classList.remove("is-disabled", "is-opening");
      clone.href = "#";
      clone.addEventListener("click", (e) => {
        e.preventDefault();
        openCopyAndLaunchSheet(srcBtn.dataset.app);
      });
      el.chooseAppGrid.appendChild(clone);
    });
    openSheet(el.chooseAppSheet);
  }

    function isIOS() {
      return /iphone|ipad|ipod/i.test(navigator.userAgent || "");
    }

    function getDeviceInfo() {
      const ua = navigator.userAgent || "";
      if (/android/i.test(ua)) return "Android";
      if (isIOS()) return "iPhone / iOS";
      return "Desktop";
    }

    function logPayment(status) {
      if (!CONFIG.logEndpoint) return;
      const payload = {
        attemptId: lastAttemptId,
        timestamp: new Date().toISOString(),
        name: getEffectiveName() || "Anonymous",
        amount: el.amountInput.value || "",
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
      }).catch(() => { });
    }

    function resetOpeningState() {
      isOpeningApp = false;
      if (openingResetTimer) {
        clearTimeout(openingResetTimer);
        openingResetTimer = null;
      }
      el.genericUpiBtn.classList.remove("is-opening");
      el.appButtons.forEach((btn) => btn.classList.remove("is-opening"));
      updateUI();
    }

    function markPaymentStarted(appName) {
      selectedApp = appName;
      paymentStartedAt = Date.now();
      lastAttemptId = Math.random().toString(36).slice(2, 8).toUpperCase();
      lastTimeInAppSec = 0;

      logPayment("Started");

      isOpeningApp = true;
      el.primaryPayLabel.textContent = I18N[currentLang].openingApp;
      el.genericUpiBtn.classList.add("is-opening");
      el.appButtons.forEach((btn) => btn.classList.add("is-opening"));

      if (openingResetTimer) clearTimeout(openingResetTimer);
      openingResetTimer = setTimeout(resetOpeningState, 2500);
    }

    function maybeShowConfirm() {
      if (!paymentStartedAt) return;
      const elapsedMs = Date.now() - paymentStartedAt;
      if (elapsedMs < CONFIG.returnDelayMs) return;

      resetOpeningState();
      lastTimeInAppSec = Math.round(elapsedMs / 1000);

      const amt = formatINR(el.amountInput.value);
      el.confirmText.textContent = amt
        ? `Please confirm whether your payment of ${amt} went through in your UPI app.`
        : "Please confirm whether your donation went through in your UPI app.";

      el.confirmBackdrop.classList.add("open");
      paymentStartedAt = 0;
    }

    function setLanguage(lang) {
      currentLang = lang;
      const dict = I18N[lang];
      el.payerName.placeholder = dict.namePlaceholder;
      document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.getAttribute("data-i18n");
        if (dict[key]) node.textContent = dict[key];
      });

      const isEn = lang === "en";
      el.langEnBtn.classList.toggle("active", isEn);
      el.langEnBtn.setAttribute("aria-pressed", String(isEn));
      el.langMlBtn.classList.toggle("active", !isEn);
      el.langMlBtn.setAttribute("aria-pressed", String(!isEn));
      updateUI();
    }

    function init() {
      const savedName = localStorage.getItem(CONFIG.storageKey) || "";
      el.payerName.value = params.get("name") || savedName;
      el.amountInput.value = params.get("am") || "";
      el.upiIdText.textContent = getPayeeId();

      const shareText = encodeURIComponent(
        `Support Vinod K V Chikitsa Sahaya Committee. Tap to donate securely via any UPI app:\n${CONFIG.shareUrl}`
      );
      el.sharePageBtn.href = `https://wa.me/?text=${shareText}`;

      el.langEnBtn.addEventListener("click", () => setLanguage("en"));
      el.langMlBtn.addEventListener("click", () => setLanguage("ml"));

      el.copyBtn.addEventListener("click", () => {
        const id = getPayeeId();
        copyText(id, `UPI ID copied: ${id}`);
        el.copyBtn.classList.add("copied");
        setTimeout(() => el.copyBtn.classList.remove("copied"), 1800);
      });

      if (el.recentToggleBtn) {
        el.recentToggleBtn.addEventListener("click", () => {
          const expanded = el.recentToggleBtn.getAttribute("aria-expanded") === "true";
          el.recentToggleBtn.setAttribute("aria-expanded", String(!expanded));
          el.recentList.hidden = expanded;
        });
      }

      el.openQrSheetBtn.addEventListener("click", () => openSheet(el.qrSheet));
      el.openBankSheetBtn.addEventListener("click", () => openSheet(el.bankSheet));
      if (el.appealToggleBtn) {
        el.appealToggleBtn.addEventListener("click", () => {
          const expanded = el.appealToggleBtn.getAttribute("aria-expanded") === "true";
          el.appealToggleBtn.setAttribute("aria-expanded", String(!expanded));
          el.appealDetailsPanel.hidden = expanded;
        });
      }
      if (el.inlinePosterBtn) {
        el.inlinePosterBtn.addEventListener("click", () => openSheet(el.posterSheet));
      }

      document.querySelectorAll(".close-sheet-btn").forEach((btn) => {
        btn.addEventListener("click", closeSheets);
      });
      el.sheetBackdrop.addEventListener("click", (e) => {
        if (e.target === el.sheetBackdrop) closeSheets();
      });

      el.bankCopyBtns.forEach((btn) => {
        btn.addEventListener("click", () => copyText(btn.dataset.copy, `Copied: ${btn.dataset.copy}`));
      });

      el.presetButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          el.amountInput.value = btn.dataset.amount;
          amountType = "Preset";
          updateUI();
        });
      });

      el.amountInput.addEventListener("input", () => {
        amountType = "Custom";
        updateUI();
      });

      el.payerName.addEventListener("input", () => {
        el.nameNudge.classList.add("hidden");
        el.payerName.classList.remove("highlight");
        const val = el.payerName.value.trim();
        if (val) localStorage.setItem(CONFIG.storageKey, val);
        else localStorage.removeItem(CONFIG.storageKey);
        updateUI();
      });

      el.anonCheck.addEventListener("change", () => {
        const isAnon = el.anonCheck.checked;
        el.donorNameWrapper.hidden = isAnon;
        el.payerName.disabled = isAnon;
        el.nameNudge.classList.add("hidden");
        el.payerName.classList.remove("highlight");
        updateUI();
      });

      el.nudgeEnterName.addEventListener("click", () => {
        el.nameNudge.classList.add("hidden");
        el.payerName.focus();
      });

      el.nudgeContinueAnon.addEventListener("click", () => {
        el.anonCheck.checked = true;
        el.donorNameWrapper.hidden = true;
        el.payerName.disabled = true;
        el.nameNudge.classList.add("hidden");
        updateUI();
        markPaymentStarted(selectedApp || "UPI Chooser");
      });

      const payTriggers = [
        { node: el.genericUpiBtn, name: "UPI Chooser" },
        ...Array.from(el.appButtons).map((node) => ({ node, name: node.dataset.app }))
      ];

      payTriggers.forEach(({ node, name }) => {
        node.addEventListener("click", (e) => {
          if (isOpeningApp) {
            e.preventDefault();
            return;
          }
          if (!hasValidAmount()) {
            e.preventDefault();
            el.amountError.classList.remove("hidden");
            el.amountInput.focus();
            el.amountInput.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
          }
          if (!el.anonCheck.checked && !el.payerName.value.trim()) {
            e.preventDefault();
            selectedApp = name;
            el.nudgeContinueAnon.href = node.href;
            el.nameNudge.classList.remove("hidden");
            el.payerName.classList.add("highlight");
            el.payerName.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
          }
            if (node === el.genericUpiBtn) {
              e.preventDefault();
              openChooseAppSheet();
              return;
            }
            e.preventDefault();
            openCopyAndLaunchSheet(name);
          });
      });

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") maybeShowConfirm();
      });
      window.addEventListener("focus", maybeShowConfirm);

      el.btnYes.addEventListener("click", () => {
        logPayment("Paid (User Confirmed)");
        const qs = new URLSearchParams({
          am: el.amountInput.value || "",
          name: getEffectiveName() || "Anonymous",
          app: selectedApp || "UPI",
          id: lastAttemptId || "",
          lang: currentLang
        });
        setTimeout(() => {
          window.location.href = `success.html?${qs.toString()}`;
        }, 150);
      });

      if (el.fallbackOpenAppBtn) {
        el.fallbackOpenAppBtn.addEventListener("click", () => {
          markPaymentStarted(selectedApp || "UPI");
          closeSheets();
        });
      }
      if (el.fallbackCopyBtn) {
        el.fallbackCopyBtn.addEventListener("click", () => {
          copyText(getPayeeId(), `UPI ID copied: ${getPayeeId()}`);
        });
      }
      if (el.fallbackBankBtn) {
        el.fallbackBankBtn.addEventListener("click", () => openSheet(el.bankSheet));
      }
      if (el.fallbackQrBtn) {
        el.fallbackQrBtn.addEventListener("click", () => openSheet(el.qrSheet));
      }
      if (el.fallbackPaidBtn) {
        el.fallbackPaidBtn.addEventListener("click", () => {
          closeSheets();
          logPayment("Paid (User Confirmed)");
          const qs = new URLSearchParams({
            am: el.amountInput.value || "",
            name: getEffectiveName() || "Anonymous",
            app: selectedApp || "UPI",
            id: lastAttemptId || Math.random().toString(36).slice(2, 8).toUpperCase(),
            lang: currentLang
          });
          setTimeout(() => {
            window.location.href = `success.html?${qs.toString()}`;
          }, 150);
        });
      }

      el.btnNo.addEventListener("click", () => {
        logPayment("Not Completed");
        el.confirmBackdrop.classList.remove("open");
        if (el.fallbackSheet) {
          copyText(getPayeeId(), `UPI ID copied: ${getPayeeId()}`);
          openSheet(el.fallbackSheet);
        }
      });

      updateUI();
      loadRecentContributions();
    }

    function formatRelativeTime(iso) {
      const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
      if (diffSec < 60) return "Just now";
      const mins = Math.floor(diffSec / 60);
      if (mins < 60) return `${mins}m ago`;
      const hrs = Math.floor(mins / 60);
      if (hrs < 24) return `${hrs}h ago`;
      return `${Math.floor(hrs / 24)}d ago`;
    }

    function loadRecentContributions() {
      if (!CONFIG.logEndpoint || !el.recentCard || !el.recentList) return;
      fetch(CONFIG.logEndpoint)
        .then((res) => res.json())
        .then((items) => {
          if (!Array.isArray(items) || items.length === 0) return;
          el.recentList.innerHTML = "";
          items.forEach((item) => {
            const li = document.createElement("li");
            li.className = "recent-item";

            const left = document.createElement("div");
            left.className = "recent-left";

            const nameEl = document.createElement("span");
            nameEl.className = "recent-name";
            nameEl.textContent = item.label || "Well-wisher";

            const timeEl = document.createElement("span");
            timeEl.className = "recent-time";
            timeEl.textContent = item.time ? formatRelativeTime(item.time) : "";

            const amtEl = document.createElement("span");
            amtEl.className = "recent-amt";
            amtEl.textContent = formatINR(item.amount) || "₹—";

            left.appendChild(nameEl);
            if (timeEl.textContent) left.appendChild(timeEl);
            li.appendChild(left);
            li.appendChild(amtEl);
            el.recentList.appendChild(li);
          });
          el.recentCard.hidden = false;
        })
        .catch(() => { });
    }

    init();
