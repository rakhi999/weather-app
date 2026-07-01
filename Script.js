     const API_KEY = "e770fedbdae849dd83172759261106";
const API_URL = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=`;

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
console.log("1. JS Loaded");

async function checkWeather(city){
    console.log("2. API call for:", city);
    try {
        const response = await fetch(apiUrl + city + '&aqi=no');
        const data = await response.json();
        console.log(data);
        document.querySelector(".city").innerHTML = data.location.name;
        document.querySelector(".temp").innerHTML = Math.round(data.current.temp_c) + "°c";
        document.querySelector(".humidity").innerHTML = data.current.humidity + "%";
        document.querySelector(".wind").innerHTML = data.current.wind_kph + " km/h";
          // Weather icon change karne ke liye
        if(data.current.condition.text.includes("Cloud")){
            weatherIcon.src = "images/clouds.png";
        } else if(data.current.condition.text.includes("Clear")){
            weatherIcon.src = "images/clear.png";
        } else if(data.current.condition.text.includes("Rain")){
            weatherIcon.src = "images/rain.png";
        } else if(data.current.condition.text.includes("Drizzle")){
            weatherIcon.src = "images/drizzle.png";
        } else if(data.current.condition.text.includes("Mist")){
            weatherIcon.src = "images/mist.png";
        }
          document.querySelector(".weather").style.display = "block";

    } catch (error) {
        console.log("Error:", error);
        alert("City nahi mila bhai");
    }
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
})

searchBox.addEventListener("keypress", (event)=>{
    if(event.key === "Enter"){
        checkWeather(searchBox.value);
    }
})
