const weatherform = document.querySelector(".weatherform");
const cityinput = document.querySelector(".cityinput");
const card = document.querySelector(".card");
const apikey="3e8be53b0b1d72b7c78294d4aff09d1c";

weatherform.addEventListener("submit",async event => {

event.preventDefault();
const city = cityinput.value;

if(city){
try{
const WeatherData = await getWeatherData(city);
dispayWeatherInfo(WeatherData);

}
catch(error){

console.error(error);
displayError(error);
}
}
else{
    displayError("Please enter a city");
}
});

async function getWeatherData(city){

const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;  

const response = await fetch(apiurl);

if(!response.ok){
    throw new Error("could not fetch the weather data");

}
return await response.json();

}

function dispayWeatherInfo(data){

const {name: city,
       main: {temp, humidity},
       weather:[{description, id}]}= data;

       card.textContent = "";
       card.style.display = "flex";

       const citydisplay = document.createElement("h1");
       const tempdisplay = document.createElement("p");
       const humiditydisplay = document.createElement("p");
       const tempdisc = document.createElement("p");
       const wetherEmoji = document.createElement("p");

       citydisplay.textContent = city;
       tempdisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
       humiditydisplay.textContent =`Humidity :${humidity}%`;
       tempdisc.textContent = description;
       wetherEmoji.textContent = getWeatherEmoji(id);





       citydisplay.classList.add("citydisplay");
       tempdisplay.classList.add("tempdisplay");
       humiditydisplay.classList.add("humiditydisplay");
       tempdisc.classList.add("tempdisc");
       wetherEmoji.classList.add("wetherEmoji");



       card.appendChild(citydisplay);
       card.appendChild(tempdisplay);
       card.appendChild(humiditydisplay);
       card.appendChild(tempdisc);
       card.appendChild(wetherEmoji);


}
function getWeatherEmoji(weatherId){

    switch(true){
        case(weatherId >= 200 && weatherId < 300):
        return "⛈️";
        case(weatherId >= 300 && weatherId < 400):
        return "🌧️";
        case(weatherId >= 500 && weatherId < 600):
        return "🌧️";
        case(weatherId >= 600 && weatherId < 700):
        return "❄️";
        case(weatherId >= 700 && weatherId < 800):
        return "🌫️";
        case(weatherId === 800):
        return "☀️";
        case(weatherId >= 801 && weatherId < 810):
        return "☁️";
        default:
            return "❓";

    }
}

function displayError(message){

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent ="";
    card.style.display ="flex";
    card.appendChild(errorDisplay);

}