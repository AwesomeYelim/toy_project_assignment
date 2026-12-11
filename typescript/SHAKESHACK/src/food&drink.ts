import { initGnbMenu, initTopButton } from "./shared/common";
import { hide, indexInParent, show, siblings, slideDown, slideUp } from "./shared/fx";

// 메뉴 탭 이미지는 스크립트가 src 를 바꾸므로 빌드에 들어가도록 import 한다
const tabImages = import.meta.glob<string>("../images/food&drink/[1-7]*.png", { eager: true, query: "?url", import: "default" });
const tabImage = (name: string): string => tabImages[`../images/food&drink/${name}.png`];

// menu
initGnbMenu();

// 컨텐츠
const greenBtns = document.querySelectorAll<HTMLElement>(".greenbox a");
const contents = Array.from(document.querySelectorAll<HTMLElement>("#main article"));
if (contents[0]) {
  show(contents[0]);
  siblings(contents[0]).forEach(hide);
}
contents.forEach((article) => article.querySelectorAll<HTMLElement>(".productList").forEach(hide));

const setTabImage = (btn: HTMLElement, name: string): void => {
  btn.querySelectorAll("img").forEach((img) => img.setAttribute("src", tabImage(name)));
};

greenBtns.forEach((btn) => {
  const idx = indexInParent(btn) + 1;
  setTabImage(btn, String(idx));
  btn.addEventListener("mouseover", () => setTabImage(btn, `${idx}_1`));
  btn.addEventListener("mouseout", () => setTabImage(btn, String(idx)));
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const index = indexInParent(btn);
    setTabImage(btn, `${index + 1}_1`);
    const target = contents[index];
    if (target) {
      show(target);
      siblings(target).forEach(hide);
    }
  });
});

document.querySelectorAll<HTMLElement>(".button").forEach((detailBtn) => {
  detailBtn.addEventListener("click", () => {
    const lists = siblings(detailBtn).filter((el) => el.classList.contains("productList"));
    if (detailBtn.classList.contains("on")) {
      detailBtn.classList.remove("on");
      lists.forEach((el) => slideUp(el));
    } else {
      detailBtn.classList.add("on");
      lists.forEach((el) => slideDown(el));
    }
  });
});

// topBtn
initTopButton();
