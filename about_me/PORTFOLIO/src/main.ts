// Swiper 는 index.html 에서 CDN(unpkg) 스크립트로 불러온다. 쓰는 옵션만 타입으로 적는다.
interface SwiperOptions {
  spaceBetween?: number;
  slidesPerView?: number | "auto";
  freeMode?: boolean;
  scrollbar?: { draggable?: boolean };
  direction?: "horizontal" | "vertical";
  speed?: number;
  autoplay?: { delay?: number; disableOnInteraction?: boolean };
}

declare class Swiper {
  constructor(container: string, options?: SwiperOptions);
}

//2d
new Swiper(".swiper-container", {
  spaceBetween: 0,
  slidesPerView: "auto",
  // centeredSlides: true,
  freeMode: true,
  scrollbar: {
    draggable: true,
  },
  speed: 5000,
  autoplay: {
    delay: 100,
    disableOnInteraction: false,
  },
});

//3d
new Swiper(".mySwiper", {
  spaceBetween: 0,
  slidesPerView: "auto",
  // centeredSlides: true,
  freeMode: true,
  scrollbar: {
    draggable: true,
  },
  direction: "vertical",
  speed: 5000,
  autoplay: {
    delay: 100,
    disableOnInteraction: false,
  },
});
