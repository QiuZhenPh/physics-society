# 均匀带电直线的电势与共焦椭圆等势线

> 作者：Xx
> 原稿：1 页手写笔记。
> 整理说明：本页为独立于《光学——关于相位函数》的静电学手稿，按原稿推导顺序整理，公式统一记号。

---

## 一、电势积分

设 $x$ 轴上从 $-c$ 到 $c$ 的均匀带电线段，线电荷密度为 $\lambda$，求 $xy$ 平面内一点 $P(x,y)$ 的电势：

$$
\varphi(x,y)=\int_{-c}^{c}\frac{\lambda\,\mathrm dx'}{4\pi\varepsilon_0\sqrt{(x-x')^2+y^2}}
$$

积分得

$$
\begin{aligned}
\varphi
&=\frac{\lambda}{4\pi\varepsilon_0}
\left[-\ln\!\left(x-x'+\sqrt{(x-x')^2+y^2}\right)\right]_{-c}^{c}\\
&=\frac{\lambda}{4\pi\varepsilon_0}
\ln\frac{x+c+R_1}{x-c+R_2}
\end{aligned}
$$

其中

$$
R_1=\sqrt{(x+c)^2+y^2}\quad(\text{到左端 }-c\text{ 的距离}),\qquad
R_2=\sqrt{(x-c)^2+y^2}\quad(\text{到右端 }+c\text{ 的距离})
$$

## 二、几何恒等式

由

$$
R_1^2-(x+c)^2=y^2=R_2^2-(x-c)^2
$$

得

$$
R_1^2-R_2^2=(x+c)^2-(x-c)^2=4cx
\quad\Longrightarrow\quad
x=\frac{R_1^2-R_2^2}{4c}
$$

## 三、等势线

等势线满足

$$
\varphi=\text{const}
\quad\Longleftrightarrow\quad
\frac{x+c+R_1}{x-c+R_2}=\text{const}
$$

代入 $x=\dfrac{R_1^2-R_2^2}{4c}$：

$$
\begin{aligned}
x+c+R_1
&=\frac{R_1^2-R_2^2+4c^2+4cR_1}{4c}
=\frac{(R_1+2c)^2-R_2^2}{4c}\\
&=\frac{(R_1+2c-R_2)(R_1+R_2+2c)}{4c}\\[6pt]
x-c+R_2
&=\frac{R_1^2-R_2^2-4c^2+4cR_2}{4c}
=\frac{R_1^2-(R_2-2c)^2}{4c}\\
&=\frac{(R_1-R_2+2c)(R_1+R_2-2c)}{4c}
\end{aligned}
$$

两式相除，公因子 $(R_1-R_2+2c)$ 约去：

$$
\frac{x+c+R_1}{x-c+R_2}
=\frac{R_1+R_2+2c}{R_1+R_2-2c}=\text{const}
$$

因 $c$ 为常数，故等势条件等价于

$$
\boxed{R_1+R_2=\text{const}=2a}
$$

**结论**：在 $xy$ 截面内，等势线是以 $(\pm c,0)$ 为焦点、长轴为 $2a$ 的**共焦椭圆族**；电场线为与之正交的共焦双曲线。三维情形下，有限长均匀带电线段（位于 $z$ 轴）的等势面是绕 $z$ 轴旋转的**共焦长旋转椭球面**，截面即上述椭圆。这正是共焦椭球（椭圆柱）坐标的出发点。

此时电势可写为

$$
\varphi=\frac{\lambda}{4\pi\varepsilon_0}
\ln\frac{a+c}{a-c}
$$

当 $a\to\infty$ 时 $\varphi\to0$，与有限长线电荷远处电势趋于零一致。
