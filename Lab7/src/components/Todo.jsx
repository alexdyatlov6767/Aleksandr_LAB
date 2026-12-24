import React, { useEffect, useRef, useState } from "react";

export default function Todo({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(task.name);
  const editInput = useRef(null);
  const editButton = useRef(null);
  const previouslyEditing = useRef(false);

  // Переводим фокус только при переходе между двумя режимами.
  useEffect(() => {
    if (isEditing) {
      editInput.current?.focus();
      editInput.current?.select();
    } else if (previouslyEditing.current) {
      editButton.current?.focus();
    }
    previouslyEditing.current = isEditing;
  }, [isEditing]);

  function beginEdit() {
    setNewName(task.name);
    setIsEditing(true);
  }

  function cancelEdit() {
    setNewName(task.name);
    setIsEditing(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!newName.trim()) return;
    onEdit(task.id, newName);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <form className="edit-form" onSubmit={handleSubmit}
          onKeyDown={event => {
            if (event.key === "Escape") {
              event.preventDefault();
              cancelEdit();
            }
          }}>
          <label htmlFor={task.id + "-edit"}>Редактирование задачи</label>
          <input ref={editInput} id={task.id + "-edit"} type="text" required
            maxLength={200} value={newName}
            onChange={event => setNewName(event.target.value)} />
          <div className="item-actions">
            <button type="button" className="secondary" onClick={cancelEdit}>Отмена</button>
            <button type="submit" className="primary" disabled={!newName.trim()}>Сохранить</button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={"todo-item" + (task.completed ? " done" : "")}>
      <div className="task-main">
        <input id={task.id} className="task-checkbox" type="checkbox"
          checked={task.completed} onChange={() => onToggle(task.id)} />
        <label className="task-name" htmlFor={task.id}>{task.name}</label>
      </div>
      <div className="item-actions">
        <button type="button" className="secondary" ref={editButton}
          onClick={beginEdit} aria-label={"Редактировать: " + task.name}>Изменить</button>
        <button type="button" className="danger" onClick={() => onDelete(task.id)}
          aria-label={"Удалить: " + task.name}>Удалить</button>
      </div>
    </li>
  );
}
