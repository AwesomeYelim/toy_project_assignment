import { documentHeight, fadeIn, fadeOut, hide, scrollToY } from "./fx";

// menu
export function initGnbMenu(): void {
  const menu = document.querySelectorAll<HTMLElement>(".gnb ul li");
  menu.forEach((item) => {
    item.addEventListener("click", () => {
      menu.forEach((li) => Array.from(li.children).forEach((child) => child.classList.remove("on")));
      Array.from(item.children).forEach((child) => child.classList.add("on"));
    });
  });
}

// topBtn
export function initTopButton(): void {
  const topBtn = document.querySelector<HTMLElement>(".top");
  if (!topBtn) return;
  hide(topBtn);
  topBtn.addEventListener("click", () => {
    // 원본은 e.preventDefault 를 호출하지 않아 href="#" 이동도 함께 일어난다
    if (window.scrollY != 0) {
      scrollToY(0, 500);
    }
  });
  window.addEventListener("scroll", () => {
    const sct = window.scrollY;
    const offset = documentHeight() / 8;
    if (sct >= offset) {
      fadeIn(topBtn);
    } else {
      fadeOut(topBtn);
    }
  });
}
