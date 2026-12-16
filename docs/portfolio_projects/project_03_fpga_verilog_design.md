# 📑 Semiconductor Backend Portfolio: Project 3

## 📌 FPGA and Verilog HDL Digital Logic Circuit Design & Verification
*(Digital logic circuit design and hardware verification using FPGA and Verilog HDL)*

---

### 1) Project Overview
* **Period**: 2026. 03. 01. ~ 2026. 06. 30.
* **Type**: FPGA Board & Verilog HDL Digital System Design & Hardware Debugging
* **Affiliation/Execution Environment**: Kwangwoon University Dept. of Electronic Engineering (Digital System Design Practice)
* **One-line Introduction**: 
  > This project designs digital logic circuits in Verilog HDL starting from basic AND gates to a variable-speed decade counter, a 7-segment display controller, and a debouncer circuit using an Altera Cyclone II FPGA board, Quartus II, and ModelSim, and verifies propagation delay and hardware reliability via waveform simulations.

---

### 2) Background & Problem Definition
* **Background**: Semiconductor backend and test engineers must be able to design test patterns that identify chip malfunctions or stably process synchronization signals between automated test equipment (ATE) and FPGA interfaces.
* **Problem Definition**: 
  * The **glitch/bouncing** phenomenon, which is a micro-physical noise occurring at mechanical contact points when pushing hardware buttons, causes critical logic errors in digital counter circuits where a single press is misidentified as multiple inputs.
  * Furthermore, using the high-speed system clock (50MHz) directly made visual observation of counter actions impossible, necessitating organic coordination between hardware timing clock division and simulation parameters.
  * Therefore, this practice was conducted to build **board-level hardware design capabilities** by establishing integrated designs of glitch filtering (debouncing), clock dividers, BCD counters, and 7-segment drivers on the FPGA board.

---

### 3) Goals
* **Quantitative Goals**:
  * Drive a 4-digit BCD count from 0000 to 9999 to a 7-segment display using Active-Low signals without errors.
  * Achieve a **0%** error rate in button input detection by designing a debouncing circuit.
  * Establish a prediction model for a 5ns gate propagation delay during ModelSim simulations.
* **Qualitative Goals**:
  * Observe Verilog coding styles using asynchronous resets and bit concatenation operators (`{}`), and build hardware mapping and debugging capabilities.

---

### 4) My Role
* **Project Type**: Individual Project (Weekly hardware board verification and Verilog programming assignments)
* **My Role (Key Contributions)**:
  * Designed the mutual modeling structures of BDF (Block Diagram File) and Verilog HDL in the Quartus II environment.
  * Organized and connected pins for the LPM library adder (`LPM_ADD_SUB`) and the custom-coded adder module (`add3`) on the BDF block diagram.
  * Wrote ModelSim testbenches using name-based port mapping (`.a(a)`) to enhance scalability, and configured dynamic parameter division (`WIDTH=2`) to accelerate simulation speed.
  * Led debugging of debouncing circuits for FPGA upload POF conversion and analyzed gate delay simulation waveforms using the Cyclone II library.

---

### 5) Applied Process / Technology / Tools
| Classification | Content |
|---|---|
| **Development Hardware** | Altera Cyclone II FPGA Board (EP2C35F672C6 - DE2) |
| **EDA Software** | Quartus II 13.0sp1, ModelSim-Altera Starter Edition |
| **Design Language** | Verilog HDL (Compliant with IEEE 1364 standard specifications) |
| **Verification Technology** | Timing Simulation (Gate-level Delay), Testbench, Wave Analysis |
| **Digital IPs** | LPM_ADD_SUB, SEG7_LUT (7-Segment Lookup Table), Debouncer |

---

### 6) Progress

#### 1) 4-bit Adder & Block BDF Integrated Design (Week 3–6)
* Designed the `add3` module in Verilog HDL with inputs `a, b[3:0]` and output `sum[5:0]`, using the bit concatenation operator (`temp = {cout, result}`) to smoothly merge the carry-out (cout).
* Used Quartus II's **Pin Planner** to map switches and LED pins precisely to the Terasic DE2 board pin specification tables.

#### 2) Propagation Delay & Simulation Verification (Week 5 & 9)
* While ideal code (.v) simulations showed zero delay, verifying the real silicon layout wiring data using `.vo` files in ModelSim revealed a **5ns physical gate propagation delay** waveform.
  > 💡 **Metaphor**: On a virtual map, moving from one location to another appears instantaneous with zero distance (code simulation), but in reality, driving a car takes a specific amount of time due to traffic lights and road friction (observing the physical 5ns delay waveform).

#### 3) Speed-Controllable Up Counter Design (Week 10–11)
* Constructed a frequency divider circuit to scale down the DE2 board's 50MHz default clock so it can be observed visually.
* Developed a variable BCD counter module that receives a 7-bit slide switch (`sw[6:0]`) input to dynamically change the reset threshold `cnt_offset`, adjusting the frequency division ratio to vary the 7-segment counting speed in real-time.
* Established a parameter management scheme that switches the `WIDTH` parameter to `2` (4 clocks) during simulations to shorten run time, and to `22` or `20` for actual board execution.

#### 4) Debouncer Circuit Design & Final Hardware Test (Week 12)
* Designed a **multi-stage register shift filter** shifting through multiple D flip-flops to control the transient noise state of push buttons.
* Verified the debouncing algorithm, which accepts a button input as a valid signal (`data_out`) and increments the count only when the delayed signal holds the same voltage level for a set duration (`counter_max = 50`).

---

### 7) Key Problem-Solving Points
* **Most Difficult Problem**: Debugging FPGA upload compile errors and descending-order pin mapping mismatches in Pin Planner.
* **How Resolved**:
  * During initial pin planning exercises, the Quartus II Node Name sorting order (`a[3], a[2], a[1], a[0]`) led to blindly mapping pins from top to bottom. This caused the MSB `a[3]` to malfunction when slide switch 0 was toggled due to flipped pin mappings.
  * Additionally, identified a defect where the compiled SOF file exceeded the capacity of the EPCS4 device (4MB), causing the board to freeze after download.
  * Resolved these issues by recalibrating the FPGA pin mapping tables 1:1 at the physical level, and used the Convert Programming Files tool to generate and upload a POF file in the **EPCS16 (supporting 6MB)** format optimized for the EPCS device specifications.

---

### 8) Results & Achievements
* **Completed Speed-Controllable Decade Counter**:
  * Verified that numbers are correctly displayed on the board via the 7-segment display and active-low inverted output (`~seg_sig`).
  * Successfully suppressed button glitch misrecognition through the debouncing circuit.

#### Hardware Design Result Data
| Circuit Design Element | Before Improvement (Ideal Zero-Delay Model) | After Improvement (Physical Real-World Model) | Remarks / Debugging Achievements |
|---|---:|---:|---|
| **Initial Signal Delay** | 0 ns | **5 ns** | Reflects physical characteristics of silicon substrate wiring |
| **Button Press Accuracy** | 80% (Glitch misrecognition) | **100% (Zero Error)** | Debouncer (D-FF shift) filtering effect |
| **Simulation Compilation Speed** | ~ 5 min (With WIDTH 22) | **< 10 sec** | Temporary division optimization (WIDTH=2) for simulation |
| **FPGA Capacity Match Yield** | Over-capacity failure (EPCS4) | **100% Over-capacity fixed** | Successful POF conversion to EPCS16 standard |

---

### 9) Lessons Learned
* Learned that ideal code written in software encounters physical limitations such as **'propagation delay' and 'external mechanical noise (bouncing)'** when implemented on actual silicon gates.
* Became adept at managing **precise and rigorous hardware design architectures** to reduce open-circuits and malfunctions by adhering to top-level entity module name matching rules and configuring asynchronous resets (`negedge reset`).

---

### 10) Connection to Backend (OSAT) Role
* **Relevance to Backend/Test Role**: To test chips after packaging, precise digital signal synchronization and data sequence control between automated test equipment (ATE) and probe cards/test boards are essential.
* **Practical Application**:
  * Demonstrates practical capabilities to **set up FPGA board-level digital circuits to design test pattern control logic**, or model logic signal delay margins to debug yield evaluation equipment errors as a test engineer.
  * Enables effective communication based on circuit design insights when analyzing package debouncing patterns or board-level power noise (PI) reductions.