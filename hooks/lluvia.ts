import { clamp, dot, exp, floor, fract, mix, mod, picture, shader, sin, size, smoothstep, step, time, vec2, vec3, vec4 } from 'claude-code/shader'

const CELL = 20

const hash = (p: vec2) => fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453)

function abs2(uv: vec2): number {
  const c = vec2(uv.x - 0.5, uv.y - 0.5)
  return dot(c, c) * 2
}

const rain = picture(p => {
  const x = p.point.x
  const yTop = size.y - p.point.y
  const col = floor(x / CELL)
  const row = floor(yTop / CELL)

  const r1 = hash(vec2(col, 1.0))
  const r2 = hash(vec2(col, 7.0))
  const r3 = hash(vec2(col, 13.0))

  const rows = size.y / CELL
  const speed = 9 + r1 * 14
  const trail = 10 + r2 * 16
  const period = rows + trail + 8 + r3 * 30
  const head = mod(time * speed + r3 * 400, period)
  const d = head - row

  const inTrail = step(0, d) * (1 - step(trail, d))
  const fade = exp((-d * 2.6) / trail) * inTrail
  const headGlow = clamp(1 - d, 0, 1) * inTrail

  const lx = fract(x / CELL)
  const ly = fract(yTop / CELL)
  const margin = step(0.14, lx) * step(lx, 0.86) * step(0.08, ly) * step(ly, 0.92)
  const gx = floor(((lx - 0.14) / 0.72) * 5)
  const gy = floor(((ly - 0.08) / 0.84) * 7)
  const swap = floor(time * 0.2 + hash(vec2(col, row)) * 5)
  const seed = hash(vec2(col * 3.1 + swap, row * 1.7))
  const on = step(0.48, hash(vec2(gx + seed * 91, gy + seed * 37)))

  const depth = 0.45 + 0.55 * r2
  const green = vec3(0.13, 0.95, 0.43)
  const white = vec3(0.86, 1, 0.9)
  const glyph = mix(green, white, headGlow) * on * margin * fade * depth

  const bg = vec3(0.008, 0.024, 0.014)
  const edge = smoothstep(0.2, 0.75, abs2(p.uv))
  const fadeIn = smoothstep(0, 0.3, time)
  const rgb = (bg + glyph * 0.9 * fadeIn) * (1 - edge * 0.5)
  return vec4(rgb, 1)
})

export default shader({ fps: 60, passes: [rain] })
