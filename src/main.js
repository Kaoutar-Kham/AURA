import "./styles/main.css";

import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderHero, initHero } from "./sections/hero.js";


const app = document.querySelector("#app");

if (app) {
  app.innerHTML = `
    ${renderNavbar()}
    <main>
      ${renderHero()}
    </main>
  `;

  initNavbar();
  initHero();
}
