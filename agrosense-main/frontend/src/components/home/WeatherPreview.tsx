import { useEffect, useState } from "react";
import axios from "axios";

const WeatherPreview = () => {
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/weather?city=Chennai")
      .then((res) => setWeather(res.data.data));
  }, []);

  if (!weather) return null;

  return (
    <div className="border rounded p-4">
      <h3 className="font-semibold">Current Weather</h3>
      <p>{weather.name}</p>
      <p>{weather.main.temp} °C</p>
      <p>{weather.weather[0].main}</p>
    </div>
  );
};

export default WeatherPreview;
