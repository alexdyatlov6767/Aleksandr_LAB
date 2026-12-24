"use strict";

const form = document.getElementById("marriage-form");
const result = document.getElementById("result");

// YYYY-MM-DD по локальному времени пользователя.
function today() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

document.getElementById("birth1").max = today();
document.getElementById("birth2").max = today();
document.getElementById("marriage-date").min = today();

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Форма учебная: данные не отправляются и не сохраняются.
  result.textContent = "Все обязательные поля заполнены. Учебное заявление проверено. Данные не отправлены.";
});

form.addEventListener("input", function () {
  result.textContent = "";
});

form.addEventListener("reset", function () {
  result.textContent = "";
});

// Отправка становится доступна только после подключения обработчиков.
document.getElementById("submit-button").disabled = false;
