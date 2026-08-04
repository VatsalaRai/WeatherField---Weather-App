import React, { useState, useMemo } from "react";

/* ---------- 1. City data ---------- */
/* Each city: current conditions + hourly + a 6-day daily outlook + AQI */

const CITIES = [
  {
    name: "Mysore",
    country: "IN",
    condition: "sunny",
    temp: 31,
    feelsLike: 33,
    hi: 34,
    lo: 21,
    humidity: 38,
    wind: 11,
    aqi: 58,
    hourly: [
      { time: "Now", temp: 31, condition: "sunny" },
      { time: "1PM", temp: 33, condition: "sunny" },
      { time: "2PM", temp: 34, condition: "sunny" },
      { time: "3PM", temp: 32, condition: "cloudy" },
      { time: "4PM", temp: 30, condition: "cloudy" },
    ],
    daily: [
      { day: "Today", hi: 34, lo: 21, condition: "sunny" },
      { day: "Wed", hi: 33, lo: 22, condition: "sunny" },
      { day: "Thu", hi: 32, lo: 22, condition: "cloudy" },
      { day: "Fri", hi: 30, lo: 21, condition: "rainy" },
      { day: "Sat", hi: 31, lo: 20, condition: "cloudy" },
      { day: "Sun", hi: 33, lo: 21, condition: "sunny" },
    ],
  },
  {
    name: "Kochi",
    country: "IN",
    condition: "rainy",
    temp: 25,
    feelsLike: 27,
    hi: 27,
    lo: 23,
    humidity: 88,
    wind: 19,
    aqi: 42,
    hourly: [
      { time: "Now", temp: 25, condition: "rainy" },
      { time: "1PM", temp: 24, condition: "rainy" },
      { time: "2PM", temp: 24, condition: "stormy" },
      { time: "3PM", temp: 25, condition: "rainy" },
      { time: "4PM", temp: 26, condition: "cloudy" },
    ],
    daily: [
      { day: "Today", hi: 27, lo: 23, condition: "rainy" },
      { day: "Wed", hi: 27, lo: 23, condition: "stormy" },
      { day: "Thu", hi: 26, lo: 23, condition: "rainy" },
      { day: "Fri", hi: 27, lo: 24, condition: "rainy" },
      { day: "Sat", hi: 28, lo: 24, condition: "cloudy" },
      { day: "Sun", hi: 28, lo: 23, condition: "rainy" },
    ],
  },
  {
    name: "Shillong",
    country: "IN",
    condition: "cloudy",
    temp: 19,
    feelsLike: 18,
    hi: 21,
    lo: 14,
    humidity: 71,
    wind: 14,
    aqi: 28,
    hourly: [
      { time: "Now", temp: 19, condition: "cloudy" },
      { time: "1PM", temp: 20, condition: "cloudy" },
      { time: "2PM", temp: 20, condition: "sunny" },
      { time: "3PM", temp: 19, condition: "cloudy" },
      { time: "4PM", temp: 17, condition: "rainy" },
    ],
    daily: [
      { day: "Today", hi: 21, lo: 14, condition: "cloudy" },
      { day: "Wed", hi: 20, lo: 14, condition: "rainy" },
      { day: "Thu", hi: 19, lo: 13, condition: "rainy" },
      { day: "Fri", hi: 21, lo: 14, condition: "cloudy" },
      { day: "Sat", hi: 22, lo: 15, condition: "sunny" },
      { day: "Sun", hi: 20, lo: 14, condition: "cloudy" },
    ],
  },
  {
    name: "Gulmarg",
    country: "IN",
    condition: "snowy",
    temp: -3,
    feelsLike: -7,
    hi: 0,
    lo: -6,
    humidity: 64,
    wind: 9,
    aqi: 20,
    hourly: [
      { time: "Now", temp: -3, condition: "snowy" },
      { time: "1PM", temp: -1, condition: "snowy" },
      { time: "2PM", temp: 0, condition: "cloudy" },
      { time: "3PM", temp: -2, condition: "snowy" },
      { time: "4PM", temp: -4, condition: "snowy" },
    ],
    daily: [
      { day: "Today", hi: 0, lo: -6, condition: "snowy" },
      { day: "Wed", hi: -1, lo: -7, condition: "snowy" },
      { day: "Thu", hi: 1, lo: -5, condition: "cloudy" },
      { day: "Fri", hi: 0, lo: -6, condition: "snowy" },
      { day: "Sat", hi: -2, lo: -8, condition: "snowy" },
      { day: "Sun", hi: 1, lo: -5, condition: "cloudy" },
    ],
  },
  {
    name: "Guwahati",
    country: "IN",
    condition: "stormy",
    temp: 27,
    feelsLike: 29,
    hi: 29,
    lo: 24,
    humidity: 82,
    wind: 31,
    aqi: 65,
    hourly: [
      { time: "Now", temp: 27, condition: "stormy" },
      { time: "1PM", temp: 26, condition: "stormy" },
      { time: "2PM", temp: 26, condition: "rainy" },
      { time: "3PM", temp: 27, condition: "rainy" },
      { time: "4PM", temp: 28, condition: "cloudy" },
    ],
    daily: [
      { day: "Today", hi: 29, lo: 24, condition: "stormy" },
      { day: "Wed", hi: 28, lo: 24, condition: "rainy" },
      { day: "Thu", hi: 27, lo: 23, condition: "rainy" },
      { day: "Fri", hi: 29, lo: 24, condition: "cloudy" },
      { day: "Sat", hi: 30, lo: 25, condition: "sunny" },
      { day: "Sun", hi: 28, lo: 24, condition: "stormy" },
    ],
  },
  {
    name: "Delhi",
    country: "IN",
    condition: "sunny",
    temp: 34,
    feelsLike: 38,
    hi: 36,
    lo: 27,
    humidity: 58,
    wind: 13,
    aqi: 168,
    hourly: [
      { time: "Now", temp: 34, condition: "sunny" },
      { time: "1PM", temp: 36, condition: "sunny" },
      { time: "2PM", temp: 35, condition: "cloudy" },
      { time: "3PM", temp: 33, condition: "cloudy" },
      { time: "4PM", temp: 32, condition: "stormy" },
    ],
    daily: [
      { day: "Today", hi: 36, lo: 27, condition: "sunny" },
      { day: "Wed", hi: 35, lo: 27, condition: "cloudy" },
      { day: "Thu", hi: 33, lo: 26, condition: "stormy" },
      { day: "Fri", hi: 32, lo: 25, condition: "rainy" },
      { day: "Sat", hi: 34, lo: 26, condition: "cloudy" },
      { day: "Sun", hi: 35, lo: 27, condition: "sunny" },
    ],
  },
  {
    name: "Mumbai",
    country: "IN",
    condition: "rainy",
    temp: 27,
    feelsLike: 31,
    hi: 29,
    lo: 25,
    humidity: 86,
    wind: 22,
    aqi: 75,
    hourly: [
      { time: "Now", temp: 27, condition: "rainy" },
      { time: "1PM", temp: 27, condition: "stormy" },
      { time: "2PM", temp: 26, condition: "rainy" },
      { time: "3PM", temp: 27, condition: "cloudy" },
      { time: "4PM", temp: 28, condition: "cloudy" },
    ],
    daily: [
      { day: "Today", hi: 29, lo: 25, condition: "rainy" },
      { day: "Wed", hi: 28, lo: 25, condition: "stormy" },
      { day: "Thu", hi: 28, lo: 24, condition: "rainy" },
      { day: "Fri", hi: 29, lo: 25, condition: "cloudy" },
      { day: "Sat", hi: 30, lo: 25, condition: "sunny" },
      { day: "Sun", hi: 29, lo: 25, condition: "rainy" },
    ],
  },
  {
    name: "Vellore",
    country: "IN",
    condition: "sunny",
    temp: 33,
    feelsLike: 36,
    hi: 35,
    lo: 25,
    humidity: 52,
    wind: 10,
    aqi: 62,
    hourly: [
      { time: "Now", temp: 33, condition: "sunny" },
      { time: "1PM", temp: 35, condition: "sunny" },
      { time: "2PM", temp: 34, condition: "cloudy" },
      { time: "3PM", temp: 32, condition: "cloudy" },
      { time: "4PM", temp: 30, condition: "rainy" },
    ],
    daily: [
      { day: "Today", hi: 35, lo: 25, condition: "sunny" },
      { day: "Wed", hi: 34, lo: 25, condition: "sunny" },
      { day: "Thu", hi: 33, lo: 24, condition: "cloudy" },
      { day: "Fri", hi: 31, lo: 24, condition: "rainy" },
      { day: "Sat", hi: 32, lo: 24, condition: "cloudy" },
      { day: "Sun", hi: 34, lo: 25, condition: "sunny" },
    ],
  },
  {
    name: "Bangalore",
    country: "IN",
    condition: "cloudy",
    temp: 24,
    feelsLike: 24,
    hi: 27,
    lo: 19,
    humidity: 68,
    wind: 16,
    aqi: 48,
    hourly: [
      { time: "Now", temp: 24, condition: "cloudy" },
      { time: "1PM", temp: 25, condition: "cloudy" },
      { time: "2PM", temp: 26, condition: "sunny" },
      { time: "3PM", temp: 24, condition: "rainy" },
      { time: "4PM", temp: 22, condition: "rainy" },
    ],
    daily: [
      { day: "Today", hi: 27, lo: 19, condition: "cloudy" },
      { day: "Wed", hi: 26, lo: 19, condition: "rainy" },
      { day: "Thu", hi: 25, lo: 18, condition: "rainy" },
      { day: "Fri", hi: 26, lo: 19, condition: "cloudy" },
      { day: "Sat", hi: 27, lo: 19, condition: "sunny" },
      { day: "Sun", hi: 26, lo: 19, condition: "cloudy" },
    ],
  },
  {
    name: "Madurai",
    country: "IN",
    condition: "sunny",
    temp: 35,
    feelsLike: 38,
    hi: 37,
    lo: 26,
    humidity: 45,
    wind: 12,
    aqi: 70,
    hourly: [
      { time: "Now", temp: 35, condition: "sunny" },
      { time: "1PM", temp: 37, condition: "sunny" },
      { time: "2PM", temp: 36, condition: "sunny" },
      { time: "3PM", temp: 34, condition: "cloudy" },
      { time: "4PM", temp: 32, condition: "cloudy" },
    ],
    daily: [
      { day: "Today", hi: 37, lo: 26, condition: "sunny" },
      { day: "Wed", hi: 36, lo: 26, condition: "sunny" },
      { day: "Thu", hi: 35, lo: 25, condition: "cloudy" },
      { day: "Fri", hi: 34, lo: 25, condition: "cloudy" },
      { day: "Sat", hi: 36, lo: 25, condition: "sunny" },
      { day: "Sun", hi: 37, lo: 26, condition: "sunny" },
    ],
  },
  {
    name: "Kashmir",
    country: "IN",
    condition: "cloudy",
    temp: 22,
    feelsLike: 21,
    hi: 26,
    lo: 14,
    humidity: 55,
    wind: 8,
    aqi: 35,
    hourly: [
      { time: "Now", temp: 22, condition: "cloudy" },
      { time: "1PM", temp: 24, condition: "sunny" },
      { time: "2PM", temp: 25, condition: "sunny" },
      { time: "3PM", temp: 23, condition: "cloudy" },
      { time: "4PM", temp: 20, condition: "rainy" },
    ],
    daily: [
      { day: "Today", hi: 26, lo: 14, condition: "cloudy" },
      { day: "Wed", hi: 25, lo: 14, condition: "sunny" },
      { day: "Thu", hi: 24, lo: 13, condition: "rainy" },
      { day: "Fri", hi: 23, lo: 13, condition: "cloudy" },
      { day: "Sat", hi: 25, lo: 14, condition: "sunny" },
      { day: "Sun", hi: 26, lo: 15, condition: "cloudy" },
    ],
  },
];

function seededRandom(seed) {
  const x = Math.sin(seed * 999) * 10000;
  return x - Math.floor(x);
}

function conditionLabel(condition) {
  const labels = {
    sunny: "Clear & sunny",
    rainy: "Rain showers",
    cloudy: "Overcast",
    snowy: "Snow flurries",
    stormy: "Thunderstorms",
  };
  return labels[condition] || condition;
}

/* ---------- 2. AQI helpers ---------- */

function aqiInfo(aqi) {
  if (aqi <= 50) return { label: "Good", color: "#6fae5c" };
  if (aqi <= 100) return { label: "Moderate", color: "#d3ab3a" };
  if (aqi <= 150) return { label: "Unhealthy for sensitive groups", color: "#dd8a3e" };
  if (aqi <= 200) return { label: "Unhealthy", color: "#cf5b4e" };
  if (aqi <= 300) return { label: "Very unhealthy", color: "#9c5cb0" };
  return { label: "Hazardous", color: "#7a3b42" };
}

/* ---------- 3. Outfit suggestions ---------- */

function getOutfit(condition, temp) {
  if (condition === "snowy" || temp <= 5) {
    return {
      headline: "Bundle up, it's biting cold",
      items: [
        "Insulated winter coat or heavy layers",
        "Thermal base layer",
        "Gloves, beanie & a scarf",
        "Waterproof snow boots",
      ],
    };
  }
  if (condition === "stormy") {
    return {
      headline: "Stormy out there, stay covered",
      items: [
        "Waterproof jacket, not just an umbrella (wind will fight you)",
        "Quick-dry clothing",
        "Grippy, closed-toe shoes",
        "Keep electronics in a waterproof pouch",
      ],
    };
  }
  if (condition === "rainy") {
    return {
      headline: "Pack for the rain",
      items: [
        "Light waterproof jacket or raincoat",
        "Umbrella",
        "Water-resistant shoes or sandals",
        temp >= 24 ? "Breathable fabrics underneath" : "A light layer for the damp chill",
      ],
    };
  }
  if (condition === "cloudy") {
    return {
      headline: "Mild and overcast",
      items: [
        temp >= 22 ? "T-shirt with a light layer on top" : "Sweater or light jacket",
        "Comfortable walking shoes",
        "Carry a compact layer in case it clears up or cools down",
      ],
    };
  }
  // sunny
  if (temp >= 32) {
    return {
      headline: "Hot and sunny, dress light",
      items: [
        "Loose, breathable cotton or linen",
        "Sunglasses & a cap or hat",
        "Sunscreen",
        "Sandals or breathable shoes",
        "Carry water",
      ],
    };
  }
  if (temp >= 20) {
    return {
      headline: "Warm and clear",
      items: ["Light layers", "Sunglasses", "Comfortable everyday shoes"],
    };
  }
  return {
    headline: "Sunny but cool",
    items: ["A light jacket or sweater", "Sunglasses", "Closed-toe shoes"],
  };
}

/* ---------- 4. Scene pieces ---------- */

function Flower({ left, size, delay, hue }) {
  const petalAngles = [0, 60, 120, 180, 240, 300];
  return (
    <div
      className="flower"
      style={{ left: `${left}%`, animationDelay: `${delay}s` }}
    >
      <div className="flower-stem" />
      <div
        className="flower-head"
        style={{ width: size, height: size, animationDelay: `${delay}s` }}
      >
        {petalAngles.map((deg) => (
          <span
            key={deg}
            className="petal"
            style={{
              background: `hsl(${hue} 72% 66%)`,
              transform: `rotate(${deg}deg) translateY(-55%)`,
            }}
          />
        ))}
        <span className="flower-center" />
      </div>
    </div>
  );
}

function Raindrop({ left, duration, delay }) {
  return (
    <span
      className="raindrop"
      style={{
        left: `${left}%`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

function Snowflake({ left, size, duration, delay }) {
  return (
    <span
      className="snowflake"
      style={{
        left: `${left}%`,
        width: size,
        height: size,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

function CloudShape({ top, scale, duration, delay, tone }) {
  return (
    <div
      className="cloud"
      style={{
        top: `${top}%`,
        transform: `scale(${scale})`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        opacity: tone,
      }}
    >
      <span className="cloud-lobe cloud-lobe-a" />
      <span className="cloud-lobe cloud-lobe-b" />
      <span className="cloud-lobe cloud-lobe-c" />
    </div>
  );
}

function Bolt({ left, delay }) {
  return (
    <svg
      className="bolt"
      style={{ left: `${left}%`, animationDelay: `${delay}s` }}
      viewBox="0 0 24 24"
      width="40"
      height="60"
    >
      <polygon points="14,0 3,14 10,14 8,24 21,9 13,9" fill="var(--accent)" />
    </svg>
  );
}

/* ---------- 5. Scene switcher ---------- */

function WeatherScene({ condition }) {
  const flowers = useMemo(
    () =>
      Array.from({ length: 7 }).map((_, i) => ({
        left: 6 + seededRandom(i + 1) * 88,
        size: 30 + seededRandom(i + 20) * 26,
        delay: seededRandom(i + 40) * 2,
        hue: 330 + seededRandom(i + 60) * 60,
      })),
    [condition]
  );

  const raindrops = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        left: seededRandom(i + 1) * 100,
        duration: 0.6 + seededRandom(i + 30) * 0.7,
        delay: seededRandom(i + 70) * 2,
      })),
    [condition]
  );

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 34 }).map((_, i) => ({
        left: seededRandom(i + 1) * 100,
        size: 4 + seededRandom(i + 30) * 7,
        duration: 6 + seededRandom(i + 60) * 6,
        delay: seededRandom(i + 90) * 5,
      })),
    [condition]
  );

  const clouds = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, i) => ({
        top: 8 + seededRandom(i + 1) * 55,
        scale: 0.7 + seededRandom(i + 20) * 0.9,
        duration: 30 + seededRandom(i + 40) * 30,
        delay: -seededRandom(i + 60) * 30,
        tone: 0.45 + seededRandom(i + 80) * 0.4,
      })),
    [condition]
  );

  const bolts = useMemo(
    () =>
      Array.from({ length: 2 }).map((_, i) => ({
        left: 30 + seededRandom(i + 1) * 40,
        delay: seededRandom(i + 10) * 3,
      })),
    [condition]
  );

  if (condition === "sunny") {
    return (
      <div className="scene scene-sunny">
        <div className="sun" />
        {flowers.map((f, i) => (
          <Flower key={i} {...f} />
        ))}
        <div className="ground ground-sunny" />
      </div>
    );
  }

  if (condition === "rainy") {
    return (
      <div className="scene scene-rainy">
        {clouds.slice(0, 3).map((c, i) => (
          <CloudShape key={i} {...c} />
        ))}
        {raindrops.map((r, i) => (
          <Raindrop key={i} {...r} />
        ))}
        <div className="ground ground-wet">
          <span className="ripple" />
          <span className="ripple ripple-b" />
          <span className="ripple ripple-c" />
        </div>
      </div>
    );
  }

  if (condition === "cloudy") {
    return (
      <div className="scene scene-cloudy">
        {clouds.map((c, i) => (
          <CloudShape key={i} {...c} />
        ))}
        <div className="ground ground-cloudy" />
      </div>
    );
  }

  if (condition === "snowy") {
    return (
      <div className="scene scene-snowy">
        {clouds.slice(0, 3).map((c, i) => (
          <CloudShape key={i} {...c} />
        ))}
        {snowflakes.map((s, i) => (
          <Snowflake key={i} {...s} />
        ))}
        <div className="ground ground-snowy" />
      </div>
    );
  }

  // stormy
  return (
    <div className="scene scene-stormy">
      {clouds.map((c, i) => (
        <CloudShape key={i} {...c} tone={0.9} />
      ))}
      {raindrops.slice(0, 26).map((r, i) => (
        <Raindrop key={i} {...r} />
      ))}
      {bolts.map((b, i) => (
        <Bolt key={i} {...b} />
      ))}
      <div className="ground ground-storm" />
    </div>
  );
}

/* ---------- 6. Mini icons for the hourly / daily lists ---------- */

function MiniIcon({ condition }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24" };
  if (condition === "sunny") {
    return (
      <svg {...common} className="mini-icon">
        <circle cx="12" cy="12" r="4.5" fill="var(--accent)" />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="12"
            y1="2"
            x2="12"
            y2="5"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
            transform={`rotate(${deg} 12 12)`}
          />
        ))}
      </svg>
    );
  }
  if (condition === "rainy" || condition === "stormy") {
    return (
      <svg {...common} className="mini-icon">
        <path
          d="M6 10a4 4 0 0 1 1-7.9A5 5 0 0 1 17 4a4 4 0 0 1 1 8H6z"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        {[7, 12, 17].map((x) => (
          <line
            key={x}
            x1={x}
            y1="13"
            x2={x - 2}
            y2="20"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );
  }
  if (condition === "snowy") {
    return (
      <svg {...common} className="mini-icon">
        {[[8, 9], [15, 11], [10, 16]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="var(--accent)" />
        ))}
      </svg>
    );
  }
  // cloudy
  return (
    <svg {...common} className="mini-icon">
      <path
        d="M6 15a4 4 0 0 1 1-7.9A5 5 0 0 1 17 9a4 4 0 0 1 1 8H6z"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/* ---------- 7. New: AQI badge ---------- */

function AQICard({ aqi }) {
  const info = aqiInfo(aqi);
  return (
    <div className="aqi-card">
      <h2 className="section-title">Air quality</h2>
      <div className="aqi-row">
        <div className="aqi-dot" style={{ background: info.color }} />
        <div className="aqi-text">
          <span className="aqi-value">{aqi}</span>
          <span className="aqi-label">{info.label}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 8. New: 6-day outlook ---------- */

function DailyForecast({ days }) {
  return (
    <div className="daily-card">
      <h2 className="section-title">Next few days</h2>
      <div className="daily-list">
        {days.map((d, i) => (
          <div className="day" key={i}>
            <span className="day-name">{d.day}</span>
            <MiniIcon condition={d.condition} />
            <span className="day-temps">
              <span className="day-hi">{d.hi}&deg;</span>
              <span className="day-lo">{d.lo}&deg;</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 9. New: outfit recommendation ---------- */

function OutfitCard({ condition, temp }) {
  const outfit = useMemo(() => getOutfit(condition, temp), [condition, temp]);
  return (
    <div className="outfit-card">
      <h2 className="section-title">What to wear</h2>
      <p className="outfit-headline">{outfit.headline}</p>
      <ul className="outfit-list">
        {outfit.items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- 10. Main component ---------- */

export default function WeatherApp() {
  const [activeCity, setActiveCity] = useState(0);
  const city = CITIES[activeCity];

  return (
    <div className="app" data-condition={city.condition}>
      <style>{CSS}</style>

      <header className="topbar">
        <div className="wordmark">
          <span className="wordmark-main">Weatherfield</span>
          <span className="wordmark-sub">a field guide to today&rsquo;s sky</span>
        </div>
        <nav className="city-chips" aria-label="Choose a city">
          {CITIES.map((c, i) => (
            <button
              key={c.name}
              type="button"
              className={"chip" + (i === activeCity ? " chip-active" : "")}
              onClick={() => setActiveCity(i)}
            >
              {c.name}
            </button>
          ))}
        </nav>
      </header>

      <main className="layout">
        <section className="stage" aria-hidden="true">
          <WeatherScene condition={city.condition} />
          <div className="stage-caption">
            <span className="stage-condition">{conditionLabel(city.condition)}</span>
            <span className="stage-place">
              {city.name}, {city.country}
            </span>
          </div>
        </section>

        <aside className="panel">
          <div className="current-card">
            <div className="temp-row">
              <span className="temp-main">{city.temp}</span>
              <span className="temp-unit">&deg;C</span>
            </div>
            <p className="feels-like">feels like {city.feelsLike}&deg;</p>

            <div className="stat-grid">
              <div className="stat">
                <span className="stat-label">High</span>
                <span className="stat-value">{city.hi}&deg;</span>
              </div>
              <div className="stat">
                <span className="stat-label">Low</span>
                <span className="stat-value">{city.lo}&deg;</span>
              </div>
              <div className="stat">
                <span className="stat-label">Humidity</span>
                <span className="stat-value">{city.humidity}%</span>
              </div>
              <div className="stat">
                <span className="stat-label">Wind</span>
                <span className="stat-value">{city.wind} km/h</span>
              </div>
            </div>
          </div>

          <div className="hourly-card">
            <h2 className="section-title">Next hours</h2>
            <div className="hourly-list">
              {city.hourly.map((h, i) => (
                <div className="hour" key={i}>
                  <span className="hour-time">{h.time}</span>
                  <MiniIcon condition={h.condition} />
                  <span className="hour-temp">{h.temp}&deg;</span>
                </div>
              ))}
            </div>
          </div>

          <DailyForecast days={city.daily} />

          <AQICard aqi={city.aqi} />

          <OutfitCard condition={city.condition} temp={city.temp} />
        </aside>
      </main>
    </div>
  );
}

/* ---------- 11. Styles ---------- */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;1,500&family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@300;500&display=swap');

.app {
  --sunny-a: #fff3d6;
  --sunny-b: #ffd8a8;
  --rainy-a: #cfe0ee;
  --rainy-b: #5f7f9c;
  --cloudy-a: #dfe3e8;
  --cloudy-b: #a9b1bc;
  --snowy-a: #eef6fb;
  --snowy-b: #c7e0ef;
  --stormy-a: #241f38;
  --stormy-b: #100d1a;

  --ink: #262319;
  --panel-bg: rgba(255, 255, 255, 0.55);
  --accent: #c9612f;

  position: relative;
  min-height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  font-family: 'Space Grotesk', sans-serif;
  color: var(--ink);
  background: linear-gradient(160deg, var(--sunny-a), var(--sunny-b));
  transition: background 0.9s ease, color 0.5s ease;
  overflow: hidden;
  box-sizing: border-box;
}
.app *, .app *::before, .app *::after { box-sizing: border-box; }

.app[data-condition="sunny"] { background: linear-gradient(160deg, var(--sunny-a), var(--sunny-b)); --accent: #d9647b; }
.app[data-condition="rainy"] { background: linear-gradient(160deg, var(--rainy-a), var(--rainy-b)); --accent: #3d6e93; --ink: #172631; }
.app[data-condition="cloudy"] { background: linear-gradient(160deg, var(--cloudy-a), var(--cloudy-b)); --accent: #626b76; --ink: #23272c; }
.app[data-condition="snowy"] { background: linear-gradient(160deg, var(--snowy-a), var(--snowy-b)); --accent: #4f96bf; --ink: #1c2933; }
.app[data-condition="stormy"] {
  background: linear-gradient(160deg, var(--stormy-a), var(--stormy-b));
  --accent: #f2d95c;
  --ink: #f1eefb;
  --panel-bg: rgba(20, 16, 34, 0.55);
}

/* ---- top bar ---- */
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 14px;
  padding: 28px 36px 10px;
  position: relative;
  z-index: 3;
}
.wordmark { display: flex; flex-direction: column; flex: 0 0 auto; }
.wordmark-main {
  font-family: 'Fraunces', serif;
  font-style: italic;
  font-weight: 600;
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  letter-spacing: 0.01em;
}
.wordmark-sub {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.65;
  margin-top: 2px;
}
.city-chips {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  max-width: 62%;
  overflow-x: auto;
  padding-bottom: 6px;
  scrollbar-width: thin;
}
.city-chips::-webkit-scrollbar { height: 5px; }
.city-chips::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--ink) 30%, transparent);
  border-radius: 999px;
}
.chip {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.78rem;
  letter-spacing: 0.03em;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--ink) 25%, transparent);
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  white-space: nowrap;
  flex: 0 0 auto;
  transition: background 0.2s ease, transform 0.2s ease;
}
.chip:hover { transform: translateY(-1px); }
.chip:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.chip-active { background: var(--ink); color: var(--panel-bg); border-color: var(--ink); }

/* ---- layout ---- */
.layout {
  flex: 1;
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  min-height: 0;
}

/* ---- stage (animated scene) ---- */
.stage {
  position: relative;
  overflow: hidden;
  min-height: 320px;
  display: flex;
  align-items: flex-end;
}
.stage-caption {
  position: relative;
  z-index: 4;
  display: flex;
  flex-direction: column;
  padding: 0 36px 36px;
}
.stage-condition {
  font-family: 'Fraunces', serif;
  font-weight: 500;
  font-size: clamp(2rem, 4.4vw, 3.4rem);
  line-height: 1.05;
}
.stage-place {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  opacity: 0.75;
  margin-top: 6px;
}

.scene { position: absolute; inset: 0; }

/* ground strip shared by every scene */
.ground { position: absolute; left: 0; right: 0; bottom: 0; height: 70px; }
.ground-sunny { background: linear-gradient(180deg, transparent, rgba(106, 143, 86, 0.45)); }
.ground-wet { background: linear-gradient(180deg, transparent, rgba(40, 63, 84, 0.5)); overflow: hidden; }
.ground-cloudy { background: linear-gradient(180deg, transparent, rgba(70, 78, 88, 0.3)); }
.ground-snowy { background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.85)); }
.ground-storm { background: linear-gradient(180deg, transparent, rgba(10, 8, 20, 0.7)); }

/* ---- sunny: sun + flower field ---- */
.sun {
  position: absolute;
  top: 12%;
  right: 12%;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #fff3c4, #f2a94c 70%);
  box-shadow: 0 0 70px 20px rgba(242, 169, 76, 0.45);
}
.flower { position: absolute; bottom: 4px; }
.flower-stem {
  width: 3px;
  height: 46px;
  margin: 0 auto;
  background: #5c8a52;
  border-radius: 2px;
}
.flower-head {
  position: relative;
  margin-top: -8px;
  animation: sway 3.4s ease-in-out infinite;
  transform-origin: bottom center;
}
.petal {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 46%;
  height: 66%;
  margin-left: -23%;
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  transform-origin: 50% 100%;
}
.flower-center {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 28%;
  height: 28%;
  margin: -14% 0 0 -14%;
  border-radius: 50%;
  background: #f4c94f;
}

/* ---- rain ---- */
.raindrop {
  position: absolute;
  top: -8%;
  width: 2px;
  height: 22px;
  background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--accent) 70%, white));
  animation: fall linear infinite;
}
.ripple {
  position: absolute;
  bottom: 6px;
  left: 20%;
  width: 26px;
  height: 26px;
  border: 1.5px solid rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  animation: ripple 2.4s ease-out infinite;
}
.ripple-b { left: 52%; animation-delay: 0.8s; }
.ripple-c { left: 76%; animation-delay: 1.5s; }

/* ---- clouds (used by cloudy / rainy / snowy / stormy) ---- */
.cloud { position: absolute; left: -30%; width: 160px; height: 60px; animation: drift linear infinite; }
.cloud-lobe { position: absolute; bottom: 0; border-radius: 50%; background: #fff; }
.cloud-lobe-a { width: 70px; height: 70px; left: 0; }
.cloud-lobe-b { width: 90px; height: 90px; left: 45px; bottom: -6px; }
.cloud-lobe-c { width: 60px; height: 60px; left: 110px; }

/* ---- snow ---- */
.snowflake {
  position: absolute;
  top: -6%;
  border-radius: 50%;
  background: #ffffff;
  animation: fall linear infinite, drizzleSway 3s ease-in-out infinite;
}

/* ---- storm ---- */
.bolt { position: absolute; top: 30%; animation: flash 2.6s ease-in-out infinite; }

/* ---- keyframes ---- */
@keyframes sway { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
@keyframes fall { 0% { transform: translateY(-10%); } 100% { transform: translateY(680%); } }
@keyframes drift { 0% { transform: translateX(0); } 100% { transform: translateX(160vw); } }
@keyframes ripple { 0% { transform: scale(0.2); opacity: 0.6; } 100% { transform: scale(1.6); opacity: 0; } }
@keyframes flash { 0%, 88%, 100% { opacity: 0; } 90%, 93% { opacity: 1; } }
@keyframes drizzleSway { 0%, 100% { margin-left: 0; } 50% { margin-left: 10px; } }

/* ---- side panel ---- */
.panel {
  background: var(--panel-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  padding: 32px 30px 40px;
  display: flex;
  flex-direction: column;
  gap: 26px;
  overflow-y: auto;
  position: relative;
  z-index: 2;
}
.current-card { display: flex; flex-direction: column; }
.temp-row { display: flex; align-items: flex-start; gap: 6px; }
.temp-main {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 300;
  font-size: clamp(3.6rem, 7vw, 5.2rem);
  line-height: 0.9;
}
.temp-unit {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.3rem;
  margin-top: 10px;
  opacity: 0.7;
}
.feels-like {
  font-size: 0.85rem;
  opacity: 0.7;
  margin: 6px 0 20px;
}
.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 20px;
}
.stat { display: flex; flex-direction: column; gap: 2px; }
.stat-label {
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.6;
}
.stat-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.3rem;
}

/* shared section heading used by hourly / daily / aqi / outfit cards */
.section-title {
  font-family: 'Fraunces', serif;
  font-weight: 500;
  font-style: italic;
  font-size: 1.3rem;
  margin: 0 0 14px;
  padding-top: 16px;
  border-top: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
}

.hourly-list { display: flex; flex-direction: column; gap: 10px; }
.hour {
  display: grid;
  grid-template-columns: 46px 24px 1fr;
  align-items: center;
  gap: 10px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
}
.hour-time { opacity: 0.75; }
.hour-temp { text-align: right; }
.mini-icon { display: block; }

/* ---- daily / 6-day outlook ---- */
.daily-list { display: flex; flex-direction: column; gap: 10px; }
.day {
  display: grid;
  grid-template-columns: 56px 24px 1fr;
  align-items: center;
  gap: 10px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
}
.day-name { opacity: 0.75; }
.day-temps { display: flex; justify-content: flex-end; gap: 10px; }
.day-hi { font-weight: 500; }
.day-lo { opacity: 0.6; }

/* ---- AQI ---- */
.aqi-row { display: flex; align-items: center; gap: 14px; }
.aqi-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex: 0 0 auto;
  box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 12%, transparent);
}
.aqi-text { display: flex; flex-direction: column; }
.aqi-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.6rem;
  line-height: 1.1;
}
.aqi-label {
  font-size: 0.78rem;
  opacity: 0.75;
  margin-top: 2px;
}

/* ---- outfit suggestions ---- */
.outfit-headline {
  font-size: 0.92rem;
  margin: 0 0 12px;
  opacity: 0.85;
}
.outfit-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.85rem;
  line-height: 1.4;
}
.outfit-list li { opacity: 0.9; }

/* ---- responsive ---- */
@media (max-width: 860px) {
  .layout { grid-template-columns: 1fr; }
  .stage { min-height: 240px; }
  .topbar { padding: 22px 20px 8px; }
  .city-chips { max-width: 100%; }
  .stage-caption { padding: 0 20px 24px; }
  .panel { padding: 26px 20px 36px; max-height: none; overflow-y: visible; }
}

@media (max-width: 480px) {
  .stat-grid { grid-template-columns: 1fr 1fr; gap: 12px 16px; }
  .temp-main { font-size: 3.4rem; }
  .wordmark-main { font-size: 1.5rem; }
}

/* ---- reduced motion ---- */
@media (prefers-reduced-motion: reduce) {
  .flower-head, .raindrop, .snowflake, .cloud, .bolt, .ripple {
    animation: none !important;
  }
}
`;