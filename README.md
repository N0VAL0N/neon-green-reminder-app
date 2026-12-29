# Мой проект

Telegram Mini App: статическая страница, которую Telegram открывает внутри себя. Сборщик не нужен — только `index.html`, `styles.css` и `src/app.js`.

## Как это работает

- `<script src="https://telegram.org/js/telegram-web-app.js">` даёт объект `window.Telegram.WebApp`.
- `src/app.js` берёт имя пользователя из `initDataUnsafe`; в браузере просто показывает предпросмотр.
- `styles.css` — стартовые токены и классы CodeSage: цвета, карточки, сетка.

## Публикация

1. Запушьте проект в репозиторий GitHub (панель «GitHub» в CodeSage).
2. Включите GitHub Pages: кнопка «Включить Pages» в панели «GitHub» CodeSage (то же делает агент инструментом `github_enable_pages`) или Settings → Pages → Source: GitHub Actions.
3. После push workflow `.github/workflows/pages.yml` выложит страницу и покажет её адрес.
4. В @BotFather: `/newapp` → выберите бота → укажите этот адрес.

Данные пользователя приходят из Telegram и подписываются — если будете сохранять их на сервере, проверяйте подпись `initData` на бэкенде.
