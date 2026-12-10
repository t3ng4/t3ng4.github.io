var qrSvg = (function () {

  var ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  var BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

  function rawBytes(v) {
    var n = (16 * v + 128) * v + 64;
    if (v >= 2) {
      var a = Math.floor(v / 7) + 2;
      n -= (25 * a - 10) * a - 55;
      if (v >= 7) n -= 36;
    }
    return Math.floor(n / 8);
  }

  function mul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11D);
      z ^= ((y >>> i) & 1) * x;
    }
    return z;
  }

  function divisor(degree) {
    var d = [], root = 1, i, j;
    for (i = 0; i < degree - 1; i++) d.push(0);
    d.push(1);
    for (i = 0; i < degree; i++) {
      for (j = 0; j < degree; j++) {
        d[j] = mul(d[j], root);
        if (j + 1 < degree) d[j] ^= d[j + 1];
      }
      root = mul(root, 2);
    }
    return d;
  }

  function remainder(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ r.shift();
      r.push(0);
      div.forEach(function (c, i) { r[i] ^= mul(c, f); });
    });
    return r;
  }

  function codewords(bytes, v) {
    var dataLen = rawBytes(v) - ECC[v] * BLOCKS[v];
    var bits = [];
    var push = function (value, n) { for (var i = n - 1; i >= 0; i--) bits.push((value >>> i) & 1); };
    push(4, 4);                              // byte mode
    push(bytes.length, v < 10 ? 8 : 16);     // length
    bytes.forEach(function (b) { push(b, 8); });
    push(0, Math.min(4, dataLen * 8 - bits.length));
    push(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < dataLen * 8; pad ^= 0xEC ^ 0x11) push(pad, 8);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));

    var n = BLOCKS[v], raw = rawBytes(v), shortBlocks = n - raw % n, shortLen = Math.floor(raw / n);
    var blocks = [], div = divisor(ECC[v]), k = 0;
    for (var b = 0; b < n; b++) {
      var part = data.slice(k, k + shortLen - ECC[v] + (b < shortBlocks ? 0 : 1));
      k += part.length;
      var ecc = remainder(part, div);
      if (b < shortBlocks) part.push(null);  // placeholder so all blocks have the same length
      blocks.push(part.concat(ecc));
    }
    var out = [];
    for (var x = 0; x < blocks[0].length; x++) {
      for (var y = 0; y < n; y++) if (blocks[y][x] !== null) out.push(blocks[y][x]);
    }
    return out;
  }

  function matrix(data, v, mask) {
    var size = v * 4 + 17, m = [], fixed = [], x, y, i, j;
    for (y = 0; y < size; y++) { m.push(new Array(size).fill(0)); fixed.push(new Array(size).fill(false)); }
    var set = function (cx, cy, dark) { m[cy][cx] = dark ? 1 : 0; fixed[cy][cx] = true; };

    for (i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }   // timing
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function (p) {                    // finders
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), px = p[0] + dx, py = p[1] + dy;
        if (px >= 0 && px < size && py >= 0 && py < size) set(px, py, d !== 2 && d !== 4);
      }
    });
    if (v > 1) {                                                                      // alignment
      var num = Math.floor(v / 7) + 2;
      var stepA = Math.ceil((v * 4 + 4) / (num * 2 - 2)) * 2;
      var pos = [6];
      for (var p = size - 7; pos.length < num; p -= stepA) pos.splice(1, 0, p);
      for (i = 0; i < num; i++) for (j = 0; j < num; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === num - 1) || (i === num - 1 && j === 0)) continue;
        for (var ay = -2; ay <= 2; ay++) for (var ax = -2; ax <= 2; ax++) set(pos[i] + ax, pos[j] + ay, Math.max(Math.abs(ax), Math.abs(ay)) !== 1);
      }
    }
    var fmt = mask, rem = fmt;
    for (i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    var bits = ((fmt << 10) | rem) ^ 0x5412;
    var bit = function (n) { return (bits >>> n) & 1; };
    for (i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
    set(8, size - 8, 1);
    if (v >= 7) {                                                                     // version bits
      var r = v;
      for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var vb = (v << 12) | r;
      for (i = 0; i < 18; i++) {
        var dark = (vb >>> i) & 1, a = size - 11 + i % 3, c = Math.floor(i / 3);
        set(a, c, dark); set(c, a, dark);
      }
    }
    var k = 0;
    for (var right = size - 1; right >= 1; right -= 2) {                              // data
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (j = 0; j < 2; j++) {
          x = right - j;
          y = ((right + 1) & 2) === 0 ? size - 1 - vert : vert;
          if (!fixed[y][x] && k < data.length * 8) { m[y][x] = (data[k >>> 3] >>> (7 - (k & 7))) & 1; k++; }
        }
      }
    }
    var MASKS = [
      function (x, y) { return (x + y) % 2 === 0; },
      function (x, y) { return y % 2 === 0; },
      function (x) { return x % 3 === 0; },
      function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
      function (x, y) { return x * y % 2 + x * y % 3 === 0; },
      function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; },
      function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }
    ];
    for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (!fixed[y][x] && MASKS[mask](x, y)) m[y][x] ^= 1;
    return m;
  }

  function penalty(m) {
    var n = m.length, score = 0, dark = 0, x, y;
    for (var pass = 0; pass < 2; pass++) {
      for (y = 0; y < n; y++) {
        var line = '';
        for (x = 0; x < n; x++) line += pass ? m[x][y] : m[y][x];
        (line.match(/0{5,}|1{5,}/g) || []).forEach(function (run) { score += run.length - 2; });
        score += 40 * (line.match(/(?=00001011101|10111010000)/g) || []).length;
      }
    }
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
      dark += m[y][x];
      if (x < n - 1 && y < n - 1 && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) score += 3;
    }
    return score + 10 * Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n));
  }

  return function (text) {
    var bytes = Array.prototype.slice.call(new TextEncoder().encode(String(text || '')));
    if (!bytes.length) return '';
    var v = 1;
    while (v <= 10 && rawBytes(v) - ECC[v] * BLOCKS[v] < bytes.length + (v < 10 ? 2 : 3)) v++;
    if (v > 10) return '';
    var data = codewords(bytes, v), best = null, low = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      var m = matrix(data, v, mask), p = penalty(m);
      if (p < low) { low = p; best = m; }
    }
    var size = best.length + 8, path = '';
    best.forEach(function (row, y) {
      row.forEach(function (on, x) { if (on) path += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z'; });
    });
    return '<svg class="qr" viewBox="0 0 ' + size + ' ' + size + '" shape-rendering="crispEdges" role="img" aria-label="QR code">' +
      '<rect width="' + size + '" height="' + size + '" fill="#fff"/><path d="' + path + '" fill="#000"/></svg>';
  };
})();
