const API_KEY = "e8e8c020b0974d8cb4d150818251711";

function chooseEmoji(text, isNight = false) {
    text = (text || '').toLowerCase();
    if (text.includes('rain') || text.includes('shower') || text.includes('drizzle')) return '🌧️';
    if (text.includes('cloud') && !text.includes('partly')) return '☁️';
    if (text.includes('partly cloudy')) return '⛅';
    if (text.includes('sun') || text.includes('clear')) return isNight ? '🌙' : '☀️';
    if (text.includes('snow')) return '❄️';
    if (text.includes('fog') || text.includes('mist')) return '🌫️';
    if (text.includes('thunder')) return '⚡';
    return isNight ? '🌙' : '🌤️';
}

async function fetchWeather() {
    const city = document.getElementById("cityInput").value.trim() || "Cairo";
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3`;

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        console.log(data);
        
        const days = data.forecast.forecastday;

        // Today
        const isNight = data.current.is_day === 0;
        document.getElementById("location").textContent = `${data.location.name}, ${data.location.country}`;
        document.getElementById("temp0").textContent = `${data.current.temp_c}°C`;
        document.getElementById("icon0").textContent = chooseEmoji(data.current.condition.text, isNight);
        document.getElementById("cond0").textContent = data.current.condition.text;
        document.getElementById("hum0").textContent = data.current.humidity + "%";
        document.getElementById("wind0").textContent = data.current.wind_kph + " km/h";
        document.getElementById("dir0").textContent = data.current.wind_dir;
        document.getElementById("date0").textContent = new Date(days[0].date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

        // Tomorrow
        const day1 = new Date(days[1].date);
        const day1Name = day1.toLocaleString('en-us', { weekday: 'long' });
        document.querySelectorAll('.weather-card')[1].querySelector('.card-location').textContent = day1Name;
        document.getElementById("temp1").textContent = `${days[1].day.avgtemp_c}°C`;
        document.getElementById("icon1").textContent = chooseEmoji(days[1].day.condition.text);
        document.getElementById("cond1").textContent = days[1].day.condition.text;
        document.getElementById("max1").textContent = days[1].day.maxtemp_c + "°";
        document.getElementById("min1").textContent = days[1].day.mintemp_c + "°";
        document.getElementById("date1").textContent = day1.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

        // Day After Tomorrow
        const d = new Date(days[2].date);
        const dayName = d.toLocaleString('en-us', { weekday: 'long' });
        document.getElementById("day2name").textContent = dayName;
        document.getElementById("temp2").textContent = `${days[2].day.avgtemp_c}°C`;
        document.getElementById("icon2").textContent = chooseEmoji(days[2].day.condition.text);
        document.getElementById("cond2").textContent = days[2].day.condition.text;
        document.getElementById("max2").textContent = days[2].day.maxtemp_c + "°";
        document.getElementById("min2").textContent = days[2].day.mintemp_c + "°";
        document.getElementById("date2").textContent = new Date(days[2].date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

    } 
    catch (err) {
        alert("Not found! try again");
    }
}

window.onload = fetchWeather;
document.querySelector(".search-box button").addEventListener("click", fetchWeather);
document.getElementById("cityInput").addEventListener("keyup", (e) => {
    if (e.key === "Enter") fetchWeather();
});
