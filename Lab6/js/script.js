"use strict";

const form = document.getElementById("marriage-form");
const result = document.getElementById("result");
const summary = document.getElementById("summary");
const summaryContent = document.getElementById("summary-content");
const submitButton = document.getElementById("submit-button");

// Единый список полей, включая радио-группу и флажки.
const names = [
  "name1", "birth1", "city1", "citizenship1", "address1", "document1", "status1", "surname1",
  "name2", "birth2", "city2", "citizenship2", "address2", "document2", "status2", "surname2",
  "office", "marriage-date", "marriage-time", "format", "phone", "email", "comment",
  "agreement", "demo"
];

document.getElementById("birth1").max = localToday();
document.getElementById("birth2").max = localToday();
document.getElementById("marriage-date").min = localToday();
document.getElementById("comment").maxLength = 500;

function controls(name) {
  return Array.from(form.querySelectorAll('[name="' + name + '"]'));
}

function fieldValue(name) {
  const inputs = controls(name);
  if (name === "format") {
    const chosen = inputs.find(input => input.checked);
    return chosen ? chosen.value : "";
  }
  if (inputs[0].type === "checkbox") return inputs[0].checked;
  return inputs[0].value.trim();
}

// Добавляет сообщение в нужное место и связывает его с полями через ARIA.
function showError(name, message) {
  const inputs = controls(name);
  const id = "error-" + name;
  let error = document.getElementById(id);

  for (const input of inputs) {
    if (message) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", id);
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  if (!message) {
    if (error) error.remove();
    return;
  }

  if (!error) {
    error = document.createElement("p");
    error.id = id;
    error.className = "field-error";
    if (inputs[0].type === "checkbox") {
      inputs[0].closest("label").after(error);
    } else {
      inputs[0].closest(".field").append(error);
    }
  }
  error.textContent = message;
}

function checkField(name) {
  const message = validateValue(name, fieldValue(name));
  showError(name, message);
  return message === "";
}

function clearErrors() {
  for (const name of names) showError(name, "");
  result.classList.remove("error");
  result.textContent = "";
}

function formatDate(value) {
  if (!value) return "Не указано";
  const parts = value.split("-");
  return parts[2] + "." + parts[1] + "." + parts[0];
}

function statusText(value) {
  return {
    never: "Ранее в браке не состоял(а)",
    divorced: "Разведён(а)",
    widowed: "Вдовец / вдова"
  }[value];
}

// Вставляем пользовательские данные через textContent, а не innerHTML.
function addSummaryGroup(title, entries) {
  const heading = document.createElement("h3");
  heading.textContent = title;
  summaryContent.append(heading);

  const list = document.createElement("dl");
  for (const [label, value] of entries) {
    const term = document.createElement("dt");
    term.textContent = label;
    const detail = document.createElement("dd");
    detail.textContent = value || "Не указано";
    list.append(term, detail);
  }
  summaryContent.append(list);
}

function showSummary(values) {
  summaryContent.replaceChildren();

  for (const number of [1, 2]) {
    addSummaryGroup(number === 1 ? "Первый заявитель" : "Второй заявитель", [
      ["Фамилия, имя, отчество", values["name" + number]],
      ["Дата рождения", formatDate(values["birth" + number])],
      ["Место рождения", values["city" + number]],
      ["Гражданство", values["citizenship" + number]],
      ["Адрес проживания", values["address" + number]],
      ["Серия и номер документа", values["document" + number]],
      ["Семейное положение", statusText(values["status" + number])],
      ["Фамилия после регистрации", values["surname" + number]]
    ]);
  }

  addSummaryGroup("Сведения о регистрации", [
    ["Орган ЗАГС", values.office],
    ["Дата регистрации", formatDate(values["marriage-date"])],
    ["Время регистрации", values["marriage-time"]],
    ["Формат", values.format === "ceremony" ? "Торжественная" : "Неторжественная"],
    ["Контактный телефон", values.phone],
    ["Электронная почта", values.email],
    ["Дополнительная информация", values.comment],
    ["Добровольное согласие", values.agreement ? "Подтверждено" : "Не подтверждено"],
    ["Использование учебных данных", values.demo ? "Подтверждено" : "Не подтверждено"]
  ]);

  summary.hidden = false;
  document.getElementById("summary-title").focus();
}

form.addEventListener("submit", event => {
  event.preventDefault();

  let firstInvalid = null;
  let errorCount = 0;
  for (const name of names) {
    if (!checkField(name)) {
      if (!firstInvalid) firstInvalid = controls(name)[0];
      errorCount++;
    }
  }

  if (firstInvalid) {
    summary.hidden = true;
    summaryContent.replaceChildren();
    result.classList.add("error");
    result.textContent = "Исправьте выделенные поля. Количество ошибок: " + errorCount + ".";
    firstInvalid.focus();
    return;
  }

  // Копируем значения до очистки, затем выводим их на экран.
  const values = {};
  for (const name of names) values[name] = fieldValue(name);

  form.reset();
  result.classList.remove("error");
  result.textContent = "Заявление успешно проверено. Поля очищены.";
  showSummary(values);
});

// При исправлении поля сразу пересматриваем существующую ошибку.
form.addEventListener("input", event => {
  const name = event.target.name;
  if (names.includes(name) && document.getElementById("error-" + name)) {
    checkField(name);
  }
  if (result.classList.contains("error") && !form.querySelector('[aria-invalid="true"]')) {
    result.textContent = "";
    result.classList.remove("error");
  }
});

form.addEventListener("reset", () => {
  clearErrors();
  summary.hidden = true;
  summaryContent.replaceChildren();
});

document.getElementById("hide-summary").addEventListener("click", () => {
  summary.hidden = true;
  summaryContent.replaceChildren();
  result.textContent = "";
  submitButton.focus();
});

// Без подключённых обработчиков кнопка остаётся неактивной.
submitButton.disabled = false;
