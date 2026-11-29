document.addEventListener("DOMContentLoaded", () => {
  const LAB_EXPERIMENTS = {
    ic7400: {
      code: "IC 7400 • DIGITAL ELECTRONICS LAB",
      title: "Verification of Quad 2-Input NAND Gate (IC 7400)",
      aim: "Aim: To verify the truth table and logic behavior of a 2-input NAND gate using IC 7400 with +5V DC supply.",
      packageLabel: "14-PIN DIP",
      chipName: "SN74LS00N (Quad 2-Input NAND)",
      pinoutNote:
        "Top row shows left-side pins 1–7 (top to bottom) paired opposite right-side pins 14–8 (top to bottom).",
      apparatus: [
        "IC 7400 (Quad 2-Input NAND Gate)",
        "+5V Regulated DC Power Supply",
        "Solderless Breadboard & Connecting Jumper Wires",
        "Logic switches or 0V / +5V input sources",
        "LED with 330 Ω current-limiting resistor or Digital Multimeter"
      ],
      formulaText: "Key Relation: Y = (A · B)'   |   Logic HIGH ≈ +5V, Logic LOW ≈ 0V",
      pins: [
        [1, "1A (In)", 14, "VCC (+5V)"],
        [2, "1B (In)", 13, "4B (In)"],
        [3, "1Y (Out)", 12, "4A (In)"],
        [4, "2A (In)", 11, "4Y (Out)"],
        [5, "2B (In)", 10, "3B (In)"],
        [6, "2Y (Out)", 9, "3A (In)"],
        [7, "GND (0V)", 8, "3Y (Out)"]
      ],
      steps: [
        "Insert IC 7400 firmly across the center channel of the breadboard without bending pins.",
        "Connect Pin 14 to +5V DC supply and Pin 7 to Common Ground (GND).",
        "Wire Input A to Pin 1, Input B to Pin 2, and connect Output LED (via 330 Ω resistor) to Pin 3.",
        "Apply all four input combinations (00, 01, 10, 11) using 0V and +5V logic levels.",
        "Record the output state for each row in the observation table and verify Y = (A · B)'."
      ],
      headers: ["Input A", "Input B", "Expected Y", "Observed Output"],
      rows: [
        ["0 (0V)", "0 (0V)", "1 (HIGH)"],
        ["0 (0V)", "1 (5V)", "1 (HIGH)"],
        ["1 (5V)", "0 (0V)", "1 (HIGH)"],
        ["1 (5V)", "1 (5V)", "0 (LOW)"]
      ]
    },

    ic741: {
      code: "IC 741 • ANALOG CIRCUITS LAB",
      title: "Inverting Amplifier Using Op-Amp IC 741",
      aim: "Aim: To construct an inverting amplifier using IC 741 and verify voltage gain and phase inversion.",
      packageLabel: "8-PIN DIP",
      chipName: "UA741CP (Single Op-Amp)",
      pinoutNote:
        "Left column lists Pins 1–4 (top to bottom) opposite right column Pins 8–5 (top to bottom).",
      apparatus: [
        "IC 741 Operational Amplifier",
        "Dual DC Power Supply (+12V and -12V)",
        "Resistors: Input resistor R1 = 1 kΩ, Feedback resistor Rf = 2.2 kΩ",
        "Function Generator (AC Sine Wave) & Dual-Trace Oscilloscope (CRO)"
      ],
      formulaText: "Voltage Gain: Av = Vout / Vin = - (Rf / R1)   |   Phase Shift = 180°",
      pins: [
        [1, "Offset Null", 8, "NC"],
        [2, "IN- (Inverting)", 7, "+V+ (+12V)"],
        [3, "IN+ (Non-Inv)", 6, "OUT"],
        [4, "V- (-12V)", 5, "Offset Null"]
      ],
      steps: [
        "Place IC 741 on the breadboard and connect Pin 7 to +12V and Pin 4 to -12V supplies.",
        "Ground the non-inverting terminal (Pin 3) through a suitable bias resistor or direct ground.",
        "Connect input resistor R1 (1 kΩ) between signal source and inverting terminal (Pin 2).",
        "Connect feedback resistor Rf (2.2 kΩ) between output (Pin 6) and inverting terminal (Pin 2).",
        "Apply a 1 kHz sine wave input and measure peak input and output voltages on the CRO."
      ],
      headers: ["Input Vin (pk-pk)", "R1 / Rf Ratio", "Expected Gain (Av)", "Observed Vout (pk-pk)"],
      rows: [
        ["1.0 V", "1 kΩ / 1 kΩ", "-1.0", ""],
        ["1.0 V", "1 kΩ / 2.2 kΩ", "-2.2", ""],
        ["2.0 V", "1 kΩ / 2.2 kΩ", "-2.2", ""]
      ]
    },

    ic555: {
      code: "IC 555 • LINEAR & PULSE CIRCUITS LAB",
      title: "Astable Multivibrator Using Timer IC 555",
      aim: "Aim: To design and observe a free-running square wave oscillator using IC 555 in astable mode.",
      packageLabel: "8-PIN DIP",
      chipName: "NE555P (Precision Timer)",
      pinoutNote:
        "Left column lists Pins 1–4 (top to bottom) opposite right column Pins 8–5 (top to bottom).",
      apparatus: [
        "NE555 Timer IC",
        "+5V to +9V DC Power Supply",
        "Resistors: RA = 4.7 kΩ, RB = 10 kΩ; Timing Capacitor C = 0.1 µF",
        "Cathode / Oscilloscope & Breadboard with jumper wires"
      ],
      formulaText: "Frequency: f = 1.44 / ((RA + 2·RB) · C)   |   Duty Cycle ≈ (RA + RB) / (RA + 2·RB)",
      pins: [
        [1, "GND (0V)", 8, "VCC (+5V)"],
        [2, "TRIG", 7, "DISCH"],
        [3, "OUT", 6, "THRES"],
        [4, "RESET (+VCC)", 5, "CTRL VOLT"]
      ],
      steps: [
        "Connect Pin 1 to GND and Pin 8 to +5V supply; tie Pin 4 (RESET) to +5V.",
        "Connect RA between VCC (Pin 8) and DISCH (Pin 7), and RB between Pin 7 and THRES (Pin 6).",
        "Short Pin 2 (TRIG) and Pin 6 (THRES), then connect timing capacitor C from Pin 6 to GND.",
        "Connect a 0.01 µF decoupling capacitor from Pin 5 (CTRL) to GND if needed for stability.",
        "Observe the square wave output at Pin 3 and measure high time, low time, and frequency."
      ],
      headers: ["RA / RB Values", "Capacitor C", "Calculated Freq", "Observed Freq"],
      rows: [
        ["4.7 kΩ / 10 kΩ", "0.1 µF", "582.6 Hz", ""],
        ["10 kΩ / 10 kΩ", "0.1 µF", "480.0 Hz", ""],
        ["10 kΩ / 22 kΩ", "0.1 µF", "267.9 Hz", ""]
      ]
    }
  };

  let activeExpKey = "ic7400";
  const stepStates = {};
  const obsStates = {};

  const expTabs = document.querySelectorAll(".exp-tab");
  const expCodeBadge = document.getElementById("expCodeBadge");
  const expTitle = document.getElementById("expTitle");
  const expAim = document.getElementById("expAim");
  const icPackageLabel = document.getElementById("icPackageLabel");
  const pinoutSubnote = document.getElementById("pinoutSubnote");
  const apparatusList = document.getElementById("apparatusList");
  const expFormulaBox = document.getElementById("expFormulaBox");
  const icPinoutDiagram = document.getElementById("icPinoutDiagram");
  const procedureList = document.getElementById("procedureList");
  const obsTableHead = document.getElementById("obsTableHead");
  const obsTableBody = document.getElementById("obsTableBody");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const resetStepsBtn = document.getElementById("resetStepsBtn");
  const clearObsBtn = document.getElementById("clearObsBtn");

  function getStepSet(key) {
    if (!stepStates[key]) stepStates[key] = new Set();
    return stepStates[key];
  }

  function getObsMap(key) {
    if (!obsStates[key]) obsStates[key] = {};
    return obsStates[key];
  }

  function updateProgress(totalSteps) {
    const done = getStepSet(activeExpKey).size;
    if (progressText) progressText.textContent = `${done} / ${totalSteps} Steps`;
    if (progressFill) {
      const pct = totalSteps > 0 ? Math.round((done / totalSteps) * 100) : 0;
      progressFill.style.width = `${pct}%`;
    }
  }

  function classifyPin(label) {
    if (label.includes("VCC") || label.includes("GND") || label.includes("V-")) return "pin-pwr";
    if (label.includes("Out") || label.includes("OUT")) return "pin-out";
    return "";
  }

  function renderExperiment() {
    const exp = LAB_EXPERIMENTS[activeExpKey];
    if (!exp) return;

    if (expCodeBadge) expCodeBadge.textContent = exp.code;
    if (expTitle) expTitle.textContent = exp.title;
    if (expAim) expAim.textContent = exp.aim;
    if (icPackageLabel) icPackageLabel.textContent = exp.packageLabel;
    if (pinoutSubnote) pinoutSubnote.textContent = exp.pinoutNote;
    if (expFormulaBox) expFormulaBox.textContent = exp.formulaText;

    if (apparatusList) {
      apparatusList.innerHTML = exp.apparatus.map((item) => `<li>${item}</li>`).join("");
    }

    if (icPinoutDiagram) {
      const rowsHtml = exp.pins
        .map(([leftNum, leftName, rightNum, rightName]) => {
          const leftCls = classifyPin(leftName);
          const rightCls = classifyPin(rightName);
          return `
            <div class="pin-row">
              <div class="pin-pill ${leftCls}">
                <span>P${leftNum}</span>
                <span>${leftName}</span>
              </div>
              <div class="pin-pill ${rightCls}">
                <span>${rightName}</span>
                <span>P${rightNum}</span>
              </div>
            </div>
          `;
        })
        .join("");

      icPinoutDiagram.innerHTML = `
        <div class="ic-notch" title="Pin 1 Reference Notch"></div>
        <div class="ic-body">
          <div class="ic-title-center">${exp.chipName}</div>
          <div class="pin-pairs">${rowsHtml}</div>
        </div>
      `;
    }

    const doneSet = getStepSet(activeExpKey);
    if (procedureList) {
      procedureList.innerHTML = exp.steps
        .map((stepText, idx) => {
          const checked = doneSet.has(idx);
          return `
            <li class="step-item ${checked ? "completed" : ""}">
              <input type="checkbox" data-step-idx="${idx}" ${checked ? "checked" : ""} />
              <span class="step-text"><strong>Step ${idx + 1}:</strong> ${stepText}</span>
            </li>
          `;
        })
        .join("");
    }

    updateProgress(exp.steps.length);

    if (obsTableHead) {
      obsTableHead.innerHTML = `<tr>${exp.headers.map((h) => `<th>${h}</th>`).join("")}</tr>`;
    }

    const savedObs = getObsMap(activeExpKey);
    if (obsTableBody) {
      obsTableBody.innerHTML = exp.rows
        .map((rowCols, rIdx) => {
          const val = savedObs[rIdx] || "";
          const staticCells = rowCols.map((c) => `<td class="mono">${c}</td>`).join("");
          return `
            <tr>
              ${staticCells}
              <td>
                <input
                  type="text"
                  class="obs-input"
                  data-obs-row="${rIdx}"
                  value="${val}"
                  placeholder="Enter reading..."
                />
              </td>
            </tr>
          `;
        })
        .join("");
    }
  }

  expTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      expTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeExpKey = tab.getAttribute("data-exp") || "ic7400";
      renderExperiment();
    });
  });

  procedureList?.addEventListener("change", (e) => {
    const checkbox = e.target.closest("input[type='checkbox'][data-step-idx]");
    if (!checkbox) return;
    const idx = Number(checkbox.getAttribute("data-step-idx"));
    const doneSet = getStepSet(activeExpKey);
    if (checkbox.checked) doneSet.add(idx);
    else doneSet.delete(idx);
    renderExperiment();
  });

  resetStepsBtn?.addEventListener("click", () => {
    stepStates[activeExpKey] = new Set();
    renderExperiment();
  });

  obsTableBody?.addEventListener("input", (e) => {
    const input = e.target.closest(".obs-input[data-obs-row]");
    if (!input) return;
    const rIdx = input.getAttribute("data-obs-row");
    getObsMap(activeExpKey)[rIdx] = input.value;
  });

  clearObsBtn?.addEventListener("click", () => {
    obsStates[activeExpKey] = {};
    renderExperiment();
  });

  renderExperiment();
});
