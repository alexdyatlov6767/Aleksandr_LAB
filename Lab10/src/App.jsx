import React, { useEffect, useState } from "react";
import Catalog from "./components/Catalog.jsx";
import Auth from "./components/Auth.jsx";
import Account from "./components/Account.jsx";
import Order from "./components/Order.jsx";
import Admin from "./components/Admin.jsx";
import { useRoute, navigate } from "./hooks.js";
import { STORAGE_KEY, activeUser, loadData, login, register, logout, updateProfile, addService, createOrder, setOrderStatus, myOrders } from "./model.js";

function Guard({ admin = false }) {
  return (
    <section className="panel form-panel">
      <h1>{admin ? "Нет доступа" : "Необходима авторизация"}</h1>
      <p>{admin ? "Этот раздел доступен только администратору." : "Войдите или зарегистрируйтесь, чтобы продолжить."}</p>
      <a className="button primary" href={admin ? "#/catalog" : "#/login"}>{admin ? "К каталогу" : "Войти"}</a>
    </section>
  );
}

export default function App() {
  const [data, setData] = useState(loadData);
  const route = useRoute();
  const user = activeUser(data);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch { /* Локальный запуск без доступа к хранилищу также поддерживается. */ }
  }, [data]);

  function apply(result) {
    if (!result.error) setData(result.data);
    return result;
  }

  function doLogin(email, password) {
    const result = apply(login(data, email, password));
    if (!result.error) navigate(result.user.role === "admin" ? "/admin" : "/account");
    return result;
  }
  function doRegister(fields) {
    const result = apply(register(data, fields));
    if (!result.error) navigate("/account");
    return result;
  }
  function doCreateOrder(serviceId, fields) {
    const result = apply(createOrder(data, serviceId, fields));
    if (!result.error) navigate("/account");
    return result;
  }
  function doLogout() {
    setData(logout(data));
    navigate("/catalog");
  }

  let page;
  // Якорь #services используется для перемещения внутри каталога.
  if (route === "/catalog" || route === "services") page = <Catalog services={data.services} user={user} />;
  else if (route === "/login" || route === "/register") {
    page = user ? <Account user={user} orders={myOrders(data)} onSave={(id, fields) => apply(updateProfile(data, id, fields))} /> :
      <Auth key={route} mode={route === "/register" ? "register" : "login"} onLogin={doLogin} onRegister={doRegister} />;
  } else if (route === "/account") {
    page = user ? <Account user={user} orders={myOrders(data)} onSave={(id, fields) => apply(updateProfile(data, id, fields))} /> : <Guard />;
  } else if (route.startsWith("/order/")) {
    page = user ? <Order key={route} service={data.services.find(service => service.id === route.slice(7))} onCreate={doCreateOrder} /> : <Guard />;
  } else if (route === "/admin") {
    page = user?.role === "admin" ? <Admin data={data} user={user}
      onSave={(id, fields) => apply(updateProfile(data, id, fields))}
      onAdd={fields => apply(addService(data, fields))}
      onStatus={(id, status) => apply(setOrderStatus(data, id, status))} /> : <Guard admin />;
  } else page = <section className="panel"><h1>Страница не найдена</h1><a href="#/catalog">К каталогу услуг</a></section>;

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a href="#/catalog" className="brand" aria-label="Рейс — главная"><span className="brand-mark">Р</span><span>РЕЙС<small>Грузоперевозки</small></span></a>
          <nav className="nav" aria-label="Основное меню">
            <a href="#/catalog" aria-current={route === "/catalog" || route === "services" ? "page" : undefined}>Услуги</a>
            {user && <a href="#/account" aria-current={route === "/account" ? "page" : undefined}>Личный кабинет</a>}
            {user?.role === "admin" && <a href="#/admin" aria-current={route === "/admin" ? "page" : undefined}>Администрирование</a>}
          </nav>
          <div className="auth-nav">
            {user ? <><span className="user-name">{user.name}</span><button className="button logout" onClick={doLogout}>Выйти</button></> :
              <><a className="button login" href="#/login">Войти</a><a className="button accent register-link" href="#/register">Регистрация</a></>}
          </div>
        </div>
      </header>
      <main className="container">{page}</main>
      <footer className="footer"><div><strong>РЕЙС</strong> · Учебный проект Lab10</div><p>Демонстрационная система. Не вводите реальные пароли и персональные данные.</p></footer>
    </>
  );
}
