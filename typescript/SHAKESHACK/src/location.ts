import { initGnbMenu, initTopButton } from "./shared/common";
import { fadeIn, fadeOut, hide, indexInParent, show, siblings } from "./shared/fx";

// menu
initGnbMenu();

document.querySelectorAll<HTMLElement>(".preload").forEach((el) => fadeIn(el, 2000));

document.querySelectorAll(".main a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll<HTMLElement>(".sec1").forEach((el) => fadeOut(el));
    document.querySelectorAll<HTMLElement>(".sec2").forEach((el) => fadeIn(el, 2000));
  });
});

// 상세보기
const sec3 = Array.from(document.querySelectorAll<HTMLElement>(".sec3"));
const maps = Array.from(document.querySelectorAll<HTMLElement>(".maps"));
const detailPage = Array.from(document.querySelectorAll<HTMLElement>(".sec3 > div"));
sec3.forEach(hide);
document.querySelectorAll<HTMLElement>(".box").forEach((detailBtn) => {
  detailBtn.addEventListener("click", () => {
    sec3.forEach(show);
    const idx = indexInParent(detailBtn);
    for (const list of [maps, detailPage]) {
      const target = list[idx];
      if (target) {
        show(target);
        siblings(target).forEach(hide);
      }
    }
  });
});

// top
initTopButton();
