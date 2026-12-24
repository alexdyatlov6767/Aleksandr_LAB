import React, { useEffect, useRef, useState } from "react";
import Form from "./components/Form.jsx";
import Todo from "./components/Todo.jsx";
import FilterButton from "./components/FilterButton.jsx";
import {
  INITIAL_TASKS, FILTER_NAMES, addTask, toggleTask, editTask,
  deleteTask, filterTasks, pluralTask
} from "./tasks.js";

const STORAGE_KEY = "lab7-todo-list-v1";

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      const tasks = JSON.parse(raw);
      if (Array.isArray(tasks) && tasks.every(task =>
        task && typeof task.id === "string" && typeof task.name === "string" &&
        typeof task.completed === "boolean")) return tasks;
    }
  } catch {
    // Если хранилище недоступно, приложение продолжает работать.
  }
  return INITIAL_TASKS;
}

function uniqueId() {
  return globalThis.crypto?.randomUUID?.() ??
    ("task-" + Date.now() + "-" + Math.random().toString(36).slice(2));
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState("all");
  const headingRef = useRef(null);
  const focusHeading = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Необязательная функция сохранения не блокирует приложение.
    }
    if (focusHeading.current) {
      headingRef.current?.focus();
      focusHeading.current = false;
    }
  }, [tasks]);

  function handleAdd(name) {
    const id = uniqueId();
    setTasks(current => addTask(current, id, name));
    if (filter === "completed") setFilter("all");
  }

  function handleToggle(id) {
    // При активном фильтре задача может исчезнуть из списка.
    if (filter !== "all") focusHeading.current = true;
    setTasks(current => toggleTask(current, id));
  }

  function handleEdit(id, name) {
    setTasks(current => editTask(current, id, name));
  }

  function handleDelete(id) {
    focusHeading.current = true;
    setTasks(current => deleteTask(current, id));
  }

  const visibleTasks = filterTasks(tasks, filter);
  const completed = tasks.filter(task => task.completed).length;
  const remaining = tasks.length - completed;

  return (
    <main className="page">
      <header className="page-header">
        <p className="lab-info">Лабораторная работа № 7 · React</p>
        <h1>ToDo List</h1>
        <p className="description">Список задач</p>
      </header>

      <section className="todo-card" aria-label="Управление задачами">
        <Form onAdd={handleAdd} />

        <div className="progress-summary">
          <span>Выполнено <strong>{completed} из {tasks.length}</strong></span>
          <progress value={completed} max={tasks.length || 1}
            aria-label="Количество выполненных задач" />
        </div>

        <div className="filters" role="group" aria-label="Фильтр задач">
          {Object.entries(FILTER_NAMES).map(([name, label]) => (
            <FilterButton key={name} name={name} label={label}
              isPressed={filter === name} onSelect={setFilter} />
          ))}
        </div>

        <div className="list-heading">
          <h2 tabIndex="-1" ref={headingRef} id="list-title">
            {visibleTasks.length} {pluralTask(visibleTasks.length)}
          </h2>
          <span className="remaining" aria-live="polite">
            Активных: {remaining}
          </span>
        </div>

        <ul className="todo-list" aria-labelledby="list-title">
          {visibleTasks.map(task => (
            <Todo key={task.id} task={task} onToggle={handleToggle}
              onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </ul>
        {visibleTasks.length === 0 && (
          <p className="empty" role="status">
            {filter === "completed" ? "Выполненных задач пока нет." :
              filter === "active" ? "Активных задач нет." : "Список пуст. Добавьте новую задачу."}
          </p>
        )}
      </section>
      <footer>Данные сохраняются в этом браузере.</footer>
    </main>
  );
}
