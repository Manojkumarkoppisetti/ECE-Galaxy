window.ECE_DATA = {
  definitions: [
    {
      id: "def-opamp",
      term: "Operational Amplifier (Op-Amp)",
      subject: "Analog Circuits",
      tag: "Linear IC",
      definition:
        "A high-gain, direct-coupled differential voltage amplifier with a differential input stage, an intermediate gain stage, and a low-impedance push-pull output stage.",
      principle:
        "Amplifies the voltage difference between its non-inverting (+) and inverting (-) terminals while rejecting common-mode signals.",
      application:
        "Active filters, inverting/non-inverting amplifiers, integrators, differentiators, and precision comparators."
    },
    {
      id: "def-nyquist",
      term: "Nyquist-Shannon Sampling Theorem",
      subject: "Signals & Systems",
      tag: "DSP / Sampling",
      definition:
        "A continuous-time band-limited signal with maximum frequency component f_max can be uniquely reconstructed from its samples if sampled at a rate strictly greater than 2 * f_max.",
      principle:
        "Sampling at or above the Nyquist rate prevents spectral overlap (aliasing) in the frequency domain after periodic replication.",
      application:
        "Analog-to-digital converters (ADCs), audio/speech digitization, and software-defined radio receivers."
    },
    {
      id: "def-cmos-noise-margin",
      term: "CMOS Noise Margin",
      subject: "Digital Electronics",
      tag: "Logic Families",
      definition:
        "The maximum spurious voltage noise that a logic gate can tolerate at its input without causing an unintended change in the output logic state.",
      principle:
        "Divided into High-state noise margin (NM_H = V_OH - V_IH) and Low-state noise margin (NM_L = V_IL - V_OL) based on transfer characteristics.",
      application:
        "Evaluating noise immunity, power-supply bounce tolerance, and reliable signal integrity in digital boards."
    },
    {
      id: "def-mosfet-channel-length",
      term: "Channel Length Modulation (CLM)",
      subject: "VLSI",
      tag: "MOSFET Physics",
      definition:
        "The shortening of the effective inversion channel length in a MOSFET operating in saturation as drain-to-source voltage (V_DS) increases beyond pinch-off.",
      principle:
        "A higher V_DS widens the depletion region near the drain junction, pulling the pinch-off point slightly toward the source and increasing drain current.",
      application:
        "Modeling finite output resistance (r_o) and intrinsic voltage gain in analog CMOS amplifier design."
    },
    {
      id: "def-fourier-transform",
      term: "Continuous-Time Fourier Transform (CTFT)",
      subject: "Signals & Systems",
      tag: "Frequency Analysis",
      definition:
        "An integral transform that decomposes a continuous-time aperiodic signal into a continuous spectrum of complex exponentials across frequency.",
      principle:
        "Projects the time-domain waveform onto orthogonal basis functions exp(-j * 2 * pi * f * t) to reveal magnitude and phase content.",
      application:
        "Filter frequency response analysis, modulation theory, and channel distortion characterization."
    },
    {
      id: "def-static-timing-slack",
      term: "Setup and Hold Timing Slack",
      subject: "VLSI",
      tag: "STA / Digital Timing",
      definition:
        "Setup slack is the margin by which data arrives before the active clock edge; hold slack is the margin by which data stays stable after the active clock edge.",
      principle:
        "Positive slack indicates timing closure is met without metastability, whereas negative slack signals a setup or hold violation.",
      application:
        "Static Timing Analysis (STA), clock frequency sign-off, and synchronous register-transfer-level (RTL) design."
    }
  ],

  formulas: [
    {
      id: "form-rc-cutoff",
      title: "First-Order RC Filter Cutoff Frequency",
      subject: "Analog Circuits",
      latex: "$$f_c = \\frac{1}{2\\pi R C}$$",
      variables: "f_c: Cutoff frequency (Hz), R: Resistance (Ω), C: Capacitance (F)",
      note: "At f = f_c, output amplitude drops to 1/sqrt(2) (~0.707) of input or -3.01 dB."
    },
    {
      id: "form-opamp-inv",
      title: "Inverting Op-Amp Voltage Gain",
      subject: "Analog Circuits",
      latex: "$$A_v = \\frac{V_{out}}{V_{in}} = -\\frac{R_f}{R_1}$$",
      variables: "A_v: Closed-loop voltage gain (V/V), R_f: Feedback resistor (Ω), R_1: Input resistor (Ω)",
      note: "Negative sign indicates a 180-degree phase inversion between input and output."
    },
    {
      id: "form-nyquist-rate",
      title: "Nyquist Sampling Rate",
      subject: "Signals & Systems",
      latex: "$$f_s > 2 f_{max}$$",
      variables: "f_s: Sampling frequency (Hz), f_max: Highest signal frequency component (Hz)",
      note: "Minimum theoretical sampling bound to avoid aliasing during uniform sampling."
    },
    {
      id: "form-shannon-capacity",
      title: "Shannon-Hartley Channel Capacity",
      subject: "Signals & Systems",
      latex: "$$C = B \\log_2\\left(1 + \\frac{S}{N}\\right)$$",
      variables: "C: Maximum channel capacity (bps), B: Channel bandwidth (Hz), S/N: Signal-to-Noise ratio (linear)",
      note: "Defines the theoretical upper limit of error-free data rate over an AWGN channel."
    },
    {
      id: "form-cmos-dyn-power",
      title: "CMOS Dynamic Switching Power",
      subject: "VLSI",
      latex: "$$P_{dyn} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}$$",
      variables: "α: Switching activity factor, C_L: Load capacitance (F), V_DD: Supply voltage (V), f_clk: Clock frequency (Hz)",
      note: "Dominates active power consumption in synchronous CMOS digital circuits."
    },
    {
      id: "form-mosfet-sat-current",
      title: "MOSFET Saturation Drain Current (with CLM)",
      subject: "VLSI",
      latex: "$$I_D = \\frac{1}{2}\\mu_n C_{ox}\\frac{W}{L}(V_{GS} - V_{TH})^2 (1 + \\lambda V_{DS})$$",
      variables: "μ_n: Electron mobility, C_ox: Gate oxide cap/area, W/L: Aspect ratio, V_TH: Threshold voltage, λ: CLM parameter",
      note: "Valid when V_GS > V_TH and V_DS >= V_GS - V_TH."
    },
    {
      id: "form-propagation-delay",
      title: "Average Gate Propagation Delay",
      subject: "Digital Electronics",
      latex: "$$t_{pd} = \\frac{t_{pHL} + t_{pLH}}{2}$$",
      variables: "t_pd: Average propagation delay (s), t_pHL: High-to-low delay, t_pLH: Low-to-high delay",
      note: "Measured between the 50% transition points of input and output waveforms."
    },
    {
      id: "form-binary-bits",
      title: "Binary States Represented by n Bits",
      subject: "Digital Electronics",
      latex: "$$N = 2^n$$",
      variables: "N: Total unique binary combinations, n: Number of bits",
      note: "Unsigned integer range spans from 0 to 2^n - 1."
    }
  ]
};
