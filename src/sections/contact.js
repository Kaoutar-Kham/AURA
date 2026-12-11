// src/sections/contact.js

// Escape dynamic values before interpolating into HTML strings
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Split text nodes into masked words while preserving nested markup (such as <em>)
function splitWordsForMask(el) {
  let index = 0;

  const walk = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          const wordWrap = document.createElement("span");
          wordWrap.className = "fx-w";

          const wordInner = document.createElement("span");
          wordInner.className = "fx-wi";
          wordInner.style.setProperty("--i", String(index++));
          wordInner.textContent = part;

          wordWrap.appendChild(wordInner);
          frag.appendChild(wordWrap);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };

  walk(el);
}

// Inject contact styles, form interactions, and FX animations once into document head
function injectAuraContactStyles() {
  const existing = document.getElementById("aura-contact-styles");
  if (existing) existing.remove();

  const style = document.createElement("style");
  style.id = "aura-contact-styles";
  style.textContent = `
    #contact.contact,
    #contact.contact *,
    #contact.contact *::before,
    #contact.contact *::after {
      box-sizing: border-box;
    }

    #contact.contact {
      --black: #0B0B0B;
      --espresso: #110F0D;
      --card: #25211D;
      --gold: #E6C280;
      --gold-deep: #C9A227;
      --sand: #C5A28E;
      --cream: #F5EEE7;
      --error: #b5524a;

      position: relative;
      overflow-x: clip;
      background: linear-gradient(180deg, var(--black) 0%, var(--espresso) 50%, var(--black) 100%);
      padding: 96px 6%;
      color: var(--cream);
      font-family: 'Jost', sans-serif;
      border-top: 1px solid var(--card);
    }

    #contact .fx-glow {
      position: absolute;
      top: 50%;
      left: 50%;
      width: min(800px, 120vw);
      height: min(800px, 120vw);
      transform: translate3d(calc(-50% + var(--gx, 0px)), calc(-50% + var(--gy, 0px)), 0);
      background: radial-gradient(circle, rgba(230, 194, 128, 0.1), transparent 65%);
      animation: auraFxBreath 9s ease-in-out infinite;
      pointer-events: none;
      z-index: 0;
      will-change: transform, opacity;
    }

    @keyframes auraFxBreath {
      0%, 100% { opacity: 0.55; }
      50% { opacity: 1; }
    }

    #contact .contact__inner {
      position: relative;
      z-index: 1;
      max-width: 1120px;
      margin: 0 auto;
    }

    #contact .contact__grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      align-items: start;
    }

    #contact .contact__grid > * {
      min-width: 0;
    }

    #contact .contact__left {
      display: flex;
      flex-direction: column;
    }

    #contact .label {
      display: inline-block;
      font-family: 'Montserrat', sans-serif;
      font-size: 11.5px;
      font-weight: 500;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--sand);
    }

    #contact h2 {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: clamp(28px, 4.2vw, 48px);
      line-height: 1.15;
      margin: 14px 0 12px;
      color: var(--cream);
    }

    #contact h2 em {
      font-family: 'Jost', sans-serif;
      font-style: italic;
      font-weight: 400;
      color: var(--gold);
    }

    #contact .fx-w {
      display: inline-block;
      overflow: hidden;
      vertical-align: top;
      padding: 0.04em 0.12em 0.16em 0;
      margin-right: 0.04em;
    }

    #contact .fx-wi {
      display: inline-block;
      transition: transform 1.1s cubic-bezier(0.22, 0.61, 0.36, 1);
      transition-delay: calc(0.15s + var(--i, 0) * 0.1s);
    }

    #contact.fx .fx-wi {
      transform: translateY(115%);
    }

    #contact.fx.in .fx-wi {
      transform: none;
    }

    #contact.fx.in em .fx-wi {
      background: linear-gradient(100deg, #E6C280 35%, #FFF3D6 50%, #E6C280 65%) 100% 0 / 300% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation: auraFxShimmer 2.4s ease 1.2s 1 forwards;
    }

    @keyframes auraFxShimmer {
      to { background-position: 0 0; }
    }

    #contact .contact__lead {
      color: rgba(245, 238, 231, 0.75);
      font-size: 15.5px;
      font-weight: 300;
      line-height: 1.65;
      margin: 0 0 28px;
      max-width: 460px;
    }

    #contact .info-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    #contact .info-row {
      position: relative;
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 6px 12px;
      margin-left: -12px;
      color: rgba(245, 238, 231, 0.85);
      text-decoration: none;
      transition: transform 0.5s ease, color 0.4s ease;
    }

    #contact .info-row::before {
      content: "";
      position: absolute;
      left: 0;
      top: 6px;
      bottom: 6px;
      width: 1px;
      background: var(--gold-deep);
      transform: scaleY(0);
      transform-origin: top;
      transition: transform 0.9s cubic-bezier(0.22, 0.61, 0.36, 1);
      transition-delay: calc(var(--d, 0) * 1s + 0.2s);
    }

    #contact.in .info-row::before {
      transform: scaleY(1);
    }

    #contact .info-row svg {
      width: 17px;
      height: 17px;
      flex: 0 0 17px;
      margin-top: 3px;
      color: var(--sand);
      transition: transform 0.5s ease, color 0.5s ease;
    }

    #contact .info-row__body {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    #contact .info-row__title {
      font-family: 'Montserrat', sans-serif;
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--sand);
      transition: color 0.4s ease;
    }

    #contact .info-row__value {
      font-size: 14.5px;
      font-weight: 300;
      line-height: 1.5;
      color: inherit;
    }

    #contact .info-row:hover {
      transform: translateX(6px);
      color: var(--gold);
    }

    #contact .info-row:hover::before {
      background: var(--gold);
    }

    #contact .info-row:hover svg {
      transform: scale(1.18);
      color: var(--gold);
    }

    #contact .info-row:hover .info-row__title {
      color: var(--gold);
    }

    #contact .form-card {
      position: relative;
      overflow: hidden;
      width: 100%;
      max-width: 480px;
      justify-self: end;
      background: var(--card);
      border: 1px solid rgba(230, 194, 128, 0.16);
      padding: 30px 26px;
      opacity: 0;
      transform: translateY(24px);
      transition:
        opacity 0.9s ease 0.2s,
        transform 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) 0.2s,
        box-shadow 0.5s ease;
    }

    #contact .form-card.visible {
      opacity: 1;
      transform: none;
    }

    #contact .form-card > *:not(.fx-line) {
      position: relative;
      z-index: 2;
    }

    #contact .form-card::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 1;
      background: radial-gradient(
        420px circle at var(--mx, 50%) var(--my, 0%),
        rgba(230, 194, 128, 0.12),
        transparent 60%
      );
      opacity: 0;
      transition: opacity 0.6s ease;
      pointer-events: none;
    }

    #contact .form-card:hover::before {
      opacity: 1;
    }

    #contact .fx-line {
      position: absolute;
      z-index: 3;
      background: var(--gold);
      pointer-events: none;
    }

    #contact .fx-line--t {
      top: 0;
      left: 0;
      width: 100%;
      height: 1px;
      transform: scaleX(0);
      transform-origin: left;
    }

    #contact .fx-line--r {
      top: 0;
      right: 0;
      width: 1px;
      height: 100%;
      transform: scaleY(0);
      transform-origin: top;
    }

    #contact .fx-line--b {
      bottom: 0;
      right: 0;
      width: 100%;
      height: 1px;
      transform: scaleX(0);
      transform-origin: right;
    }

    #contact .fx-line--l {
      bottom: 0;
      left: 0;
      width: 1px;
      height: 100%;
      transform: scaleY(0);
      transform-origin: bottom;
    }

    #contact.in .fx-line--t { animation: auraFxDrawT 0.7s ease 0.2s forwards; }
    #contact.in .fx-line--r { animation: auraFxDrawT 0.7s ease 0.9s forwards; }
    #contact.in .fx-line--b { animation: auraFxDrawT 0.7s ease 1.6s forwards; }
    #contact.in .fx-line--l { animation: auraFxDrawT 0.7s ease 2.3s forwards; }

    @keyframes auraFxDrawT {
      to { transform: scale(1); opacity: 0.35; }
    }

    #contact .form-card.flash {
      animation: auraFlash 1.6s ease;
    }

    @keyframes auraFlash {
      0%, 100% { box-shadow: 0 0 0 rgba(230, 194, 128, 0); }
      40% { box-shadow: 0 0 60px rgba(230, 194, 128, 0.25); }
    }

    #contact .form-panel {
      transition: opacity 0.45s ease, transform 0.45s ease;
    }

    #contact .form-panel.is-fading {
      opacity: 0;
      transform: translateY(-8px);
    }

    #contact .form-panel[hidden] {
      display: none;
    }

    #contact .field {
      position: relative;
      margin-bottom: 18px;
    }

    #contact .field input,
    #contact .field textarea,
    #contact .field select {
      display: block;
      width: 100%;
      background: transparent;
      border: 0;
      border-bottom: 1px solid rgba(197, 162, 142, 0.35);
      color: var(--cream);
      padding: 16px 0 6px;
      font: 300 15px 'Jost', sans-serif;
      outline: none;
      border-radius: 0;
    }

    #contact .field select {
      cursor: pointer;
      color: transparent;
    }

    #contact .field select:focus,
    #contact .field select.has-value {
      color: var(--cream);
    }

    #contact .field select option {
      background: var(--espresso);
      color: var(--cream);
    }

    #contact .field textarea {
      min-height: 70px;
      resize: none;
    }

    #contact .field label {
      position: absolute;
      left: 0;
      top: 16px;
      color: var(--sand);
      font: 400 13.5px 'Jost', sans-serif;
      letter-spacing: 0.08em;
      pointer-events: none;
      transition: transform 0.4s ease, color 0.4s ease, font-size 0.4s ease;
      transform-origin: left top;
    }

    #contact .field input:focus + label,
    #contact .field input:not(:placeholder-shown) + label,
    #contact .field textarea:focus + label,
    #contact .field textarea:not(:placeholder-shown) + label,
    #contact .field select:focus + label,
    #contact .field select.has-value + label {
      transform: translateY(-16px) scale(0.82);
      color: var(--gold);
    }

    #contact .field::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: 1px;
      background: var(--gold);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.6s cubic-bezier(0.22, 0.61, 0.36, 1);
      pointer-events: none;
    }

    #contact .field:focus-within::after {
      transform: scaleX(1);
    }

    #contact .field.error {
      animation: auraShake 0.4s ease;
    }

    #contact .field.error input,
    #contact .field.error textarea,
    #contact .field.error select {
      border-bottom-color: var(--error);
    }

    #contact .field.error label {
      color: var(--error);
    }

    @keyframes auraShake {
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }

    #contact .submit-btn {
      position: relative;
      overflow: hidden;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      margin-top: 6px;
      border: none;
      cursor: pointer;
      font-family: 'Montserrat', sans-serif;
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      padding: 14px 28px;
      color: var(--black);
      background: linear-gradient(135deg, var(--gold), var(--sand));
      transition: transform 0.35s ease, box-shadow 0.45s ease, opacity 0.35s ease;
    }

    #contact .submit-btn::after {
      content: "";
      position: absolute;
      top: 0;
      left: -80%;
      width: 50%;
      height: 100%;
      background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.45), transparent);
      transform: skewX(-20deg);
      pointer-events: none;
    }

    #contact .submit-btn:hover:not(:disabled)::after {
      left: 140%;
      transition: left 0.9s ease;
    }

    #contact .submit-btn:hover:not(:disabled) {
      box-shadow: 0 12px 34px rgba(230, 194, 128, 0.28);
    }

    #contact .submit-btn:disabled {
      cursor: default;
      opacity: 0.92;
    }

    #contact .btn-spinner {
      width: 14px;
      height: 14px;
      border: 2px solid rgba(11, 11, 11, 0.25);
      border-top-color: var(--black);
      border-radius: 50%;
      animation: auraSpin 0.7s linear infinite;
    }

    @keyframes auraSpin {
      to { transform: rotate(360deg); }
    }

    #contact .btn-ripple {
      position: absolute;
      width: 18px;
      height: 18px;
      margin: -9px 0 0 -9px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.45);
      transform: scale(0);
      pointer-events: none;
      animation: auraRipple 0.65s ease-out forwards;
    }

    @keyframes auraRipple {
      to {
        transform: scale(14);
        opacity: 0;
      }
    }

    #contact .thank-you {
      padding: 20px 0;
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.22, 0.61, 0.36, 1);
    }

    #contact .thank-you.is-visible {
      opacity: 1;
      transform: none;
    }

    #contact .thank-you[hidden] {
      display: none;
    }

    #contact .thank-you__badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: 'Montserrat', sans-serif;
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 12px;
    }

    #contact .thank-you h3 {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: clamp(22px, 3vw, 28px);
      color: var(--cream);
      margin: 0 0 10px;
    }

    #contact .thank-you p {
      color: rgba(245, 238, 231, 0.78);
      font-size: 15px;
      font-weight: 300;
      line-height: 1.65;
      margin: 0 0 20px;
    }

    #contact .reset-link {
      background: transparent;
      border: 0;
      border-bottom: 1px solid var(--gold);
      padding: 0 0 4px;
      color: var(--gold);
      font-family: 'Montserrat', sans-serif;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      cursor: pointer;
    }

    #contact .reveal,
    #contact [data-fx] {
      opacity: 0;
      transform: translateY(22px);
      transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.22, 0.61, 0.36, 1);
      transition-delay: calc(var(--d, 0) * 1s);
    }

    #contact .reveal.visible,
    #contact.in [data-fx] {
      opacity: 1;
      transform: none;
    }

    @media (max-width: 960px) {
      #contact .contact__grid {
        grid-template-columns: 1fr;
        gap: 32px;
      }

      #contact .form-card {
        max-width: 520px;
        justify-self: center;
      }
    }

    @media (max-width: 640px) {
      #contact.contact {
        padding: 64px 20px;
      }
      #contact .form-card {
        max-width: 100%;
        padding: 22px 18px;
      }
      #contact .field {
        margin-bottom: 15px;
      }
      #contact .field input,
      #contact .field textarea,
      #contact .field select {
        font-size: 16px;
        padding: 15px 0 6px;
      }
      #contact .field textarea {
        min-height: 62px;
      }
      #contact .field label {
        font-size: 13px;
        top: 15px;
      }
      #contact .submit-btn {
        width: 100%;
        padding: 13px 20px;
        font-size: 11.5px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #contact .reveal,
      #contact [data-fx],
      #contact .form-card,
      #contact .form-panel,
      #contact .thank-you,
      #contact .fx-wi {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
        animation: none !important;
      }
      #contact.fx .fx-wi {
        color: inherit !important;
        background: none !important;
        -webkit-text-fill-color: currentColor !important;
      }
      #contact .field.error,
      #contact .form-card.flash,
      #contact .btn-spinner,
      #contact .btn-ripple,
      #contact .fx-glow,
      #contact .fx-line--t,
      #contact .fx-line--r,
      #contact .fx-line--b,
      #contact .fx-line--l {
        animation: none !important;
      }
      #contact .fx-glow {
        transform: translate3d(-50%, -50%, 0);
      }
    }
  `;
  document.head.appendChild(style);
}

// Render the contact section markup with left details and right card form
export function renderContact(info = {}) {
  const address = escapeHtml(info.address || "Founty District, Agadir");
  const phone = escapeHtml(info.phone || "0615386790");
  const hours = escapeHtml(info.hours || "Mon – Sat · 07:00 – 21:00");
  const whatsappLabel = escapeHtml(info.whatsappLabel || "06 66 69 34 56");
  const whatsappHref = escapeHtml(
    info.whatsappUrl || "https://wa.me/212666693456",
  );

  return `
    <section class="contact" id="contact" aria-labelledby="contact-heading">
      <div class="fx-glow" aria-hidden="true"></div>

      <div class="contact__inner">
        <div class="contact__grid">
          <div class="contact__left">
            <span class="label" data-fx style="--d:0">CONTACT</span>
            <h2 id="contact-heading">Begin <em>Your Journey.</em></h2>
            <p class="contact__lead" data-fx style="--d:0.5">
              Step into a quiet space crafted for intentional training, recovery, and personal focus.
            </p>

            <div class="info-list">
              <div class="info-row" data-fx style="--d:0.7">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <div class="info-row__body">
                  <span class="info-row__title">Address</span>
                  <span class="info-row__value">${address}</span>
                </div>
              </div>

              <a class="info-row" data-fx style="--d:0.82" href="tel:${phone.replace(/\s+/g, "")}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.8a16 16 0 0 0 6.2 6.2l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z" />
                </svg>
                <div class="info-row__body">
                  <span class="info-row__title">Phone</span>
                  <span class="info-row__value">${phone}</span>
                </div>
              </a>

              <div class="info-row" data-fx style="--d:0.94">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <div class="info-row__body">
                  <span class="info-row__title">Hours</span>
                  <span class="info-row__value">${hours}</span>
                </div>
              </div>

              <a class="info-row" data-fx style="--d:1.06" href="${whatsappHref}" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 20.2l1.5-5.1A8.4 8.4 0 1 1 21 11.5z" />
                  <path d="M9.2 8.8c.2-.5.5-.5.8-.5h.6c.2 0 .5 0 .7.5l.6 1.5c.1.3.1.6-.1.8l-.4.5c.5.9 1.2 1.6 2.1 2.1l.5-.4c.2-.2.5-.2.8-.1l1.5.6c.5.2.5.5.5.7v.6c0 .3 0 .6-.5.8-.5.2-1.4.3-2.6-.2-1.2-.5-2.6-1.6-3.7-3.1-1.1-1.5-1.5-2.8-1.4-3.6.1-.8.3-1.2.5-1.6z" />
                </svg>
                <div class="info-row__body">
                  <span class="info-row__title">WhatsApp</span>
                  <span class="info-row__value">${whatsappLabel}</span>
                </div>
              </a>
            </div>
          </div>

          <div class="form-card" id="contactFormCard">
            <div class="form-panel" id="contactFormPanel">
              <form id="auraContactForm" novalidate>
                <div class="field" data-fx style="--d:0.9">
                  <input type="text" name="name" id="auraName" placeholder=" " required />
                  <label for="auraName">Name</label>
                </div>

                <div class="field" data-fx style="--d:1">
                  <input type="tel" name="phone" id="auraPhone" placeholder=" " required />
                  <label for="auraPhone">Phone</label>
                </div>

                <div class="field" data-fx style="--d:1.1">
                  <input type="email" name="email" id="auraEmail" placeholder=" " required />
                  <label for="auraEmail">Email</label>
                </div>

                <div class="field" data-fx style="--d:1.2">
                  <select name="interest" id="auraInterest" required>
                    <option value="" disabled selected hidden></option>
                    <option value="Private Studio Visit">Private Studio Visit</option>
                    <option value="Strength & Conditioning">Strength &amp; Conditioning</option>
                    <option value="Pilates & Mobility">Pilates &amp; Mobility</option>
                    <option value="Recovery & Coaching">Recovery &amp; Coaching</option>
                  </select>
                  <label for="auraInterest">Interest</label>
                </div>

                <div class="field" data-fx style="--d:1.3">
                  <textarea name="message" id="auraMessage" placeholder=" "></textarea>
                  <label for="auraMessage">Message</label>
                </div>

                <button type="submit" class="submit-btn" id="auraContactSubmit" data-fx style="--d:1.6">
                  <span class="btn-label">SEND REQUEST</span>
                </button>
              </form>
            </div>

            <div class="thank-you" id="contactThankYou" hidden>
              <div class="thank-you__badge">✓ REQUEST SENT</div>
              <h3>Thank you for reaching out.</h3>
              <p>We have received your request and will get back to you shortly with calm, personal care.</p>
              <button type="button" class="reset-link" id="contactSendAnother">Send another request</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// Initialize scroll reveals, FX animations, book-trigger scroll & flash, and form submission
export function initContact(onSubmitRequest) {
  const section = document.getElementById("contact");
  if (!section) return;

  injectAuraContactStyles();

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const card = section.querySelector(".form-card");
  const title = section.querySelector("#contact-heading");

  if (title && !title.dataset.fxSplit) {
    title.dataset.fxSplit = "1";
    splitWordsForMask(title);
  }

  // Add 4-sided golden border lines once on the form card
  if (card && !card.querySelector(".fx-line")) {
    ["t", "r", "b", "l"].forEach((side) => {
      const line = document.createElement("span");
      line.className = `fx-line fx-line--${side}`;
      line.setAttribute("aria-hidden", "true");
      card.appendChild(line);
    });
  }

  if (reduce) {
    section.classList.add("in");
    section.querySelectorAll(".reveal, [data-fx], .form-card").forEach((el) => {
      el.classList.add("visible");
    });
  } else {
    section.classList.add("fx");
    if (!("IntersectionObserver" in window)) {
      section.classList.add("in");
      section.querySelectorAll(".reveal, .form-card").forEach((el) => {
        el.classList.add("visible");
      });
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              section.classList.add("in");
              card?.classList.add("visible");
              section
                .querySelectorAll(".reveal")
                .forEach((el) => el.classList.add("visible"));
              io.disconnect();
            }
          });
        },
        { threshold: 0.1 },
      );
      io.observe(section);
    }
  }

  // Ambient glow follow with lag + card spotlight + magnetic submit button
  const glow = section.querySelector(".fx-glow");
  const btn = section.querySelector("[type='submit']");

  if (!reduce) {
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let active = false;

    const tickGlow = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      glow?.style.setProperty("--gx", `${cx.toFixed(1)}px`);
      glow?.style.setProperty("--gy", `${cy.toFixed(1)}px`);
      if (active) requestAnimationFrame(tickGlow);
    };

    section.addEventListener("mousemove", (e) => {
      const r = section.getBoundingClientRect();
      tx = (e.clientX - r.left - r.width / 2) * 0.15;
      ty = (e.clientY - r.top - r.height / 2) * 0.15;
      if (!active) {
        active = true;
        requestAnimationFrame(tickGlow);
      }
    });

    section.addEventListener("mouseleave", () => {
      tx = 0;
      ty = 0;
      setTimeout(() => {
        active = false;
      }, 1500);
    });

    card?.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
    });

    btn?.addEventListener("mousemove", (e) => {
      if (btn.disabled) return;
      const r = btn.getBoundingClientRect();
      const x = ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1);
      const y = ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1);
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });

    btn?.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  }

  const formPanel = section.querySelector("#contactFormPanel");
  const thankYou = section.querySelector("#contactThankYou");
  const form = section.querySelector("#auraContactForm");
  const sendAnotherBtn = section.querySelector("#contactSendAnother");

  const triggerCardFlash = () => {
    if (!card || reduce) return;
    card.classList.remove("flash");
    void card.offsetWidth;
    card.classList.add("flash");
  };

  if (!section.dataset.bookBound) {
    section.dataset.bookBound = "1";
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(
        "[data-book], [data-action='book'], a[href='#contact'], a[href*='contact']",
      );
      if (!trigger) return;

      if (trigger.tagName === "A") {
        e.preventDefault();
      }

      const navbar = document.getElementById("navbar");
      const navHeight = navbar ? navbar.offsetHeight || 80 : 80;
      const top =
        section.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduce ? "auto" : "smooth",
      });
      triggerCardFlash();
    });
  }

  // Keep floating label active when a select option is chosen
  const selectEl = form?.querySelector("select");
  const syncSelectState = () => {
    if (!selectEl) return;
    selectEl.classList.toggle("has-value", Boolean(selectEl.value));
  };
  selectEl?.addEventListener("change", syncSelectState);

  // Clear error highlight as soon as user edits a field
  form?.querySelectorAll(".field").forEach((field) => {
    const control = field.querySelector("input, textarea, select");
    control?.addEventListener("input", () => field.classList.remove("error"));
    control?.addEventListener("change", () => {
      syncSelectState();
      field.classList.remove("error");
    });
  });

  const spawnRipple = (e) => {
    if (!btn || reduce) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

    const ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  };

  const setBtnState = (state) => {
    if (!btn) return;
    btn.style.transform = "";
    if (state === "loading") {
      btn.disabled = true;
      btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>SENDING…</span>`;
      return;
    }
    if (state === "sent") {
      btn.disabled = true;
      btn.innerHTML = `<span>✓ REQUEST SENT</span>`;
      return;
    }
    btn.disabled = false;
    btn.innerHTML = `<span class="btn-label">SEND REQUEST</span>`;
  };

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    spawnRipple(e);

    let ok = true;
    form.querySelectorAll(".field").forEach((f) => {
      const control = f.querySelector("input, textarea, select");
      const val = String(control?.value || "").trim();
      const emailInvalid =
        control?.type === "email" &&
        val &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      const bad = Boolean(
        control && control.required && (!val || emailInvalid),
      );
      f.classList.toggle("error", bad);
      if (bad) ok = false;
    });

    if (!ok) return;

    const payload = {
      name: String(form.elements.name?.value || "").trim(),
      phone: String(form.elements.phone?.value || "").trim(),
      email: String(form.elements.email?.value || "").trim(),
      interest: String(form.elements.interest?.value || "").trim(),
      message: String(form.elements.message?.value || "").trim(),
    };

    setBtnState("loading");

    try {
      if (typeof onSubmitRequest === "function") {
        await onSubmitRequest(payload);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 900));
      }
    } catch (_) {
      setBtnState("idle");
      return;
    }

    setBtnState("sent");

    setTimeout(() => {
      form.reset();
      syncSelectState();

      if (reduce || !formPanel || !thankYou) {
        if (formPanel) formPanel.hidden = true;
        if (thankYou) {
          thankYou.hidden = false;
          thankYou.classList.add("is-visible");
        }
        return;
      }

      formPanel.classList.add("is-fading");
      setTimeout(() => {
        formPanel.hidden = true;
        formPanel.classList.remove("is-fading");
        thankYou.hidden = false;
        void thankYou.offsetWidth;
        thankYou.classList.add("is-visible");
      }, 360);
    }, 550);
  });

  sendAnotherBtn?.addEventListener("click", () => {
    setBtnState("idle");
    if (!formPanel || !thankYou) return;

    thankYou.classList.remove("is-visible");
    setTimeout(() => {
      thankYou.hidden = true;
      formPanel.hidden = false;
      formPanel.classList.add("is-fading");
      void formPanel.offsetWidth;
      formPanel.classList.remove("is-fading");
    }, 260);
  });
}
