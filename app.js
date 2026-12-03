const airlineDirectory = [
  ["Air Canada", "AC", "#ef5b5b"], ["Air France", "AF", "#1f73d2"], ["American Airlines", "AA", "#3b78c4"],
  ["British Airways", "BA", "#274f91"], ["Delta Air Lines", "DL", "#9a2735"], ["United Airlines", "UA", "#3057a8"],
  ["Emirates", "EK", "#b83a2e"], ["Qatar Airways", "QR", "#722a50"], ["Etihad Airways", "EY", "#b8922d"],
  ["Lufthansa", "LH", "#edb313"], ["KLM", "KL", "#38a6c8"], ["Turkish Airlines", "TK", "#c74343"],
  ["Swiss", "LX", "#cf3030"], ["Austrian Airlines", "OS", "#b93235"], ["Iberia", "IB", "#d52e36"],
  ["Singapore Airlines", "SQ", "#79633f"], ["Cathay Pacific", "CX", "#6b8795"], ["Japan Airlines", "JL", "#d64a49"],
  ["ANA", "NH", "#315ca8"], ["Korean Air", "KE", "#4a74a8"], ["China Southern", "CZ", "#cf5a67"],
  ["China Eastern", "MU", "#7467ad"], ["Air China", "CA", "#db5d52"], ["Hainan Airlines", "HU", "#ab2f36"],
  ["Thai Airways", "TG", "#7767a8"], ["Malaysia Airlines", "MH", "#bc414d"], ["Vietnam Airlines", "VN", "#5c78ad"],
  ["Gulf Air", "GF", "#bb8a55"], ["Saudia", "SV", "#4a9b72"], ["Oman Air", "WY", "#a38a58"],
  ["Qantas", "QF", "#df3d42"], ["Air New Zealand", "NZ", "#191919"], ["LATAM", "LA", "#3c4d91"],
  ["Avianca", "AV", "#b82e32"], ["Aeromexico", "AM", "#284d78"], ["Copa Airlines", "CM", "#244e83"],
  ["Alaska Airlines", "AS", "#4c6694"], ["JetBlue", "B6", "#315aab"], ["Southwest", "WN", "#b83e56"],
  ["Ryanair", "FR", "#3959a3"], ["easyJet", "U2", "#de7435"], ["Vueling", "VY", "#d9ac20"],
  ["Norwegian", "DY", "#cf3f4d"], ["Finnair", "AY", "#2e78b3"], ["SAS", "SK", "#3d66a8"],
  ["TAP Air Portugal", "TP", "#88a849"], ["ITA Airways", "AZ", "#16764c"], ["LOT Polish", "LO", "#5a75a3"],
  ["Air India", "AI", "#ba4851"], ["IndiGo", "6E", "#415f9b"], ["Vistara", "UK", "#8b6a8d"],
  ["Ethiopian Airlines", "ET", "#9c7650"], ["EgyptAir", "MS", "#8e6d38"], ["Royal Air Maroc", "AT", "#b73c43"],
  ["Kenya Airways", "KQ", "#c13a3c"], ["South African Airways", "SA", "#45668a"],
  ["EVA Air", "BR", "#5f9a51"], ["Philippine Airlines", "PR", "#2f66a3"], ["Garuda Indonesia", "GA", "#55a3a5"]
];

const flights = [
  { airline: "Air Canada", code: "AC", departure: "07:10", arrival: "19:20", duration: 7.16, stops: 0, price: 468, airportIn: "JFK", airportOut: "LHR", color: "#ef5b5b" },
  { airline: "Air France", code: "AF", departure: "17:35", arrival: "06:05", duration: 7.50, stops: 0, price: 521, airportIn: "JFK", airportOut: "CDG", color: "#1f73d2" },
  { airline: "American Airlines", code: "AA", departure: "18:50", arrival: "07:20", duration: 7.50, stops: 0, price: 498, airportIn: "JFK", airportOut: "LHR", color: "#3b78c4" },
  { airline: "British Airways", code: "BA", departure: "20:15", arrival: "08:45", duration: 7.50, stops: 0, price: 536, airportIn: "JFK", airportOut: "LHR", color: "#274f91" },
  { airline: "Delta Air Lines", code: "DL", departure: "21:05", arrival: "09:35", duration: 7.50, stops: 0, price: 512, airportIn: "JFK", airportOut: "LHR", color: "#9a2735" },
  { airline: "United Airlines", code: "UA", departure: "22:10", arrival: "10:40", duration: 7.50, stops: 0, price: 529, airportIn: "EWR", airportOut: "LHR", color: "#3057a8" },
  { airline: "Emirates", code: "EK", departure: "23:30", arrival: "19:55", duration: 13.25, stops: 1, price: 615, airportIn: "JFK", airportOut: "DXB", color: "#b83a2e" },
  { airline: "Qatar Airways", code: "QR", departure: "16:20", arrival: "13:30", duration: 13.10, stops: 1, price: 598, airportIn: "JFK", airportOut: "DOH", color: "#722a50" },
  { airline: "Etihad Airways", code: "EY", departure: "14:15", arrival: "11:25", duration: 13.10, stops: 1, price: 625, airportIn: "JFK", airportOut: "AUH", color: "#b8922d" },
  { airline: "Lufthansa", code: "LH", departure: "15:55", arrival: "05:45", duration: 8.50, stops: 0, price: 544, airportIn: "JFK", airportOut: "FRA", color: "#edb313" },
  { airline: "KLM", code: "KL", departure: "18:20", arrival: "07:50", duration: 7.30, stops: 0, price: 487, airportIn: "JFK", airportOut: "AMS", color: "#38a6c8" },
  { airline: "Turkish Airlines", code: "TK", departure: "19:10", arrival: "12:50", duration: 10.40, stops: 1, price: 472, airportIn: "JFK", airportOut: "IST", color: "#c74343" },
  { airline: "Swiss", code: "LX", departure: "18:05", arrival: "08:25", duration: 8.20, stops: 0, price: 573, airportIn: "JFK", airportOut: "ZRH", color: "#cf3030" },
  { airline: "Iberia", code: "IB", departure: "17:25", arrival: "06:20", duration: 7.55, stops: 0, price: 452, airportIn: "JFK", airportOut: "MAD", color: "#d52e36" },
  { airline: "Singapore Airlines", code: "SQ", departure: "23:50", arrival: "06:10", duration: 18.20, stops: 1, price: 842, airportIn: "JFK", airportOut: "SIN", color: "#79633f" },
  { airline: "Cathay Pacific", code: "CX", departure: "01:35", arrival: "06:50", duration: 16.15, stops: 1, price: 775, airportIn: "JFK", airportOut: "HKG", color: "#6b8795" },
  { airline: "Japan Airlines", code: "JL", departure: "12:25", arrival: "15:55", duration: 14.30, stops: 1, price: 815, airportIn: "JFK", airportOut: "HND", color: "#d64a49" },
  { airline: "ANA", code: "NH", departure: "13:10", arrival: "16:35", duration: 14.25, stops: 1, price: 829, airportIn: "JFK", airportOut: "HND", color: "#315ca8" },
  { airline: "Korean Air", code: "KE", departure: "12:40", arrival: "16:20", duration: 14.40, stops: 1, price: 798, airportIn: "JFK", airportOut: "ICN", color: "#4a74a8" },
  { airline: "Qantas", code: "QF", departure: "21:30", arrival: "06:50", duration: 20.20, stops: 1, price: 1048, airportIn: "LAX", airportOut: "SYD", color: "#df3d42" },
  { airline: "Air New Zealand", code: "NZ", departure: "20:40", arrival: "06:15", duration: 13.35, stops: 0, price: 969, airportIn: "LAX", airportOut: "AKL", color: "#191919" },
  { airline: "LATAM", code: "LA", departure: "22:15", arrival: "11:25", duration: 10.10, stops: 0, price: 635, airportIn: "MIA", airportOut: "GRU", color: "#3c4d91" },
  { airline: "Avianca", code: "AV", departure: "07:35", arrival: "13:50", duration: 5.15, stops: 0, price: 389, airportIn: "MIA", airportOut: "BOG", color: "#b82e32" },
  { airline: "Aeromexico", code: "AM", departure: "08:25", arrival: "11:40", duration: 4.15, stops: 0, price: 342, airportIn: "MIA", airportOut: "MEX", color: "#284d78" },
  { airline: "Copa Airlines", code: "CM", departure: "09:15", arrival: "14:05", duration: 4.50, stops: 0, price: 418, airportIn: "MIA", airportOut: "PTY", color: "#244e83" },
  { airline: "Alaska Airlines", code: "AS", departure: "08:05", arrival: "11:35", duration: 5.30, stops: 0, price: 286, airportIn: "SEA", airportOut: "ANC", color: "#4c6694" },
  { airline: "JetBlue", code: "B6", departure: "10:20", arrival: "12:50", duration: 3.30, stops: 0, price: 224, airportIn: "BOS", airportOut: "SJU", color: "#315aab" },
  { airline: "Ryanair", code: "FR", departure: "06:30", arrival: "09:20", duration: 2.50, stops: 0, price: 89, airportIn: "DUB", airportOut: "LGW", color: "#3959a3" },
  { airline: "easyJet", code: "U2", departure: "08:45", arrival: "11:15", duration: 2.30, stops: 0, price: 96, airportIn: "LGW", airportOut: "CDG", color: "#de7435" },
  { airline: "Air India", code: "AI", departure: "13:45", arrival: "02:10", duration: 14.25, stops: 1, price: 738, airportIn: "JFK", airportOut: "DEL", color: "#ba4851" },
  { airline: "IndiGo", code: "6E", departure: "05:20", arrival: "09:15", duration: 3.55, stops: 0, price: 164, airportIn: "DEL", airportOut: "BOM", color: "#415f9b" },
  { airline: "Ethiopian Airlines", code: "ET", departure: "22:40", arrival: "14:10", duration: 13.30, stops: 1, price: 681, airportIn: "IAD", airportOut: "ADD", color: "#9c7650" },
  { airline: "EgyptAir", code: "MS", departure: "23:10", arrival: "15:40", duration: 10.30, stops: 1, price: 578, airportIn: "JFK", airportOut: "CAI", color: "#8e6d38" },
  { airline: "EVA Air", code: "BR", departure: "11:20", arrival: "16:15", duration: 14.55, stops: 1, price: 772, airportIn: "LAX", airportOut: "TPE", color: "#5f9a51" }
];

const currencyRates = {
  USD: { rate: 1, locale: "en-US" },
  EUR: { rate: 0.92, locale: "de-DE" },
  GBP: { rate: 0.79, locale: "en-GB" },
  INR: { rate: 83.10, locale: "en-IN" },
  AED: { rate: 3.67, locale: "en-AE" },
  JPY: { rate: 150.20, locale: "ja-JP" },
  CNY: { rate: 7.18, locale: "zh-CN" },
  SGD: { rate: 1.34, locale: "en-SG" },
  AUD: { rate: 1.52, locale: "en-AU" },
  CAD: { rate: 1.36, locale: "en-CA" },
  NZD: { rate: 1.64, locale: "en-NZ" },
  BRL: { rate: 4.98, locale: "pt-BR" },
  MXN: { rate: 17.12, locale: "es-MX" },
  ZAR: { rate: 18.62, locale: "en-ZA" },
  SAR: { rate: 3.75, locale: "ar-SA" },
  TRY: { rate: 32.40, locale: "tr-TR" },
  QAR: { rate: 3.64, locale: "ar-QA" },
  KRW: { rate: 1320, locale: "ko-KR" },
  THB: { rate: 35.80, locale: "th-TH" },
  MYR: { rate: 4.70, locale: "ms-MY" },
  IDR: { rate: 15950, locale: "id-ID" }
};

const state = { trip: "round", origin: "New York", destination: "London", currency: "USD" };

function currencyForLocation(location) {
  const value = location.toLowerCase();
  if (/(london|paris|frankfurt|amsterdam|madrid|rome|dublin|lisbon|vienna|zurich|brussels|stockholm|oslo|copenhagen|helsinki|warsaw|istanbul)/.test(value)) {
    return value.includes("london") ? "GBP" : (value.includes("istanbul") ? "TRY" : "EUR");
  }
  if (/(mumbai|new delhi|delhi|india)/.test(value)) return "INR";
  if (/(dubai|abu dhabi|doha|riyadh|oman|qatar|kuwait|bahrain)/.test(value)) return value.includes("doha") ? "QAR" : "AED";
  if (/(tokyo|osaka|japan)/.test(value)) return "JPY";
  if (/(singapore)/.test(value)) return "SGD";
  if (/(sydney|melbourne|brisbane|perth|australia)/.test(value)) return "AUD";
  if (/(auckland|new zealand)/.test(value)) return "NZD";
  if (/(toronto|vancouver|montreal|canada)/.test(value)) return "CAD";
  if (/(sao paulo|rio de janeiro|brazil)/.test(value)) return "BRL";
  if (/(mexico city|cancun|mexico)/.test(value)) return "MXN";
  if (/(cape town|johannesburg|south africa)/.test(value)) return "ZAR";
  if (/(china|beijing|shanghai|guangzhou|hong kong)/.test(value)) return "CNY";
  if (/(korea|seoul)/.test(value)) return "KRW";
  if (/(thailand|bangkok)/.test(value)) return "THB";
  if (/(malaysia|kuala lumpur)/.test(value)) return "MYR";
  if (/(indonesia|jakarta)/.test(value)) return "IDR";
  return "USD";
}

function detectLocationCurrency() {
  const locale = navigator.language || "en-US";
  const localeMap = {
    "en-IN": "INR", "en-GB": "GBP", "de-DE": "EUR", "fr-FR": "EUR",
    "en-AE": "AED", "en-SG": "SGD", "en-AU": "AUD", "en-CA": "CAD",
    "en-NZ": "NZD", "pt-BR": "BRL", "es-MX": "MXN", "en-ZA": "ZAR",
    "ja-JP": "JPY", "zh-CN": "CNY", "ar-SA": "SAR"
  };
  return localeMap[locale] || localeMap[locale.slice(0, 2)] || "USD";
}

function convertUsdToCurrency(amountUsd) {
  const config = currencyRates[state.currency] || currencyRates.USD;
  return amountUsd * config.rate;
}

function formatCurrency(amountUsd) {
  const config = currencyRates[state.currency] || currencyRates.USD;
  const amount = convertUsdToCurrency(amountUsd);
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: state.currency,
    maximumFractionDigits: state.currency === "JPY" || state.currency === "KRW" || state.currency === "IDR" ? 0 : 0
  }).format(amount);
}

function toDateInputValue(date) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(dateString + "T12:00:00"));
}

function renderAirlineFilters() {
  document.querySelector("#airlineFilters").innerHTML = airlineDirectory.map(([name, code, color]) =>
    `<label title="${name}">
      <input type="checkbox" name="airlines" value="${name}" checked>
      <span class="filter-airline-dot" style="background:${color}"></span>
      ${name}
    </label>`
  ).join("");

  document.querySelectorAll('input[name="airlines"]').forEach(input =>
    input.addEventListener("change", renderFlights)
  );
}

function setInitialDates() {
  const depart = new Date();
  depart.setDate(depart.getDate() + 14);
  const ret = new Date(depart);
  ret.setDate(ret.getDate() + 7);
  document.querySelector("#departDate").value = toDateInputValue(depart);
  document.querySelector("#returnDate").value = toDateInputValue(ret);
  document.querySelector("#departDate").min = toDateInputValue(new Date());
  document.querySelector("#returnDate").min = toDateInputValue(depart);
}

function renderFlexibleDates() {
  const selected = document.querySelector("#departDate").value;
  const base = selected ? new Date(selected + "T12:00:00") : new Date();
  const offsets = [-2, -1, 0, 1, 2];
  const prices = [505, 472, 482, 461, 493];
  document.querySelector("#dateCards").innerHTML = offsets.map((offset, index) => {
    const date = new Date(base);
    date.setDate(date.getDate() + offset);
    const active = offset === 0 ? " active" : "";
    const label = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" }).format(date);
    return `<button type="button" class="date-card${active}" data-date="${toDateInputValue(date)}">
      <span>${label}</span><strong>${formatCurrency(prices[index])}</strong><small>${index === 3 ? "Lowest" : "Available"}</small>
    </button>`;
  }).join("");
}

function getFilteredFlights() {
  const stopValues = [...document.querySelectorAll('input[name="stops"]:checked')].map(input => Number(input.value));
  const airlineValues = [...document.querySelectorAll('input[name="airlines"]:checked')].map(input => input.value);
  const maxDuration = Number(document.querySelector("#durationFilter").value);
  const passengers = Number(document.querySelector("#passengers").value);

  let result = flights.filter(flight =>
    airlineValues.includes(flight.airline) &&
    stopValues.includes(flight.stops > 1 ? 2 : flight.stops) &&
    flight.duration <= maxDuration
  ).map(flight => ({ ...flight, price: flight.price * passengers }));

  const sort = document.querySelector("#sortSelect").value;
  if (sort === "price") result.sort((a, b) => a.price - b.price);
  if (sort === "duration") result.sort((a, b) => a.duration - b.duration);
  if (sort === "departure") result.sort((a, b) => a.departure.localeCompare(b.departure));
  return result;
}

function formatDuration(hours) {
  const whole = Math.floor(hours);
  const minutes = Math.round((hours - whole) * 100);
  return `${whole}h ${minutes}m`;
}

function renderFlights() {
  const result = getFilteredFlights();
  document.querySelector("#resultsTitle").textContent = `${state.origin} to ${state.destination}`;
  document.querySelector("#targetPrice").value = result.length ? Math.round(convertUsdToCurrency(result[0].price * 0.95)) : Math.round(convertUsdToCurrency(500));
  document.querySelector("#targetCurrencySymbol").textContent = state.currency;

  const list = document.querySelector("#flightList");
  if (!result.length) {
    list.innerHTML = `<div class="flight-card"><div></div><strong>No flights match these filters.</strong></div>`;
    return;
  }

  list.innerHTML = result.map(flight => {
    const stops = flight.stops === 0 ? "Nonstop" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`;
    return `<article class="flight-card">
      <div class="airline-logo" style="--logo:${flight.color}" title="${flight.airline}">${flight.code}</div>
      <div class="time-block"><strong>${flight.departure}</strong><span>${flight.airportIn}</span></div>
      <div class="route-block">
        <div class="route-line"><span>${formatDuration(flight.duration)}</span></div>
        <span>${stops}</span>
      </div>
      <div class="time-block"><strong>${flight.arrival}</strong><span>${flight.airportOut}</span></div>
      <div class="price-block"><strong>${formatCurrency(flight.price)}</strong><span>per trip</span></div>
      <button type="button" class="select-flight" data-airline="${flight.airline}">Select</button>
    </article>`;
  }).join("");
}

function drawChart() {
  const canvas = document.querySelector("#priceChart");
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  ctx.scale(ratio, ratio);
  const w = rect.width;
  const h = rect.height;
  const values = [612, 588, 575, 610, 555, 530, 548, 505, 518, 482];
  const min = Math.min(...values) - 20;
  const max = Math.max(...values) + 20;
  const points = values.map((value, index) => ({
    x: 8 + index * ((w - 16) / (values.length - 1)),
    y: h - 18 - ((value - min) / (max - min)) * (h - 36)
  }));

  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "#e7edf5";
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const y = 16 + i * ((h - 32) / 3);
    ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(w - 8, y); ctx.stroke();
  }
  ctx.beginPath();
  points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
  ctx.strokeStyle = "#2463eb";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.lineTo(points.at(-1).x, h - 14);
  ctx.lineTo(points[0].x, h - 14);
  ctx.closePath();
  const gradient = ctx.createLinearGradient(0, 20, 0, h);
  gradient.addColorStop(0, "rgba(36,99,235,.18)");
  gradient.addColorStop(1, "rgba(36,99,235,0)");
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.fillStyle = "#2463eb";
  points.forEach(point => { ctx.beginPath(); ctx.arc(point.x, point.y, 2.5, 0, Math.PI * 2); ctx.fill(); });
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

state.currency = detectLocationCurrency();
if ([...document.querySelector("#currencySelect").options].some(option => option.value === state.currency)) {
  document.querySelector("#currencySelect").value = state.currency;
} else {
  state.currency = "USD";
  document.querySelector("#currencySelect").value = "USD";
}
renderAirlineFilters();
setInitialDates();
renderFlexibleDates();
renderFlights();
requestAnimationFrame(drawChart);

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  state.origin = document.querySelector("#origin").value.trim() || "New York";
  state.destination = document.querySelector("#destination").value.trim() || "London";
  const locationCurrency = currencyForLocation(state.destination);
  if ([...document.querySelector("#currencySelect").options].some(option => option.value === locationCurrency)) {
    state.currency = locationCurrency;
    document.querySelector("#currencySelect").value = locationCurrency;
  }
  renderFlexibleDates();
  renderFlights();
  showToast(`Searching ${state.origin} to ${state.destination}`);
});

document.querySelectorAll(".trip-button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".trip-button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  state.trip = button.dataset.trip;
  document.querySelector("#returnField").style.display = state.trip === "round" ? "flex" : "none";
}));

document.querySelector("#swapButton").addEventListener("click", () => {
  const origin = document.querySelector("#origin");
  const destination = document.querySelector("#destination");
  [origin.value, destination.value] = [destination.value, origin.value];
});

document.querySelector("#departDate").addEventListener("change", () => {
  const depart = document.querySelector("#departDate").value;
  document.querySelector("#returnDate").min = depart;
  renderFlexibleDates();
});

document.querySelector("#dateCards").addEventListener("click", event => {
  const card = event.target.closest(".date-card");
  if (!card) return;
  document.querySelectorAll(".date-card").forEach(item => item.classList.remove("active"));
  card.classList.add("active");
  document.querySelector("#departDate").value = card.dataset.date;
});

document.querySelector("#toggleFlexible").addEventListener("click", event => {
  const cards = document.querySelector("#dateCards");
  const hidden = cards.style.display === "none";
  cards.style.display = hidden ? "grid" : "none";
  event.target.textContent = hidden ? "Hide" : "Show";
});

document.querySelectorAll('input[name="stops"], input[name="airlines"]').forEach(input => input.addEventListener("change", renderFlights));
document.querySelector("#durationFilter").addEventListener("input", event => {
  document.querySelector("#durationValue").textContent = `${event.target.value}h`;
  renderFlights();
});
document.querySelector("#passengers").addEventListener("change", renderFlights);
document.querySelector("#sortSelect").addEventListener("change", renderFlights);
document.querySelector("#currencySelect").addEventListener("change", event => {
  state.currency = event.target.value;
  renderFlexibleDates();
  renderFlights();
  showToast(`Prices now displayed in ${state.currency}`);
});

document.querySelector("#resetFilters").addEventListener("click", () => {
  document.querySelectorAll('.filters input[type="checkbox"]').forEach(input => input.checked = true);
  document.querySelector("#durationFilter").value = 18;
  document.querySelector("#durationValue").textContent = "18h";
  renderFlights();
});

document.querySelector("#flightList").addEventListener("click", event => {
  const button = event.target.closest(".select-flight");
  if (button) showToast(`${button.dataset.airline} flight selected`);
});

document.querySelector("#createAlert").addEventListener("click", () => {
  const target = Number(document.querySelector("#targetPrice").value);
  if (!target || target < 1) {
    showToast(`Enter a valid target price in ${state.currency}`);
    return;
  }
  const alerts = JSON.parse(localStorage.getItem("skyfareAlerts") || "[]");
  alerts.push({
    origin: state.origin,
    destination: state.destination,
    target,
    currency: state.currency,
    targetUsd: target / (currencyRates[state.currency]?.rate || 1),
    createdAt: new Date().toISOString()
  });
  localStorage.setItem("skyfareAlerts", JSON.stringify(alerts));
  showToast(`Alert created for ${state.origin} to ${state.destination} under ${target.toLocaleString()} ${state.currency}`);
});

window.addEventListener("resize", drawChart);
