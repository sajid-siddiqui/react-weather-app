import { useState } from "react";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = "49ff8b2b7e01eb881923b4afbe2d67aa";

  const getWeather = async () => {

    if(city === "") return;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if(data.cod !== 200){
      alert("City not found or API not active");
      return;
    }

    setWeather(data);
  };

return (
  <div style={{
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4facfe, #00f2fe)"
  }}>

    <div style={{
      background: "white",
      padding: "40px",
      borderRadius: "12px",
      textAlign: "center",
      width: "350px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
    }}>

      <h1>Weather App</h1>

      <div style={{marginBottom:"20px"}}>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e)=>setCity(e.target.value)}
          style={{padding:"8px", marginRight:"10px"}}
        />

        <button
          onClick={getWeather}
          style={{padding:"8px 15px", cursor:"pointer"}}
        >
          Search
        </button>
      </div>

      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <h3>{weather.main.temp} °C</h3>
          <p>{weather.weather[0].description}</p>
        </div>
      )}

    </div>

  </div>
);
}

export default App;