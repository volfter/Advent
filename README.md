# Декабрьский лес — адвент-календарь

Одностраничный адвент-календарь на 31 день с тёплыми письмами. Без регистрации: прогресс синхронизируется через Firebase Firestore по ключу из URL (`?key=forest-2026`). Нативные ES-модули, без сборщиков.

## Запуск локально

`fetch()` не работает с `file://`, нужен любой статический сервер:

```bash
python3 -m http.server 8000
# открой http://localhost:8000
```

Пока Firebase-конфиг не заполнен, приложение работает в локальном режиме (localStorage) — это видно в футере.

## Настройка Firebase и деплой — 5 шагов

1. **Создай проект.** Зайди на [console.firebase.google.com](https://console.firebase.google.com) → «Add project», имя, например, `december-forest`. Google Analytics можно отключить.

2. **Включи Firestore.** В меню проекта: Build → Firestore Database → Create database → регион поближе к пользователям → Start in production mode.

3. **Подключи веб-приложение.** Project settings (шестерёнка) → General → внизу «Your apps» → иконка `</>` → зарегистрируй приложение → скопируй объект `firebaseConfig` и вставь его значения в `js/firebase-service.js` (замени все `YOUR_...`).

4. **Выстави правила.** Firestore Database → вкладка Rules → вставь и нажми Publish:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /calendars/{key} {
         allow read: if true;
         allow create, update: if request.resource.data.openedDays is list
           && request.resource.data.openedDays.size() <= 31
           && (request.resource.data.lastOpenedDate == null
               || request.resource.data.lastOpenedDate is string);
         allow delete: if false;
       }
     }
   }
   ```

   Это открывает коллекцию `calendars` без логина (как и задумано): кто знает ключ — читает и пишет его документ. Ключ — это «секретная ссылка», а не защита: для приватности используй длинный случайный ключ, например `?key=forest-8f3k2q`.

5. **Задеплой статику.**
   - **Vercel:** `npm i -g vercel && vercel` в папке проекта (framework preset — Other, build command — пусто, output — корень). Или подключи репозиторий на vercel.com.
   - **GitHub Pages:** запушь репозиторий → Settings → Pages → Source: Deploy from a branch → `main` / root. Сайт будет на `https://<user>.github.io/<repo>/`.

   Firebase-конфиг для веб-приложений не является секретом (доступ ограничивают правила Firestore), его можно коммитить.

## Использование

- `index.html?key=forest-2026` — свой календарь; без `key` используется `default-user`.
- Один новый огонёк в календарный день; уже открытые письма перечитываются без ограничений.
- `index.html?key=forest-2026&admin=true` — режим отладки: без дневного лимита + кнопка «Сбросить прогресс» в футере.

## Как добавлять тексты

Редактируй `data/messages.json` — это чистый JSON-массив из 31 объекта:

```json
{
  "day": 2,
  "title": "Музыка для вечера",
  "text": "Первый абзац.\n\nВторой абзац.",
  "link": "https://open.spotify.com/...",
  "linkText": "Послушать"
}
```

- `\n\n` в поле `text` — новый абзац (одиночный `\n` — перенос строки). `text` также может быть массивом строк-абзацев.
- `link` и `linkText` — необязательная кнопка-ссылка; оставь `""`, если не нужна.
- Никаких запятых после последнего элемента — редактор сразу подсветит ошибку.