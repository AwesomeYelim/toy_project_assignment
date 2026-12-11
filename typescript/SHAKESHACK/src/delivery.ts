import { initGnbMenu, initTopButton } from "./shared/common";
import { fadeIn } from "./shared/fx";

// menu
initGnbMenu();

document.querySelectorAll<HTMLElement>(".preload").forEach((el) => fadeIn(el, 2000));

//   topBtn
initTopButton();
