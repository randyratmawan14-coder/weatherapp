const API_KEY = "fa7769bcc56fd5de59b4b478f27d0dfe";

export default async function getWeather(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        const res = await fetch(url);

        // membuat pesan yang akan di tangkap oleh catch
        if (!res.ok) throw new Error("City not found."); 

        const data = await res.json();

        return {
            name: data.name,
            temp: data.main.temp,
            feels: data.main.feels_like,
            humidity: data.main.humidity,
            wind: data.wind.speed,
            status: data.weather[0].main,
            icon: data.weather[0].icon
        };

        // menangkap pesan yang di buat oleh throw 
    } catch (err) {
        return { error: err.message };
    }
}
