let dailyChart = null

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

    document.getElementById("error").innerText=""

    const lat= data.coord.lat
    const lon= data.coord.lon

    const dailyUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
    const dailyRes = await fetch(dailyUrl);
    if(!dailyRes.ok){
            throw  new Error("7-Day forecast not found");
        }
    const dailyData = await dailyRes.json();

    const dailyDiv = document.getElementById("daily");
    dailyDiv.innerHTML= `<h2>7-Day Forecast for ${data.name}</h2>`;

    const labels= [];
    const minTemps= [];
    const maxTemps=[];

    const dates = dailyData.daily.time

    for(let i=0; i<dates.length; i++){
        const datastr= dates[i];
        const newDate = new Date(datastr)
        const weekday = newDate.toLocaleDateString([],{weekday:"short" });
        labels.push(weekday);
        maxTemps.push(dailyData.daily.temperature_2m_max[i]);
        minTemps.push(dailyData.daily.temperature_2m_min[i]);

        dailyDiv.innerHTML += `<p>${weekday}:Min ${minTemps[i].toFixed(1)}°C, Max ${maxTemps[i].toFixed(1)}°C</p>`
    }
    const chartCanvas = document.getElementById("dailyChart")
    if(dailyChart){
        dailyChart.data.labels=labels;

        dailyChart.data.datasets[0].data = maxTemps
        dailyChart.data.datasets[1].data= minTemps

        dailyChart.update();
    } else{
        dailyChart = new Chart(chartCanvas,{
            type:"line",
            data:{
                labels:labels,
                datasets:[
                    {label:"Max Temp (°C)",
                            data:maxTemps,
                            borderColor:"red",
                            tension:0.4,
                            fill:false
                        },
                    {label:"Min Temp (°C)",
                            data:minTemps,
                            borderColor:"blue",
                            tension:0.4,
                            fill:false
                        }


                ]
            }
        })
    }

    }catch(error){
        document.getElementById("error").innerText=error.message;
        document.getElementById("daily").innerText="";
    }

}
document.getElementById("cityInput").addEventListener("keydown", function(event){
    if(event.key== "Enter"){
        getWeather();
    }
})
