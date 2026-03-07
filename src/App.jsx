import { useState, useEffect, useCallback } from 'react'
import './App.css'

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸', region: 'Americas' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', region: 'Europe' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧', region: 'Europe' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', region: 'Asia' },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', region: 'Europe' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', region: 'Americas' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', region: 'Oceania' },
  { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿', region: 'Oceania' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', region: 'Asia' },
  { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰', region: 'Asia' },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬', region: 'Asia' },
  { code: 'SEK', name: 'Swedish Krona', flag: '🇸🇪', region: 'Europe' },
  { code: 'NOK', name: 'Norwegian Krone', flag: '🇳🇴', region: 'Europe' },
  { code: 'DKK', name: 'Danish Krone', flag: '🇩🇰', region: 'Europe' },
  { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽', region: 'Americas' },
  { code: 'BRL', name: 'Brazilian Real', flag: '🇧🇷', region: 'Americas' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳', region: 'Asia' },
  { code: 'RUB', name: 'Russian Ruble', flag: '🇷🇺', region: 'Europe' },
  { code: 'ZAR', name: 'South African Rand', flag: '🇿🇦', region: 'Africa' },
  { code: 'TRY', name: 'Turkish Lira', flag: '🇹🇷', region: 'Europe' },
  { code: 'KRW', name: 'South Korean Won', flag: '🇰🇷', region: 'Asia' },
  { code: 'IDR', name: 'Indonesian Rupiah', flag: '🇮🇩', region: 'Asia' },
  { code: 'THB', name: 'Thai Baht', flag: '🇹🇭', region: 'Asia' },
  { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾', region: 'Asia' },
  { code: 'PHP', name: 'Philippine Peso', flag: '🇵🇭', region: 'Asia' },
  { code: 'PLN', name: 'Polish Zloty', flag: '🇵🇱', region: 'Europe' },
  { code: 'CZK', name: 'Czech Koruna', flag: '🇨🇿', region: 'Europe' },
  { code: 'HUF', name: 'Hungarian Forint', flag: '🇭🇺', region: 'Europe' },
  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪', region: 'Middle East' },
  { code: 'SAR', name: 'Saudi Riyal', flag: '🇸🇦', region: 'Middle East' },
  { code: 'ILS', name: 'Israeli Shekel', flag: '🇮🇱', region: 'Middle East' },
  { code: 'EGP', name: 'Egyptian Pound', flag: '🇪🇬', region: 'Africa' },
  { code: 'NGN', name: 'Nigerian Naira', flag: '🇳🇬', region: 'Africa' },
  { code: 'KES', name: 'Kenyan Shilling', flag: '🇰🇪', region: 'Africa' },
  { code: 'PKR', name: 'Pakistani Rupee', flag: '🇵🇰', region: 'Asia' },
  { code: 'BDT', name: 'Bangladeshi Taka', flag: '🇧🇩', region: 'Asia' },
  { code: 'VND', name: 'Vietnamese Dong', flag: '🇻🇳', region: 'Asia' },
  { code: 'UZS', name: 'Uzbek Som', flag: '🇺🇿', region: 'Asia' },
  { code: 'UAH', name: 'Ukrainian Hryvnia', flag: '🇺🇦', region: 'Europe' },
  { code: 'CLP', name: 'Chilean Peso', flag: '🇨🇱', region: 'Americas' },
  { code: 'COP', name: 'Colombian Peso', flag: '🇨🇴', region: 'Americas' },
  { code: 'ARS', name: 'Argentine Peso', flag: '🇦🇷', region: 'Americas' },
  { code: 'PEN', name: 'Peruvian Sol', flag: '🇵🇪', region: 'Americas' },
  { code: 'RON', name: 'Romanian Leu', flag: '🇷🇴', region: 'Europe' },
  { code: 'BGN', name: 'Bulgarian Lev', flag: '🇧🇬', region: 'Europe' },
]

const REGIONS = ['All', 'Americas', 'Europe', 'Asia', 'Middle East', 'Africa', 'Oceania']

function formatRate(rate, code) {
  if (!rate) return '—'
  if (code === 'JPY' || code === 'KRW' || code === 'IDR' || code === 'VND' || code === 'UZS' || code === 'HUF' || code === 'CLP' || code === 'COP' || code === 'ARS' || code === 'NGN' || code === 'BDT') {
    return rate.toFixed(2)
  }
  return rate.toFixed(4)
}

function generateMockRates(base) {
  // Approximate real-world rates vs USD
  const usdRates = {
    USD: 1, EUR: 0.9215, GBP: 0.7892, JPY: 149.82, CHF: 0.8821,
    CAD: 1.3542, AUD: 1.5234, NZD: 1.6712, CNY: 7.2341, HKD: 7.8201,
    SGD: 1.3421, SEK: 10.4521, NOK: 10.6234, DKK: 6.8901, MXN: 17.2341,
    BRL: 4.9823, INR: 83.2341, RUB: 91.4521, ZAR: 18.7234, TRY: 32.1823,
    KRW: 1325.42, IDR: 15621.34, THB: 35.2341, MYR: 4.6823, PHP: 56.2341,
    PLN: 4.0234, CZK: 23.1234, HUF: 356.23, AED: 3.6725, SAR: 3.7512,
    ILS: 3.6923, EGP: 30.8923, NGN: 1521.34, KES: 131.23, PKR: 278.42,
    BDT: 110.23, VND: 24823.41, UZS: 12631.23, UAH: 38.2341, CLP: 921.34,
    COP: 3921.34, ARS: 821.34, PEN: 3.7823, RON: 4.5823, BGN: 1.8023,
  }

  const baseRate = usdRates[base] || 1
  const result = {}
  for (const [code, rate] of Object.entries(usdRates)) {
    result[code] = rate / baseRate
  }
  return result
}

function generateChanges() {
  const changes = {}
  CURRENCIES.forEach(c => {
    changes[c.code] = (Math.random() - 0.48) * 2.5
  })
  return changes
}

export default function App() {
  const [baseCurrency, setBaseCurrency] = useState('USD')
  const [rates, setRates] = useState({})
  const [changes, setChanges] = useState({})
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')
  const [sortBy, setSortBy] = useState('name') // name | rate | change
  const [sortDir, setSortDir] = useState('asc')
  const [converterFrom, setConverterFrom] = useState('USD')
  const [converterTo, setConverterTo] = useState('EUR')
  const [converterAmount, setConverterAmount] = useState('1')
  const [flashCodes, setFlashCodes] = useState(new Set())
  const [tickerPaused, setTickerPaused] = useState(false)

  const loadRates = useCallback(() => {
    setLoading(true)
    setTimeout(() => {
      const newRates = generateMockRates(baseCurrency)
      const newChanges = generateChanges()

      // Flash changed cells
      const newFlash = new Set(Object.keys(newRates))
      setFlashCodes(newFlash)
      setTimeout(() => setFlashCodes(new Set()), 600)

      setRates(newRates)
      setChanges(newChanges)
      setLastUpdated(new Date())
      setLoading(false)
    }, 600)
  }, [baseCurrency])

  useEffect(() => {
    loadRates()
    const interval = setInterval(loadRates, 15000)
    return () => clearInterval(interval)
  }, [loadRates])

  const filtered = CURRENCIES.filter(c => {
    if (c.code === baseCurrency) return false
    if (region !== 'All' && c.region !== region) return false
    if (search && !c.code.toLowerCase().includes(search.toLowerCase()) &&
        !c.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  }).sort((a, b) => {
    let valA, valB
    if (sortBy === 'rate') { valA = rates[a.code] || 0; valB = rates[b.code] || 0 }
    else if (sortBy === 'change') { valA = changes[a.code] || 0; valB = changes[b.code] || 0 }
    else { valA = a.code; valB = b.code }
    if (valA < valB) return sortDir === 'asc' ? -1 : 1
    if (valA > valB) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortBy(col); setSortDir('asc') }
  }

  const converterResult = () => {
    const amt = parseFloat(converterAmount)
    if (!amt || !rates[converterFrom] || !rates[converterTo]) return '—'
    const inBase = amt / rates[converterFrom]
    const result = inBase * rates[converterTo]
    return formatRate(result, converterTo)
  }

  // Ticker currencies — major pairs
  const tickerItems = ['EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'CNY', 'SGD', 'HKD', 'KRW', 'INR', 'BRL']
    .filter(c => c !== baseCurrency && rates[c])

  const positiveCount = CURRENCIES.filter(c => (changes[c.code] || 0) > 0).length
  const negativeCount = CURRENCIES.filter(c => (changes[c.code] || 0) < 0).length

  return (
    <div className="app">
      {/* Background grid */}
      <div className="bg-grid" />
      <div className="bg-glow" />

      {/* Header */}
      <header className="header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-bracket">[</span>
            <span className="logo-text">FX</span>
            <span className="logo-sub">TERMINAL</span>
            <span className="logo-bracket">]</span>
          </div>
          <div className="header-meta">
            <span className="status-dot" />
            <span className="status-text">LIVE</span>
            <span className="divider">|</span>
            <span className="update-time">
              {lastUpdated ? `UPDATED ${lastUpdated.toLocaleTimeString()}` : 'LOADING...'}
            </span>
          </div>
        </div>
        <div className="header-right">
          <div className="market-stats">
            <div className="stat up">
              <span className="stat-label">▲ GAINING</span>
              <span className="stat-val">{positiveCount}</span>
            </div>
            <div className="stat down">
              <span className="stat-label">▼ FALLING</span>
              <span className="stat-val">{negativeCount}</span>
            </div>
          </div>
          <button className="refresh-btn" onClick={loadRates} disabled={loading}>
            <span className={`refresh-icon ${loading ? 'spin' : ''}`}>⟳</span>
            {loading ? 'SYNCING' : 'REFRESH'}
          </button>
        </div>
      </header>

      {/* Ticker */}
      <div className="ticker-wrap" onMouseEnter={() => setTickerPaused(true)} onMouseLeave={() => setTickerPaused(false)}>
        <div className="ticker-label">LIVE ▸</div>
        <div className={`ticker-track ${tickerPaused ? 'paused' : ''}`}>
          {[...tickerItems, ...tickerItems].map((code, i) => {
            const change = changes[code] || 0
            const curr = CURRENCIES.find(c => c.code === code)
            return (
              <span key={i} className="ticker-item">
                <span className="ticker-flag">{curr?.flag}</span>
                <span className="ticker-code">{baseCurrency}/{code}</span>
                <span className="ticker-rate">{formatRate(rates[code], code)}</span>
                <span className={`ticker-change ${change >= 0 ? 'up' : 'down'}`}>
                  {change >= 0 ? '▲' : '▼'}{Math.abs(change).toFixed(2)}%
                </span>
              </span>
            )
          })}
        </div>
      </div>

      <main className="main">
        {/* Controls */}
        <div className="controls">
          <div className="base-selector">
            <label className="ctrl-label">BASE CURRENCY</label>
            <div className="select-wrap">
              <select
                className="select"
                value={baseCurrency}
                onChange={e => setBaseCurrency(e.target.value)}
              >
                {CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="search-wrap">
            <label className="ctrl-label">SEARCH</label>
            <div className="input-wrap">
              <span className="search-icon">⌕</span>
              <input
                className="input"
                type="text"
                placeholder="Currency name or code..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="region-filter">
            <label className="ctrl-label">REGION</label>
            <div className="region-pills">
              {REGIONS.map(r => (
                <button
                  key={r}
                  className={`pill ${region === r ? 'active' : ''}`}
                  onClick={() => setRegion(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Converter */}
        <div className="converter">
          <div className="converter-label">
            <span className="section-tag">// CONVERTER</span>
          </div>
          <div className="converter-body">
            <div className="conv-input-wrap">
              <input
                className="conv-input"
                type="number"
                value={converterAmount}
                onChange={e => setConverterAmount(e.target.value)}
                min="0"
              />
              <select className="conv-select" value={converterFrom} onChange={e => setConverterFrom(e.target.value)}>
                {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
              </select>
            </div>
            <div className="conv-arrow">⇄</div>
            <div className="conv-result-wrap">
              <span className="conv-result">{converterResult()}</span>
              <select className="conv-select" value={converterTo} onChange={e => setConverterTo(e.target.value)}>
                {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
              </select>
            </div>
            <div className="conv-rate-info">
              {rates[converterFrom] && rates[converterTo] && (
                <span>1 {converterFrom} = {formatRate(rates[converterTo] / rates[converterFrom], converterTo)} {converterTo}</span>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="table-section">
          <div className="table-header-row">
            <span className="section-tag">// EXCHANGE RATES · {filtered.length} PAIRS · BASE: {baseCurrency}</span>
            <span className="table-count">{loading && <span className="loading-dots">SYNCING<span>...</span></span>}</span>
          </div>

          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th className="th-flag"></th>
                  <th className="th sortable" onClick={() => toggleSort('name')}>
                    CURRENCY {sortBy === 'name' ? (sortDir === 'asc' ? '▲' : '▼') : '⇅'}
                  </th>
                  <th className="th th-region">REGION</th>
                  <th className="th th-right sortable" onClick={() => toggleSort('rate')}>
                    RATE ({baseCurrency}) {sortBy === 'rate' ? (sortDir === 'asc' ? '▲' : '▼') : '⇅'}
                  </th>
                  <th className="th th-right sortable" onClick={() => toggleSort('change')}>
                    24H CHANGE {sortBy === 'change' ? (sortDir === 'asc' ? '▲' : '▼') : '⇅'}
                  </th>
                  <th className="th th-right">SPARKLINE</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((curr, idx) => {
                  const rate = rates[curr.code]
                  const change = changes[curr.code] || 0
                  const isUp = change >= 0
                  const isFlashing = flashCodes.has(curr.code)
                  return (
                    <tr
                      key={curr.code}
                      className={`tr ${isFlashing ? 'flash' : ''}`}
                      style={{ animationDelay: `${idx * 0.02}s` }}
                    >
                      <td className="td td-flag">{curr.flag}</td>
                      <td className="td">
                        <span className="curr-code">{curr.code}</span>
                        <span className="curr-name">{curr.name}</span>
                      </td>
                      <td className="td td-region">
                        <span className="region-badge">{curr.region}</span>
                      </td>
                      <td className="td td-right td-rate">
                        {loading && !rate ? (
                          <span className="skeleton" />
                        ) : (
                          <span className="rate-val">{formatRate(rate, curr.code)}</span>
                        )}
                      </td>
                      <td className="td td-right">
                        <span className={`change-badge ${isUp ? 'up' : 'down'}`}>
                          {isUp ? '▲' : '▼'} {Math.abs(change).toFixed(2)}%
                        </span>
                      </td>
                      <td className="td td-right">
                        <MiniSparkline up={isUp} />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <footer className="footer">
        <span>FX TERMINAL v2.0 · RATES FOR INFORMATIONAL PURPOSES ONLY · © {new Date().getFullYear()}</span>
        <span>POWERED BY OPEN EXCHANGE RATES API</span>
      </footer>
    </div>
  )
}

function MiniSparkline({ up }) {
  const points = Array.from({ length: 8 }, (_, i) => {
    const noise = (Math.random() - 0.5) * 12
    return 20 + (up ? i * 1.5 : -i * 1.5) + noise
  })
  const min = Math.min(...points)
  const max = Math.max(...points)
  const norm = points.map(p => 24 - ((p - min) / (max - min + 0.01)) * 20 + 2)
  const path = norm.map((y, i) => `${i === 0 ? 'M' : 'L'}${i * 10},${y}`).join(' ')
  const color = up ? '#00ff88' : '#ff3a5c'
  return (
    <svg width="70" height="26" viewBox="0 0 70 26" className="sparkline">
      <path d={path} stroke={color} strokeWidth="1.5" fill="none" opacity="0.8" />
      <circle cx={60} cy={norm[6]} r="2" fill={color} />
    </svg>
  )
}
