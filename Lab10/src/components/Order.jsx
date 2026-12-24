import React, { useState } from "react";
import { money, todayString } from "../model.js";
import { Field, Message, TextArea } from "./Fields.jsx";

export default function Order({ service, onCreate }) {
  const [fields, setFields] = useState({ origin: "", destination: "", weight: "", date: todayString(), note: "" });
  const [error, setError] = useState("");
  function change(event) {
    setFields(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setError("");
  }
  function submit(event) {
    event.preventDefault();
    setError(onCreate(service.id, fields).error);
  }
  if (!service) return <section className="panel"><h1>Услуга не найдена</h1><a href="#/catalog">К каталогу</a></section>;
  return (
    <section className="panel form-panel">
      <a className="back" href="#/catalog">← Каталог услуг</a>
      <h1>Оформление заявки</h1>
      <div className="order-preview"><strong>{service.title}</strong><span>от {money(service.price)}</span></div>
      <form onSubmit={submit} noValidate>
        <Field label="Откуда" id="origin" name="origin" value={fields.origin} onChange={change} placeholder="Пункт отправления" />
        <Field label="Куда" id="destination" name="destination" value={fields.destination} onChange={change} placeholder="Пункт назначения" />
        <div className="form-grid">
          <Field label="Масса груза, кг" id="weight" name="weight" value={fields.weight} onChange={change} inputMode="decimal" />
          <Field label="Желаемая дата" id="date" name="date" type="date" min={todayString()} value={fields.date} onChange={change} />
        </div>
        <TextArea label="Комментарий" id="note" name="note" value={fields.note} onChange={change} maxLength={500} placeholder="Характер груза и дополнительные пожелания" />
        <Message error={error} />
        <button type="submit" className="button primary full">Создать заявку</button>
      </form>
      <p className="note">Заявка учебная. Указана базовая стоимость, а не окончательный расчёт перевозки.</p>
    </section>
  );
}
