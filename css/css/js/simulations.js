document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. DIGITAL LOGIC GATE SIMULATOR
     ========================================================= */
  const GATE_CONFIGS = {
    AND: {
      expr: "Y = A · B",
      desc: "Outputs logic HIGH (1) only when both Input A and Input B are HIGH (1).",
      eval: (a, b) => (a && b ? 1 : 0)
    },
    OR: {
      expr: "Y = A + B",
      desc: "Outputs logic HIGH (1) when at least one input (A or B) is HIGH (1).",
      eval: (a, b) => (a || b ? 1 : 0)
    },
    NAND: {
      expr: "Y = (A · B)'",
      desc: "Universal gate that outputs logic LOW (0) only when both A and B are HIGH (1).",
      eval: (a, b) => (!(a && b) ? 1 : 0)
    },
    NOR: {
      expr: "Y = (A + B)'",
      desc: "Universal gate that outputs logic HIGH (1) only when both A and B are LOW (0).",
      eval: (a, b) => (!(a || b) ? 1 : 0)
    },
    XOR: {
      expr: "Y = A ⊕ B",
      desc: "Exclusive-OR outputs logic HIGH (1) when inputs A and B are different.",
      eval: (a, b) => (a !== b ? 1 : 0)
    },
    XNOR: {
      expr: "Y = (A ⊕ B)'",
      desc: "Equivalence gate that outputs logic HIGH (1) when inputs A and B are equal.",
      eval: (a, b) => (a === b ? 1 : 0)
    }
  };

  let currentGate = "AND";
  let inputA = 0;
  let inputB = 0;

  const gateTabs = document.querySelectorAll(".gate-tab");
  const toggleA = document.getElementById("inputAToggle");
  const toggleB = document.getElementById("inputBToggle");
  const voltA = document.getElementById("voltA");
  const voltB = document.getElementById("voltB");
  const outputLed = document.getElementById("outputLed");
  const voltY = document.getElementById("voltY");
  const booleanExpr = document.getElementById("booleanExpr");
  const gateDescription = document.getElementById("gateDescription");
  const activeGateBadge = document.getElementById("activeGateBadge");
  const tableOutHeader = document.getElementById("tableOutHeader");
  const truthTableBody = document.getElementById("truthTableBody");

  function formatLogicLevel(bit) {
    return bit ? "5.0 V (HIGH)" : "0.0 V (LOW)";
  }

  function renderLogicSim() {
    const cfg = GATE_CONFIGS[currentGate];
    const y = cfg.eval(Boolean(inputA), Boolean(inputB));

    if (toggleA) {
      toggleA.textContent = String(inputA);
      toggleA.classList.toggle("is-high", Boolean(inputA));
    }
    if (toggleB) {
      toggleB.textContent = String(inputB);
      toggleB.classList.toggle("is-high", Boolean(inputB));
    }
    if (voltA) voltA.textContent = formatLogicLevel(inputA);
    if (voltB) voltB.textContent = formatLogicLevel(inputB);

    if (outputLed) {
      outputLed.textContent = String(y);
      outputLed.classList.toggle("is-high", Boolean(y));
    }
    if (voltY) voltY.textContent = formatLogicLevel(y);

    if (booleanExpr) booleanExpr.textContent = cfg.expr;
    if (gateDescription) gateDescription.textContent = cfg.desc;
    if (activeGateBadge) activeGateBadge.textContent = `GATE: ${currentGate}`;
    if (tableOutHeader) tableOutHeader.textContent = `Y (${currentGate})`;

    if (truthTableBody) {
      const rows = [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1]
      ];
      truthTableBody.innerHTML = rows
        .map(([a, b]) => {
          const out = cfg.eval(Boolean(a), Boolean(b));
          const isCurrent = a === inputA && b === inputB;
          return `
            <tr class="${isCurrent ? "active-row" : ""}">
              <td>${a}</td>
              <td>${b}</td>
              <td>${out}</td>
            </tr>
          `;
        })
        .join("");
    }
  }

  gateTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      gateTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentGate = tab.getAttribute("data-gate") || "AND";
      renderLogicSim();
    });
  });

  toggleA?.addEventListener("click", () => {
    inputA = inputA ? 0 : 1;
    renderLogicSim();
  });

  toggleB?.addEventListener("click", () => {
    inputB = inputB ? 0 : 1;
    renderLogicSim();
  });

  renderLogicSim();

  /* =========================================================
     2. ANALOG CIRCUIT PARAMETER SLIDERS & LIVE WAVEFORM
     ========================================================= */
  let circuitMode = "rc"; // "rc" | "divider"

  const modeBtns = document.querySelectorAll(".mode-btn");
  const sliderR = document.getElementById("sliderR");
  const sliderC = document.getElementById("sliderC");
  const sliderR2 = document.getElementById("sliderR2");
  const sliderVin = document.getElementById("sliderVin");
  const sliderFreq = document.getElementById("sliderFreq");
  const resetAnalogBtn = document.getElementById("resetAnalogBtn");

  const capControlRow = document.getElementById("capControlRow");
  const res2ControlRow = document.getElementById("res2ControlRow");
  const freqControlRow = document.getElementById("freqControlRow");

  const valR = document.getElementById("valR");
  const valC = document.getElementById("valC");
  const valR2 = document.getElementById("valR2");
  const valVin = document.getElementById("valVin");
  const valFreq = document.getElementById("valFreq");
  const metricsStrip = document.getElementById("analogMetricsStrip");
  const canvas = document.getElementById("scopeCanvas");
  const ctx = canvas?.getContext("2d");

  function formatResistance(ohms) {
    return ohms >= 1000 ? `${(ohms / 1000).toFixed(2)} kΩ` : `${ohms.toFixed(0)} Ω`;
  }

  function formatFrequency(hz) {
    return hz >= 1000 ? `${(hz / 1000).toFixed(2)} kHz` : `${hz.toFixed(0)} Hz`;
  }

  function updateAnalogSim() {
    const r1 = Number(sliderR?.value || 1000);
    const cMicro = Number(sliderC?.value || 1);
    const cFarads = cMicro * 1e-6;
    const r2 = Number(sliderR2?.value || 2000);
    const vin = Number(sliderVin?.value || 5);
    const freq = Number(sliderFreq?.value || 160);

    if (valR) valR.textContent = formatResistance(r1);
    if (valC) valC.textContent = `${cMicro.toFixed(2)} µF`;
    if (valR2) valR2.textContent = formatResistance(r2);
    if (valVin) valVin.textContent = `${vin.toFixed(1)} V`;
    if (valFreq) valFreq.textContent = formatFrequency(freq);

    if (capControlRow) capControlRow.hidden = circuitMode !== "rc";
    if (res2ControlRow) res2ControlRow.hidden = circuitMode !== "divider";
    if (freqControlRow) freqControlRow.hidden = circuitMode !== "rc";

    let voutPeak = 0;
    let gainRatio = 1;
    let phaseRad = 0;

    if (circuitMode === "rc") {
      const fc = 1 / (2 * Math.PI * r1 * cFarads);
      const ratio = freq / fc;
      gainRatio = 1 / Math.sqrt(1 + ratio * ratio);
      phaseRad = -Math.atan(ratio);
      voutPeak = vin * gainRatio;
      const gainDb = 20 * Math.log10(Math.max(gainRatio, 1e-6));

      if (metricsStrip) {
        metricsStrip.innerHTML = `
          <div class="sim-metric-box">
            <span class="sim-metric-label">Cutoff Freq (fc)</span>
            <span class="sim-metric-value mono">${formatFrequency(fc)}</span>
          </div>
          <div class="sim-metric-box">
            <span class="sim-metric-label">Peak Vout</span>
            <span class="sim-metric-value mono">${voutPeak.toFixed(2)} V</span>
          </div>
          <div class="sim-metric-box">
            <span class="sim-metric-label">Gain (dB)</span>
            <span class="sim-metric-value mono">${gainDb.toFixed(1)} dB</span>
          </div>
        `;
      }
    } else {
      gainRatio = r2 / (r1 + r2);
      voutPeak = vin * gainRatio;
      const currentMa = ((vin / (r1 + r2)) * 1000).toFixed(2);

      if (metricsStrip) {
        metricsStrip.innerHTML = `
          <div class="sim-metric-box">
            <span class="sim-metric-label">Output Vout</span>
            <span class="sim-metric-value mono">${voutPeak.toFixed(2)} V</span>
          </div>
          <div class="sim-metric-box">
            <span class="sim-metric-label">Division Ratio</span>
            <span class="sim-metric-value mono">${gainRatio.toFixed(3)}</span>
          </div>
          <div class="sim-metric-box">
            <span class="sim-metric-label">Branch Current</span>
            <span class="sim-metric-value mono">${currentMa} mA</span>
          </div>
        `;
      }
    }

    drawOscilloscope(vin, voutPeak, phaseRad);
  }

  function drawOscilloscope(vinPeak, voutPeak, phaseRad) {
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const midY = h / 2;
    const maxScaleVolts = 16;
    const ampScale = (h * 0.42) / maxScaleVolts;

    ctx.clearRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 46) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Center zero axis
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(w, midY);
    ctx.stroke();

    // Input sine wave (2 cycles across width)
    ctx.strokeStyle = "#3b82f6";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const theta = (x / w) * Math.PI * 4;
      const y = midY - Math.sin(theta) * vinPeak * ampScale;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Output wave
    ctx.strokeStyle = "#00f5d4";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const theta = (x / w) * Math.PI * 4 + phaseRad;
      const y = midY - Math.sin(theta) * voutPeak * ampScale;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      circuitMode = btn.getAttribute("data-mode") || "rc";
      updateAnalogSim();
    });
  });

  [sliderR, sliderC, sliderR2, sliderVin, sliderFreq].forEach((slider) => {
    slider?.addEventListener("input", updateAnalogSim);
  });

  resetAnalogBtn?.addEventListener("click", () => {
    if (sliderR) sliderR.value = "1000";
    if (sliderC) sliderC.value = "1";
    if (sliderR2) sliderR2.value = "2000";
    if (sliderVin) sliderVin.value = "5";
    if (sliderFreq) sliderFreq.value = "160";
    updateAnalogSim();
  });

  updateAnalogSim();
});
