/* Написать функцию, которая получает на вход 3 параметра:
сумма средств - 1000
валюта средств - руб
целевая валюта - $

Требования к реализации
Поддержать минимум три валюты, например: рубли, доллары, евро.
Протестировать функцию на разных наборах входных параметров, в том числе с неизвестными валютами.

Курсы конвертации
Все курсы обмена валют хранятся внутри функции. Логика реализуется через условия: в зависимости от переданной пары валют выполняется соответствующая математическая операция над суммой. Возвращает число в новой валюте, если конвертация поддерживается, или null, если нет. Ставки конвертации хранятся внутри функции.

Обработка неподдерживаемых валют
Если хотя бы одна из переданных валют не найдена среди поддерживаемых, функция возвращает 0. Это означает, что конвертация не была выполнена.
*/

function convertCurrency(
  amount = 1000,
  currencyFrom = "RUB",
  currencyTo = "USD",
) {
  // Задаём курсы конвертации для трех базовых валют
  const RUB_RATE = 1;
  const USD_RATE = 85;
  const EUR_RATE = 96;
  const UNKNOWN_CURRENCY = null;

  // 1. Определяем курс исходной валюты
  let fromRate;
  if (currencyFrom === "RUB") {
    fromRate = RUB_RATE;
  } else if (currencyFrom === "USD") {
    fromRate = USD_RATE;
  } else if (currencyFrom === "EUR") {
    fromRate = EUR_RATE;
  } else {
    return UNKNOWN_CURRENCY; // Неизвестная исходная валюта
  }

  // 2. Определяем курс целевой валюты
  let toRate;
  if (currencyTo === "RUB") {
    toRate = RUB_RATE;
  } else if (currencyTo === "USD") {
    toRate = USD_RATE;
  } else if (currencyTo === "EUR") {
    toRate = EUR_RATE;
  } else {
    return UNKNOWN_CURRENCY; // Неизвестная целевая валюта
  }

  // 3. Если валюты одинаковые — возвращаем исходную сумму
  if (currencyFrom === currencyTo) {
    return amount;
  }

  // 4. Переводим сначала в рубли, затем в целевую валюту
  const amountInRubles = amount * fromRate;
  return amountInRubles / toRate;
}

// Тестирование разных наборов
console.log(convertCurrency(8500, "RUB", "USD")); // 100
console.log(convertCurrency(100, "USD", "RUB")); // 8500
console.log(convertCurrency(100, "EUR", "USD")); // 112.94117647058823
console.log(convertCurrency(500, "EUR", "EUR")); // 500
console.log(convertCurrency(1000, "RUB", "GBP")); // null (неизвестная целевая)
console.log(convertCurrency(1000, "CNY", "USD")); // null (неизвестная исходная)
