const SECTION_GAP = 5000;

type Side = "left" | "right" | "top" | "bottom";

const articles = document.querySelectorAll<HTMLElement>("section article");
const menuItems = document.querySelectorAll<HTMLElement>(".menu li");

// 스크롤 이동 (jQuery animate 의 swing 과 같은 곡선)
let scrollFrame = 0;
function scrollToY(target: number, duration: number): void {
  cancelAnimationFrame(scrollFrame);
  const start = window.scrollY;
  const began = performance.now();
  const step = (now: number): void => {
    const progress = Math.min((now - began) / duration, 1);
    const eased = 0.5 - Math.cos(progress * Math.PI) / 2;
    window.scrollTo(0, start + (target - start) * eased);
    if (progress < 1) scrollFrame = requestAnimationFrame(step);
  };
  scrollFrame = requestAnimationFrame(step);
}

scrollToY(0, 1500);

// 스크롤컨트롤러
window.addEventListener("scroll", () => {
  const scroll = window.scrollY;

  articles.forEach((article, i) => {
    article.style.transform = `translateZ(${Math.trunc(-SECTION_GAP * i + scroll)}px)`;
    if (scroll >= i * SECTION_GAP && scroll < (i + 1) * SECTION_GAP) {
      articles.forEach((el) => (el.className = ""));
      article.className = "on";
      menuItems.forEach((el) => (el.className = ""));
      menuItems[i].className = "on";
    }
  });
});

// 메뉴클릭시 화면이동
menuItems.forEach((item, i) => {
  item.addEventListener("click", () => {
    menuItems.forEach((el) => (el.className = ""));
    scrollToY(i * SECTION_GAP, 1500);
  });
});

// 구름 움직임
function place(selector: string, position: Partial<Record<Side, number>>): void {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  for (const [side, value] of Object.entries(position)) {
    el.style.setProperty(side, `${value}px`);
  }
}

document.body.addEventListener("mousemove", (e) => {
  const posX = e.pageX / 100;
  const posY = e.pageY / 150;

  place(".obj11", { left: -270 - posX, bottom: -100 - posY });
  place(".obj12", { right: -593 + posX, top: -85 - posY });
  place(".obj13", { left: 100 + posX, bottom: -130 - posY });

  place(".obj21", { right: -710 + posX, bottom: -420 + posY });
  place(".obj22", { right: -50 + posX, bottom: -100 + posY });

  place(".obj31", { right: 110 + posX, bottom: 70 + posY });
  place(".obj32", { left: 100 + posX, bottom: -130 + posY });

  place(".obj41", { left: 350 + posX, bottom: -150 + posY });
  place(".obj42", { right: 167 + posX, top: -255 + posY });
  place(".obj43", { right: -100 + posX, bottom: -120 + posY });

  place(".obj51", { left: -100 + posX, bottom: -290 + posY });
  place(".obj52", { right: 30 + posX, top: 170 + posY });
  place(".obj53", { left: -30 + posX, bottom: -130 + posY });
});

// 타이핑효과
const typingTxt = (document.querySelector(".typing.txt1")?.textContent ?? "").split("");
const typingSpaces = document.querySelectorAll<HTMLElement>(".t_space");
const typingTarget = document.querySelector<HTMLElement>(".t_space.t_1");
let typingIdx = 0;

const typingTimer = setInterval(() => {
  typingSpaces.forEach((el) => el.classList.remove("on"));
  typingSpaces[0]?.classList.add("on");

  if (typingIdx < typingTxt.length) {
    typingTarget?.append(typingTxt[typingIdx]);
    typingIdx++;
  } else {
    clearInterval(typingTimer);
  }
}, 100);
