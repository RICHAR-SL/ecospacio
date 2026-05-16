# 🌍 EcoSpace — Panel Integrado de Monitoreo Terrestre y Cósmico

> **Proyecto Académico · Seminario de Sistemas II**  
> Dashboard interactivo de datos en tiempo real: clima global (OpenWeatherMap) + astronomía (NASA APOD).

---

## 📌 Información del Proyecto

| Campo | Detalle |
|---|---|
| **Asignatura** | Seminario de Sistemas II |
| **Tipo** | Proyecto académico — tarea significativa |
| **Plataforma** | React (Vite), JavaScript ES6+, Tailwind CSS v3, DaisyUI |
| **APIs integradas** | OpenWeatherMap · NASA APOD |
| **Deploy** | GitHub Pages |

---

## 🖥️ Demo en vivo

🔗 **[Ver proyecto desplegado](/https://github.com/RICHAR-SL.io/ecospacio/)**  


---

## ✨ Funcionalidades

### 🌦️ Sección Clima — OpenWeatherMap API
- Carga automática al iniciar con ciudad por defecto (**Huancayo**)
- Buscador funcional para cualquier ciudad del mundo
- Tarjetas con: temperatura, sensación térmica, humedad, viento y visibilidad
- Iconos dinámicos según condición meteorológica
- Alertas de error con mensajes descriptivos (ciudad no encontrada, API key inválida)
- Skeleton animado mientras se procesa la petición

### 🔭 Sección NASA APOD
- Imagen Astronómica del Día cargada automáticamente
- Botón **"Sorpréndeme"** — imagen aleatoria desde 1995 hasta hoy
- Soporte para imágenes y videos (iframe para YouTube/Vimeo)
- Modal con descripción completa de la imagen
- Botón HD para ver en alta resolución en NASA
- Badge "✦ Aleatorio" cuando la imagen viene del modo sorpresa

### 🎨 UI / UX
- 5 temas visuales: `EcoSpace`, `Night`, `Dark`, `Cyberpunk`, `Light`
- Diseño Glassmorphism (efecto cristal translúcido)
- Layout responsivo: 2 columnas en escritorio, 1 en móvil
- Animaciones `fade-up` con delays escalonados
- Orbs decorativos de fondo con animación `pulse`

---

## 🗂️ Estructura del Proyecto

```
mi-proyecto/
├── .env                    # Variables de entorno (no se sube a Git)
├── .gitignore
├── index.html              # Entry point + Google Fonts
├── vite.config.js          # Configuración Vite (base: "./")
├── tailwind.config.js      # Tailwind + DaisyUI + tema personalizado
├── postcss.config.js       # Procesamiento CSS
├── package.json
└── src/
    ├── main.jsx            # Punto de entrada React
    ├── App.jsx             # Orquestador principal + theme switcher
    ├── index.css           # Estilos globales + clases personalizadas
    └── components/
        ├── Navbar.jsx          # Header + selector de temas
        ├── WeatherSection.jsx  # Lógica y UI del clima
        └── NasaSection.jsx     # Lógica y UI de NASA APOD
```

---

## ⚙️ Instalación y uso local

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/tu-repositorio.git
cd tu-repositorio
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:
```env
VITE_WEATHER_KEY=tu_key_de_openweathermap
VITE_NASA_KEY=tu_key_de_nasa
```

> **Cómo obtener las API Keys:**
> - **OpenWeatherMap:** [openweathermap.org](https://openweathermap.org) → Sign Up → *API Keys* (puede tardar hasta 2 horas en activarse)
> - **NASA:** [api.nasa.gov](https://api.nasa.gov) → rellena el formulario → key llega al correo en segundos

### 4. Ejecutar en modo desarrollo
```bash
npm run dev
```
Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### 5. Build para producción
```bash
npm run build
```

---

## 🔄 Descripción del Proceso de Desarrollo

El proyecto se ejecutó en **cuatro fases consecutivas**, priorizando la modularidad del código, la optimización de la experiencia de usuario (UX) y la resolución de conflictos de entorno en sistemas Windows.

### Fase 1 · Configuración del Entorno y Resolución de Conflictos

**Inicialización:** Se estructuró el proyecto con Vite como empaquetador para React mediante `npm create vite@latest`, garantizando soporte de Hot Module Replacement (HMR).

**Depuración de rutas (Troubleshooting):** Se resolvió un problema crítico en la terminal de Windows (`npm error could not determine executable to run`). La causa raíz fue que los comandos de inicialización de estilos se ejecutaban fuera de la raíz activa del proyecto. Se corrigió con redirección `cd mi-proyecto-clima`.

**Migración de estilos:** Se descartó Bootstrap en favor de Tailwind CSS. Debido a incompatibilidades de versión, se integró el bridge `@tailwindcss/postcss` y se configuró manualmente `postcss.config.js` para procesar las directivas `@tailwind`.

---

### Fase 2 · Arquitectura de Componentes en React

Para evitar un archivo monolítico y facilitar el mantenimiento, el sistema se dividió en **componentes reutilizables**:

| Componente | Responsabilidad |
|---|---|
| `Navbar.jsx` | Encabezado + cambio dinámico de temas vía DaisyUI |
| `WeatherSection.jsx` | Persistencia, consulta y renderizado del clima |
| `NasaSection.jsx` | Consulta de datos astronómicos e imágenes APOD |
| `App.jsx` | Orquestador raíz + layout responsivo (`grid-cols-1 lg:grid-cols-2`) |

---

### Fase 3 · Consumo Asíncrono de APIs RESTful y Manejo de Estados

**Mecanismo de petición:** Se implementó el método nativo `fetch` con funciones `async/await` dentro de ganchos `useEffect`. Esto permite consultar los servidores de forma **no bloqueante**.

**Optimización del renderizado inicial:** Para eliminar estados vacíos al cargar, se inicializó el estado local con `useState("Huancayo")`. Al montarse el componente, `useEffect` dispara automáticamente la primera consulta meteorológica.

**Flujo de una petición de clima:**
```
Usuario ingresa ciudad
  → Filtro anti-vacíos (.trim())
  → setLoading(true) + fetch() async
  → Validación de respuesta (200 / 401 / 404)
  → setWeather(data) o setError(mensaje)
  → Renderizado dinámico en UI (DaisyUI Card)
```

**Seguridad de credenciales:** Las API Keys se almacenan en `.env` usando el prefijo `VITE_` (requerido por Vite para exponer variables al cliente). El archivo `.env` está en `.gitignore` y **nunca se sube al repositorio**.

---

### Fase 4 · Lógica Avanzada e Interfaz de Usuario

**Algoritmo "Sorpréndeme" (NASA):** Se codificó una función matemática que genera una fecha aleatoria en formato `YYYY-MM-DD`:

```javascript
function randomApodDate() {
  const start = new Date("1995-06-16").getTime(); // Primer APOD
  const end   = Date.now();                        // Hoy
  const random = new Date(start + Math.random() * (end - start));
  // Formato: YYYY-MM-DD
  return `${y}-${m}-${d}`;
}
```

El rango está controlado entre el **16 de junio de 1995** (fecha del primer registro NASA) y la fecha actual del sistema. La fecha se inyecta dinámicamente como parámetro `?date=` en el endpoint.

**Diseño UI moderno:**
- **Glassmorphism:** clases `.glass-card` con `backdrop-filter: blur(12px)` y bordes semitransparentes
- **Alertas dinámicas:** control de errores 401, 404, 429 con mensajes descriptivos
- **Skeletons animados:** placeholders mientras se resuelven las promesas (`animate-pulse`)
- **Layout adaptativo:** `grid-cols-1` en móvil → `lg:grid-cols-2` en escritorio

---

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 18+ | Biblioteca de UI principal |
| Vite | 8+ | Empaquetador + servidor de desarrollo |
| Tailwind CSS | 3.x | Sistema de utilidades CSS |
| DaisyUI | 5.x | Componentes preconstruidos + temas |
| Lucide React | 0.383+ | Iconografía |
| JavaScript ES6+ | — | Lógica de negocio (async/await, fetch, destructuring) |
| OpenWeatherMap API | 2.5 | Datos meteorológicos en tiempo real |
| NASA APOD API | v1 | Imagen Astronómica del Día |

---

## 🌐 Variables de Entorno

| Variable | Descripción |
|---|---|
| `VITE_WEATHER_KEY` | API Key de OpenWeatherMap |
| `VITE_NASA_KEY` | API Key de NASA (o usa `DEMO_KEY` para pruebas) |

> ⚠️ **Nunca subas tu `.env` al repositorio.** Está en `.gitignore` por defecto.

---

## 📚 APIs utilizadas

### OpenWeatherMap — Current Weather
```
GET https://api.openweathermap.org/data/2.5/weather
  ?q={ciudad}
  &appid={VITE_WEATHER_KEY}
  &units=metric
  &lang=es
```

### NASA APOD
```
GET https://api.nasa.gov/planetary/apod
  ?api_key={VITE_NASA_KEY}
  &date={YYYY-MM-DD}   ← opcional (omitir = imagen de hoy)
```

---

## 👤 Autor

**Richard Abel** · Seminario de Sistemas II · 2026

---

## 📄 Licencia

Proyecto académico — uso educativo.