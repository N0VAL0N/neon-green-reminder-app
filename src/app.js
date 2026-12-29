// Telegram Mini App: SDK приходит из telegram-web-app.js. Если его нет
// (браузер, предпросмотр CodeSage) — страница ведёт себя как обычный сайт.
const webApp = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

const mode = document.getElementById("app-mode");
const greeting = document.getElementById("app-greeting");
const userLine = document.getElementById("app-user");

if (webApp) {
  webApp.ready();
  webApp.expand();

  const user = webApp.initDataUnsafe ? webApp.initDataUnsafe.user : null;

  if (mode) mode.textContent = "Telegram Mini App";
  if (greeting) {
    greeting.textContent = user
      ? "Привет, " + (user.first_name || "друг") + "!"
      : "Привет! Данные пользователя Telegram не пришли.";
  }
  if (userLine) {
    userLine.textContent = user
      ? "id: " + user.id + (user.username ? ", @" + user.username : "")
      : "Telegram не передал данные пользователя.";
  }
} else {
  if (mode) mode.textContent = "Браузерный предпросмотр";
  if (greeting) greeting.textContent = "Это Telegram Mini App: страница откроется внутри Telegram.";
  if (userLine) userLine.textContent = "В браузере данных пользователя нет — они приходят только из Telegram.";
}
