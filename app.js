const flights = [
  { airline: "Skyline", code: "SL", departure: "08:20", arrival: "20:15", duration: 7.55, stops: 0, price: 482, airportIn: "JFK", airportOut: "LHR", color: "#2366d1" },
  { airline: "Atlantic", code: "AT", departure: "11:45", arrival: "23:55", duration: 8.10, stops: 0, price: 518, airportIn: "JFK", airportOut: "LHR", color: "#df6d55" },
  { airline: "CloudJet", code: "CJ", departure: "14:10", arrival: "04:05", duration: 9.55, stops: 1, price: 395, airportIn: "JFK", airportOut: "LHR", color: "#7b61c9" },
  { airline: "Pacific", code: "PC", departure: "19:30", arrival: "11:50", duration: 11.20, stops: 1, price: 428, airportIn: "EWR", airportOut: "LHR", color: "#16866f" },
  { airline: "Atlantic", code: "AT", departure: "21:15", arrival: "14:40", duration: 12.25, stops: 1, price: 549, airportIn: "JFK", airportOut: "LGW", color: "#df6d55" },
  { airline: "Skyline", code: "SL", departure: "06:50", arrival: "22:35", duration: 10.45, stops: 2, price: 365, airportIn: "EWR", airportOut: "LHR", color: "#2366d1" }
];

const state = { trip: "round", origin: "New York", destination: "London" };

function toDateInputValue(date) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(dateString + "T12:00:00"));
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
      <span>${label}</span><strong>$${prices[index]}</strong><small>${index === 3 ? "Lowest" : "Available"}</small>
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
  document.querySelector("#targetPrice").value = result.length ? Math.round(result[0].price * 0.95) : 500;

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
      <div class="price-block"><strong>$${flight.price}</strong><span>per trip</span></div>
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

setInitialDates();
renderFlexibleDates();
renderFlights();
requestAnimationFrame(drawChart);

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  state.origin = document.querySelector("#origin").value.trim() || "New York";
  state.destination = document.querySelector("#destination").value.trim() || "London";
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
  if (!target || target < 100) {
    showToast("Enter a target price of at least $100");
    return;
  }
  const alerts = JSON.parse(localStorage.getItem("skyfareAlerts") || "[]");
  alerts.push({ origin: state.origin, destination: state.destination, target, createdAt: new Date().toISOString() });
  localStorage.setItem("skyfareAlerts", JSON.stringify(alerts));
  showToast(`Alert created for ${state.origin} to ${state.destination} under $${target}`);
});

window.addEventListener("resize", drawChart);
