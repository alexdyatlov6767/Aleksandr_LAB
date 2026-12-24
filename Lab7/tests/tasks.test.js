import test from "node:test";
import assert from "node:assert/strict";
import { INITIAL_TASKS, addTask, toggleTask, editTask, deleteTask, filterTasks, pluralTask } from "../src/tasks.js";

test("добавление задачи сохраняет исходный массив неизменным", () => {
  const tasks = addTask(INITIAL_TASKS, "new", "  Новая задача  ");
  assert.equal(tasks.length, 4);
  assert.deepEqual(tasks.at(-1), { id: "new", name: "Новая задача", completed: false });
  assert.equal(INITIAL_TASKS.length, 3);
  assert.equal(addTask(tasks, "blank", "  "), tasks);
});
test("переключение выполнения", () => {
  const tasks = toggleTask(INITIAL_TASKS, "task-2");
  assert.equal(tasks[1].completed, true);
  assert.equal(INITIAL_TASKS[1].completed, false);
  assert.equal(toggleTask(tasks, "task-2")[1].completed, false);
});
test("редактирование и защита от пустого имени", () => {
  const tasks = editTask(INITIAL_TASKS, "task-1", "  Готово  ");
  assert.equal(tasks[0].name, "Готово");
  assert.equal(editTask(tasks, "task-1", " "), tasks);
  assert.equal(tasks[0].completed, true);
});
test("удаление", () => {
  assert.deepEqual(deleteTask(INITIAL_TASKS, "task-2").map(t => t.id), ["task-1", "task-3"]);
});
test("фильтры", () => {
  assert.equal(filterTasks(INITIAL_TASKS, "all").length, 3);
  assert.equal(filterTasks(INITIAL_TASKS, "active").length, 2);
  assert.equal(filterTasks(INITIAL_TASKS, "completed").length, 1);
  assert.deepEqual(filterTasks([], "all"), []);
});
test("окончания слова задача", () => {
  assert.equal(pluralTask(1), "задача");
  assert.equal(pluralTask(2), "задачи");
  assert.equal(pluralTask(5), "задач");
  assert.equal(pluralTask(11), "задач");
  assert.equal(pluralTask(22), "задачи");
});
