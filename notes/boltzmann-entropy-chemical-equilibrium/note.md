# 玻尔兹曼熵的统计推导、理想气体热力学量与化学平衡

> 作者：杨双赫
> 原稿：3 页手写笔记（河南省实验中学信纸），已按行文顺序整理。
> 整理说明：原稿分左右两栏书写，以下按逻辑顺序重新编排并补全中间步骤。

---

## 一、玻尔兹曼熵与吉布斯熵

由等概率原理，设系统有 $\Omega$ 个可及微观状态，每个状态概率相等 $P=1/\Omega$，则

$$
S=k\ln\Omega
$$

更一般地，将 $N$ 个粒子分配到各能级，第 $i$ 个能级上有 $n_i$ 个粒子，$\sum_i n_i=N$，概率分布

$$
P_i=\frac{n_i}{N},\qquad \sum_i P_i=1
$$

对应的微观状态数为多项式系数

$$
\Omega=\frac{N!}{\prod_i n_i!}
$$

利用斯特林公式 $\ln N!\approx N\ln N-N$：

$$
\begin{aligned}
\ln\Omega
&=\ln N!-\sum_i\ln n_i!\\
&\approx N\ln N-N-\sum_i\left(n_i\ln n_i-n_i\right)\\
&=N\ln N-\sum_i n_i\ln n_i\\
&=-N\sum_i P_i\ln P_i
\end{aligned}
$$

因此，对于这 $N$ 个近独立、可分辨的粒子，

$$
S=k\ln\Omega\approx -Nk\sum_i P_i\ln P_i.
$$

若定义**单粒子**概率分布 $P_i=n_i/N$，则单粒子的吉布斯熵为

$$
\boxed{s=-k\sum_i P_i\ln P_i},
$$

总熵 $S=Ns$（本模型下）。另一方面，若 $\{P_\alpha\}$ 是**整个系统**微观状态的概率分布，则系统吉布斯熵为

$$
\boxed{S=-k\sum_\alpha P_\alpha\ln P_\alpha}.
$$

- 当系统各微观状态等概率 $P_\alpha=1/\Omega$ 时，上式给出 $S=k\ln\Omega$，与玻尔兹曼熵一致；
- 注意区分“单粒子概率 $P_i$”与“系统微观状态概率 $P_\alpha$”：前者代入 $-k\sum P_i\ln P_i$ 得到的是单粒子熵，$N$ 粒子总熵还要乘 $N$；
- 原稿由多项式系数出发得到 $S=-Nk\sum_iP_i\ln P_i$，随后写出的 $S=-k\sum_iP_i\ln P_i$ 应理解为单粒子熵或系统微观状态等概率时的吉布斯熵，不能把两个 $P$ 混用。

> 整理者注：多项式系数 $\Omega=N!/\prod_i n_i!$ 把粒子当作可分辨的；对全同粒子还要除以 $N!$（或按玻色/费米统计计数），那会改变熵的绝对常数项，但不改变本节“$S$ 与概率分布联系”的核心思想。

---

## 二、引理①：正则系综与自由能

配分函数

$$
Z=\sum_i e^{-\beta E_i},\qquad \beta=\frac{1}{kT}
$$

正则分布

$$
P_i=\frac{e^{-\beta E_i}}{Z}
$$

内能

$$
U=\sum_i E_iP_i=\frac{1}{Z}\sum_i E_i e^{-\beta E_i}
=-\frac{\partial}{\partial\beta}\ln Z
=kT^2\frac{\partial\ln Z}{\partial T}
$$

熵：

$$
\begin{aligned}
S&=-k\sum_i P_i\ln P_i
=-k\sum_i P_i\left(-\beta E_i-\ln Z\right)\\
&=k\beta U+k\ln Z
=\frac{U}{T}+k\ln Z
\end{aligned}
$$

自由能：

$$
F=U-TS=-kT\ln Z
$$

即

$$
\boxed{Z=e^{-\beta F}},\qquad
\boxed{F=-kT\ln Z}
$$

---

## 三、引理②：单粒子配分函数

考虑体积为 $V$ 的立方盒中自由粒子，取驻波边界条件，能级与波矢满足

$$
E=\frac{\hbar^2k^2}{2m},\qquad
k_i=\frac{\pi n_i}{L},\qquad n_i=1,2,3,\ldots
$$

（三维驻波解 $\psi\propto\sin\frac{n_x\pi x}{L}\sin\frac{n_y\pi y}{L}\sin\frac{n_z\pi z}{L}$，满足边界条件。）

在 $k$ 空间中，相邻态间距为 $\pi/L$，态密度为 $(L/\pi)^3=V/\pi^3$。由于 $n_i>0$，只取第一卦限（球壳体积的 $1/8$）：

$$
\mathrm dN=g(k)\,\mathrm dk
=\frac{V}{\pi^3}\cdot\frac18\cdot4\pi k^2\,\mathrm dk
=\frac{Vk^2\,\mathrm dk}{2\pi^2}.
$$

> 若改用周期性边界条件 $k_i=2\pi n_i/L$、$n_i\in\mathbb Z$，则用整个球壳 $4\pi k^2\mathrm dk$ 与态密度 $V/(2\pi)^3$，结果同样是 $Vk^2\mathrm dk/(2\pi^2)$。

单粒子配分函数：

$$
\begin{aligned}
Z_1
&=\int_0^\infty e^{-\beta E_k}g(k)\,\mathrm dk
=\int_0^\infty \exp\!\left(-\frac{\beta\hbar^2k^2}{2m}\right)\frac{Vk^2\,\mathrm dk}{2\pi^2}\\
&=\frac{V}{h^3}(2\pi mkT)^{3/2}
=n_QV
\end{aligned}
$$

其中

$$
n_Q=\frac{1}{h^3}(2\pi mkT)^{3/2}
$$

称为**量子浓度**（量子态数密度）。定义**热波长**（热德布罗意波长）

$$
\lambda=\frac{h}{\sqrt{2\pi mkT}}
$$

则

$$
n_Q=\frac{1}{\lambda^3},\qquad
\boxed{Z_1=\frac{V}{\lambda^3}}
$$

---

## 四、$N$ 粒子理想气体与态函数

粒子不可分辨，故

$$
Z_N=\frac{Z_1^N}{N!}
=\frac{1}{N!}\left(\frac{V}{\lambda^3}\right)^N
$$

取对数并用斯特林公式：

$$
\begin{aligned}
\ln Z_N
&=N\ln Z_1-\ln N!\\
&=N\ln\frac{V}{\lambda^3}-N\ln N+N\\
&=N\ln\frac{V}{N\lambda^3}+N
\end{aligned}
$$

### 自由能

$$
F=-kT\ln Z_N
=-NkT\left[\ln\frac{V}{N\lambda^3}+1\right]
$$

### 内能

$$
U=-\frac{\partial\ln Z_N}{\partial\beta}
=kT^2\frac{\partial\ln Z_N}{\partial T}
=\frac32NkT
$$

### 熵

$$
S=\frac{U-F}{T}
=\frac32Nk+Nk\ln\frac{V}{N\lambda^3}+Nk
$$

### 物态方程

$$
p=-\left(\frac{\partial F}{\partial V}\right)_T=\frac{NkT}{V}
\quad\Longrightarrow\quad
\boxed{pV=NkT}
$$

### 吉布斯自由能

$$
G=F+pV
=NkT\ln\frac{N\lambda^3}{V}
=NkT\ln(n\lambda^3)
$$

其中 $n=N/V$ 为数密度。

> 整理者注：以上 $Z_N=Z_1^N/N!$ 的写法默认粒子近独立且处于**经典（非简并）极限** $n\lambda^3\ll1$（高温、低密度）。此时量子态被占据的概率很小，粒子可近似看作可分辨的经典粒子，只需除以 $N!$ 修正全同性。若 $n\lambda^3\gtrsim1$，必须使用玻色–爱因斯坦或费米–狄拉克统计。

---

## 五、引理③：化学势

热力学基本关系（开放系统）：

$$
\mathrm dU=T\,\mathrm dS-p\,\mathrm dV+\mu\,\mathrm dN
$$

$$
\mathrm dF=-p\,\mathrm dV-S\,\mathrm dT+\mu\,\mathrm dN
$$

$$
\mathrm dG=V\,\mathrm dp-S\,\mathrm dT+\mu\,\mathrm dN
$$

故

$$
\mu=\left(\frac{\partial F}{\partial N}\right)_{T,V}
=\left(\frac{\partial G}{\partial N}\right)_{T,p}
$$

麦克斯韦关系：

$$
\left(\frac{\partial\mu}{\partial T}\right)_{p,N}
=-\left(\frac{\partial S}{\partial N}\right)_{T,p}
$$

### 由自由能求化学势

$$
F=NkT\left[\ln(n\lambda^3)-1\right]
$$

对 $N$ 求导（$T,V$ 不变，$n=N/V$）：

$$
\begin{aligned}
\mu&=\left(\frac{\partial F}{\partial N}\right)_{T,V}\\
&=kT\ln(n\lambda^3)-kT+kT\\
&=kT\ln(n\lambda^3)
\end{aligned}
$$

利用 $p=nkT$，即 $n=p/(kT)$：

$$
\mu=kT\ln\frac{p\lambda^3}{kT}
=kT\left(\ln\frac{\lambda^3}{kT}+\ln p\right)
$$

取标准压强 $p_0=1\ \mathrm{bar}$，定义

$$
\mu_0=kT\left(\ln\frac{\lambda^3}{kT}+\ln p_0\right)
$$

则

$$
\boxed{\mu=\mu_0+kT\ln\frac{p}{p_0}}
$$

摩尔化学势：

$$
\boxed{\mu_m=\mu_0^m+RT\ln\frac{p}{p_0}},
\qquad
\mu_0^m=RT\left(\ln\frac{\lambda^3}{kT}+\ln p_0\right)
$$

---

## 六、化学反应与化学平衡

### 1. 简单反应 $A\to B$

等温等压（$T,p$ 不变），对理想气体 $G=\mu N$（单组分）。

考虑 $A\to B$，定义平衡常数

$$
K=\frac{p_B}{p_A}
$$

（更严格地，$K=\dfrac{p_B/p_0}{p_A/p_0}=\dfrac{p_B}{p_A}$，即用标准压强 $p_0$ 无量纲化。）

$dT=0,\ dp=0$，反应进度使 $\mathrm dN_B=-\mathrm dN_A$：

$$
\mathrm dG=\mu_B\,\mathrm dN_B+\mu_A\,\mathrm dN_A
=(\mu_B-\mu_A)\,\mathrm dN_B
$$

平衡时 $\mathrm dG=0$，即 $\mu_A=\mu_B$。

由

$$
\Delta G=\mu_B-\mu_A
=\Delta G_0+RT\ln\frac{p_B}{p_A}
=\Delta G_0+RT\ln K
$$

得

$$
\Delta G_0+RT\ln K=0
\quad\Longrightarrow\quad
\boxed{\ln K=-\frac{\Delta G_0}{RT}}
$$

### 2. 复杂反应的推广

考虑一般反应

$$
\sum_{i=1}^{M}\nu_iA_i=0
$$

（产物 $\nu_i>0$，反应物 $\nu_i<0$）。

平衡条件（反应的总吉布斯能变为零，$\Delta G_i$ 即每摩尔组分 $i$ 的化学势 $\mu_i$）：

$$
\Delta G=\sum_i\nu_i\mu_i=0.
$$

定义平衡常数

$$
K=\prod_i\left(\frac{p_i}{p_0}\right)^{\nu_i}
$$

则

$$
\ln K=\sum_i\nu_i\ln\frac{p_i}{p_0}
$$

将 $\mu_i=\mu_{i0}+RT\ln\dfrac{p_i}{p_0}$ 代入平衡条件：

$$
\sum_i\nu_i\left(\mu_{i0}+RT\ln\frac{p_i}{p_0}\right)=0
$$

记

$$
\Delta G_0=\sum_i\nu_i\mu_{i0}
$$

则

$$
\Delta G_0+RT\ln K=0
\quad\Longrightarrow\quad
\boxed{\ln K=-\frac{\Delta G_0}{RT}}
$$

---

## 七、数学补充

### 1. 高斯积分

设

$$
S=\int_{-\infty}^{+\infty}e^{-kx^2}\,\mathrm dx
$$

则

$$
\begin{aligned}
S^2
&=\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}
e^{-k(x^2+y^2)}\,\mathrm dx\,\mathrm dy\\
&=\int_0^{2\pi}\mathrm d\theta\int_0^\infty e^{-kr^2}r\,\mathrm dr
=\frac12\cdot2\pi\cdot\frac1k
=\frac{\pi}{k}
\end{aligned}
$$

故

$$
\boxed{S=\int_{-\infty}^{+\infty}e^{-kx^2}\,\mathrm dx=\sqrt{\frac{\pi}{k}}}
$$

再利用

$$
\frac{\mathrm d}{\mathrm dx}e^{-kx^2}=-2kxe^{-kx^2}
$$

分部积分：

$$
\begin{aligned}
\int_{-\infty}^{+\infty}x^2e^{-kx^2}\,\mathrm dx
&=-\frac{1}{2k}\int_{-\infty}^{+\infty}x\,\mathrm de^{-kx^2}\\
&=-\frac{1}{2k}\left(\left[xe^{-kx^2}\right]_{-\infty}^{+\infty}
-\int_{-\infty}^{+\infty}e^{-kx^2}\,\mathrm dx\right)
=\frac{S}{2k}
\end{aligned}
$$

故

$$
\boxed{\int_{-\infty}^{+\infty}x^2e^{-kx^2}\,\mathrm dx
=\frac{1}{2k}\sqrt{\frac{\pi}{k}}}
$$

### 2. 斯特林公式

当 $N\to\infty$ 时，

$$
\ln N!=\sum_{n=1}^{N}\ln n
\approx\int_1^N\ln n\,\mathrm dn
=N\ln N-N+1
$$

即

$$
\boxed{\ln N!\approx N\ln N-N}
$$
