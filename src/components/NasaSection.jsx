import { useState, useEffect } from "react";
import {
  Telescope,
  ExternalLink,
  Calendar,
  AlertCircle,
  RefreshCw,
  Shuffle,
} from "lucide-react";

const NASA_KEY = import.meta.env.VITE_NASA_KEY || "DEMO_KEY";

// Genera una fecha aleatoria entre el 16/Jun/1995 (primer APOD) y hoy
function randomApodDate() {
  const start = new Date("1995-06-16").getTime();
  const end = Date.now();
  const random = new Date(start + Math.random() * (end - start));
  const y = random.getFullYear();
  const m = String(random.getMonth() + 1).padStart(2, "0");
  const d = String(random.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function NasaSection() {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isRandom, setIsRandom] = useState(false); // ← para mostrar badge "Aleatorio"

  async function fetchApod(date = null) {
    setLoading(true);
    setError(null);
    setApod(null);
    setImgLoaded(false);

    const dateParam = date ? `&date=${date}` : "";

    try {
      const res = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${NASA_KEY}${dateParam}`
      );
      if (!res.ok) {
        if (res.status === 429)
          throw new Error("Límite de la API alcanzado. Usa tu propia NASA key.");
        if (res.status === 403) throw new Error("NASA API Key inválida");
        throw new Error("Error al conectar con NASA");
      }
      const data = await res.json();
      setApod(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Hoy al iniciar
  useEffect(() => {
    setIsRandom(false);
    fetchApod();
  }, []);

  function handleToday() {
    setIsRandom(false);
    fetchApod();
  }

  function handleSurprise() {
    const date = randomApodDate();
    setIsRandom(true);
    fetchApod(date);
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 rounded-full bg-secondary" />
          <div>
            <h2 className="font-display font-bold text-xl text-base-content">
              NASA — APOD
            </h2>
            <p className="text-xs text-base-content/40 font-mono-custom uppercase tracking-wider">
              Astronomical Picture of the Day
            </p>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex items-center gap-2">
          {/* Sorpréndeme */}
          <button
            onClick={handleSurprise}
            disabled={loading}
            className="btn btn-sm gap-2 border border-secondary/40 bg-secondary/10 text-secondary hover:bg-secondary hover:text-white hover:border-secondary transition-all font-mono-custom text-xs uppercase tracking-wider"
            title="Imagen aleatoria desde 1995"
          >
            <Shuffle size={13} />
            <span className="hidden sm:inline">Sorpréndeme</span>
          </button>

          {/* Recargar hoy */}
          <button
            onClick={handleToday}
            disabled={loading}
            className="btn btn-ghost btn-sm btn-square text-base-content/40 hover:text-secondary"
            title="Ver imagen de hoy"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="glass-card rounded-2xl p-12 flex flex-col items-center gap-4">
          <div className="loader-ring" />
          <p className="font-mono-custom text-xs uppercase tracking-widest text-base-content/30">
            {isRandom ? "Viajando en el tiempo..." : "Contactando NASA..."}
          </p>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="space-y-4">
          <div className="alert alert-error bg-error/10 border border-error/30 text-error rounded-xl">
            <AlertCircle size={16} />
            <span className="font-body text-sm">{error}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleToday}
              className="btn btn-outline btn-secondary btn-sm flex-1 gap-2"
            >
              <RefreshCw size={14} /> Hoy
            </button>
            <button
              onClick={handleSurprise}
              className="btn btn-outline btn-secondary btn-sm flex-1 gap-2"
            >
              <Shuffle size={14} /> Aleatorio
            </button>
          </div>
        </div>
      )}

      {/* Resultado */}
      {apod && !loading && (
        <div className="space-y-4 animate-fade-up">
          {/* Imagen o Video */}
          <div className="glass-card card-glow rounded-2xl overflow-hidden relative">
            {apod.media_type === "image" ? (
              <>
                {!imgLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-base-200 z-10">
                    <div className="loader-ring" />
                  </div>
                )}
                <img
                  src={apod.url}
                  alt={apod.title}
                  className={`w-full object-cover transition-all duration-700 ${
                    imgLoaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"
                  }`}
                  style={{ maxHeight: "360px" }}
                  onLoad={() => setImgLoaded(true)}
                />
                {imgLoaded && (
                  <a
                    href={apod.hdurl || apod.url}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute top-3 right-3 btn btn-xs gap-1 bg-base-100/80 backdrop-blur border-base-300/30 hover:bg-secondary hover:text-white hover:border-secondary transition-all"
                  >
                    <ExternalLink size={11} />
                    <span className="font-mono-custom text-xs">HD</span>
                  </a>
                )}
                {/* Badge aleatorio */}
                {isRandom && imgLoaded && (
                  <div className="absolute top-3 left-3 font-mono-custom text-xs uppercase tracking-wider px-2 py-1 rounded-lg bg-secondary/80 text-white backdrop-blur">
                    ✦ Aleatorio
                  </div>
                )}
              </>
            ) : (
              <div className="aspect-video">
                <iframe
                  src={apod.url}
                  className="w-full h-full"
                  allowFullScreen
                  title={apod.title}
                />
              </div>
            )}
          </div>

          {/* Info card */}
          <div className="glass-card card-glow rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display font-bold text-lg text-base-content leading-tight flex-1">
                {apod.title}
              </h3>
              <div className="flex items-center gap-1.5 text-base-content/30 shrink-0">
                <Calendar size={13} />
                <span className="font-mono-custom text-xs">{apod.date}</span>
              </div>
            </div>

            {apod.copyright && (
              <p className="text-xs font-mono-custom text-secondary/70 uppercase tracking-wider">
                © {apod.copyright.replace("\n", " ")}
              </p>
            )}

            <p className="text-base-content/60 font-body text-sm leading-relaxed line-clamp-5">
              {apod.explanation}
            </p>

            <button
              onClick={() =>
                document.getElementById("nasa-full-modal").showModal()
              }
              className="btn btn-ghost btn-xs text-secondary hover:bg-secondary/10 gap-1 px-0 font-mono-custom text-xs uppercase tracking-wider"
            >
              Leer completo →
            </button>
          </div>

          {/* Badges inferiores */}
          <div className="flex items-center justify-between">
            <div className="badge-live">NASA APOD</div>
            <span className="font-mono-custom text-xs text-base-content/20 uppercase tracking-wider">
              {apod.media_type === "image" ? "📷 Imagen" : "🎬 Video"}
            </span>
          </div>
        </div>
      )}

      {/* Modal texto completo */}
      {apod && (
        <dialog id="nasa-full-modal" className="modal modal-bottom sm:modal-middle">
          <div className="modal-box bg-base-200 border border-base-300/40 max-w-2xl">
            <h3 className="font-display font-bold text-xl text-base-content mb-1">
              {apod.title}
            </h3>
            <p className="font-mono-custom text-xs text-base-content/30 mb-4 uppercase tracking-wider">
              {apod.date}
              {apod.copyright && ` · © ${apod.copyright.replace("\n", " ")}`}
            </p>
            <p className="font-body text-sm text-base-content/70 leading-relaxed">
              {apod.explanation}
            </p>
            <div className="modal-action">
              <form method="dialog">
                <button className="btn btn-sm btn-ghost font-mono-custom text-xs uppercase tracking-wider">
                  Cerrar
                </button>
              </form>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>cerrar</button>
          </form>
        </dialog>
      )}
    </div>
  );
}