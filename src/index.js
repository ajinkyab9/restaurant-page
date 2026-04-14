import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadContact } from "./contact.js";
loadHome();

const navButtons = document.querySelectorAll(".cta");

navButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const tab = e.currentTarget.querySelector("span").textContent.toLowerCase();

    if (tab === "home") loadHome();
    if (tab === "menu") loadMenu();
    if (tab === "contact") loadContact();
  });
});