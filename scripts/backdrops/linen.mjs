import { drawRibbons } from './_ribbons.mjs'

/**
 * Linen: warm white ribbons in oat and stone on an ivory sky, lit in white.
 * Night: umber and walnut ribbons with faint cream edges.
 */
export default {
  id: 'linen',
  dark: true,
  draw(dark) {
    return drawRibbons(
      dark
        ? {
            sky: [
              [0, '#141210'],
              [0.55, '#191714'],
              [1, '#1f1c18'],
            ],
            light: '#4a4238',
            lightOp: 0.45,
            warm: '#3a2e24',
            warmOp: 0.2,
            bands: [
              ['#25211c', '#332d26'],
              ['#2a251f', '#3a332b'],
              ['#211d19', '#2e2924'],
              ['#332d25', '#4a4136'],
              ['#26221d', '#36302a'],
            ],
            bandOp: [0.75, 0.6, 0.7, 0.5, 0.65],
            edge: '#efe6d8',
            edgeOp: 0.2,
            grain: 0.05,
            grainTint: '1 1 1',
          }
        : {
            sky: [
              [0, '#f1ede7'],
              [0.5, '#f7f4ef'],
              [1, '#fcfaf7'],
            ],
            light: '#fffdf8',
            lightOp: 0.9,
            warm: '#f0e2d0',
            warmOp: 0.35,
            bands: [
              ['#e4ddd2', '#f1ece4'],
              ['#d9d0c3', '#ebe4d9'],
              ['#e9e3da', '#f6f2ec'],
              ['#cfc5b6', '#e4dccf'],
              ['#efe9e1', '#fbf8f4'],
            ],
            bandOp: [0.7, 0.55, 0.75, 0.45, 0.85],
            edge: '#ffffff',
            edgeOp: 0.9,
            grain: 0.035,
            grainTint: '0 0 0',
          },
      57,
    )
  },
}
