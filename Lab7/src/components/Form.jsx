import React, { useRef, useState } from "react";

export default function Form({ onAdd }) {
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) return;
    onAdd(name);
    setName("");
    inputRef.current?.focus();
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label htmlFor="new-task">Новая задача</label>
      <div className="add-row">
        <input id="new-task" ref={inputRef} type="text"
          value={name} onChange={event => setName(event.target.value)}
          maxLength={200} required placeholder="Что нужно сделать?" />
        <button className="primary" type="submit" disabled={!name.trim()}>Добавить</button>
      </div>
    </form>
  );
}
