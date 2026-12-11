const menuItems = document.querySelectorAll<HTMLElement>("#menu li");
const sections = document.querySelectorAll<HTMLElement>("section");

// 창 높이 (jQuery $(window).height() 와 같은 값)
function windowHeight(): number {
  return document.documentElement.clientHeight;
}

// 스크롤 이동 (jQuery animate 처럼 앞 이동이 끝난 뒤 차례로, swing 곡선)
let scrollQueue: Promise<void> = Promise.resolve();
function scrollToY(target: number, duration: number): void {
  scrollQueue = scrollQueue.then(
    () =>
      new Promise<void>((done) => {
        const root = document.documentElement;
        const start = root.scrollTop;
        const began = performance.now();
        const step = (now: number): void => {
          const progress = Math.min((now - began) / duration, 1);
          const eased = 0.5 - Math.cos(progress * Math.PI) / 2;
          root.scrollTop = start + (target - start) * eased;
          if (progress < 1) requestAnimationFrame(step);
          else done();
        };
        requestAnimationFrame(step);
      }),
  );
}

// 메뉴 클릭시 on클래스 상태를 유지
menuItems.forEach((item, i) => {
  // i : "li" 인덱스 번호 구하기
  item.addEventListener("click", () => {
    menuItems.forEach((el) => (el.className = ""));
    item.classList.add("on");

    const hg = windowHeight(); //"section" 높이값 구하기
    const nowtop = hg * i; //section 페이지 top위치를 계산

    scrollToY(nowtop, 700);
  });
});

// 윈도우 창 높이값 구하기
function fitSections(): void {
  const hg = windowHeight();
  sections.forEach((section) => (section.style.height = `${hg}px`));
}

fitSections();

// 윈도우 창 자동 높이값 구하기
window.addEventListener("resize", fitSections);

//마우스 움직임에 반응하는 이미지
type Side = "left" | "right" | "bottom";

function place(selector: string, position: Partial<Record<Side, number>>): void {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  for (const [side, value] of Object.entries(position)) {
    el.style.setProperty(side, `${value}px`);
  }
}

sections.forEach((section) => {
  section.addEventListener("mousemove", (e) => {
    // 마우스 가로와 세로의 좌표값을 추출
    const posx = e.pageX;
    const posy = e.pageY;

    //첫번째 section 이미지를 반응
    place(".p11", { bottom: 0 - posy / 20, right: 0 - posx / 20 });
    place(".p12", { bottom: 10 + posy / 20, left: 100 + posx / 20 });

    //두번째 section 이미지를 반응
    place(".p21", { bottom: -60 - posy / 20, left: 0 - posx / 20 });
    place(".p22", { bottom: -120 + posy / 20, right: 30 + posx / 20 });

    //세번째 section 이미지를 반응
    place(".p31", { bottom: 30 - posy / 20, right: 10 - posx / 20 });

    //네번째 section 이미지를 반응
    place(".p42", { bottom: -170 + posy / 20, left: 20 + posx / 20 });
  });
});
