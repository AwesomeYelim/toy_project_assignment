// show/hide, fade, slide, scrollTop 애니메이션을 DOM API 로 구현한 것.
// 요소마다 효과 대기열을 두어 앞의 효과가 끝난 뒤 다음 효과가 시작된다.

type Effect = () => Promise<void>;

const queues = new WeakMap<HTMLElement, Effect[]>();

function enqueue(el: HTMLElement, effect: Effect): void {
  const queue = queues.get(el) ?? [];
  queues.set(el, queue);
  queue.push(effect);
  if (queue.length === 1) void runQueue(el, queue);
}

async function runQueue(el: HTMLElement, queue: Effect[]): Promise<void> {
  while (queue.length) {
    await queue[0]();
    queue.shift();
  }
  queues.delete(el);
}

// swing 곡선
const swing = (p: number): number => 0.5 - Math.cos(p * Math.PI) / 2;

function animate(duration: number, step: (eased: number) => void): Promise<void> {
  return new Promise((resolve) => {
    const began = performance.now();
    const frame = (now: number): void => {
      const progress = Math.min((now - began) / duration, 1);
      step(swing(progress));
      if (progress < 1) requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });
}

// 할 일이 없는 효과도 다음 프레임에 끝난다
const nextFrame = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));

export function isHidden(el: HTMLElement): boolean {
  return getComputedStyle(el).display === "none";
}

const defaultDisplays = new Map<string, string>();

function defaultDisplay(el: HTMLElement): string {
  const known = defaultDisplays.get(el.nodeName);
  if (known) return known;
  const probe = document.body.appendChild(document.createElement(el.nodeName));
  let display = getComputedStyle(probe).display;
  probe.remove();
  if (display === "none") display = "block";
  defaultDisplays.set(el.nodeName, display);
  return display;
}

export function show(el: HTMLElement): void {
  if (el.style.display === "none") el.style.display = "";
  if (isHidden(el)) el.style.display = defaultDisplay(el);
}

export function hide(el: HTMLElement): void {
  el.style.display = "none";
}

// siblings : 같은 부모의 다른 요소 전부
export function siblings(el: Element): HTMLElement[] {
  const parent = el.parentElement;
  if (!parent) return [];
  return Array.from(parent.children).filter((child): child is HTMLElement => child !== el && child instanceof HTMLElement);
}

// index : 같은 부모 안에서의 순서
export function indexInParent(el: Element): number {
  return el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : -1;
}

export function fadeIn(el: HTMLElement, duration = 400): void {
  enqueue(el, async () => {
    if (!isHidden(el)) return nextFrame();
    el.style.opacity = "0";
    show(el);
    await animate(duration, (eased) => (el.style.opacity = String(eased)));
    el.style.opacity = "";
  });
}

export function fadeOut(el: HTMLElement, duration = 400): void {
  enqueue(el, async () => {
    if (isHidden(el)) return nextFrame();
    const from = Number(getComputedStyle(el).opacity);
    await animate(duration, (eased) => (el.style.opacity = String(from * (1 - eased))));
    hide(el);
    el.style.opacity = "";
  });
}

const SLIDE_PROPS = ["height", "paddingTop", "paddingBottom", "marginTop", "marginBottom"] as const;
type SlideProp = (typeof SLIDE_PROPS)[number];

async function slide(el: HTMLElement, down: boolean, duration: number): Promise<void> {
  if (down) show(el);
  const saved = { overflow: el.style.overflow } as Record<SlideProp | "overflow", string>;
  const cs = getComputedStyle(el);
  const full = {} as Record<SlideProp, number>;
  for (const prop of SLIDE_PROPS) {
    saved[prop] = el.style[prop];
    full[prop] = parseFloat(cs[prop]) || 0;
  }
  el.style.overflow = "hidden";
  await animate(duration, (eased) => {
    const ratio = down ? eased : 1 - eased;
    for (const prop of SLIDE_PROPS) el.style[prop] = `${full[prop] * ratio}px`;
  });
  if (!down) hide(el);
  for (const prop of SLIDE_PROPS) el.style[prop] = saved[prop];
  el.style.overflow = saved.overflow;
}

export function slideDown(el: HTMLElement, duration = 400): void {
  enqueue(el, () => (isHidden(el) ? slide(el, true, duration) : nextFrame()));
}

export function slideUp(el: HTMLElement, duration = 400): void {
  enqueue(el, () => (isHidden(el) ? nextFrame() : slide(el, false, duration)));
}

// $('html, body').stop().animate({scrollTop: target}, duration)
let scrollFrame = 0;
export function scrollToY(target: number, duration: number): void {
  cancelAnimationFrame(scrollFrame);
  const start = window.scrollY;
  const began = performance.now();
  const step = (now: number): void => {
    const progress = Math.min((now - began) / duration, 1);
    window.scrollTo(0, start + (target - start) * swing(progress));
    if (progress < 1) scrollFrame = requestAnimationFrame(step);
  };
  scrollFrame = requestAnimationFrame(step);
}

// $(document).height()
export function documentHeight(): number {
  const body = document.body;
  const html = document.documentElement;
  return Math.max(body.scrollHeight, html.scrollHeight, body.offsetHeight, html.offsetHeight, html.clientHeight);
}
