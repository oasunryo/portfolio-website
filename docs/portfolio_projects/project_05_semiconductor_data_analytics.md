# 📑 Semiconductor Back-End Portfolio: Project 5

## 📌 Spotfire-based Semiconductor Manufacturing Process Data Analytics for Yield & Defect Optimization

---

### 1) Project Overview
* **Period**: Oct 20, 2025 – Nov 9, 2025
* **Type**: Semiconductor Manufacturing Data Statistical Analysis & Yield/Defect Optimization (Root Cause Analysis)
* **Organization/Execution Environment**: Specialized vocational training course for semiconductor manufacturing data visualization and Spotfire statistical analysis
* **One-Line Introduction**: 
  > This project utilizes large-scale practical data from semiconductor manufacturing sites to **analyze chip/wafer-level measurement parameters, equipment sensor history, and process path data via Spotfire, validating them through statistical analysis (linear regression, ANOVA) to identify key predictors hindering yield.**

---

### 2) Background and Problem Definition
* **Background**: The semiconductor manufacturing process consists of hundreds of micro-steps, generating massive amounts of sensor and measurement data daily. Improving yield and reducing defect rates requires a data analysis capability that can quantitatively pinpoint the key process factors hidden within this data.
* **Problem Definition**: 
  * In actual production lines, when defects or yield drops occur, teams often try to adjust process recipes based purely on experience. This makes it difficult to verify with data which variables among numerous process equipment settings are the true root cause of the defects.
  * In addition, there was a strong demand to establish a data-driven Statistical Process Control (SPC) system by properly merging separated equipment sensor data with wafer defect tables and filtering for statistically significant factors (p-value < 0.05).

---

### 3) Objectives
* **Quantitative Goals**:
  * Establish a linear regression model between chip-level parameters (Defect, CD, THK) and wafer yield, identifying significant factors (p-value < 0.05).
  * Perform a join analysis between equipment sensor data and wafer defect tables to detect dominant exemplary factors with a coefficient of determination ($R^2$) of 0.95 or higher.
  * Use analysis of variance (ANOVA) to calculate the statistical contribution of categorical factors (recipe_id, eqp_id, path) that have the strongest impact on final yield.
* **Qualitative Goals**:
  * Systematize the data merging (Join) and aggregation process, and compile a manufacturing analysis report integrating statistical validation (linear regression, ANOVA) with Spotfire visualization.

---

### 4) My Role
* **Project Type**: Individual Project (Spotfire practical analysis course and technical report preparation)
* **My Role (Key Contributions)**:
  * Processed raw chip-level data based on wafer ID and established a yield calculation pipeline.
  * Designed final visualization dashboards and conducted three independent sub-analyses using Spotfire:
    * **Analysis 1**: Linear regression analysis of wafer yield against chip measurement factors (Defect, Thickness, CD).
    * **Analysis 2**: Combined analysis of four major equipment sensors (precursor flow, pressure, rf power, reflect power) and defect count.
    * **Analysis 3**: Performed ANOVA and implemented box plots for process equipment paths and recipes.
  * Interpreted the p-values and R-squared metrics of each statistical model to filter out statistically insignificant noise variables (e.g., CD, rf_power, etc.) during decision-making.

---

### 5) Applied Process / Technologies / Tools
| Category | Details |
|---|---|
| **Data Analysis Tools** | TIBCO Spotfire (Dedicated tool for semiconductor manufacturing data visualization and statistical modeling) |
| **Statistical Methods** | Linear Regression, ANOVA (Analysis of Variance), Correlation Analysis |
| **Visualization Models** | Scatter Plot Matrix, Box Plot, Line / Bar Chart |
| **Key Data Keys** | `lot_id`, `wafer_id`, `recipe_id`, `eqp_id`, `BIN` (Pass/Fail judgment data) |

---

### 6) Process Details

#### 🔬 Sub-Project 1. Chip Pass/Fail (Good/Bad) Common Factor Analysis
* **Objective**: Identify the dominant factors influencing yield among chip thickness (THK), critical dimension (CD), and defect count.
* **Statistical Validation**: Performed linear regression analysis with yield as the dependent variable (Y).
  * **Sum(Defect)**: Proven to have a highly significant **negative linear correlation** with a p-value of $6.93 \times 10^{-23}$ (<<0.05) and $R^2$ of 0.09.
  * **Avg(THK)**: Proven to have a statistically significant **negative correlation** with a p-value of $6.77 \times 10^{-10}$ (<<0.05) and $R^2$ of 0.04. This demonstrated that thickness deviations directly degrade yield.
  * **Avg(CD)**: Had a p-value of 0.456 (>0.05), showing no significant impact on yield, and was thus excluded as noise.
  > 💡 **Analogy**: Just as study hours (Defect) and sleep hours (Thickness) have clear links to a student's grades (yield), while the color of the clothes worn when going to school (CD) has no relation to grades, this was proven objectively through mathematical data.

#### 🔬 Sub-Project 2. Process Split Evaluation Analysis (Equipment Sensors & Defects)
* **Objective**: Analyze the impact of equipment internal physical sensor values on defect occurrence.
* **Statistical Validation**: Merged tables by mapping `lot_id` and `wafer_id`, and ran multiple regression analysis between the four main sensor variables and defect counts.
  * **Max(reflect_power)**: Discovered a near-perfect, **extremely strong positive linear correlation** with a p-value of **0.00E+000** and an R-squared ($R^2$) of **0.99**! This immediately proved that failure to control reflected power is the overwhelming root cause (Key Predictor) of defect generation.
  * **Other Variables**: Demonstrated that rf_power (p=0.513), precursor_flow_rate (p=0.637), and chamber_pressure (p=0.867) have no statistical significance in relation to defect occurrences, preventing waste of engineering resources.

#### 🔬 Sub-Project 3. Wafer-Level Yield Influencing Factor Analysis (Process Path Tracking)
* **Objective**: Analyze the history of equipment and recipe paths (Path Tracking) through which defective wafers traveled.
* **Statistical Validation**: Calculated wafer yield using `BIN` data, created a `Path` variable by concatenating equipment routes into text, and performed ANOVA.
  * **recipe_id**: Revealed to be the most critical factor affecting yield, with a p-value of $6.77 \times 10^{-297}$ (<<0.05). Visualized a significant yield gap between a specific low-yield recipe group (F108C...) and a high-yield recipe group (HF601) (72% vs. 97.6%).
  * **eqp_id & Path**: Proved that process equipment (p-value $1.26 \times 10^{-9}$) and overall process paths (p-value $4.88 \times 10^{-133}$) are also cumulative variables causing significant variations in yield.

---

### 7) Key Problem-Solving Points
* **Multidisciplinary Root Cause Identification and Decision Making**:
  * Running regression analysis by throwing in all variables right after joining data tables can lead to multicollinearity issues between unnecessary variables or incorrect decisions.
  * To prevent this, data missing values and extreme outliers were filtered out using box plots within Spotfire before conducting sequential regression.
  * As a result, the analysis successfully traced back to the physical failure scenario where the maximum threshold of reflected power (`reflect_power`)—rather than the applied RF power control of the equipment—ignited arcs inside the process chamber and generated large quantities of defects, resolving the issue clearly.

---

### 8) Results and Achievements
* **Derived Yield Improvement Indicators Based on Data Analysis**:
  * **Defect Factor Identification**: Verified that `Sum(Defect)` and `Avg(THK)` are the primary factors degrading final wafer yield.
  * **Established Predictive Model**: Obtained a regression equation with $R^2=0.99$ for defect rates based on `Max(reflect_power)`.
  * **Classified Yield-Optimized Recipes**: Designated the excellent recipe group (HF601) ensuring a yield of 97.6% or higher through ANOVA.

#### Statistical Analysis Summary
| Analyzed Target (Independent Variable X) | Dependent Variable (Y) | Statistical Method | p-value (Significance) | $R^2$ (R-squared) | Judgment & Conclusion |
|---|---|---|---|---|---|
| **Sum(Defect)** | Wafer Yield | Linear Regression | $6.93 \times 10^{-23}$ | 0.09 | **Significant negative correlation (control factor)** |
| **Avg(THK) (Thickness)** | Wafer Yield | Linear Regression | $6.77 \times 10^{-10}$ | 0.04 | **Significant negative correlation (control factor)** |
| **Avg(CD) (Critical Dimension)** | Wafer Yield | Linear Regression | 0.456 | - | No significance (exclude from control variables) |
| **Max(reflect_power)** | Defect Sum | Linear Regression | **0.00E+000** | **0.99** | **Extremely significant positive correlation (top priority control)** |
| **recipe_id** | Wafer Yield | ANOVA | $6.77 \times 10^{-297}$ | - | **Most dominant categorical factor for yield variation** |

---

### 9) Key Takeaways
* Through this Spotfire analysis project, I realized that semiconductor engineering goes beyond simply setting up machines; it is **"a process of interpreting clear p-value numbers indicated by data and scientifically tracing back the root cause of equipment malfunction."**
* I developed econometric insights to **separate true and false variables** through statistical techniques amidst various process sensor noises.

---

### 10) Connection to Back-End Process Roles
* **Relevance to Back-End/Quality/Yield Roles**: In the packaging process, numerous parameters such as EMC dispensing speed, bonding pressure, and vacuum chamber values affect solder bump joint defects and package yield.
* **Practical Application on the Job**:
  * Upon joining a company like Amkor Technology, when final package yield drops, I will be able to play a leading role as a data analysis engineer who joins process equipment tracking data with yield data in Spotfire to quickly point out bottlenecks in specific equipment (`eqp_id`) or packaging recipes.
  * I will immediately contribute as a prepared talent in data-driven Statistical Process Control (SPC) and Six Sigma yield management techniques.
