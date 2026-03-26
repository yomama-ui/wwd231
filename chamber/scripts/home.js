const menuButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
  menuButton.classList.toggle("open");
});

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = `Last Modified: ${document.lastModified}`;

const apiKey = "YOUR_API_KEY_HERE";
const lat = 33.7206;
const lon = -116.2156;

const currentTemp = document.querySelector("#current-temp");
const weatherDesc = document.querySelector("#weather-desc");
const forecast = document.querySelector("#forecast");

const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=imperial&appid=${apiKey}`;
const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=imperial&appid=${apiKey}`;

async function getCurrentWeather() {
  try {
    const response = await fetch(weatherURL);
    const data = await response.json();

    currentTemp.textContent = `${Math.round(data.main.temp)}°F`;
    weatherDesc.textContent = data.weather[0].description;
  } catch (error) {
    currentTemp.textContent = "Unavailable";
    weatherDesc.textContent = "Unavailable";
    console.error(error);
  }
}

async function getForecast() {
  try {
    const response = await fetch(forecastURL);
    const data = await response.json();

    const threeDays = data.list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 3);

    forecast.innerHTML = "";

    threeDays.forEach(day => {
      const li = document.createElement("li");
      const date = new Date(day.dt_txt);
      li.textContent = `${date.toLocaleDateString("en-US", { weekday: "long" })}: ${Math.round(day.main.temp)}°F`;
      forecast.appendChild(li);
    });
  } catch (error) {
    forecast.innerHTML = "<li>Forecast unavailable</li>";
    console.error(error);
  }
}

const spotlights = document.querySelector("#spotlights");

async function getSpotlights() {
  try {
    const response = await fetch("data/members.json");
    const data = await response.json();

    const qualified = data.members.filter(member =>
      member.membership === "Gold" || member.membership === "Silver"
    );

    const shuffled = qualified.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);

    displaySpotlights(selected);
  } catch (error) {
    spotlights.innerHTML = "<p>Spotlights unavailable.</p>";
    console.error(error);
  }
}

function displaySpotlights(members) {
  spotlights.innerHTML = "";

  members.forEach(member => {
    const card = document.createElement("section");
    card.classList.add("spotlight-card");

    card.innerHTML = `
      <img src="${member.image}" alt="${member.name} logo" width="100" height="100" loading="lazy">
      <h3>${member.name}</h3>
      <p>${member.phone}</p>
      <p>${member.address}</p>
      <p>${member.membership} Member</p>
      <p><a href="${member.website}" target="_blank" rel="noopener">${member.website}</a></p>
    `;

    spotlights.appendChild(card);
  });
}

getCurrentWeather();
getForecast();
getSpotlights();