import { AURA_PRICING } from "../data/pricing.js";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const fmt = (n) => Number(n).toLocaleString("en-US");

function injectPricingStyles() {
  if (document.getElementById("aura-pricing-styles")) return;

  const style = document.createElement("style");
  style.id = "aura-pricing-styles";
  style.textContent = `
    #pricing.pricing {
      --black: #0B0B0B;
      --espresso: #110F0D;
      --card: #25211D;
      --gold: #E6C280;
      --gold-deep: #C9A227;
      --sand: #C5A28E;
      --cream: #F5EEE7;

      position: relative;
      overflow: hidden;
      background: linear-gradient(180deg, var(--black) 0%, var(--espresso) 50%, var(--black) 100%);
      padding: 120px 6%;
      color: var(--cream);
      font-family: 'Jost', sans-serif;
    }

    #pricing.pricing::before {
      content: "";
      position: absolute;
      top: 30%;
      left: 50%;
      width: 900px;
      height: 700px;
      transform: translateX(-50%);
      background: radial-gradient(ellipse at center, rgba(230,194,128,0.08), transparent 70%);
      pointer-events: none;
    }

    #pricing .pricing__inner {
      position: relative;
      z-index: 1;
      max-width: 1200px;
      margin: 0 auto;
    }

    #pricing .pricing__head {
      text-align: center;
      max-width: 680px;
      margin: 0 auto 40px;
    }

    #pricing .label {
      display: inline-block;
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--sand);
    }

    #pricing h2 {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: clamp(34px, 5vw, 56px);
      line-height: 1.15;
      margin: 18px 0;
      color: var(--cream);
    }

    #pricing h2 em {
      font-family: 'Jost', sans-serif;
      font-style: italic;
      font-weight: 400;
      color: var(--gold);
    }

    #pricing .pricing__head p {
      margin: 0;
      color: rgba(245, 238, 231, 0.72);
      font-size: 17px;
      font-weight: 300;
      line-height: 1.7;
    }

    #pricing .toggle {
      position: relative;
      display: flex;
      width: max-content;
      margin: 0 auto 64px;
      border: 1px solid var(--card);
      padding: 4px;
    }

    #pricing .toggle__btn {
      position: relative;
      z-index: 1;
      background: transparent;
      border: 0;
      cursor: pointer;
      padding: 12px 28px;
      font-family: 'Montserrat', sans-serif;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--sand);
      transition: color 0.4s ease;
    }

    #pricing .toggle__btn[aria-pressed="true"] { color: var(--black); }

    #pricing .toggle__pill {
      position: absolute;
      top: 4px;
      bottom: 4px;
      left: 4px;
      width: 0;
      background: linear-gradient(135deg, var(--gold), var(--sand));
      transition: transform 0.5s cubic-bezier(0.22, 0.61, 0.36, 1), width 0.5s cubic-bezier(0.22, 0.61, 0.36, 1);
    }

    #pricing .plans {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
      align-items: center;
    }

    #pricing .plan {
      position: relative;
      display: flex;
      flex-direction: column;
      padding: 44px 36px;
      background: var(--card);
      border: 1px solid rgba(197, 162, 142, 0.18);
      opacity: 0;
      transform: translateY(40px);
      transition:
        opacity 0.9s ease calc(var(--i, 0) * 0.15s),
        transform 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) calc(var(--i, 0) * 0.15s),
        border-color 0.5s ease,
        box-shadow 0.5s ease;
    }

    #pricing .plans.visible .plan { opacity: 1; transform: none; }

    #pricing .plans.visible .plan:hover {
      transform: translateY(-8px);
      border-color: var(--gold-deep);
      transition-delay: 0s;
    }

    #pricing .plan--featured {
      padding-top: 64px;
      padding-bottom: 56px;
      border-color: var(--gold-deep);
      background: linear-gradient(180deg, #2c2721 0%, var(--card) 100%);
      box-shadow: 0 0 60px rgba(230, 194, 128, 0.1);
    }

    #pricing .plan__badge {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translate(-50%, -50%);
      padding: 7px 18px;
      font-family: 'Montserrat', sans-serif;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.22em;
      color: var(--black);
      background: linear-gradient(135deg, var(--gold), var(--sand));
      white-space: nowrap;
    }

    #pricing .plan__name {
      font-family: 'Montserrat', sans-serif;
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--gold);
      margin: 0;
    }

    #pricing .plan__tag {
      margin: 8px 0 28px;
      color: var(--sand);
      font-size: 15px;
      font-weight: 300;
    }

    #pricing .plan__price {
      display: flex;
      align-items: baseline;
      gap: 8px;
      flex-wrap: wrap;
      transition: opacity 0.25s ease, transform 0.25s ease;
    }

    #pricing .plan__price.swap { opacity: 0; transform: translateY(6px); }

    #pricing .plan__amount {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: 46px;
      line-height: 1;
      color: var(--cream);
    }

    #pricing .plan__unit {
      font-size: 14px;
      color: var(--sand);
      font-weight: 300;
    }

    #pricing .plan__note {
      min-height: 20px;
      margin: 10px 0 28px;
      font-size: 13px;
      color: rgba(245, 238, 231, 0.55);
    }

    #pricing .plan__list {
      list-style: none;
      margin: 0 0 36px;
      padding: 28px 0 0;
      border-top: 1px solid rgba(197, 162, 142, 0.18);
      display: grid;
      gap: 14px;
      flex: 1;
    }

    #pricing .plan__list li {
      position: relative;
      padding-left: 26px;
      font-size: 15px;
      font-weight: 300;
      color: rgba(245, 238, 231, 0.85);
    }

    #pricing .plan__list li::before {
      content: "";
      position: absolute;
      left: 2px;
      top: 6px;
      width: 8px;
      height: 4px;
      border-left: 1.5px solid var(--gold);
      border-bottom: 1.5px solid var(--gold);
      transform: rotate(-45deg);
    }

    #pricing .btn {
      display: block;
      text-align: center;
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      text-decoration: none;
      padding: 16px 24px;
      border: 1px solid var(--gold-deep);
      color: var(--gold);
      transition: transform 0.4s ease, box-shadow 0.4s ease, background 0.4s ease, color 0.4s ease;
    }

    #pricing .btn:hover {
      transform: translateY(-2px);
      background: rgba(230, 194, 128, 0.08);
    }

    #pricing .plan--featured .btn {
      border-color: transparent;
      color: var(--black);
      background: linear-gradient(135deg, var(--gold), var(--sand));
    }

    #pricing .plan--featured .btn:hover {
      box-shadow: 0 10px 28px rgba(230, 194, 128, 0.25);
    }

    #pricing .pricing__foot {
      text-align: center;
      margin-top: 56px;
      color: rgba(245, 238, 231, 0.7);
      font-weight: 300;
    }

    #pricing .pricing__foot a {
      color: var(--gold);
      text-decoration: none;
      border-bottom: 1px solid var(--gold-deep);
    }

    #pricing .reveal {
      opacity: 0;
      transform: translateY(32px);
      transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.22, 0.61, 0.36, 1);
    }
    #pricing .reveal.visible { opacity: 1; transform: none; }

    @media (max-width: 960px) {
      #pricing .plans { grid-template-columns: 1fr; max-width: 460px; margin: 0 auto; }
      #pricing .plan--featured { order: -1; }
    }

    @media (max-width: 640px) {
      #pricing.pricing { padding: 80px 5%; }
      #pricing .plan { padding: 36px 26px; }
    }

    @media (prefers-reduced-motion: reduce) {
      #pricing .reveal,
      #pricing .plan { opacity: 1; transform: none; transition: none; }
      #pricing .toggle__pill,
      #pricing .plan__price { transition: none; }
    }
  `;
  document.head.appendChild(style);
}

function renderPlan(plan, index) {
  const featured = plan.featured ? " plan--featured" : "";
  const hasPrice = Number.isFinite(plan.monthly);

  return `
    <article class="plan${featured}" style="--i:${index}" data-plan="${escapeHtml(plan.id)}">
      ${plan.badge ? `<span class="plan__badge">${escapeHtml(plan.badge)}</span>` : ""}
      <h3 class="plan__name">${escapeHtml(plan.name)}</h3>
      <p class="plan__tag">${escapeHtml(plan.tagline)}</p>

      <div class="plan__price">
        ${
          hasPrice
            ? `<span class="plan__amount" data-amount>${fmt(plan.monthly)}</span>
               <span class="plan__unit">MAD / month</span>`
            : `<span class="plan__amount">On request</span>`
        }
      </div>
      <p class="plan__note" data-note></p>

      <ul class="plan__list">
        ${plan.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>

      <a href="#contact" class="btn" data-book data-interest="${escapeHtml(plan.name)}">${escapeHtml(plan.cta)}</a>
    </article>
  `;
}

export function renderPricing(plans = AURA_PRICING) {
  const list = Array.isArray(plans) && plans.length ? plans : AURA_PRICING;

  return `
    <section class="pricing" id="pricing" aria-labelledby="pricing-heading">
      <div class="pricing__inner">
        <header class="pricing__head reveal">
          <span class="label">MEMBERSHIPS</span>
          <h2 id="pricing-heading">Choose Your <em>Rhythm.</em></h2>
          <p>Flexible plans designed around how you train. No hidden fees.</p>
        </header>

        <div class="toggle reveal" role="group" aria-label="Billing period">
          <span class="toggle__pill" aria-hidden="true"></span>
          <button type="button" class="toggle__btn" data-period="monthly" aria-pressed="true">Monthly</button>
          <button type="button" class="toggle__btn" data-period="quarterly" aria-pressed="false">Quarterly</button>
        </div>

        <div class="plans">
          ${list.map(renderPlan).join("")}
        </div>

        <p class="pricing__foot reveal">
          Not sure which plan fits? <a href="#contact" data-book>Book a free visit.</a>
        </p>
      </div>
    </section>
  `;
}

export function initPricing(plans = AURA_PRICING) {
  const section = document.getElementById("pricing");
  if (!section) return;

  injectPricingStyles();

  const list = Array.isArray(plans) && plans.length ? plans : AURA_PRICING;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const buttons = Array.from(section.querySelectorAll(".toggle__btn"));
  const pill = section.querySelector(".toggle__pill");

  const movePill = () => {
    const active = buttons.find(
      (b) => b.getAttribute("aria-pressed") === "true",
    );
    if (!active || !pill) return;
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.transform = `translateX(${active.offsetLeft - 4}px)`;
  };

  const applyPeriod = (period, animate) => {
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.period === period)),
    );
    movePill();

    section.querySelectorAll(".plan").forEach((card) => {
      const plan = list.find((p) => p.id === card.dataset.plan);
      if (!plan || !Number.isFinite(plan.monthly)) return;

      const priceEl = card.querySelector(".plan__price");
      const amountEl = card.querySelector("[data-amount]");
      const unitEl = card.querySelector(".plan__unit");
      const noteEl = card.querySelector("[data-note]");

      const update = () => {
        if (period === "quarterly" && Number.isFinite(plan.quarterly)) {
          amountEl.textContent = fmt(Math.round(plan.quarterly / 3));
          unitEl.textContent = "MAD / month";
          noteEl.textContent = `Billed ${fmt(plan.quarterly)} MAD every 3 months`;
        } else {
          amountEl.textContent = fmt(plan.monthly);
          unitEl.textContent = "MAD / month";
          noteEl.textContent = "";
        }
        priceEl.classList.remove("swap");
      };

      if (animate && !reduce) {
        priceEl.classList.add("swap");
        setTimeout(update, 250);
      } else {
        update();
      }
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.getAttribute("aria-pressed") === "true") return;
      applyPeriod(btn.dataset.period, true);
    });
  });

  window.addEventListener("resize", movePill);
  applyPeriod("monthly", false);
  requestAnimationFrame(movePill);

  const targets = section.querySelectorAll(".reveal, .plans");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    targets.forEach((el) => io.observe(el));
  }
}
