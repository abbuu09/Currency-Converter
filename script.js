const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");
const swapBtn = document.getElementById("swapBtn");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");
const lastUpdated = document.getElementById("lastUpdated");

const countryFlags = {
    USD: "us", INR: "in", EUR: "eu", GBP: "gb", AUD: "au", CAD: "ca",
    JPY: "jp", CNY: "cn", NZD: "nz", CHF: "ch", SEK: "se", SGD: "sg"
};

// Fetch available currencies
fetch("https://api.frankfurter.app/currencies")
    .then(res => res.json())
    .then(data => {
        const currencies = Object.keys(data);
        currencies.forEach(currency => {
            fromCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
            toCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
        });
        fromCurrency.value = "USD";
        toCurrency.value = "INR";
        updateFlag(fromFlag, fromCurrency.value);
        updateFlag(toFlag, toCurrency.value);
    });

// Update flag when currency changes
fromCurrency.addEventListener("change", () => updateFlag(fromFlag, fromCurrency.value));
toCurrency.addEventListener("change", () => updateFlag(toFlag, toCurrency.value));

function updateFlag(imgElement, currency) {
    const code = countryFlags[currency] || currency.slice(0, 2).toLowerCase();
    imgElement.src = `https://flagcdn.com/48x36/${code}.png`;
}

// Swap currencies
swapBtn.addEventListener("click", () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    updateFlag(fromFlag, fromCurrency.value);
    updateFlag(toFlag, toCurrency.value);
});

// Convert currency
convertBtn.addEventListener("click", () => {
    const amount = document.getElementById("amount").value;
    if (amount === "" || amount <= 0) {
        result.innerText = "Please enter a valid amount.";
        return;
    }
    if (fromCurrency.value === toCurrency.value) {
        result.innerText = "Same currency selected!";
        return;
    }

    const apiUrl = `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency.value}&to=${toCurrency.value}`;
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            const rate = data.rates[toCurrency.value];
            result.innerText = `${amount} ${fromCurrency.value} = ${rate} ${toCurrency.value}`;
            lastUpdated.innerText = `Last updated: ${data.date}`;
        })
        .catch(() => {
            result.innerText = "Error fetching exchange rate.";
        });
});
