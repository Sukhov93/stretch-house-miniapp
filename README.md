# Stretch House — Mini App (HTML)

Разделы: Главная, Акции, Расписание, Лид‑магнит, FAQ.

## Локальный запуск
Откройте `index.html` в браузере или запустите локальный сервер:
```
python -m http.server 8000
```
и откройте адрес файла.

## Telegram WebApp
- Создайте бота в @BotFather → `/setmenubutton` → укажите URL на размещённый `index.html`.
- SDK уже подключен: `telegram-web-app.js`.
- По желанию отправляйте данные форм на ваш бэкенд (fetch POST).

## Редактирование
- Акции/расписание/FAQ правятся в `app.js` в объекте `state`.
- Цвета и стиль — в `styles.css`.
- Файл лид‑магнита — `assets/stretch_house_checklists_bundle.pdf` (замените своим).
