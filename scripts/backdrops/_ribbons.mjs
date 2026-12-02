import { rng } from './lib.mjs'
import { f1, grainFilter, lgu, mix, rg } from './_art-helpers.mjs'

/**
 * The ribbon backdrops behind the top-navigation themes (meridian, porcelain,
 * linen, cloud): broad translucent ribbons sweeping up from the lower left,
 * lit along their top edges, over a plain sky with a soft light at the upper
 * right. No scenery, so they read as a surface rather than a place.
 */

/** One ribbon: a band between two gently waving edges, rising left to right. */
function ribbon(rand, { y0, y1, thick, amp, len }) {
  const ph = rand() * Math.PI * 2
  const ph2 = rand() * Math.PI * 2
  const top = []
  const bot = []
  for (let x = -120; x <= 1720; x += 10) {
    const t = (x + 120) / 1840
    // An eased rise so the band sweeps rather than tilts.
    const c = y0 + (y1 - y0) * (t * t * (3 - 2 * t)) + Math.sin((x / len) * Math.PI * 2 + ph) * amp
    const w = thick * (0.55 + 0.45 * Math.sin((x / (len * 1.7)) * Math.PI * 2 + ph2) ** 2)
    top.push([x, c - w / 2])
    bot.push([x, c + w / 2])
  }
  const pts = (list) => list.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')
  return {
    band: `M${pts(top)}L${pts(bot.reverse())}Z`,
    edge: `M${pts(top)}`,
  }
}

/** The gray of a #rrggbb colour at the same brightness. */
export function gray(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const y = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b)
  return '#' + y.toString(16).padStart(2, '0').repeat(3)
}

/** Take `amount` (0 to 1) of the colour out of a #rrggbb colour. */
export const desaturate = (hex, amount) => mix(hex, gray(hex), amount)

/** Back to front: each ribbon a little lower, steeper and nearer. */
const SPECS = [
  { y0: 760, y1: 260, thick: 260, amp: 34, len: 1500 },
  { y0: 880, y1: 380, thick: 210, amp: 46, len: 1200 },
  { y0: 980, y1: 470, thick: 300, amp: 30, len: 1700 },
  { y0: 1040, y1: 600, thick: 170, amp: 52, len: 1100 },
  { y0: 1120, y1: 700, thick: 340, amp: 36, len: 1600 },
]

/**
 * Draw the ribbons. `c` holds the colours: `sky` gradient stops, `light`
 * (glow at the upper right) and `warm` (glow at the lower right) with their
 * opacities, five `bands` as [from, to] with `bandOp`, the lit `edge` colour
 * and opacity, and the grain strength and tint. `seed` varies the waves.
 */
export function drawRibbons(c, seed = 23) {
  const rand = rng(seed)
  let defs =
    lgu('sky', 0, 1000, c.sky) +
    rg('light', 1240, 120, 900, [
      [0, c.light, c.lightOp],
      [0.45, c.light, c.lightOp * 0.35],
      [1, c.light, 0],
    ]) +
    rg('warm', 1500, 980, 700, [
      [0, c.warm, c.warmOp],
      [1, c.warm, 0],
    ]) +
    grainFilter('grain', 0.85, c.grain, 2, c.grainTint) +
    '<filter id="soft" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>' +
    '<filter id="softer" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>'
  let body = ''
  SPECS.forEach((s, i) => {
    const r = ribbon(rand, s)
    const [a, b] = c.bands[i]
    defs += `<linearGradient id="b${i}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
    // The two farthest ribbons sit out of focus.
    const filter = i < 2 ? ' filter="url(#soft)"' : i === 2 ? ' filter="url(#softer)"' : ''
    body += `<path d="${r.band}" fill="url(#b${i})" opacity="${c.bandOp[i]}"${filter}/>`
    if (i >= 2)
      body += `<path d="${r.edge}" fill="none" stroke="${c.edge}" stroke-width="${i === 4 ? 2 : 1.4}" opacity="${f1(c.edgeOp * (i === 3 ? 0.8 : 1))}" stroke-linecap="round"/>`
  })
  return `<defs>${defs}</defs>
    <rect width="1600" height="1000" fill="url(#sky)"/>
    <rect width="1600" height="1000" fill="url(#light)"/>
    ${body}
    <rect width="1600" height="1000" fill="url(#warm)"/>
    <rect width="1600" height="1000" filter="url(#grain)"/>`
}
