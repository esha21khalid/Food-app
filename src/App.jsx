import React, { useEffect, useState, useRef } from "react";
import "./App.css";
import Chart from "chart.js/auto"; // ✅ important

const App = () => {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [stats, setStats] = useState({ cases: 0, deaths: 0, recovered: 0 });

  const canvasRef = useRef(null);   // ✅ canvas ref
  const chartRef = useRef(null);    // ✅ chart instance ref

  // Load country list
  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries")
      .then(r => r.json())
      .then(data => {
        setCountries(data || []);
        setSelectedCountry("Pakistan"); // default
      })
      .catch(console.error);
  }, []);

  // Load data for selected country + render chart
  useEffect(() => {
    if (!selectedCountry) return;

    fetch(`https://disease.sh/v3/covid-19/countries/${selectedCountry}`)
      .then(r => r.json())
      .then(data => {
        setStats({
          cases: data.cases || 0,
          deaths: data.deaths || 0,
          recovered: data.recovered || 0,
        });

        // ✅ Build chart
        const ctx = canvasRef.current.getContext("2d");
        if (chartRef.current) chartRef.current.destroy();

        chartRef.current = new Chart(ctx, {
          type: "bar",
          data: {
            labels: ["Cases", "Deaths", "Recovered"],
            datasets: [
              {
                label: selectedCountry,
                data: [data.cases, data.deaths, data.recovered],
                backgroundColor: ["#3498db", "#e74c3c", "#2ecc71"],
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
          },
        });
      })
      .catch(console.error);
  }, [selectedCountry]);

  return (
    <>
      <header>
        <h1>🌍 COVID-19 Tracker</h1>
        <p>Check live coronavirus data by country</p>
      </header>

      <div className="controls">
        <label htmlFor="country">Select Country:</label>
        <select
          id="country"
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
        >
          <option value="">-- Select --</option>
          {countries.map((c) => (
            <option key={c.country} value={c.country}>
              {c.country}
            </option>
          ))}
        </select>
      </div>

      <div className="card-container">
        <div className="card">
          <h2>Cases</h2>
          <p>{stats.cases.toLocaleString()}</p>
        </div>
        <div className="card">
          <h2>Deaths</h2>
          <p>{stats.deaths.toLocaleString()}</p>
        </div>
        <div className="card">
          <h2>Recovered</h2>
          <p>{stats.recovered.toLocaleString()}</p>
        </div>
      </div>

      {/* Make sure this wrapper has height in CSS */}
      <div className="chart-container" style={{ height: "360px" }}>
        <canvas ref={canvasRef} id="mychart"></canvas>
      </div>
    </>
  );
};

export default App;



