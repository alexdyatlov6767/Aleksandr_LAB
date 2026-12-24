export const INITIAL_TASKS = [
  { id: "task-1", name: "Изучить компоненты React", completed: true },
  { id: "task-2", name: "Выполнить лабораторную работу", completed: false },
  { id: "task-3", name: "Загрузить проект на GitHub", completed: false }
];

export const FILTERS = {
  all: task => true,
  active: task => !task.completed,
  completed: task => task.completed
};

export const FILTER_NAMES = {
  all: "Все",
  active: "Активные",
  completed: "Выполненные"
};

export function addTask(tasks, id, name) {
  const cleanName = name.trim();
  if (!cleanName) return tasks;
  return [...tasks, { id, name: cleanName, completed: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id
    ? { ...task, completed: !task.completed }
    : task);
}

export function editTask(tasks, id, name) {
  const cleanName = name.trim();
  if (!cleanName) return tasks;
  return tasks.map(task => task.id === id
    ? { ...task, name: cleanName }
    : task);
}

export function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

export function filterTasks(tasks, filter) {
  return tasks.filter(FILTERS[filter] || FILTERS.all);
}

export function pluralTask(count) {
  const last = count % 10;
  const lastTwo = count % 100;
  if (last === 1 && lastTwo !== 11) return "задача";
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return "задачи";
  return "задач";
}
