// src/main.js
import "./styles/main.css";

import { AURA_GALLERY } from "./data/gallery.js";
import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderHero, initHero } from "./sections/hero.js";
import { renderPrograms, initPrograms } from "./sections/programs.js";
import { renderTrainers, initTrainers } from "./sections/trainers.js";
import { renderGallery, initGallery } from "./sections/gallery.js";
import { renderPricing, initPricing } from "./sections/pricing.js";
import { renderContact, initContact } from "./sections/contact.js";
import { renderFooter, initFooter } from "./components/footer.js";

const app = document.querySelector("#app");

if (app) {
  app.innerHTML = `
    ${renderNavbar()}
    <main>
      ${renderHero()}
      ${renderPrograms()}
      ${renderTrainers()}
      ${renderGallery(AURA_GALLERY)}
      ${renderPricing()}
      ${renderContact()}
    </main>
    ${renderFooter()}
  `;

  initNavbar();
  initHero();
  initPrograms();
  initTrainers();
  initGallery(AURA_GALLERY);
  initPricing();
  initContact();
  initContactFx();
  initFooter();
}
