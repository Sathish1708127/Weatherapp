import './App.css';
import Search from './components/search';
import Weather from './components/weather';
import React, { useState } from 'react';

function App() {
  const [search, setSearch] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchWeatherData(param) {
    try {
      setLoading(true);
      const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=eec8a71684c2483992c181914253009&q=${param}`);
      let data = await response.json();
      if (data) {
        console.log(data);
        setWeatherData(data);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setLoading(false);
    }
  }
  console.log(weatherData);

  React.useEffect(() => {
    fetchWeatherData(search);
  }, []);
  const handleSearch = () => {
    console.log("Searching for:", search);
    fetchWeatherData(search);
  };
  function getDate() {
    return new Date().toLocaleDateString(
      "en-US",
      { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }
    );
  }

return (
  <div className="App">
    <div className='app1'>
    <Search search={search} setSearch={setSearch} handleSearch={handleSearch} />
    {loading ? (
      <div>Loading...</div>
    ) : weatherData && weatherData.current && weatherData.location ? (
      <div>
        <div className="cityname">
          <h2>City Name: {weatherData.location.name}, Country: {weatherData.location.country}</h2>
        </div>
        <div><p>Date & Time: {getDate()}</p></div>
        <div><h2>Temperature: {weatherData.current.temp_c}°C</h2></div>
        <div><h2>Condition: {weatherData.current.condition.text}</h2></div>
        <div><p>Wind Pressure: {weatherData.current.wind_mph}mph</p></div>
      </div>
    ) : (
      <div>No weather data available.</div>
    
    )}
    <Weather data={weatherData} />
  </div>
  </div>
);
}


export default App;
