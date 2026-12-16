# 📑 Semiconductor Back-End Portfolio: Project 7

## 📌 Design & Verification of a 3-Band Audio Level Meter with Active Filters

---

### 1) Project Overview
* **Period**: Mar 1, 2025 – Jun 30, 2025
* **Type**: Analog Active Filter Circuit Design, Audio Signal Control & System Fabrication
* **Organization/Execution Environment**: Kwangwoon University, Department of Electrical Engineering (Electrical Engineering Machine Learning Practice Final Design Project)
* **One-Line Introduction**: 
  > This project is an analog signal processing project that implements the OPA2134PA high-performance audio OP-AMP as a pre-amplifier, **mathematically designs 2nd-order Sallen-Key Butterworth active filter (LPF, HPF, BPF) circuits to split audio bands into three, and integrates the LM3914 driver IC with LED arrays and an LM380N power amplifier speaker driver.**

---

### 2) Background and Problem Definition
* **Background**: In audio mixers, telecommunications equipment, and instrumentation, technologies that accurately split the frequency components of analog signals and filter out noise to visualize real-time signal strength are highly critical.
* **Problem Definition**: 
  * Micro-voltage signals coming from analog microphones are extremely vulnerable to electromagnetic environmental noise. When splitting frequency bands, if the roll-off characteristic of the filter is not sharp, **inter-band signal overlap (interference)** increases level measurement errors.
  * In addition, it was necessary to control phase distortion during the conduction and amplification of high-fidelity audio signals. A challenge was to stably implement analog variable amplification gain (0.2x to 5x) that precisely corresponds to specific amplitudes of bass (below 400Hz), mid (800Hz to 1.6kHz), and treble (above 3.2kHz) frequencies.

---

### 3) Objectives
* **Quantitative Goals**:
  * Achieve cutoff frequency accuracy **above 95%** through 2nd-order Butterworth Active filter design (LPF: 400Hz, HPF: 3.2kHz).
  * Secure a sharp filter attenuation response of **-40 dB/dec** matching the 2nd-order filter characteristics.
  * Design a non-inverting amplification stage capable of linear variable amplification (gain control) from 0.2x to 5x without signal distortion.
  * Implement error-free real-time 5-step LED level metering per frequency band via integration with the LM3914 chip.
* **Qualitative Goals**:
  * Fabricate hardware after precise mathematical calculation of Sallen-Key active filter component values ($R$, $C$) and circuit simulation validation for each band.

---

### 4) My Role
* **Project Type**: Individual Design Project
* **My Role (Key Contributions)**:
  * **3-Band Active Filter Mathematical Design**: Derived design formulas for 2nd-order Sallen-Key Butterworth high-pass/low-pass filters, calculating precise resistance values corresponding to the target cutoff frequencies while keeping the capacitors fixed ($C=1\text{nF}$) (LPF 400Hz ➔ $R=280\text{k}\Omega$, HPF 3.2kHz ➔ $R=35\text{k}\Omega$).
  * **Pre-amplifier & Variable Amplification Stage Design**: Designed an inverting/non-inverting variable amplification circuit interface with a gain (Av) of 5x using the OPA2134PA low-noise audio OP-AMP.
  * **LED Driver & Audio Output Stage Construction**: Designed the internal comparator voltage reference ($R_1, R_2$) of the LM3914 IC to calibrate LED lighting based on 0-5V audio input, and fabricated the final 8-ohm speaker driver interface linked with an LM380N (2.5W) mono amplifier.

---

### 5) Applied Process / Technologies / Tools
| Category | Details |
|---|---|
| **Audio Amp IC** | OPA2134PA (High-performance, ultra-low distortion 8-pin Dual Audio Operational Amplifier) |
| **Active Filter Topology** | Sallen-Key 2nd-Order Active Filter (Butterworth characteristic implementation) |
| **LED Level Driver** | LM3914 (Dot/Bar Display Driver, built-in linear voltage level comparators) |
| **Power Audio Driver** | LM380N (2.5W Mono Audio Power Amplifier) |
| **Speaker Unit** | UNISON U508B25G (8 ohm, 3W, 50mm diameter dynamic speaker) |

---

### 6) Process Details

#### 1) Mathematical Component Matching of 2nd-Order Sallen-Key High-Pass & Low-Pass Filters
* **LPF (Low-Pass Filter, Cutoff 400Hz)**: To achieve 2nd-order Butterworth filter characteristics ($Q=0.707$), capacitor values were set to $C_1=1\text{nF}, C_2=2\text{nF}$, and resistors were designed based on the cutoff frequency formula:
  $$f_p = \frac{1}{2\pi R\sqrt{C_1 C_2}} = 400\text{Hz} \implies R = 280\text{k}\Omega$$
* **HPF (High-Pass Filter, Cutoff 3.2kHz)**: Applied the same formula in reverse to derive the optimal Butterworth attenuation resistors based on $C=1\text{nF}$:
  $$f_p = \frac{1}{2\pi C\sqrt{R_1 R_2}} = 3.2\text{kHz} \implies R_2=35\text{k}\Omega, R_1=2R_2=70\text{k}\Omega$$
  > 💡 **Analogy**: Designing a filter to screen sound signals of specific frequencies is like sifting soil through a mesh screen. An LPF is a fine screen that filters out coarse particles (treble) and only allows fine sand (bass) to pass, while an HPF is a coarse screen structured to drop fine sand (bass) and keep only large stones (treble).

#### 2) Frequency Band Separation and Adder Combination System Design (Key Design)
* The signal input through the condenser microphone (CMIC-6027) passes through the pre-amplifier and splits in parallel into LPF, BPF, and HPF paths.
* For the BPF (Band-Pass Filter), a subtraction circuit design **[Original Signal - (LPF + HPF)]** using an Adder was adopted, which dramatically reduced the hardware component error rates and design footprint.
* The separated frequency signals pass through individual non-inverting gain control volume circuits, and the system design is configured to selectively transmit them to the amplifier stage via switches.

#### 3) Voltage Level Calibration and Output Verification (Experiment & Analysis)
* The reference resistors of the LM3914 level meter circuit were precisely mapped to $R_1=1.21\text{k}\Omega, R_2=3.83\text{k}\Omega$ to match the incoming analog signal intensity (0 to 5V range), physically validating that the 5-step LED array (HBSR-55) illuminates smoothly in Bar mode without noise.

---

### 7) Key Problem-Solving Points
* **Most Difficult Challenge**: Insufficient roll-off rate at filter passband boundaries and overlapping interference between adjacent bands.
* **Resolution**: 
  * Initially, using a 1st-order passive RC filter caused ambiguous boundaries between LPF and BPF at the crossover region (e.g., around 600Hz), leading to a level separation failure where both bass and mid LEDs lit up simultaneously.
  * To resolve this, a **2nd-order Sallen-Key Butterworth active filter (-40 dB/dec)** topology was selected, which offers a roll-off rate twice as sharp past the cutoff frequency, and active OP-AMP feedback circuits were introduced.
  * Additionally, the quality factor $Q$ was set to 0.707 to maximally suppress the 3-dB peaking phenomenon (sudden gain spike in the passband), succeeding in cleanly dividing and measuring the three bands without mutual interference.

---

### 8) Results and Achievements
* **Successful Design of High-Performance 3-Band Audio Measuring Instrument**:
  * Achieved less than 3.5% error rate relative to target LPF (400Hz) and HPF (3.2kHz) benchmarks.
  * Secured a sharp -40 dB/dec roll-off rate to isolate band-to-band interference.
  * Realized distortion-free variable amplification of 0.2x to 5.0x through the OPA2134PA high-fidelity amplifier stage.

#### Filter Design Optimization Metrics Summary
| Frequency Band Filter | Theoretical Specification (Cutoff) | Measured 2nd-Order Filter Value | Notes / Roll-off Characteristics |
|---|---|---|---|
| **LPF (Bass Band)** | 400 Hz | **414 Hz** | 2nd-order Sallen-Key low-pass, -40 dB/dec |
| **HPF (Treble Band)** | 3200 Hz (3.2kHz) | **3110 Hz (3.11kHz)** | 2nd-order Sallen-Key high-pass, -40 dB/dec |
| **BPF (Mid Band)** | 800 Hz – 1.6 kHz | **820 Hz – 1.62 kHz** | Original signal subtraction (Adder) combined filter |
| **Variable Gain** | 0.2 – 5.0 V/V | **0.2 – 5.0 V/V** | Non-inverting potentiometer amplification stage |

---

### 9) Key Takeaways
* Since cutoff frequencies can shift sensitively due to tolerances in analog circuit components ($R$, $C$), I developed engineering meticulousness by using **precision metal film resistors with less than 1% tolerance** during hardware fabrication.
* By physically constructing the frequency spectrum (FFT) signal flow through analog filter stages, I established practical experience in building analog signal processing systems and reliable embedded audio drivers.

---

### 10) Connection to Back-End Process Roles
* **Relevance to Back-End/Quality/Evaluation Roles**: In the final testing of semiconductor devices, the underlying principles are identical to signal bias calibration and analog noise filtering techniques used in front-end measuring equipment to capture micro-voltage signals of high-speed communication chips or CMOS Image Sensors (CIS) without distortion.
* **Practical Application on the Job**:
  * Upon joining an OSAT technical research center or test engineering department, my background will serve as a key engineering insight for **designing noise-attenuating active filter circuits and correcting phase delay errors when designing test boards for high-speed transmission chips.**
  * Understanding precise multi-stage comparative logic also translates well to constructing equipment yield monitoring systems.
