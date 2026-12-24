import bcrypt from "bcryptjs";

export const STORAGE_KEY = "lab10-cargo-v1";
export const STATUSES = ["Новая", "Подтверждена", "В пути", "Доставлена", "Отменена"];
export const SERVICE_TYPES = ["Городские", "Междугородние", "Переезды", "Экспресс", "Другое"];

export const DEMO_USERS = [
  { id: "admin", name: "Администратор", email: "admin@cargo.test", phone: "+375 29 000 00 01", role: "admin", passwordHash: "$2b$08$zLjEsAmuXAN67RbNhT41b.U5rdR99r2o08KxhxIuO0hpzekV27uqe" },
  { id: "client", name: "Тестовый клиент", email: "client@cargo.test", phone: "+375 29 000 00 02", role: "client", passwordHash: "$2b$08$d4jYhS8qzbdw/L2.MZ2sQ.5OfKSyuA/nzeABWuUwIjVkSdS3xB/7u" }
];

export function initialData() {
  return {
    sessionId: null,
    users: DEMO_USERS.map(user => ({ ...user })),
    services: [
      { id: "city", title: "Перевозка по городу", type: "Городские", description: "Доставка мебели, техники и небольших грузов в пределах города.", price: 45, unit: "за заявку" },
      { id: "intercity", title: "Междугородняя перевозка", type: "Междугородние", description: "Транспортировка сборных и отдельных грузов между городами.", price: 120, unit: "за заявку" },
      { id: "moving", title: "Квартирный переезд", type: "Переезды", description: "Перевозка личных вещей и мебели при переезде в новое жильё.", price: 80, unit: "за заявку" },
      { id: "express", title: "Срочная доставка", type: "Экспресс", description: "Приоритетная перевозка небольших отправлений по согласованному маршруту.", price: 65, unit: "за заявку" }
    ],
    orders: [
      { id: "demo-order", userId: "client", serviceId: "city", serviceTitle: "Перевозка по городу", price: 45,
        origin: "Минск, пункт А", destination: "Минск, пункт Б", weight: 150, date: "2027-01-15",
        note: "Учебная заявка", status: "Подтверждена", createdAt: "2026-12-01T10:00:00Z" }
    ]
  };
}

export function createId() {
  return globalThis.crypto?.randomUUID?.() ??
    ("cargo-" + Date.now() + "-" + Math.random().toString(36).slice(2));
}

export function activeUser(data) {
  return data.users.find(user => user.id === data.sessionId) || null;
}

function fail(data, error) { return { data, error }; }
function ok(data, extra = {}) { return { data, error: "", ...extra }; }

function cleanProfile(fields) {
  const name = String(fields.name ?? "").trim();
  const email = String(fields.email ?? "").trim().toLowerCase();
  const phone = String(fields.phone ?? "").trim();
  if (name.length < 2 || name.length > 100) return { error: "Укажите имя длиной от 2 до 100 символов." };
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email) || email.length > 150) return { error: "Введите корректную электронную почту." };
  const digits = phone.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) return { error: "Введите телефон из 7–15 цифр." };
  return { name, email, phone };
}

function passwordError(password) {
  if (typeof password !== "string" || password.length < 8 || password.length > 64) return "Пароль должен содержать от 8 до 64 символов.";
  if (bcrypt.truncates(password)) return "Пароль слишком длинный для выбранного формата.";
  return "";
}

export function register(data, fields, id = createId()) {
  const profile = cleanProfile(fields);
  if (profile.error) return fail(data, profile.error);
  if (data.users.some(user => user.email === profile.email)) return fail(data, "Такой адрес электронной почты уже зарегистрирован.");
  const problem = passwordError(fields.password);
  if (problem) return fail(data, problem);
  if (fields.password !== fields.confirm) return fail(data, "Пароли не совпадают.");
  const user = { id, ...profile, role: "client", passwordHash: bcrypt.hashSync(fields.password, 8) };
  return ok({ ...data, users: [...data.users, user], sessionId: id }, { user });
}

export function login(data, email, password) {
  const user = data.users.find(item => item.email === String(email).trim().toLowerCase());
  if (!user || typeof password !== "string" || !bcrypt.compareSync(password, user.passwordHash)) {
    return fail(data, "Неверная электронная почта или пароль.");
  }
  return ok({ ...data, sessionId: user.id }, { user });
}

export function logout(data) { return { ...data, sessionId: null }; }

export function updateProfile(data, userId, fields) {
  const actor = activeUser(data);
  if (!actor || (actor.id !== userId && actor.role !== "admin")) return fail(data, "Недостаточно прав.");
  const target = data.users.find(user => user.id === userId);
  if (!target) return fail(data, "Пользователь не найден.");
  const profile = cleanProfile(fields);
  if (profile.error) return fail(data, profile.error);
  if (data.users.some(user => user.id !== userId && user.email === profile.email)) return fail(data, "Эта электронная почта уже используется.");
  let role = target.role;
  if (actor.role === "admin" && actor.id !== userId && ["client", "admin"].includes(fields.role)) role = fields.role;
  let passwordHash = target.passwordHash;
  if (fields.confirm && !fields.password) return fail(data, "Введите новый пароль.");
  if (fields.password) {
    if (actor.id !== userId) return fail(data, "Пароль другого пользователя изменить нельзя.");
    const problem = passwordError(fields.password);
    if (problem) return fail(data, problem);
    if (fields.password !== fields.confirm) return fail(data, "Новые пароли не совпадают.");
    passwordHash = bcrypt.hashSync(fields.password, 8);
  }
  const updated = { ...target, ...profile, role, passwordHash };
  return ok({ ...data, users: data.users.map(user => user.id === userId ? updated : user) });
}

export function addService(data, fields, id = createId()) {
  if (activeUser(data)?.role !== "admin") return fail(data, "Добавлять услуги может только администратор.");
  const title = String(fields.title ?? "").trim();
  const type = String(fields.type ?? "").trim();
  const description = String(fields.description ?? "").trim();
  const price = Number(String(fields.price ?? "").replace(",", "."));
  if (title.length < 3 || title.length > 100) return fail(data, "Введите название услуги (3–100 символов).");
  if (!SERVICE_TYPES.includes(type)) return fail(data, "Выберите категорию услуги.");
  if (description.length < 5 || description.length > 500) return fail(data, "Введите описание (5–500 символов).");
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(String(fields.price).trim()) || !Number.isFinite(price) || price <= 0 || price > 1000000) {
    return fail(data, "Введите цену больше нуля, не более 1 000 000 руб.");
  }
  return ok({ ...data, services: [...data.services, { id, title, type, description, price, unit: "за заявку" }] });
}

export function todayString() {
  const date = new Date();
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}

function isDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const number = Date.parse(value + "T00:00:00Z");
  return Number.isFinite(number) && new Date(number).toISOString().slice(0, 10) === value;
}

export function createOrder(data, serviceId, fields, id = createId(), today = todayString()) {
  const user = activeUser(data);
  if (!user) return fail(data, "Войдите в аккаунт, чтобы оформить заявку.");
  const service = data.services.find(item => item.id === serviceId);
  if (!service) return fail(data, "Услуга не найдена.");
  const origin = String(fields.origin ?? "").trim();
  const destination = String(fields.destination ?? "").trim();
  const weight = Number(String(fields.weight ?? "").replace(",", "."));
  const date = String(fields.date ?? "");
  const note = String(fields.note ?? "").trim();
  if (origin.length < 2 || destination.length < 2 || origin.length > 200 || destination.length > 200) return fail(data, "Введите пункты отправления и назначения.");
  if (origin.toLowerCase() === destination.toLowerCase()) return fail(data, "Пункты отправления и назначения должны отличаться.");
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(String(fields.weight).trim()) || !Number.isFinite(weight) || weight <= 0 || weight > 100000) return fail(data, "Введите массу груза от 0,01 до 100 000 кг.");
  if (!isDate(date) || date < today) return fail(data, "Выберите желаемую дату, не раньше сегодняшней.");
  if (note.length > 500) return fail(data, "Комментарий не должен превышать 500 символов.");
  const order = { id, userId: user.id, serviceId, serviceTitle: service.title, price: service.price,
    origin, destination, weight, date, note, status: "Новая", createdAt: new Date().toISOString() };
  return ok({ ...data, orders: [order, ...data.orders] }, { order });
}

export function setOrderStatus(data, id, status) {
  if (activeUser(data)?.role !== "admin") return fail(data, "Недостаточно прав.");
  if (!STATUSES.includes(status) || !data.orders.some(order => order.id === id)) return fail(data, "Заявка или статус не найдены.");
  return ok({ ...data, orders: data.orders.map(order => order.id === id ? { ...order, status } : order) });
}

export function myOrders(data) {
  const user = activeUser(data);
  return user ? data.orders.filter(order => order.userId === user.id) : [];
}

export function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.users) && Array.isArray(saved.services) && Array.isArray(saved.orders)) return saved;
  } catch { /* LocalStorage может быть недоступен. */ }
  return initialData();
}

export function money(value) { return value.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " руб."; }
export function displayDate(value) { return value ? value.split("-").reverse().join(".") : "—"; }
