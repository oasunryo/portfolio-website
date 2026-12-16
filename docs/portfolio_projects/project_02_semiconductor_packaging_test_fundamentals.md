# 📑 Semiconductor Backend Portfolio: Project 2

## 📌 Semiconductor Packaging & Test Engineering Fundamentals
*(Reading the core theories of semiconductor packaging and test engineering and systematizing job competencies)*

---

### 1) Project Overview
* **Period**: 2026. 04. 01. ~ 2026. 05. 28.
* **Type**: Domain-specific Book Analysis & Core Process Technology Systematization Project
* **Affiliation/Execution Environment**: Individual Research & Career Theory Reinforcement Project (Recommended Book: *Introduction to Semiconductor Package and Test*)
* **One-line Introduction**: 
  > This project is a job systematization experience that builds the theoretical foundation of a junior engineer by mastering the overall backend packaging mechanisms, starting from test equipment operation processes to conventional/wafer-level packaging (WLCSP), next-generation stacking technologies (TSV/SiP), and computer simulations (thermal/structural/electrical analysis).

---

### 2) Background & Problem Definition
* **Background**: The semiconductor backend (Packaging & Test) role is a crucial gateway determining final yield by splitting the wafer manufactured in the front-end process into individual chips, protecting them, and electrically connecting them to the outside.
* **Problem Definition**: 
  * Within the undergraduate curriculum, it was difficult to acquire deep practical knowledge of backend processes, test equipment, and reliability evaluation (Reliability).
  *Specifically, complex physical phenomena such as thermal/structural deformation (Warpage) when joining heterogeneous materials or high-frequency signal integrity (Signal Integrity) cannot be optimized by simply memorizing theory.
  * Therefore, this project was designed to build a solid engineering foundation (identifying phenomena ➔ analyzing causes ➔ deriving solutions) by combining professional literature used by active field engineers with industry trend analysis.

---

### 3) Goals
* **Quantitative Goals**: 
  * Completely read designated core chapters (totaling 280 pages) daily over 14 days, writing daily keyword reports.
  * Achieve 100% technical completion and summary rate across **7 key areas** including test processes, package classification, structural analysis, and reliability evaluation.
* **Qualitative Goals**:
  * Acquire professional capabilities beyond simple concept learning, explaining key failure modes at each process stage and their solutions (e.g., routing optimization through Pad Swap, package-level repair using e-Fuse) from the perspective of physical mechanisms.

---

### 4) My Role
* **Project Type**: Individual Project (14 days of reading and writing job-tech analysis notes)
* **My Role (Key Contributions)**:
  * Compared, analyzed, and summarized complex tables and structures (Conventional vs WLCSP, SoC vs SiP, etc.) introduced in the literature from the perspective of core job competencies, producing summary materials.
  * Connected physical models and equations of electrical/thermal simulation techniques (SI, PI, EMI, and Thermal resistance $R_{j-a}$) with undergraduate course knowledge (Electromagnetics, Mechanics of Materials) for a multi-dimensional interpretation.
  * Maximized understanding of practical processes by tracking process routes of visual data (probe cards, fan-in/fan-out, bump structures, etc.) in the reading logs.

---

### 5) Applied Process / Technology / Tools
Irons learned and systematized through theoretical learning are listed below.

| Classification | Content |
|---|---|
| **Semiconductor Test** | Probe Card (Cantilever, Vertical), Burn-In Test (TDBI), Laser/e-Fuse Repair |
| **Package Classification** | Conventional (Leadframe, Substrate BGA), WLCSP (Fan-In, Fan-Out, RDL First) |
| **Interconnect Technology** | Flip-Chip bonding, Capillary Stud Bump, ACF, Copper Pillar Bump, TSV (Via-Middle) |
| **Stacking & Package Structure** | TMV (Through Mold Via), PoP, HBM (X1024), 2.5D/3D SiP, Silicon Interposer |
| **Simulation Analysis** | FEM (Finite Element Method), Structural Analysis (Warpage, Solder Joint Reliability), Thermal/Electrical Analysis (SI/PI/EMI) |

---

### 6) Progress

#### 1) Week 1: Systematizing Semiconductor Test Infrastructure & Package Classification
* **Test & Repair Mechanisms**: Analyzed the operating methods and lifespan extension mechanisms of probe cards that enable wafer-level testing. Specifically, studied the **e-Fuse Repair** method and high current/voltage reduction principles which enable recovering circuits by cutting lines even after packaging is complete, without exposing wiring.
* **Production System Analysis**: Classified pros, cons, and business strategies of memory-focused high-volume, low-variety production (process efficiency & cost reduction) and foundry/OSAT-focused low-volume, high-variety production (customer delivery priority, high-value products).

#### 2) Week 2: Mastering Next-Generation Packaging (WLCSP) & Stacking (TSV) Technologies
* **Fan-In vs Fan-Out**: Identified the physical vulnerabilities of Fan-In where chip size equals package size, and verified the advantages of Fan-Out using redistribution layers. Investigated the rising reason for **RDL First** technology to prevent misalignment caused by molding fluid flow.
* **Interconnection Innovation (Flip-Chip & TSV)**: Analyzed flip-chip bump technology that overcomes the physical length limits of wire bonding. Researched copper pillar bumps that dramatically reduce pitch spacing, and studied the high-speed data highway mechanisms of **TSV-based stacking structures (X1024)** that can transmit 1024-bit signals simultaneously in High Bandwidth Memory (HBM).
  > 💡 **Metaphor**: This is similar to upgrading from sending data via a two-lane country road (wire bonding) to a 1024-lane ultra-wideband highway (TSV HBM), resolving traffic bottlenecks and permitting massive amounts of data to flow quickly without congestion.

#### 3) Week 3: Analyzing Reliability Simulation & Breaking Physical Boundaries
* **Warpage & Solder Joint Reliability**: Investigated heterogeneous materials warpage caused by differences in coefficient of thermal expansion (CTE) between the silicon chip and substrate. Interpreted the fracture behavior of solder joints exposed to combined shear and tensile stresses.
* **Electrical & Thermal Analysis (SI/PI/EMI)**: Derived key factors of high-frequency package signal distortion (time delay, crosstalk, skew, reflection, jitter) and the importance of solder/PCB impedance matching (Termination). Explored the PI analysis flow of placing decoupling capacitors to stabilize impedance.

---

### 7) Key Problem-Solving Points
* **Key Analysis from a Career Perspective**: "Understanding the complex organic correlation between chip design and package design, and solving process challenges through Pad Swap."
* **How Resolved**:
  * Understood that while a wiring flow might look ideal during isolated chip design, it can cause critical performance degradation such as crosstalk or blocking capillary tool access during packaging assembly.
  * To prevent this, analyzed the importance of **Pad Swap** technology, which rearranges touchpoint coordinates on the chip edges to prevent wiring tangles on the substrate, thereby systematizing a mutual optimization protocol that secures both process capability and electrical stability (SI) simultaneously.

---

### 8) Results & Achievements
* **Established the Foundation for Backend Career Portfolio**:
  * Completed the 14-day reading roadmap without delay, producing a vast technical dictionary and reading notes spanning the entire backend field.
  * Created correlation tables matching cause-effect-solution for each process, going beyond simple terminology definitions.

#### Core Analysis Areas Summary Table
| Process/Simulation Area | Main Failure Mode | Engineering Improvement/Analysis Approach | Career Application |
|---|---|---|---|
| **Test Process** | Shipment of early failure products | Applying artificial stress via Burn-In test | Securing client trust by pre-filtering defectives |
| **Redistribution Package** | Chip misalignment due to fluid flow during molding | Introducing RDL First method | Securing ultra-fine pattern tolerances & improving pattern design |
| **Physical Structure Analysis** | Warpage caused by coefficient of thermal expansion (CTE) deviation | Simulating temperature deformation based on Finite Element Method (FEM) | Proposing EMC thickness & substrate material property optimizations |
| **Electrical Analysis (SI)** | Signal reflection due to impedance mismatch | Impedance matching via termination & minimizing VIAs | Wiring design for high-speed data transmission package lines |

---

### 9) Lessons Learned
* Deeply realized through 2.5D/3D SiP and HBM technology trends that the center of semiconductor performance enhancement has completely shifted from front-end scaling (Scale-down) to backend packaging (Advanced Packaging).
* As a process engineer, I realized the importance of an 'integrated engineering perspective' that links **material properties (CTE, Poisson's ratio) ➔ equipment characteristics (Capillary, Decap) ➔ electrical/structural reliability (SI, Solder Reliability)**, rather than looking one-dimensionally at a single process condition.

---

### 10) Connection to Backend (OSAT) Role
* **Practical Application**:
  * Upon joining, this theoretical background can be immediately applied as a strong foundation for **process troubleshooting** to quickly formulate hypotheses and pinpoint physical causes when process defects occur during the introduction of new packaging technologies or yield improvement of conventional packages.
  * Will contribute as a **multidisciplinary collaborative engineer** who understands and communicates package design rules (PKG Design rule & Dimension) and line/space margin values when collaborating with substrate design and component analysis departments.