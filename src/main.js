
import "./styles/main.css";

import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderHero, initHero } from "./sections/hero.js";
import { renderPrograms, initPrograms } from "./sections/programs.js";
import { renderTrainers, initTrainers } from "./sections/trainers.js";

const app = document.querySelector("#app");

if (app) {
  app.innerHTML = `
    ${renderNavbar()}
    <main>
      ${renderHero()}
      ${renderPrograms()}
      ${renderTrainers()}
    </main>
  `;

  initNavbar();
  initHero();
  initPrograms();
  initTrainers();
}
