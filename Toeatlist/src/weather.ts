interface WeatherResponse {
  name: string;
  weather: { main: string }[];
  main: { temp: number };
}

// 키는 저장소에 넣지 않고 .env.local 의 VITE_WEATHER_API_KEY 로 받는다
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function onGeoOk(position: GeolocationPosition): void {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  console.log("You live in", lat, lon);
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  fetch(url)
    .then((response) => response.json() as Promise<WeatherResponse>)
    .then((data) => {
      const city = document.querySelector<HTMLElement>("#weather span:first-child")!;
      const weather = document.querySelector<HTMLElement>("#weather span:last-child")!;
      city.innerText = data.name;
      weather.innerText = `${data.weather[0].main} ${data.main.temp}℃`;
    });
}

function onGeoError(): void {
  alert("Can't find you. No weather for you.");
}

export function initWeather(): void {
  // 키가 없으면 위치도 묻지 않고 날씨 영역을 비워 둔다
  if (!API_KEY) return;
  navigator.geolocation.getCurrentPosition(onGeoOk, onGeoError);
}
