# 📑 Semiconductor Device & Process Portfolio: Project 10

## 📌 ITO-based OLED Device Fabrication & Optoelectronic Performance Analysis

---

### 1) Project Overview
* **Period**: Mar 1, 2026 – Jun 30, 2026
* **Type**: Semiconductor Equipment Process & Device Reliability Analysis Lab
* **Organization/Execution Environment**: Kwangwoon University, Department of Electronic Biophysics (Semiconductor Equipment Mechanism Design Practice)
* **One-Line Introduction**: 
  > This project involves fabricating OLED devices through physical/chemical processing of ITO electrodes, blade/meniscus coating-based light-emitting layer deposition, and annealing, followed by quantitative evaluation of J-V-L optoelectronic reliability via luminance meter measurements, ranking tied for 2nd place overall among 8 samples.

---

### 2) Background and Problem Definition
* **Background**: To achieve high efficiency in displays and semiconductor devices, fabricating transparent electrodes (ITO) with excellent surface energy and stably depositing organic thin films so that holes and electrons meet uniformly to recombine is key.
* **Problem Definition**: 
  * Blade coating, which incurs less material loss compared to spin coating, makes it difficult to control thin-film flatness and thickness uniformity. This often triggers interface leakage currents or increased driving voltages, presenting efficiency roll-off issues at high voltage ranges.

---

### 3) Objectives
* **Quantitative Goals**: 
  * Control turn-on voltage ($V_{on}$) to below 4.0 V.
  * Secure a maximum luminance ($L_{max}$) of 4,000 cd/m² or higher and maximize driving efficiency in the mid-voltage range of 6V.
  * Achieve top-tier External Quantum Efficiency (EQE) and Current Efficiency (CE) in the valid luminance range of 10 cd/m² or higher to ensure measurement reliability.
* **Qualitative Goals**: 
  * Establish optical methods to differentiate the front and back of ITO substrates, control wettability using acid cleaning, and optimize the two-step reverse blade coating and annealing process via meniscus formation.

---

### 4) My Role (Key Contributions)
* **Substrate Edge Reflection Feature Differentiated**: Used the presence of a purple light reflection layer at the substrate edges to differentiate the front (deposition side) and back (glass electrode side) of the ITO substrate, which are hard to distinguish with the naked eye, preventing electrode contact failure during assembly.
* **Acid Chemical Clean Control**: Modified surface energy and improved wettability by stripping contaminants and oxide films using an acidic cleaner.
* **Meniscus & Reverse Coating Design**: Dynamically controlled syringe discharge volume and blade gap, and applied a reverse-direction second coating and 200°C annealing process to compensate for margin variations from the initial coating, securing light-emitting film uniformity.
* **Optoelectronic Reliability Quantitative Analysis**: Measured current density (J) and luminance (L) changes under 0V to 12V voltage sweeps to trace and profile J-V-L curves and CIE chromaticity coordinate shift paths.

---

### 5) Applied Process / Technologies / Tools
| Category | Details |
| --- | --- |
| **Device Process** | ITO Anode Detection, Acid Clean, Glass Cutting, Blade & Meniscus Coating, Two-step Annealing (RT ➔ 200°C) |
| **Measurement Equipment** | Luminance Meter and Voltage/Current Control Sweep System |
| **Analysis Tools** | Chart.js (Dynamic visualization of J-V-L, EQE-CE curves, CIE 1931 2D scatter plots), Excel |
| **Key Metrics** | $V_{on}$ (Turn-on Voltage), $L_{max}$ (Max Luminance), EQE (External Quantum Efficiency), CE (Current Efficiency), CIE (Chromaticity Coordinates) |

---

### 6) Process Details
#### 1. ITO Substrate Physical & Chemical Pre-treatment
ITO is structured with oxides deposited on a glass substrate. If a thin purple layer is visible when tilting the substrate edge up and down, it indicates the back side (glass) where light is reflected instead of being 100% absorbed by the transparent electrode. After identification, acid cleaning was performed to remove contaminants from the hole injection interface to maximize surface energy.

#### 2. Organic Light-Emitting Layer Deposition & Dry Heat Treatment
Blade coating was conducted while maintaining a uniform meniscus between the blade and the substrate via the surface tension of the coating solution. After deposition, a two-step heat treatment from room temperature to 200°C was carried out to completely evaporate residual solvents and form dense organic crystal structures. A reverse-direction second coating and subsequent annealing were added to compensate for thin-film thickness variations.

#### 3. Device Voltage Application & Quantitative Characterization
A voltage sweep from 0V to 12V (0.5V steps, 25 points total) was applied to the fabricated devices to measure luminance and leakage current reliability. A statistical leaderboard was constructed by extracting data in the valid efficiency region, excluding system noise at extremely low luminance levels (L < 10 cd/m²).

---

### 7) Key Troubleshooting Points
* **Identifying High-Voltage Efficiency Roll-Off Factors**:
  * Testing revealed an abnormal efficiency attenuation where both OJ and SH samples showed a sharp luminance decrease of approximately 93.2% when 12V was applied after reaching 10.5V (max luminance of 4,071 cd/m²). Analysis showed that since current density ($J$) was maintained above 64 mA/cm² while luminance dropped, the primary causes were exciton-exciton annihilation due to high current concentration in the organic film, and recombination zone shifting caused by accumulated Joule heating.
* **Traced Root Cause of Competitor (jyp sample) Defect**:
  * Identified an abnormal short-path phenomenon where a current density six times higher (2.875 mA/cm²) than other samples occurred at 4V, followed by a non-monotonic decrease in current at 5.5V. This was traced to substrate particles or micro-cracks on cut edges due to poor cleaning pre-treatment, forming short circuits at the conductive interface. This highlighted the absolute importance of pre-treatment process yield control during seminars.

---

### 8) Results and Achievements
* **Ranked Tied for 2nd Overall**: Achieved tied 2nd place with a total of 26 points based on quantitative evaluation metrics ($V_{on}$, $L_{max}$, EQE, CE scores) across 8 samples.
* **Ranked 1st in Mid-Voltage Driving Efficiency**: Recorded a luminance of 119.2 cd/m² at 6V, dominating other samples and proving excellent energy conversion efficiency in practical voltage intervals.
* **Secured Outstanding Yellow Color Purity**: Achieved CIE coordinates of (0.5555, 0.4417), closest to pure yellow without orange bias.

#### Major Sample Performance Comparison Table
| Maker (Device) | $V_{on}$ (V) | $L_{max}$ (cd/m²) | Max EQE (%) | CIE (x, y) @ 6V | Remarks |
| --- | --- | --- | --- | --- | --- |
| **SH (1st)** | 3.5 | **4,760.8** | **0.5324** | (0.568, 0.429) | Recorded max efficiency and peak luminance |
| **OJ (Oh Jun-seo / 2nd)** | **3.5** | **4,071.0** | **0.4910** | **(0.556, 0.442)** | **Highest overall luminance at mid-voltage (6V), optimal pure yellow implementation** |
| **HR (2nd)** | 1.0 | 4,141.0 | 0.4544 | (0.567, 0.428) | Outstanding low-voltage turn-on performance |
| **jyp (8th)** | 4.5 | 1,583.1 | 0.1973 | (0.566, 0.429) | Short-path leakage and non-monotonic voltage behavior |

---

### 9) Key Takeaways
I learned that in semiconductor device and back-end engineering, **"fine mechanism design dimensions, tool control, and process pre-treatment precision (cleaning/cutting) exert a critical, decisive influence on the optoelectronics and yield of the final analog device."** I realized the importance of an architectural engineering perspective that comprehensively evaluates high-voltage reliability and leakage margins rather than just aiming for peak efficiency under a single machine setting.

---

### 10) Connection to Back-End & Testing Roles
* **Practical Application on the Job**: As a back-end engineer at Amkor Technology, a tier-1 global OSAT, I can integrate my theoretical and data measurement capabilities into **Yield Enhancement (YE) and Failure Analysis (FA) departments** to control test pin pad contact failures and reduce interface resistance in assembled semiconductor chips.
