export function renderHero() {
  return `<section id="hero" aria-label="Welcome to AURA"></section>`;
}

export function initHero() {
  const heroSection = document.querySelector("#hero");
  if (!heroSection) return;

  if (!document.querySelector("#aura-hero-tresse-styles")) {
    const style = document.createElement("style");
    style.id = "aura-hero-tresse-styles";
    style.textContent = `
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        width: 100% !important;
        display: block !important;
        overflow-x: hidden;
        background-color: #25211D;
        font-family: 'Jost', sans-serif;
        scroll-behavior: smooth;
        scroll-padding-top: 80px;
      }

      #app {
        width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      @keyframes auraHeroLetterOutlineFill {
        0% {
          color: transparent;
          -webkit-text-stroke: 1.1px currentColor;
          opacity: 0.45;
          transform: translate3d(0, 8px, 0);
        }
        55% {
          color: transparent;
          -webkit-text-stroke: 1.1px currentColor;
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
        100% {
          color: var(--aura-fill-color, currentColor);
          -webkit-text-stroke: 0px transparent;
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
      }

      @keyframes auraHeroBgZoom {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.04);
        }
      }

      .aura-hero-section {
        position: relative;
        width: 100%;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        background-color: #25211D;
        padding: 96px 24px 64px;
        box-sizing: border-box;
      }

      .aura-hero-bg-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        z-index: 0;
        animation: auraHeroBgZoom 16s ease-in-out infinite;
        will-change: transform;
      }

      .aura-hero-scrim {
        position: absolute;
        inset: 0;
        z-index: 1;
        background: linear-gradient(
          180deg,
          rgba(37, 33, 29, 0.55) 0%,
          rgba(37, 33, 29, 0.48) 50%,
          rgba(37, 33, 29, 0.72) 100%
        );
        pointer-events: none;
      }

      .aura-hero-content {
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 960px;
        margin: 0 auto;
        padding: 40px 20px;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }

      .aura-hero-eyebrow {
        font-family: 'Jost', sans-serif;
        font-size: clamp(11px, 1.1vw, 13px);
        font-weight: 500;
        letter-spacing: 0.32em;
        text-transform: uppercase;
        color: rgba(245, 238, 231, 0.92);
        margin: 0 0 18px;
        line-height: 1.5;
      }

      .aura-hero-title {
        font-family: 'Jost', sans-serif;
        font-size: clamp(42px, 6.5vw, 82px);
        font-weight: 500;
        line-height: 1.05;
        letter-spacing: -0.01em;
        color: #F5EEE7;
        margin: 0;
        text-shadow: 0 4px 24px rgba(0, 0, 0, 0.45);
      }

      .aura-hero-desc {
        margin: 22px auto 0;
        max-width: 660px;
        font-family: 'Jost', sans-serif;
        font-size: clamp(14px, 1.45vw, 17px);
        font-weight: 400;
        line-height: 1.65;
        color: rgba(245, 238, 231, 0.92);
        text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
      }

      .aura-hero-actions {
        margin-top: 32px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 16px;
      }

      .aura-letter-outline-fill {
        display: inline-block;
        color: transparent;
        -webkit-text-stroke: 1.1px var(--aura-fill-color, currentColor);
        animation: auraHeroLetterOutlineFill 0.72s cubic-bezier(0.22, 1, 0.36, 1) var(--aura-char-delay, 0s) both;
        will-change: color, opacity, transform;
      }

      .aura-word-group {
        display: inline-block;
        white-space: nowrap;
      }

      .aura-word-italic {
        font-style: italic;
        font-weight: 400;
      }

      /* Bouton AURA carré + remplissage doré men l-isser */
      .aura-shine-btn {
        position: relative;
        overflow: hidden;
        isolation: isolate;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 15px 40px;
        border: 1px solid #E6C280;
        border-radius: 0;
        background: transparent;
        color: #E6C280;
        font-family: 'Jost', sans-serif;
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        text-decoration: none;
        cursor: pointer;
        transition: color 0.4s ease;
      }

      .aura-shine-btn::before {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, #C5A28E, #E6C280);
        transform: translateX(-100%);
        transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        z-index: -1;
      }

      .aura-shine-btn span {
        position: relative;
        z-index: 1;
      }

      .aura-shine-btn:hover,
      .aura-shine-btn:focus-visible {
        color: #25211D;
      }

      .aura-shine-btn:hover::before,
      .aura-shine-btn:focus-visible::before {
        transform: translateX(0);
      }

      .aura-shine-btn--ghost {
        border-color: rgba(245, 238, 231, 0.55);
        color: #F5EEE7;
      }

      .aura-shine-btn--ghost:hover,
      .aura-shine-btn--ghost:focus-visible {
        border-color: #E6C280;
        color: #25211D;
      }

      @media (max-width: 640px) {
        .aura-hero-section {
          padding: 88px 16px 56px;
        }

        .aura-hero-content {
          padding: 24px 8px;
        }

        .aura-shine-btn {
          padding: 14px 30px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .aura-letter-outline-fill,
        .aura-hero-bg-img,
        .aura-shine-btn,
        .aura-shine-btn::before {
          animation: none !important;
          color: var(--aura-fill-color, currentColor) !important;
          -webkit-text-stroke: 0px transparent !important;
          transform: none !important;
          opacity: 1 !important;
          transition: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  let charCursor = 0;

  const renderOutlineToFillText = (
    text,
    startSec = 0.05,
    stepSec = 0.018,
    fillColor = "#F5EEE7",
    wordExtraClass = "",
  ) =>
    text
      .trim()
      .split(/\s+/)
      .map((word) => {
        const lettersHtml = Array.from(word)
          .map((ch) => {
            const delay = (startSec + charCursor * stepSec).toFixed(3);
            charCursor += 1;
            return `<span class="aura-letter-outline-fill" style="--aura-char-delay: ${delay}s; --aura-fill-color: ${fillColor};">${ch}</span>`;
          })
          .join("");

        return `<span class="aura-word-group ${wordExtraClass}">${lettersHtml}</span>`;
      })
      .join(" ");

  const eyebrowHtml = renderOutlineToFillText(
    "Welcome to AURA ",
    0.05,
    0.014,
    "#F5EEE7",
  );

  const h1Before = renderOutlineToFillText("Elevate", 0.22, 0.022, "#F5EEE7");
  const h1Accent = renderOutlineToFillText(
    "Your Energy",
    0.34,
    0.022,
    "#E6C280",
    "aura-word-italic",
  );
  const h1After = renderOutlineToFillText("Daily.", 0.52, 0.022, "#F5EEE7");

  const descHtml = renderOutlineToFillText(
    "Intentional strength, grounded movement, and restorative sessions crafted with precision and calm to elevate your body, focus, and everyday balance.",
    0.72,
    0.008,
    "#F5EEE7",
  );

  heroSection.className = "aura-hero-section";

  heroSection.innerHTML = `
    <img
      id="aura-hero-bg"
      src="/images/hero1.png"
      alt="AURA Studio - Elevate Your Energy Daily"
      class="aura-hero-bg-img"
      loading="eager"
    />

    <div class="aura-hero-scrim" aria-hidden="true"></div>

    <div class="aura-hero-content">
      <p class="aura-hero-eyebrow">
        ${eyebrowHtml}
      </p>

      <h1 class="aura-hero-title">
        ${h1Before} ${h1Accent} ${h1After}
      </h1>

      <p class="aura-hero-desc">
        ${descHtml}
      </p>

      <div class="aura-hero-actions">
        <a
          href="#contact"
          data-book
          data-nav-link
          class="aura-shine-btn"
        >
          <span>Join Aura</span>
        </a>

        <a
          href="#programs"
          data-nav-link
          class="aura-shine-btn aura-shine-btn--ghost"
        >
          <span>Explore Programs</span>
        </a>
      </div>
    </div>
  `;

  const heroImg = heroSection.querySelector("#aura-hero-bg");
  if (heroImg instanceof HTMLImageElement) {
    const fallbackSources = [
      "/images/hero/hero.png",
      "/images/hero2.png",
      "/images/hero3.png",
      "/images/hero.png",
      "/images/hero.jpg",
    ];
    let fallbackIndex = 0;

    heroImg.addEventListener("error", () => {
      if (fallbackIndex < fallbackSources.length) {
        heroImg.src = fallbackSources[fallbackIndex++];
      }
    });
  }

  heroSection.querySelectorAll("[data-nav-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
}
