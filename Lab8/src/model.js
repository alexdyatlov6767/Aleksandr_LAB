// Стоимость хранится в копейках, чтобы избежать ошибок округления.
export function parsePrice(raw) {
  const value = String(raw).trim().replace(",", ".");
  if (!/^\d+(?:\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ""] = value.split(".");
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) && cents >= 0 ? cents : null;
}

export function validateProduct(fields) {
  const errors = {};
  const name = fields.name.trim();
  const price = parsePrice(fields.price);
  const quantity = Number(fields.quantity);
  if (!name || name.length > 120) errors.name = "Введите название (от 1 до 120 символов).";
  if (price === null) errors.price = "Введите неотрицательную цену, максимум два знака после запятой.";
  if (!/^\d+$/.test(String(fields.quantity).trim()) ||
      !Number.isSafeInteger(quantity) || quantity <= 0) {
    errors.quantity = "Введите положительное целое количество.";
  }
  if (price !== null && !errors.quantity && !Number.isSafeInteger(price * quantity)) {
    errors.quantity = "Стоимость позиции слишком велика.";
  }
  return { errors, product: { name, price, quantity } };
}

export function upsertProduct(products, id, fields) {
  const result = validateProduct(fields);
  if (Object.keys(result.errors).length) return { ...result, products };
  const existing = products.some(product => product.id === id);
  const next = existing
    ? products.map(product => product.id === id ? { id, ...result.product } : product)
    : [...products, { id, ...result.product }];
  if (!Number.isSafeInteger(totalCost(next))) {
    return { errors: { price: "Общая стоимость слишком велика." }, products };
  }
  return { errors: {}, products: next };
}

export function removeProduct(products, id) {
  return products.filter(product => product.id !== id);
}

export function totalCost(products) {
  return products.reduce((sum, product) => sum + product.price * product.quantity, 0);
}

export function formatMoney(cents) {
  const whole = Math.floor(cents / 100);
  const fraction = String(cents % 100).padStart(2, "0");
  return whole.toLocaleString("ru-RU") + "," + fraction + " руб.";
}

export function validatePost(fields) {
  const title = fields.title.trim();
  const text = fields.text.trim();
  const errors = {};
  if (!title || title.length > 150) errors.title = "Введите заголовок (от 1 до 150 символов).";
  if (!text || text.length > 5000) errors.text = "Введите текст (от 1 до 5000 символов).";
  return { errors, post: { title, text } };
}

export function addPost(posts, id, fields, date = new Date().toISOString()) {
  const result = validatePost(fields);
  if (Object.keys(result.errors).length) return { ...result, posts };
  return { errors: {}, posts: [{ id, ...result.post, date }, ...posts] };
}

export function removePost(posts, id) {
  return posts.filter(post => post.id !== id);
}

export function parseRoute(hash) {
  const path = hash.replace(/^#/, "").replace(/\/+$/, "");
  if (!path || path === "/calculator") return { page: "calculator" };
  if (path === "/posts") return { page: "posts" };
  if (path === "/pages/posts") return { page: "list" };
  if (path === "/pages/add") return { page: "add" };
  if (path.startsWith("/pages/post/")) {
    try { return { page: "detail", id: decodeURIComponent(path.slice(12)) }; }
    catch { return { page: "missing" }; }
  }
  return { page: "missing" };
}

export function createId() {
  return globalThis.crypto?.randomUUID?.() ??
    ("item-" + Date.now() + "-" + Math.random().toString(36).slice(2));
}

export function formatDate(date) {
  return new Date(date).toLocaleString("ru-RU", {
    year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit"
  });
}
