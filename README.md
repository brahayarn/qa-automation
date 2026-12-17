# Автоматизація тестування. Лабораторні роботи

- ЛР 1. Розгортання середовища автоматизації тестування, перший автоматизований тест
- ЛР 2. Модульне тестування бізнес-логіки засобами Vitest: матчери, параметризовані тести, покриття коду
- ЛР 3. Розроблення через тестування (TDD), цикл Red – Green – Refactor
- ЛР 4. Тестові дублери та перехоплення мережевих запитів: Vitest, підробки, підміна часу, MSW
- ЛР 5. Автоматизація тестування REST API: Supertest, JSON Schema, Postman і Newman
- ЛР 6. Автоматизація тестування вебінтерфейсу: Playwright, локатори, очікування
- ЛР 7. Складні сценарії інтерфейсу: форми, таблиці, діалоги, файли, вкладки, фрейми
- ЛР 8. Page Object Model, фікстури та тестові дані
- ЛР 9. Контейнеризація та CI/CD: Docker, GitHub Actions, шардування, Allure
- ЛР 10. Перевірка згенерованих тестів, мутаційний аналіз, візуальна регресія

## Використані інструменти

Node.js, TypeScript, Vitest, @vitest/coverage-v8, ESLint, Prettier.

## Структура проєкту

```
qa-automation/
├── src/
│   ├── temperature.ts
│   ├── distance.ts
│   ├── order.ts
│   ├── parking.ts
│   ├── delivery.ts
│   ├── order-service.ts
│   ├── retry.ts
│   ├── rate-provider.ts
│   ├── cancel-service.ts
│   ├── payment-gateway.ts
│   ├── discount.ts
│   ├── checkout-summary.ts
│   └── api/
│       ├── app.ts
│       └── server.ts
├── tests/
│   ├── temperature.test.ts
│   ├── distance.test.ts
│   ├── order.test.ts
│   ├── loyalty.test.ts
│   ├── parking.test.ts
│   ├── delivery.test.ts
│   ├── order-service.test.ts
│   ├── retry.test.ts
│   ├── rate-provider.test.ts
│   ├── cancel-service.test.ts
│   ├── payment-gateway.test.ts
│   ├── discount.test.ts
│   ├── checkout-summary.test.ts
│   ├── setup.ts
│   ├── fakes/
│   ├── msw/
│   └── api/
├── e2e/
├── postman/
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
└── README.md
```

- `src/temperature.ts` – модуль із показової частини ЛР 1 (градуси Цельсія у Фаренгейти)
- `src/distance.ts` – ЛР 1: перетворення кілометрів на милі та назад
- `src/order.ts` – ЛР 2: розрахунок вартості замовлення і списання бонусних балів
- `tests/order.test.ts` – тести показової частини ЛР 2
- `tests/loyalty.test.ts` – ЛР 2: тести функції `applyLoyaltyPoints`
- `src/parking.ts` – ЛР 3, показовий приклад: тарифікатор паркування
- `src/delivery.ts` – ЛР 3: тарифікатор доставки
- `vitest.config.ts` – налаштування раннера тестів і покриття
- `eslint.config.mjs`, `.prettierrc` – налаштування лінтера та форматування
- `tsconfig.json` – налаштування TypeScript

## Встановлення

```bash
git clone https://github.com/brahayarn/qa-automation.git
cd qa-automation
npm ci
```

## Запуск

| Команда              | Призначення                                                           |
| -------------------- | --------------------------------------------------------------------- |
| `npm test`           | одноразовий прогін усіх тестів                                        |
| `npm run test:watch` | режим спостереження                                                   |
| `npm run coverage`   | прогін із вимірюванням покриття                                       |
| `npm run lint`       | статичний аналіз коду                                                 |
| `npm run format`     | форматування коду                                                     |
| `npm start`          | запуск навчального API на порту 3000                                  |
| `npm run newman`     | запуск колекції Postman через Newman (потрібен запущений `npm start`) |

Звіт про покриття зберігається в `coverage/index.html`.

## ЛР 1. Перетворення відстаней

- `kmToMiles(km)` – перетворює кілометри на милі.
- `milesToKm(miles)` – перетворює милі на кілометри.

Використовується коефіцієнт 1 миля = 1.609344 км. Від'ємні та нечислові значення відхиляються з помилкою `INVALID_DISTANCE`.

## ЛР 2. Списання бонусних балів

`applyLoyaltyPoints(total, points)` – списання бонусних балів з оплати замовлення. 1 бал = 1 грн, але списати можна не більше ніж 30 % суми (ліміт округлюється вниз до цілої гривні). Функція повертає об'єкт `{ pointsUsed, toPay }` – скільки балів списано і скільки залишилось сплатити.

| Ситуація                    | Код помилки       |
| --------------------------- | ----------------- |
| від'ємна кількість балів    | `NEGATIVE_POINTS` |
| неціла кількість балів      | `INVALID_POINTS`  |
| від'ємна або нечислова сума | `INVALID_TOTAL`   |

## ЛР 3. Тарифікатор доставки (TDD)

`calcDeliveryFee(weightKg, { orderAmount, express })` – вартість доставки, розроблена за циклом Red – Green – Refactor. Кожен крок зафіксовано окремим комітом із префіксом `red`, `green` або `refactor`: `git log --oneline`.

Правила в порядку реалізації:

1. Вага має бути додатним скінченним числом, інакше `INVALID_WEIGHT`.
2. До 5 кг включно – 50 грн.
3. Кожен наступний розпочатий кілограм – 10 грн.
4. Максимум 300 грн.
5. Експрес – подвійний тариф (подвоюється вже обмежений тариф, тому максимум 600 грн).
6. Сума замовлення від 1000 грн – доставка безкоштовна, також і для експресу.
7. Сума замовлення не може бути від'ємною або нечисловою, інакше `INVALID_AMOUNT`.

## ЛР 4. Скасування замовлення з поверненням коштів

`CancelService` скасовує оплачене замовлення: повертає кошти через HTTP-шлюз платежів, змінює статус у сховищі й надсилає клієнту лист. Усі три залежності (`CancelOrderStore`, `PaymentGateway`, `Notifier`) описані інтерфейсами й передаються через конструктор.

- `HttpPaymentGateway` надсилає `POST /refunds` і відхиляє помилкові статуси (`REFUND_FAILED`) та некоректний формат відповіді (`INVALID_REFUND_FORMAT`).
- Якщо повернення коштів не вдалося, статус не змінюється і лист не надсилається.
- Помилки сервісу: `ORDER_NOT_FOUND`, `ALREADY_CANCELLED`.

Тести ізольовані від реальної мережі та часу: HTTP перехоплює MSW (`onUnhandledRequest: 'error'`, `resetHandlers` після кожного тесту), час підміняється через `vi.useFakeTimers`. Сервер MSW і початкове налаштування лежать у `tests/msw/` і `tests/setup.ts`, підробки сховищ – у `tests/fakes/`.

## ЛР 5. Тестування REST API: статуси замовлення

Навчальний сервіс замовлень на Express (`src/api/app.ts`) експортує фабрику `createApp`: кожен виклик створює новий застосунок із порожнім сховищем, тому тести ізольовані.

Розширення: `PATCH /orders/:id/status` змінює статус замовлення за ланцюжком `new → paid → shipped`.

| Ситуація                                                | Відповідь                 |
| ------------------------------------------------------- | ------------------------- |
| допустимий перехід                                      | 200 і оновлене замовлення |
| недопустимий перехід (пропуск, назад, той самий статус) | 409, `INVALID_TRANSITION` |
| невідомий або відсутній статус                          | 400, `INVALID_STATUS`     |
| без токена або з підробленим токеном                    | 401, `UNAUTHORIZED`       |
| чуже або неіснуюче замовлення                           | 404, `NOT_FOUND`          |

Тести (`tests/api/`) перевіряють код, структуру за JSON Schema (`additionalProperties: false`), значення, заголовки й побічний ефект наступним запитом. Колекція Postman лежить у `postman/orders.postman_collection.json`:

```bash
npm start
npm run newman
```

## ЛР 6. Тести вебінтерфейсу на Playwright

Об'єкт тестування – демонстраційний магазин https://www.saucedemo.com. Сценарії лежать у `e2e/` і запускаються у двох браузерах (Chromium і Firefox).

| Файл                          | Зміст                                                      |
| ----------------------------- | ---------------------------------------------------------- |
| `e2e/login.spec.ts`           | вхід: коректні дані, заблокований користувач, порожні поля |
| `e2e/inventory.spec.ts`       | каталог: кількість товарів, сортування, кошик              |
| `e2e/sorting.spec.ts`         | сортування за спаданням ціни і за назвою від Z до A        |
| `e2e/wait-experiment.spec.ts` | очікування динамічного вмісту без явних пауз               |

```bash
npx playwright install chromium firefox
npm run e2e
npx playwright show-report
```

Локатори добираються за роллю або тестовим атрибутом `data-test` (`testIdAttribute` задано в `playwright.config.ts`). Явні паузи не використовуються: синхронізація виконується очікувальними твердженнями.

## ЛР 7. Складні сценарії інтерфейсу

Об'єкт тестування – стенд The Internet, https://the-internet.herokuapp.com. Сценарії лежать у `e2e/the-internet/` і виконуються окремим проєктом Playwright `the-internet`.

| Файл                  | Зміст                                                   |
| --------------------- | ------------------------------------------------------- |
| `forms.spec.ts`       | випадний список, прапорці, повзунок                     |
| `tables.spec.ts`      | рядки, пошук за вмістом, сортування, сума стовпця       |
| `dialogs.spec.ts`     | діалоги alert, confirm і prompt                         |
| `files.spec.ts`       | вивантаження файлу на сервер і завантаження зі сторінки |
| `tabs-frames.spec.ts` | нова вкладка і вбудований редактор у фреймі             |
| `dynamic.spec.ts`     | динамічне завантаження без пауз                         |
| `elements.spec.ts`    | додавання та видалення елементів                        |

```bash
npm run e2e:internet
npx playwright show-report
```

Обробники подій (діалоги, завантаження, нові вкладки) реєструються до дії, що їх спричиняє. Для прапорців застосовується `check()` та `uncheck()`, а не `click()`. Явні паузи не використовуються.

## ЛР 8. Page Object Model, фікстури та дані

Тести Playwright з ЛР 6 і 7 перебудовано на сторінкові та компонентні об'єкти. Локаторів у файлах тестів немає.

```
e2e/
├── pages/            сторінкові об'єкти (Swag Labs), pages/the-internet/ – стенд The Internet
├── components/       компоненти від кореневого локатора: шапка, картка товару, деталі товару, рядок таблиці
├── fixtures/         фікстури: сторінкові об'єкти й автоматичне початкове значення Faker
├── data/             користувачі, товари, фабрики тестових даних
├── auth.setup.ts     вхід виконується один раз, стан зберігається у .auth/
└── *.spec.ts         тести
```

- Вхід виконує проєкт `setup`, інші проєкти залежать від нього й завантажують збережений стан. Файли в `.auth/` не потрапляють до репозиторію. Тести входу стан скидають.
- Дані створюються фабриками на Faker із фіксованим початковим значенням для кожного тесту (`seedFaker` у `fixtures/index.ts`).
- Фабрики перевіряються модульними тестами: `npm test`.

```bash
npm run e2e
npx playwright test --workers=4 --repeat-each=5
```

## ЛР 9. Контейнеризація та CI/CD

```
.github/workflows/
├── tests.yml     конвеєр на pull request і push до main: quick → smoke → regression (4 шарди) → report
└── nightly.yml   нічний прогін за розкладом у трьох браузерах, ручний запуск через workflow_dispatch
Dockerfile        образ mcr.microsoft.com/playwright, версія збігається з версією @playwright/test
.dockerignore
```

- Критичні сценарії позначено тегом `@smoke` (вхід, каталог, додавання в кошик, оформлення замовлення).
- `quick`: lint і перевірка типів. `smoke`: лише `@smoke`, у контейнері. `regression`: повний набір у чотирьох шардах, кожен пише blob-звіт і результати Allure. `report`: об'єднує шарди в один HTML-звіт Playwright і звіт Allure.
- Нічний прогін запускає набір Swag Labs у Chromium, Firefox і WebKit паралельними завданнями матриці.

```bash
docker build -t shop-tests .
docker run --rm -v "$(pwd)/playwright-report:/app/playwright-report" -v "$(pwd)/test-results:/app/test-results" shop-tests

npm run e2e:smoke
npm run e2e:regression
npx playwright test --shard=1/4
npm run allure:generate
npm run allure:open
```

## ЛР 10. Якість тестів і візуальна регресія

| Файл                              | Зміст                                                                        |
| --------------------------------- | ---------------------------------------------------------------------------- |
| `src/discount.ts`                 | розрахунок знижки: ставка за рівнем, бонус від 2000 грн, промокод, межа 0.25 |
| `tests/discount.test.ts`          | межі, параметризовані таблиці, очікувані значення задано літералами          |
| `src/checkout-summary.ts`         | підсумок замовлення в центах: сума, податок 8 % з округленням, перевірка цін |
| `tests/checkout-summary.test.ts`  | таблиці сум і округлення, некоректні ціни                                    |
| `e2e/data/tricky-last-names.json` | 15 нетипових прізвищ із причиною вибору кожного                              |
| `e2e/checkout-last-names.spec.ts` | параметризований тест форми оформлення за цим файлом                         |
| `e2e/cart.spec.ts`                | сценарії кошика через сторінковий об'єкт `CartPage` і компонент `CartItem`   |
| `e2e/visual.spec.ts`              | візуальні тести з тегом `@visual`                                            |
| `e2e/__screenshots__/`            | еталонні знімки, створені в контейнері                                       |
| `specs/cart-page.plan.md`         | план тестування сторінки кошика                                              |

Еталонні знімки залежать від середовища: шрифти та згладжування на macOS відрізняються від контейнера, тож `@visual` потрібно запускати й оновлювати лише в контейнері образу з `Dockerfile`. Шлях знімків не містить назви платформи (`snapshotPathTemplate` у `playwright.config.ts`). Проєкти Firefox і WebKit тести `@visual` пропускають.

```bash
docker run --rm -v "$(pwd)/e2e/__screenshots__:/app/e2e/__screenshots__" shop-tests \
  npx playwright test --grep @visual --project=chromium --update-snapshots

docker run --rm shop-tests npx playwright test --grep @visual --project=chromium

npx playwright test --grep-invert @visual
```

Тест для `problem_user` перевіряє, що каталог цього користувача **не збігається** з еталоном стандартного користувача (`not.toHaveScreenshot`). Тест форми оформлення маскує поля, значення яких генерується.
