export function setBackground(status) {
    const body = document.body;

    const bg = {
        Clear: "linear-gradient(to bottom, #ffe259, #ffa751)",  
        Clouds: "linear-gradient(to bottom, #bdc3c7, #2c3e50)",
        Rain: "linear-gradient(to bottom, #4b79a1, #283e51)",
        Snow: "linear-gradient(to bottom, #e0eafc, #cfdef3)",
        Thunderstorm: "linear-gradient(to bottom, #232526, #414345)",
        Mist: "linear-gradient(to bottom, #606c88, #3f4c6b)"
    };

    body.style.background = bg[status] || "#222";
    body.style.transition = ".5s ease";
}
