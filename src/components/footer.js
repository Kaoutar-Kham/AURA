// src/components/footer.js

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getFooterCssText() {
  return `
    #footer.aura-footer,
    #footer.aura-footer * {
      box-sizing: border-box;
    }

    #footer.aura-footer {
      --black: #0B0B0B;
      --espresso: #110F0D;
      --card: #25211D;
      --gold: #E6C280;
      --gold-deep: #C9A227;
      --sand: #C5A28E;
      --cream: #F5EEE7;

      position: relative;
      overflow: hidden;
      background: linear-gradient(180deg, #110F0D 0%, #0B0B0B 100%) !important;
      border-top: 1px solid rgba(230, 194, 128, 0.24) !important;
      color: #F5EEE7 !important;
      font-family: 'Jost', sans-serif !important;
      padding: 84px 6% 36px !important;
      margin: 0 !important;
      display: block !important;
    }

    #footer.aura-footer::before {
      content: "";
      position: absolute;
      top: 0;
      left: 50%;
      width: 760px;
      height: 240px;
      transform: translateX(-50%);
      background: radial-gradient(ellipse at top, rgba(230, 194, 128, 0.09), transparent 70%);
      pointer-events: none;
    }

    #footer.aura-footer .aura-footer__inner {
      position: relative;
      z-index: 1;
      max-width: 1300px;
      margin: 0 auto !important;
    }

    #footer.aura-footer .aura-footer__top {
      display: grid;
      grid-template-columns: 1.35fr 0.85fr 1.25fr;
      gap: 44px;
      align-items: start;
      padding-bottom: 52px;
      border-bottom: 1px solid #25211D;
    }

    #footer.aura-footer .aura-brand {
      display: inline-flex;
      flex-direction: column;
      gap: 4px;
      text-decoration: none !important;
      margin-bottom: 14px;
    }

    #footer.aura-footer .aura-brand__title {
      font-family: 'Montserrat', sans-serif !important;
      font-size: 24px !important;
      font-weight: 600 !important;
      letter-spacing: 0.34em !important;
      color: #F5EEE7 !important;
      line-height: 1.2;
      transition: color 0.35s ease;
    }

    #footer.aura-footer .aura-brand:hover .aura-brand__title {
      color: #E6C280 !important;
    }

    #footer.aura-footer .aura-brand__tag {
      font-family: 'Montserrat', sans-serif !important;
      font-size: 10px !important;
      font-weight: 500 !important;
      letter-spacing: 0.26em !important;
      text-transform: uppercase !important;
      color: #C9A227 !important;
    }

    #footer.aura-footer .aura-footer__about {
      margin: 0 0 22px !important;
      max-width: 340px;
      font-size: 15px !important;
      font-weight: 300 !important;
      line-height: 1.75 !important;
      color: rgba(245, 238, 231, 0.74) !important;
    }

    #footer.aura-footer .aura-footer__cta {
      display: inline-flex !important;
      align-items: center;
      justify-content: center;
      padding: 12px 24px !important;
      font-family: 'Montserrat', sans-serif !important;
      font-size: 11px !important;
      font-weight: 600 !important;
      letter-spacing: 0.2em !important;
      text-transform: uppercase !important;
      text-decoration: none !important;
      color: #0B0B0B !important;
      background: linear-gradient(135deg, #E6C280, #C5A28E) !important;
      border: 0 !important;
      transition: transform 0.35s ease, box-shadow 0.4s ease;
    }

    #footer.aura-footer .aura-footer__cta:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 28px rgba(230, 194, 128, 0.25);
    }

    #footer.aura-footer .aura-footer__col-title {
      margin: 0 0 18px !important;
      font-family: 'Montserrat', sans-serif !important;
      font-size: 11px !important;
      font-weight: 600 !important;
      letter-spacing: 0.25em !important;
      text-transform: uppercase !important;
      color: #C5A28E !important;
    }

    #footer.aura-footer .aura-footer__list {
      list-style: none !important;
      padding: 0 !important;
      margin: 0 !important;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    #footer.aura-footer .aura-footer__list li {
      list-style: none !important;
      margin: 0 !important;
      padding: 0 !important;
    }

    #footer.aura-footer .aura-footer__list a {
      color: rgba(245, 238, 231, 0.82) !important;
      text-decoration: none !important;
      font-size: 15px !important;
      font-weight: 300 !important;
      display: inline-block;
      transition: color 0.3s ease, transform 0.3s ease;
    }

    #footer.aura-footer .aura-footer__list a:hover {
      color: #E6C280 !important;
      transform: translateX(4px);
    }

    #footer.aura-footer .aura-footer__hub {
      background: rgba(37, 33, 29, 0.72) !important;
      border: 1px solid rgba(230, 194, 128, 0.18) !important;
      padding: 24px 26px !important;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    #footer.aura-footer .aura-hub__row {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(197, 162, 142, 0.14);
    }

    #footer.aura-footer .aura-hub__row:last-child {
      padding-bottom: 0;
      border-bottom: 0;
    }

    #footer.aura-footer .aura-hub__label {
      font-family: 'Montserrat', sans-serif !important;
      font-size: 10px !important;
      font-weight: 600 !important;
      letter-spacing: 0.22em !important;
      text-transform: uppercase !important;
      color: #C9A227 !important;
    }

    #footer.aura-footer .aura-hub__value,
    #footer.aura-footer .aura-hub__link {
      font-size: 15px !important;
      font-weight: 300 !important;
      color: #F5EEE7 !important;
      text-decoration: none !important;
      line-height: 1.5;
    }

    #footer.aura-footer .aura-hub__link:hover {
      color: #E6C280 !important;
    }

    #footer.aura-footer .aura-footer__bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      padding-top: 24px;
      font-size: 13px !important;
      font-weight: 300 !important;
      color: rgba(197, 162, 142, 0.78) !important;
    }

    #footer.aura-footer .aura-top-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent !important;
      border: 1px solid rgba(230, 194, 128, 0.4) !important;
      color: #E6C280 !important;
      padding: 8px 14px !important;
      font-family: 'Montserrat', sans-serif !important;
      font-size: 10px !important;
      font-weight: 600 !important;
      letter-spacing: 0.18em !important;
      text-transform: uppercase !important;
      text-decoration: none !important;
      cursor: pointer;
      transition: background 0.3s ease, color 0.3s ease;
    }

    #footer.aura-footer .aura-top-btn:hover {
      background: #E6C280 !important;
      color: #0B0B0B !important;
    }

    @media (max-width: 1024px) {
      #footer.aura-footer .aura-footer__top {
        grid-template-columns: 1fr 1fr;
      }
      #footer.aura-footer .aura-footer__hub-col {
        grid-column: 1 / -1;
      }
    }

    @media (max-width: 640px) {
      #footer.aura-footer {
        padding: 64px 5% 28px !important;
      }
      #footer.aura-footer .aura-footer__top {
        grid-template-columns: 1fr;
        gap: 32px;
        padding-bottom: 36px;
      }
      #footer.aura-footer .aura-footer__hub {
        padding: 20px 18px !important;
      }
    }
  `;
}

function injectAuraFooterStyles() {
  if (document.getElementById("aura-footer-styles")) return;
  const style = document.createElement("style");
  style.id = "aura-footer-styles";
  style.textContent = getFooterCssText();
  document.head.appendChild(style);
}

function goToHero() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.getElementById("hero");

  if (hero) {
    hero.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: reduce ? "auto" : "smooth",
  });
}

export function renderFooter(info = {}) {
  const address = escapeHtml(info.address || "Founty District, Agadir");
  const phone = escapeHtml(info.phone || "0615386790");
  const hours = escapeHtml(info.hours || "Mon – Sat · 07:00 – 21:00");
  const whatsappLabel = escapeHtml(info.whatsappLabel || "06 66 69 34 56");
  const whatsappHref = escapeHtml(
    info.whatsappUrl || "https://wa.me/212666693456",
  );
  const year = new Date().getFullYear();

  return `
    <style data-aura-footer-inline>${getFooterCssText()}</style>
    <footer class="aura-footer" id="footer">
      <div class="aura-footer__inner">
        <div class="aura-footer__top">
          <div>
            <a href="#hero" class="aura-brand" aria-label="AURA Home">
              <span class="aura-brand__title">AURA</span>
              <span class="aura-brand__tag">Private Studio · Agadir</span>
            </a>
            <p class="aura-footer__about">
              A calm, private environment built for focus, comfort, and results.
            </p>
            <a href="#contact" class="aura-footer__cta" data-book>Book a visit</a>
          </div>

          <div>
            <h3 class="aura-footer__col-title">Explore</h3>
            <ul class="aura-footer__list">
              <li><a href="#programs">Programs</a></li>
              <li><a href="#trainers">Trainers</a></li>
              <li><a href="#gallery">The Space</a></li>
              <li><a href="#pricing">Memberships</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div class="aura-footer__hub-col">
            <h3 class="aura-footer__col-title">Studio &amp; Contact</h3>
            <div class="aura-footer__hub">
              <div class="aura-hub__row">
                <span class="aura-hub__label">Address</span>
                <span class="aura-hub__value">${address}</span>
              </div>
              <div class="aura-hub__row">
                <span class="aura-hub__label">Hours</span>
                <span class="aura-hub__value">${hours}</span>
              </div>
              <div class="aura-hub__row">
                <span class="aura-hub__label">Phone</span>
                <a class="aura-hub__link" href="tel:${phone.replace(/\s+/g, "")}">${phone}</a>
              </div>
              <div class="aura-hub__row">
                <span class="aura-hub__label">WhatsApp</span>
                <a class="aura-hub__link" href="${whatsappHref}" target="_blank" rel="noopener noreferrer">${whatsappLabel}</a>
              </div>
            </div>
          </div>
        </div>

        <div class="aura-footer__bottom">
          <span>© ${year} AURA · Agadir, Morocco</span>
          <a href="#hero" class="aura-top-btn" id="auraBackToTop" role="button">Back to top ↑</a>
        </div>
      </div>
    </footer>
  `;
}

export function initFooter() {
  const footer = document.getElementById("footer");
  if (!footer) return;

  injectAuraFooterStyles();

  const topBtn = footer.querySelector("#auraBackToTop");
  if (topBtn && !topBtn.dataset.topBound) {
    topBtn.dataset.topBound = "1";
    topBtn.addEventListener("click", (e) => {
      e.preventDefault();
      goToHero();
    });
  }
}
