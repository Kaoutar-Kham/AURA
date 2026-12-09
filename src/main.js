// src/main.js
import "./styles/main.css";

import { AURA_GALLERY } from "./data/gallery.js";
import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderHero, initHero } from "./sections/hero.js";
import { renderPrograms, initPrograms } from "./sections/programs.js";
import { renderTrainers, initTrainers } from "./sections/trainers.js";
import { renderGallery, initGallery } from "./sections/gallery.js";
import { renderContact, initContact } from "./sections/contact.js";

// Mount all page sections and initialize their interactive modules
const app = document.querySelector("#app");

if (app) {
  app.innerHTML = `
    ${renderNavbar()}
    <main>
      ${renderHero()}
      ${renderPrograms()}
      ${renderTrainers()}
      ${renderGallery(AURA_GALLERY)}
      ${renderContact()}
    </main>
  `;

  initNavbar();
  initHero();
  initPrograms();
  initTrainers();
  initGallery(AURA_GALLERY);
  initContact();
}
