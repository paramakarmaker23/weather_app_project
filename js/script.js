async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const apiKey = "92e49407804b528316ca9041291e9c60";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try{
        const response = await fetch(url)  ;
        if(!response.ok){
            throw  new Error("City not found");
        }

    const data = await response.json();
    document.getElementById("result").hidden = false

    document.getElementById("error").innerText=""

    const cityName = data.name;
    const temperature = data.main.temp;
    const tempMin = data.main.temp_min;
    const tempMax= data.main.temp_max;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const weatherDescription = data.weather[0].description;
    const weatherIcon = data.weather[0].icon;

    document.getElementById("cityName").innerHTML=cityName
    document.getElementById("temp").innerHTML=`Temperature: ${temperature}°C`;
    document.getElementById("minmax").innerHTML=`Min: ${tempMin}°C | Max: ${tempMax}°C `;
    document.getElementById("desc").innerHTML=`Condition: ${weatherDescription} `;
    document.getElementById("humidity").innerHTML=`Humidity: ${humidity} %`;
    document.getElementById("wind").innerHTML=`Wind Speed: ${windSpeed} m/s`

    if(data.rain && data.rain["1h"]){
        document.getElementById("rain").innerText = `Rain(1h): ${data.rain["1h"]} mm`;
    } else{
        document.getElementById("rain").innerText= ""
    }
    document.getElementById("icon").src = `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`

    const lat= data.coord.lat
    const lon= data.coord.lon

    const hourlyUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const hourlyResponse = await fetch(hourlyUrl);
    const hourlyData = await hourlyResponse.json();

    const hourleyDiv = document.getElementById("hourly")
    hourleyDiv.innerHTML = "<h2>Next Hours</h2>";

    const list = hourlyData.list.slice(0, 8);

    list.forEach(item => {
        const date= new Date(item.dt * 1000);
        const time = date.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})

        const temp = item.main.temp;
        const desc = item.weather[0].description
        const icon = item.weather[0].icon;

        hourleyDiv.innerHTML += `
        <div class ="hour-row">
            <span>${time}</span>
            <img src= "https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}">
            <span>${desc}</span>
            <span>${temp.toFixed(1)}°C</span>
        </div>
        `;
    });

    } catch(error){
        document.getElementById("error").innerText=error.message;
        document.getElementById("result").hidden = true
        document.getElementById("cityName").innerText= ""
        document.getElementById("temp").innerText= ""
        document.getElementById("minmax").innerText= ""
        document.getElementById("desc").innerText= ""
        document.getElementById("humidity").innerText= ""
        document.getElementById("wind").innerText= ""
        document.getElementById("rain").innerText= ""
        document.getElementById("icon").src= ""
        document.getElementById("hourly").innerHTML = ""
    }
}
document.getElementById("cityInput").addEventListener("keydown", function(event){
    if(event.key== "Enter"){
        getWeather();
    }
})
