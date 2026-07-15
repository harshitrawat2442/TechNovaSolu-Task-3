// ========================================
// TechNova Solution Weather Dashboard
// ========================================

const API_KEY = "0eddc7b79f2c46f359057b2bd99cb47b";

// =============================
// Elements
// =============================
const bgVideo = document.getElementById("bgVideo");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const country = document.getElementById("country");

const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const tempMin = document.getElementById("tempMin");
const tempMax = document.getElementById("tempMax");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const weatherIcon = document.getElementById("weatherIcon");
const loader = document.getElementById("loader");

const currentDate = document.getElementById("currentDate");
const currentTime = document.getElementById("currentTime");

const historyBox = document.getElementById("history");
const lastUpdated = document.getElementById("lastUpdated");

// =============================
// Date & Time
// =============================

function updateDateTime() {

    const now = new Date();

    currentDate.textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    currentTime.textContent =
        now.toLocaleTimeString("en-IN");

}

updateDateTime();

setInterval(updateDateTime, 1000);

// =============================
// Loader
// =============================

function showLoader() {

    loader.style.display = "flex";

}

function hideLoader() {

    loader.style.display = "none";

}

// =============================
// Convert Time
// =============================

function formatTime(unix) {

    return new Date(unix * 1000).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    });

}

// =============================
// Search History
// =============================

function saveHistory(city) {

    let history =
        JSON.parse(localStorage.getItem("weatherHistory")) || [];

    history = history.filter(item => item !== city);

    history.unshift(city);

    history = history.slice(0, 5);

    localStorage.setItem(
        "weatherHistory",
        JSON.stringify(history)
    );

    displayHistory();

}

function displayHistory() {

    const history =
        JSON.parse(localStorage.getItem("weatherHistory")) || [];

    historyBox.innerHTML = "";

    history.forEach(city => {

        const button =
            document.createElement("button");

        button.textContent = city;

        button.onclick = () => {

            cityInput.value = city;

            getWeather(city);

        };

        historyBox.appendChild(button);

    });

}

// =============================
// Weather API
// =============================

async function getWeather(city) {

    if (city.trim() === "") {

        alert("Please enter city name.");

        return;

    }

    showLoader();

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error();

        }

        const data = await response.json();
        const weather = data.weather[0].main;

switch(weather){

    case "Clear":
        bgVideo.src = "videos/clear.mp4";
        break;

    case "Clouds":
        bgVideo.src = "videos/clouds.mp4";
        break;

    case "Rain":
    case "Drizzle":
        bgVideo.src = "videos/rain.mp4";
        break;

    case "Snow":
        bgVideo.src = "videos/snow.mp4";
        break;

    case "Thunderstorm":
        bgVideo.src = "videos/thunder.mp4";
        break;

    case "Mist":
    case "Fog":
    case "Haze":
        bgVideo.src = "videos/fog.mp4";
        break;

    default:
        bgVideo.src = "videos/clear.mp4";

}

bgVideo.load();
bgVideo.play();
                cityName.textContent =
            `${data.name}, ${data.sys.country}`;

        temperature.textContent =
            `${Math.round(data.main.temp)}°C`;

        description.textContent =
            data.weather[0].description;

        feelsLike.textContent =
            `${Math.round(data.main.feels_like)}°C`;

        humidity.textContent =
            `${data.main.humidity}%`;

        wind.textContent =
            `${data.wind.speed} m/s`;

        country.textContent =
            data.sys.country;

        pressure.textContent =
            `${data.main.pressure} hPa`;

        visibility.textContent =
            `${(data.visibility / 1000).toFixed(1)} km`;

        tempMin.textContent =
            `${Math.round(data.main.temp_min)}°C`;

        tempMax.textContent =
            `${Math.round(data.main.temp_max)}°C`;

        sunrise.textContent =
            formatTime(data.sys.sunrise);

        sunset.textContent =
            formatTime(data.sys.sunset);

        weatherIcon.src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weatherIcon.alt =
            data.weather[0].description;

        lastUpdated.textContent =
            "Last Updated : " +
            new Date().toLocaleTimeString("en-IN");

        localStorage.setItem(
            "lastCity",
            data.name
        );

        saveHistory(data.name);

    }

    catch (error) {

        cityName.textContent = "City Not Found";

        temperature.textContent = "--";

        description.textContent =
            "Please search a valid city.";

        feelsLike.textContent = "--";

        humidity.textContent = "--";

        wind.textContent = "--";

        country.textContent = "--";

        pressure.textContent = "--";

        visibility.textContent = "--";

        tempMin.textContent = "--";

        tempMax.textContent = "--";

        sunrise.textContent = "--";

        sunset.textContent = "--";

        weatherIcon.src = "";

    }

    finally {

        hideLoader();

    }

}

// =============================
// Search Button
// =============================

searchBtn.addEventListener("click", () => {

    getWeather(cityInput.value);

});

// =============================
// Enter Key
// =============================

cityInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        getWeather(cityInput.value);

    }

});

// =============================
// My Location
// =============================

locationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {

        alert("Geolocation is not supported.");

        return;

    }

    showLoader();

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            const lat = position.coords.latitude;

            const lon = position.coords.longitude;

            try {

                const response = await fetch(

                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`

                );

                const data = await response.json();

                hideLoader();

                cityInput.value = data.name;

                getWeather(data.name);

            }

            catch {

                hideLoader();

                alert("Unable to fetch location weather.");

            }

        },

        () => {

            hideLoader();

            alert("Location permission denied.");

        }

    );

});

// =============================
// Initial Load
// =============================

window.addEventListener("load", () => {

    displayHistory();

    const lastCity =
        localStorage.getItem("lastCity");

    if (lastCity) {

        cityInput.value = lastCity;

        getWeather(lastCity);

    }

});
// =====================
// Dark Mode
// =====================

const themeToggle =
document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeToggle.innerHTML=
    '<i class="fa-solid fa-sun"></i>';

}

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML=
        '<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","light");

        themeToggle.innerHTML=
        '<i class="fa-solid fa-moon"></i>';

    }

});