# Cart Page Test Plan — Swag Labs

## Application Overview

Сторінка кошика (/cart.html) додатку Swag Labs. Відображає список доданих товарів (QTY, назва, опис, ціна, кнопка Remove), заголовок "Your Cart" та дві кнопки навігації: Continue Shopping (повертає на /inventory.html) і Checkout (переходить на /checkout-step-one.html). Лічильник у хедері відображає кількість товарів або "Cart, empty".

## Test Scenarios

### 1. Відображення кошика

**Seed:** `e2e/seed.spec.ts`

#### 1.1. Порожній кошик не містить товарів і відображає коректний стан хедера

**File:** `e2e/cart/cart-empty.spec.ts`

**Steps:**
  1. Увійти як standard_user та перейти на /cart.html без доданих товарів
    - expect: URL є https://www.saucedemo.com/cart.html
    - expect: Заголовок сторінки 'Your Cart' відображається
    - expect: Список товарів порожній (жодного рядка QTY/Description)
    - expect: Кнопка кошика у хедері має aria-label 'Cart, empty'

#### 1.2. Кошик з одним товаром відображає правильні дані

**File:** `e2e/cart/cart-single-item.spec.ts`

**Steps:**
  1. Додати Sauce Labs Backpack на сторінці /inventory.html
    - expect: Лічильник кошика у хедері показує '1'
  2. Перейти на /cart.html
    - expect: Відображається заголовок 'Your Cart'
    - expect: Колонки QTY та Description присутні
    - expect: Рядок товару містить QTY '1', назву 'Sauce Labs Backpack', опис та ціну '$29.99'
    - expect: Кнопка 'Remove' присутня для товару

#### 1.3. Кошик з кількома товарами відображає всі позиції

**File:** `e2e/cart/cart-multiple-items.spec.ts`

**Steps:**
  1. Додати Sauce Labs Backpack та Sauce Labs Bike Light на сторінці /inventory.html
    - expect: Лічильник кошика у хедері показує '2'
  2. Перейти на /cart.html
    - expect: В кошику відображається 2 рядки товарів
    - expect: Перший товар: 'Sauce Labs Backpack', ціна '$29.99'
    - expect: Другий товар: 'Sauce Labs Bike Light', ціна '$9.99'
    - expect: Кожен товар має окрему кнопку 'Remove'

### 2. Видалення товарів з кошика

**Seed:** `e2e/seed.spec.ts`

#### 2.1. Кнопка Remove видаляє товар і оновлює лічильник

**File:** `e2e/cart/cart-remove-item.spec.ts`

**Steps:**
  1. Додати два товари та перейти на /cart.html
    - expect: Лічильник хедера показує '2'
    - expect: В кошику 2 рядки товарів
  2. Натиснути кнопку 'Remove' для Sauce Labs Backpack
    - expect: Sauce Labs Backpack зникає зі списку
    - expect: Лічильник хедера оновлюється до '1'
    - expect: Sauce Labs Bike Light залишається у списку

#### 2.2. Видалення останнього товару залишає кошик порожнім

**File:** `e2e/cart/cart-remove-last-item.spec.ts`

**Steps:**
  1. Додати один товар та перейти на /cart.html
    - expect: В кошику 1 рядок товару
  2. Натиснути кнопку 'Remove'
    - expect: Список товарів стає порожнім
    - expect: Лічильник хедера зникає (aria-label 'Cart, empty')
    - expect: Кнопки 'Continue Shopping' та 'Checkout' залишаються видимими

### 3. Навігаційні кнопки кошика

**Seed:** `e2e/seed.spec.ts`

#### 3.1. Continue Shopping повертає на сторінку каталогу

**File:** `e2e/cart/cart-continue-shopping.spec.ts`

**Steps:**
  1. Перейти на /cart.html
    - expect: Кнопка 'Continue Shopping' відображається
  2. Натиснути кнопку 'Continue Shopping'
    - expect: URL змінюється на https://www.saucedemo.com/inventory.html
    - expect: Відображається сторінка Products зі списком товарів

#### 3.2. Checkout з товаром у кошику переходить на сторінку оформлення

**File:** `e2e/cart/cart-checkout.spec.ts`

**Steps:**
  1. Додати один товар та перейти на /cart.html
    - expect: В кошику є принаймні один товар
    - expect: Кнопка 'Checkout' відображається
  2. Натиснути кнопку 'Checkout'
    - expect: URL змінюється на https://www.saucedemo.com/checkout-step-one.html
    - expect: Відображається форма введення інформації про покупця

#### 3.3. Іконка кошика у хедері веде на сторінку кошика з будь-якої сторінки

**File:** `e2e/cart/cart-header-icon.spec.ts`

**Steps:**
  1. Знаходитися на сторінці /inventory.html та натиснути іконку кошика у хедері
    - expect: URL змінюється на https://www.saucedemo.com/cart.html
    - expect: Відображається заголовок 'Your Cart'

### 4. Персистентність кошика

**Seed:** `e2e/seed.spec.ts`

#### 4.1. Товари залишаються у кошику після перезавантаження сторінки

**File:** `e2e/cart/cart-persistence.spec.ts`

**Steps:**
  1. Додати Sauce Labs Backpack та перейти на /cart.html
    - expect: Товар відображається у списку кошика
  2. Перезавантажити сторінку (F5 / reload)
    - expect: Sauce Labs Backpack залишається у списку після перезавантаження
    - expect: Лічильник хедера все ще показує '1'
