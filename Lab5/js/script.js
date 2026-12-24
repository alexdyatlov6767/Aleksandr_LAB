"use strict";

function bindForm(formId, outputId, calculate) {
  const form = document.getElementById(formId);
  const output = document.getElementById(outputId);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    try {
      const result = calculate();
      output.classList.remove("error");
      output.textContent = result;
      console.log(formId + ":", result);
    } catch (error) {
      output.classList.add("error");
      output.textContent = error.message;
      console.error(formId + ":", error.message);
    }
  });

  form.addEventListener("input", function () {
    output.textContent = "";
    output.classList.remove("error");
  });
}

function formatNumber(number) {
  if (!Number.isFinite(number)) {
    return String(number);
  }
  // Округление только для вывода, чтобы не показывать ошибки представления дробей.
  return String(Number(number.toPrecision(15)));
}

bindForm("form1", "result1", function () {
  const k = Number(document.getElementById("k").value);
  const result = findDigit(k);
  return "Цифра на позиции " + k + ": " + result.digit +
    "\nОна находится в числе " + result.number +
    ", позиция внутри числа: " + result.position + ".";
});

bindForm("form2a", "result2a", function () {
  const array = parseNumbers(document.getElementById("array-a").value);
  const result = sumFromPositiveCosine(array);

  if (!result.found) {
    return "Элементов с положительным косинусом нет. Сумму по заданному условию вычислить нельзя.";
  }

  return "Первый подходящий элемент: " + array[result.index] +
    " (индекс " + result.index + ")." +
    "\nСумма от него до конца массива: " + formatNumber(result.sum);
});

bindForm("form2b", "result2b", function () {
  const array = parseNumbers(document.getElementById("array-b").value);
  const result = filterIncreasingArithmeticDigits(array);

  return "Исходный массив: [" + array.join(", ") + "]" +
    "\nИтоговый массив: [" + result.join(", ") + "]" +
    "\nУдалено элементов: " + (array.length - result.length) + ".";
});

bindForm("form4", "result4", function () {
  const words = parseWords(document.getElementById("words").value);
  const result = checkWordChain(words);

  if (result.valid) {
    return "Условие выполнено: цепочка слов правильная.";
  }

  return "Условие не выполнено: «" + result.previous + "» → «" + result.current + "»." +
    "\nПоследняя буква «" + result.last + "» не равна первой букве «" + result.first + "».";
});
