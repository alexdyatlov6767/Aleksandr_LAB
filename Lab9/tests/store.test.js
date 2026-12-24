import test from "node:test";
import assert from "node:assert/strict";
import { makeStore } from "../src/store/store.js";
import { productSaved, productRemoved, selectProducts, selectTotal } from "../src/store/productsSlice.js";
import { postPublished, postRemoved, selectPosts, selectPostById } from "../src/store/postsSlice.js";

test("Redux: добавление, изменение, удаление, пересчёт суммы", () => {
  const store = makeStore();
  const previous = store.getState();
  store.dispatch(productSaved({id:"a",fields:{name:"Хлеб", price:"1,25", quantity:"2"}}));
  store.dispatch(productSaved({id:"b",fields:{name:"Молоко", price:"2,10", quantity:"3"}}));
  assert.equal(selectTotal(store.getState()),880);
  assert.equal(selectProducts(previous).length,0);
  store.dispatch(productSaved({id:"a",fields:{name:"Хлеб", price:"1,25", quantity:"4"}}));
  assert.equal(selectTotal(store.getState()),1130);
  store.dispatch(productRemoved("b"));
  assert.equal(selectTotal(store.getState()),500);
  assert.equal(selectProducts(store.getState()).length,1);
});

test("Redux: некорректная покупка не меняет состояние", () => {
  const store = makeStore();
  store.dispatch(productSaved({id:"a",fields:{name:"",price:"-2",quantity:"0"}}));
  assert.deepEqual(selectProducts(store.getState()),[]);
});

test("Redux: публикация, просмотр и удаление поста", () => {
  const store = makeStore();
  store.dispatch(postPublished({id:"p",fields:{title:"  Тест  ",text:"Текст"},date:"2026-01-01T10:00:00Z"}));
  assert.equal(selectPosts(store.getState()).length,1);
  assert.equal(selectPostById(store.getState(),"p").title,"Тест");
  store.dispatch(postPublished({id:"bad",fields:{title:"",text:""},date:"2026-01-01T10:00:00Z"}));
  assert.equal(selectPosts(store.getState()).length,1);
  store.dispatch(postRemoved("p"));
  assert.deepEqual(selectPosts(store.getState()),[]);
});

test("Redux: два независимых редьюсера в одном store", () => {
  const store = makeStore();
  store.dispatch(productSaved({id:"a",fields:{name:"Молоко",price:"2",quantity:"1"}}));
  store.dispatch(postPublished({id:"p",fields:{title:"Пост",text:"Текст"},date:"2026-01-01T10:00:00Z"}));
  assert.equal(selectTotal(store.getState()),200);
  assert.equal(selectPosts(store.getState()).length,1);
  assert.deepEqual(Object.keys(store.getState()).sort(),["posts","products"]);
});
