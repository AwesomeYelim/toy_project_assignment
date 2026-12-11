// fullPage.js 2.9.7 중 이 사이트가 쓰는 기본값 + navigation 동작만 옮긴 것.
// 휠·키보드·터치·마우스 가운데 버튼으로 한 화면씩 이동, 오른쪽 내비게이션 점, 주소 #번호 로 시작 위치 지정,
// 창 크기 변경 시 높이 재계산. 클래스 이름은 원본과 같게 두어 js/fullpage.css 를 그대로 쓴다.

interface FullpageOptions {
  navigation: boolean;
}

const SCROLLING_SPEED = 700;
const EASING_CSS3 = "ease";
const TOUCH_SENSITIVITY = 5;
const FOCUSABLE = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]';

export function fullpage(container: HTMLElement, options: FullpageOptions): void {
  const html = document.documentElement;
  if (html.classList.contains("fp-enabled")) return;

  const body = document.body;
  const sections = Array.from(container.querySelectorAll<HTMLElement>(".section"));
  const isTouchDevice = /(iPhone|iPod|iPad|Android|playbook|silk|BlackBerry|BB10|Windows Phone|Tizen|Bada|webOS|IEMobile|Opera Mini)/.test(navigator.userAgent);
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  let windowsHeight = html.clientHeight;
  let scrollingSpeed = SCROLLING_SPEED;
  let canScroll = true;
  let isResizing = false;
  let controlPressed = false;
  let isWindowFocused = true;
  let previousDestTop = 0;
  let afterSectionLoadsId = 0;
  let keydownId = 0;
  let resizeId = 0;
  let scrollings: number[] = [];
  let prevTime = Date.now();
  let oldPageY = 0;
  let touchStartY = 0;
  let touchEndY = 0;
  let previousHeight = windowsHeight;

  const activeSection = (): HTMLElement | undefined => sections.find((s) => s.classList.contains("active"));
  const sectionIndex = (s: HTMLElement): number => sections.indexOf(s);

  // ---------- 화면 구성 (prepareDom) ----------
  container.style.height = "100%";
  container.style.position = "relative";
  container.classList.add("fullpage-wrapper");
  html.classList.add("fp-enabled");

  sections.forEach((section, index) => {
    section.classList.add("fp-section");
    if (!index && !activeSection()) section.classList.add("active");
    section.style.height = `${windowsHeight}px`;
    // verticalCentered: 내용을 fp-tableCell 로 감싼다
    section.classList.add("fp-table");
    const cell = document.createElement("div");
    cell.className = "fp-tableCell";
    cell.style.height = `${windowsHeight}px`;
    while (section.firstChild) cell.appendChild(section.firstChild);
    section.appendChild(cell);
  });

  let nav: HTMLElement | null = null;
  if (options.navigation) {
    nav = document.createElement("div");
    nav.id = "fp-nav";
    nav.className = "right";
    const ul = document.createElement("ul");
    sections.forEach(() => {
      const li = document.createElement("li");
      li.innerHTML = '<a href="#"><span></span></a>';
      ul.appendChild(li);
    });
    nav.appendChild(ul);
    body.appendChild(nav);
    nav.style.marginTop = `-${parseFloat(getComputedStyle(nav).height) / 2}px`;
    const start = activeSection();
    if (start) ul.children[sectionIndex(start)]?.querySelector("a")?.classList.add("active");
  }

  activeSection()?.classList.add("fp-completely");

  // ---------- autoScrolling ----------
  for (const el of [html, body]) {
    el.style.overflow = "hidden";
    el.style.height = "100%";
  }
  container.style.touchAction = "none";
  const startSection = activeSection();
  if (startSection) silentScroll(positionTop(startSection));

  setBodyClass();

  // ---------- 이동 ----------
  function positionTop(el: HTMLElement): number {
    return el.getBoundingClientRect().top - container.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).marginTop) || 0);
  }

  function transformContainer(translate: string, animated: boolean): void {
    if (animated) {
      container.classList.remove("fp-notransition");
      container.style.transition = `all ${scrollingSpeed}ms ${EASING_CSS3}`;
    } else {
      container.classList.add("fp-notransition");
    }
    container.style.transform = translate;
    setTimeout(() => container.classList.remove("fp-notransition"), 10);
  }

  function silentScroll(top: number): void {
    transformContainer(`translate3d(0px, -${Math.round(top)}px, 0px)`, false);
  }

  function getDestinationPosition(element: HTMLElement): number {
    const top = positionTop(element);
    let position = top;
    const isScrollingDown = top > previousDestTop;
    const outerHeight = element.offsetHeight;
    const sectionBottom = position - windowsHeight + outerHeight;

    if (outerHeight > windowsHeight) {
      if (!isScrollingDown) position = sectionBottom;
    } else if (isScrollingDown || (isResizing && element === element.parentElement?.lastElementChild)) {
      position = sectionBottom;
    }
    previousDestTop = position;
    return position;
  }

  function scrollPage(element: HTMLElement | undefined): void {
    if (!element) return;
    const current = activeSection();
    const dtop = getDestinationPosition(element);
    if (current === element && !isResizing) return;

    element.classList.add("active");
    sections.forEach((s) => s !== element && s.classList.remove("active"));
    canScroll = false;
    setBodyClass();

    transformContainer(`translate3d(0px, -${Math.round(dtop)}px, 0px)`, true);
    const loaded = (): void => afterSectionLoads(element);
    if (scrollingSpeed) {
      clearTimeout(afterSectionLoadsId);
      afterSectionLoadsId = window.setTimeout(loaded, scrollingSpeed);
    } else {
      loaded();
    }
    activateNavDots(sectionIndex(element));
  }

  function afterSectionLoads(element: HTMLElement): void {
    element.classList.add("fp-completely");
    sections.forEach((s) => s !== element && s.classList.remove("fp-completely"));
    canScroll = true;
  }

  function activateNavDots(index: number): void {
    if (!nav) return;
    nav.querySelectorAll(".active").forEach((el) => el.classList.remove("active"));
    nav.querySelectorAll("li")[index]?.querySelector("a")?.classList.add("active");
  }

  function setBodyClass(): void {
    const section = activeSection();
    const text = String(section ? Array.from(section.parentElement?.children ?? []).indexOf(section) : -1);
    body.className = body.className.replace(/\b\s?fp-viewing-[^\s]+\b/g, "");
    body.classList.add(`fp-viewing-${text}`);
  }

  function moveSectionUp(): void {
    const current = activeSection();
    if (current) scrollPage(sections[sectionIndex(current) - 1]);
  }

  function moveSectionDown(): void {
    const current = activeSection();
    if (current) scrollPage(sections[sectionIndex(current) + 1]);
  }

  // moveTo(번호): 1부터 센다. 원본처럼 음수는 뒤에서부터 센다
  function moveTo(sectionAnchor: string | number): void {
    const index = Number(sectionAnchor) - 1;
    scrollPage(sections[index < 0 ? index + sections.length : index]);
  }

  function silentMoveTo(sectionAnchor: number): void {
    scrollingSpeed = 0;
    moveTo(sectionAnchor);
    scrollingSpeed = SCROLLING_SPEED;
  }

  // ---------- 마우스 휠 ----------
  function getAverage(elements: number[], number: number): number {
    const lastElements = elements.slice(Math.max(elements.length - number, 1));
    const sum = lastElements.reduce((acc, value) => acc + value, 0);
    return Math.ceil(sum / number);
  }

  document.addEventListener("wheel", (e) => {
    const curTime = Date.now();
    const isNormalScroll = document.querySelector(".fp-completely")?.classList.contains("fp-normal-scroll") ?? false;
    if (controlPressed || isNormalScroll) return;

    const value = -e.deltaY || -e.detail;
    const delta = Math.max(-1, Math.min(1, value));
    const isScrollingVertically = Math.abs(e.deltaX) < Math.abs(e.deltaY);

    if (scrollings.length > 149) scrollings.shift();
    scrollings.push(Math.abs(value));

    const timeDiff = curTime - prevTime;
    prevTime = curTime;
    if (timeDiff > 200) scrollings = [];

    if (canScroll) {
      const averageEnd = getAverage(scrollings, 10);
      const averageMiddle = getAverage(scrollings, 70);
      const isAccelerating = averageEnd >= averageMiddle;
      if (isAccelerating && isScrollingVertically) {
        if (delta < 0) moveSectionDown();
        else moveSectionUp();
      }
    }
  });

  // 마우스 가운데 버튼을 누른 채 움직이면 이동
  function mouseMoveHandler(e: MouseEvent): void {
    if (canScroll) {
      if (e.pageY < oldPageY) moveSectionUp();
      else if (e.pageY > oldPageY) moveSectionDown();
    }
    oldPageY = e.pageY;
  }
  container.addEventListener("mousedown", (e) => {
    if (e.button === 1) {
      oldPageY = e.pageY;
      container.addEventListener("mousemove", mouseMoveHandler);
    }
  });
  container.addEventListener("mouseup", (e) => {
    if (e.button === 1) container.removeEventListener("mousemove", mouseMoveHandler);
  });

  // ---------- 터치 ----------
  if (isTouchDevice || isTouch) {
    const isReallyTouch = (e: Event): boolean => !("pointerType" in e) || (e as PointerEvent).pointerType != "mouse";
    const pageY = (e: TouchEvent): number => e.touches[0].pageY;

    body.addEventListener("touchmove", (e) => {
      if (isReallyTouch(e)) e.preventDefault();
    });
    container.addEventListener("touchstart", (e) => {
      if (isReallyTouch(e)) touchStartY = pageY(e);
    });
    container.addEventListener(
      "touchmove",
      (e) => {
        if (!isReallyTouch(e)) return;
        e.preventDefault();
        touchEndY = pageY(e);
        if (canScroll && Math.abs(touchStartY - touchEndY) > (html.clientHeight / 100) * TOUCH_SENSITIVITY) {
          if (touchStartY > touchEndY) moveSectionDown();
          else if (touchEndY > touchStartY) moveSectionUp();
        }
      },
      { passive: false },
    );
  }

  // ---------- 키보드 ----------
  function onTab(e: KeyboardEvent): void {
    const section = activeSection();
    if (!section) return;
    const focusable = Array.from(section.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getAttribute("tabindex") !== "-1");
    let focused = document.activeElement instanceof HTMLElement && document.activeElement !== body ? document.activeElement : null;
    const focusFirst = (): HTMLElement | null => {
      e.preventDefault();
      focusable[0]?.focus();
      return focusable[0] ?? null;
    };
    if (focused) {
      if (!focused.closest(".fp-section.active")) focused = focusFirst();
    } else {
      focusFirst();
    }
    if ((!e.shiftKey && focused && focused === focusable[focusable.length - 1]) || (e.shiftKey && focused && focused === focusable[0])) {
      e.preventDefault();
    }
  }

  function onKeydown(e: KeyboardEvent): void {
    if (!canScroll && ![37, 39].includes(e.keyCode)) return;
    switch (e.keyCode) {
      case 38:
      case 33:
        moveSectionUp();
        break;
      case 32:
        if (e.shiftKey) {
          moveSectionUp();
          break;
        }
      /* falls through */
      case 40:
      case 34:
        moveSectionDown();
        break;
      case 36:
        moveTo(1);
        break;
      case 35:
        moveTo(sections.length);
        break;
    }
  }

  document.addEventListener("keydown", (e) => {
    clearTimeout(keydownId);
    const active = document.activeElement;
    if (e.keyCode === 9) {
      onTab(e);
    } else if (
      !(active instanceof HTMLTextAreaElement || active instanceof HTMLInputElement || active instanceof HTMLSelectElement) &&
      !(active instanceof HTMLElement && (active.getAttribute("contentEditable") === "true" || active.getAttribute("contentEditable") === ""))
    ) {
      if ([40, 38, 32, 33, 34].includes(e.keyCode)) e.preventDefault();
      controlPressed = e.ctrlKey;
      keydownId = window.setTimeout(() => onKeydown(e), 150);
    }
  });
  document.addEventListener("keyup", (e) => {
    if (isWindowFocused) controlPressed = e.ctrlKey;
  });
  window.addEventListener("blur", () => {
    isWindowFocused = false;
    controlPressed = false;
  });

  // ---------- 내비게이션 점 ----------
  nav?.addEventListener("click", (e) => {
    const link = e.target instanceof Element ? e.target.closest("a") : null;
    if (!link) return;
    e.preventDefault();
    const li = link.parentElement;
    if (li) scrollPage(sections[Array.from(li.parentElement?.children ?? []).indexOf(li)]);
  });

  // ---------- 창 크기 변경 (reBuild) ----------
  function reBuild(): void {
    isResizing = true;
    windowsHeight = html.clientHeight;
    sections.forEach((section) => {
      section.querySelectorAll<HTMLElement>(".fp-tableCell").forEach((cell) => (cell.style.height = `${windowsHeight}px`));
      section.style.height = `${windowsHeight}px`;
    });
    const current = activeSection();
    const index = current ? sectionIndex(current) : 0;
    if (index) silentMoveTo(index + 1);
    isResizing = false;
  }

  window.addEventListener("resize", () => {
    if (isTouchDevice) {
      const active = document.activeElement;
      if (!(active instanceof HTMLTextAreaElement || active instanceof HTMLInputElement || active instanceof HTMLSelectElement)) {
        const currentHeight = html.clientHeight;
        if (Math.abs(currentHeight - previousHeight) > (20 * Math.max(previousHeight, currentHeight)) / 100) {
          reBuild();
          previousHeight = currentHeight;
        }
      }
    } else {
      clearTimeout(resizeId);
      resizeId = window.setTimeout(reBuild, 350);
    }
  });

  // ---------- 주소의 #번호 ----------
  function sectionFromHash(): string | undefined {
    const hash = window.location.hash;
    if (!hash.length) return undefined;
    const parts = hash.replace("#", "").split("/");
    return hash.indexOf("#/") > -1 ? "/" + parts[1] : decodeURIComponent(parts[0]);
  }

  function scrollToAnchor(): void {
    const section = sectionFromHash();
    if (section) moveTo(section);
  }

  window.addEventListener("hashchange", () => {
    const section = sectionFromHash();
    if (section && section.length) moveTo(section);
  });

  if (document.readyState === "complete") scrollToAnchor();
  window.addEventListener("load", scrollToAnchor);
}
