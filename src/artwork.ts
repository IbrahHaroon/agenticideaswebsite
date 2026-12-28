export const designs = ['Halftone', 'Dither', 'Grain', 'Metal'] as const
export type Design = (typeof designs)[number]

// Positions are relative to the artwork, which occupies the lower part of the hero.
const colors = [
  [7, 8, 14],
  [34, 70, 255],
  [255, 241, 216],
  [255, 132, 34],
  [240, 57, 32],
  [7, 8, 14],
]
const blues = [
  [7, 8, 14],
  [6, 25, 124],
  [31, 70, 255],
  [134, 170, 255],
  [239, 245, 255],
  [25, 64, 245],
  [7, 8, 14],
]
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const clamp = (n: number) => Math.min(1, Math.max(0, n))

export function draw(canvas: HTMLCanvasElement, design: Design) {
  const { clientWidth: w, clientHeight: h } = canvas
  const scale = Math.min(
    design === 'Halftone' ? 2 : 1,
    devicePixelRatio,
    Math.sqrt(3200000 / (w * h)),
  )
  const W = (canvas.width = Math.round(w * scale))
  const H = (canvas.height = Math.round(h * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx || !W || !H) return
  const frame = ctx.createImageData(W, H)
  const pixels = frame.data
  const mobile = w <= 540
  if (design !== 'Halftone') {
    drawField(frame, design)
    ctx.putImageData(frame, 0, 0)
    return
  }
  const step = scale * (mobile ? 6 : 8)
  const centers = new Float32Array(W)
  const widths = new Float32Array(W)
  for (let i = 0; i < W; i++) {
    const x = i / W
    const valley = Math.cos((x - 0.425) * Math.PI * 1.86)
    centers[i] = 0.52 + 0.153 * valley + 0.025 * Math.sin(4 * Math.PI * x) - (mobile ? 0.042 : 0)
    widths[i] = (0.36 + 0.083 * Math.cos((x + 0.07) * Math.PI * 2)) * (mobile ? 0.7 : 1)
  }
  // A rotated screen produces round ink dots that merge into solid bands.
  const screen = new Float32Array(Math.ceil(Math.hypot(W, H) * 2 + W))
  for (let i = 0; i < screen.length; i++)
    screen[i] = Math.cos((i * Math.PI * 2) / step / Math.SQRT2)
  for (let j = 0; j < H; j++) {
    const y = j / H
    for (let i = 0; i < W; i++) {
      const t = (y - centers[i]) / widths[i] + 0.5
      if (t < -0.22 || t > 1.22) continue
      const k = (j * W + i) * 4
      const dot = (screen[i + j] + screen[W - i + j]) * 0.25
      const f = t * 4 + 0.5 + dot * 1.48
      const index = Math.floor(f)
      if (index < 0 || index > 4) continue
      const a = colors[index],
        b = colors[index + 1]
      const blend = clamp((f - index - 0.5) * 5 + 0.5)
      pixels[k] = a[0] + (b[0] - a[0]) * blend
      pixels[k + 1] = a[1] + (b[1] - a[1]) * blend
      pixels[k + 2] = a[2] + (b[2] - a[2]) * blend
      const alpha = index === 0 ? blend : index === 4 ? 1 - blend : 1
      pixels[k + 3] = 255 * alpha * clamp(((mobile ? 0.792 : 0.87) - y) * 12)
    }
  }
  ctx.putImageData(frame, 0, 0)
}

// The radial designs are drawn in cells to keep the pixel grid and grain crisp.
function drawField({ width, height, data }: ImageData, design: Design) {
  const unit = design === 'Dither' ? 5 : 1
  const aspect = width / height
  const radius = Math.sqrt(width ** 2 + height ** 2)
  let seed = 71
  const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  for (let j = 0; j < height; j += unit) {
    const y = j / height
    for (let i = 0; i < width; i += unit) {
      const x = i / width
      let r,
        g,
        b,
        alpha = 1
      if (design === 'Metal') {
        const u = (x - 0.5) * aspect
        const bend = y * 9 + Math.sin(5 * u + 3 * y)
        const flow = u * 6 + Math.sin(bend) + 0.4 * Math.cos(8 * u - bend)
        const fold = Math.sin(flow) + 0.68 * Math.cos(bend - u * 3) + 0.12
        const light = Math.exp(-Math.abs(fold) * 22)
        const red = Math.exp(-Math.abs(fold) * (fold < 0 ? 3 : 8))
        r = 158 * red + 136 * light
        g = 29 * red + 54 * light
        b = 19 * red + 35 * light
        alpha = clamp(red * 5)
      } else if (design === 'Grain') {
        const distance = Math.sqrt((width * 1.05 - i) ** 2 + (height * 1.11 - j) ** 2)
        const band = 1 - distance / (0.79 * radius) + 0.17 * (noise() + noise() - 1)
        const lime = clamp(1 - Math.abs(band - 0.6) * 2.5)
        r = 198 * lime ** 2
        g = 255 * lime ** 1.6
        b = 58 * lime ** 2
        alpha = clamp(lime * 3)
      } else {
        const distance = Math.sqrt((width * 0.91 - i) ** 2 + (height * 0.97 - j) ** 2)
        const level = bayer[((j / unit) % 4) * 4 + ((i / unit) % 4)] / 16
        const index = Math.floor(clamp(1 - distance / (0.59 * radius)) * 5 + level)
        if (index === 0 || index === 5) continue
        ;[r, g, b] = blues[index]
      }
      for (let row = j; row < Math.min(j + unit, height); row++) {
        for (let col = i; col < Math.min(i + unit, width); col++) {
          const offset = 4 * (row * width + col)
          data[offset] = r
          data[offset + 1] = g
          data[offset + 2] = b
          data[offset + 3] = alpha * 255
        }
      }
    }
  }
}
