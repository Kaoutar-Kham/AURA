// src/sections/gallery.js
import { AURA_GALLERY } from "../data/gallery.js";

// Entry offsets used for directional tile entrance animations
const FROM = [
  [-32, 0],
  [0, 32],
  [32, 0],
  [0, -32],
  [-24, 24],
  [24, -24],
];

// Words displayed in the horizontal marquee band below the mosaic
const MARQUEE_WORDS = [
  "Strength",
  "Pilates",
  "Mobility",
  "Recovery",
  "Private Coaching",
];

// Escape dynamic values before interpolating into HTML strings
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Find 1-based tile index for s8 so its height adjustment matches current order
function getS8TileIndex(list) {
  const idx = list.findIndex((item) => String(item?.src || "").includes("s8"));
  return idx >= 0 ? idx + 1 : 17;
}

// Inject gallery styles and upgrade effects once into document head
function injectAuraGalleryStyles(s8TileClass) {
  const existing = document.getElementById("aura-gallery-styles");
  if (existing) existing.remove();

  const style = document.createElement("style");
  style.id = "aura-gallery-styles";
  style.textContent = `
    #gallery.gallery {
      --black: #0B0B0B;
      --espresso: #110F0D;
      --card: #25211D;
      --gold: #E6C280;
      --gold-deep: #C9A227;
      --sand: #C5A28E;
      --cream: #F5EEE7;

      position: relative;
      overflow-x: clip;
      background: linear-gradient(180deg, var(--black) 0%, var(--espresso) 50%, var(--black) 100%);
      padding: 96px 6%;
      color: var(--cream);
      font-family: 'Jost', sans-serif;
    }

    #gallery.gallery::before {
      content: "";
      position: absolute;
      top: -200px;
      left: 50%;
      width: min(900px, 100vw);
      height: 600px;
      transform: translateX(-50%);
      background: radial-gradient(ellipse at center, rgba(230,194,128,0.09), transparent 70%);
      pointer-events: none;
    }

    #gallery .gallery__inner {
      position: relative;
      z-index: 1;
      max-width: 1240px;
      margin: 0 auto;
    }

    #gallery .gallery__head {
      text-align: center;
      max-width: 680px;
      margin: 0 auto 52px;
    }

    #gallery .label {
      display: inline-block;
      font-family: 'Montserrat', sans-serif;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--sand);
    }

    #gallery h2 {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: clamp(28px, 4.2vw, 48px);
      line-height: 1.15;
      margin: 14px 0;
      color: var(--cream);
    }

    #gallery h2 em {
      font-family: 'Jost', sans-serif;
      font-style: italic;
      font-weight: 400;
      color: var(--gold);
    }

    #gallery .gallery__head p {
      color: rgba(245, 238, 231, 0.72);
      font-size: 15px;
      font-weight: 300;
      line-height: 1.65;
      margin: 0;
    }

    #gallery .mosaic {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
      grid-auto-flow: dense;
    }

    #gallery .tile {
      position: relative;
      overflow: hidden;
      padding: 0;
      border: 1px solid var(--card);
      background: var(--espresso);
      aspect-ratio: 1 / 1;
      display: block;
      text-align: left;
      transform: translate3d(calc(var(--x, 0) * 1px), calc(var(--y, 0) * 1px), 0);
      opacity: 0;
      transition:
        opacity 0.75s ease calc(var(--i, 0) * 0.03s),
        transform 0.85s cubic-bezier(0.22, 0.61, 0.36, 1) calc(var(--i, 0) * 0.03s),
        border-color 0.4s ease;
    }

    #gallery .mosaic.visible .tile {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }

    #gallery .tile--vertical {
      grid-row: span 2;
      aspect-ratio: auto;
      min-height: 340px;
    }

    #gallery .tile--horizontal {
      grid-column: span 2;
      aspect-ratio: 16 / 10;
    }

    /* Fine-tuned ratio for s8 so the bottom edge aligns cleanly with neighboring tiles */
    #gallery .tile.${s8TileClass} {
      aspect-ratio: 5 / 6;
    }

    #gallery .tile__p {
      position: absolute;
      left: 0;
      right: 0;
      top: -6%;
      height: 112%;
      transform: translate3d(0, var(--py, 0px), 0);
      will-change: transform;
    }

    #gallery .tile img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: sepia(0.15) brightness(0.86);
      transition: transform 0.9s cubic-bezier(0.22, 0.61, 0.36, 1), filter 0.5s ease;
    }

    #gallery .tile:hover {
      border-color: var(--gold-deep);
    }

    #gallery .tile:hover img {
      transform: scale(1.05);
      filter: sepia(0.05) brightness(0.98);
    }

    #gallery .tile::before {
      content: "";
      position: absolute;
      inset: 12px;
      z-index: 3;
      border: 1px solid var(--gold);
      opacity: 0;
      transform: scale(1.04);
      transition: opacity 0.6s ease, transform 0.85s cubic-bezier(0.22, 0.61, 0.36, 1);
      pointer-events: none;
    }

    #gallery .tile:hover::before {
      opacity: 0.85;
      transform: scale(1);
    }

    #gallery .marquee {
      margin-top: 64px;
      overflow: hidden;
      border-top: 1px solid var(--card);
      border-bottom: 1px solid var(--card);
      padding: 20px 0;
    }

    #gallery .marquee__track {
      display: flex;
      align-items: center;
      gap: 32px;
      width: max-content;
      animation: auraMarquee 45s linear infinite;
    }

    #gallery .marquee span {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: clamp(24px, 4.8vw, 64px);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: transparent;
      -webkit-text-stroke: 1px var(--sand);
      white-space: nowrap;
      transition: color 0.5s ease;
    }

    #gallery .marquee span:hover {
      color: var(--gold);
      -webkit-text-stroke-color: var(--gold);
    }

    #gallery .marquee i {
      font-style: normal;
      font-size: 28px;
      color: var(--gold-deep);
    }

    @keyframes auraMarquee {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }

    #gallery .gallery__foot {
      text-align: center;
      margin-top: 48px;
    }

    #gallery .btn {
      display: inline-block;
      font-family: 'Montserrat', sans-serif;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      text-decoration: none;
      padding: 14px 30px;
      color: var(--black);
      background: linear-gradient(135deg, var(--gold), var(--sand));
      transition: transform 0.35s ease, box-shadow 0.35s ease;
    }

    #gallery .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 28px rgba(230, 194, 128, 0.25);
    }

    #gallery .g-cursor {
      position: fixed;
      top: 0;
      left: 0;
      z-index: 50;
      width: 86px;
      height: 86px;
      margin: -43px 0 0 -43px;
      border: 1px solid var(--gold);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Montserrat', sans-serif;
      font-size: 10px;
      letter-spacing: 0.22em;
      color: var(--gold);
      background: rgba(11, 11, 11, 0.45);
      backdrop-filter: blur(4px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.35s ease;
      will-change: transform;
    }

    #gallery .g-cursor.on { opacity: 1; }

    #gallery .lightbox {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(11, 11, 11, 0.94);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    #gallery .lightbox[hidden] { display: none; }

    #gallery .lightbox__box {
      position: relative;
      max-width: min(92vw, 1040px);
      max-height: 88vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    #gallery .lightbox__box img {
      max-width: 100%;
      max-height: 76vh;
      object-fit: contain;
      border: 1px solid var(--card);
    }

    #gallery .lightbox__caption {
      font-size: 13px;
      color: var(--sand);
      margin: 0;
      text-align: center;
    }

    #gallery .lightbox__close,
    #gallery .lightbox__nav {
      position: fixed;
      top: 50%;
      transform: translateY(-50%);
      background: var(--espresso);
      color: var(--gold);
      border: 1px solid var(--gold-deep);
      width: 40px;
      height: 40px;
      cursor: pointer;
      font-size: 18px;
      z-index: 95;
    }

    #gallery .lightbox__close {
      top: 18px;
      right: 18px;
      transform: none;
    }

    #gallery .lightbox__prev { left: 18px; }
    #gallery .lightbox__next { right: 18px; }

    #gallery .reveal {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.75s ease, transform 0.75s cubic-bezier(0.22, 0.61, 0.36, 1);
    }

    #gallery .reveal.visible {
      opacity: 1;
      transform: none;
    }

    @media (hover: none), (pointer: coarse) {
      #gallery .g-cursor { display: none; }
    }

    @media (hover: hover) and (pointer: fine) {
      #gallery .tile { cursor: none; }
    }

    @media (max-width: 1000px) {
      #gallery .mosaic { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      #gallery .marquee { margin-top: 48px; padding: 16px 0; }
    }

    @media (max-width: 640px) {
      #gallery.gallery { padding: 64px 4.5%; }
      #gallery .gallery__head { margin-bottom: 36px; }
      #gallery .mosaic { grid-template-columns: minmax(0, 1fr); gap: 14px; }
      #gallery .tile {
        --x: 0;
        --y: 0;
        transform: none;
        aspect-ratio: 4 / 3;
      }
      #gallery .mosaic.visible .tile { transform: none; }
      #gallery .tile--horizontal { grid-column: auto; aspect-ratio: 4 / 3; }
      #gallery .tile--vertical { grid-row: auto; aspect-ratio: 4 / 3; min-height: 0; }
      #gallery .tile.${s8TileClass} { aspect-ratio: 4 / 3; }
      #gallery .tile__p { top: 0; height: 100%; transform: none; }
      #gallery .marquee { margin-top: 40px; padding: 14px 0; }
      #gallery .marquee__track { gap: 22px; }
      #gallery .marquee span { font-size: 22px; }
      #gallery .marquee i { font-size: 20px; }
      #gallery .gallery__foot { margin-top: 36px; }
      #gallery .btn { padding: 12px 24px; }
      #gallery .lightbox__close { top: 12px; right: 12px; width: 36px; height: 36px; }
      #gallery .lightbox__prev { left: 8px; width: 34px; height: 34px; }
      #gallery .lightbox__next { right: 8px; width: 34px; height: 34px; }
    }

    @media (prefers-reduced-motion: reduce) {
      #gallery .reveal,
      #gallery .tile {
        opacity: 1;
        transform: none;
        transition: none;
      }
      #gallery .marquee__track { animation: none; }
      #gallery .tile__p { transform: none; }
      #gallery .tile::before,
      #gallery .tile img { transition: none; }
    }
  `;
  document.head.appendChild(style);
}

// Render a single mosaic tile with directional entrance and parallax wrapper
function renderTile(img, index) {
  const [x, y] = FROM[index % FROM.length];
  const src = encodeURI(String(img.src || ""));
  const type =
    img.type === "vertical" || img.type === "horizontal" ? img.type : "square";

  return `
    <button
      type="button"
      class="tile tile--${escapeHtml(type)} g${index + 1}"
      style="--i:${index};--x:${x};--y:${y}"
      data-index="${index}"
      aria-label="Open image ${index + 1}"
    >
      <span class="tile__p">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(img.alt || "")}" loading="eager" />
      </span>
    </button>
  `;
}

// Render the repeated keyword marquee strip
function renderMarquee() {
  const row = MARQUEE_WORDS.map(
    (w) => `<span>${escapeHtml(w)}</span><i aria-hidden="true">·</i>`,
  ).join("");

  return `
    <div class="marquee reveal" aria-hidden="true">
      <div class="marquee__track">${row}${row}${row}${row}</div>
    </div>
  `;
}

// Render the complete gallery section markup
export function renderGallery(images) {
  const list = Array.isArray(images) && images.length ? images : AURA_GALLERY;

  return `
    <section class="gallery" id="gallery" aria-labelledby="gallery-heading">
      <div class="gallery__inner">
        <header class="gallery__head reveal">
          <span class="label">THE SPACE</span>
          <h2 id="gallery-heading">Designed to <em>Inspire.</em></h2>
          <p>A calm, private environment built for focus, comfort, and results.</p>
        </header>

        <div class="mosaic">
          ${list.map(renderTile).join("")}
        </div>

        ${renderMarquee()}

        <div class="gallery__foot reveal">
          <a href="#contact" class="btn">BOOK A VISIT</a>
        </div>
      </div>

      <div class="g-cursor" aria-hidden="true">VIEW</div>

      <div class="lightbox" id="galleryLightbox" role="dialog" aria-modal="true" aria-label="Image preview" hidden>
        <button type="button" class="lightbox__close" aria-label="Close preview">×</button>
        <button type="button" class="lightbox__nav lightbox__prev" aria-label="Previous image">‹</button>
        <div class="lightbox__box">
          <img id="galleryLightboxImg" src="" alt="" />
          <p id="galleryLightboxCaption" class="lightbox__caption"></p>
        </div>
        <button type="button" class="lightbox__nav lightbox__next" aria-label="Next image">›</button>
      </div>
    </section>
  `;
}

// Initialize scroll reveal, parallax, custom desktop cursor, and lightbox controls
export function initGallery(images) {
  const section = document.getElementById("gallery");
  if (!section) return;

  const list = Array.isArray(images) && images.length ? images : AURA_GALLERY;
  const s8TileClass = `g${getS8TileIndex(list)}`;
  injectAuraGalleryStyles(s8TileClass);

  const tiles = Array.from(section.querySelectorAll(".tile"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 640px)").matches;

  if (!reduce && !isMobile) {
    const layers = Array.from(section.querySelectorAll(".tile__p"));
    let ticking = false;

    const parallax = () => {
      const vh = window.innerHeight;
      layers.forEach((layer) => {
        const r = layer.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = ((r.top + r.height / 2 - vh / 2) / vh) * -22;
        layer.style.setProperty("--py", `${offset.toFixed(1)}px`);
      });
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(parallax);
        }
      },
      { passive: true },
    );
    window.addEventListener("resize", parallax);
    parallax();
  }

  const cursor = section.querySelector(".g-cursor");
  const mosaic = section.querySelector(".mosaic");
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  if (cursor && mosaic && finePointer && !reduce) {
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let running = false;

    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      if (running) requestAnimationFrame(loop);
    };

    mosaic.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!running) {
        cx = tx;
        cy = ty;
        running = true;
        requestAnimationFrame(loop);
      }
    });

    tiles.forEach((tile) => {
      tile.addEventListener("mouseenter", () => cursor.classList.add("on"));
      tile.addEventListener("mouseleave", () => cursor.classList.remove("on"));
    });

    mosaic.addEventListener("mouseleave", () => {
      running = false;
      cursor.classList.remove("on");
    });
  }

  const targets = section.querySelectorAll(".reveal, .mosaic");
  const revealAll = () => {
    targets.forEach((el) => el.classList.add("visible"));
  };

  if (reduce || isMobile || !("IntersectionObserver" in window)) {
    revealAll();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "80px 0px" },
    );
    targets.forEach((el) => observer.observe(el));

    // Safety net in case fast scrolling skips observer callback
    setTimeout(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 200) {
          el.classList.add("visible");
        }
      });
    }, 600);
  }

  // Lightbox preview interactions
  const lightbox = section.querySelector("#galleryLightbox");
  const lbImg = section.querySelector("#galleryLightboxImg");
  const lbCaption = section.querySelector("#galleryLightboxCaption");
  const closeBtn = section.querySelector(".lightbox__close");
  const prevBtn = section.querySelector(".lightbox__prev");
  const nextBtn = section.querySelector(".lightbox__next");

  let activeIndex = 0;

  const showAt = (idx) => {
    if (!list.length || !lbImg) return;
    activeIndex = (idx + list.length) % list.length;
    const item = list[activeIndex];
    lbImg.src = encodeURI(String(item.src || ""));
    lbImg.alt = String(item.alt || "");
    if (lbCaption) lbCaption.textContent = String(item.alt || "");
  };

  const openAt = (idx) => {
    if (!lightbox) return;
    showAt(idx);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeBox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  tiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const idx = Number(tile.getAttribute("data-index")) || 0;
      openAt(idx);
    });
  });

  closeBtn?.addEventListener("click", closeBox);
  prevBtn?.addEventListener("click", () => showAt(activeIndex - 1));
  nextBtn?.addEventListener("click", () => showAt(activeIndex + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeBox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeBox();
    if (e.key === "ArrowLeft") showAt(activeIndex - 1);
    if (e.key === "ArrowRight") showAt(activeIndex + 1);
  });
}
