/* Bharat in Numbers — charts.js
   Hand-rolled SVG chart builders. No libraries, no network.
   Every bar carries a data-tip attribute; app.js turns those into tooltips. */

var Charts = (function () {
  var NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs) {
    var node = document.createElementNS(NS, tag);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  }

  function text(x, y, str, anchor) {
    var t = el("text", { x: x, y: y, "text-anchor": anchor || "middle" });
    t.textContent = str;
    return t;
  }

  function niceMax(v) {
    var pow = Math.pow(10, Math.floor(Math.log10(v)));
    var n = v / pow;
    var step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
    return step * pow;
  }

  function fmt(v) {
    if (v >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + "k";
    return String(Math.round(v * 10) / 10);
  }

  /* Vertical bar chart.
     items: [{label, value, tip, cls}]  opts: {width, height, valueFmt} */
  function barChart(container, items, opts) {
    opts = opts || {};
    var W = opts.width || 560, H = opts.height || 300;
    var padL = 44, padR = 10, padT = 14, padB = 30;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var max = niceMax(Math.max.apply(null, items.map(function (d) { return d.value; })));
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" });

    for (var g = 0; g <= 4; g++) {
      var gv = max * g / 4, gy = padT + plotH - plotH * g / 4;
      svg.appendChild(el("line", { x1: padL, x2: W - padR, y1: gy, y2: gy, "class": "grid-line" }));
      svg.appendChild(text(padL - 6, gy + 4, fmt(gv), "end"));
    }
    svg.appendChild(el("line", { x1: padL, x2: W - padR, y1: padT + plotH, y2: padT + plotH, "class": "axis" }));

    var slot = plotW / items.length, bw = Math.min(46, slot * 0.62);
    items.forEach(function (d, i) {
      var h = plotH * d.value / max;
      var x = padL + slot * i + (slot - bw) / 2;
      var rect = el("rect", {
        x: x, y: padT + plotH - h, width: bw, height: h,
        "class": d.cls || "bar", "data-tip": d.tip || (d.label + ": " + d.value)
      });
      svg.appendChild(rect);
      svg.appendChild(text(x + bw / 2, H - padB + 16, d.label));
    });

    container.innerHTML = "";
    container.appendChild(svg);
  }

  /* Horizontal bar chart (for ranked lists like states and languages).
     items: [{label, value, tip, cls, display}] */
  function hBarChart(container, items, opts) {
    opts = opts || {};
    var W = opts.width || 560, rowH = opts.rowH || 30;
    var padL = opts.labelW || 150, padR = 64, padT = 8;
    var H = padT * 2 + rowH * items.length;
    var plotW = W - padL - padR;
    var max = Math.max.apply(null, items.map(function (d) { return d.value; }));
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" });

    items.forEach(function (d, i) {
      var y = padT + i * rowH, h = rowH * 0.58;
      var w = plotW * d.value / max;
      svg.appendChild(text(padL - 8, y + h / 2 + 4, d.label, "end"));
      svg.appendChild(el("rect", {
        x: padL, y: y, width: Math.max(w, 2), height: h,
        "class": d.cls || "bar", "data-tip": d.tip || (d.label + ": " + d.value)
      }));
      svg.appendChild(text(padL + w + 6, y + h / 2 + 4, d.display || String(d.value), "start"));
    });

    container.innerHTML = "";
    container.appendChild(svg);
  }

  /* Donut chart with a legend.
     items: [{label, pct}] — percentages of 100. */
  function donutChart(container, items, opts) {
    opts = opts || {};
    var W = opts.width || 560, H = 240;
    var cx = 120, cy = H / 2, r = 84, inner = 48;
    var colors = ["#2f4b8f", "#e07b1f", "#0e7c7b", "#7fa3d9", "#c9a227"];
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" });
    var start = -Math.PI / 2;

    items.forEach(function (d, i) {
      var sweep = (d.pct / 100) * Math.PI * 2;
      var end = start + sweep;
      var large = sweep > Math.PI ? 1 : 0;
      var x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
      var x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
      var x3 = cx + inner * Math.cos(end), y3 = cy + inner * Math.sin(end);
      var x4 = cx + inner * Math.cos(start), y4 = cy + inner * Math.sin(start);
      var path = "M" + x1 + " " + y1 +
        " A" + r + " " + r + " 0 " + large + " 1 " + x2 + " " + y2 +
        " L" + x3 + " " + y3 +
        " A" + inner + " " + inner + " 0 " + large + " 0 " + x4 + " " + y4 + " Z";
      var seg = el("path", { d: path, fill: colors[i % colors.length], "data-tip": d.label + ": " + d.pct + "%" });
      seg.setAttribute("class", "donut-seg");
      svg.appendChild(seg);
      start = end;
    });

    var ly = cy - (items.length * 24) / 2 + 8;
    items.forEach(function (d, i) {
      svg.appendChild(el("rect", { x: 240, y: ly + i * 24 - 10, width: 12, height: 12, fill: colors[i % colors.length] }));
      var t = text(260, ly + i * 24, d.label + " — " + d.pct + "%", "start");
      t.setAttribute("class", "donut-label");
      svg.appendChild(t);
    });

    container.innerHTML = "";
    container.appendChild(svg);
  }

  /* Two meter bars, each on its own scale (health section).
     items: [{label, value, max, display}] */
  function meterChart(container, items) {
    var W = 560, rowH = 56, padL = 12, padR = 12, H = rowH * items.length + 10;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" });
    items.forEach(function (d, i) {
      var y = 8 + i * rowH;
      var label = text(padL, y + 14, d.label, "start");
      label.setAttribute("class", "donut-label");
      svg.appendChild(label);
      svg.appendChild(el("rect", { x: padL, y: y + 22, width: W - padL - padR, height: 14, style: "fill:var(--line)", rx: 7 }));
      svg.appendChild(el("rect", {
        x: padL, y: y + 22, width: (W - padL - padR) * d.value / d.max, height: 14,
        "class": i === 0 ? "bar-teal" : "bar-accent", rx: 7,
        "data-tip": d.label + ": " + d.display + " (scale 0–" + d.max + ")"
      }));
      var v = text(W - padR, y + 14, d.display, "end");
      v.setAttribute("class", "donut-label");
      svg.appendChild(v);
    });
    container.innerHTML = "";
    container.appendChild(svg);
  }

  return { barChart: barChart, hBarChart: hBarChart, donutChart: donutChart, meterChart: meterChart };
})();
