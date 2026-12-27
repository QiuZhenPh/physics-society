# 电磁场变分原理、相对论作用量与一维运动的反演问题

> 作者：王新博
> 原稿：5 页手写笔记，已按原顺序整理。
> 整理说明：原稿为三篇相对独立的手写短文，按原顺序合并；公式已统一记号，并保留作者原注。

---

## 一、论电磁场的变分原理

最小作用量原理不仅是经典力学的基础，也可以成为电动力学的基础，并将理论力学、电动力学相耦合统一。

我们希望把麦克斯韦方程组纳入变分原理，以四维势 $A^\mu$（即 $A_\mu$）为广义坐标。真空中的波动方程（洛伦兹规范下）为

$$
\nabla^2\varphi-\frac1{c^2}\frac{\partial^2\varphi}{\partial t^2}=-\frac{\rho}{\varepsilon_0},
\qquad
\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j
$$

为方便，原稿取单位制使 $c=\varepsilon_0=\mu_0=1$，作用量变分为

$$
\delta\int L\,\mathrm d^4x=0
$$

### 拉格朗日量

在 $c=\varepsilon_0=\mu_0=1$ 下，原稿取

$$
\mathcal L=
\frac12\left[(\nabla\varphi)^2-(\partial_t\varphi)^2-(\nabla\times\vec A)^2+(\partial_t\vec A)^2\right]
-\rho\varphi+\vec j\cdot\vec A.
$$

恢复到 SI 制（保留 $\varepsilon_0,\mu_0,c$）应为

$$
\mathcal L=
\frac{\varepsilon_0}{2}\left[(\nabla\varphi)^2-\frac1{c^2}(\partial_t\varphi)^2\right]
-\frac{1}{2\mu_0}(\nabla\times\vec A)^2
+\frac{\varepsilon_0}{2}(\partial_t\vec A)^2
-\rho\varphi+\vec j\cdot\vec A.
$$

> 整理者注：旧整理稿把 $(\partial_t\vec A)^2$ 的系数写成 $\frac1{2c^2}$，是把不同单位制混用；在 SI 制中 $\vec A$ 的时间导数项系数应为 $\varepsilon_0/2$。取 $c=\varepsilon_0=\mu_0=1$ 时两种写法一致。

原稿给出的四维形式为 $\mathcal L=\frac12\partial^\mu A_\nu\partial_\mu A^\nu+j^\mu A_\mu$，底部红字更正为“应为 $-\frac12\partial_\mu A_\nu\partial^\mu A^\nu+j^\mu A_\mu$”。标准规范不变形式为

$$
\mathcal L=-\frac14F_{\mu\nu}F^{\mu\nu}-j^\mu A_\mu,
\qquad F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu,
$$

具体符号取决于度规约定（$({+}{-}{-}{-})$ 或 $({-}{+}{+}{+})$）与 $j^\mu$ 的定义。原稿的 $\frac12\partial A\partial A$ 形式是规范固定（洛伦兹规范）后的形式，不是显式规范不变的；若要显式规范不变，应使用 $-\frac14F^2$，并在需要时配合适当的规范固定项（系数依约定）。

### 变分

以 $\varphi$ 为例：

$$
\frac{\partial\mathcal L}{\partial\varphi}
-\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\varphi)}=0
$$

代入得

$$
\left(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\right)\varphi=-\frac{\rho}{\varepsilon_0}
$$

即麦克斯韦方程之一（高斯定律）。对 $\vec A$ 变分同理给出安培–麦克斯韦方程。

### 源如何处理？

以上拉格朗日量中 $A_\mu$ 是广义坐标，但源 $j^\mu$ 也依赖粒子坐标，如何处理？

- **一种方式**：认为源是已知的，是 $\vec x$ 的函数而非广义坐标，不参与变分；
- **另一种方式**：注意到 $j^\mu A_\mu$ 中含有带电粒子的相互作用项，因而在作用量中加入粒子动能项后，**对粒子坐标变分得到洛伦兹力，对 $A^\mu$ 变分得到麦克斯韦方程**。

原稿写出的总作用量为（$c=1$ 单位制）

$$
S=\int\left[m c\sqrt{1-\frac{v^2}{c^2}}
+j^\mu A_\mu
+\frac12\partial^\mu A_\nu\partial_\mu A^\nu\right]\mathrm d^4x.
$$

> 整理者注：原稿此式是示意性的。标准的相对论点粒子作用量为 $-mc\int\mathrm ds=-mc^2\int\sqrt{1-v^2/c^2}\,\mathrm dt$；标准电磁场作用量为 $-\frac14\int F_{\mu\nu}F^{\mu\nu}\mathrm d^4x$；相互作用项为 $-\int j^\mu A_\mu\mathrm d^4x$（符号随度规约定）。若要用变分得到完整的 Maxwell 方程而不依赖洛伦兹规范，还需把 $\frac12\partial A\partial A$ 换成规范不变的 $-\frac14F^2$，或配合适当的规范固定项（系数依约定）。

原稿作者自注：“本文的数学推导在写完后发现有些混乱，但鉴于计算量很小，就不重写了，看思路就行。”

这样，由一个作用量 $S$ 就同时导出了：

$$
\begin{cases}
\text{拉格朗日方程（粒子的运动方程）}\\
\text{麦克斯韦方程组}\\
\vec F=q\vec E+q\vec v\times\vec B
\end{cases}
$$

---

## 二、论狭义相对论的作用量的另一形式

在讨论相对论粒子运动时通常 $S=\int L\,\mathrm dt$，但在相对论中直接以 $t$ 为参数不够好。采用固有时 $\tau$ 表述：

$$
\mathrm dt=\gamma\,\mathrm d\tau=\sqrt{1+\frac{u^2}{c^2}}\,\mathrm d\tau
$$

其中 $u$ 为四维速度的空间部分（$u=\gamma v$），满足

$$
\frac{\mathrm dt}{\mathrm d\tau}=\sqrt{1+\frac{u^2}{c^2}}
$$

作用量写成

$$
S=\int\left(-mc^2\,\mathrm d\tau-V\,\mathrm dt\right)
=\int\left(-mc^2-V\sqrt{1+\frac{u^2}{c^2}}\right)\mathrm d\tau
$$

前一项（静能项）可略去，则

$$
S=-\int V\,\mathrm dt
=-\int V\sqrt{1+\frac{u^2}{c^2}}\,\mathrm d\tau
$$

只剩一项。

> 整理者按：以上按原稿整理。需要指出，用固有时 $\tau$ 参数化的作用量是重参数化不变的约束系统，不能像普通拉氏量那样直接丢掉 $-mc^2$ 项再做 Legendre 变换。标准相对论粒子在势场中的拉氏量是 $L=-mc^2\sqrt{1-v^2/c^2}-V(\vec r)$，正则动量 $\vec p=\gamma m\vec v$，能量 $E=\gamma mc^2+V$；原稿得到的 $\vec P=-V\vec u/(c^2\gamma)$、$H=V/\gamma$ 并非标准的能量-动量。原稿的推导应视为作者的探索性尝试，读者应以标准相对论力学为准。

### 正则动量与哈密顿量

易知

$$
\vec P=\frac{\partial L}{\partial\vec u}
=-\frac{V\vec u}{c^2\sqrt{1+\frac{u^2}{c^2}}},
\qquad
H=\frac{V}{\sqrt{1+\frac{u^2}{c^2}}}
$$

（其中 $\vec u=\mathrm d\vec r/\mathrm d\tau$ 是四维速度的空间部分，$\vec P=\partial L/\partial\vec u$，$H=\vec P\cdot\vec u-L$。）

> 整理者注：原稿把静能项写成 $+mc^2$、把 $\vec P$ 写成 $\partial L/\partial\dot{\vec x}$，均为笔误；相对论粒子作用量的质量项是 $-mc^2\mathrm d\tau$，而这里的速度变量是 $u=\mathrm dr/\mathrm d\tau$，不是 $\dot{\vec x}$。

### 应用：有心力场

一个应用是有心力场 $V(r)$。则角向正则动量

$$
P_\theta=-\frac{Vr^2\dot\theta}{c^2\sqrt{1+\frac{u^2}{c^2}}}
=-\frac{H}{c^2}r^2\dot\theta
$$

记 $r^2\dot\theta=L$ 守恒（这里点表示对固有时 $\tau$ 求导），由 $H=V/\sqrt{1+u^2/c^2}$ 解出 $u^2/c^2=V^2/H^2-1$，而 $u^2=\dot r^2+r^2\dot\theta^2=\dot r^2+L^2/r^2$，故

$$
H=\frac{V}{\sqrt{1+\frac{u^2}{c^2}}}
\quad\Longrightarrow\quad
\boxed{\dot r^2+\frac{L^2}{r^2}
=c^2\left(\frac{V^2}{H^2}-1\right)}
$$

与经典形式几乎一样。由此可以有与经典有心力类似的讨论，如反散射问题。

> 整理者注：旧稿把 $\dot r^2$ 误写成了 $\vec P^2$；$\vec P$ 有动量量纲，而 $\dot r=\mathrm dr/\mathrm d\tau$ 有速度量纲，两者不能相加。

### 局限性

这个方法的局限性非常大，因为无法描述自旋等内部自由度以及多粒子问题。

> 原稿脚注：经典反散射可见《朗道力学》，这个方程相对论与经典差别不大，此处从略。

---

## 三、论一维运动的积分

《朗道力学》上提出了已知 $T(E)$、通过解积分方程求 $U(x)$ 的方法，本文在此基础上进行更系统的讨论。

### 1. 一维运动经典情形

一维运动最常用的方法是利用能量方程

$$
E=\frac12m\dot q^2+U(q)
$$

直接积分，即有

$$
t=\int\frac{\mathrm dq}{\sqrt{\frac2m\left(E-U(q)\right)}}=T(E)
$$

它的逆问题是：已知 $T(E)$ 求 $U(q)$。

#### ① 有界情况（周期运动）

运动有周期，可写

$$
T(E)=\oint\frac{\mathrm dq}{\sqrt{\frac2m(E-U)}}
$$

（注意到这就是 $T=\dfrac{\mathrm d}{\mathrm dE}\oint p\,\mathrm dq$。）

为求 $U(q)$，写成

$$
\frac{T(E)}{\sqrt{2m}}
=\int_0^E\left(\frac{\mathrm dq_2}{\mathrm du}-\frac{\mathrm dq_1}{\mathrm du}\right)\frac{\mathrm du}{\sqrt{E-u}}
$$

其中 $\dfrac{\mathrm dq_2}{\mathrm du}$、$\dfrac{\mathrm dq_1}{\mathrm du}$ 分别为两支 $q_2(u)$、$q_1(u)$ 对 $u=U(q)$ 的导数。这是**阿贝尔积分方程**。

两边同乘 $\dfrac{\mathrm dE}{\sqrt{\alpha-E}}$ 并从 $0$ 到 $\alpha$ 积分：

$$
\frac1{\sqrt{2m}}\int_0^\alpha\frac{T(E)\,\mathrm dE}{\sqrt{\alpha-E}}
=\int_0^\alpha\mathrm dE\int_0^E\left(\frac{\mathrm dq_2}{\mathrm du}-\frac{\mathrm dq_1}{\mathrm du}\right)
\frac{\mathrm du}{\sqrt{(\alpha-E)(E-u)}}
$$

利用恒等式（易证）

$$
\int_u^\alpha\frac{\mathrm dE}{\sqrt{(\alpha-E)(E-u)}}=\pi
$$

交换右侧积分顺序：

$$
\int_0^\alpha\mathrm dE\int_0^E\mathrm du
=\int_0^\alpha\mathrm du\int_u^\alpha\mathrm dE
$$

于是

$$
\frac1{\sqrt{2m}}\int_0^\alpha\frac{T(E)\,\mathrm dE}{\sqrt{\alpha-E}}
=\pi\int_0^\alpha\left(\frac{\mathrm dq_2}{\mathrm du}-\frac{\mathrm dq_1}{\mathrm du}\right)\mathrm du
$$

即

$$
q_2(u)-q_1(u)=\frac{1}{\pi\sqrt{2m}}\int_0^u\frac{T(E)\,\mathrm dE}{\sqrt{u-E}}
$$

当 $U(q)$ 对称时，$q_2=-q_1=q$，于是

$$
\boxed{q(u)=\frac{1}{2\pi\sqrt{2m}}\int_0^u\frac{T(E)\,\mathrm dE}{\sqrt{u-E}}}
$$

由此隐式地确定 $U(q)$。

#### ② 无界情况（势垒/散射）

势垒情形：$T(E)\to\infty$，采用以下方式定义时间延迟：

$$
T(E)=\int_{q_1}^\infty\frac{\mathrm dq}{\sqrt{E-U}}
-\int_{q_1}^\infty\frac{\mathrm dq}{\sqrt E}
$$

（计算无势垒与有势垒的差。）

**$E<U_m$（势垒以下，反射）**

原稿写作（取定单程）

$$
T(E)=\int_{q_1}^{q_2}\frac{\mathrm dq}{\sqrt{E-U}}
-\int_{q_1}^{\infty}\frac{\mathrm dq}{\sqrt E}.
$$

> 整理者注：原稿第二项上限为 $\infty$，单独看是发散的，应理解为先取有限截断再与第一项相减的“正规化”时间延迟。若改取同一回返区间 $[q_1,q_2]$ 上无势垒与有势垒时间之差，则得到有限的单程时间延迟。原稿此处推导较简略，以下保留其结论形式。

经类似的阿贝尔变换可得

$$
\int_0^u\frac{T(E)\,\mathrm dE}{\sqrt{u-E}}
=x(u)-\int_0^u\frac{X(E)\,\mathrm dE}{\sqrt{E(u-E)}}
$$

其中 $X(E)$ 为对应能量 $E$ 的转折点位置。此情形无简单解析解。

> 原稿此处分母写作 $\sqrt{u(E-u)}$，量纲虽同，但由积分核 $\frac1{\sqrt{E}\sqrt{u-E}}$ 应得 $\sqrt{E(u-E)}$；本文已改正。

**$E>U_m$（势垒以上，透射）**

此时由于 $T(E)$ 仅在 $U_m$ 以上有定义，需把 $T(E)$ 解析延拓至 $0\sim U_m$。有

$$
\int_0^\alpha\frac{T(E)\,\mathrm dE}{\sqrt{\alpha-E}}
=\pi\left[\infty-x(u)\right]
-\int_0^\alpha\frac{\mathrm dE}{\sqrt{\alpha-E}}\int_0^E\frac{\mathrm dx}{\sqrt{E-U}}
$$

其中 $\displaystyle\int_0^{U_{\max}}\mathrm dx$ 是常数。这里本为 $\displaystyle\int_0^{U_{\max}}$，但认为 $U_{\max}$ 以上 $\dfrac{\mathrm dx}{\mathrm dU}=0$，因此可写作 $\displaystyle\int_0^\alpha$。

两边对 $\alpha$ 求导，并令 $\alpha=u$：

$$
\frac{\mathrm d}{\mathrm du}\int_0^u\frac{T(E)\,\mathrm dE}{\sqrt{u-E}}
=\pi\frac{\mathrm dx(u)}{\mathrm du}
$$

从而隐式确定了 $u(x)$。

### 2. 二维有心力场

此时处理方式仍为

$$
E=\frac12m\dot r^2+\frac{L^2}{2mr^2}+U(r)
\quad\Longrightarrow\quad
\text{与一维完全一样}
$$

但三维的反散射问题采用角分布 $\theta(E)$ 而非 $T(E)$ 为已知量，因此更复杂，此处略，详见《朗道》。

### 3. 相对论情形

$$
E=\frac{mc^2}{\sqrt{1-\dfrac{\dot x^2}{c^2}}}+U(x),
\qquad E_0=mc^2
$$

由 $E-U=\dfrac{mc^2}{\sqrt{1-\dot x^2/c^2}}$ 解出 $\dot x$：

$$
\dot x=c\sqrt{1-\left(\frac{E_0}{E-U}\right)^2}
$$

故周期为

$$
T(E)=\frac2c\int_{x_1}^{x_2}
\frac{(E-U)\,\mathrm dx}{\sqrt{(E-U)^2-E_0^2}}
$$

即

$$
cT(E)=\int_{0}^{E-E_0}
\left(\frac{\mathrm dx_2}{\mathrm du}-\frac{\mathrm dx_1}{\mathrm du}\right)
\frac{(E-u)\,\mathrm du}{\sqrt{(E-u)^2-E_0^2}}
$$

> 整理者注：严格按上面的双程周期定义，右端应多一个因子 $2$；原稿此处与最终公式的系数采用同一约定，故最终 $x(u)$ 可能相差因子 $2$（单程/双程约定）。

取变换积分（作用量核）：

$$
\int_{E_0}^{E_0+\alpha}\frac{\mathrm dE}{\sqrt{(E_0+\alpha-u)^2-(E-u)^2}}
$$

则有

$$
\int_{E_0}^{E_0+\alpha}\frac{cT(E)\,\mathrm dE}{\sqrt{(E_0+\alpha-u)^2-(E-u)^2}}
=\int_{E_0}^{E_0+\alpha}\mathrm dE\int_{E_0}^{E}
\left(\frac{\mathrm dx_2}{\mathrm du}-\frac{\mathrm dx_1}{\mathrm du}\right)
\frac{(E-u)\,\mathrm du}{\sqrt{(E-u)^2-E_0^2}\sqrt{(E_0+\alpha-u)^2-(E-u)^2}}
$$

> 整理者注：原稿变换核中的 $u$ 是 $E$ 积分中的哑变量（积分下限 $E_0+u$ 处）；在后续“令 $\alpha=u$”时再把它取为与 $\alpha$ 相同的值。旧整理稿把核误写成 $(\alpha+E_0)^2-(E-E_0)^2$，导致后面积分换元对不上，本文按原稿修正。

**交换积分顺序**（原稿以 $u$-$E$ 平面阴影图说明）：

$$
\begin{aligned}
\text{右侧}
&=\int_{E_0}^{E_0+\alpha}\left(\frac{\mathrm dx_2}{\mathrm du}-\frac{\mathrm dx_1}{\mathrm du}\right)\mathrm du
\int_{E_0+u}^{E_0+\alpha}
\frac{(E-u)\,\mathrm dE}{\sqrt{\left[(E-u)^2-E_0^2\right]\left[(E_0+\alpha-u)^2-(E-u)^2\right]}}\\
&=\int_{E_0}^{E_0+\alpha}\left(\frac{\mathrm dx_2}{\mathrm du}-\frac{\mathrm dx_1}{\mathrm du}\right)\mathrm du
\int_{E_0}^{E_0+\alpha-u}\frac{X\,\mathrm dX}{\sqrt{(X^2-E_0^2)\left[(E_0+\alpha-u)^2-X^2\right]}}
\end{aligned}
$$

内层积分（令 $X=E-u$，对 $E$ 积分时视 $u$ 为不变量）为

$$
\int_{E_0}^{E_0+\alpha-u}\frac{X\,\mathrm dX}{\sqrt{(X^2-E_0^2)\left[(E_0+\alpha-u)^2-X^2\right]}}=\frac{\pi}{2}
$$

故

$$
\text{右侧}=\frac{\pi}{2}\left[x_2(\alpha)-x_1(\alpha)\right]
$$

令 $\alpha=u$，则有

$$
\boxed{x(u)=\frac{c}{\pi}\int_{E_0}^{E_0+u}\frac{T(E)\,\mathrm dE}{\sqrt{E_0^2-(E-u)^2}}}
$$

（原稿公式；系数依单程/双程约定可能相差 2。可用非相对论极限检验：$E_0=mc^2\to\infty$ 时 $\sqrt{E_0^2-(E-u)^2}\approx\sqrt{2mc^2(u-\varepsilon)}$，于是 $x(u)\to\frac{1}{\pi\sqrt{2m}}\int_0^u\frac{T(\varepsilon)\,\mathrm d\varepsilon}{\sqrt{u-\varepsilon}}$，正好回到经典公式。）

### 相对论有心力

以固有时 $\tau$ 描写，利用

$$
\dot r^2+\frac{L^2}{r^2}
=c^2\left(\frac{V^2}{H^2}-1\right)
$$

与经典一致，只不过 $\dot r=\dfrac{\mathrm dr}{\mathrm d\tau}$。
