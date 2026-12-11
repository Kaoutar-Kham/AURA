export function renderNavbar() {
  if (!document.getElementById("aura-navbar-style")) {
    const style = document.createElement("style");
    style.id = "aura-navbar-style";
    style.textContent = `
      html, body {
        max-width: 100%;
        overflow-x: hidden;
      }

      html {
        scroll-behavior: smooth;
        scroll-padding-top: 72px;
      }

      body.menu-open {
        overflow: hidden;
      }

      #navbar.nav {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 100;
        height: 72px;
        padding: 0 36px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: transparent;
        transition: background 0.4s, height 0.4s, backdrop-filter 0.4s;
      }

      #navbar.nav.scrolled {
        height: 62px;
        background: rgba(11, 11, 11, 0.88);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }

      #navbar .logo {
        font-family: 'Montserrat', 'Jost', sans-serif;
        font-weight: 400;
        font-size: 19px;
        letter-spacing: 0.2em;
        color: #F3EBDD;
        text-decoration: none;
      }

      #navbar .links {
        display: flex;
        gap: 32px;
      }

      #navbar .links a {
        position: relative;
        font-family: 'Montserrat', 'Jost', sans-serif;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #F3EBDD;
        text-decoration: none;
        padding: 6px 0;
        transition: color 0.3s;
      }

      #navbar .links a::after {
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

      #navbar .links a:hover,
      #navbar .links a.active {
        color: #E6C280;
      }

      #navbar .links a:hover::after,
      #navbar .links a.active::after {
        transform: scaleX(1);
      }

      #navbar .nav-cta {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 9px 20px;
        border: 1px solid #E6C280;
        border-radius: 0;
        background: transparent;
        color: #E6C280;
        font-family: 'Jost', 'Montserrat', sans-serif;
        font-size: 11px;
        font-weight: 500;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        text-decoration: none;
        overflow: hidden;
        transition: color 0.4s ease;
      }

      #navbar .nav-cta::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, #C5A28E, #E6C280);
        transform: translateX(-100%);
        transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        z-index: 0;
      }

      #navbar .nav-cta span {
        position: relative;
        z-index: 1;
      }

      #navbar .nav-cta:hover {
        color: #25211D;
      }

      #navbar .nav-cta:hover::before {
        transform: translateX(0);
      }

      #navbar .burger {
        display: none;
        background: none;
        border: 0;
        cursor: pointer;
        width: 26px;
        height: 18px;
        position: relative;
      }

      #navbar .burger span {
        position: absolute;
        left: 0;
        width: 100%;
        height: 1px;
        background: #F3EBDD;
        transition: 0.3s;
      }

      #navbar .burger span:first-child {
        top: 4px;
      }

      #navbar .burger span:last-child {
        bottom: 4px;
      }

      #navbar .burger.open span:first-child {
        top: 8px;
        transform: rotate(45deg);
      }

      #navbar .burger.open span:last-child {
        bottom: 8px;
        transform: rotate(-45deg);
      }

      /* Mobile */
      @media (max-width: 900px) {
        html {
          scroll-padding-top: 64px;
        }

        #navbar.nav {
          height: 64px;
          padding: 0 20px;
        }

        #navbar.nav.scrolled {
          height: 58px;
        }

        #navbar .logo {
          font-size: 16px;
          letter-spacing: 0.18em;
          z-index: 102;
        }

        #navbar .nav-cta {
          display: none;
        }

        #navbar .burger {
          display: block;
          z-index: 102;
        }

        #navbar .links {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100dvh;
          z-index: 101;
          background: #0B0B0B;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 20px;
          opacity: 0;
          pointer-events: none;
          transform: translateY(-8px);
          transition: opacity 0.3s, transform 0.3s;
        }

        #navbar .links.open {
          opacity: 1;
          pointer-events: auto;
          transform: none;
        }

        #navbar .links a {
          font-size: 15px;
          letter-spacing: 0.14em;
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

  const setMenuState = (open) => {
    if (!burger || !linksContainer) return;
    burger.classList.toggle("open", open);
    linksContainer.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  };

  if (burger && linksContainer) {
    burger.addEventListener("click", () => {
      const isOpen = !linksContainer.classList.contains("open");
      setMenuState(isOpen);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && linksContainer.classList.contains("open")) {
        setMenuState(false);
      }
    });
  }

  const scrollToHash = (href, e) => {
    if (href && href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight || 72;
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
      setMenuState(false);
    });
  });

  ctaLink?.addEventListener("click", (e) => {
    scrollToHash(ctaLink.getAttribute("href"), e);
    setMenuState(false);
  });
}
