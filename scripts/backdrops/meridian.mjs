import { mix } from './_art-helpers.mjs'
import { desaturate, drawRibbons } from './_ribbons.mjs'

/**
 * Meridian: graphite ribbons over a soft gray sky, a trace of cool slate.
 * Night: the same in dark charcoal.
 */
export default {
  id: 'meridian',
  dark: true,
  draw(dark) {
    const c = dark
      ? {
          sky: [
            [0, '#0d1420'],
            [0.55, '#131d2c'],
            [1, '#1a2333'],
          ],
          light: '#3a5784',
          lightOp: 0.55,
          warm: '#4a3f52',
          warmOp: 0.12,
          bands: [
            ['#1d3050', '#2c4a78'],
            ['#22385c', '#3a5c90'],
            ['#1a2b47', '#2a4370'],
            ['#2a4470', '#4b70a8'],
            ['#1f3354', '#33507e'],
          ],
          bandOp: [0.75, 0.6, 0.7, 0.5, 0.65],
          edge: '#d4d8de',
          edgeOp: 0.32,
          grain: 0.05,
          grainTint: '1 1 1',
        }
      : {
          sky: [
            [0, '#b9c6d8'],
            [0.5, '#d9e0ea'],
            [1, '#eceef1'],
          ],
          light: '#ffffff',
          lightOp: 0.85,
          warm: '#f1e6dc',
          warmOp: 0.25,
          bands: [
            ['#7f97bb', '#a9bbd6'],
            ['#5f7aa6', '#8ea6ca'],
            ['#9aaecb', '#c3cfe0'],
            ['#4c668f', '#7d96bd'],
            ['#b5c3d8', '#dbe2ec'],
          ],
          bandOp: [0.55, 0.42, 0.6, 0.32, 0.7],
          edge: '#ffffff',
          edgeOp: 0.75,
          grain: 0.045,
          grainTint: '0 0 0',
        }

    // Keep the tonal range narrow and nearly gray: every sky stop and ribbon
    // color is pulled part of the way toward one mid tone, then most of its
    // color is taken out, leaving only a trace of cool slate.
    const mid = dark ? '#1d2026' : '#cdd0d4'
    const calm = (hex, t = 0.4) => desaturate(mix(hex, mid, t), 0.78)
    c.sky = c.sky.map(([of, col]) => [of, calm(col, 0.35)])
    c.bands = c.bands.map(([a, b]) => [calm(a), calm(b)])
    if (dark) c.light = calm(c.light, 0)
    c.warm = calm(c.warm, 0)
    c.lightOp *= 0.7
    c.edgeOp *= 0.7
    return drawRibbons(c, 23)
  },
}
