/* The figure for the Grünbaum paper on the research page: the 54-vertex snark G_3 of the paper,
   drawn in its polyhedral embedding in the orientable surface of genus three.

   The surface is a sphere with three handles. Cutting the surface along one curve around each handle
   leaves a planar map, drawn here on the top of a flattened sphere; the largest face (16 edges) covers
   the underside. Each handle carries three edges of the graph (purple). The vertex numbers below are
   those of the paper's figures, and the drawing has the same 23 faces as the paper's embedding.

   Hovering over the entry turns the surface once around. No libraries: the surface is drawn into a
   depth buffer, and the edges are drawn over it where the depth buffer shows them. If this script
   does not run, the picture is the still image in the img element (images/research/snark-54.webp). */
(function () {
  'use strict';
  var DATA = {"t":0.07,"r0":0.84,"V":{"1":[0.92775,-0.37319],"2":[0.56108,-0.16924],"3":[-0.21216,0.04418],"4":[-0.95231,0.30514],"5":[0.69293,-0.72101],"6":[0.99996,0.00933],"7":[0.21456,-0.19269],"8":[-0.57899,-0.00792],"9":[-0.41098,0.15175],"10":[-0.72816,0.68541],"11":[-0.45209,-0.15553],"12":[-0.62015,0.16705],"13":[-0.20697,0.1957],"14":[0.31341,-0.05069],"15":[-0.0728,-0.12919],"16":[-0.99247,-0.12252],"17":[-0.64475,-0.40735],"18":[-0.57032,-0.23625],"19":[-0.47575,-0.38449],"20":[-0.33125,-0.57709],"21":[-0.09907,-0.27764],"22":[-0.89953,-0.43687],"23":[-0.64575,-0.30101],"24":[-0.61192,-0.50862],"25":[-0.42672,-0.90439],"26":[-0.69924,-0.71489],"27":[0.14209,-0.62297],"28":[-0.09214,-0.99575],"29":[-0.18345,-0.62447],"30":[-0.0388,-0.55891],"31":[-0.34444,-0.40327],"32":[0.31617,-0.9487],"33":[-0.16332,-0.4102],"34":[-0.29829,-0.2725],"35":[-0.36423,0.93131],"36":[0.37085,0.29048],"37":[0.05839,0.99829],"38":[0.22938,0.3826],"39":[0.11876,0.53203],"40":[-0.04048,0.57333],"41":[-0.19905,0.56927],"42":[0.27326,0.49665],"43":[0.15675,0.67726],"44":[0.43019,0.90274],"45":[0.42937,0.40027],"46":[0.35632,0.59785],"47":[0.7294,0.68409],"48":[0.59565,0.28486],"49":[0.67266,0.36809],"50":[0.63487,0.47225],"51":[0.17836,0.24807],"52":[0.92893,0.37027],"53":[-0.09811,0.32926],"54":[0.1012,0.12739]},"outer":[1,5,32,28,25,26,22,16,4,10,35,37,44,47,52,6],"portalPts":{"1000":[0.58163,-0.00597],"1001":[-0.41158,-0.07995],"1002":[0.54168,0.11385],"1003":[-0.39165,0.05057],"1004":[0.6598,0.05433],"1005":[-0.44844,-0.01463],"1006":[-0.53733,-0.49726],"1007":[0.02321,-0.31033],"1008":[-0.41894,-0.55649],"1009":[-0.00321,-0.33535],"1010":[-0.55109,-0.52413],"1011":[0.07723,-0.43476],"1012":[0.46795,0.45443],"1013":[0.01555,0.43645],"1014":[0.57157,0.49054],"1015":[-0.02296,0.35354],"1016":[0.55817,0.4656],"1017":[0.09055,0.32873]},"handles":[{"cA":[0.59037,0.06351],"cB":[-0.3785,-0.01822],"rho":0.07003,"H":0.39169,"edges":[[1000,1001,2,11,-1.69598,0.78547],[1002,1003,36,9,2.33952,-0.7892],[1004,1005,6,8,-0.13153,0.3512]]},{"cA":[-0.48517,-0.54093],"cB":[0.05507,-0.37044],"rho":0.06803,"H":0.26995,"edges":[[1006,1007,17,15,2.44464,-0.74985],[1008,1009,20,21,-0.23078,1.38406],[1010,1011,24,27,2.892,2.09995]]},{"cA":[0.50697,0.5092],"cB":[0.04102,0.37422],"rho":0.06724,"H":0.24553,"edges":[[1012,1013,45,40,-2.18983,-2.34714],[1014,1015,50,53,-0.28124,0.5326],[1016,1017,49,51,-0.70544,-1.12922]]}],"planeEdges":[[1,2],[2,14],[3,9],[3,15],[3,13],[4,12],[5,7],[7,13],[7,14],[8,11],[8,12],[9,12],[10,13],[11,34],[14,54],[15,21],[16,18],[17,23],[17,24],[18,31],[18,19],[19,20],[19,23],[20,25],[21,33],[22,23],[24,26],[27,30],[27,32],[28,29],[29,30],[29,31],[30,33],[31,34],[33,34],[35,41],[36,42],[36,38],[37,43],[38,51],[38,39],[39,43],[39,40],[40,41],[41,53],[42,43],[42,46],[44,46],[45,48],[45,46],[47,50],[48,52],[48,49],[49,50],[51,54],[53,54]],"rimEdges":[[1,6],[1,5],[4,10],[4,16],[5,32],[6,52],[10,35],[16,22],[22,26],[25,28],[25,26],[28,32],[35,37],[37,44],[44,47],[47,52]]};

  var img = document.querySelector('img[data-snark-figure]');
  if (!img || !window.requestAnimationFrame || !window.Float32Array) return;
  var canvas = document.createElement('canvas');
  if (!canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  if (!ctx || !ctx.createImageData) return;

  var T = DATA.t, R0 = DATA.r0, EPS = 0.006;
  var INK = '#16183a', PURPLE = '#5802a8';
  var EL = 52 * Math.PI / 180, AZ0 = 0.0;

  /* ---------- geometry, in model coordinates (z up) ---------- */
  function topZ(r) {
    if (r <= R0) return T;
    var u = Math.min(1, (r - R0) / (1 - R0));
    return T * Math.sqrt(Math.max(0, 1 - u * u));
  }
  function topNormal(x, y) {
    var r = Math.sqrt(x * x + y * y);
    if (r <= R0) return [0, 0, 1];
    var a = 1 - R0, u = Math.min(1, (r - R0) / a);
    var ca = u, sa = Math.sqrt(Math.max(0, 1 - u * u));          // cos and sin of the profile angle
    var nr = ca / a, nz = sa / T, n = Math.sqrt(nr * nr + nz * nz);
    return [nr * x / r / n, nr * y / r / n, nz / n];
  }
  // A point of the drawing (in the unit disk) on the top of the surface, a little above it, with its normal.
  // The outer cycle (r = 1 in the drawing) sits on the rim at RIM_UP above the equator, where it can be seen
  // from above all the way round; the drawing is squeezed radially between R0 and the rim to make room.
  var RIM_UP = 30 * Math.PI / 180, R_RIM = R0 + (1 - R0) * Math.cos(RIM_UP);
  function lift(p) {
    var r = Math.sqrt(p[0] * p[0] + p[1] * p[1]), x = p[0], y = p[1];
    if (r > R0) {
      var rr = R0 + (Math.min(r, 1) - R0) / (1 - R0) * (R_RIM - R0);
      x *= rr / r; y *= rr / r; r = rr;
    }
    var n = topNormal(x, y);
    return { p: [x + EPS * n[0], y + EPS * n[1], topZ(r) + EPS * n[2]], n: n };
  }

  var pos = [], nrm = [], tris = [];      // mesh of the rim band and the handles
  function addVertex(p, n) { pos.push(p[0], p[1], p[2]); nrm.push(n[0], n[1], n[2]); return pos.length / 3 - 1; }

  // The rim: half an ellipse in each radial section, from the top disk (r = R0, z = T) round to the bottom disk.
  (function () {
    var NT = 144, NA = 14, a = 1 - R0, i, j;
    var base = pos.length / 3;
    for (j = 0; j <= NA; j++) {
      var al = -Math.PI / 2 + Math.PI * j / NA, ca = Math.cos(al), sa = Math.sin(al);
      var r = R0 + a * ca, z = T * sa, nr = ca / a, nz = sa / T, nn = Math.sqrt(nr * nr + nz * nz);
      for (i = 0; i < NT; i++) {
        var th = 2 * Math.PI * i / NT, c = Math.cos(th), s = Math.sin(th);
        addVertex([r * c, r * s, z], [nr * c / nn, nr * s / nn, nz / nn]);
      }
    }
    for (j = 0; j < NA; j++) for (i = 0; i < NT; i++) {
      var p = base + j * NT + i, q = base + j * NT + (i + 1) % NT;
      tris.push(p, q + NT, q, p, p + NT, q + NT);
    }
  })();

  // The handles: a cubic Bezier arch from one portal to the other, with a rotation-minimizing frame
  // (double reflection), so that the edges on a handle are drawn at fixed angles in that frame.
  var NS = 64, NPHI = 20;
  var arches = DATA.handles.map(function (h) {
    var P0 = [h.cA[0], h.cA[1], T], P3 = [h.cB[0], h.cB[1], T];
    var P1 = [P0[0], P0[1], T + h.H], P2 = [P3[0], P3[1], T + h.H];
    var C = [], Tg = [], k;
    for (k = 0; k < NS; k++) {
      var u = k / (NS - 1), v = 1 - u, c = [], d = [];
      for (var m = 0; m < 3; m++) {
        c.push(v * v * v * P0[m] + 3 * v * v * u * P1[m] + 3 * v * u * u * P2[m] + u * u * u * P3[m]);
        d.push(3 * v * v * (P1[m] - P0[m]) + 6 * v * u * (P2[m] - P1[m]) + 3 * u * u * (P3[m] - P2[m]));
      }
      C.push(c); Tg.push(norm(d));
    }
    var N = [[1, 0, 0]], B = [];
    for (k = 1; k < NS; k++) {
      var v1 = sub(C[k], C[k - 1]), c1 = dot(v1, v1), Nk = N[k - 1];
      var rL = sub(Nk, scale(v1, 2 / c1 * dot(v1, Nk)));
      var tL = sub(Tg[k - 1], scale(v1, 2 / c1 * dot(v1, Tg[k - 1])));
      var v2 = sub(Tg[k], tL), c2 = dot(v2, v2);
      N.push(norm(c2 > 1e-14 ? sub(rL, scale(v2, 2 / c2 * dot(v2, rL))) : rL));
    }
    for (k = 0; k < NS; k++) B.push(norm(cross(Tg[k], N[k])));
    var base = pos.length / 3;
    for (k = 0; k < NS; k++) for (var j = 0; j < NPHI; j++) {
      var ph = 2 * Math.PI * j / NPHI, cp = Math.cos(ph), sp = Math.sin(ph);
      var n = [cp * N[k][0] + sp * B[k][0], cp * N[k][1] + sp * B[k][1], cp * N[k][2] + sp * B[k][2]];
      addVertex([C[k][0] + h.rho * n[0], C[k][1] + h.rho * n[1], C[k][2] + h.rho * n[2]], n);
    }
    for (k = 0; k < NS - 1; k++) for (j = 0; j < NPHI; j++) {
      var p = base + k * NPHI + j, q = base + k * NPHI + (j + 1) % NPHI;
      tris.push(p, q, q + NPHI, p, q + NPHI, p + NPHI);
    }
    return { h: h, C: C, N: N, B: B };
  });

  /* ---------- the graph, as polylines on the surface ---------- */
  var V = DATA.V, PP = DATA.portalPts;
  function seg2(p, q, out) {
    var dx = q[0] - p[0], dy = q[1] - p[1], len = Math.sqrt(dx * dx + dy * dy);
    var n = Math.max(2, Math.ceil(len / 0.012) + 1);
    for (var i = (out.length ? 1 : 0); i < n; i++) out.push(lift([p[0] + dx * i / (n - 1), p[1] + dy * i / (n - 1)]));
    return out;
  }
  var curves = [];   // {pts: [[x,y,z],...], color}
  DATA.planeEdges.forEach(function (e) { curves.push({ pts: seg2(V[e[0]], V[e[1]], []), color: INK }); });
  DATA.rimEdges.forEach(function (e) {
    var a1 = Math.atan2(V[e[0]][1], V[e[0]][0]), a2 = Math.atan2(V[e[1]][1], V[e[1]][0]);
    var da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    var n = Math.max(3, Math.ceil(Math.abs(da) / 0.02)), pts = [];
    for (var i = 0; i <= n; i++) { var th = a1 + da * i / n; pts.push(lift([Math.cos(th), Math.sin(th)])); }
    curves.push({ pts: pts, color: INK });
  });
  arches.forEach(function (A) {
    var h = A.h;
    h.edges.forEach(function (e) {      // [portal point on A, portal point on B, end on A side, end on B side, angle, turn]
      var pts = seg2(V[e[2]], PP[e[0]], []), r = h.rho + EPS;
      for (var k = 1; k < NS; k++) {
        var ps = e[4] + e[5] * k / (NS - 1), cp = Math.cos(ps), sp = Math.sin(ps), C = A.C[k], N = A.N[k], B = A.B[k];
        var nn = [cp * N[0] + sp * B[0], cp * N[1] + sp * B[1], cp * N[2] + sp * B[2]];
        pts.push({ p: [C[0] + r * nn[0], C[1] + r * nn[1], C[2] + r * nn[2]], n: nn });
      }
      seg2(PP[e[1]], V[e[3]], pts);
      curves.push({ pts: pts, color: PURPLE });
    });
  });
  var dots = [];
  for (var v = 1; v <= 54; v++) {
    dots.push(lift(V[v]));
  }

  /* ---------- rendering ---------- */
  var SURF = [255, 254, 255], INSIDE = 0.40;
  var LIGHT = norm([-0.38, 0.55, 0.74]), HALF = norm([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
  var FIT = 1.0;     // set below so that the whole turn fits in the canvas

  function viewMatrix(az) {
    var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(EL), se = Math.sin(EL);
    // rows: screen x, screen y, depth toward the viewer
    return [ca, -sa, 0,  se * sa, se * ca, ce,  -ce * sa, -ce * ca, se];
  }
  (function () {   // scale: the largest extent over a full turn
    var m = 0, k, az, M, i;
    for (k = 0; k < 24; k++) {
      M = viewMatrix(2 * Math.PI * k / 24);
      for (i = 0; i < pos.length; i += 3) {
        var x = M[0] * pos[i] + M[1] * pos[i + 1], y = M[3] * pos[i] + M[4] * pos[i + 1] + M[5] * pos[i + 2];
        m = Math.max(m, Math.abs(x), Math.abs(y));
      }
    }
    FIT = 1 / (m * 1.04);
  })();

  var W = 0, SS = 2, zb, cb, cov, img2;
  function shadeOf(n) {          // n in view coordinates
    var d = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    var s = Math.max(0, n[0] * HALF[0] + n[1] * HALF[1] + n[2] * HALF[2]);
    return 0.70 + 0.27 * d + 0.08 * Math.pow(s, 30);
  }

  function render(az, ss) {
    var size = W * ss, M = viewMatrix(az), sc = size / 2 * FIT, cx = size / 2, cy = size / 2;
    if (!zb || zb.length !== size * size) { zb = new Float32Array(size * size); cb = new Float32Array(size * size); cov = new Uint8Array(size * size); }
    zb.fill(-1e9); cov.fill(0);

    // the flat top, with the six portals cut out (one plane, so solved per pixel)
    var a = M[0], b = M[1], c = M[3], d = M[4], det = a * d - b * c, shTop = shadeOf([M[2], M[5], M[8]]);
    var holes = [];
    DATA.handles.forEach(function (h) { holes.push(h.cA[0], h.cA[1], h.rho * h.rho, h.cB[0], h.cB[1], h.rho * h.rho); });
    var r02 = R0 * R0, px, py;
    for (py = 0; py < size; py++) {
      var yv = (cy - py - 0.5) / sc - M[5] * T;
      for (px = 0; px < size; px++) {
        var xv = (px + 0.5 - cx) / sc;
        var x = (d * xv - b * yv) / det, y = (-c * xv + a * yv) / det;
        if (x * x + y * y > r02) continue;
        var inHole = false;
        for (var k = 0; k < holes.length; k += 3) {
          var hx = x - holes[k], hy = y - holes[k + 1];
          if (hx * hx + hy * hy < holes[k + 2]) { inHole = true; break; }
        }
        if (inHole) continue;
        var z = M[6] * x + M[7] * y + M[8] * T, idx = py * size + px;
        zb[idx] = z; cb[idx] = shTop; cov[idx] = 1;
      }
    }

    // the rim and the handles
    var nV = pos.length / 3, X = new Float32Array(nV), Y = new Float32Array(nV), Z = new Float32Array(nV), S = new Float32Array(nV), F = new Int8Array(nV), i;
    for (i = 0; i < nV; i++) {
      var p0 = pos[3 * i], p1 = pos[3 * i + 1], p2 = pos[3 * i + 2];
      X[i] = cx + sc * (M[0] * p0 + M[1] * p1 + M[2] * p2);
      Y[i] = cy - sc * (M[3] * p0 + M[4] * p1 + M[5] * p2);
      Z[i] = M[6] * p0 + M[7] * p1 + M[8] * p2;
      var n = [M[0] * nrm[3 * i] + M[1] * nrm[3 * i + 1] + M[2] * nrm[3 * i + 2],
               M[3] * nrm[3 * i] + M[4] * nrm[3 * i + 1] + M[5] * nrm[3 * i + 2],
               M[6] * nrm[3 * i] + M[7] * nrm[3 * i + 1] + M[8] * nrm[3 * i + 2]];
      S[i] = shadeOf(n); F[i] = n[2] >= 0 ? 1 : 0;
    }
    for (var t = 0; t < tris.length; t += 3) {
      var i0 = tris[t], i1 = tris[t + 1], i2 = tris[t + 2];
      var x0 = X[i0], y0 = Y[i0], x1 = X[i1], y1 = Y[i1], x2 = X[i2], y2 = Y[i2];
      var area = (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0);
      if (Math.abs(area) < 1e-9) continue;
      var front = F[i0] + F[i1] + F[i2] >= 2;
      var s0 = front ? S[i0] : INSIDE, s1 = front ? S[i1] : INSIDE, s2 = front ? S[i2] : INSIDE;
      var minx = Math.max(0, Math.floor(Math.min(x0, x1, x2))), maxx = Math.min(size - 1, Math.ceil(Math.max(x0, x1, x2)));
      var miny = Math.max(0, Math.floor(Math.min(y0, y1, y2))), maxy = Math.min(size - 1, Math.ceil(Math.max(y0, y1, y2)));
      var inv = 1 / area;
      for (py = miny; py <= maxy; py++) {
        var yy = py + 0.5;
        for (px = minx; px <= maxx; px++) {
          var xx = px + 0.5;
          var w0 = ((x1 - xx) * (y2 - yy) - (y1 - yy) * (x2 - xx)) * inv;
          var w1 = ((x2 - xx) * (y0 - yy) - (y2 - yy) * (x0 - xx)) * inv;
          var w2 = 1 - w0 - w1;
          if (w0 < 0 || w1 < 0 || w2 < 0) continue;
          var zz = w0 * Z[i0] + w1 * Z[i1] + w2 * Z[i2], id = py * size + px;
          if (zz <= zb[id]) continue;
          zb[id] = zz; cb[id] = w0 * s0 + w1 * s1 + w2 * s2; cov[id] = 1;
        }
      }
    }

    // down-sample into the canvas
    var out = img2.data, n2 = ss * ss;
    for (py = 0; py < W; py++) for (px = 0; px < W; px++) {
      var sum = 0, cnt = 0;
      for (var j = 0; j < ss; j++) for (var q = 0; q < ss; q++) {
        var id2 = (py * ss + j) * size + px * ss + q;
        if (cov[id2]) { sum += cb[id2]; cnt++; }
      }
      var o = 4 * (py * W + px);
      if (!cnt) { out[o + 3] = 0; continue; }
      var sh = sum / cnt;
      out[o] = Math.min(255, SURF[0] * sh); out[o + 1] = Math.min(255, SURF[1] * sh); out[o + 2] = Math.min(255, SURF[2] * sh);
      out[o + 3] = Math.round(255 * cnt / n2);
    }
    ctx.putImageData(img2, 0, 0);

    // edges and vertices, where the depth buffer shows them
    var k2 = W / size, tol = 0.02;
    function project(o) {
      var p = o.p, n = o.n;
      return [cx + sc * (M[0] * p[0] + M[1] * p[1] + M[2] * p[2]), cy - sc * (M[3] * p[0] + M[4] * p[1] + M[5] * p[2]), M[6] * p[0] + M[7] * p[1] + M[8] * p[2],
              M[6] * n[0] + M[7] * n[1] + M[8] * n[2]];
    }
    function seen(x, y, z) {
      var ix = Math.min(size - 1, Math.max(0, Math.floor(x))), iy = Math.min(size - 1, Math.max(0, Math.floor(y)));
      return z >= zb[iy * size + ix] - tol;
    }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var dppc = canvas.width / Math.max(1, canvas.clientWidth || canvas.width / 2), cssW = canvas.width / dppc;
    ctx.lineWidth = dppc * Math.max(0.8, 1.15 * cssW / 180);
    curves.forEach(function (cv) {
      var P = cv.pts.map(project);
      ctx.strokeStyle = cv.color; ctx.beginPath();
      var open = false;
      for (var m = 0; m + 1 < P.length; m++) {
        var vis = P[m][3] + P[m + 1][3] > -0.04 &&
          seen((P[m][0] + P[m + 1][0]) / 2, (P[m][1] + P[m + 1][1]) / 2, (P[m][2] + P[m + 1][2]) / 2);
        if (vis) {
          if (!open) { ctx.moveTo(P[m][0] * k2, P[m][1] * k2); open = true; }
          ctx.lineTo(P[m + 1][0] * k2, P[m + 1][1] * k2);
        } else open = false;
      }
      ctx.stroke();
    });
    var rad = dppc * Math.max(1.1, 2.15 * cssW / 180);
    ctx.fillStyle = INK;
    dots.forEach(function (p) {
      var q = project(p);
      if (q[3] < -0.02 || !seen(q[0], q[1], q[2])) return;
      ctx.beginPath(); ctx.arc(q[0] * k2, q[1] * k2, rad, 0, 2 * Math.PI); ctx.fill();
    });
  }

  /* ---------- the page ---------- */
  canvas.className = 'snark-figure';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', img.getAttribute('alt') || '');
  canvas.width = canvas.height = 2 * (img.width || 180);
  img.parentNode.replaceChild(canvas, img);

  var az = AZ0, anim = null;
  function resize() {
    var css = canvas.clientWidth || 180, dpr = window.devicePixelRatio || 1;
    var w = Math.max(64, Math.round(css * Math.max(1, dpr)));
    if (w !== W) {
      W = w; canvas.width = canvas.height = W; img2 = ctx.createImageData(W, W);
      SS = dpr >= 2 ? 1 : 2;
      render(az, SS === 1 ? 2 : SS);
    }
  }
  resize();
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);

  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var entry = canvas.closest ? canvas.closest('.entry') : null;
  function ease(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
  function turn() {
    if (still || anim) return;
    var t0 = null, DUR = 2800;
    anim = function (now) {
      if (t0 === null) t0 = now;
      var u = Math.min(1, (now - t0) / DUR);
      az = u < 1 ? AZ0 + 2 * Math.PI * ease(u) : AZ0;
      render(az, u < 1 ? SS : (SS === 1 ? 2 : SS));
      if (u < 1) requestAnimationFrame(anim); else anim = null;
    };
    requestAnimationFrame(anim);
  }
  if (entry) { entry.addEventListener('mouseenter', turn); entry.addEventListener('focusin', turn); }

  function sub(p, q) { return [p[0] - q[0], p[1] - q[1], p[2] - q[2]]; }
  function dot(p, q) { return p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; }
  function scale(p, s) { return [p[0] * s, p[1] * s, p[2] * s]; }
  function cross(p, q) { return [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; }
  function norm(p) { var l = Math.sqrt(dot(p, p)); return [p[0] / l, p[1] / l, p[2] / l]; }
})();
