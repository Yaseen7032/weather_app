function getWeather() {
    const city = document.getElementById("city").value.trim();
    if (!city) return;

    const API_KEY = "5aa5c139a820702b7e3fb39a2b11e942";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {

            if (data.cod !== 200) return;

            /* 🌡️ WEATHER DATA */
            document.getElementById("temp").innerText =
                Math.round(data.main.temp) + " °C";

            document.getElementById("feels").innerText =
                "Feels like " + Math.round(data.main.feels_like) + " °C";

            document.getElementById("condition").innerText =
                data.weather[0].description;

            document.getElementById("place").innerText =
                data.name;

            document.getElementById("humidity").innerText =
                data.main.humidity + "%";

            /* 🌬️ WIND (m/s → km/h) */
            const windKmH = (data.wind.speed * 3.6).toFixed(1);
            document.getElementById("wind").innerText =
                windKmH + " km/h";

            /* ⏰ CORRECT CITY DATE & TIME */
            const cityTime = new Date(
                (data.dt + data.timezone) * 1000
            );

            const hours = cityTime.getUTCHours();
            const minutes = cityTime.getUTCMinutes();
            const day = cityTime.getUTCDate();
            const month = cityTime.getUTCMonth() + 1;
            const year = cityTime.getUTCFullYear();

            const ampm = hours >= 12 ? "PM" : "AM";
            const displayHour = hours % 12 || 12;

            document.getElementById("datetime").innerText =
                `${day}/${month}/${year} | ${displayHour}:${minutes
                    .toString()
                    .padStart(2, "0")} ${ampm}`;

            /* 🌈 THEME */
            setTheme(
                data.weather[0].description,
                data.dt,
                data.sys.sunrise,
                data.sys.sunset,
                data.timezone
            );
        })
        .catch(() => console.log("Fetch error"));
}

/* 🎨 THEME LOGIC */
function setTheme(condition, updated, sunrise, sunset, timezone) {
    condition = condition.toLowerCase();

    const now = updated + timezone;
    const rise = sunrise + timezone;
    const set = sunset + timezone;

    const isNight = now < rise || now > set;

    let icon = "☀️";
    let theme = "sunny";

    if (condition.includes("rain")) {
        icon = "🌧️";
        theme = isNight ? "rainy-night" : "rainy";
    }
    else if (
        condition.includes("cloud") ||
        condition.includes("mist") ||
        condition.includes("fog")
    ) {
        icon = "☁️";
        theme = isNight ? "cloudy-night" : "cloudy";
    }
    else if (condition.includes("snow")) {
        icon = "❄️";
        theme = "snowy";
    }
    else if (isNight) {
        icon = "🌙";
        theme = "night";
    }

    document.getElementById("icon").innerText = icon;
    document.body.className = theme;
}
