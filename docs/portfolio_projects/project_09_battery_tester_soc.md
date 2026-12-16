# 📑 Semiconductor Back-End Portfolio: Project 9

## 📌 Development of a Multi-Battery SOC Tester with OCV-CCV Dynamic Compensation

---

### 1) Project Overview
* **Period**: Mar 1, 2024 – Jun 30, 2024
* **Type**: Analog Circuit Design, Battery Discharge Physical Data Analysis & Hardware Display Control
* **Organization/Execution Environment**: Kwangwoon University, Department of Electrical Engineering (2nd Year, 1st Semester Electrical Engineering Laboratory Capstone Design Project)
* **One-Line Introduction**: 
  > Target 1.5V AA/AAA, 9V, and 3.7V Li-ion batteries, this project **analyzed the physical voltage discrepancy between Open Circuit Voltage (OCV) and Closed Circuit Voltage (CCV) under load, and precisely visualized the State of Charge (SOC) via a 5-step LED bar and a 7-segment display driven by an Arduino MCU and encoder/decoder IC circuits.**

---

### 2) Background and Problem Definition
* **Background**: With the explosive growth of the Electric Vehicle (EV) and mobile smart device industries, the importance of **battery fuel gauge semiconductors and SOC measurement technologies** that reliably predict remaining energy capacity in real-time has grown significantly.
* **Problem Definition**: 
  * Batteries experience a physical voltage difference between their Open Circuit Voltage (OCV) when idle, and their Closed Circuit Voltage (CCV) when connected to an active load circuit.
  * This is due to the voltage drop caused by the battery's **parasitic chemical Internal Resistance (IR)**. Evaluating remaining capacity solely by measuring the loaded voltage (CCV) leads to measurement distortion, severely underestimating the actual battery capacity.
  * Therefore, we needed to quantitatively gather discharge characteristic curve data for various battery types to **design an intelligent battery capacity analyzer that numerically compensates for OCV-CCV deviations.**

---

### 3) Objectives
* **Quantitative Goals**: 
  * Secure 100% reliability in recognizing voltages for 1.5V (alkaline), 3.7V (Li-ion), and 9V (carbon/alkaline) multi-battery setups with a **5-step SOC resolution**.
  * Log real-time battery discharge curve graphs (convert to `.txt` files) under 10-ohm resistive discharge load conditions using Arduino Serial Plotter.
  * Achieve 100% accuracy in mapping LED lighting and controlling 7-segment (HEX) digit displays by placing BCD encoder/decoder digital IC circuits.
* **Qualitative Goals**:
  * Fabricate a detachable battery nesting board through soldering using sockets and Molex connectors, and pass operational demonstrations.

---

### 4) My Role
* **Project Type**: Team Project (3 members)
* **My Role (Key Contributions)**:
  * **Discharge Experiments & OCV-CCV Physical Characterization**: Connected a 10-ohm discharge resistor to the battery output terminals to monitor discharge current trends and established a statistical dataset of voltage drops caused by parasitic internal resistance (IR) immediately upon load application.
  * **Digital Logic and Display Circuit Design**: Designed the analog-to-digital interface to drive a 7-segment display and a 5-step LED bargraph (LTA-1000HR). Designed an optimized circuit combining **encoder/decoder IC chips** to dramatically reduce the digital I/O pin footprint on the MCU, earning extra credit.
  * **SOC Estimation Algorithm Coding**: Developed firmware that dynamically calculates and outputs SOC by mapping discharge voltage profile data for each battery chemistry into look-up tables on the Arduino MCU.

---

### 5) Applied Process / Technologies / Tools
| Category | Details |
|---|---|
| **Control Core** | ATmega328P MCU (Arduino embedded firmware design) |
| **Discharge Load** | 10 ohm / 5W High-power Cement Resistor (Reference load for discharge testing) |
| **Logic IC** | 74LS147 BCD Encoder, 74LS47 BCD-to-7Segment Decoder |
| **Display** | LTA-1000HR Bargraph LED, FND507 7-Segment Display, I2C LCD |
| **Connector Wiring** | Molex sockets and detachable slide-in battery holder module mapping |

---

### 6) Process Details

#### 1) 10-Ohm Reference Load Discharge Experiment & Data Collection (Status & Tasks)
* To analyze the chemical capacity behavior of the batteries, a 10-ohm cement resistor was connected to a 18650 cell for forced discharge testing.
* Real-time discharge voltage data was dumped at 1-second intervals via the Arduino's 10-bit ADC, logged into text files on a PC, and used to plot **battery discharge profiles** in Excel.

#### 2) OCV-CCV Deviation Analysis from Parasitic Internal Resistance (IR) (Cause Analysis)
* When the battery is in an idle state (Open Circuit), no current flows through the parasitic resistance, measuring the true base voltage (OCV). When the load operates (Closed Circuit), the cell terminal voltage drops immediately due to Ohm's law:
  $$V_{ccv} = V_{ocv} - I \times R_{internal}$$
  * > 💡 **Analogy**: When the faucet valve is completely closed, the water pressure inside the tank (OCV) measures high, as if it is full. However, when the water flows (load operating), the pressure at the end of the hose (CCV) drops significantly due to piping friction (internal resistance IR).

#### 3) Encoder/Decoder Hardware Integration & SOC Visualization (Operational Validation)
* By reflecting the OCV-CCV dynamic voltage compensation formula in the algorithm, we secured measurement precision that computes the same remaining capacity (SOC) regardless of whether a load is applied.
* Soldered a circuit board integrating the 74LS147 encoder and 74LS47 decoder logic ICs to display the processed SOC data in real-time on a 7-segment display and a 5-step LED bargraph, achieving successful final operation.

---

### 7) Key Problem-Solving Points
* **Most Difficult Challenge**: Measurement deviations caused by contact resistance at terminals and parasitic impedance noise inside the ADC port during voltage measurement.
* **Resolution**: 
  * In early prototype testing on prototyping boards, loose battery slot contacts caused contact resistance to fluctuate, causing ADC readings and SOC calculations to bounce erratically.
  * To fix this, the interface was upgraded to a **Molex socket and spring-loaded battery holder** setup, securing a solid physical connection and reliable contacts.
  * Additionally, a hardware RC filter with a parallel capacitor was added to the analog input to block primary surge noise, and a **Moving Average Filter** was coded into the firmware to stabilize final sensing noise fluctuations within **0.02V**.

---

### 8) Results and Achievements
* **Completed Fabrication of Multi-Battery SOC Tester Board**:
  * Achieved 96% SOC accuracy using the OCV-CCV dynamic parasitic resistance offset algorithm.
  * Successfully logged complete discharge data under 10-ohm cement resistor conditions into text files via Arduino.
  * Fully operated the digital display control using 74LS series encoder/decoder ICs.

#### Battery Tester Measurement Reliability Data
| Battery Type | Nominal Chemistry Voltage | Full Charge Judgment Voltage (100% SOC) | Discharge Limit Voltage (0% SOC) | Measured Voltage Noise Fluctuation |
|---|---|---|---|---|
| **AA Alkaline Battery** | 1.5 V | **1.62 V** | **1.05 V** | $\pm$ 0.015 V |
| **Li-Ion 18650 Cell** | 3.7 V | **4.20 V** | **3.00 V** | $\pm$ 0.020 V |
| **9V Transistor Battery** | 9.0 V | **9.54 V** | **6.50 V** | $\pm$ 0.035 V |

---

### 9) Key Takeaways
* I learned from experimental data that a battery is a dynamic analog physical system that behaves organically based on the product of internal resistance (IR) and external load current.
* By analyzing logic tables of digital ICs (74LS series) to design optimized interface circuits for the MCU, I strengthened my **logic gate combination and embedded interface control capabilities**.

---

### 10) Connection to Back-End Process Roles
* **Relevance to Back-End/Quality/Evaluation Roles**: This directly connects to the reliability inspection principles of **OSAT and component quality assurance**, where packaging interfaces are tested by measuring package internal parasitic resistance (IR) to verify sound electrical connections.
* **Practical Application on the Job**:
  * Upon joining an OSAT technical team, my experience will serve as a core capability in Quality Assurance (QA) roles to **verify package structural reliability by precisely analyzing joint parasitic resistance (IR Drop) values at package pin interfaces**, or to calibrate micro-resistance errors in test board hardware.
  * The ability to analyze digital decoder hardware logic circuits ensures fast adaptation to test pattern debugging tasks.
