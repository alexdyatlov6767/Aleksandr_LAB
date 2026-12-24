import React, { useState } from "react";
import { validatePost } from "../model.js";

export default function PostForm({ onAdd, cancelHref }) {
  const [fields, setFields] = useState({ title: "", text: "" });
  const [errors, setErrors] = useState({});

  function update(event) {
    const { name, value } = event.target;
    setFields(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: "" }));
  }

  function submit(event) {
    event.preventDefault();
    const result = validatePost(fields);
    setErrors(result.errors);
    if (Object.keys(result.errors).length) return;
    onAdd(result.post);
    setFields({ title: "", text: "" });
  }

  return (
    <form className="post-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="post-title">Название поста</label>
        <input id="post-title" name="title" value={fields.title} onChange={update}
          aria-invalid={Boolean(errors.title)} maxLength={150} placeholder="Заголовок" />
        {errors.title && <span className="error" role="alert">{errors.title}</span>}
      </div>
      <div className="field">
        <label htmlFor="post-text">Текст</label>
        <textarea id="post-text" name="text" value={fields.text} onChange={update} rows="5"
          aria-invalid={Boolean(errors.text)} maxLength={5000} placeholder="Напишите текст поста" />
        {errors.text && <span className="error" role="alert">{errors.text}</span>}
      </div>
      <div className="form-actions">
        <button type="submit" className="primary">Опубликовать</button>
        {cancelHref && <a className="button secondary" href={cancelHref}>Отмена</a>}
      </div>
    </form>
  );
}
