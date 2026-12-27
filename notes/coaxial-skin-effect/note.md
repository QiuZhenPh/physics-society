# 同轴电缆的趋肤效应与衰减常数

> 作者：Zero
> 原稿：3 页手写笔记，已按行文顺序整理。
> 整理说明：前两页为同轴电缆例题的完整解答，第三页为趋肤效应产生机制的推导。

---

## 一、例题：一根铜同轴电缆

### 已知条件

1. 内导体为实心导线，半径 $a=0.5\ \mathrm{mm}$；
2. 外导体为铜管，内半径 $b=3.0\ \mathrm{mm}$，外半径 $3.5\ \mathrm{mm}$（壁厚 $t=500\ \mu\mathrm m$）；
3. 铜的电导率 $\sigma=5.8\times10^{7}\ \mathrm{S/m}$；
4. $\mu_r=1$；
5. 频率 $f=100\ \mathrm{MHz}$；
6. 特征阻抗近似 $Z_0=50\ \Omega$；
7. 忽略介质损耗。

求：
1. 趋肤深度；
2. 单位长度交流电阻；
3. 衰减常数 $\alpha$，用 $\mathrm{dB/m}$ 表示。

### 解

#### (1) 趋肤深度

$$
\delta=\frac{1}{\sqrt{\pi f\mu\sigma}},
\qquad
\mu=\mu_0=4\pi\times10^{-7}\ \mathrm{H/m}
$$

代入数据：

$$
\delta=\frac{1}{\sqrt{\pi\times10^{8}\times4\pi\times10^{-7}\times5.8\times10^{7}}}
\approx 6.61\ \mu\mathrm m
$$

内导体半径 $500\ \mu\mathrm m$、外导体壁厚 $t=500\ \mu\mathrm m$，两者都远大于趋肤深度，因此导体处于良导体（强趋肤）状态。

#### (2) 单位长度交流电阻

强趋肤效应下，电流集中在导体表面厚度约为 $\delta$ 的薄层内，导体等效电阻为

$$
R=\frac{1}{\sigma\delta}\left(\frac{1}{2\pi a}+\frac{1}{2\pi b}\right)
$$

其中外导体电流主要分布在其内表面，所以分母用内半径 $b$。

表面电阻：

$$
R_s=\frac{1}{\sigma\delta}
\approx 2.61\times10^{-3}\ \Omega
$$

内导体每米电阻：

$$
R_{\mathrm{in}}=\frac{R_s}{2\pi a}
\approx 0.830\ \Omega/\mathrm m
$$

外导体每米电阻：

$$
R_{\mathrm{out}}=\frac{R_s}{2\pi b}
\approx 0.138\ \Omega/\mathrm m
$$

总单位长度交流电阻：

$$
R=R_{\mathrm{in}}+R_{\mathrm{out}}
\approx 0.830+0.138
\approx 0.969\ \Omega/\mathrm m
$$

#### (3) 衰减常数

忽略介质损耗时，衰减由导体欧姆损耗决定：

$$
\alpha=\frac{R}{2Z_0}
$$

> 整理者注：该式是低损耗传输线的一级近似。严格地，传播常数 $\gamma=\sqrt{(R+j\omega L)(G+j\omega C)}$；当 $R\ll\omega L$、$G\ll\omega C$ 时，$\gamma\approx j\omega\sqrt{LC}+\dfrac{R}{2Z_0}+\dfrac{GZ_0}{2}$，取 $G=0$ 即得上式。题给 $Z_0=50\ \Omega$ 是含介质的同轴电缆特征阻抗（空气同轴电缆约 $60\ln(b/a)\approx107\ \Omega$），计算时按题设取 $50\ \Omega$。

代入：

$$
\alpha=\frac{0.969}{2\times50}
\approx 9.69\times10^{-3}\ \mathrm{Np/m}
$$

换算为 $\mathrm{dB/m}$：

$$
\alpha_{\mathrm{dB}}=8.686\,\alpha
=8.686\times9.69\times10^{-3}
\approx 0.0842\ \mathrm{dB/m}
$$

### 结果汇总

| 量 | 结果 |
|---|---|
| 趋肤深度 $\delta$ | $6.61\ \mu\mathrm m$ |
| 内导体电阻 $R_{\mathrm{in}}$ | $0.830\ \Omega/\mathrm m$ |
| 外导体电阻 $R_{\mathrm{out}}$ | $0.138\ \Omega/\mathrm m$ |
| 单位长度交流电阻 $R$ | $0.969\ \Omega/\mathrm m$ |
| 衰减常数 $\alpha$ | $9.69\times10^{-3}\ \mathrm{Np/m}$ |
| $\alpha$（dB） | $0.0842\ \mathrm{dB/m}$ |

---

## 二、论交流电路中的趋肤效应

在交流电路中，随着频率的增加，导体横截面上的电流分布越来越向导体表面集中，这种现象叫作**趋肤效应**。

### 1. 趋肤效应的产生机制

为方便计算，只考虑导体内某点附近很小的区域。在此区域内可将导体表面视为平面，取直角坐标系 $Oxyz$：

- $x$ 轴沿电场 $\vec E$ 方向；
- $y$ 轴沿磁场 $\vec H$ 方向；
- $z$ 轴沿波的传播（能量传播）方向，指向导体内部。

忽略位移电流，并取

$$
\vec B=\mu_0\mu\vec H,\qquad \vec j=\sigma\vec E
$$

由麦克斯韦方程组得

$$
\begin{cases}
\nabla\cdot\vec E=0 & \text{①}\\
\nabla\times\vec E=-\mu_0\mu\dfrac{\partial\vec H}{\partial t} & \text{②}\\[4pt]
\nabla\cdot\vec H=0 & \text{③}\\
\nabla\times\vec H=\sigma\vec E & \text{④}
\end{cases}
$$

将上式写为分量，只保留 $\vec E=E_x(z,t)\hat e_x$、$\vec H=H_y(z,t)\hat e_y$ 的分量；由于场只依赖 $z,t$，对 $x,y$ 的偏导均为零，最后剩下两式：

$$
\frac{\partial E_x}{\partial z}=-\mu_0\mu\frac{\partial H_y}{\partial t},
\qquad
-\frac{\partial H_y}{\partial z}=\sigma E_x
$$

将第一式对 $z$ 求偏导，第二式对 $t$ 求偏导，消去含有 $H_y$ 的项，得扩散方程：

$$
\frac{\partial^2E_x}{\partial z^2}=\mu_0\mu\sigma\frac{\partial E_x}{\partial t}
$$

取时谐试探解

$$
E_x=E_0\,e^{i(\omega t-kz)}
$$

代入得

$$
k^2=-i\mu_0\mu\sigma\omega
\quad\Longrightarrow\quad
k=(1-i)\sqrt{\frac{\mu_0\mu\sigma\omega}{2}}
$$

令

$$
d\equiv\sqrt{\frac{2}{\mu_0\mu\sigma\omega}}
$$

则

$$
k=\frac{1-i}{d}
$$

于是

$$
E_x=E_0\,e^{-z/d}\,e^{i(\omega t-z/d)}
$$

即电场随进入导体的深度 $z$ 按指数衰减，衰减特征长度就是趋肤深度 $d$，同时伴随相位滞后。这就是电流向表面集中的原因——导体内部场强和电流密度迅速衰减。

> 整理者注：
> 1. 忽略位移电流的条件是 $\sigma\gg\omega\varepsilon$。对铜在 $f=100\ \mathrm{MHz}$ 时，$\sigma/(\omega\varepsilon_0)\sim10^{10}$，近似极好。
> 2. 原稿第二式把 $\mu_0\mu$ 简写成了 $\mu$，本整理统一写作 $\mu_0\mu$；$\mu_r=1$ 时两者数值相同。
> 3. 原稿在推导扩散方程时把方程写成了带负号的形式 $\partial_z^2E_x=-\mu_0\mu\sigma\partial_tE_x$，与后面的 $k^2=-i\mu_0\mu\sigma\omega$ 不自洽；正确形式是 $\partial_z^2E_x=+\mu_0\mu\sigma\partial_tE_x$，本文已改正。

### 2. 趋肤深度

$$
\boxed{\delta=d=\sqrt{\frac{2}{\omega\mu_0\mu\sigma}}=\frac{1}{\sqrt{\pi f\mu_0\mu\sigma}}}
$$

- $\delta$ 随频率升高而减小（$\delta\propto f^{-1/2}$），故高频时电流越集中于表面；
- 对铜在 $f=100\ \mathrm{MHz}$ 时，$\delta\approx6.61\ \mu\mathrm m$，与例题结果一致。
