export function frustumPlanes(out, m) {
  const rows = [0, 1, 2].map((i) => [m[i], m[4 + i], m[8 + i], m[12 + i]]);
  const r3 = [m[3], m[7], m[11], m[15]];
  let o = 0;
  for (const row of rows) {
    for (const sign of [1, -1]) {
      for (let k = 0; k < 4; k++) out[o + k] = r3[k] + sign * row[k];
      o += 4;
    }
  }
  return out;
}

export function boxInFrustum(p, x0, y0, z0, x1, y1, z1) {
  for (let i = 0; i < 24; i += 4) {
    const a = p[i], b = p[i + 1], c = p[i + 2], d = p[i + 3];
    // Test the corner furthest along the inward normal.
    const x = a > 0 ? x1 : x0;
    const y = b > 0 ? y1 : y0;
    const z = c > 0 ? z1 : z0;
    if (a * x + b * y + c * z + d < 0) return false;
  }
  return true;
}
