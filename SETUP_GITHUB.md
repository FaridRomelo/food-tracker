# Как выложить «Еда и бюджет» на iPhone (2 минуты)

## Шаг 1. Выложить на GitHub Pages
1. Создай на GitHub **Public** репозиторий `food-tracker` (без галочки *Add a README file*).
2. В **GitHub Desktop**:
   - **File → Add local repository...** → выбери папку `projects/food-tracker` → **Add repository**.
   - Нажми **Publish branch** (если предложит **Publish repository** — сними галочку *Keep this code private*).
3. На GitHub в репозитории `food-tracker` открой **Settings → Pages**:
   - Branch: **`main`**, папка **`/ (root)`** → **Save**.
4. Через 1–2 минуты открой в **Safari на iPhone**:  
   `https://faridromelo.github.io/food-tracker/` → **Поделиться → На экран «Домой»**.

---

## Шаг 2. Подключить сохранение (новый токен создавать НЕ нужно!)
Твои данные еды, цен и замеров сохраняются в файл **`food-data.json`** внутри твоего **уже созданного** приватного репозитория **`english-tracker-data`**.
1. Открой иконку **FIT** на iPhone → вкладка **📊 Итоги** → **☁️ Синхронизация с GitHub**.
2. Вставь тот же самый Fine-grained токен от `english-tracker-data` и нажми **«Сохранить и синхронизировать»**.
3. В конце «месяца наблюдения» просто напиши в Antigravity — мы подтянем `food-data.json`, разберём статистику и настроим режим сброса веса.
