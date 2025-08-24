import { useEffect, useState } from "react";

const API_KEY = "3d6e6a4548ae9c938bdefe935e3675e0";
const DEFAULT_CITY = "Delhi";

export default function App() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchWeather = async (cityName) => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (res.ok) {
        setWeather(data);
        setCity(data.name);
      } else {
        setError(data.message);
        setWeather(null);
      }
    } catch (err) {
      setError("Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(DEFAULT_CITY);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchWeather(query.trim());
    setQuery("");
  };

  // 🌈 Background colors based on weather condition
  const getBackground = () => {
    if (!weather) return "linear-gradient(to right, #74ebd5, #ACB6E5)"; // default
    const desc = weather.weather[0].main.toLowerCase();
    if (desc.includes("cloud")) return "linear-gradient(to right, #bdc3c7, #2c3e50)";
    if (desc.includes("rain")) return "linear-gradient(to right, #2c3e50, #3498db)";
    if (desc.includes("clear")) return "linear-gradient(to right, #fbc2eb, #a6c1ee)";
    if (desc.includes("snow")) return "linear-gradient(to right, #e6e9f0, #eef1f5)";
    if (desc.includes("thunder")) return "linear-gradient(to right, #141E30, #243B55)";
    return "linear-gradient(to right, #74ebd5, #ACB6E5)";
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: getBackground(),
        transition: "background 0.5s ease-in-out",
      }}
    >
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">

            {/* Header */}
            <div className="text-center mb-4 text-white">
              <h1 className="fw-bold">🌤️ Weather Forecast Analyzer</h1>
            </div>

            {/* Search box */}
            <form className="input-group mb-4 shadow" onSubmit={handleSearch}>
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Search city (e.g., Mumbai, Tokyo)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button className="btn btn-dark btn-lg" type="submit">
                Search
              </button>
            </form>

            {/* Weather card */}
            <div
              className="card shadow-lg border-0 rounded-4"
              style={{ background: "rgba(255, 255, 255, 0.9)" }}
            >
              <div className="card-body p-4 text-center">
                {loading ? (
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                ) : error ? (
                  <div className="alert alert-danger">{error}</div>
                ) : weather ? (
                  <>
                    <h2 className="mb-1 fw-bold">
                      {city}, {weather.sys?.country}
                    </h2>
                    <p className="text-muted">
                      {new Date(weather.dt * 1000).toLocaleString()}
                    </p>

                    <img
                      src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                      alt="icon"
                    />

                    <h3 className="display-4 fw-bold mb-3">
                      {Math.round(weather.main.temp)}°C
                    </h3>

                    <p className="lead text-capitalize fw-semibold">
                      {weather.weather[0].description}
                    </p>

                    <div className="row mt-4">
                      <div className="col-md-4">
                        <h6>💧 Humidity</h6>
                        <p>{weather.main.humidity}%</p>
                      </div>
                      <div className="col-md-4">
                        <h6>📊 Pressure</h6>
                        <p>{weather.main.pressure} hPa</p>
                      </div>
                      <div className="col-md-4">
                        <h6>🌬️ Wind</h6>
                        <p>{weather.wind.speed} m/s</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <p>No data available</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
