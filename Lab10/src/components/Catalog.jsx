import React, { useState } from "react";
import { money, SERVICE_TYPES } from "../model.js";

export default function Catalog({ services, user }) {
  const [category, setCategory] = useState("Все");
  const [query, setQuery] = useState("");
  const displayed = services.filter(service =>
    (category === "Все" || service.type === category) &&
    (service.title + " " + service.description).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Сервис грузоперевозок</p>
          <h1>Груз в пути.<br />Вы в курсе.</h1>
          <p>Выберите услугу, оформите заявку и следите за её статусом в личном кабинете.</p>
          <a className="button accent" href="#services">Выбрать перевозку</a>
        </div>
        <div className="hero-graphic" aria-hidden="true">
          <div className="route-line"></div>
          <div className="route-stop start"><span></span></div>
          <div className="route-stop finish"><span></span></div>
          <div className="truck">
            <div className="truck-box"><i></i><i></i><i></i></div>
            <div className="truck-cab"><span></span></div>
            <div className="truck-base"></div>
            <div className="truck-wheel wheel-one"></div>
            <div className="truck-wheel wheel-two"></div>
            <div className="truck-wheel wheel-three"></div>
          </div>
        </div>
      </section>
      <section className="catalog" id="services">
        <div className="section-title"><h2>Услуги перевозки</h2><span>{displayed.length} из {services.length}</span></div>
        <div className="catalog-controls">
          <div className="field search"><label htmlFor="service-search">Поиск услуг</label>
            <input id="service-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Название услуги" />
          </div>
          <div className="field"><label htmlFor="category">Категория</label>
            <select id="category" value={category} onChange={event => setCategory(event.target.value)}>
              {["Все", ...SERVICE_TYPES].map(item => <option key={item}>{item}</option>)}
            </select>
          </div>
        </div>
        <div className="service-grid">
          {displayed.map((service, index) => (
            <article className="service-card" key={service.id}>
              <div className={"service-icon icon-" + index % 4} aria-hidden="true"><span></span><i></i><b></b></div>
              <p className="service-type">{service.type}</p>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-footer">
                <div><small>Базовая стоимость</small><strong>от {money(service.price)}</strong></div>
                <a className="button primary" href={user ? "#/order/" + service.id : "#/login"}>{user ? "Заказать" : "Войти"}</a>
              </div>
            </article>
          ))}
        </div>
        {displayed.length === 0 && <p className="empty">Ничего не найдено. Измените условия поиска.</p>}
        <p className="catalog-note">Тарифы и услуги приведены для демонстрации учебного проекта.</p>
      </section>
    </>
  );
}
