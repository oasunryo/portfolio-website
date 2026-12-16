# 📑 Semiconductor Backend Portfolio: Project 1

## 📌 Effect of Ceramic Capillary Geometry on 1st Bond Morphology and Strength in Wire Bonding
*(Effect of Ceramic Capillary Geometry on Wire Bonding First Bond Geometry and Reliability Strength)*

---

### 1) Project Overview
* **Period**: 2026. 05. 01. ~ 2026. 05. 18.
* **Type**: Academic Seminar & Process Parameter Optimization Mechanism Analysis
* **Affiliation/Execution Environment**: Kwangwoon University Dept. of Electronic Engineering (Undergraduate 4th Year Academic Seminar / Amkor Technology Backend Engineering Preparation Course)
* **One-line Introduction**: 
  > This project analyzes the **mechanical mechanism of how the micro-design parameters of capillary tools affect 1st bond failure modes and bonding reliability strength** (an area of rising importance due to fine-pitch trends in semiconductor packaging), and defines the optimal bonding recipe balance.

---

### 2) Background & Problem Definition
* **Background**: As the micro-miniaturization of semiconductor line widths accelerates, the gap between devices has shrunk to the 0.13μm level, and the bond pitch spacing of packaging wire bonding has also become extremely fine (fine-pitch) at the **50μm** level.
* **Problem Definition**: 
  * In fine-pitch packaging environments, because the area of wire bonding pads becomes narrower, even a slight off-center alignment or side-overflow of the First Bond (Ball Bond) collides with adjacent balls, causing **short circuit failures**.
  * In the field, engineers often attempt to resolve issues by adjusting simple 'process parameters' such as machine force or ultrasonic power. However, there was a limitation where fundamental defect control was impossible without a precise physical understanding of the **geometrical design (geometry) of the process tool (capillary)** which is the root cause.

---

### 3) Goals
* **Quantitative Goals**: 
  * Maximize pull strength to establish conditions achieving a **99%** normal wire break rate (Normal break rate at Point C).
  * Establish conditions achieving 0% leakage current and short circuit rates between adjacent pads through optimal Mashed Ball Diameter (MBD) control.
* **Qualitative Goals**:
  * Clarify the physical failure mode causal relationships and establish a design balance based on changes in the dimensions of the 3 major capillary geometric variables (IHD, ICAD, ICBA).

---

### 4) My Role
* **Project Type**: Individual Project (Paper analysis & academic seminar presentation)
* **My Role (Key Contributions)**:
  * Analyzed statistical data and produced visualization materials regarding the impact of capillary micro-dimensions on bonding physics, based on the paper by Cao et al. (Micromachines, 2020).
  * Interpreted the morphology determining factors of the 1st Bond in the 4 stages of the fine wire bonding process (FAB formation ➔ 1st Bond ➔ Loop ➔ 2nd Bond) from the perspective of physical laws (stress concentration, fluidity).
  * Logically proved through a seminar presentation that capillary geometry design is an 'irreplaceable core process technology' that cannot be solved by simply changing parameters.

---

### 5) Applied Process / Technology / Tools
| Classification | Content |
|---|---|
| **Process/Technology** | Thermosonic Wire Bonding (Gold wire bonding via thermo-compression and ultrasonic power application) |
| **Equipment/Environment** | KAIJO Bonder FB-988 (Process mechanism study) |
| **Analysis Tools** | OriginPro / Excel (Statistical data visualization and analysis of pull and shear strength) |
| **Measurement/Verification** | Wire Pull Test (Verification of bond pull strength), Ball Shear Test (Shear reliability evaluation), SEM Analysis |
| **Core Variables** | **IHD** (Inner Hole Diameter), **ICAD** (Inside Chamfer Diameter), **ICBA** (Inside Chamfer Angle) |

---

### 6) Progress

#### 1) Identifying Current Status (Understanding physical behavior of fine-pitch bonding)
* Analyzed the phenomenon where the mashed ball diameter (MBD) and the neck geometry of the FAB (Free Air Ball)—formed by high-frequency thermal energy (EFO spark) during the wire bonding process—directly conform to and are molded by the inner shape of the capillary micro-ceramic tip when bonded to the pad via physical pressure and ultrasonic energy.
  > 💡 **Metaphor**: This is similar to baking cookies where the shape of the baked cookies (Ball Bond) is completely determined by the shape of the cookie cutter (Capillary). If the holes or angles of the cutter are off even slightly, the cookies will tear or overflow.

#### 2) Formulating Hypotheses (Setting hypotheses on failure causality for the 3 core variables)
* **Hypothesis 1**: If the IHD (inner hole diameter) is too narrow, friction between the hole wall and the wire will maximize, concentrating physical stress (Stress Concentration) at the wire neck, which will reduce bonding strength.
* **Hypothesis 2**: If the ICAD (inside chamfer diameter) is too narrow, the FAB will exceed the inside chamfer space and overflow sideways, causing shorts with adjacent balls.
* **Hypothesis 3**: If the ICBA (inside chamfer angle) becomes too wide, the ball will spread excessively in the radial direction during compression. While this may increase mechanical strength, it will encroach on the fine-pitch spacing margin.

#### 3) Analysis & Data Verification (Proof based on statistical analysis)
* **IHD Analysis**: Confirmed that when the IHD is 26μm (too small), wire neck breakage (Neck broken) worsens due to maximum friction inside the hole, causing pull strength to drop sharply. On the other hand, when it is 41μm (too large), the wire wobbles, ruining vertical alignment. Proved with data that **1.3 times the wire diameter (33μm)** is the optimal balance.
* **ICAD Analysis**: Obtained SEM images showing the ball overflowing the pad (Ball Overflow) when the ICAD is 51μm, and derived a correlation where the shear strength decreases by 26% when the ICAD is 76μm because the compression force scatters and reduces the bonding area. Confirmed that **64μm** is the optimal value to maintain shear strength and prevent shorts.
* **ICBA Analysis**: An ICBA of 70° caused eccentric ball defects due to the steep slope. An ICBA of 120° showed high shear strength values but caused the ball to spread excessively in the radial direction, exceeding the fine-pitch margin. Proved that the optimal trade-off point is **100°**.

#### 4) Verification and Final Conclusion
* Finally clarified that under geometrically optimized capillary conditions **(IHD 33μm, ICAD 64μm, ICBA 100°)**, pull performance is maximized to **11.26g**, and normal wire breakage (Point C break) where the wire itself breaks rather than the bond separating is guaranteed in over 99% of cases.

---

### 7) Key Problem-Solving Points
* **Most Difficult Problem**: Resolving the contradiction of "Is a condition with high shear strength always a safe process condition?"
* **How Resolved**:
  * Looking only at the raw data analysis, statistical data showed that the bond shear strength was highest when the inside chamfer angle (ICBA) was 120°.
  * However, I discovered a contradiction: adopting this angle causes the MBD to expand excessively due to the wide angle in a fine-pitch package (under 50μm) environment, leading to critical short circuit failures with adjacent balls.
  * Therefore, instead of maximizing a 'single mechanical strength indicator,' I applied comprehensive engineering thinking to weigh the trade-offs between strength indicators and the process window (Short margin), deriving the optimal balance point of **100°** as the process standard.

---

### 8) Results & Achievements
* **Established Optimal Process Design Standards**:
  * **IHD 33μm (1.3x wire diameter)**: Guarantees 99% normal wire breaks (C-break) and achieves optimal pull strength (11.26g). Mathematically verified that deviating from this standard causes pull strength to drop by **up to 76%**.
  * **ICAD 64μm**: Prevents shear strength degradation and ball overflow at the source.
  * **ICBA 100°**: Establishes a bidirectional safety window that completely isolates eccentric ball defects and adjacent short circuit failures.

#### Result Comparison Data Summary
| Evaluation Index | Non-Optimal Conditions (With Deviations) | Optimal Conditions Applied | Remarks / Failure Mode |
|---|---:|---:|---|
| **Pull Test Normal Break Rate** | 19% (Based on IHD 26μm) | **99%** | Prevents neck broken & bond separation |
| **Bond Pull Strength (Pull)** | ~ 7.4 g | **11.26 g** | Approx. 50%+ improvement in strength reliability |
| **Shear Strength (Shear)** | 48.7 g (Based on ICAD 76μm) | **66.2 g** | Secures 26%+ bonding stability |
| **Adjacent Ball Short Possibility** | Very High (With ICBA 120°) | **0% (Margin Secured)** | Successfully controlled MBD within pad limits |

---

### 9) Lessons Learned
* Through this analysis project, I deeply realized through statistical data and physical proofs (principles of pressure distribution and stress concentration) that **"even if you adjust process equipment settings (recipe parameters) endlessly, you cannot fix physical defects unless the geometry of the capillary tool itself is correct."**
* I learned the **comprehensive mind of an architect-engineer** who balances overall package density and layout margins, rather than focusing one-dimensionally on increasing a single performance metric (Shear, Pull).

---

### 10) Connection to Backend (OSAT) Role
* **Relevance to Backend Role**: Wire bonding is the most fundamental process that dictates reliability not only in traditional packaging but also in advanced packaging technologies.
* **Practical Application**:
  * Upon joining a global backend OSAT firm like Amkor Technology, this domain knowledge will immediately contribute to **tool optimization engineering to prevent pad short circuit defects and verify reliability when introducing new micro-wire specifications** in the wire bonding department.
  * The ability to analyze defects based on data (FA) and perform SEM morphology analysis will showcase high engineering comprehension in Quality Assurance (QA) and Yield improvement departments.

---

### 11) Attachments
* **Figure 1**: Detailed schematics of the 3 major capillary geometric variables (IHD, ICAD, ICBA)
* **Figure 2**: SEM image comparison of ball morphology and pad-overflow short circuits according to inside chamfer angle (ICBA)
* **Table 1**: Pull/Shear Test data distribution graphs according to capillary geometry design conditions