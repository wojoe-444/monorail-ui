import { drawRibbons } from './_ribbons.mjs'

/**
 * Porcelain: near-white ribbons on a bright, cool-neutral sky, lit in pure
 * white. Night: soft charcoal ribbons with faint pale edges.
 */
export default {
  id: 'porcelain',
  dark: true,
  draw(dark) {
    return drawRibbons(
      dark
        ? {
            sky: [
              [0, '#121315'],
              [0.55, '#16171a'],
              [1, '#1b1c1f'],
            ],
            light: '#3a3d42',
            lightOp: 0.5,
            warm: '#2e2a27',
            warmOp: 0.15,
            bands: [
              ['#202226', '#2c2f34'],
              ['#24262b', '#33363c'],
              ['#1d1f22', '#2a2c30'],
              ['#2b2e33', '#41454c'],
              ['#212326', '#30333a'],
            ],
            bandOp: [0.75, 0.6, 0.7, 0.5, 0.65],
            edge: '#e6e8eb',
            edgeOp: 0.2,
            grain: 0.05,
            grainTint: '1 1 1',
          }
        : {
            sky: [
              [0, '#eff1f3'],
              [0.5, '#f6f7f8'],
              [1, '#fdfdfd'],
            ],
            light: '#ffffff',
            lightOp: 0.9,
            warm: '#f3efe9',
            warmOp: 0.3,
            bands: [
              ['#dfe2e6', '#eef0f2'],
              ['#d3d7dc', '#e8eaed'],
              ['#e6e8eb', '#f5f6f7'],
              ['#c9ced5', '#e1e4e8'],
              ['#eceef0', '#fafafa'],
            ],
            bandOp: [0.7, 0.55, 0.75, 0.45, 0.85],
            edge: '#ffffff',
            edgeOp: 0.9,
            grain: 0.03,
            grainTint: '0 0 0',
          },
      41,
    )
  },
}
