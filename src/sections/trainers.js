// src/sections/trainers.js

const AURA_TRAINERS = [
  {
    slug: "yassine-alaoui",
    name: "Yassine Alaoui",
    role: "Head Strength Coach",
    specialty: "Strength & Conditioning",
    bio: "Ten years of coaching experience. Yassine helps members build lasting strength with a focus on technique and safe progression.",
    credentials: "NSCA-CSCS · 10 yrs experience",
    image: "images/Yassine Alaoui.png",
    alt: "Yassine Alaoui, head strength coach, in a dark studio",
    delay: "0s",
  },
  {
    slug: "salma-bennani",
    name: "Salma Bennani",
    role: "Pilates & Mobility Coach",
    specialty: "Pilates Reformer · Mobility",
    bio: "Salma blends controlled movement and breathwork to improve posture, flexibility, and core stability.",
    credentials: "STOTT Pilates · 8 yrs experience",
    image: "images/Salma Bennani.png",
    alt: "Salma Bennani, Pilates and mobility coach, in warm studio light",
    delay: "0.15s",
  },
  {
    slug: "lina-cherkaoui",
    name: "Lina Cherkaoui",
    role: "Private Coach",
    specialty: "Private Coaching · Executive Express",
    bio: "Lina builds fully personalized programs around your goals, lifestyle, and pace, with consistent follow-up.",
    credentials: "Precision Nutrition L1 · 9 yrs experience",
    image: "images/Lina Cherkaoui.png",
    alt: "Lina Cherkaoui, private coach, in a moody studio",
    delay: "0.3s",
  },
];

function injectAuraTrainersStyles() {
  if (document.getElementById("aura-trainers-styles")) return;

  const style = document.createElement("style");
  style.id = "aura-trainers-styles";
  style.textContent = `
    #trainers.trainers {
      --black: #0B0B0B;
      --espresso: #110F0D;
      --card: #25211D;
      --gold: #E6C280;
      --gold-deep: #C9A227;
      --sand: #C5A28E;
      --cream: #F5EEE7;

      background: linear-gradient(180deg, var(--black) 0%, var(--espresso) 50%, var(--black) 100%);
      padding: 120px 6%;
      color: var(--cream);
      font-family: 'Jost', sans-serif;
    }

    #trainers .trainers__inner { max-width: 1300px; margin: 0 auto; }

    #trainers .trainers__head { text-align: center; max-width: 720px; margin: 0 auto 60px; }

    #trainers .label {
      display: inline-block;
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--sand);
    }

    #trainers h2 {
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: clamp(34px, 5vw, 56px);
      line-height: 1.15;
      margin: 18px 0;
      color: var(--cream);
    }

    #trainers h2 em {
      font-family: 'Jost', sans-serif;
      font-style: italic;
      font-weight: 400;
      color: var(--gold);
    }

    #trainers .trainers__head p {
      color: rgba(245, 238, 231, 0.72);
      font-size: 17px;
      font-weight: 300;
      line-height: 1.7;
      margin: 0;
    }

    #trainers .stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      max-width: 900px;
      margin: 0 auto 80px;
      padding: 30px 0;
      border-top: 1px solid var(--card);
      border-bottom: 1px solid var(--card);
      text-align: center;
    }

    #trainers .stats strong {
      display: block;
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: 34px;
      color: var(--gold);
    }

    #trainers .stats span {
      font-size: 12px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--sand);
    }

    #trainers .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 28px;
    }

    #trainers .card {
      background: var(--espresso);
      border: 1px solid var(--card);
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: border-color 0.6s ease, transform 0.6s ease, box-shadow 0.6s ease;
    }

    #trainers .card:hover {
      border-color: var(--gold-deep);
      transform: translateY(-8px);
      box-shadow: 0 20px 50px rgba(201, 162, 39, 0.12);
    }

    #trainers .card__img {
      position: relative;
      aspect-ratio: 3 / 4;
      overflow: hidden;
    }

    #trainers .card__img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
      filter: sepia(0.2) brightness(0.8);
      clip-path: inset(100% 0 0 0);
      transition: transform 1.2s cubic-bezier(0.22, 0.61, 0.36, 1),
                  filter 0.8s ease,
                  clip-path 1.4s cubic-bezier(0.22, 0.61, 0.36, 1) var(--d, 0s);
    }

    #trainers .card.visible .card__img img { clip-path: inset(0 0 0 0); }

    #trainers .card:hover .card__img img {
      transform: scale(1.06);
      filter: sepia(0.1) brightness(0.95);
    }

    #trainers .card__img::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(11,11,11,0.95) 0%, rgba(11,11,11,0.15) 60%, transparent 100%);
      opacity: 0.75;
      transition: opacity 0.6s ease;
      pointer-events: none;
    }

    #trainers .card:hover .card__img::after { opacity: 1; }

    #trainers .card__body {
      padding: 28px 28px 32px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    #trainers .role {
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--sand);
    }

    #trainers .card h3 {
      position: relative;
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
      font-size: 24px;
      margin: 10px 0 14px;
      padding-bottom: 14px;
      color: var(--cream);
      transition: color 0.5s ease;
    }

    #trainers .card h3::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: 0;
      height: 1px;
      width: 100%;
      background: var(--gold);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.8s cubic-bezier(0.22, 0.61, 0.36, 1);
    }

    #trainers .card:hover h3 { color: var(--gold); }
    #trainers .card:hover h3::after { transform: scaleX(1); }

    #trainers .specialty {
      font-size: 13px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--gold-deep);
      margin-bottom: 14px;
    }

    #trainers .bio {
      font-size: 15.5px;
      font-weight: 300;
      line-height: 1.7;
      color: rgba(245, 238, 231, 0.72);
      margin: 0 0 18px;
      flex: 1;
      opacity: 0.6;
      transform: translateY(10px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }

    #trainers .card:hover .bio { opacity: 1; transform: none; }

    #trainers .creds {
      font-size: 12px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--sand);
      padding-top: 16px;
      border-top: 1px solid var(--card);
    }

    #trainers .link {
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

    #trainers .link span { display: inline-block; transition: transform 0.5s ease; }
    #trainers .card:hover .link { color: var(--gold); }
    #trainers .card:hover .link span { transform: translateX(8px); }

    #trainers .trainers__foot { text-align: center; margin-top: 80px; }

    #trainers .trainers__foot p {
      color: rgba(245, 238, 231, 0.72);
      font-size: 17px;
      font-weight: 300;
      margin: 0 0 28px;
    }

    #trainers .btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

    #trainers .btn {
      position: relative;
      overflow: hidden;
      font-family: 'Montserrat', sans-serif;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      padding: 16px 34px;
      text-decoration: none;
      transition: all 0.5s ease;
    }

    #trainers .btn--gold { color: var(--black); background: linear-gradient(135deg, var(--gold), var(--sand)); }

    #trainers .btn--gold::after {
      content: "";
      position: absolute;
      top: 0;
      left: -120%;
      width: 60%;
      height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
      transform: skewX(-20deg);
      transition: left 0.9s ease;
    }

    #trainers .btn--gold:hover::after { left: 140%; }
    #trainers .btn--gold:hover { box-shadow: 0 10px 30px rgba(230,194,128,0.3); transform: translateY(-3px); }
    #trainers .btn--ghost { color: var(--gold); border: 1px solid var(--gold); }
    #trainers .btn--ghost:hover { background: var(--gold); color: var(--black); }

    #trainers .reveal {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 1s ease var(--d, 0s), transform 1s cubic-bezier(0.22, 0.61, 0.36, 1) var(--d, 0s);
    }

    #trainers .reveal.visible { opacity: 1; transform: none; }

    @media (max-width: 1000px) {
      #trainers .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      #trainers .stats { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 640px) {
      #trainers .grid { grid-template-columns: 1fr; }
      #trainers.trainers { padding: 80px 5%; }
      #trainers .card:hover { transform: none; }
      #trainers .bio { opacity: 1; transform: none; }
    }

    @media (prefers-reduced-motion: reduce) {
      #trainers .reveal { opacity: 1; transform: none; transition: none; }
      #trainers .card__img img { clip-path: none; transition: none; }
      #trainers .card, #trainers .bio, #trainers .link span, #trainers .btn { transition: none; }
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

function renderTrainerCard(t) {
  if (!t || typeof t !== "object") return "";
  const delay = t.delay || "0s";
  const safeSrc = encodeURI(String(t.image || ""));

  return `
    <article class="card reveal" style="--d:${escapeHtml(delay)}">
      <div class="card__img">
        <img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(t.alt || t.name)}" loading="lazy" />
      </div>
      <div class="card__body">
        <span class="role">${escapeHtml(t.role)}</span>
        <h3>${escapeHtml(t.name)}</h3>
        <div class="specialty">${escapeHtml(t.specialty)}</div>
        <p class="bio">${escapeHtml(t.bio)}</p>
        <div class="creds">${escapeHtml(t.credentials)}</div>
        <a href="#contact" class="link" data-trainer="${escapeHtml(t.slug)}">
          Book with ${escapeHtml(String(t.name).split(" ")[0])} <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `;
}

export function renderTrainers(trainers) {
  const list =
    Array.isArray(trainers) && trainers.length ? trainers : AURA_TRAINERS;

  return `
    <section class="trainers" id="trainers" aria-labelledby="trainers-heading">
      <div class="trainers__inner">
        <header class="trainers__head reveal">
          <span class="label">OUR TRAINERS</span>
          <h2 id="trainers-heading">Guided by <em>Experts.</em></h2>
          <p>Certified coaches who combine technical precision with a calm, personal approach, so every session feels intentional.</p>
        </header>

        <div class="stats reveal">
          <div><strong>3</strong><span>Expert coaches</span></div>
          <div><strong>25+</strong><span>Years combined</span></div>
          <div><strong>100%</strong><span>Certified</span></div>
          <div><strong>1:1</strong><span>Personal attention</span></div>
        </div>

        <div class="grid">
          ${list.map(renderTrainerCard).join("")}
        </div>

        <div class="trainers__foot reveal">
          <p>Not sure who fits you best? We'll match you with the right coach.</p>
          <div class="btns">
            <a href="#contact" class="btn btn--gold">BOOK A SESSION</a>
            <a href="#programs" class="btn btn--ghost">VIEW PROGRAMS</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initTrainers() {
  const section = document.getElementById("trainers");
  if (!section) return;

  injectAuraTrainersStyles();

  const targets = section.querySelectorAll(".reveal");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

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

  targets.forEach((el) => observer.observe(el));
}
