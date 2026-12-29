import sharp from 'sharp'
import { loadCharacterSpec } from '../lib/spec.js'

interface Lab {
  a: number
  b: number
  L: number
}

export interface PaletteGradeResult {
  deltaE00: number
  matchedPixelCount: number
  measuredHex: string
  rationale: string
  score: number
  targetHex: string
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace(/^#/, '')
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ]
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)))
  return `#${[clamp(r), clamp(g), clamp(b)].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase()}`
}

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const d = max - min
  let h = 0
  if (d > 1e-6) {
    if (max === rn)
      h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60
    else if (max === gn)
      h = ((bn - rn) / d + 2) * 60
    else
      h = ((rn - gn) / d + 4) * 60
  }
  const s = max === 0 ? 0 : d / max
  return [h, s, max]
}

function rgbToLab(r: number, g: number, b: number): Lab {
  const lin = (c: number) => {
    const v = c / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  const rl = lin(r)
  const gl = lin(g)
  const bl = lin(b)

  // D65 sRGB -> XYZ
  const x = (rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375) / 0.95047
  const y = (rl * 0.2126729 + gl * 0.7151522 + bl * 0.0721750) / 1.00000
  const z = (rl * 0.0193339 + gl * 0.1191920 + bl * 0.9503041) / 1.08883

  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116)
  const fx = f(x)
  const fy = f(y)
  const fz = f(z)

  return {
    a: 500 * (fx - fy),
    b: 200 * (fy - fz),
    L: 116 * fy - 16,
  }
}

/**
 * Standard CIEDE2000 perceptual color difference.
 */
export function ciede2000(lab1: Lab, lab2: Lab): number {
  const deg2rad = (deg: number) => (deg * Math.PI) / 180
  const rad2deg = (rad: number) => (rad * 180) / Math.PI

  const c1 = Math.hypot(lab1.a, lab1.b)
  const c2 = Math.hypot(lab2.a, lab2.b)
  const cBar = (c1 + c2) / 2
  const cBar7 = cBar ** 7
  const g = 0.5 * (1 - Math.sqrt(cBar7 / (cBar7 + 25 ** 7)))

  const a1p = (1 + g) * lab1.a
  const a2p = (1 + g) * lab2.a
  const c1p = Math.hypot(a1p, lab1.b)
  const c2p = Math.hypot(a2p, lab2.b)

  const hAngle = (ap: number, b: number) => {
    if (ap === 0 && b === 0)
      return 0
    const deg = rad2deg(Math.atan2(b, ap))
    return deg >= 0 ? deg : deg + 360
  }
  const h1p = hAngle(a1p, lab1.b)
  const h2p = hAngle(a2p, lab2.b)

  const dLp = lab2.L - lab1.L
  const dCp = c2p - c1p

  let dhp = 0
  if (c1p * c2p !== 0) {
    if (Math.abs(h2p - h1p) <= 180)
      dhp = h2p - h1p
    else if (h2p - h1p > 180)
      dhp = h2p - h1p - 360
    else
      dhp = h2p - h1p + 360
  }
  const dHp = 2 * Math.sqrt(c1p * c2p) * Math.sin(deg2rad(dhp / 2))

  const lBarP = (lab1.L + lab2.L) / 2
  const cBarP = (c1p + c2p) / 2

  let hBarP = h1p + h2p
  if (c1p * c2p !== 0) {
    if (Math.abs(h1p - h2p) <= 180)
      hBarP = (h1p + h2p) / 2
    else if (h1p + h2p < 360)
      hBarP = (h1p + h2p + 360) / 2
    else
      hBarP = (h1p + h2p - 360) / 2
  }

  const t = 1
    - 0.17 * Math.cos(deg2rad(hBarP - 30))
    + 0.24 * Math.cos(deg2rad(2 * hBarP))
    + 0.32 * Math.cos(deg2rad(3 * hBarP + 6))
    - 0.20 * Math.cos(deg2rad(4 * hBarP - 63))

  const dTheta = 30 * Math.exp(-(((hBarP - 275) / 25) ** 2))
  const cBarP7 = cBarP ** 7
  const rC = 2 * Math.sqrt(cBarP7 / (cBarP7 + 25 ** 7))
  const lTerm = (lBarP - 50) ** 2
  const sL = 1 + (0.015 * lTerm) / Math.sqrt(20 + lTerm)
  const sC = 1 + 0.045 * cBarP
  const sH = 1 + 0.015 * cBarP * t
  const rT = -Math.sin(deg2rad(2 * dTheta)) * rC

  return Math.sqrt(
    (dLp / sL) ** 2
    + (dCp / sC) ** 2
    + (dHp / sH) ** 2
    + rT * (dCp / sC) * (dHp / sH),
  )
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[mid - 1]! + sorted[mid]!) / 2 : sorted[mid]!
}

/**
 * Measures how closely the main light-blue garment pixels (coat & pleated skirt) match DeskFleet sky ice-blue (#9AD9FF).
 */
export async function gradePalette(imagePath: string): Promise<PaletteGradeResult> {
  const spec = loadCharacterSpec()
  const targetEntry = Object.values(spec.palette).find(p => p.primary_garment_target) ?? spec.palette.sky_ice_blue!
  const targetHex = targetEntry.hex
  const targetLab = rgbToLab(...hexToRgb(targetHex))
  const { palette_delta_e_perfect: perfectDe, palette_delta_e_zero: zeroDe } = spec.evaluation.thresholds

  const { data, info } = await sharp(imagePath)
    .resize(384, 384, { fit: 'inside', kernel: 'nearest' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const rs: number[] = []
  const gs: number[] = []
  const bs: number[] = []

  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i]!
    const g = data[i + 1]!
    const b = data[i + 2]!
    const [h, s, v] = rgbToHsv(r, g, b)

    // Isolate pastel-to-sky cool garment tones (excluding white hair/bg, dark navy lining, skin/pink ears, and saturated deep-azure accents).
    if (v >= 0.68 && s >= 0.14 && s <= 0.56 && h >= 95 && h <= 275) {
      rs.push(r)
      gs.push(g)
      bs.push(b)
    }
  }

  if (rs.length < 30) {
    return {
      deltaE00: 99,
      matchedPixelCount: rs.length,
      measuredHex: '#000000',
      rationale: `Too few light-blue garment pixels detected (${rs.length} px).`,
      score: 0,
      targetHex,
    }
  }

  const medR = median(rs)
  const medG = median(gs)
  const medB = median(bs)
  const measuredHex = rgbToHex(medR, medG, medB)
  const measuredLab = rgbToLab(medR, medG, medB)
  const deltaE00 = Number(ciede2000(measuredLab, targetLab).toFixed(2))

  let score = 1
  if (deltaE00 >= zeroDe) {
    score = 0
  }
  else if (deltaE00 > perfectDe) {
    score = (zeroDe - deltaE00) / (zeroDe - perfectDe)
  }
  score = Number(Math.max(0, Math.min(1, score)).toFixed(4))

  return {
    deltaE00,
    matchedPixelCount: rs.length,
    measuredHex,
    rationale: `Garment median ${measuredHex} vs target ${targetHex} (CIEDE2000 ΔE = ${deltaE00}, ${rs.length} px)`,
    score,
    targetHex,
  }
}
