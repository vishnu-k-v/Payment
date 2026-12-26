"use strict";

const CONFIG = {
  pa: "9947138555@cnrb",
  pn: "Vinod K V Chikitsa Sahaya Committee",
  cu: "INR",
  returnDelayMs: 1500,
  logEndpoint: "https://script.google.com/macros/s/AKfycbyDb0O_oJU96Voz3C1oWASXTNSfziIaDPNo9TGK97Y1_F5NbSf-stifyVc_dV9LO2ag/exec",
  shareUrl: "https://support-vinod.vercel.app/",
  storageKey: "vinod_donor_name"
};

const I18N = {
  en: {
    viewAppeal: "View Appeal",
    committeeTitle: "Vinod K V Chikitsa Sahaya Committee",
    trustPill: "Verified Committee • Direct to Bank A/C",
    appealDetailsToggle: "Appeal & Committee Details",
    appealInlineBody: "Official medical relief appeal managed by the Vinod K V Chikitsa Sahaya Committee. All funds go directly to Kerala Grameen Bank A/C 40669101061789.",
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
    proceedToPay: "Proceed to Pay",
    donatePrefix: "Donate ",
    openingApp: "Opening app..."
  },
  ml: {
    viewAppeal: "അഭ്യർത്ഥന കാണുക",
    committeeTitle: "വിനോദ് കെ വി ചികിത്സാ സഹായ സമിതി",
    trustPill: "അംഗീകൃത സമിതി • നേരിട്ട് ബാങ്ക് അക്കൗണ്ടിലേക്ക്",
    appealDetailsToggle: "അഭ്യർത്ഥനയും സമിതി വിവരങ്ങളും",
    appealInlineBody: "വിനോദ് കെ വി ചികിത്സാ സഹായ സമിതിയുടെ ഔദ്യോഗിക അഭ്യർത്ഥന. എല്ലാ സംഭാവനകളും നേരിട്ട് കേരള ഗ്രാമീൺ ബാങ്ക് അക്കൗണ്ട് 40669101061789-ലേക്ക് എത്തുന്നു.",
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
    proceedToPay: "പേയ്‌മെന്റ് തുടരുക",
    donatePrefix: "സംഭാവന ചെയ്യുക ",
    openingApp: "ആപ്പ് തുറക്കുന്നു..."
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
    topAppealBtn: document.getElementById("topAppealBtn"),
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
    qrImage: document.getElementById("qrImage"),
    bankCopyBtns: document.querySelectorAll(".bank-copy"),
    sharePageBtn: document.getElementById("sharePageBtn"),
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

  function buildQueryString() {
    const upiParams = new URLSearchParams();
    upiParams.set("pa", getPayeeId());
    upiParams.set("pn", getPayeeName());
      if (hasValidAmount()) {
        upiParams.set("am", Number(el.amountInput.value).toFixed(2));
      }
      upiParams.set("cu", CONFIG.cu);
      const name = getEffectiveName();
      if (name) upiParams.set("tn", `Payment by ${name}`);
      return upiParams.toString();
    }

    function updateQrImage() {
      if (el.qrSheet.hidden) return;
      const genericUpiUrl = `upi://pay?${buildQueryString()}`;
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
            el.sheetBackdrop.hidden = false;
            sheetEl.hidden = false;
            if (sheetEl === el.qrSheet) updateQrImage();
          }

          function closeSheets() {
            el.sheetBackdrop.hidden = true;
            el.qrSheet.hidden = true;
            el.bankSheet.hidden = true;
            el.posterSheet.hidden = true;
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

                  el.openQrSheetBtn.addEventListener("click", () => openSheet(el.qrSheet));
                  el.openBankSheetBtn.addEventListener("click", () => openSheet(el.bankSheet));
                  el.topAppealBtn.addEventListener("click", () => openSheet(el.posterSheet));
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
                                        markPaymentStarted(name);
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

                                      el.btnNo.addEventListener("click", () => {
                                        logPayment("Not Completed");
                                        el.confirmBackdrop.classList.remove("open");
                                      });

                                      updateUI();
                                    }

init();
