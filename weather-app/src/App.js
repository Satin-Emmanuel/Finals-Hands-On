import React, { useState } from "react";

function App() {
  // API Key Variable
  const API_KEY = "05aad541168e7f706e29664e90a83d9d";
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  // States
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch Weather Function
  const getWeather = async () => {
    // Check if input is empty
    if (city === "") {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // Fetch API
      const response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );

      // Convert to JSON
      const data = await response.json();

      // Check if city exists
      if (data.cod === "404") {
        setError("City not found");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>☁️ Cartoon Weather App ☀️</h1>

        {/* Input Field */}
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={styles.input}
        />

        {/* Button */}
        <button onClick={getWeather} style={styles.button}>
          Get Weather
        </button>

        {/* Loading */}
        {loading && <p style={styles.loading}>Loading...</p>}

        {/* Error */}
        {error && <p style={styles.error}>{error}</p>}

        {/* Weather Data */}
        {weather && (
          <div style={styles.weatherBox}>
            <h2>📍 {weather.name}</h2>
            <h3>🌡️ {weather.main.temp}°C</h3>
            <h3>🌤️ {weather.weather[0].main}</h3>
          </div>
        )}
      </div>
    </div>
  );
}

// Cartoon Theme Styles
const styles = {
  container: {
    height: "100vh",
    background:
      "linear-gradient(to bottom, #87CEEB, #FFD93D)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Comic Sans MS, cursive",
  },

  card: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center",
    width: "320px",
    boxShadow: "0px 6px 15px rgba(0,0,0,0.3)",
    border: "4px solid #000",
  },

  title: {
    color: "#ff6600",
    marginBottom: "20px",
  },

  input: {
    width: "90%",
    padding: "10px",
    borderRadius: "10px",
    border: "2px solid #000",
    fontSize: "16px",
    marginBottom: "15px",
    outline: "none",
  },

  button: {
    backgroundColor: "#ff6600",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  loading: {
    color: "blue",
    marginTop: "15px",
    fontWeight: "bold",
  },

  error: {
    color: "red",
    marginTop: "15px",
    fontWeight: "bold",
  },

  weatherBox: {
    marginTop: "20px",
    backgroundColor: "#FFF5B7",
    padding: "15px",
    borderRadius: "15px",
    border: "2px dashed #000",
  },
};

export default App;

