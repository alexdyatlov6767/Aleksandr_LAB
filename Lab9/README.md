# Lab9 — React + Redux

Переделанная лабораторная работа № 8 с использованием Redux Toolkit и React Redux.

## Запуск

Распакуйте архив и откройте `Lab9/index.html`. Готовая автономная React/Redux-сборка полностью встроена в HTML. Интернет и веб-сервер не нужны. Для GitHub Pages загрузите всю папку `Lab9`.

## Redux-подход

- `src/store/store.js` — единое хранилище через configureStore.
- `src/store/productsSlice.js` — slice покупок, actions productSaved и productRemoved, селекторы selectProducts и selectTotal.
- `src/store/postsSlice.js` — slice постов, actions postPublished и postRemoved, селекторы selectPosts и selectPostById.
- `src/main.jsx` — подключение Redux Provider.
- Компоненты читают прикладные данные через useSelector и меняют их через useDispatch. Состояние текстовых полей и сообщения о валидации остаются локальным UI-состоянием React. Покупки и посты не дублируются в useState.
- При изменении store выполняется сохранение в localStorage, если браузер его поддерживает.

## Приложения

1. Калькулятор продуктов с валидацией, добавлением, удалением, редактированием по кнопке или двойному клику и общей суммой.
2. Одностраничное приложение с постами: создание, дата публикации, отображение, удаление.
3. Маршруты списка, создания и детального просмотра поста. Список постов в заданиях 2 и 3 общий и хранится в Redux.

## Исходники и тесты

При установленном Node.js:

```bash
cd Lab9
npm ci
npm run dev
npm test
npm run build
```

Команда build создаёт готовую автономную страницу. Тесты проверяют в том числе действия Redux и результат работы редьюсеров.
