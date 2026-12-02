const form = document.getElementById("converter-form");
const currencyAmount = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const convertedResult = document.getElementById("result");

let exchangeRates = {};

async function fetchCurrencies() {
    try {
        const response = await fetch("https://api.exchangerate-api.com/v4/latest/usd");
        const data = await response.json();

        if (!data.rates) return;

        exchangeRates = data.rates;

        Object.keys(exchangeRates).forEach(rate => {
            const optionHTML = `<option value="${rate.toLowerCase()}">${rate}</option>`;
            fromCurrency.insertAdjacentHTML("beforeend", optionHTML);
            toCurrency.insertAdjacentHTML("beforeend", optionHTML);
        });

        fromCurrency.value = "usd";
        toCurrency.value = "eur";
    } catch (error) {
        console.error("Failed to fetch currencies:", error);
        convertedResult.textContent = "Could not load exchange rates. Please try again later.";
    }
}

function convertCurrency() {
    const amount = parseFloat(currencyAmount.value);

    if (isNaN(amount) || amount <= 0) {
        convertedResult.textContent = "Please enter a valid positive amount.";
        return;
    }

    const fromRate = exchangeRates[fromCurrency.value.toUpperCase()];
    const toRate = exchangeRates[toCurrency.value.toUpperCase()];

    if (!fromRate || !toRate) {
        convertedResult.textContent = "Exchange rate unavailable.";
        return;
    }

    const result = (amount / fromRate) * toRate;
    convertedResult.textContent = `${amount} ${fromCurrency.value.toUpperCase()} = ${result.toFixed(2)} ${toCurrency.value.toUpperCase()}`;
    currencyAmount.value = "";
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    convertCurrency();
});

fetchCurrencies();