import { useState, useEffect } from "react";
import {
  Search,
  Wind,
  Droplets,
  Thermometer,
  Eye,
  MapPin,
  Cloud,
  AlertCircle,
} from "lucide-react";

const API_KEY = import.meta.env.VITE_WEATHER_KEY;

const WEATHER_ICONS = {
  "01d": "☀️", "01n": "🌙",
  "02d": "⛅", "02n": "🌥️",
  "03d": "☁️", "03n": "☁️",
  "04d": "☁️", "04n": "☁️",
  "09d": "🌧️", "09n": "🌧️",
  "10d": "🌦️", "10n": "🌧️",
  "11d": "⛈️", "11n": "⛈️",
  "13d": "❄️", "13n": "❄️",
  "50d": "🌫️", "50n": "🌫️",
};

function StatCard({ icon: Icon, label, value, unit }) {
  return (
    <div className="glass-card card-glow rounded-xl p-4 flex flex-col gap-2">
      <div className="flex items-center gap-2 text-base-content/40">
        <Icon size={14} />
        <span className="text-xs font-mono-custom uppercase tracking-wider">{label}</span>
      </div>
      <div className="font-display font-bold text-xl text-base-content">
        {value}
        <span className="text-sm font-body font-normal text-base-content/50 ml-1">
          {unit}
        </span>
      </div>
    </div>
  );
}

export default function WeatherSection() {
  const [city, setCity] = useState("Huancayo"); // ← ciudad por defecto
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchWeather(targetCity) {
    const query = targetCity !== undefined ? targetCity : city;
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          query
        )}&appid=${API_KEY}&units=metric&lang=es`
      );
      if (!res.ok) {
        if (res.status === 404) throw new Error("Ciudad no encontrada");
        if (res.status === 401)
          throw new Error("API Key inválida o aún no activada (espera hasta 2h)");
        throw new Error("Error al obtener datos");
      }
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ← Auto-carga Huancayo al iniciar la página
  useEffect(() => {
    fetchWeather("Huancayo");
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    fetchWeather(city);
  }

  const emoji = weather ? WEATHER_ICONS[weather.weather[0].icon] || "🌡️" : null;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 rounded-full bg-primary" />
          <div>
            <h2 className="font-display font-bold text-xl text-base-content">
              Clima Global
            </h2>
            <p className="text-xs text-base-content/40 font-mono-custom uppercase tracking-wider">
              OpenWeatherMap API
            </p>
          </div>
        </div>
        <Cloud size={20} className="text-primary opacity-60" />
      </div>

      {/* Buscador */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <MapPin
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/30"
          />
          <input
            type="text"
            placeholder="Buscar ciudad... (ej: Lima)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input input-bordered w-full pl-10 bg-base-200/60 border-base-300/40 focus:border-primary/50 font-body text-sm placeholder:text-base-content/25"
          />
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary btn-square">
          {loading ? (
            <span className="loading loading-spinner loading-xs" />
          ) : (
            <Search size={18} />
          )}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="alert alert-error bg-error/10 border border-error/30 text-error rounded-xl animate-fade-up">
          <AlertCircle size={16} />
          <span className="font-body text-sm">{error}</span>
        </div>
      )}

      {/* Skeleton mientras carga */}
      {loading && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="h-4 w-28 rounded bg-base-300/50 animate-pulse" />
            <div className="h-14 w-20 rounded bg-base-300/50 animate-pulse" />
            <div className="h-3 w-40 rounded bg-base-300/30 animate-pulse" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-card rounded-xl p-4 space-y-2">
                <div className="h-3 w-16 rounded bg-base-300/40 animate-pulse" />
                <div className="h-6 w-20 rounded bg-base-300/40 animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Resultado */}
      {weather && !loading && (
        <div className="space-y-4 animate-fade-up">
          <div className="glass-card card-glow rounded-2xl p-6 relative overflow-hidden">
            <div
              className="absolute -right-8 -top-8 text-8xl opacity-10 select-none pointer-events-none"
              aria-hidden
            >
              {emoji}
            </div>
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={14} className="text-primary" />
                    <span className="font-mono-custom text-xs uppercase tracking-wider text-base-content/50">
                      {weather.sys.country}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-base-content">
                    {weather.name}
                  </h3>
                  <p className="text-base-content/50 font-body text-sm capitalize mt-0.5">
                    {weather.weather[0].description}
                  </p>
                </div>
                <div className="text-5xl">{emoji}</div>
              </div>
              <div className="flex items-end gap-2">
                <span className="font-display font-bold text-6xl text-base-content leading-none">
                  {Math.round(weather.main.temp)}
                </span>
                <span className="font-display text-2xl text-primary mb-2">°C</span>
                <span className="text-base-content/40 font-body text-sm mb-3 ml-1">
                  Sensación {Math.round(weather.main.feels_like)}°C
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <StatCard icon={Droplets} label="Humedad" value={weather.main.humidity} unit="%" />
            <StatCard
              icon={Wind}
              label="Viento"
              value={Math.round(weather.wind.speed * 3.6)}
              unit="km/h"
            />
            <StatCard
              icon={Thermometer}
              label="Mín / Máx"
              value={`${Math.round(weather.main.temp_min)}° / ${Math.round(
                weather.main.temp_max
              )}°`}
              unit=""
            />
            <StatCard
              icon={Eye}
              label="Visibilidad"
              value={weather.visibility ? (weather.visibility / 1000).toFixed(1) : "N/D"}
              unit="km"
            />
          </div>

          <p className="text-right text-xs font-mono-custom text-base-content/20 uppercase tracking-wider">
            Actualizado:{" "}
            {new Date(weather.dt * 1000).toLocaleTimeString("es-PE", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      )}
    </div>
  );
}