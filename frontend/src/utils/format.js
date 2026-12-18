
let currentLocale = 'zh-TW'
export function setFormatLocale(locale) {
  currentLocale = locale
}
function isDe() {
  return currentLocale === 'de'
}
function deNum(value, decimals) {
  return value.toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}
const NB = '\u00A0'

export function formatUSDCompact(value, { approx = false } = {}) {
  if (value === null || value === undefined) return '—'
  const prefix = approx ? '≈' : ''
  if (isDe()) {
    const abs = Math.abs(value)
    if (abs >= 1_000_000) return `${prefix}${deNum(value / 1_000_000, 2)}${NB}Mio.${NB}USD`
    if (abs >= 1_000) return `${prefix}${deNum(value / 1_000, 1)}${NB}Tsd.${NB}USD`
    return `${prefix}${deNum(value, 0)}${NB}USD`
  }
  const abs = Math.abs(value)
  if (abs >= 1_000_000) return `${prefix}$${(value / 1_000_000).toFixed(2)}M`
  if (abs >= 1_000) return `${prefix}$${(value / 1_000).toFixed(1)}K`
  return `${prefix}$${value.toFixed(0)}`
}

export function formatUSDFull(value, { approx = false } = {}) {
  if (value === null || value === undefined) return '—'
  const prefix = approx ? '≈' : ''
  if (isDe()) return `${prefix}${deNum(Math.round(value), 0)}${NB}USD`
  return `${prefix}$${Math.round(value).toLocaleString('en-US')}`
}

export function formatPct(value, decimals = 1) {
  if (value === null || value === undefined) return '—'
  if (isDe()) return `${deNum(value, decimals)}${NB}%`
  return `${value.toFixed(decimals)}%`
}

export function formatFraction(value, decimals = 2) {
  if (value === null || value === undefined) return '—'
  if (isDe()) return `${deNum(value * 100, decimals)}${NB}%`
  return `${(value * 100).toFixed(decimals)}%`
}

export function formatInt(value) {
  if (value === null || value === undefined) return '—'
  if (isDe()) return deNum(Math.round(value), 0)
  return Math.round(value).toLocaleString('en-US')
}

export function formatDate(value) {
  if (!value) return '—'
  if (isDe()) {
    const s = String(value).slice(0, 10)
    return `${s.slice(8, 10)}.${s.slice(5, 7)}.${s.slice(0, 4)}`
  }
  return String(value).slice(0, 10)
}

export function formatPeriod(period) {
  if (!period) return '—'
  if (isDe()) {
    const s = String(period)
    return `${s.slice(4, 6)}/${s.slice(0, 4)}`
  }
  const s = String(period)
  return `${s.slice(0, 4)}/${s.slice(4, 6)}`
}

export function signedPct(value, decimals = 1) {
  if (value === null || value === undefined) return { text: '—', direction: 'flat' }
  const direction = value > 0 ? 'up' : value < 0 ? 'down' : 'flat'
  const sign = value > 0 ? '+' : ''
  if (isDe()) return { text: `${sign}${deNum(value, decimals)}${NB}%`, direction }
  return { text: `${sign}${value.toFixed(decimals)}%`, direction }
}

export function formatNum(value, decimals = 1) {
  if (value === null || value === undefined) return '—'
  if (isDe()) return deNum(value, decimals)
  return value.toFixed(decimals)
}

export function formatPp(value, decimals = 1, { signed = true } = {}) {
  if (value === null || value === undefined) return '—'
  const sign = signed && value > 0 ? '+' : ''
  if (isDe()) return `${sign}${deNum(value, decimals)}${NB}Pp.`
  return `${sign}${value.toFixed(decimals)}pp`
}

function looseNum(value) {
  return isDe() ? value.toLocaleString('de-DE', { maximumFractionDigits: 6 }) : `${value}`
}
export function formatAxisPct(value) {
  return isDe() ? `${looseNum(value)}${NB}%` : `${value}%`
}
export function formatAxisPp(value) {
  return isDe() ? `${looseNum(value)}${NB}Pp.` : `${value}pp`
}

export function formatMonthDayTime(d) {
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  const da = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  if (isDe()) return `${da}.${mo}., ${hh}:${mm}`
  return `${mo}/${da} ${hh}:${mm}`
}

export function formatSeconds(value) {
  if (value === null || value === undefined) return '—'
  if (isDe()) return `${deNum(value, 1)}${NB}s`
  return `${value.toFixed(1)}s`
}

export function daysAgo(dateStr, today) {
  if (!dateStr) return null
  const d = new Date(dateStr)
  const t = today ? new Date(today) : new Date()
  return Math.round((t - d) / 86400000)
}
