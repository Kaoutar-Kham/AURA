export function renderNavbar() {
  if (!document.getElementById("aura-navbar-style")) {
    const style = document.createElement("style");
    style.id = "aura-navbar-style";
    style.textContent = `
      html {
        scroll-behavior: smooth;
        scroll-padding-top: 80px;
      }

      .nav {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 100;
        height: 80px;
        padding: 0 48px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: transparent;
        transition: background 0.4s, height 0.4s, backdrop-filter 0.4s;
      }

      .nav.scrolled {
        height: 68px;
        background: rgba(11, 11, 11, 0.85);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }

      .logo {
        font-family: 'Montserrat', 'Jost', sans-serif;
        font-weight: 300;
        font-size: 22px;
        letter-spacing: 0.2em;
        color: #F3EBDD;
        text-decoration: none;
      }

      .links {
        display: flex;
        gap: 36px;
      }

      .links a {
        position: relative;
        font-family: 'Montserrat', 'Jost', sans-serif;
        font-size: 14px;
        font-weight: 500;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #F3EBDD;
        text-decoration: none;
        padding: 6px 0;
        transition: color 0.3s;
      }

      .links a::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 1px;
        background: linear-gradient(90deg, #C5A28E, #E6C280);
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.3s ease;
      }

      .links a:hover,
      .links a.active {
        color: #E6C280;
      }

      .links a:hover::after,
      .links a.active::after {
        transform: scaleX(1);
      }

      .nav-cta {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 11px 26px;
        border: 1px solid #E6C280;
        border-radius: 0;
        background: transparent;
        color: #E6C280;
        font-family: 'Jost', 'Montserrat', sans-serif;
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        text-decoration: none;
        overflow: hidden;
        transition: color 0.4s ease;
      }

      .nav-cta::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, #C5A28E, #E6C280);
        transform: translateX(-100%);
        transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        z-index: 0;
      }

      .nav-cta span {
        position: relative;
        z-index: 1;
      }

      .nav-cta:hover {
        color: #25211D;
      }

      .nav-cta:hover::before {
        transform: translateX(0);
      }

      .burger {
        display: none;
        background: none;
        border: 0;
        cursor: pointer;
        width: 28px;
        height: 18px;
        position: relative;
      }

      .burger span {
        position: absolute;
        left: 0;
        width: 100%;
        height: 1px;
        background: #F3EBDD;
        transition: 0.3s;
      }

      .burger span:first-child {
        top: 4px;
      }

      .burger span:last-child {
        bottom: 4px;
      }

      .burger.open span:first-child {
        top: 8px;
        transform: rotate(45deg);
      }

      .burger.open span:last-child {
        bottom: 8px;
        transform: rotate(-45deg);
      }

      /* Mobile */
      @media (max-width: 900px) {
        .nav {
          padding: 0 24px;
        }

        .nav-cta {
          display: none;
        }

        .burger {
          display: block;
          z-index: 101;
        }

        .links {
          position: fixed;
          inset: 0;
          background: #0B0B0B;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 28px;
          opacity: 0;
          pointer-events: none;
          transform: translateY(-10px);
          transition: opacity 0.3s, transform 0.3s;
        }

        .links.open {
          opacity: 1;
          pointer-events: auto;
          transform: none;
        }

        .links a {
          font-size: 28px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  return `
    <header class="nav" id="navbar">
      <a href="#hero" class="logo">AURA</a>

      <nav class="links" id="nav-links" aria-label="Primary navigation">
        <a href="#hero">Concept</a>
        <a href="#programs">Programs</a>
        <a href="#trainers">Trainers</a>
        <a href="#gallery">Gallery</a>
        <a href="#pricing">Pricing</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" class="nav-cta" data-book><span>Book a Session</span></a>

      <button
        type="button"
        class="burger"
        id="menu-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded="false"
        aria-controls="nav-links"
      >
        <span></span>
        <span></span>
      </button>
    </header>
  `;
}

export function initNavbar() {
  const navbar = document.getElementById("navbar");
  const burger = document.getElementById("menu-toggle");
  const linksContainer = document.getElementById("nav-links");
  const navAnchors = linksContainer
    ? Array.from(linksContainer.querySelectorAll("a"))
    : [];
  const ctaLink = navbar ? navbar.querySelector(".nav-cta") : null;

  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  const closeMenu = () => {
    if (!burger || !linksContainer) return;
    burger.classList.remove("open");
    linksContainer.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  };

  if (burger && linksContainer) {
    burger.addEventListener("click", () => {
      const isOpen = linksContainer.classList.toggle("open");
      burger.classList.toggle("open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && linksContainer.classList.contains("open")) {
        closeMenu();
      }
    });
  }

  const scrollToHash = (href, e) => {
    if (href && href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight || 80;
        const top =
          target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }
  };

  navAnchors.forEach((link) => {
    link.addEventListener("click", (e) => {
      scrollToHash(link.getAttribute("href"), e);
      navAnchors.forEach((a) => a.classList.remove("active"));
      link.classList.add("active");
      closeMenu();
    });
  });

  ctaLink?.addEventListener("click", (e) => {
    scrollToHash(ctaLink.getAttribute("href"), e);
    closeMenu();
  });
}
