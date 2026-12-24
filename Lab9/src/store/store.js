import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice.js";
import postsReducer from "./postsSlice.js";

const STORAGE_KEY = "lab9-redux-state-v1";

export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      products: productsReducer,
      posts: postsReducer
    },
    preloadedState
  });
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const state = JSON.parse(raw);
    const products = state?.products?.items;
    const posts = state?.posts?.items;
    if (!Array.isArray(products) || !Array.isArray(posts)) return undefined;
    if (!products.every(item => item && typeof item.id === "string" &&
      typeof item.name === "string" && Number.isSafeInteger(item.price) &&
      item.price >= 0 && Number.isSafeInteger(item.quantity) && item.quantity > 0 &&
      Number.isSafeInteger(item.price * item.quantity))) return undefined;
    if (!Number.isSafeInteger(products.reduce((sum, item) => sum + item.price * item.quantity, 0))) return undefined;
    if (!posts.every(item => item && typeof item.id === "string" &&
      typeof item.title === "string" && typeof item.text === "string" &&
      typeof item.date === "string" && Number.isFinite(Date.parse(item.date)))) return undefined;
    return { products: { items: products }, posts: { items: posts } };
  } catch {
    // Если браузер не разрешает доступ к localStorage, работаем без сохранения.
    return undefined;
  }
}

export const store = makeStore(loadSavedState());

store.subscribe(() => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState())); }
  catch { /* Сохранение не является обязательным для работы приложения. */ }
});
