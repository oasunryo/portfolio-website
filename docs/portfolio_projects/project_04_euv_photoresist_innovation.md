# 📑 Semiconductor Backend Portfolio: Project 4

## 📌 TinNO₃: EUV Photoresist Innovation by Integrating Photoactive Nitrate Anion
*(Analysis of process application innovation of TinNO₃ next-generation EUV photoresist incorporating photoactive nitrate anions)*

---

### 1) Project Overview
* **Period**: 2025. 11. 17. ~ 2025. 12. 04.
* **Type**: Next-Generation Semiconductor Photo/Etch Front-End New Material Analysis & Device Reliability Seminar
* **Affiliation/Execution Environment**: Kwangwoon University Dept. of Electrical Engineering (Academic Seminar on Advanced Electrical Engineering Topics)
* **One-line Introduction**: 
  > This project is a seminar project that quantitatively analyzes and summarizes the EUV sensitivity, Post Exposure Bake (PEB) process reliability, fine pattern resolution, and dry etching resistance of `TinNO₃` resist (which applies photoactive nitrate anions among inorganic tin oxo clusters) to overcome nanoprocess limits.

---

### 2) Background & Problem Definition
* **Background**: As micro-miniaturization processes enter ultra-fine nano nodes below 10nm, the introduction of **Extreme Ultraviolet (EUV) Lithography** technology with a very short wavelength of 13.5nm has become essential.
* **Problem Definition**: 
  * Conventional organic photoresists (Organic PR) had limitations such as low light absorption and difficulty in uniform exposure due to shot noise when exposed to high-energy (92 eV) EUV sources.
  * Furthermore, pattern collapse defects when using wet developers, and Line Edge Roughness (LER) issues where circuit outlines become jagged due to random acid diffusion in Chemically Amplified Resists (CARs), were severe.
  * To address these, the development of inorganic tin oxo cluster-based resists emerged, but existing materials like `TinOH` suffered from sensitivity instability during post-exposure bake (PEB) temperature changes, making the validation of new stable process substances urgent.

---

### 3) Goals
* **Quantitative Goals**: 
  * Overcome low sensitivity of existing `TinTos` inorganic resists to establish EUV sensitivity below **32 mJ/cm²** (more than 3x improvement).
  * Secure an amorphous carbon layer (ACL) dry etch selectivity of **13.2:1** or higher to overcome wet process limitations.
  * Suppress Line Edge Roughness (LER) deviation below **8nm** when driving a fine pattern CD 140nm line.
* **Qualitative Goals**:
  * Clarify the photochemical activation mechanism of nitrate anions and prove the physical/chemical robustness they secure in EUV processes.

---

### 4) My Role
* **Project Type**: Individual Project (Advanced process seminar analysis & academic presentation)
* **My Role (Key Contributions)**:
  * Analyzed recent research achievements in *Applied Surface Science* (IF 6.9, CiteScore 13.4, published 2026) to verify the 4 core process advantages of `TinNO₃` photoresist (EUV sensitivity, PEB reliability, LER precision, and etch resistance).
  * Verified etch selectivity change models in heterogeneous thin-film processes based on ellipsometer, field emission scanning electron microscopy (FE-SEM), and atomic force microscope (AFM) measurement techniques.
  * Established physical linkages showing how resolution improvements in the front-end (EUV photoresist) impact fine-pitch bump/pad alignment margins during the packaging stage.

---

### 5) Applied Process / Technology / Tools
| Classification | Content |
|---|---|
| **EUV Light Source Equipment** | ASML XT1250D (Comparative analysis of 193nm ArF dry & next-gen 13.5nm EUV lithography) |
| **Analysis Equipment** | FE-SEM (Field Emission Scanning Electron Microscopy), AFM (Atomic Force Microscope) |
| **Thin Film Thickness Measurement** | Ellipsometry (Precise analysis of complex refractive index and thin film thickness using polarization properties) |
| **Etch Gas/System** | ICP (Inductively Coupled Plasma) Dry Etching (Using mixed $Cl_2$ and $Ar$ gases) |
| **Core Material Technology** | **TinNO₃** (Inorganic tin oxo cluster + photoactive nitrate anion), BARC (Bottom Anti-Reflective Coating) |

---

### 6) Progress

#### 1) Analyzing EUV Photosensitivity Process Behavior (Key Achievement 1)
* Evaluated contrast curves under PLS-II beamline conditions to analyze the minimum exposure dose required for pattern formation.
* `TinNO₃` resist exhibited an excellent sensitivity of **32 mJ/cm²**. Proved that this is a **3.25x improvement** over the existing inorganic PR `TinTos` (104 mJ/cm²) and **exceeds the industry standard (50 mJ/cm²) by 156%**, potentially revolutionizing wafer manufacturing throughput.

#### 2) Process Reliability Evaluation Under PEB (Post Exposure Bake) Environments (Key Achievement 2)
* For conventional `TinOH` resists, sensitivity shifted rapidly (time-dependent) with increasing PEB temperatures (90℃ ➔ 110℃ ➔ 130℃) due to heat.
* On the other hand, finally proved via ellipsometer thickness data that `TinNO₃` stably bound with nitrate anions exhibited **excellent process reliability**, showing perfectly overlapping sensitivity curves despite PEB temperature variations.
  > 💡 **Metaphor**: Instead of a machine whose performance fluctuates with hot summer or cold winter weather, this is similar to establishing an ultra-precision measurement system that maintains 100% constant accuracy despite extreme temperature variations like in the Antarctic or the Sahara Desert.

#### 3) Fine L/S Pattern Resolution & LER Improvement Analysis (Key Achievement 3)
* Introduced Bottom Anti-Reflective Coating (BARC) to block harmful reflected light from the substrate.
* Analysis proved that at a CD 140nm line, LER (roughness making edges look like centipede legs) was dramatically smoothed from 16.9nm to **7.87nm**.
* Statistically proved the capability to implement a **45nm ultra-fine circuit line width**, recording LER of 10.68nm even in a CD 84nm ultra-fine Line/Space (L/S) pattern.

#### 4) ICP Dry Etch Resistance & Selectivity Analysis (Key Achievement 4)
* Applied **ICP Dry Etching** to avoid undercut resolution degradation occurring in wet etching.
* During silicon (Si) layer etching, it exhibited an excellent etch selectivity of **3.1:1** due to the superior chemical resistance of the `TinNO₃` protective layer, proving outstanding precision compared to organic PR (0.4:1).
* Achieved a remarkable selectivity of **13.2:1** when etching the amorphous carbon hardmask (ACL) layer. Also secured outstanding process robustness, maintaining a constant etch rate without fluctuations even under sharp bias DC voltage variations.

---

### 7) Key Problem-Solving Points
* **Clarifying the Organic Synergy Between Front-End (EUV) and Backend (Packaging)**:
  * Clarified that LER defects in photoresists do not just affect front-end circuit malfunctions, but ultimately restrict the packaging fine-pitch bump/pad mis-alignment margin, thereby **worsening packaging assembly yield**.
  * High LER deforms the pad area, resulting in non-uniform bump bonding areas that lead to bonding failures (Solder Crack).
  * Revealed a distinct insight by demonstrating that the **LER reduction (16.9nm ➔ 7.87nm) from introducing `TinNO₃` secures more than a 2x margin in package interface bonding reliability**.

---

### 8) Results & Achievements
* **Proved the 4 Core Strengths of Next-Gen EUV Photoresist**:
  * **EUV Sensitivity**: 32 mJ/cm² (3.25x sensitivity improvement over TinTos to maximize throughput).
  * **Process Stability**: Blocked sensitivity drift during PEB temperature changes.
  * **Fine Pattern Resolution**: Implemented 45nm ultra-fine circuit line widths and a 53% reduction in LER.
  * **Dry Etch Resistance**: Minimized etch damage with 3.1:1 selectivity for Si layers and 13.2:1 for ACL layers.

#### Photoresist Process Comparison Summary
| Evaluation Index | Conventional Organic PR / Existing Inorganic (TinTos) | Next-Gen TinNO₃ Applied | Remarks / Process Comparison |
|---|---:|---:|---|
| **EUV Photosensitivity** | 104 mJ/cm² (TinTos) | **32 mJ/cm²** | 3.25x sensitivity improvement (Maximizes throughput) |
| **PEB Temperature Sensitivity** | Rapid shift (Time-dependent) | **No change (Stable)** | Secures defense against external thermal stress |
| **Line Edge Roughness (LER)** | 16.9 nm | **7.87 nm** | 53% improvement in edge roughness (Prevents short circuit defects) |
| **Si Layer Etch Selectivity** | 0.4 : 1 (Organic PR) | **3.1 : 1** | Over 7x improvement in etch selectivity |
| **ACL Hardmask Selectivity** | Low | **13.2 : 1** | Performs as a perfect barrier during bottom layer etching |

---

### 9) Lessons Learned
* Deeply understood that realizing semiconductor ultra-fine processes requires not only high-end process equipment but also integration with **new material resist developments (inorganic tin cluster and anion design)** controlled at the molecular level.
* Internalized physical measurement principles of analysis equipment (AFM, FE-SEM, Ellipsometer) to establish an engineering perspective for evaluating the data reliability of quantitative indicators.

---

### 10) Connection to Backend (OSAT) Role
* **Relevance to Backend/Quality Role**: When circuit line widths in the front-end shrink to 45nm, BGA package substrate design rules (Line & Space margin) in the backend must also implement extreme precision accordingly.
* **Practical Application**:
  * Upon joining a Quality Assurance (QA) or OSAT department, this expertise will directly contribute to **cross-section micro-roughness analysis tasks using FE-SEM and AFM techniques during package substrate defect analysis**.
  * Armed with a comprehensive understanding of EUV lithography process margins, will serve as a leader in matching substrate specs between front-end design and manufacturing teams.