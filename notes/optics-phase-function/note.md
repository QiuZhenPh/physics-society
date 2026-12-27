# 光学——关于相位函数

> 作者：Xx
> 原稿：1 页手写笔记。
> 整理说明：按手写原稿顺序整理，公式统一记号；原稿中个别符号（如傍轴球面波的波前表达式）已按标准约定校正并在相应位置注明。第三节第 3 小节为整理者补充的标准电磁波推导，原稿此处只作类比联想。

---

## 一、波前相位函数

设波前上一点的相位为 $\varphi(x,y)$。在光轴附近作泰勒展开：

$$
\varphi(x,y)=\varphi_0+\frac{\partial\varphi}{\partial x}x+\frac{\partial\varphi}{\partial y}y
+\frac12\left[\frac{\partial^2\varphi}{\partial x^2}x^2
+2\frac{\partial^2\varphi}{\partial x\partial y}xy
+\frac{\partial^2\varphi}{\partial y^2}y^2\right]+O(3)
$$

对以 $z$ 轴为对称轴的波前（球面波、薄透镜等），保持绕轴旋转对称，故交叉项为零、两个二阶项相等：

$$
\frac{\partial^2\varphi}{\partial x\partial y}=0,\qquad
\frac{\partial^2\varphi}{\partial x^2}=\frac{\partial^2\varphi}{\partial y^2}
$$

于是

$$
\varphi(x,y)=\varphi_0+k_xx+k_yy+\frac{k}{2R}(x^2+y^2)+O(3)
$$

### 各项的物理意义

- **常数项 $\varphi_0$**：整体相位（参考点选取）。
- **一次项 $k_xx+k_yy$**：决定波的传播方向。波矢 $\vec k=\nabla\varphi$，$k_x,k_y$ 为横向波矢分量。
- **二次项 $\frac{k}{2R}(x^2+y^2)$**：描述波面的曲率（散焦/会聚），$R$ 为波前曲率半径：
  - $R>0$：发散球面波；
  - $R<0$：会聚球面波；
  - $R\to\infty$：平面波。
- **傍轴球面波**：对从 $z=-R$ 处点源发出的发散球面波，波前满足
  $$
  x^2+y^2+(z+R)^2=R^2.
  $$
  在光轴附近解出
  $$
  z=-R+\sqrt{R^2-(x^2+y^2)}\approx -\frac{x^2+y^2}{2R},
  $$
  即波前边缘相对中心“落后”。但在 $z=0$ 平面上，从点源到场点的光程为
  $$
  \sqrt{R^2+x^2+y^2}\approx R+\frac{x^2+y^2}{2R},
  $$
  故相位为 $kR+\dfrac{k(x^2+y^2)}{2R}$，二次项系数正是 $+\dfrac{k}{2R}$，与上面的展开一致。
  > 整理者注：原稿写成“$z\approx+\dfrac{x^2+y^2}{2R}$，相位因子 $e^{ikz}\approx e^{ik(x^2+y^2)/(2R)}$”，其中波前的符号与相位因子 $e^{ikz}$ 均不严谨；应把 $e^{ikz}$ 理解为沿轴向的传播因子 $e^{ik(R+z)}$，在 $z=0$ 平面上留下二次相位 $e^{ik(x^2+y^2)/(2R)}$。

### 透镜的相位变换与成像公式

薄透镜等价于一个二次相位调制器：

$$
t(x,y)=\exp\!\left(-i\frac{k(x^2+y^2)}{2f}\right),
\qquad \Delta\varphi_L=-\frac{k(x^2+y^2)}{2f}
$$

其中 $f$ 由透镜制造者公式给出（原稿指出 $R_1,R_2$ 为透镜两球面的曲率半径）：

$$
\frac1f=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right).
$$

推导高斯成像公式：物点距透镜 $u$，入射到透镜的是发散球面波，二次相位系数为 $+\dfrac{k}{2u}$；经透镜附加 $-\dfrac{k}{2f}$；若出射波会聚于距透镜 $v$ 的像点，其二次相位系数应为 $-\dfrac{k}{2v}$。叠加得

$$
\frac{k}{2u}-\frac{k}{2f}=-\frac{k}{2v}
\quad\Longrightarrow\quad
\boxed{\frac1u+\frac1v=\frac1f}
$$

物像等光程（费马原理）给出同一结论：物点到像点的各条光程相等，故二次项相消。

---

## 二、费马原理与波动光学

$$
\delta\int n\,\mathrm ds=0
\quad\Longleftrightarrow\quad
\delta\varphi=0
$$

- 光程取极值（稳定值）意味着沿该路径邻近光线的相位一阶不变（驻相），叠加后相干相长，由此得到几何光学的各种成像与传播规律。
- **联想**：我们所观测到的实在粒子，应当是物质波在空间中“稳定相长”的干涉构型（驻相/相长干涉 $\Rightarrow$ 经典轨道）。

---

## 三、同构方程产生的“光学”与“电磁场”类比（纯观点、联想）

### 1. 对应关系一览（按原稿类比整理）

| 光学 / 几何光学 | 静电场 / 电磁场 |
|---|---|
| 相位 $\varphi$，波矢 $\vec k=\nabla\varphi$ | 电势 $\varphi$，$\vec E=-\nabla\varphi$ |
| 波前（等相位面） | 等势面 |
| 源：波源 | 源：电荷 |
| 边界条件：切向波矢连续 $k_x=k_x'$，即 $n\sin\theta=n'\sin\theta'$（折射定律） | 边界条件：$E_t$ 连续（切向电场连续） |
| 高斯定理（光通量守恒） | 高斯定理 $\oint\vec D\cdot\mathrm d\vec S=Q$ |
| 等光程面为共焦椭球面 | 等势面为共焦椭球面（见下文线电荷问题） |

> 整理者注：这些是形式上的类比，不是严格的理论等价。例如“光通量守恒”只在傍轴、无吸收的均匀介质中有直观意义，不能替代电磁场的 Gauss 定律。

### 2. 原稿中的两个具体例子

#### (1) 梯度折射率介质与简谐“回复力”

原稿考虑折射率分布

$$
n(r)=n_0-\frac12\alpha r^2
$$

的介质（$r$ 为到轴线的横向距离）。在傍轴近似下，射线满足

$$
\frac{\mathrm d^2 r}{\mathrm dz^2}+\frac{\alpha}{n_0}r=0,
$$

即射线在横向作简谐振动，周期（节距）由 $\alpha/n_0$ 决定。这与谐振子 $m\ddot x=-kx$ 在数学形式上完全相同；原稿还从 $\nabla^2 n=-2\alpha$ 出发，把它类比为均匀电荷分布的 Poisson 方程（2D 横向）。这就是梯度折射率（GRIN）介质能周期聚焦光线的原理。

#### (2) 圆偏振的旋转矢量与旋度

原稿取圆偏振平面波

$$
\vec E=E_0\left[\cos(kz-\omega t)\hat e_x+\sin(kz-\omega t)\hat e_y\right].
$$

直接计算旋度：

$$
\begin{aligned}
\nabla\times\vec E
&=-\frac{\partial E_y}{\partial z}\hat e_x+\frac{\partial E_x}{\partial z}\hat e_y\\
&=-kE_0\cos(kz-\omega t)\hat e_x-kE_0\sin(kz-\omega t)\hat e_y
=-k\vec E.
\end{aligned}
$$

原稿把 $\nabla\times\vec E=-k\vec E$ 与 $\nabla\times\vec H=\sigma\vec E$ 等方程作形式类比。要注意：$\nabla\times\vec E=-k\vec E$ 只对这一个特定圆偏振平面波成立，量纲与物理含义也和传导电流方程不同，属于“同构方程”的联想，不能当作普遍规律。

### 3. 整理者补充：时谐平面波代入 Maxwell 方程（代数化）

取试探解

$$
\vec E=\vec E_0\,e^{i(\vec k\cdot\vec r-\omega t)},\qquad
\vec B=\vec B_0\,e^{i(\vec k\cdot\vec r-\omega t)}
$$

对应替换规则：

$$
\nabla\;\longrightarrow\;i\vec k,\qquad
\frac{\partial}{\partial t}\;\longrightarrow\;-i\omega,\qquad
\nabla\times\;\longrightarrow\;i\vec k\times
$$

代入真空 Maxwell 方程组：

$$
\begin{cases}
\nabla\cdot\vec E=0 &\Rightarrow\; \vec k\cdot\vec E=0\\
\nabla\cdot\vec B=0 &\Rightarrow\; \vec k\cdot\vec B=0\\
\nabla\times\vec E=-\partial_t\vec B &\Rightarrow\; \vec k\times\vec E=\omega\vec B\\
\nabla\times\vec B=\dfrac1{c^2}\partial_t\vec E &\Rightarrow\; \vec k\times\vec B=-\dfrac{\omega}{c^2}\vec E
\end{cases}
$$

由此得到：

- **横波性**：$\vec E\perp\vec B\perp\vec k$；
- **场幅关系**：$|\vec E|=c|\vec B|$；
- **色散关系**：$k^2=\dfrac{\omega^2}{c^2}\Rightarrow \omega=ck$，相速 $v_p=\omega/k=c$，群速 $v_g=\mathrm d\omega/\mathrm dk=c$；
- **能流**：$\vec S=\vec E\times\vec H=\dfrac1{\mu_0}\vec E\times\vec B$，方向沿 $\vec k$；若 $E$ 取实振幅，则瞬时能流大小 $S=\varepsilon_0cE^2$，能量密度 $u=\varepsilon_0E^2$，且 $\vec S=cu\,\hat k$（时间平均值再乘 $1/2$）；
- **偏振**：$\vec E$ 在与 $\vec k$ 垂直的平面内振动，可为线偏振、圆偏振
  $$
  \vec E=E_0\left[\cos(kz-\omega t)\hat e_x\pm\sin(kz-\omega t)\hat e_y\right]
  $$
  或椭圆偏振，圆偏振对应旋转矢量。

### 4. 小结

“一般方法”：设试探解 $\vec E=\vec E_0e^{i(\vec k\cdot\vec r-\omega t)}$ 代入 Maxwell 方程，化为关于 $\vec k,\omega$ 的代数方程，即得色散关系、偏振方向与能流方向。几何光学中的相位梯度 $\nabla\varphi$ 与静电场中的电势梯度 $-\nabla\varphi$、边界上的切向连续条件，都是“同构方程”的体现。

---
