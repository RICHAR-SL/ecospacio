import { useState } from "react";
import Navbar from "./components/Navbar";
import WeatherSection from "./components/WeatherSection";
import NasaSection from "./components/NasaSection";

const THEMES = ["ecospace", "night", "dark", "cyberpunk", "light"];

export default function App() {
  const [theme, setTheme] = useState("ecospace");

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-base-100 bg-grid transition-colors duration-500"
    >
      {/* Orbs de fondo decorativos */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-10 animate-pulse2"
          style={{
            background:
              "radial-gradient(circle, rgba(0,229,204,0.6) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/3 -right-40 w-80 h-80 rounded-full opacity-8"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.5) 0%, transparent 70%)",
            animation: "pulse2 5s ease-in-out infinite reverse",
          }}
        />
        <div
          className="absolute bottom-20 left-1/3 w-64 h-64 rounded-full opacity-6"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.4) 0%, transparent 70%)",
            animation: "pulse2 7s ease-in-out infinite",
          }}
        />
      </div>

      <div className="relative z-10">
        <Navbar theme={theme} themes={THEMES} onThemeChange={setTheme} />

        <main className="container mx-auto px-4 sm:px-6 py-10 max-w-7xl">
          {/* Hero text */}
          <div className="mb-12 animate-fade-up">
            <div className="badge-live mb-4">Sistema activo</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-base-content leading-tight">
              Tierra{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #00e5cc 0%, #7c3aed 100%)",
                }}
              >
                &amp; Cosmos
              </span>
            </h1>
            <p className="mt-3 text-base-content/50 text-lg max-w-xl font-body">
              Datos en tiempo real del planeta y el universo. Clima global + NASA APOD.
            </p>
          </div>

          {/* Grid principal */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="animate-fade-up delay-200">
              <WeatherSection />
            </div>
            <div className="animate-fade-up delay-400">
              <NasaSection />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-base-300/40 mt-16 py-8">
          <div className="container mx-auto px-6 max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="font-mono-custom text-xs text-base-content/30 uppercase tracking-widest">
              EcoSpace Dashboard — 2026
            </span>
            <div className="flex gap-6 text-xs text-base-content/30 font-body">
              <a
                href="https://openweathermap.org"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors"
              >
                OpenWeatherMap API
              </a>
              <a
                href="https://api.nasa.gov"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary transition-colors"
              >
                NASA APOD API
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}