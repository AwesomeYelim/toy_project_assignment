// 시계
export function initClock(): void {
  const clock = document.querySelector<HTMLElement>("#clock")!;

  function getClock(): void {
    const date = new Date();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    clock.innerText = `${hours} : ${minutes} : ${seconds}`;
  }
  getClock();
  setInterval(getClock, 1000);
}
