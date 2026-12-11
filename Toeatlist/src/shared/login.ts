// 로그인 폼
// index.html 과 index2.html 이 같이 쓴다. index2.html 에는 #login-form 이 주석 처리되어 있어
// 저장된 이름이 없으면 원본처럼 loginForm 이 null 이라 오류가 난다
const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

export function initLogin(): void {
  const loginForm = document.querySelector<HTMLFormElement>("#login-form");
  const loginInput = document.querySelector<HTMLInputElement>("#login-form input");
  const greeting = document.querySelector<HTMLElement>("#greeting")!;

  function onLoginSubmit(event: SubmitEvent): void {
    event.preventDefault();
    loginForm!.classList.add(HIDDEN_CLASSNAME);
    const username = loginInput!.value;
    localStorage.setItem(USERNAME_KEY, username);
    paintGreetings(username);
  }

  function paintGreetings(username: string): void {
    greeting.innerText = `Hello ${username}`;
    greeting.classList.remove(HIDDEN_CLASSNAME);
  }

  const saveUsername = localStorage.getItem(USERNAME_KEY);

  if (saveUsername === null) {
    loginForm!.classList.remove(HIDDEN_CLASSNAME);
    loginForm!.addEventListener("submit", onLoginSubmit);
  } else {
    paintGreetings(saveUsername);
  }
}
