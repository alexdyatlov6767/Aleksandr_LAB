"use strict";

// Задание 1. Позиции нумеруются с единицы.
function findDigit(k) {
  if (!Number.isInteger(k) || k < 1 || k > 300) {
    throw new Error("Введите целое число от 1 до 300.");
  }

  // У каждого числа от 100 до 199 ровно три цифры.
  const number = 100 + Math.floor((k - 1) / 3);
  const position = (k - 1) % 3;
  const divisor = 10 ** (2 - position);
  const digit = Math.floor(number / divisor) % 10;

  return { digit: digit, number: number, position: position + 1 };
}

// Задание 2А. Работа с массивом без методов Array.
function sumFromPositiveCosine(array) {
  let first = -1;
  let sum = 0;

  // Ищем первый индекс, для которого cos(x) > 0.
  for (let i = 0; i < array.length; i++) {
    if (Math.cos(array[i]) > 0) {
      first = i;
      break;
    }
  }

  if (first === -1) {
    return { found: false, sum: 0, index: -1 };
  }

  // Суммируем от найденного элемента включительно до конца массива.
  for (let i = first; i < array.length; i++) {
    sum += array[i];
  }

  return { found: true, sum: sum, index: first };
}

// Проверка цифр модуля целой части числа.
function hasIncreasingArithmeticDigits(number) {
  const integer = Math.abs(Math.trunc(number));

  if (!Number.isSafeInteger(integer)) {
    throw new Error("Для части Б используйте числа с целой частью не больше " + Number.MAX_SAFE_INTEGER + ".");
  }

  // Используем методы Array: Array.from и every.
  const digits = Array.from(String(integer), Number);

  // Принимаем за прогрессию последовательность из двух или более цифр.
  if (digits.length < 2) {
    return false;
  }

  const difference = digits[1] - digits[0];

  return difference > 0 && digits.every(function (digit, index, list) {
    return index === 0 || digit - list[index - 1] === difference;
  });
}

// Задание 2Б. Метод filter исключает элементы с возрастающей
// арифметической прогрессией цифр модуля целой части.
function filterIncreasingArithmeticDigits(array) {
  return array.filter(function (number) {
    return !hasIncreasingArithmeticDigits(number);
  });
}

// Задание 4. Проверка цепочки слов.
function checkWordChain(words) {
  if (words.length === 0) {
    throw new Error("Введите хотя бы одно слово.");
  }

  for (let i = 1; i < words.length; i++) {
    const previous = words[i - 1].normalize("NFC").toLocaleLowerCase("ru");
    const current = words[i].normalize("NFC").toLocaleLowerCase("ru");
    const previousLetters = Array.from(previous);
    const currentLetters = Array.from(current);

    const last = previousLetters[previousLetters.length - 1];
    const first = currentLetters[0];

    if (last !== first) {
      return {
        valid: false,
        index: i,
        previous: words[i - 1],
        current: words[i],
        last: last,
        first: first
      };
    }
  }

  return { valid: true };
}

// Чтение действительных чисел из строки.
// split — метод String; массив заполняется индексами, без map и push.
function parseNumbers(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error("Введите хотя бы одно число.");
  }

  const pieces = trimmed.split(/[\s,;]+/);
  const result = [];

  for (let i = 0; i < pieces.length; i++) {
    const token = pieces[i];
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(token)) {
      throw new Error("Некорректное число: " + token);
    }
    const value = Number(token);
    if (!Number.isFinite(value)) {
      throw new Error("Число должно быть конечным: " + token);
    }
    result[i] = value;
  }

  return result;
}

function parseWords(text) {
  const trimmed = text.trim().normalize("NFC");
  if (!trimmed) {
    throw new Error("Введите хотя бы одно слово.");
  }

  const words = trimmed.split(/[\s,;]+/);
  for (let i = 0; i < words.length; i++) {
    if (!/^\p{L}+$/u.test(words[i])) {
      throw new Error("Введите слова, состоящие из букв: " + words[i]);
    }
  }
  return words;
}

// Позволяет проверить функции через Node.js, не запуская браузер.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    findDigit, sumFromPositiveCosine, hasIncreasingArithmeticDigits,
    filterIncreasingArithmeticDigits, checkWordChain, parseNumbers, parseWords
  };
}
