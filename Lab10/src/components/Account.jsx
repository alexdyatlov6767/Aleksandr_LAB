import React, { useState } from "react";
import { displayDate, money } from "../model.js";
import { Field, Message } from "./Fields.jsx";

export function ProfileForm({ user, onSave, admin = false, actorId }) {
  const [fields, setFields] = useState({ name: user.name, email: user.email, phone: user.phone, role: user.role, password: "", confirm: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  function change(event) {
    setFields(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setError(""); setSuccess("");
  }
  function submit(event) {
    event.preventDefault();
    const result = onSave(user.id, fields);
    setError(result.error);
    setSuccess(result.error ? "" : "Изменения сохранены.");
    if (!result.error) setFields(previous => ({ ...previous, password: "", confirm: "" }));
  }
  return (
    <form onSubmit={submit} noValidate>
      <Field label="Имя" id="profile-name" name="name" value={fields.name} onChange={change} />
      <Field label="Электронная почта" id="profile-email" name="email" type="email" value={fields.email} onChange={change} />
      <Field label="Телефон" id="profile-phone" name="phone" type="tel" value={fields.phone} onChange={change} />
      {admin && user.id !== actorId && <div className="field"><label htmlFor="role">Роль</label><select id="role" name="role" value={fields.role} onChange={change}><option value="client">Клиент</option><option value="admin">Администратор</option></select></div>}
      {!admin && <>
        <Field label="Новый пароль (необязательно)" id="profile-password" name="password" type="password" required={false} value={fields.password} onChange={change} autoComplete="new-password" />
        <Field label="Повторите новый пароль" id="profile-confirm" name="confirm" type="password" required={false} value={fields.confirm} onChange={change} autoComplete="new-password" />
      </>}
      <Message error={error} success={success} />
      <button className="button primary" type="submit">Сохранить данные</button>
    </form>
  );
}

export function OrderCard({ order }) {
  return (
    <article className="order-card">
      <header><h3>{order.serviceTitle}</h3><span className={"status status-" + (order.status === "Доставлена" ? "done" : order.status === "Отменена" ? "cancelled" : "active")}>{order.status}</span></header>
      <div className="route-info"><span>{order.origin}</span><b>→</b><span>{order.destination}</span></div>
      <dl><dt>Дата</dt><dd>{displayDate(order.date)}</dd><dt>Масса</dt><dd>{order.weight} кг</dd><dt>Базовая цена</dt><dd>от {money(order.price)}</dd></dl>
      {order.note && <p className="order-note">{order.note}</p>}
    </article>
  );
}

export default function Account({ user, orders, onSave }) {
  return (
    <>
      <div className="page-title"><div><p className="eyebrow dark">Личный кабинет</p><h1>{user.name}</h1></div><a className="button accent" href="#/catalog">Новая заявка</a></div>
      <div className="account-grid">
        <section className="panel">
          <h2>Мои данные</h2>
          <ProfileForm key={user.id} user={user} onSave={onSave} />
        </section>
        <section className="panel orders-panel">
          <div className="section-title"><h2>Мои перевозки</h2><span>{orders.length}</span></div>
          {orders.length ? <div className="order-list">{orders.map(order => <OrderCard key={order.id} order={order} />)}</div> : <p className="empty">Пока нет заявок. Выберите услугу в каталоге.</p>}
        </section>
      </div>
    </>
  );
}
