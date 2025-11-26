console.log("Hola api clima");

async function fetchWeatherData(latitude, longitude)
{
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const response = await fetch(url); //await va a continuar hasta que haga esta funcion, await solo se puede usar en una funcion async
    console.log(response);
    const data = await response.json(); //.json() convierte un json a objeto en js
    console.log(data);
    //const currentTemperature = data.current_weather.temperature;
    //console.log(currentTemperature);
    console.log(data.elevation);//Se extrae dato elevation
    console.log(data.current_weather);
    console.log(data.current_weather.temperature);//se extrae dato temperature
    return data.current_weather;
}
//fetchWeatherData( 25.666815, -100.28233);
async function handleFetchClick(){
    console.log("Boton fetch clickeado");
    const latitude = document.getElementById("latitude-input").value;
    const longitude = document.getElementById("longitude-input").value;
    const currentTemperature = document.getElementById("temp-display");

    const currentWeather = await fetchWeatherData(latitude, longitude);
    currentTemperature.textContent = currentWeather.temperature;
}