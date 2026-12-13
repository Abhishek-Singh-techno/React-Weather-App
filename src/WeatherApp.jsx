import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
const [weatherInfo, setWeatherInfo] =  useState({
     city: "Wonderland",
        feelslike: 23.27,
        temp: 24.96,
        tempMin: 23.05,
        tempMax: 23.96,
        humidity: 33,
        weather: "haze",
});

let updateInfo = (newInfo) => {
   setWeatherInfo(newInfo);
}
    return(
        <div style={{textAlign:"center"}}>
     <h2>Weather App</h2>
     <SearchBox updateInfo={updateInfo}/>
     <InfoBox info={weatherInfo}/>
        </div>
       
    );
}