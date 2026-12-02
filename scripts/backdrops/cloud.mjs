import { drawRibbons } from './_ribbons.mjs'

/**
 * Cloud: white ribbons with the faintest cool tint on a bright sky, lit in
 * white. Night: slate ribbons with pale silver edges.
 */
export default {
  id: 'cloud',
  dark: true,
  draw(dark) {
    return drawRibbons(
      dark
        ? {
            sky: [
              [0, '#11151b'],
              [0.55, '#151a21'],
              [1, '#1a1f27'],
            ],
            light: '#3b4a60',
            lightOp: 0.45,
            warm: '#2f2c33',
            warmOp: 0.12,
            bands: [
              ['#1e2530', '#2b3442'],
              ['#222a36', '#323d4d'],
              ['#1c222c', '#28303d'],
              ['#29323f', '#3e4a5c'],
              ['#20272f', '#2f3845'],
            ],
            bandOp: [0.75, 0.6, 0.7, 0.5, 0.65],
            edge: '#dce4ee',
            edgeOp: 0.22,
            grain: 0.05,
            grainTint: '1 1 1',
          }
        : {
            sky: [
              [0, '#eaeef3'],
              [0.5, '#f3f5f8'],
              [1, '#fcfcfd'],
            ],
            light: '#ffffff',
            lightOp: 0.9,
            warm: '#f4eee8',
            warmOp: 0.25,
            bands: [
              ['#dbe1e9', '#ecf0f4'],
              ['#cfd7e2', '#e5eaf0'],
              ['#e3e8ee', '#f3f5f8'],
              ['#c4cedb', '#dde3eb'],
              ['#e9edf2', '#f9fafb'],
            ],
            bandOp: [0.7, 0.55, 0.75, 0.45, 0.85],
            edge: '#ffffff',
            edgeOp: 0.9,
            grain: 0.03,
            grainTint: '0 0 0',
          },
      71,
    )
  },
}
