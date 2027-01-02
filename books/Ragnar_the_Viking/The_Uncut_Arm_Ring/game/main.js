(function () {
  "use strict";

  var WT = window.RagnarWarTable;
  var CODEX = window.RAGNAR_CODEX;
  var activeTab = "wartable";
  var wtState = WT.createState("reef_defense");
  var wtCanvas = document.getElementById("wtCanvas");
  var wtCtx = wtCanvas.getContext("2d");
  var wtNodesEl = document.getElementById("wtNodes");
  var wtRipples = [];
  var savedChoices = {};

  try {
    var raw = localStorage.getItem("ragnar_b1_companion_choices");
    if (raw) savedChoices = JSON.parse(raw) || {};
  } catch (_e) {}

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showTab(tabId) {
    activeTab = tabId;
    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-pane").forEach(function (p) {
      p.classList.toggle("is-active", p.id === "tab-" + tabId);
    });
    if (tabId === "wartable") {
      resizeWtCanvas();
      drawWtFrame(performance.now());
    }
  }
  document.querySelectorAll(".tab-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      showTab(b.dataset.tab);
    });
  });

  // --- War-Table ---
  function initWtNodes() {
    wtNodesEl.innerHTML = "";
    Object.keys(WT.NODES).forEach(function (id) {
      var n = WT.NODES[id];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wt-node";
      b.dataset.wtNode = id;
      b.style.left = n.x + "%";
      b.style.top = (n.y + 8) + "%";
      b.textContent = n.name;
      b.addEventListener("click", function () {
        if (wtState.status === "playing") runWtAction("row_steer", id);
      });
      wtNodesEl.appendChild(b);
    });
  }

  function resizeWtCanvas() {
    var rect = wtCanvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      var dpr = window.devicePixelRatio || 1;
      wtCanvas.width = Math.round(rect.width * dpr);
      wtCanvas.height = Math.round(rect.height * dpr);
    }
  }

  function addRipple(nodeId, color) {
    var n = WT.NODES[nodeId] || WT.NODES.skaldvik;
    wtRipples.push({ x: n.x / 100, y: n.y / 100, t: 0, color: color });
  }

  function drawWtFrame(ts) {
    var w = wtCanvas.width;
    var h = wtCanvas.height;
    if (!w || !h || !wtCtx) return;
    wtCtx.clearRect(0, 0, w, h);
    var t = (ts || 0) * 0.001;

    // Swell lines
    wtCtx.save();
    wtCtx.strokeStyle = "rgba(210, 232, 245, 0.14)";
    wtCtx.lineWidth = Math.max(1, w * 0.002);
    for (var i = 0; i < 6; i++) {
      var yBase = h * (0.28 + i * 0.11);
      wtCtx.beginPath();
      for (var x = 0; x <= w; x += w / 16) {
        var wy = yBase + Math.sin(x * 0.015 + t * 1.1 + i) * (h * 0.009);
        if (x === 0) wtCtx.moveTo(x, wy);
        else wtCtx.lineTo(x, wy);
      }
      wtCtx.stroke();
    }
    wtCtx.restore();

    // Braided-hemp routes
    wtCtx.save();
    wtCtx.setLineDash([Math.max(4, w * 0.008), Math.max(4, w * 0.007)]);
    wtCtx.strokeStyle = "rgba(229, 194, 122, 0.52)";
    wtCtx.lineWidth = Math.max(1.5, w * 0.0026);
    WT.ROUTES.forEach(function (pair) {
      var a = WT.NODES[pair[0]];
      var b = WT.NODES[pair[1]];
      wtCtx.beginPath();
      wtCtx.moveTo((w * a.x) / 100, (h * a.y) / 100);
      wtCtx.lineTo((w * b.x) / 100, (h * b.y) / 100);
      wtCtx.stroke();
    });
    wtCtx.restore();

    // Ebb-tide sandbar highlight
    var sb = WT.NODES.sandbar;
    var sbRad = w * (0.04 + (100 - wtState.tide) * 0.00055);
    var sbGrad = wtCtx.createRadialGradient((w * sb.x) / 100, (h * sb.y) / 100, 4, (w * sb.x) / 100, (h * sb.y) / 100, sbRad);
    sbGrad.addColorStop(0, wtState.raiderGrounded ? "rgba(219, 169, 92, 0.52)" : "rgba(214, 181, 118, 0.28)");
    sbGrad.addColorStop(1, "rgba(214, 181, 118, 0)");
    wtCtx.fillStyle = sbGrad;
    wtCtx.beginPath();
    wtCtx.arc((w * sb.x) / 100, (h * sb.y) / 100, sbRad, 0, Math.PI * 2);
    wtCtx.fill();

    // Watch-Crag beacon glow
    var bc = WT.NODES.watch_crag;
    var bPulse = 0.85 + Math.sin(t * 3.8) * 0.15;
    var bRad = w * (wtState.beaconLit ? 0.11 * bPulse : 0.045);
    var bGrad = wtCtx.createRadialGradient((w * bc.x) / 100, (h * bc.y) / 100, 2, (w * bc.x) / 100, (h * bc.y) / 100, bRad);
    bGrad.addColorStop(0, wtState.beaconLit ? "rgba(255, 198, 92, 0.72)" : "rgba(220, 180, 120, 0.22)");
    bGrad.addColorStop(1, "rgba(255, 150, 40, 0)");
    wtCtx.fillStyle = bGrad;
    wtCtx.beginPath();
    wtCtx.arc((w * bc.x) / 100, (h * bc.y) / 100, bRad, 0, Math.PI * 2);
    wtCtx.fill();

    // Fog veil over Sunken Teeth
    if (wtState.fogActive) {
      var fg = WT.NODES.sunken_teeth;
      var fx = w * (fg.x / 100 + Math.sin(t * 0.4) * 0.025);
      var fRad = w * 0.14;
      var fGrad = wtCtx.createRadialGradient(fx, (h * fg.y) / 100, 8, fx, (h * fg.y) / 100, fRad);
      fGrad.addColorStop(0, "rgba(230, 238, 245, 0.48)");
      fGrad.addColorStop(1, "rgba(230, 238, 245, 0)");
      wtCtx.fillStyle = fGrad;
      wtCtx.beginPath();
      wtCtx.arc(fx, (h * fg.y) / 100, fRad, 0, Math.PI * 2);
      wtCtx.fill();
    }

    // Ripples
    for (var r = wtRipples.length - 1; r >= 0; r--) {
      var rp = wtRipples[r];
      rp.t += 0.025;
      if (rp.t >= 1) {
        wtRipples.splice(r, 1);
        continue;
      }
      wtCtx.save();
      wtCtx.strokeStyle = rp.color;
      wtCtx.globalAlpha = 1 - rp.t;
      wtCtx.lineWidth = Math.max(2, w * 0.004);
      wtCtx.beginPath();
      wtCtx.arc(w * rp.x, h * rp.y, w * (0.015 + rp.t * 0.09), 0, Math.PI * 2);
      wtCtx.stroke();
      wtCtx.restore();
    }

    // Bronze compass rose bottom-left
    var cx = w * 0.07;
    var cy = h * 0.885;
    var cr = Math.min(w, h) * 0.046;
    wtCtx.save();
    wtCtx.translate(cx, cy);
    wtCtx.strokeStyle = "rgba(233, 200, 128, 0.65)";
    wtCtx.lineWidth = Math.max(1, w * 0.0018);
    wtCtx.beginPath();
    wtCtx.arc(0, 0, cr, 0, Math.PI * 2);
    wtCtx.stroke();
    wtCtx.rotate(Math.sin(t * 0.6) * 0.04);
    wtCtx.fillStyle = "rgba(233, 200, 128, 0.85)";
    wtCtx.beginPath();
    wtCtx.moveTo(0, -cr * 1.1);
    wtCtx.lineTo(cr * 0.2, 0);
    wtCtx.lineTo(0, cr * 1.1);
    wtCtx.lineTo(-cr * 0.2, 0);
    wtCtx.closePath();
    wtCtx.fill();
    wtCtx.restore();
  }

  function renderWtUI() {
    var sc = WT.SCENARIOS[wtState.scenarioId];
    document.getElementById("wtTitle").textContent = sc.title;
    document.getElementById("wtSubtitle").textContent = sc.objective;
    document.getElementById("wtTurnPill").textContent = "Turn " + wtState.turn + " / " + wtState.maxTurns;
    document.getElementById("wtHullPill").textContent = "Hull " + wtState.hull + "%";
    document.getElementById("wtCrewPill").textContent = "Crew " + wtState.crew + "%";
    document.getElementById("wtFleetPill").textContent = "Fleet " + wtState.fleet + "%";
    document.getElementById("wtTidePill").textContent = "Tide " + wtState.tide + "%";
    document.getElementById("wtBeaconPill").textContent = wtState.beaconLit ? "Beacon Lit" : "Beacon Cold";
    document.getElementById("wtBeaconPill").className = "wt-pill" + (wtState.beaconLit ? " ok" : "");
    document.getElementById("wtHullPill").className = "wt-pill " + (wtState.hull >= 60 ? "ok" : wtState.hull >= 30 ? "warn" : "danger");

    var pn = WT.NODES[wtState.playerNode] || WT.NODES.skaldvik;
    var rn = WT.NODES[wtState.raiderNode] || WT.NODES.outer_sound;
    var pPin = document.getElementById("wtPlayerPin");
    var rPin = document.getElementById("wtRaiderPin");
    pPin.src = wtState.scenarioId === "crossing" ? "tokens/tok_faering.webp" : "tokens/tok_knarr.webp";
    pPin.style.left = pn.x + "%";
    pPin.style.top = (pn.y - 3) + "%";
    rPin.style.left = rn.x + "%";
    rPin.style.top = (rn.y - 3) + "%";
    rPin.hidden = wtState.scenarioId === "crossing";

    document.querySelectorAll("[data-wt-node]").forEach(function (el) {
      el.classList.toggle("is-player", el.dataset.wtNode === wtState.playerNode);
      el.classList.toggle("is-raider", wtState.scenarioId !== "crossing" && el.dataset.wtNode === wtState.raiderNode);
    });
    document.querySelectorAll("[data-wt-scen]").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.wtScen === wtState.scenarioId);
    });
    document.querySelectorAll("[data-wt-action]").forEach(function (b) {
      b.disabled = wtState.status !== "playing";
    });

    var out = document.getElementById("wtOutcome");
    if (wtState.status === "playing") {
      out.hidden = true;
    } else {
      out.hidden = false;
      out.className = "wt-outcome " + (wtState.status === "victory" ? "win" : "loss");
      out.textContent = (wtState.status === "victory" ? "Victory — " : "Defeat — ") + wtState.rank + " · Score " + wtState.score + " / 100";
    }
    document.getElementById("wtLog").innerHTML = wtState.log.map(function (line) {
      return "<p>" + esc(line) + "</p>";
    }).join("");
  }

  function runWtAction(actionId, targetNodeId) {
    wtState = WT.applyAction(wtState, actionId, targetNodeId);
    var color = actionId === "sound_beacon" ? "#ffcb6b" : actionId === "brace_shields" ? "#6ecba1" : actionId === "read_ebb" ? "#8ad0eb" : "#e9c475";
    addRipple(wtState.playerNode, color);
    if (wtState.raiderGrounded) addRipple("sandbar", "#e08c55");
    renderWtUI();
    drawWtFrame(performance.now());
  }

  document.querySelectorAll("[data-wt-action]").forEach(function (b) {
    b.addEventListener("click", function () { runWtAction(b.dataset.wtAction); });
  });
  document.querySelectorAll("[data-wt-scen]").forEach(function (b) {
    b.addEventListener("click", function () {
      wtState = WT.createState(b.dataset.wtScen);
      addRipple(wtState.playerNode, "#e9c475");
      renderWtUI();
    });
  });
  document.getElementById("wtResetBtn").addEventListener("click", function () {
    wtState = WT.createState(wtState.scenarioId);
    addRipple(wtState.playerNode, "#e9c475");
    renderWtUI();
  });

  // --- Myth Cards, Choices & Xref ---
  function closeAllMythDrawers() {
    document.querySelectorAll(".myth-drawer").forEach(function (d) { d.hidden = true; });
    document.querySelectorAll("[data-myth-trigger]").forEach(function (t) { t.setAttribute("aria-expanded", "false"); });
  }

  function renderCodex() {
    var mcMount = document.getElementById("mythCardsMount");
    mcMount.innerHTML = CODEX.mythCards.map(function (mc) {
      var d = CODEX.mythDetails[mc.id];
      return (
        '<div class="myth-wrap" data-myth-id="' + esc(mc.id) + '">' +
        '<button type="button" class="myth-trigger" data-myth-trigger="' + esc(mc.id) + '" aria-expanded="false" aria-controls="myth-drawer-' + esc(mc.id) + '">' +
        '<span class="myth-glyph">+</span>' + esc(d.title) + ' <span class="muted">(' + esc(mc.first_chapter) + ' · ' + mc.linkbacks.length + ' link-back)</span>' +
        '</button>' +
        '<div id="myth-drawer-' + esc(mc.id) + '" class="myth-drawer" hidden role="region" aria-label="' + esc(d.title) + '">' +
        '<div class="myth-head"><span class="myth-badge">' + esc(d.badge) + '</span>' +
        '<button type="button" class="myth-close" data-myth-close="' + esc(mc.id) + '">Close ×</button></div>' +
        '<p><strong>For Young Readers:</strong> ' + esc(d.child) + '</p>' +
        '<p><strong>Why it matters:</strong> ' + esc(d.why) + '</p>' +
        '<details class="myth-grownup"><summary>Grown-up source note (4-layer separation)</summary><ul>' +
        '<li><strong>Attested Norse Myth:</strong> ' + esc(d.attested) + '</li>' +
        '<li><strong>Historical Grounding:</strong> ' + esc(d.historical) + '</li>' +
        '<li><strong>Game Reference (SotF):</strong> ' + esc(d.game) + '</li>' +
        '<li><strong>Original Book Invention:</strong> ' + esc(d.book) + '</li>' +
        '</ul></details></div></div>'
      );
    }).join("");

    mcMount.querySelectorAll("[data-myth-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var drawer = document.getElementById("myth-drawer-" + btn.dataset.mythTrigger);
        var open = drawer.hidden;
        closeAllMythDrawers();
        if (open) {
          drawer.hidden = false;
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
    mcMount.querySelectorAll("[data-myth-close]").forEach(function (btn) {
      btn.addEventListener("click", closeAllMythDrawers);
    });

    var chMount = document.getElementById("choicesMount");
    chMount.innerHTML = Object.keys(CODEX.choices).map(function (slug) {
      var c = CODEX.choices[slug];
      var opts = c.options.map(function (opt, i) {
        var letter = i === 0 ? "A" : "B";
        return (
          '<button type="button" class="choice-btn" data-choice-slug="' + esc(slug) + '" data-branch="' + letter + '" aria-pressed="false">' +
          '<span class="choice-letter">' + letter + '</span>' +
          '<span class="choice-copy"><strong>' + esc(opt.label) + '</strong><small>' + esc(opt.outcome) + '</small></span>' +
          '</button>'
        );
      }).join("");
      return (
        '<article class="choice-box">' +
        '<div class="choice-eyebrow">Reader Choice ' + esc(c.num) + ' · ' + esc(c.chapter) + '</div>' +
        '<h3>' + esc(c.question) + '</h3>' +
        '<div class="choice-grid">' + opts + '</div>' +
        '<div class="choice-note" data-choice-status="' + esc(slug) + '">Select Branch A or Branch B.</div>' +
        '</article>'
      );
    }).join("");

    function applyChoiceUI() {
      Object.keys(savedChoices).forEach(function (slug) {
        var br = savedChoices[slug];
        document.querySelectorAll('[data-choice-slug="' + slug + '"]').forEach(function (b) {
          var active = b.dataset.branch === br;
          b.classList.toggle("is-selected", active);
          b.setAttribute("aria-pressed", String(active));
        });
        var st = document.querySelector('[data-choice-status="' + slug + '"]');
        if (st) st.textContent = "Recorded Branch " + br + ".";
      });
    }
    chMount.querySelectorAll(".choice-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        savedChoices[btn.dataset.choiceSlug] = btn.dataset.branch;
        try { localStorage.setItem("ragnar_b1_companion_choices", JSON.stringify(savedChoices)); } catch (_e) {}
        applyChoiceUI();
      });
    });
    applyChoiceUI();

    document.getElementById("xrefBody").innerHTML = CODEX.xref.map(function (x) {
      var cls = x.cat === "active" ? "tag-impl" : x.cat === "held" ? "tag-held" : x.cat === "quarantine" ? "tag-quarantine" : "tag-aom";
      return (
        '<tr data-xref-cat="' + esc(x.cat) + '">' +
        '<td><strong>' + esc(x.item) + '</strong><br><small class="muted">' + esc(x.src) + '</small></td>' +
        '<td><span class="xref-tag ' + cls + '">' + esc(x.status) + '</span></td>' +
        '<td>' + esc(x.where) + '</td><td>' + esc(x.note) + '</td></tr>'
      );
    }).join("");

    document.querySelectorAll("[data-xref-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        var cat = b.dataset.xrefFilter;
        document.querySelectorAll("[data-xref-filter]").forEach(function (x) { x.classList.toggle("is-active", x === b); });
        document.querySelectorAll("#xrefBody tr").forEach(function (tr) {
          tr.hidden = cat !== "all" && tr.dataset.xrefCat !== cat;
        });
      });
    });
  }

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closeAllMythDrawers();
  });
  window.addEventListener("resize", function () {
    if (activeTab === "wartable") resizeWtCanvas();
  });

  function animLoop(ts) {
    if (activeTab === "wartable") drawWtFrame(ts);
    requestAnimationFrame(animLoop);
  }

  initWtNodes();
  renderWtUI();
  renderCodex();
  resizeWtCanvas();
  requestAnimationFrame(animLoop);
})();
