import { fullpage } from "./shared/fullpage";
import { fadeIn, fadeOut, hide, show, siblings } from "./shared/fx";
import { initGnbMenu } from "./shared/common";

const fullpageEl = document.querySelector<HTMLElement>("#fullpage");
if (fullpageEl) {
  fullpage(fullpageEl, {
    navigation: true,
  });
}

// menu
initGnbMenu();

// scroll
window.addEventListener("scroll", () => {
  // 원본의 `sct == sec3Sct` (숫자와 객체 비교) 는 늘 거짓이라 옮기지 않았다
  if (document.querySelector("#section2")?.classList.contains("active")) {
    document.querySelectorAll(".begin, .beginTxt").forEach((el) => el.classList.add("fadeIn"));
  }
});

// carousel
const carouselItems = Array.from(document.querySelectorAll<HTMLElement>(".carouselList a"));
let currentIdx = 0;
console.log(carouselItems);
const carouselCount = carouselItems.length;
if (carouselItems[0]) {
  show(carouselItems[0]);
  siblings(carouselItems[0]).forEach(hide);
}
setInterval(() => {
  const next = (currentIdx + 1) % carouselCount;
  fadeOut(carouselItems[currentIdx]);
  fadeIn(carouselItems[next]);
  currentIdx = next;
}, 6000);

// blockquo
const blockQuoCont = document.querySelectorAll(".ushg_blockQuo");
document.querySelectorAll(".blockquo").forEach((blockQuo) => {
  blockQuo.addEventListener("mouseenter", () => blockQuoCont.forEach((el) => el.classList.add("on")));
  blockQuo.addEventListener("mouseleave", () => blockQuoCont.forEach((el) => el.classList.remove("on")));
});

// window resize
window.addEventListener("resize", () => {
  if (document.documentElement.clientWidth < 769) {
    document.querySelector("div#fullpage")?.setAttribute("id", "nonthumb");
  }
});
