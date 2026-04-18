export function renderWeather(data) {
    const app = document.getElementById("app");
    app.innerHTML = "";

    if (data.error) {
        return app.innerHTML = `<p class="error">${data.error}</p>`;
    }

    app.innerHTML = `
        <div class="card">
            <h2>${data.name}</h2>
            <img src="https://openweathermap.org/img/wn/${data.icon}@2x.png"/>
            <h3>${data.temp}°C</h3>
            <p>${data.status}</p>
            <p>Feels like: ${data.feels}°C</p>
            <p>Humidity: ${data.humidity}%</p>
            <p>Wind: ${data.wind} m/s</p>
        </div>
    `;
}