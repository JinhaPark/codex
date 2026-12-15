---
title: "RMT-Denoised KRX-500 Equity Network"
date: 2026-12-15
slug: 20261215-rmt
status: published-article
---

# RMT-Denoised KRX-500 Equity Network

*Constructing a Random Matrix Theory–denoised peer connectivity network across the KRX-500 through market-mode residualization, rolling window Z-scoring, and Marchenko–Pastur spectral filtering.*

---

## 1. The Marchenko–Pastur Spectral Law

Given $N$ standardized daily equity return series observed over a rolling window of $T$ trading sessions—such as $N = 495$ active KRX-500 corporations over $T = 120$ trading days (~6 months, aspect ratio $q = N / T \approx 4.1$)—the sample correlation matrix $\mathbf{C} = \frac{1}{T}\mathbf{Z}^\top \mathbf{Z}$ mixes genuine industrial co-movement with finite-sample estimation noise. Under a baseline of independent identically distributed entries with effective noise variance $\sigma_{\text{bulk}}^2$, Marchenko and Pastur (1967) established that the limiting eigenvalue density follows a single unified law across any aspect ratio $q = N / T \in (0, \infty)$:

$$\rho_{\text{MP}}(\lambda) = \max\!\left(0,\; 1 - \frac{1}{q}\right)\delta(\lambda) + \frac{\sqrt{(\lambda_+ - \lambda)(\lambda - \lambda_-)}}{2\pi \sigma_{\text{bulk}}^2 q \lambda}\,\mathbb{I}_{[\lambda_-, \lambda_+]}, \qquad \lambda_{\pm} = \sigma_{\text{bulk}}^2\left(1 \pm \sqrt{q}\right)^2$$

The continuous square-root bulk on $[\lambda_-, \lambda_+]$ describes the nonzero noise sea throughout the domain of $q$, while the $\max(0, 1 - 1/q)\delta(\lambda)$ point mass naturally absorbs any zero eigenvalues when $q > 1$ (accounting for $N - (T - 1) = 376$ modes at $\lambda = 0$ when $N = 495, T = 120$, with the remaining $T - 1 = 119$ nonzero modes separated from zero by $(0, \lambda_-)$). Across all aspect ratios, any collective sector or supply-chain factor whose population strength clears the Baik–Ben Arous–Péché (BBP) threshold ($1 + \sqrt{q}$) detaches to the right of the upper bulk edge $\lambda_+$.

---

## 2. Market-Mode Residualization and Window Z-Scoring

Before constructing $\mathbf{C}$, each stock's daily return series is prepared in two steps: rolling 60-day KOSPI beta is stripped first ($\varepsilon_{i,t} = r_{i,t} - \hat{\beta}_{i,t} r_{\text{KOSPI}, t}$), and each residual series is then standardized over the $T = 120$ trading-day estimation window ($Z_{t,i} = (\varepsilon_{i,t} - \bar{\varepsilon}_{i,T})/\hat{\sigma}_{i,T}$) so that cross-sectional volatility dispersion across large-cap defensives and small-cap growth stocks does not distort the spectrum and every diagonal entry satisfies $C_{ii} = 1$ ($\operatorname{Tr}(\mathbf{C}) = N = 495$).

Both steps keep the empirical bulk well-behaved. Without market-mode stripping, the single index factor on $T = 120$ raw returns reaches $\lambda_1 = 190$ ($37\%$ of the total trace), compressing the remaining bulk variance $\sigma_{\text{bulk}}^2 = 1 - \frac{1}{N}\sum_{\lambda_k > \lambda_+}\lambda_k$ to $0.39$ and pushing secondary sector modes ($\lambda_5 = 9.1, \lambda_6 = 8.4$) below the unit-variance threshold $\lambda_+(\sigma^2 = 1) = 9.2$—so only `4` super-threshold modes are detected instead of `6`. Standardizing across the full `120d` window rather than pre-dividing daily residuals by a short local range (such as yesterday's $\text{ATR}_{14}$) also avoids inflating fourth moments when quiet, range-contracted stocks break out.

---

## 3. Current KRX-500 Spectrum (`T = 120 td`, As of `2026-12-14`) and Full-Rank Denoising

Evaluating the $N = 495$ active KRX-500 corporations over the `120` completed trading sessions ending `2026-12-14` (`2026-06-22 .. 2026-12-14`) illustrates how the Marchenko–Pastur decomposition separates finite-sample correlation noise from Korean industrial structure. In practice, two natural eigenvalue cutoffs appear in Figure 1 ($q \approx 4.1$, Tracy–Widom edge scale $\sigma_{\text{TW}} \approx 0.14$): the **trace-adjusted bulk edge** $\sigma_{\text{bulk}}^2 \lambda_+ = 4.3$, which marks the boundary of the stationary noise floor and resolves all `19` meso-industry modes, and the **conservative unit-variance gate** $\lambda_+(\sigma^2 = 1) = 9.2$, which places an automatic `> +25` $\sigma_{\text{TW}}$ buffer against calendar volatility clustering to isolate the six dominant macro-sector and supply-chain eigenmodes ($\lambda_1..\lambda_6 \in [11, 120]$, spanning `+15` to `+800` $\sigma_{\text{TW}}$) when constructing sparse network Laplacians.

![KRX-500 empirical eigenvalue density and log-scale scree spectrum versus Marchenko-Pastur theory](./figures/eigenvalue-density.png)
*Figure 1. Top (Panel A): Empirical eigenvalue density $\rho(\lambda)$ on a log-scaled $\lambda$ axis (broken at $0$) for `60d` KOSPI-stripped, `120d` Z-scored KRX-500 residual returns (`2026-06-22 .. 2026-12-14`, $N = 495, T = 120, q = 4.1$), showing the `376/495` Dirac zero mass $(1 - 1/q)\delta(\lambda) = 0.76$, the $L_2$-fitted Marchenko–Pastur bulk ($\sigma_{\text{bulk}}^2 = 0.47, [\lambda_-, \lambda_+] = [0.50, 4.3]$), the conservative unit-variance cutoff $\lambda_+(\sigma^2=1) = 9.2$, and all six detached signal modes ($\lambda_6 = 11$ to $\lambda_1 = 120$). Bottom (Panel B): Complete log-scale scree plot of all `119` nonzero eigenvalues against the analytical MP inverse-CDF bulk curve.*

Comparing the market-residualized `120d` spectrum against unstripped returns and a long-window $T = 1{,}000$ reference summarizes how the spectrum behaves across normalizations and horizons:

| KRX-500 Input & Window (`2026-12-14`) | $N, T$ ($q = N/T$) | Zero Modes | Trace vs. Fitted $\sigma_{\text{bulk}}^2$ | Fitted MP Bulk $[\lambda_-, \lambda_+]$ | Unit-Var MP $[\lambda_-, \lambda_+]$ | Top-6 Eigenvalues |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`60d` Market-Residual + `120d` Z-Score ($\varepsilon_{i,t}$)** | `495, 120` (`4.1`) | **`376`** | `0.54` / **`0.47`** | **`[0.50, 4.3]`** (`19` > edge) | **`[1.1, 9.2]`** (`6` > edge) | `120, 49, 18, 16, 12, 11` |
| Unstripped Raw Returns + `120d` Z-Score ($r_{i,t}$) | `495, 120` (`4.1`) | `376` | `0.46` / **`0.39`** | `[0.42, 3.6]` (`19` > edge) | `[1.1, 9.2]` (**`4` > edge**) | **`190`** (Market), `52, 17, 12, 9.1, 8.4` |
| Long-Window Reference ($\varepsilon_{i,t}$ Residual, $T = 1{,}000$) | `453, 1000` (`0.45`) | `0` | **`0.63` / `0.62`** | `[0.067, 1.7]` (`46` > edge) | `[0.11, 2.8]` (`20` > edge) | `47, 25, 13, 11, 9.8, 7.0` |

- **Market-Mode Stripping at $T = 120$ and Mode Correspondence with $T = 1{,}000$:** At $T = 120$, `376` eigenvalues sit at $\lambda = 0$, leaving `119` nonzero modes carrying spectral weight $1/q = 0.24$, while Ranks `20..119` follow the theoretical Marchenko–Pastur quantile curve (`[0.50, 4.3]` for market-residual Z-scores). Without market-mode stripping, $\lambda_1 = 190$ compresses $\sigma_{\text{bulk}}^2$ from $0.47$ to $0.39$ and pushes Modes 5–6 (`9.1, 8.4`) below `9.2`. Comparing the $T = 1{,}000$ reference row ($q = 0.45$) shows that its detached modes correspond to the same economic sector clusters as in the $T = 120$ case—only their eigenvalue magnitudes differ under the smaller aspect ratio $q$ and longer window.
- **Supply-Chain Interpretation of Detached Modes:** At $T = 120$, each of the six modes above $\lambda_+(\sigma^2 = 1) = 9.2$ (`19` clear the fitted edge `4.3`) isolates a distinct economic cluster, each marked by a solid symbol across Figures 1–2:
  - ▲ **Domestic Residual Breadth & Mega-Cap Bridge** ($\lambda_1 = 120$)  
    삼성전자, 삼성전자우, SK하이닉스
  - ★ **AI & HBM Semiconductor Supply Chain** ($\lambda_2 = 49$)  
    유진테크, 테스, 원익IPS, 하나마이크론, 심텍
  - ♠ **Biotech / ADC & Peptide Therapeutics** ($\lambda_3 = 18$)  
    셀트리온제약, 펩트론, 리가켐바이오
  - ■ **Corporate Value-Up Financials & Insurers** ($\lambda_4 = 16$)  
    코리안리, 삼성화재, 현대해상, 신한지주, KB금융, 하나금융지주
  - ♣ **Electrical Equipment** ($\lambda_5 = 12$)  
    HD현대일렉트릭, 효성중공업, LS ELECTRIC, 산일전기, LS, 일진전기, 대한전선
  - ◆ **EV Secondary Battery Materials & Robotics** ($\lambda_6 = 11$)  
    에코프로, 포스코엠텍, 레인보우로보틱스, 로보스타, 로보티즈
- **Restoring Full Rank ($495 \times 495$) via Constant-Residual Eigenvalue Clipping:** To turn a singular $T < N$ sample correlation matrix into an invertible, positive-definite peer-similarity operator without amplifying noise directions, all `489` eigenvalues at or below $\lambda_+$ (`113` continuous bulk modes plus all `376` zeros) are replaced by their strictly positive average $\bar{\lambda}_{\text{bulk}} = \text{mean}(\{\lambda_k \le \lambda_+\}) = 0.71 > 0$, and rescaled by $\mathbf{D} = \operatorname{diag}(\tilde{\mathbf{C}})$:
  $$\tilde{\mathbf{C}} = \sum_{\lambda_k > \lambda_+} \lambda_k \mathbf{v}_k \mathbf{v}_k^\top + \bar{\lambda}_{\text{bulk}} \sum_{\lambda_k \le \lambda_+} \mathbf{v}_k \mathbf{v}_k^\top, \qquad \mathbf{C} = \mathbf{D}^{-1/2}\,\tilde{\mathbf{C}}\,\mathbf{D}^{-1/2}, \quad \mathbf{D} = \operatorname{diag}(\tilde{\mathbf{C}})$$
  Thresholding $\mathbf{C}$ at $C_{ij} \ge 0.18$ (retaining up to the top-8 peers per node) defines the unweighted peer adjacency matrix $\mathbf{A}$ ($A_{ij} \in \{0, 1\}$, degree matrix $\mathbf{K} = \operatorname{diag}(k_1, \dots, k_N)$ with $k_i = \sum_j A_{ij}$), whose degree-normalized Graph Laplacian $(\mathbf{K} - \mathbf{A})\mathbf{u}_m = \mu_m \mathbf{K}\mathbf{u}_m$ yields the Fiedler coordinates $(u_1, u_2)$ plotted in Figure 2.

Before embedding $\mathbf{A}$ in Fiedler coordinates $(u_1, u_2)$, comparing the RMT correlation-eigenvector loadings ($v_{i,1}, v_{i,2}$ for $\lambda_1 = 120, \lambda_2 = 49$) alongside each node's resulting Fiedler position $(u_1, u_2)$ shows where SK스퀘어 sits between Mode 1 and Mode 2:

| Corporation | RMT $v_{i,1}$ | RMT $v_{i,2}$ | $\lambda_1 v_{i,1}^2$ | $\lambda_2 v_{i,2}^2$ | Fiedler $(u_1, u_2)$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **삼성전자** | `+0.044` | `-0.0052` | $\boxed{0.24}$ ▲ | `0.0013` | `(-0.12, +2.8)` |
| **삼성전자우** | `+0.029` | `-0.0037` | $\boxed{0.10}$ ▲ | `0.00067` | `(-0.60, +3.1)` |
| **SK하이닉스** | `+0.037` | `+0.039` | $\boxed{0.17}$ ▲ | `0.074` | `(+1.0, +2.0)` |
| **SK스퀘어** | `+0.020` | **`+0.057`** | `0.047` | $\boxed{0.16}$ ★ | `(+2.2, +0.93)` |
| **테스** | `-0.0080` | **`+0.10`** | `0.0079` | $\boxed{0.51}$ ★ | `(+2.4, +0.88)` |
| **원익IPS** | `-0.016` | **`+0.10`** | `0.032` | $\boxed{0.50}$ ★ | `(+2.4, +0.83)` |

삼성전자, SK하이닉스, and 삼성전자우 occupy the top three positive loadings on $v_{i,1}$ with $\lambda_1 v_{i,1}^2 > \lambda_2 v_{i,2}^2$, forming the three-node Mode 1 (▲) bridge across $u_2 \in [2.0, 3.1]$. For SK스퀘어, it turns out to sit closer to Mode 2 (★, $\lambda_2 v_{i,2}^2 = 0.16$ vs. $0.047$, with `7/8` of its denoised peer edges inside the semiconductor supply chain), while still falling noticeably close to Mode 1—matching intuition from its ~20% equity stake in SK하이닉스 (fourth-highest $v_{i,1}$, with the remaining `1/8` edge connecting directly to SK하이닉스 and pulling its Fiedler coordinate `(+2.2, +0.93)` above the pure equipment diagonal in Figure 2).

![Unweighted KRX-500 RMT-denoised peer connectivity graph in Fiedler coordinates](./figures/rmt-denoised-graph.png)
*Figure 2. Square-aspect unweighted KRX-500 RMT-denoised peer connectivity graph as of `2026-12-14` (`60d` market-residualized, `120d` Z-scored, MP-filtered at $\lambda_+ = 9.2$, and sparsified from $\mathbf{C}$ into $\mathbf{A}$ with $A_{ij} \in \{0, 1\}$ at $C_{ij} \ge 0.18$, top-8 edges/node; Giant Connected Component $N = 493 / 495$ nodes, $|E| = 3{,}493$ unweighted edges, $\langle k \rangle = 14$), plotted in the 1st and 2nd Fiedler coordinates $(u_1, u_2)$ from $(\mathbf{K} - \mathbf{A}) \mathbf{u}_m = \mu_m \mathbf{K} \mathbf{u}_m$ ($\mu_1 = 0.020, \mu_2 = 0.058$, standardized) with encircled representative mode clusters (`#1`–`#6`), Korean company landmarks, and the same six solid mode symbols as in the text and Figure 1 (▲ `#1` Megacap: 삼성전자, 삼성전자우, SK하이닉스; ★ `#2` Semicon; ♠ `#3` Biotech; ■ `#4` Value-up; ♣ `#5` Electrical Equipment; ◆ `#6` Battery Materials & Robotics).*

### Endogenous Sector Emergence

Although we dubbed modes `#1`–`#6` Megacap, Semicon, Biotech, Value-up, Electrical Equipment, and Battery Materials & Robotics, no GICS or KRX sector taxonomy was supplied in advance: these six communities emerge endogenously from the 120-trading-day return matrix once the market mode and the Marchenko–Pastur noise bulk ($\lambda \le \lambda_+$) are stripped away. Because the resulting graph clusters capture actual return co-movement rather than static, ad-hoc industry labels that often lag supply-chain shifts—grouping power-grid hardware makers into `#5` and industrial automation firms pivoting toward robotics into `#6`—they can serve directly as data-driven sector exposure vectors $\mathbf{X}_i$ ($i = 1,\dots,6$) in a Barra-style factor risk model.

Inspecting the scalar eigenvalues $\mu_m$ of the normalized Graph Laplacian $(\mathbf{K} - \mathbf{A})\mathbf{u}_m = \mu_m \mathbf{K}\mathbf{u}_m$ above its trivial connected-component zero mode ($\mu_0 = 0$)—distinct from the standardized eigenvector coordinates $(u_1, u_2)$ plotted on the axes of Figure 2—reveals six dynamic bottlenecks across the clusters: $\mu_1 = 0.020$ (★ vs. rest, horizontal axis $u_1$), $\mu_2 = 0.058$ (▲,■ vs. ♣,◆, vertical axis $u_2$), $\mu_3 = 0.065$ (♠ vs. ▲,■), $\mu_4 = 0.082$ (◆ vs. ♣), $\mu_5 = 0.10$ (domestic ♠ vs. ▲,■), and $\mu_6 = 0.12$ (internal ◆ robotics vs. battery-materials split), reflecting the higher-dimensional simplex that projects onto the hollow perimeter of Figure 2. Among these, the Fiedler mode $\mathbf{u}_1$ minimizes the normalized diffusion energy $\mu_1 = \min_{\mathbf{u} \perp \mathbf{K}\mathbf{1}} \frac{\sum_{i < j} A_{ij}(u_i - u_j)^2}{\sum_i k_i u_i^2}$ to locate the single slowest dynamic bottleneck of the network, with $\mu_1 = 0.020$ nearly three times smaller than $\mu_2 = 0.058$. Because $u_1$ is plotted horizontally, partitioning along $\mathbf{u}_1$ corresponds to a vertical cut in Figure 2, driven by the unusually high internal edge density of `#2` Semicon (★, $n = 80$), where $96\%$ of edge endpoints stay inside the cluster (`538` intra-cluster edges vs. `48` inter-cluster edges, conductance $0.043$): every `#2` Semicon node lands in $u_1 \in [1.1, 2.4]$ while all `413` remaining corporations sit at $u_1 \le 1.0$ (peaking at `+1.0` for SK하이닉스), so a single vertical cut at $u_1 \approx 1.1$ isolates the semiconductor supply chain completely, leaving $u_2$ ($\mu_2 = 0.058$) to separate large-cap Value-up defensives (■, ▲) at the top from cyclical electrical equipment and robotics clusters (♣, ◆) at the bottom.

---

## 4. Tracy–Widom Scaling

Because detached sector modes obscure the pure-noise boundary in a single market realization, we isolate the finite-sample fluctuation of the Marchenko–Pastur upper edge $\lambda_+$ by independently shuffling each corporation's residual return series across time—destroying cross-sectional correlations while preserving individual return distributions—and recording the largest eigenvalue $\lambda_{\max}$ of each pure-noise correlation draw. At $(N = 494, T = 120)$, Figure 3 Panel A shows this null top eigenvalue concentrating tightly around $\lambda_{\max} \approx 9.0 \pm 0.17$ right against Figure 1 Panel A's unit-variance cutoff $\lambda_+ = 9.2$—a razor-thin $\pm 1.8\%$ spread that places even the lowest detached mode (`#6`, $\lambda_6 = 11$) more than $12\,\operatorname{Std}(\lambda_{\max})$ above $\lambda_+$ (and corresponds, under $\sigma_{\text{bulk}}^2 = 0.47$, to just $\pm 0.080$ around the fitted bulk edge $4.3$, confirming that the $4.3 < \lambda \le 9.2$ tail reflects genuine sub-sector co-movement rather than finite-sample edge broadening). Repeating these time-shuffled draws across seven $(N, T)$ pairs at fixed $q = N / T \approx 4.1$ in Panel B—from $(50, 12)$ to $(494, 120)$—shows how rapidly this fuzzy noise boundary sharpens with $T$: unit-diagonal correlation normalization ($\operatorname{Tr}(\mathbf{C}) \equiv N$) slightly dampens variance at the shortest windows ($T = 12, 18$), giving a power-law slope $\alpha = 0.56$ over $26 \le T \le 120$ that converges toward the theoretical $T^{-2/3}$, as $T \to \infty$, guideline (Tracy & Widom, 1996; Johnstone, 2001).

![Tracy-Widom lambda-axis null top-bulk density and edge-width scaling on KRX-500 residual matrices](./figures/tracy-widom.png)
*Figure 3. Vertically stacked square-panel Tracy–Widom edge analysis on KRX-500 residual matrices at fixed $q = N / T \approx 4.1$: (A) null top-bulk eigenvalue density $\rho(\lambda_{\max})$ plotted directly on the $\lambda$ axis at $(N = 494, T = 120)$, showing the narrow time-shuffled fluctuation ($\text{mean } 9.0, \operatorname{Std}(\lambda_{\max}) = 0.17$) against the theoretical Tracy–Widom GOE curve, the unit-variance cutoff $\lambda_+ = 9.2$, and the lowest detached KRX-500 mode (`#6`, $\lambda_6 = 11$); (B) log–log edge-width scaling $\operatorname{Std}(\lambda_{\max}) \propto T^{-\alpha}$ across $(N, T) \in \{(50, 12), (74, 18), (107, 26), (157, 38), (231, 56), (346, 84), (494, 120)\}$ ($\pm 1\,\text{SE}$ bars; solid power-law fit $\alpha = 0.56$ over $26 \le T \le 120$) alongside a dotted black Tracy–Widom asymptotic slope segment $\propto T^{-2/3}$ ($\alpha = 2/3 \approx 0.67$) over $T \in [60, 120]$.*

---

## 5. Conclusion

Once the finite-sample noise is cleared away, six months of daily KRX-500 returns stop looking like a raw $120 \times 495$ return table and start looking like a readable map of Korean industry. On the risk side, clipping the noisy bulk gives a well-behaved $\mathbf{C}^{-1}$ even when $T < N$ (where the matrix is singular), while the emergent clusters `#1`–`#6` provide live sector groupings ($\mathbf{X}_i$) that adjust naturally as supply chains evolve—without waiting for official industry labels to catch up. Just as practically, a clean peer graph $\mathbf{A}$ offers a simple lens on how news travels through the market: when a catalyst moves liquid cluster leaders first, looking at connected neighbors on the graph that have yet to follow gives an intuitive starting point for studying leader-to-follower spillover across genuine peers rather than accidental correlations.
