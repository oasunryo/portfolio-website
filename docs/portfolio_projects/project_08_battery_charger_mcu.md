# 📑 Semiconductor Back-End Portfolio: Project 8

## 📌 Design & Verification of a Smart CC-CV Li-Ion Battery Charger with Precision Telemetry

---

### 1) Project Overview
* **Period**: Sep 1, 2024 – Dec 31, 2024
* **Type**: Analog/Digital Mixed Power Conversion Circuit Design, MCU Control & Real-time Power Telemetry Measurement
* **Organization/Execution Environment**: Kwangwoon University, Department of Electrical Engineering (AC & Electronic Circuits Lab 2-2 Capstone Design Project)
* **One-Line Introduction**: 
  > To ensure the safe and precise charging of a 3.7V single-cell Li-ion battery (18650 spec, 500mAh+), this project **implemented constant current-constant voltage (CC-CV) control algorithms and analog current/voltage sensing circuits in hardware, and constructed a high-efficiency battery charging system assembled on a board that logs power data at 1-second intervals via an Arduino MCU.**

---

### 2) Background and Problem Definition
* **Background**: With the paradigm shift of energy storage toward battery-powered portable devices and Electric Vehicles (EV), the importance of **smart Power Management ICs (PMIC) and Battery Management Systems (BMS)** that guarantee battery reliability and prevent thermal runaway has become extremely critical.
* **Problem Definition**: 
  * To prevent structural collapse of active materials, Li-ion batteries must be charged initially via Constant Current (CC) and then smoothly switched to Constant Voltage (CV) mode as they approach the full charge voltage of 4.2V. If control lags at this CV threshold and causes overcharging, it poses a fatal risk of fire or explosion.
  * Furthermore, when measuring current in real-time, the system had to minimize voltage drop (IR Drop) errors caused by sensor insertion loss, and overcome the hurdle of designing a **high-efficiency DC-DC Buck converter circuit** that supplies a stable 5V charging bias to the battery unit even when the external power supply (5–14VDC) fluctuates.

---

### 3) Objectives
* **Quantitative Goals**: 
  * Secure 99% accuracy for the **CC-CV two-stage smart charge cutoff control (4.2V full-charge cutoff)** optimized for a single 18650 Li-ion cell.
  * Strictly limit the maximum charging current to within **0.5C (250mA)** of the battery capacity to prevent thermal hazards.
  * Achieve **two-decimal-place precision** (within 3.5% error) for the 1-second real-time voltage/current sensing measurements and log data to a text file.
  * Attain a DC-DC Buck converter energy conversion efficiency of **85% or higher**.
* **Qualitative Goals**:
  * Set up real-time PC monitoring via Arduino serial communication, assemble the PCB board through soldering, and complete live operational demonstrations.

---

### 4) My Role
* **Project Type**: Team Project (3 members)
* **My Role (Key Contributions)**:
  * **Power Conversion and CC-CV Controller Circuit Design**: Designed and soldered the analog circuit of the charging motherboard using a dedicated Li-ion charging IC and peripheral resistor divider feedback loops to receive a 5VDC input and smoothly switch operating modes from CC (Constant Current) to CV (Constant Voltage).
  * **Precision Telemetry Measurement Stage Design**: Inserted a precision shunt resistor and a low-side current sensor (INA219 or a custom OP-AMP differential amplifier stage) into the series battery charging path to design a dedicated sensing board measuring charge current and terminal voltage via ADC.
  * **Embedded Logging & Calibration Firmware Development**: Compensated for offset errors (Software Calibration) by comparing 1-second interval voltage/current measurements with actual multimeter values, and built dedicated code to transmit and log data in real-time to a `.txt` file on a PC.

---

### 5) Applied Process / Technologies / Tools
| Category | Details |
|---|---|
| **Charge Control** | CC-CV control circuit and charge status indicators dedicated to Li-ion secondary batteries |
| **Control Core** | ATmega328P MCU (Arduino real-time power telemetry data firmware porting) |
| **Power Conversion** | High-efficiency switching DC-DC Buck Converter design (85% target efficiency voltage switching) |
| **Interface** | Standardized wiring assembly with Molex C5264RB connector specs and dedicated Molex sockets |
| **Data Measurement** | Shunt Resistor & OP-AMP Differential Amplifier (Calibrated to two decimal places) |

---

### 6) Process Details

#### 1) CC-CV Two-Stage Charge Mode Control Design (Status & Tasks)
* Based on the charging profile of Li-ion batteries, when the voltage is below 4.2V, CC charging is implemented to supply a constant current below 0.5C C-rate (250mA) to prevent battery damage.
* The moment the terminal voltage reaches 4.2V, the system enters CV mode to gradually reduce the current. Once fully charged and the charge current drops below 10mA, a safety mechanism physically cuts off (Cut-Off) the charge to eliminate fire risks.

#### 2) Tracking Measurement Distortion (IR Drop) from Parasitic Resistance (Cause Analysis)
* We identified a phenomenon where the battery terminal voltage perceived by the MCU and the actual internal cell voltage diverged due to a tiny voltage drop (**IR Drop**) arising from the parasitic resistance of the battery-to-charger connection terminal and the current-sensing shunt resistor, causing premature charge cutoff.
  * > 💡 **Analogy**: If there is debris (parasitic resistance) causing friction inside a faucet nozzle (connection terminal), the pressure (voltage) will measure abnormally high when the water is turned on strongly, misleading the meter (MCU) into thinking the water tank (battery) is already full and closing the valve too early.

#### 3) Software Calibration & Real-time PC Logging Validation (Operational Testing)
* To overcome this error, a statistical calibration constant ($V_{actual} = V_{measured} - I \times R_{parasitic}$) was implemented in the embedded code to offset the parasitic error in real-time.
* As a result, the precision current/voltage telemetry system matched the actual digital multimeter readings down to two decimal places, ensuring 100% stability in logging charge data to a PC text file every second.

---

### 7) Key Problem-Solving Points
* **Most Difficult Challenge**: Preventing battery overcharge explosion and securing high efficiency under fluctuating external input power (5–14VDC).
* **Resolution**: 
  * When the input voltage varies (5–14VDC), using a simple linear regulator (LDO) generates excessive heat (efficiency below 50%) and presents an explosion risk if chip damage directly applies overvoltage to the battery.
  * To solve this, a high-efficiency **switching Buck converter** was placed at the front end to dynamically manage the input voltage drop, and hardware filters minimizing ripple in the inductor and switching capacitors were added to block external surge voltages.
  * To completely prevent overcharging, a dual hardware cutoff loop was configured using an analog voltage comparator (Interrupt) on the MCU, successfully keeping the battery charge voltage stable at the 4.2V full-charge specification despite wide input fluctuations between 5V and 14V.

---

### 8) Results and Achievements
* **Successful Hardware Fabrication of Smart CC-CV Charger with Safety Protections**:
  * Achieved high-efficiency power conversion (maximum efficiency of 87.2%) covering input variations from 5V to 14V.
  * Obtained calibration with less than 3.0% error down to two decimal places for the real-time 1-second voltage/current data.
  * Validated safe C-rate (under 0.5C) current control satisfying JEDEC/MIT standards and an automatic relay cutoff circuit at 4.2V full charge.

#### Battery Charger Performance Metrics
| Evaluation Metric | Design Specifications | Final Fabricated Performance | Notes / Debugging Achievements |
|---|---|---|---|
| **Charge Voltage Control Precision** | 4.2V $\pm$ 0.1V | **4.204 V** | Overcharge prevention (dual safety cutoff) |
| **Max Charge Current (0.5C)** | Within 250 mA | **242 mA (CC Mode)** | Completed current control to maximize battery life |
| **Measurement Resolution** | Two decimal places | **Two decimal places** | IR Drop parasitic resistance offset algorithm |
| **Power Conversion Efficiency** | 85.0% or higher | **87.2% (Buck conversion)** | Achieved high efficiency handling 5–14V variable input |

---

### 9) Key Takeaways
* I learned that when charging electrochemical secondary batteries, one must carefully and quantitatively evaluate the impact of hardware parasitic resistance (IR Drop) and thermal stress on system life and precision.
* Analyzing internal blocks and marking specifications of Power Management IC (PMIC) datasheets and setting up peripheral circuits dramatically improved my **circuit interpretation and component selection capabilities**.

---

### 10) Connection to Back-End Process Roles
* **Relevance to Back-End/Quality/PMIC Testing Roles**: The character of this project is 100% aligned with the final wafer/package reliability testing of **PMICs (Power Management ICs) and battery charge management ICs**, which are key semiconductors in smartphones and mobile devices.
* **Practical Application on the Job**:
  * Upon joining a global back-end OSAT packaging research lab or starting as a test engineer at a company like Amkor Technology, my experience will allow me to set up test benches and calibrate measurement data to catch CC-CV behavior defects when analyzing battery charge control IC packages.
  * Based on the ability to evaluate switching efficiency in Buck converters, I will also stand out in teams verifying the Power Integrity (PI) characteristics of mobile packages.
