import axios from "axios";
import { useState } from "react";
import "./App.css";
 
let App = () => {
  let [place, setPlace] = useState("");
  let [msg, setMsg] = useState("");
  let [data, setData] = useState({});
 
  let select = () => {
    axios
      .get(
        `http://api.weatherapi.com/v1/current.json?key=2a151693150d468b9c462610260903&q=${place}&aqi=no`
      )
      .then((res) => {
        setData(res.data);
        setMsg("");
      })
      .catch((err) => {
        setMsg("Place Not Found!!!");
        setData({});
      });
  };
 
  const hasData = data.location && data.current;
 
  return (
    <div className="container">
 
      <span className="app-title">⛅ Weather Tracker</span>
 
      <div className="weather-card">
        <input
          type="text"
          placeholder="Enter Place....."
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && select()}
        />
        <button onClick={select}>Search</button>
      </div>
 
      {msg && <p className="error-msg">⚠ {msg}</p>}
 
      {hasData && (
        <div className="weather-report">
 
          <div className="main-card">
            <div className="location-name">{data.location.name}</div>
            <div className="location-sub">
              {data.location.region}, {data.location.country}
            </div>
            <div className="weather-icon">
              <img
                src={`https:${data.current.condition.icon}`}
                alt={data.current.condition.text}
                width={68}
                height={68}
              />
            </div>
            <div className="temp-display">{data.current.temp_c}°</div>
            <div className="condition-label">{data.current.condition.text}</div>
          </div>
 
          <div className="divider" />
 
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-icon">🌡️</span>
              <span className="stat-label">Feels Like</span>
              <span className="stat-value">{data.current.feelslike_c}°C</span>
            </div>
            <div className="stat-box">
              <span className="stat-icon">💧</span>
              <span className="stat-label">Humidity</span>
              <span className="stat-value">{data.current.humidity}%</span>
            </div>
            <div className="stat-box">
              <span className="stat-icon">💨</span>
              <span className="stat-label">Wind</span>
              <span className="stat-value">{data.current.wind_kph} km/h</span>
            </div>
            <div className="stat-box">
              <span className="stat-icon">👁️</span>
              <span className="stat-label">Visibility</span>
              <span className="stat-value">{data.current.vis_km} km</span>
            </div>
            <div className="stat-box">
              <span className="stat-icon">🌬️</span>
              <span className="stat-label">Wind Dir</span>
              <span className="stat-value">{data.current.wind_dir}</span>
            </div>
            <div className="stat-box">
              <span className="stat-icon">🔵</span>
              <span className="stat-label">Pressure</span>
              <span className="stat-value">{data.current.pressure_mb} mb</span>
            </div>
          </div>
 
          <p className="local-time">LOCAL TIME · {data.location.localtime}</p>
 
        </div>
      )}
 
    </div>
  );
};
 
export default App;