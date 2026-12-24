import test from "node:test";
import assert from "node:assert/strict";
import {
  initialData, login, register, logout, activeUser, updateProfile, addService,
  createOrder, setOrderStatus, myOrders
} from "../src/model.js";

const fields = {name:"Новый клиент",email:"new@cargo.test",phone:"+375291234567",password:"DemoPass123!",confirm:"DemoPass123!"};
const service = {title:"Дополнительная доставка", type:"Другое", description:"Учебная услуга грузоперевозки", price:"75.50"};
const order = {origin:"Пункт А",destination:"Пункт Б",weight:"200",date:"2027-01-15",note:"Тест"};

test("гость видит каталог, не может добавлять услуги и заявки", () => {
  const data = initialData();
  assert.equal(activeUser(data),null);
  assert.equal(data.services.length,4);
  assert.ok(addService(data,service,"s").error);
  assert.ok(createOrder(data,"city",order,"o","2026-12-24").error);
  assert.deepEqual(myOrders(data),[]);
});

test("авторизация двух ролей и выход", () => {
  let data=initialData();
  assert.ok(login(data,"admin@cargo.test","bad").error);
  data=login(data,"admin@cargo.test","Admin123!").data;
  assert.equal(activeUser(data).role,"admin");
  data=logout(data);assert.equal(activeUser(data),null);
  data=login(data,"client@cargo.test","Client123!").data;
  assert.equal(activeUser(data).role,"client");
});

test("регистрация, хеш пароля и повторная авторизация", () => {
  let data=initialData();
  assert.ok(register(data,{...fields,confirm:"wrong"},"u").error);
  data=register(data,fields,"u").data;
  const user=activeUser(data);
  assert.equal(user.id,"u");
  assert.notEqual(user.passwordHash,fields.password);
  assert.equal(user.password,undefined);
  assert.equal(activeUser(login(logout(data),fields.email,fields.password).data).id,"u");
  assert.ok(register(data,fields,"u2").error);
});

test("клиент меняет свои данные, но не чужие и не роль", () => {
  let data=login(initialData(),"client@cargo.test","Client123!").data;
  assert.ok(updateProfile(data,"admin",{...fields,role:"client"}).error);
  assert.ok(addService(data,service,"s").error);
  data=updateProfile(data,"client",{name:"Новое имя",email:"client2@cargo.test",phone:"+375291234567",role:"admin"}).data;
  assert.equal(activeUser(data).name,"Новое имя");
  assert.equal(activeUser(data).role,"client");
  assert.equal(activeUser(login(logout(data),"client2@cargo.test","Client123!").data).id,"client");
});

test("администратор меняет пользователя и добавляет услугу", () => {
  let data=login(initialData(),"admin@cargo.test","Admin123!").data;
  data=updateProfile(data,"client",{name:"Клиент изменён",email:"client@cargo.test",phone:"+375291234567",role:"client"}).data;
  assert.equal(data.users.find(user=>user.id==="client").name,"Клиент изменён");
  data=addService(data,service,"s").data;
  assert.equal(data.services.at(-1).title,service.title);
  assert.equal(data.services.at(-1).price,75.5);
  assert.ok(addService(data,{...service,price:"-1"},"bad").error);
});

test("заявка клиента, изоляция чужих заявок, статус администратора", () => {
  let data=register(initialData(),fields,"u").data;
  assert.ok(createOrder(data,"city",{...order,date:"2026-01-01"},"bad","2026-12-24").error);
  data=createOrder(data,"city",order,"o","2026-12-24").data;
  assert.equal(myOrders(data).length,1);
  assert.equal(myOrders(data)[0].id,"o");
  assert.ok(setOrderStatus(data,"o","Доставлена").error);
  data=login(logout(data),"admin@cargo.test","Admin123!").data;
  data=setOrderStatus(data,"o","Доставлена").data;
  data=login(logout(data),fields.email,fields.password).data;
  assert.equal(myOrders(data)[0].status,"Доставлена");
});
