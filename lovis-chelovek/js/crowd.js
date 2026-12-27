/* Толпа. Каждый человек здесь — несколько шаров, надетых на его кости: голова, живот, коленки, ладони.
   По шарам видно, кто в кого зашёл, и куда его подвинуть. То же с мебелью: она превращается в рельеф. */
(function () {
  'use strict';
  const LC = window.LC, v = new THREE.Vector3();
  const SKIP = /^(arm|fore|f1|f2|it|lip|mouth|eye|lid|brow)/, TINY = /^(f1|f2|lip|mouth|eye|lid|brow)/;

  /* один раз на человека: меряем, что наросло на каждой кости */
  function fit(p, skip) {
    const m = p.mesh, g = m.geometry.attributes, P = g.position, J = g.skinIndex, W = g.skinWeight, B = m.skeleton.bones, I = m.skeleton.boneInverses, X = B.map(() => [9, 9, 9, -9, -9, -9, 0]), out = [], st = P.count > 6000 ? 3 : 2;
    for (let i = 0; i < P.count; i += st) { let k = 0, w = -1; for (let q = 0; q < 4; q++) { const c = W.getComponent(i, q); if (c > w) { w = c; k = J.getComponent(i, q); } } const b = X[k]; v.fromBufferAttribute(P, i).applyMatrix4(I[k]); for (let a = 0; a < 3; a++) { const c = v.getComponent(a); if (c < b[a]) b[a] = c; if (c > b[a + 3]) b[a + 3] = c; } b[6]++; }
    B.forEach((bone, i) => { const b = X[i]; if (b[6] < 14 || skip.test(bone.name || '')) return; const d = [0, 1, 2].map((a) => [b[a + 3] - b[a], a]).sort((x, y) => y[0] - x[0]), r = .47 * Math.sqrt(d[1][0] * d[2][0]); if (r < .035) return; const n = Math.max(1, Math.min(4, Math.round(d[0][0] / r * .52))), ax = d[0][1], lo = b[ax] + r, hi = b[ax + 3] - r;
      for (let q = 0; q < n; q++) { const c = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2]; if (n > 1) c[ax] = lo + (hi - lo) * q / (n - 1); out.push({ bone, c, l: r, name: bone.name || '', x: 0, y: 0, z: 0, r: 0 }); } });
    return out;
  }
  /* шары в мире, по свежим костям. all — вместе с руками и тем, что в руках */
  LC.blobs = function (p, all) {
    const L = all ? p.ballsAll || (p.ballsAll = fit(p, TINY)) : p.balls || (p.balls = fit(p, SKIP)); for (const s of L) { const e = s.bone.matrixWorld.elements, c = s.c; s.x = e[0] * c[0] + e[4] * c[1] + e[8] * c[2] + e[12]; s.y = e[1] * c[0] + e[5] * c[1] + e[9] * c[2] + e[13]; s.z = e[2] * c[0] + e[6] * c[1] + e[10] * c[2] + e[14]; s.r = s.l * Math.hypot(e[0], e[1], e[2]); } return L;
  };
  LC.shove = function (L, x, y, z) { for (const s of L) { s.x += x; s.y += y; s.z += z; } };
  /* насколько двое зашли друг в друга; n — куда двигать второго */
  LC.apart = function (A, B, n) {
    let D = 0; n.set(0, 0, 0); for (const a of A) for (const b of B) { const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, R = a.r + b.r, d2 = x * x + y * y + z * z; if (d2 >= R * R) continue; const d = Math.sqrt(d2) || .001, q = R - d, k = q / d; n.x += x * k; n.y += y * k; n.z += z * k; if (q > D) D = q; }
    if (D) { const l = n.length(); if (l < 1e-4) n.set(1, 0, 0); else n.multiplyScalar(1 / l); } return D;
  };
  /* мебель сверху вниз, слева направо: в каждой клетке — самая близкая к зрителю точка */
  LC.relief = function (geo, x0, x1, y0, y1, skip) {
    const C = .11, nx = Math.ceil((x1 - x0) / C) + 1, ny = Math.ceil((y1 - y0) / C) + 1, F = new Float32Array(nx * ny).fill(-99), P = geo.attributes.position, I = geo.index, N = I ? I.count : P.count, t = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (let i = 0; i < N; i += 3) {
      for (let k = 0; k < 3; k++) { const j = I ? I.getX(i + k) : i + k; t[k * 3] = (P.getX(j) - x0) / C; t[k * 3 + 1] = (P.getY(j) - y0) / C; t[k * 3 + 2] = P.getZ(j); } const ym = Math.max(t[1], t[4], t[7]) * C + y0, zm = Math.max(t[2], t[5], t[8]); if (skip && skip(ym, zm)) continue;
      const a0 = Math.max(0, Math.floor(Math.min(t[0], t[3], t[6]))), a1 = Math.min(nx - 1, Math.floor(Math.max(t[0], t[3], t[6]))), b0 = Math.max(0, Math.floor(Math.min(t[1], t[4], t[7]))), b1 = Math.min(ny - 1, Math.floor(Math.max(t[1], t[4], t[7]))); if (a1 - a0 < 2 && b1 - b0 < 2) { for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) if (zm > F[b * nx + a]) F[b * nx + a] = zm; continue; }
      const ax = t[0], ay = t[1], bx = t[3] - ax, by = t[4] - ay, cx = t[6] - ax, cy = t[7] - ay, det = bx * cy - cx * by; if (Math.abs(det) < 1e-6) continue; for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) { const px = a + .5 - ax, py = b + .5 - ay, u = (px * cy - cx * py) / det, w = (bx * py - px * by) / det; if (u < -.3 || w < -.3 || u + w > 1.3) continue; const z = t[2] + (t[5] - t[2]) * u + (t[8] - t[2]) * w, zc = Math.min(zm, z); if (zc > F[b * nx + a]) F[b * nx + a] = zc; }
    }
    const at = (x, y) => { const a = Math.floor((x - x0) / C), b = Math.floor((y - y0) / C); return a < 0 || b < 0 || a >= nx || b >= ny ? -99 : F[b * nx + a]; };
    /* шар радиуса r: до какой глубины его пускает мебель */
    return { F, nx, ny, C, x0, y0, at, front(x, y, r) { const q = r * .7, w = r * .3; let z = at(x, y) + r; for (let i = 0; i < 8; i++) { const c = LC.DIR8[i], k = at(x + c[0] * q, y + c[1] * q) + r - w; if (k > z) z = k; } return z; } };
  };
  LC.DIR8 = [[1, 0], [.71, .71], [0, 1], [-.71, .71], [-1, 0], [-.71, -.71], [0, -1], [.71, -.71]];
})();
