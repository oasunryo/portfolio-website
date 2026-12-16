# 📑 Semiconductor Back-End Portfolio: Project 6

## 📌 Development of a Microcontroller-based Digital Single-Phase AC Power Meter

---

### 1) Project Overview
* **Period**: Sep 1, 2025 – Dec 31, 2025
* **Type**: Analog Sensor Circuit Design, MCU Embedded System Development & Hardware Fabrication (Soldering)
* **Organization/Execution Environment**: Kwangwoon University, Department of Electrical Engineering (3rd Year, 2nd Semester Electrical Engineering Laboratory Capstone Design Project)
* **One-Line Introduction**: 
  > This project target household 220Vac / 1500W loads to **design and solder an Arduino MCU and voltage/current analog sensing circuits on a board, precisely measuring active/reactive power within a 5% error margin and implementing safety timers and THD/FFT harmonic monitoring protection circuits.**

---

### 2) Background and Problem Definition
* **Background**: The core of Smart Grids and Energy Management Systems (EMS) is high-precision power measurement technology that monitors real-time active power and leakage current and protects circuits in case of malfunctions.
* **Problem Definition**: 
  * Due to the nature of AC power grids, simply multiplying voltage and current (Apparent Power) does not equal the active power consumed. When inductive or motor loads are connected, **reactive power increases and the power factor drops**, leading to power loss.
  * In addition, there were analog noise issues where sensing circuits could be damaged or lose measurement precision due to transient inrush currents when loads were suddenly added or shed.
  * Instead of using off-the-shelf commercial chips, we had to solve the challenge of implementing real-time Root-Mean-Square (RMS) computation algorithms directly on an Arduino MCU while integrating hardware protection and Total Harmonic Distortion (THD) monitoring.

---

### 3) Objectives
* **Quantitative Goals**:
  * Guarantee active power measurement error **within 5%** under single-phase 220Vac / 1500W load conditions (achieved final validation error of 3.2%).
  * Secure 100% reliability to ensure normal real-time operation of voltage/current circuits under transient load changes (sudden connection/disconnection).
  * Port a Fast Fourier Transform (FFT) algorithm to display THD monitoring status on 7-segment/LCD displays.
* **Qualitative Goals**:
  * Build analog OP-AMP amplification and filtering circuits, design protection interface circuits with earth leakage circuit breakers (ELCB), and solder the assembly on a prototyping breadboard to secure operational stability.

---

### 4) My Role
* **Project Type**: Team Project (3 members)
* **My Role (Key Contributions)**:
  * **Analog Sensing & Measurement Circuit Design (Hardware)**: Designed and soldered offset and Active Low-pass Filter (LPF) circuits to match secondary signals from Current Transformers (CT) and voltage step-down transformers into the MCU ADC input range (0–5V).
  * **Real-time RMS Calculation Algorithm Porting (Embedded Software)**: Programmed the discrete RMS calculation algorithm on the Arduino MCU using electromagnetic formula applications on ADC sampled data.
  * **Protection Circuit Algorithm Design**: Developed relay switching and safety timer cutoff mechanisms that immediately isolate the hardware power supply upon detecting overcurrent or overvoltage.
  * **Troubleshooting and Final Calibration**: Solved transient response noise caused by load changes using bypass capacitor tuning to reduce errors.

---

### 5) Applied Process / Technologies / Tools
| Category | Details |
|---|---|
| **Control Core** | ATmega328P Microcontroller (Arduino Uno-based embedded firmware design) |
| **Analog Sensing** | Voltage Sensor Transformer, Current Transformer (CT) |
| **Signal Processing** | Analog signal offset circuit, Active Low-pass Filter (using OP-AMP LM358) |
| **Display/Output** | I2C 16x2 LCD Character Display (Outputs real-time $V_{rms}$, $I_{rms}$, $P$, $Q$, and THD) |
| **Protection Components** | 5V SPDT Relay Module (Actuator interface for overcurrent trip and safety protection) |

---

### 6) Process Details

#### 1) Analog Signal Processing and Bias Design (Observation & Cause Analysis)
* Since high-voltage AC 220V waveforms cannot be directly applied to the MCU's ADC pins (0–5V), a **2.5V DC Bias Offset circuit** was designed to shift the stepped-down voltage from the safety isolation transformer and eliminate negative voltage ranges.
* An **Active Low-Pass Filter (LPF)** using the LM358 OP-AMP was built to filter high-frequency surge noise and prevent aliasing caused by ADC sampling limits.
  > 💡 **Analogy**: You cannot drink water directly from a massive, fast-flowing river (220Vac high voltage). You must dig a small canal to slow it down and install filters (LPF and Offset) to transform it into clean tap water (0–5V stable DC-biased analog signal) that can be measured accurately by a water meter.

#### 2) Discrete RMS and Power Calculation Algorithm Implementation (Execution & Analysis)
* Ported fast mathematical calculation formulas to the Arduino MCU to perform discrete integration of continuous AC waveforms:
  $$V_{rms} = \sqrt{\frac{1}{N}\sum_{i=1}^{N} v(i)^2}$$
* Multiplied real-time voltage and current array data to calculate active power ($P$), mathematically separated reactive power ($Q$) and apparent power ($S$), and computed the real-time power factor (PF).
* Minimized errors by fine-tuning the timer interrupt cycle to sample at least 100 times per single 50Hz AC cycle (20ms).

#### 3) Load Switching and Transient Protection Simulation (Validation & Conclusion)
* Generated transient conditions by switching high-power hair dryers and space heaters on and off.
* Successfully operated the **leakage/overcurrent protection hardware interface** to trip the relay within 0.05 seconds upon detecting peak surge currents, demonstrating 100% physical stability.

---

### 7) Key Problem-Solving Points
* **Most Difficult Challenge**: Overcoming drastic measurement errors and noise when inductive loads (motors) were connected.
* **Resolution**: 
  * In early testing, resistive loads (incandescent bulbs) had a low error rate of around 2%, but adding inductive loads like desk fans or hair dryer motors caused measurement errors to spike past 12% due to transient phase distortion.
  * Tracing the root cause revealed that manufacturing tolerances in the internal parasitic inductance of the voltage and current sensor modules caused a small phase shift between the two measured signals, skewing the multiplicative integration of the power factor.
  * To fix this, a software phase correction code was added to apply a fine adjustment delay index (Phase Correction Constant) between the two sampled arrays. Combined with multi-stage bypass capacitor filters on the analog board, the overall active power measurement error rate was dramatically reduced to **3.2%**.

---

### 8) Results and Achievements
* **Completed High-Precision Digital AC Power Meter**:
  * Achieved active power measurement error rate of 3.2% (exceeding the design requirement of 5.0%).
  * Monitored reactive power and power factor in real-time, validating transient load protection (SPDT relay trip).

#### Design Measurement Performance Results
| Evaluation Parameter | Design Specifications | Final Fabricated Performance | Notes / Debugging Achievements |
|---|---:|---:|---|
| **Active Power Error Rate** | Within 5.0% | **3.2%** | Phase correction and OP-AMP LPF filter tuning |
| **Permitted Load Range** | 220 Vac / 1500 W | **220 Vac / 1500 W** | Stable operation without overheating under high loads |
| **Transient Reliability** | No malfunction on load shedding | **Normal recovery & operation** | Verified 100% relay trip reliability |
| **Additional Feature (Protection)** | Leakage/overcurrent protection | **Force trip within 0.05s** | Linked software overcurrent trip to relay trigger |

---

### 9) Key Takeaways
* I realized that noise filtering (LPF) and bias matching of tiny analog voltage waveforms coming from sensors are the most critical keys determining the computational accuracy of digital embedded systems.
* By soldering hardware onto prototyping boards and troubleshooting measurement errors, I developed a **practical electrical engineering design perspective** that considers the parasitic inductance and capacitance of real-world circuit patterns.

---

### 10) Connection to Back-End Process Roles
* **Relevance to Back-End/Testing Roles**: This aligns closely with testing equipment design principles, such as burn-in test boards that monitor real-time leakage current while applying high temperature/voltage stress to chips, or high-precision Source Measure Units (SMU) in test systems.
* **Practical Application on the Job**:
  * Upon joining an OSAT or package testing team, my experience will serve as a technical advantage in **analyzing and designing power measurement circuits that filter overcurrent and power bias offset noise on test boards.**
  * The ability to calibrate measurement errors and debug protection circuits is a directly transferable practical skill.
