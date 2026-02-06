import { useState } from "react"
import InfoBox from "./infoBox.jsx"
import SearchBox from "./SearchBox.jsx";

export default function WeatherApp() {
    let [weatherInfo, setWeatherInfo] = useState({
    city: "Mumbai",
    feelsLike: 31.33,
    humidity: 81,
    temp: 27.63,
    tempMax: 27.63,
    tempMin: 27.63,
    weather: "overcast clouds",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return(
        <div>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
};