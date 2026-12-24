import React, { useState } from "react";
import { Field, Message } from "./Fields.jsx";

export default function Auth({ mode, onLogin, onRegister }) {
  const registration = mode === "register";
  const [fields, setFields] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  function change(event) {
    setFields(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setError("");
  }
  function submit(event) {
    event.preventDefault();
    const result = registration ? onRegister(fields) : onLogin(fields.email, fields.password);
    setError(result.error);
  }
  return (
    <section className="auth-layout">
      <div className="panel auth-panel">
        <p className="eyebrow dark">Личный кабинет</p>
        <h1>{registration ? "Создать аккаунт" : "Войти в аккаунт"}</h1>
        <form onSubmit={submit} noValidate>
          {registration && <Field label="Имя" id="auth-name" name="name" value={fields.name} onChange={change} maxLength={100} />}
          <Field label="Электронная почта" id="auth-email" name="email" type="email" value={fields.email} onChange={change} autoComplete="email" />
          {registration && <Field label="Телефон" id="auth-phone" name="phone" type="tel" value={fields.phone} onChange={change} autoComplete="tel" />}
          <Field label="Пароль" id="auth-password" name="password" type="password" value={fields.password} onChange={change} autoComplete={registration ? "new-password" : "current-password"} />
          {registration && <Field label="Повторите пароль" id="auth-confirm" name="confirm" type="password" value={fields.confirm} onChange={change} autoComplete="new-password" />}
          <Message error={error} />
          <button type="submit" className="button primary full">{registration ? "Зарегистрироваться" : "Войти"}</button>
        </form>
        <p className="auth-switch">{registration ? "Есть аккаунт? " : "Нет аккаунта? "}<a href={registration ? "#/login" : "#/register"}>{registration ? "Войти" : "Зарегистрироваться"}</a></p>
      </div>
      {!registration && <aside className="panel demo-panel">
        <h2>Демонстрационные аккаунты</h2>
        <p>Используйте тестовые данные для проверки прав доступа.</p>
        <div className="demo-account">
          <strong>Администратор</strong><code>admin@cargo.test</code><code>Admin123!</code>
          <button type="button" className="button secondary" onClick={() => setFields(previous => ({ ...previous, email: "admin@cargo.test", password: "Admin123!" }))}>Заполнить данные</button>
        </div>
        <div className="demo-account">
          <strong>Клиент</strong><code>client@cargo.test</code><code>Client123!</code>
          <button type="button" className="button secondary" onClick={() => setFields(previous => ({ ...previous, email: "client@cargo.test", password: "Client123!" }))}>Заполнить данные</button>
        </div>
      </aside>}
    </section>
  );
}
