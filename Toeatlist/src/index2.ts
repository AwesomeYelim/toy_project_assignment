import { initLogin } from "./shared/login";
import { initClock } from "./clock";
import { initBackground } from "./background";
import { initToeat } from "./toeat";
import { initWeather } from "./weather";

// 원본은 스크립트 태그 5개라 하나가 오류를 내도 나머지는 실행됐다
// (저장된 이름 없이 열면 login 이 오류를 낸다). 원본 순서대로 따로 실행하고 오류는 그대로 올린다
[initLogin, initClock, initBackground, initToeat, initWeather].forEach((init) => {
  try {
    init();
  } catch (error) {
    setTimeout(() => {
      throw error;
    });
  }
});
