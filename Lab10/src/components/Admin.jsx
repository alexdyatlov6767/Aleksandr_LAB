import React, { useState } from "react";
import { SERVICE_TYPES, STATUSES, displayDate, money } from "../model.js";
import { Field, Message, TextArea } from "./Fields.jsx";
import { ProfileForm } from "./Account.jsx";

const EMPTY = { title: "", type: SERVICE_TYPES[0], description: "", price: "" };

function ServiceForm({ onAdd }) {
  const [fields, setFields] = useState(EMPTY);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  function change(event) {
    setFields(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setError(""); setSuccess("");
  }
  function submit(event) {
    event.preventDefault();
    const result = onAdd(fields);
    setError(result.error);
    setSuccess(result.error ? "" : "Услуга добавлена в каталог.");
    if (!result.error) setFields(EMPTY);
  }
  return (
    <form onSubmit={submit} noValidate>
      <Field label="Название услуги" id="service-title" name="title" value={fields.title} onChange={change} />
      <div className="field"><label htmlFor="service-type">Категория</label><select id="service-type" name="type" value={fields.type} onChange={change}>{SERVICE_TYPES.map(type => <option key={type}>{type}</option>)}</select></div>
      <TextArea label="Описание" id="service-description" name="description" value={fields.description} onChange={change} required maxLength={500} />
      <Field label="Базовая стоимость, руб." id="service-price" name="price" value={fields.price} onChange={change} inputMode="decimal" />
      <Message error={error} success={success} />
      <button type="submit" className="button primary">Добавить в каталог</button>
    </form>
  );
}

export default function Admin({ data, user, onSave, onAdd, onStatus }) {
  const [tab, setTab] = useState("users");
  const [selectedId, setSelectedId] = useState(null);
  const [statusError, setStatusError] = useState("");
  const selected = data.users.find(item => item.id === selectedId);
  return (
    <>
      <div className="page-title"><div><p className="eyebrow dark">Управление сервисом</p><h1>Панель администратора</h1></div></div>
      <div className="admin-stats">
        <div><span>Пользователи</span><strong>{data.users.length}</strong></div>
        <div><span>Услуги</span><strong>{data.services.length}</strong></div>
        <div><span>Заявки</span><strong>{data.orders.length}</strong></div>
      </div>
      <div className="tabs" role="group" aria-label="Разделы администратора">
        {[["users","Пользователи"],["services","Услуги"],["orders","Заявки"]].map(([value,label]) =>
          <button key={value} className="button" aria-pressed={tab === value} onClick={() => setTab(value)}>{label}</button>)}
      </div>
      {tab === "users" && <div className="admin-grid">
        <section className="panel">
          <h2>Пользователи</h2>
          <div className="table-scroll"><table><thead><tr><th>Имя</th><th>Почта</th><th>Роль</th><th></th></tr></thead><tbody>
            {data.users.map(item => <tr key={item.id}><td>{item.name}</td><td>{item.email}</td><td>{item.role === "admin" ? "Админ" : "Клиент"}</td><td><button className="button small secondary" onClick={() => setSelectedId(item.id)}>Изменить</button></td></tr>)}
          </tbody></table></div>
        </section>
        <section className="panel"><h2>Редактирование пользователя</h2>
          {selected ? <ProfileForm key={selected.id} user={selected} onSave={onSave} admin actorId={user.id} /> : <p className="empty">Выберите пользователя в таблице.</p>}
        </section>
      </div>}
      {tab === "services" && <div className="admin-grid">
        <section className="panel"><h2>Добавление услуги</h2><ServiceForm onAdd={onAdd} /></section>
        <section className="panel"><h2>Каталог</h2><div className="table-scroll"><table><thead><tr><th>Название</th><th>Категория</th><th>Цена</th></tr></thead><tbody>
          {data.services.map(service => <tr key={service.id}><td>{service.title}</td><td>{service.type}</td><td>{money(service.price)}</td></tr>)}
        </tbody></table></div></section>
      </div>}
      {tab === "orders" && <section className="panel"><h2>Заявки клиентов</h2><Message error={statusError} />
        {data.orders.length === 0 ? <p className="empty">Нет заявок.</p> : <div className="table-scroll"><table><thead><tr><th>Услуга</th><th>Клиент</th><th>Маршрут</th><th>Дата</th><th>Статус</th></tr></thead><tbody>
          {data.orders.map(order => <tr key={order.id}><td>{order.serviceTitle}</td><td>{data.users.find(item => item.id === order.userId)?.name || "—"}</td><td>{order.origin} → {order.destination}</td><td>{displayDate(order.date)}</td><td>
            <select aria-label={"Статус заявки " + order.serviceTitle} value={order.status} onChange={event => setStatusError(onStatus(order.id,event.target.value).error)}>
              {STATUSES.map(status => <option key={status}>{status}</option>)}
            </select></td></tr>)}
        </tbody></table></div>}
      </section>}
    </>
  );
}
