import getWeather from "./api.js";
import { renderWeather } from "./ui.js";
import { setBackground } from "./bg.js";

const form = document.getElementById("search");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const city = document.getElementById("city").value.trim();

    const data = await getWeather(city);
    renderWeather(data);

    if (!data.error) setBackground(data.status);
});
