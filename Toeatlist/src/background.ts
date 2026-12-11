// 배경 이미지는 스크립트가 경로를 만들므로 빌드에 들어가도록 import 한다
const imageUrls = import.meta.glob<string>("../img/[0-2].svg", { eager: true, query: "?url", import: "default" });
const images = ["0.svg", "1.svg", "2.svg"];

export function initBackground(): void {
  const chosenImage = images[Math.floor(Math.random() * images.length)];
  const bgImage = document.createElement("img");
  bgImage.src = imageUrls[`../img/${chosenImage}`];
  document.body.appendChild(bgImage);
}
