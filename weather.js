const apikey = "4ba6f5c3ab68a18d9d88d4acfa8b0d22";

function getWeather() {

    const city = document.getElementById("cityinput").value;
    const loading = document.getElementById("loading");

    const url = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + apikey + "&units=metric";

    loading.innerText = "Loading...";

    fetch(url)
    .then(response => response.json())
    .then(data => {

        if (data.cod != 200) {
            loading.innerText = "";
            alert(data.message);
            return;
        }

        loading.innerText = "";

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = data.main.temp + "°C";
        document.getElementById("weather").innerText = data.weather[0].main;
        document.getElementById("humidity").innerText = "💧 Humidity: " + data.main.humidity + "%";
        document.getElementById("wind").innerText = "🌬️ Wind: " + data.wind.speed + " m/s";

    
        const condition = data.weather[0].main;
        const img = document.getElementById("weatherImg");

        if (condition === "Clear") {
            img.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
            document.body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
        }
        else if (condition === "Clouds") {
            img.src = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png";
            document.body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
        }
        else if (condition === "Rain") {
            img.src = "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
            document.body.style.background = "linear-gradient(to right, #4b79a1, #283e51)";
        }
        else {
            img.src = "https://cdn-icons-png.flaticon.com/512/1163/1163661.png";
        }

    })
    .catch(error => {
        loading.innerText = "";
        alert("Error fetching data");
    });
}