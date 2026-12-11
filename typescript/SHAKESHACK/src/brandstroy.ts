import { initTopButton } from "./shared/common";

initTopButton();

// $(".x").offset().top
const offsetTop = (selector: string): number => {
  const el = document.querySelector(selector);
  if (!el) throw new TypeError(`${selector} not found`);
  return el.getBoundingClientRect().top + window.scrollY;
};

//애니메이션 추가
window.addEventListener("scroll", () => {
  const sct = window.scrollY;
  const cont1Amount = offsetTop(".cont1") - 500;
  const cont2Amount = offsetTop(".cont2") - 500;
  const cont3Amount = offsetTop(".goodnSect") - 500;
  const cont4Amount = offsetTop(".goodNeighCont") - 500;
  const addOn = (selector: string): void => document.querySelectorAll(selector).forEach((el) => el.classList.add("on"));
  if (sct >= cont1Amount) {
    addOn(".cont1 img, .cont1 h4, .cont1 p");
  }
  if (sct >= cont2Amount) {
    addOn(".cont2 img, .cont2 h4, .cont2 p");
  }
  if (sct >= cont3Amount) {
    addOn(".goodnSect .goodnConItem");
  }
  if (sct >= cont4Amount) {
    addOn(".goodNeighCont .box");
  }
});
