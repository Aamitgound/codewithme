const countryList = {
  "USD": "US", "EUR": "EU", "GBP": "GB", "JPY": "JP", "AUD": "AU", "CAD": "CA", "CHF": "CH",
  "CNY": "CN", "SEK": "SE", "NZD": "NZ", "INR": "IN", "RUB": "RU", "KRW": "KR", "MXN": "MX",
  "BRL": "BR", "ZAR": "ZA", "TRY": "TR", "SGD": "SG", "HKD": "HK", "NOK": "NO", "DKK": "DK",
  "PLN": "PL", "THB": "TH", "IDR": "ID", "CZK": "CZ", "ILS": "IL", "CLP": "CL", "PHP": "PH",
  "AED": "AE", "COP": "CO", "SAR": "SA", "MYR": "MY", "RON": "RO", "BDT": "BD", "PKR": "PK",
  "EGP": "EG", "DZD": "DZ", "MAD": "MA", "VND": "VN", "ARS": "AR", "UAH": "UA", "VEF": "VE",
  "HUF": "HU", "KWD": "KW", "QAR": "QA", "PEN": "PE", "KES": "KE", "GHS": "GH", "NGN": "NG",
  "CRC": "CR", "UYU": "UY", "BOB": "BO", "PYG": "PY", "GTQ": "GT", "HNL": "HN",
  "DOP": "DO", "BBD": "BB", "JMD": "JM", "TTD": "TT", "BSD": "BS", "HTG": "HT", "XCD": "VC",
  "GYD": "GY", "SRD": "SR", "FJD": "FJ", "PGK": "PG", "VUV": "VU", "SBD": "SB",
  "WST": "WS", "TOP": "TO", "MOP": "MO", "KHR": "KH", "LAK": "LA", "MMK": "MM", "MNT": "MN",
  "NPR": "NP", "SCR": "SC", "SYP": "SY", "LKR": "LK", "MUR": "MU", "MZN": "MZ",
  "MWK": "MW"
};

const API_KEY = "097f44eb8c7e7b9b72519907";
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}`;

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}


const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};


btn.addEventListener("click", async (evt) => {
  evt.preventDefault();

  let amount = document.querySelector(".amount input");
  let amtValue = amount.value;
  if (amtValue === "" || amtValue < 1) {
    amtValue = 1;
    amount.value = "1";
  }

  const URL = `${BASE_URL}/latest/${fromCurr.value}`;
  let response = await fetch(URL);
  let data = await response.json();

  if (!data.conversion_rates) {
    msg.innerText = "Error fetching exchange rate!";
    return;
  }

  let rate = data.conversion_rates[toCurr.value];
  let finalAmount = (amtValue * rate).toFixed(2);

  msg.innerText = `${amtValue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
});
