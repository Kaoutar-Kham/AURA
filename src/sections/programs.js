// src/sections/programs.js

const AURA_PROGRAMS = [
  {
    slug: "strength-lab",
    title: "Strength Lab",
    description:
      "Progressive strength training guided by expert coaches. Master your technique with premium barbells, dumbbells, and racks.",
    meta: "60 min · All levels",
    image: "images/01-strength-lab.png",
    alt: "Strength Lab session in a dark studio",
    delay: "0s",
  },
  {
    slug: "sculpt-tone",
    title: "Sculpt & Tone",
    description:
      "Targeted sessions to define and refine your body with control, rhythm, and precision.",
    meta: "45 min · Intermediate",
    image: "images/02-sculpt-tone.png",
    alt: "Sculpt and Tone controlled workout on mat with light weights",
    delay: "0.15s",
  },
  {
    slug: "mobility-restore",
    title: "Mobility & Restore",
    description:
      "Deep stretching, breathwork, and active recovery to release tension and restore your balance.",
    meta: "50 min · All levels",
    image: "images/03-mobility-restore.png",
    alt: "Mobility and Restore deep stretching in warm architectural light",
    delay: "0.3s",
  },
  {
    slug: "pilates-reformer",
    title: "Pilates Reformer",
    description:
      "Build core strength, posture, and flexibility in small, intimate classes.",
    meta: "55 min · Small group",
    image: "images/04-pilates-reformer.png",
    alt: "Pilates Reformer guided posture alignment in warm lighting",
    delay: "0s",
  },
  {
    slug: "private-coaching",
    title: "Private Coaching",
    description:
      "A fully personalized one-to-one program built around your goals, your pace, and your schedule.",
    meta: "By appointment",
    image: "images/05-private-coaching.png",
    alt: "Private Coaching one-to-one session guiding lower-body movement",
    delay: "0.15s",
  },
  {
    slug: "executive-express",
    title: "Executive Express",
    description:
      "A focused, high-intensity 30-minute session for busy schedules, with no compromise on results.",
    meta: "30 min · All levels",
    image: "images/06-executive-express.png",
    alt: "Executive Express focused high-intensity workout in warm studio lighting",
    delay: "0.3s",
  },
];

function injectAuraProgramsStyles() {
  if (document.getElementById("aura-programs-styles")) return;

  const style = document.createElement("style");
  style.id = "aura-programs-styles";
  style.textContent = `
    #programs.programs {
      --black: #0B0B0B;
      --espresso: #110F0D;
      --card: #25211D;
      --gold: #E6C280;
      --gold-deep: #C9A227;
      --sand: #C5A28E;
      --cream: #F5EEE7;

      background: linear-gradient(180deg, var(--espresso) 0%, var(--black) 50%, var(--espresso) 100%);
      padding: 120px 6%;
      color: var(--cream);
      font-family: 'Jost', sans-serif;
    }

    #programs .programs__inner {
      max-width: 1300px;
      margin: 0 auto;
    }

    #programs .programs__head {
      text-align: center;
      max-width: 720px;
      margin: 0 auto 70px;
    }

    #programs .label {
      display: inline-block;
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--sand);
    }

    #programs h2 {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: clamp(34px, 5vw, 56px);
      line-height: 1.15;
      margin: 18px 0;
      color: var(--cream);
    }

    #programs h2 em {
      font-family: 'Jost', sans-serif;
      font-style: italic;
      font-weight: 400;
      color: var(--gold);
    }

    #programs .programs__head p {
      color: rgba(245, 238, 231, 0.72);
      font-size: 17px;
      font-weight: 300;
      line-height: 1.7;
      margin: 0;
    }

    #programs .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 28px;
    }

    #programs .card {
      background: var(--espresso);
      border: 1px solid var(--card);
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: border-color 0.6s ease, transform 0.6s ease, box-shadow 0.6s ease;
    }

    #programs .card:hover {
      border-color: var(--gold-deep);
      transform: translateY(-8px);
      box-shadow: 0 20px 50px rgba(201, 162, 39, 0.12);
    }

    #programs .card__img {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
    }

    #programs .card__img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
      filter: sepia(0.2) brightness(0.8);
      transition: transform 1.2s cubic-bezier(0.22, 0.61, 0.36, 1), filter 0.8s ease;
    }

    #programs .card:hover .card__img img {
      transform: scale(1.08);
      filter: sepia(0.1) brightness(0.95);
    }

    #programs .card__img::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to top,
        rgba(11, 11, 11, 0.95) 0%,
        rgba(11, 11, 11, 0.2) 60%,
        transparent 100%
      );
      opacity: 0.75;
      transition: opacity 0.6s ease;
      pointer-events: none;
    }

    #programs .card:hover .card__img::after {
      opacity: 1;
    }

    #programs .card__body {
      padding: 28px 28px 32px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    #programs .card h3 {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: 24px;
      margin: 0 0 12px;
      color: var(--cream);
      transition: color 0.5s ease;
    }

    #programs .card:hover h3 {
      color: var(--gold);
    }

    #programs .card p {
      font-size: 15.5px;
      font-weight: 300;
      line-height: 1.7;
      color: rgba(245, 238, 231, 0.72);
      margin: 0 0 18px;
      flex: 1;
    }

    #programs .meta {
      font-size: 12px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--sand);
      padding-top: 16px;
      border-top: 1px solid var(--card);
    }

    #programs .link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 18px;
      color: var(--cream);
      text-decoration: none;
      font-family: 'Montserrat', sans-serif;
      font-size: 13px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      transition: color 0.4s ease;
      align-self: flex-start;
    }

    #programs .link::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 2;
    }

    #programs .link span {
      display: inline-block;
      transition: transform 0.5s ease;
    }

    #programs .card:hover .link,
    #programs .link:focus-visible {
      color: var(--gold);
      outline: none;
    }

    #programs .card:hover .link span,
    #programs .link:focus-visible span {
      transform: translateX(8px);
    }

    #programs .programs__foot {
      text-align: center;
      margin-top: 80px;
    }

    #programs .programs__foot p {
      color: rgba(245, 238, 231, 0.72);
      font-size: 17px;
      font-weight: 300;
      margin: 0 0 28px;
    }

    #programs .btns {
      display: flex;
      gap: 16px;
      justify-content: center;
      flex-wrap: wrap;
    }

    #programs .btn {
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      padding: 16px 34px;
      text-decoration: none;
      transition: all 0.5s ease;
    }

    #programs .btn--gold {
      color: var(--black);
      background: linear-gradient(135deg, var(--gold), var(--sand));
    }

    #programs .btn--gold:hover {
      box-shadow: 0 10px 30px rgba(230, 194, 128, 0.3);
      transform: translateY(-3px);
    }

    #programs .btn--ghost {
      color: var(--gold);
      border: 1px solid var(--gold);
    }

    #programs .btn--ghost:hover {
      background: var(--gold);
      color: var(--black);
    }

    #programs .reveal {
      opacity: 0;
      transform: translateY(40px);
      transition:
        opacity 1s ease var(--d, 0s),
        transform 1s cubic-bezier(0.22, 0.61, 0.36, 1) var(--d, 0s);
    }

    #programs .reveal.visible {
      opacity: 1;
      transform: none;
    }

    @media (max-width: 1000px) {
      #programs .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 640px) {
      #programs .grid {
        grid-template-columns: 1fr;
      }

      #programs.programs {
        padding: 80px 5%;
      }

      #programs .card:hover {
        transform: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #programs .reveal {
        opacity: 1;
        transform: none;
        transition: none;
      }

      #programs .card,
      #programs .card__img img,
      #programs .card__img::after,
      #programs .link span,
      #programs .btn {
        transition: none;
      }
    }
  `;
  document.head.appendChild(style);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCardMarkup(program) {
  if (!program || typeof program !== "object") return "";

  const slug = program.slug || "";
  const title = program.title || "Signature Program";
  const description = program.description || "";
  const meta = program.meta || "";
  const image = program.image || "images/01-strength-lab.png";
  const alt = program.alt || title;
  const delay = program.delay || "0s";

  return `
    <article class="card reveal" style="--d:${escapeHtml(delay)}">
      <div class="card__img">
        <img src="${escapeHtml(image)}" alt="${escapeHtml(alt)}" loading="lazy" />
      </div>
      <div class="card__body">
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        <div class="meta">${escapeHtml(meta)}</div>
        <a href="/program.html?p=${encodeURIComponent(slug)}" class="link" data-program="${escapeHtml(title)}">
          Discover <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `;
}

export function renderPrograms(programs) {
  const list =
    Array.isArray(programs) && programs.length ? programs : AURA_PROGRAMS;
  const cardsHtml = list.map(renderCardMarkup).join("");

  return `
    <section class="programs" id="programs" aria-labelledby="programs-heading">
      <div class="programs__inner">
        <header class="programs__head reveal">
          <span class="label">OUR PROGRAMS</span>
          <h2 id="programs-heading">Train with <em>Intention.</em></h2>
          <p>Six signature formats designed to build strength, restore balance, and sharpen focus, at every level, in a space made for calm and precision.</p>
        </header>

        <div class="grid">
          ${cardsHtml}
        </div>

        <div class="programs__foot reveal">
          <p>Not sure where to begin? Our coaches will guide you to the right program.</p>
          <div class="btns">
            <a href="#contact" class="btn btn--gold" data-book>BOOK A SESSION</a>
            <a href="#programs" class="btn btn--ghost">VIEW ALL PROGRAMS</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initPrograms(options = {}) {
  const section = document.getElementById("programs");
  if (!section) return;

  injectAuraProgramsStyles();

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = section.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("visible"));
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
      { threshold: 0.15 },
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  const bookSessionBtn = section.querySelector("[data-book]");
  bookSessionBtn?.addEventListener("click", (e) => {
    const contactSection = document.getElementById("contact");
    if (!contactSection) return;

    e.preventDefault();
    const navbar = document.getElementById("navbar");
    const navHeight = navbar ? navbar.offsetHeight || 80 : 80;
    const top =
      contactSection.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduce ? "auto" : "smooth",
    });
  });

  section.querySelectorAll(".link[data-program]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const programTitle = link.getAttribute("data-program");
      const selected = AURA_PROGRAMS.find(
        (item) => item.title === programTitle,
      );

      if (typeof options.onSelectProgram === "function") {
        event.preventDefault();
        event.stopImmediatePropagation();
        options.onSelectProgram(selected || { title: programTitle });
        return;
      }

      section.dispatchEvent(
        new CustomEvent("aura:program-selected", {
          detail: selected || { title: programTitle },
          bubbles: true,
        }),
      );

      event.preventDefault();
      event.stopImmediatePropagation();
      const url = link.getAttribute("href");
      let fade = document.querySelector(".page-fade");
      if (!fade) {
        fade = document.createElement("div");
        fade.className = "page-fade";
        fade.style.cssText =
          "position:fixed;inset:0;background:#0B0B0B;z-index:9999;opacity:0;pointer-events:none;transition:opacity .6s ease;";
        document.body.appendChild(fade);
      }
      requestAnimationFrame(() => {
        fade.style.opacity = "1";
      });
      setTimeout(() => {
        window.location.href = url;
      }, 600);
    });
  });
}
