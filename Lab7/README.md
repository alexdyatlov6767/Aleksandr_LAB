# Lab7 — ToDo List на React

Лабораторная работа № 7. Задание общее, исходный пример — руководство MDN.

## GitHub Pages

Загрузите папку `Lab7` целиком в репозиторий. Готовая сборка полностью встроена в `index.html`. Её можно открыть двойным щелчком после распаковки архива; подключение к интернету не требуется. Папка `assets/` содержит отдельные файлы сборки. При включённом GitHub Pages приложение доступно по пути `/Lab7/`. Исходники React находятся в папке `src/`.

## Запуск исходников

При установленном Node.js (20 или новее):

```bash
cd Lab7
npm ci
npm run dev
```

Откройте адрес из терминала. Для повторной сборки используйте `npm run build` — готовые файлы автоматически копируются в корень Lab7. Для локального просмотра автономной сборки откройте `Lab7/index.html` двойным щелчком. Если браузер ограничивает localStorage для локальных файлов, список не сохранится после закрытия, однако все операции продолжат работать. При запуске через GitHub Pages или `npm run preview` сохранение обычно доступно.

## Что реализовано

- Компоненты App, Form, Todo, FilterButton.
- Добавление, редактирование, удаление и отметка выполнения задач.
- Фильтры всех, активных и выполненных задач.
- Состояние React, props, обработчики событий, условный рендеринг и ключи.
- Доступность: связанные label и input, aria-pressed у фильтров, осмысленные aria-label у кнопок, видимый фокус. При редактировании фокус переходит на поле и возвращается на кнопку; при удалении — на заголовок списка. Escape отменяет редактирование.
- Дополнительно: сохранение задач в localStorage, адаптивное оформление и счётчик выполнения.
- Тесты логики: `npm test`.

## Руководство

- [React ToDo app](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_todo_list_beginning)
- [React components](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_components)
- [React events and state](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_interactivity_events_state)
- [React editing, filtering, conditional rendering](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_interactivity_filtering_conditional_rendering)
- [React accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_accessibility)
- [React resources](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_resources)

Интерфейс и русскоязычные тексты разработаны самостоятельно по функциональным требованиям руководства.
