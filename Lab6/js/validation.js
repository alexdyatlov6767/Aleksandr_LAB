"use strict";

// Логика проверки не зависит от HTML и может тестироваться отдельно.
function localToday() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  if (year < 1 || month < 1 || month > 12 || day < 1) return false;
  const leap = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
  const lengths = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= lengths[month - 1];
}

function validateValue(name, rawValue, today = localToday()) {
  const value = typeof rawValue === "string" ? rawValue.trim() : rawValue;

  if (name === "agreement" || name === "demo") {
    return value === true ? "" : "Поставьте отметку для подтверждения.";
  }

  if (name === "format") {
    return ["ceremony", "regular"].includes(value) ? "" : "Выберите формат регистрации.";
  }

  if (name === "comment") {
    return value && value.length > 500 ? "Комментарий не должен превышать 500 символов." : "";
  }

  if (name === "marriage-time") {
    if (!value) return "";
    return /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? "" : "Введите корректное время.";
  }

  if (!value) return "Заполните обязательное поле.";

  if (/^name[12]$/.test(name)) {
    if (!/^[\p{L}]+(?:[-'’][\p{L}]+)*(?:\s+[\p{L}]+(?:[-'’][\p{L}]+)*)+$/u.test(value)) {
      return "Укажите фамилию и имя буквами, не менее двух слов.";
    }
    return value.length <= 120 ? "" : "Имя не должно превышать 120 символов.";
  }

  if (/^surname[12]$/.test(name)) {
    return /^[\p{L}]+(?:[-'’ ][\p{L}]+)*$/u.test(value) && value.length <= 80
      ? "" : "Укажите фамилию буквами.";
  }

  if (/^birth[12]$/.test(name)) {
    if (!isValidDate(value)) return "Введите корректную дату рождения.";
    if (value > today) return "Дата рождения не может быть позже сегодняшней.";
    return "";
  }

  if (name === "marriage-date") {
    if (!isValidDate(value)) return "Введите корректную дату регистрации.";
    if (value < today) return "Дата регистрации не может быть в прошлом.";
    return "";
  }

  if (/^city[12]$/.test(name) || /^citizenship[12]$/.test(name)) {
    return /^[\p{L}][\p{L}\p{M} .,'’()-]*$/u.test(value) && value.length <= 100
      ? "" : "Используйте буквы и допустимые знаки.";
  }

  if (/^address[12]$/.test(name) || name === "office") {
    return value.length >= 5 && value.length <= 200 && /\p{L}/u.test(value)
      ? "" : "Введите название или адрес длиной от 5 до 200 символов.";
  }

  if (/^document[12]$/.test(name)) {
    const digits = value.replace(/\D/g, "");
    return /^[\p{L}\d\s-]{5,20}$/u.test(value) && digits.length >= 4
      ? "" : "Введите 5–20 символов: буквы, цифры, пробелы или дефисы (не менее 4 цифр).";
  }

  if (/^status[12]$/.test(name)) {
    return ["never", "divorced", "widowed"].includes(value) ? "" : "Выберите семейное положение.";
  }

  if (name === "phone") {
    const digits = value.replace(/\D/g, "");
    return /^\+?[\d\s()-]+$/.test(value) && digits.length >= 7 && digits.length <= 15
      ? "" : "Введите телефон из 7–15 цифр, можно с кодом страны.";
  }

  if (name === "email") {
    return /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value) && value.length <= 254
      ? "" : "Введите корректный адрес электронной почты.";
  }

  return "";
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { localToday, isValidDate, validateValue };
}
