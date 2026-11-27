/* Bharat in Numbers — app.js
   Wires the page together: stat cards, charts, section tabs (with hash
   routing so every section has its own link), the searchable/sortable
   states table, the dark/light theme toggle, and chart tooltips. */

(function () {
  "use strict";
  var D = window.INDIA_DATA;

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function fmtNum(n) { return n.toLocaleString("en-IN"); }
  function fmtMillions(n) { return (n / 1e6).toFixed(1) + "M"; }

  function renderCards(containerId, cards) {
    var box = $(containerId);
    if (!box) return;
    box.innerHTML = cards.map(function (c) {
      return '<div class="stat-card' + (c.accent ? " accent" : "") + '">' +
        '<div class="stat-value">' + c.value + "</div>" +
        '<div class="stat-label">' + c.label + "</div>" +
        '<div class="stat-source">' + c.source + "</div></div>";
    }).join("");
  }

  /* ---------- charts ---------- */
  function popItems() {
    return D.populationTrend.map(function (d) {
      return {
        label: String(d.year), value: d.millions,
        tip: d.year + ": " + d.label + (d.estimate ? " (UN WPP 2024)" : " (Census of India)"),
        cls: d.estimate ? "bar-accent" : "bar"
      };
    });
  }
  function gdpItems() {
    return D.gdpSeries.map(function (d) {
      return { label: String(d.year), value: d.billions, tip: d.year + ": " + d.label + " (World Bank)" };
    });
  }

  function renderCharts() {
    Charts.barChart($("overviewPopChart"), popItems(), { height: 260 });
    Charts.barChart($("overviewGdpChart"), gdpItems(), { height: 260 });
    Charts.barChart($("peoplePopChart"), popItems(), { height: 300 });
    Charts.donutChart($("ageDonut"), D.ageStructure);
    Charts.barChart($("urbanChart"), D.urbanShare.map(function (d) {
      return { label: d.label, value: d.pct, tip: d.label + ": " + d.pct + "% urban", cls: "bar-teal" };
    }), { height: 220 });
    Charts.barChart($("sexRatioChart"), D.sexRatio.map(function (d) {
      return { label: d.label, value: d.value, tip: d.label + ": " + d.value + " females per 1,000 males", cls: "bar-teal" };
    }), { height: 220 });
    Charts.barChart($("economyGdpChart"), gdpItems(), { height: 320 });
    Charts.barChart($("perCapitaChart"), D.perCapita.map(function (d) {
      return { label: "2024", value: d.dollars, tip: "GDP per person, 2024: " + d.label2 + " (World Bank)", cls: "bar-accent" };
    }), { height: 220 });

    var top10 = D.states.slice().sort(function (a, b) { return b.pop - a.pop; }).slice(0, 10);
    Charts.hBarChart($("topStatesChart"), top10.map(function (s) {
      return {
        label: s.name, value: s.pop, display: fmtMillions(s.pop),
        tip: s.name + ": " + fmtNum(s.pop) + " people (Census 2011)"
      };
    }), { labelW: 150 });

    Charts.hBarChart($("languageChart"), D.languages.map(function (l) {
      return {
        label: l.name, value: l.pct, display: l.pct.toFixed(2) + "%",
        tip: l.name + ": " + l.pct.toFixed(2) + "% of population (Census 2011)",
        cls: l.name === "Hindi" ? "bar-accent" : (l.name === "All other languages" ? "bar-alt" : "bar")
      };
    }), { labelW: 160, rowH: 28 });

    Charts.barChart($("literacyChart"), D.literacy.map(function (d) {
      return { label: d.label, value: d.pct, tip: d.label + ": " + d.pct + "% literate (Census 2011)", cls: "bar-teal" };
    }), { height: 240 });
    Charts.meterChart($("healthChart"), D.health);
  }

  /* ---------- states table ---------- */
  var tableState = { query: "", sortKey: "pop", sortDir: -1 };

  function renderStates() {
    var rows = D.states.filter(function (s) {
      return s.name.toLowerCase().indexOf(tableState.query) !== -1;
    });
    rows.sort(function (a, b) {
      var k = tableState.sortKey, av = a[k], bv = b[k];
      if (typeof av === "string") return tableState.sortDir * av.localeCompare(bv);
      return tableState.sortDir * (av - bv);
    });
    $("statesBody").innerHTML = rows.map(function (s) {
      return "<tr><td>" + s.name + "</td>" +
        '<td><span class="kind-tag' + (s.type === "Union territory" ? " ut" : "") + '">' + s.type + "</span></td>" +
        '<td class="num">' + fmtNum(s.pop) + "</td>" +
        '<td class="num">' + fmtNum(s.density) + "</td>" +
        '<td class="num">' + fmtNum(s.sexRatio) + "</td></tr>";
    }).join("");
    $("stateCount").textContent = "Showing " + rows.length + " of " + D.states.length + " states & union territories";
  }

  function wireTable() {
    $("stateSearch").addEventListener("input", function (e) {
      tableState.query = e.target.value.trim().toLowerCase();
      renderStates();
    });
    var btns = document.querySelectorAll(".sort-btn");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-sort");
        if (tableState.sortKey === key) {
          tableState.sortDir = -tableState.sortDir;
        } else {
          tableState.sortKey = key;
          tableState.sortDir = key === "name" || key === "type" ? 1 : -1;
        }
        btns.forEach(function (b) { b.classList.remove("sorted-asc", "sorted-desc"); });
        btn.classList.add(tableState.sortDir === 1 ? "sorted-asc" : "sorted-desc");
        renderStates();
      });
    });
    document.querySelector('.sort-btn[data-sort="pop"]').classList.add("sorted-desc");
  }

  /* ---------- tabs + hash routing ---------- */
  var SECTIONS = ["overview", "people", "economy", "states", "languages", "health"];

  function showSection(name) {
    if (SECTIONS.indexOf(name) === -1) name = "overview";
    SECTIONS.forEach(function (s) {
      $("section-" + s).classList.toggle("is-active", s === name);
    });
    document.querySelectorAll(".tab").forEach(function (t) {
      t.classList.toggle("is-active", t.getAttribute("data-section") === name);
    });
  }

  function wireTabs() {
    document.querySelectorAll(".tab").forEach(function (t) {
      t.addEventListener("click", function () {
        var name = t.getAttribute("data-section");
        showSection(name);
        if (location.hash !== "#" + name) location.hash = name;
      });
    });
    window.addEventListener("hashchange", function () {
      showSection(location.hash.replace("#", ""));
    });
    showSection(location.hash.replace("#", "") || "overview");
  }

  /* ---------- theme toggle ---------- */
  function wireTheme() {
    var btn = $("themeToggle");
    btn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
      btn.textContent = dark ? "Dark mode" : "Light mode";
    });
  }

  /* ---------- tooltips ---------- */
  function wireTooltips() {
    var tip = $("tooltip");
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest ? e.target.closest("[data-tip]") : null;
      if (!t) { tip.classList.remove("show"); return; }
      tip.textContent = t.getAttribute("data-tip");
      tip.classList.add("show");
    });
    document.addEventListener("mousemove", function (e) {
      tip.style.left = Math.min(e.clientX + 14, window.innerWidth - 290) + "px";
      tip.style.top = (e.clientY + 16) + "px";
    });
    document.addEventListener("mouseout", function (e) {
      if (!e.target.closest || !e.target.closest("[data-tip]")) tip.classList.remove("show");
    });
  }

  /* ---------- boot ---------- */
  renderCards("headlineCards", D.headline);
  renderCards("peopleCards", D.peopleCards);
  renderCards("economyCards", D.economyCards);
  renderCards("languageCards", D.languageCards);
  renderCards("healthCards", D.healthCards);
  renderCharts();
  renderStates();
  wireTable();
  wireTabs();
  wireTheme();
  wireTooltips();
})();
