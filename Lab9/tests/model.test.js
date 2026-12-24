import test from "node:test";
import assert from "node:assert/strict";
import { parsePrice, validateProduct, upsertProduct, removeProduct, totalCost, validatePost, addPost, removePost, parseRoute } from "../src/model.js";

test("цена и валидация", () => {
  assert.equal(parsePrice("12,30"), 1230);
  assert.equal(parsePrice("0.1"), 10);
  for (const bad of ["", "-1", "3.123", "abc", "1e2"]) assert.equal(parsePrice(bad), null);
  assert.equal(Object.keys(validateProduct({name:"",price:"-3",quantity:"0"}).errors).length,3);
  assert.equal(Object.keys(validateProduct({name:"Хлеб",price:"1.25",quantity:"2"}).errors).length,0);
});
test("добавление, изменение, удаление и итог", () => {
  let products=upsertProduct([],"a",{name:"Хлеб",price:"1.25",quantity:"2"}).products;
  products=upsertProduct(products,"b",{name:"Молоко",price:"2,10",quantity:"3"}).products;
  assert.equal(totalCost(products),880);
  products=upsertProduct(products,"a",{name:"Хлеб",price:"1.25",quantity:"4"}).products;
  assert.equal(totalCost(products),1130);
  assert.equal(totalCost(removeProduct(products,"b")),500);
  assert.equal(totalCost(removeProduct(products,"a")),630);
});
test("посты и обязательные поля", () => {
  assert.equal(Object.keys(validatePost({title:" ",text:""}).errors).length,2);
  const posts=addPost([],"p",{title:" Заголовок ",text:"Текст"},"2026-01-01T12:00:00Z").posts;
  assert.deepEqual(posts,[{id:"p",title:"Заголовок",text:"Текст",date:"2026-01-01T12:00:00Z"}]);
  assert.deepEqual(removePost(posts,"p"),[]);
});
test("отдельные страницы и неизвестный маршрут", () => {
  assert.equal(parseRoute("#/calculator").page,"calculator");
  assert.equal(parseRoute("#/posts").page,"posts");
  assert.equal(parseRoute("#/pages/posts").page,"list");
  assert.equal(parseRoute("#/pages/add").page,"add");
  assert.deepEqual(parseRoute("#/pages/post/test-1"),{page:"detail",id:"test-1"});
  assert.equal(parseRoute("#/bad").page,"missing");
});
