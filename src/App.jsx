import { useState, useEffect } from 'react'

const WMO_CODES = {
  0: { label: 'Ясно', icon: '☀️' },
  1: { label: 'В основном ясно', icon: '🌤️' },
  2: { label: 'Переменная облачность', icon: '⛅' },
  3: { label: 'Пасмурно', icon: '☁️' },
  45: { label: 'Туман', icon: '🌫️' },
  48: { label: 'Изморозь', icon: '🌫️' },
  51: { label: 'Лёгкая морось', icon: '🌦️' },
  53: { label: 'Морось', icon: '🌦️' },
  55: { label: 'Сильная морось', icon: '🌧️' },
  61: { label: 'Лёгкий дождь', icon: '🌧️' },
  63: { label: 'Дождь', icon: '🌧️' },
  65: { label: 'Сильный дождь', icon: '🌧️' },
  71: { label: 'Лёгкий снег', icon: '🌨️' },
  73: { label: 'Снег', icon: '❄️' },
  75: { label: 'Сильный снег', icon: '❄️' },
  80: { label: 'Ливень', icon: '⛈️' },
  95: { label: 'Гроза', icon: '⛈️' },
  96: { label: 'Гроза с градом', icon: '⛈️' },
}

const DAYS_RU = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
const MONTHS_RU = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']

function getWeatherInfo(code) {
  return WMO_CODES[code] || { label: 'Неизвестно', icon: '🌡️' }
}

function WindDirection({ deg }) {
  const dirs = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ']
  return dirs[Math.round(deg / 45) % 8]
}

export default function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?' +
          'latitude=41.2995&longitude=69.2401' +
          '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,' +
          'wind_speed_10m,wind_direction_10m,surface_pressure,visibility,uv_index,precipitation' +
          '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,uv_index_max' +
          '&hourly=temperature_2m,precipitation_probability' +
          '&timezone=Asia%2FTashkent&forecast_days=7'
        )
        if (!res.ok) throw new Error('Ошибка сети')
        const data = await res.json()
        setWeather(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    fetchWeather()
    const interval = setInterval(fetchWeather, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const isDaytime = time.getHours() >= 6 && time.getHours() < 20

  const bgGradient = isDaytime
    ? 'linear-gradient(160deg, #1a6fa8 0%, #3a9fd9 40%, #f5c842 100%)'
    : 'linear-gradient(160deg, #0a1628 0%, #1a3a5c 50%, #2a1a4a 100%)'

  const timeStr = time.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const dateStr = `${DAYS_RU[time.getDay()]}, ${time.getDate()} ${MONTHS_RU[time.getMonth()]} ${time.getFullYear()}`

  if (loading) return (
    <div style={{ minHeight: '100vh', background: bgGradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={styles.loadingBox}>
        <div style={styles.spinner} />
        <p style={{ color: '#fff', fontFamily: 'DM Sans', marginTop: 16, opacity: 0.8 }}>Загрузка погоды...</p>
      </div>
    </div>
  )

  if (error) return (
    <div style={{ minHeight: '100vh', background: bgGradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={styles.errorBox}>
        <p style={{ fontSize: 48 }}>⚠️</p>
        <p style={{ color: '#fff', marginTop: 12 }}>Ошибка: {error}</p>
      </div>
    </div>
  )

  const c = weather.current
  const d = weather.daily
  const wInfo = getWeatherInfo(c.weather_code)

  // Get current hour index for hourly data
  const nowHour = time.getHours()
  const hourlySlice = weather.hourly.time.slice(nowHour, nowHour + 12)
  const hourlyTemps = weather.hourly.temperature_2m.slice(nowHour, nowHour + 12)
  const hourlyRain = weather.hourly.precipitation_probability.slice(nowHour, nowHour + 12)

  return (
    <div style={{ minHeight: '100vh', background: bgGradient, padding: '0', position: 'relative', overflow: 'hidden' }}>
      {/* Background decor */}
      <div style={styles.bgCircle1} />
      <div style={styles.bgCircle2} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.city}>Ташкент</h1>
            <p style={styles.country}>Узбекистан · 41.30°N 69.24°E</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={styles.clock}>{timeStr}</div>
            <div style={styles.date}>{dateStr}</div>
          </div>
        </div>

        {/* Main card */}
        <div style={styles.mainCard}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={styles.weatherIcon}>{wInfo.icon}</div>
              <div style={styles.temp}>{Math.round(c.temperature_2m)}°</div>
              <div style={styles.condition}>{wInfo.label}</div>
              <div style={styles.feelsLike}>Ощущается как {Math.round(c.apparent_temperature)}°C</div>
            </div>
            <div style={styles.statsGrid}>
              <StatBox icon="💧" label="Влажность" value={`${c.relative_humidity_2m}%`} />
              <StatBox icon="💨" label="Ветер" value={`${Math.round(c.wind_speed_10m)} км/ч`} sub={<WindDirection deg={c.wind_direction_10m} />} />
              <StatBox icon="🔽" label="Давление" value={`${Math.round(c.surface_pressure)} гПа`} />
              <StatBox icon="☀️" label="УФ-индекс" value={c.uv_index} sub={c.uv_index >= 8 ? 'Очень высокий' : c.uv_index >= 5 ? 'Высокий' : 'Умеренный'} />
              <StatBox icon="👁️" label="Видимость" value={`${(c.visibility / 1000).toFixed(0)} км`} />
              <StatBox icon="🌧️" label="Осадки" value={`${c.precipitation} мм`} />
            </div>
          </div>
        </div>

        {/* Hourly */}
        <div style={styles.sectionTitle}>Почасовой прогноз</div>
        <div style={styles.hourlyRow}>
          {hourlySlice.map((t, i) => {
            const hour = new Date(t).getHours()
            return (
              <div key={i} style={{ ...styles.hourCard, ...(i === 0 ? styles.hourCardActive : {}) }}>
                <div style={styles.hourLabel}>{i === 0 ? 'Сейчас' : `${hour}:00`}</div>
                <div style={styles.hourTemp}>{Math.round(hourlyTemps[i])}°</div>
                <div style={styles.hourRain}>🌧 {hourlyRain[i]}%</div>
              </div>
            )
          })}
        </div>

        {/* 7-day forecast */}
        <div style={styles.sectionTitle}>Прогноз на 7 дней</div>
        <div style={styles.dailyGrid}>
          {d.time.map((dateStr, i) => {
            const dt = new Date(dateStr)
            const dayInfo = getWeatherInfo(d.weather_code[i])
            return (
              <div key={i} style={{ ...styles.dayCard, ...(i === 0 ? styles.dayCardActive : {}) }}>
                <div style={styles.dayName}>{i === 0 ? 'Сегодня' : DAYS_RU[dt.getDay()]}</div>
                <div style={styles.dayIcon}>{dayInfo.icon}</div>
                <div style={styles.dayLabel}>{dayInfo.label}</div>
                <div style={styles.dayTemps}>
                  <span style={styles.dayMax}>{Math.round(d.temperature_2m_max[i])}°</span>
                  <span style={styles.dayMin}>{Math.round(d.temperature_2m_min[i])}°</span>
                </div>
                <div style={styles.dayRain}>💧 {d.precipitation_sum[i].toFixed(1)} мм</div>
              </div>
            )
          })}
        </div>

        <div style={styles.footer}>
          Данные: Open-Meteo · Обновлено: {time.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  )
}

function StatBox({ icon, label, value, sub }) {
  return (
    <div style={styles.statBox}>
      <span style={styles.statIcon}>{icon}</span>
      <div>
        <div style={styles.statLabel}>{label}</div>
        <div style={styles.statValue}>{value}</div>
        {sub && <div style={styles.statSub}>{sub}</div>}
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 900,
    margin: '0 auto',
    padding: '32px 20px',
    position: 'relative',
    zIndex: 1,
  },
  bgCircle1: {
    position: 'fixed', top: -120, right: -120,
    width: 400, height: 400, borderRadius: '50%',
    background: 'rgba(255,255,255,0.04)',
    pointerEvents: 'none',
  },
  bgCircle2: {
    position: 'fixed', bottom: -80, left: -80,
    width: 300, height: 300, borderRadius: '50%',
    background: 'rgba(255,200,100,0.06)',
    pointerEvents: 'none',
  },
  header: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12,
  },
  city: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 'clamp(2rem, 5vw, 3.2rem)',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-1px',
    lineHeight: 1,
  },
  country: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    marginTop: 4,
    fontFamily: 'DM Sans',
    letterSpacing: '0.5px',
  },
  clock: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 'clamp(1.4rem, 3vw, 2rem)',
    color: '#fff',
    fontWeight: 700,
    textAlign: 'right',
  },
  date: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    textAlign: 'right',
    marginTop: 2,
  },
  mainCard: {
    background: 'rgba(255,255,255,0.12)',
    backdropFilter: 'blur(20px)',
    borderRadius: 24,
    padding: '28px 32px',
    border: '1px solid rgba(255,255,255,0.2)',
    marginBottom: 24,
    boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
  },
  weatherIcon: { fontSize: 56, lineHeight: 1, marginBottom: 8 },
  temp: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 'clamp(4rem, 10vw, 7rem)',
    fontWeight: 800,
    color: '#fff',
    lineHeight: 1,
    letterSpacing: '-4px',
  },
  condition: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 22,
    color: '#fff',
    fontWeight: 700,
    marginTop: 4,
  },
  feelsLike: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 14,
    marginTop: 4,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 10,
    minWidth: 220,
  },
  statBox: {
    background: 'rgba(255,255,255,0.1)',
    borderRadius: 14,
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    border: '1px solid rgba(255,255,255,0.1)',
  },
  statIcon: { fontSize: 20 },
  statLabel: { color: 'rgba(255,255,255,0.55)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.5px' },
  statValue: { color: '#fff', fontSize: 15, fontWeight: 600, fontFamily: 'Syne, sans-serif' },
  statSub: { color: 'rgba(255,255,255,0.5)', fontSize: 10 },
  sectionTitle: {
    fontFamily: 'Syne, sans-serif',
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '2px',
    marginBottom: 10,
    marginTop: 4,
  },
  hourlyRow: {
    display: 'flex',
    gap: 8,
    overflowX: 'auto',
    paddingBottom: 8,
    marginBottom: 24,
    scrollbarWidth: 'none',
  },
  hourCard: {
    background: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    padding: '12px 14px',
    textAlign: 'center',
    minWidth: 72,
    border: '1px solid rgba(255,255,255,0.1)',
    flexShrink: 0,
  },
  hourCardActive: {
    background: 'rgba(255,255,255,0.22)',
    border: '1px solid rgba(255,255,255,0.35)',
  },
  hourLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginBottom: 6 },
  hourTemp: { color: '#fff', fontSize: 18, fontWeight: 700, fontFamily: 'Syne, sans-serif' },
  hourRain: { color: 'rgba(255,255,255,0.5)', fontSize: 10, marginTop: 4 },
  dailyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
    gap: 10,
    marginBottom: 28,
  },
  dayCard: {
    background: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: '16px 12px',
    textAlign: 'center',
    border: '1px solid rgba(255,255,255,0.1)',
    transition: 'background 0.2s',
  },
  dayCardActive: {
    background: 'rgba(255,200,80,0.2)',
    border: '1px solid rgba(255,200,80,0.3)',
  },
  dayName: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' },
  dayIcon: { fontSize: 28, marginBottom: 6 },
  dayLabel: { color: 'rgba(255,255,255,0.55)', fontSize: 10, marginBottom: 8 },
  dayTemps: { display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 4 },
  dayMax: { color: '#fff', fontWeight: 700, fontSize: 15, fontFamily: 'Syne, sans-serif' },
  dayMin: { color: 'rgba(255,255,255,0.45)', fontSize: 14 },
  dayRain: { color: 'rgba(255,255,255,0.45)', fontSize: 10, marginTop: 4 },
  footer: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.3)',
    fontSize: 11,
    letterSpacing: '0.5px',
    paddingBottom: 16,
  },
  loadingBox: { textAlign: 'center' },
  spinner: {
    width: 40, height: 40,
    border: '3px solid rgba(255,255,255,0.2)',
    borderTop: '3px solid #fff',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    margin: '0 auto',
  },
  errorBox: {
    background: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 32,
    textAlign: 'center',
  },
}
