# 弹性体力学问题

> 作者：晶晶
> 原稿：6 页手写笔记，已按行文顺序整理并调正方向。
> 整理说明：以下按内容逻辑编排；原稿中的应力张量记为 $p_{ij}$，本文统一写作 $\sigma_{ij}$（两者等同）。原稿第 2、3 页中的“正六边形薄板 + 六弹性支承”例题与六支承静不定例题已补入第五节。

---

## 一、对形变的描述（运动学）

### 1. 位移场与位移梯度

连续介质中，质点 $P$ 的位矢由 $\vec r_0$ 变为 $\vec r$，位移为

$$
\vec u(\vec r)=\vec r-\vec r_0,\qquad u_i=u_i(x,y,z)
$$

相邻质点的位移差为

$$
\mathrm du_i=\frac{\partial u_i}{\partial x_j}\mathrm dx_j
$$

位移梯度张量 $\partial u_i/\partial x_j$ 可分解为**对称部分**与**反对称部分**：

$$
\frac{\partial u_i}{\partial x_j}=e_{ij}+\omega_{ij}
$$

$$
e_{ij}=\frac12\left(\frac{\partial u_i}{\partial x_j}+\frac{\partial u_j}{\partial x_i}\right)
\quad\text{（应变张量，对称）}
$$

$$
\omega_{ij}=\frac12\left(\frac{\partial u_i}{\partial x_j}-\frac{\partial u_j}{\partial x_i}\right)
\quad\text{（转动张量，反对称）}
$$

转动部分不产生形变，只对应刚体转动，其转动矢量为

$$
\vec\omega=\frac12\nabla\times\vec u
$$

> 原稿把反对称部分写成 $[\varphi]$ 的形式，并指出它对应“刚体转动”，可从位移梯度中分离出去。

### 2. 应变张量及其分量

应变矩阵为对称矩阵 $[e]^{\mathrm T}=[e]$：

$$
[e]=
\begin{pmatrix}
e_{xx} & e_{xy} & e_{xz}\\
e_{yx} & e_{yy} & e_{yz}\\
e_{zx} & e_{zy} & e_{zz}
\end{pmatrix},
\qquad e_{ij}=e_{ji}
$$

分量意义：

- **正应变（对角元）**：
  $$
  e_{xx}=\frac{\partial u_x}{\partial x},\qquad
  e_{yy}=\frac{\partial u_y}{\partial y},\qquad
  e_{zz}=\frac{\partial u_z}{\partial z}
  $$
- **切应变（非对角元）**：
  $$
  e_{xy}=e_{yx}=\frac12\left(\frac{\partial u_x}{\partial y}+\frac{\partial u_y}{\partial x}\right)=\frac{\gamma_{xy}}{2}
  $$
  其余 $e_{yz}=\gamma_{yz}/2$、$e_{zx}=\gamma_{zx}/2$ 同理。工程切应变 $\gamma_{ij}=2e_{ij}$ 表示直角的改变量，$e_{ij}$ 为其一半。

### 3. 体应变、偏应变与不变量

- **体应变（体积膨胀）**：
  $$
  \theta=e_{xx}+e_{yy}+e_{zz}=\nabla\cdot\vec u
  $$
- **偏应变张量**（去除球张量部分）：
  $$
  e'_{ij}=e_{ij}-\frac13\theta\,\delta_{ij}
  $$
- **主应变与主方向**：应变张量对称，一定可以正交对角化。解特征方程
  $$
  \det(e_{ij}-\varepsilon\delta_{ij})=0
  $$
  得到三个主应变 $\varepsilon_1,\varepsilon_2,\varepsilon_3$ 及对应的主方向；在主方向上切应变为零，$[e]$ 对角化。原稿强调 $\theta=\varepsilon_1+\varepsilon_2+\varepsilon_3=\operatorname{tr}e$ 在坐标旋转下不变，是应变张量的第一不变量。
- **整理者补充：常用不变量**
  $$
  I_1=\operatorname{tr}e=e_{kk}=\theta,\qquad
  I_2=\frac12\left(e_{kk}^2-e_{ij}e_{ij}\right),\qquad
  I_3=\det e
  $$

### 4. 线元变形的几何关系

小变形下，线元 $\mathrm d\vec r_0$ 变形为 $\mathrm d\vec r=\mathrm d\vec r_0+\mathrm d\vec u$，其长度平方的变化为

$$
\mathrm dl'^2-\mathrm dl^2=2e_{ij}\,\mathrm dx_i\,\mathrm dx_j
$$

其中 $e_{ij}$ 即上式对称应变张量；反对称部分在二次型中自动消失，故不贡献长度变化。

### 5. 变形协调方程（相容方程）

应变分量由 3 个位移分量导出，9 个位移梯度中扣除 3 个独立刚体转动，只剩 6 个独立应变分量；它们不能任意给定，必须满足圣维南（Saint-Venant）相容方程：

$$
\begin{aligned}
\frac{\partial^2 e_{xx}}{\partial y^2}+\frac{\partial^2 e_{yy}}{\partial x^2}
&=2\frac{\partial^2 e_{xy}}{\partial x\partial y},\\
\frac{\partial^2 e_{yy}}{\partial z^2}+\frac{\partial^2 e_{zz}}{\partial y^2}
&=2\frac{\partial^2 e_{yz}}{\partial y\partial z},\\
\frac{\partial^2 e_{zz}}{\partial x^2}+\frac{\partial^2 e_{xx}}{\partial z^2}
&=2\frac{\partial^2 e_{zx}}{\partial z\partial x},
\end{aligned}
$$

以及

$$
\begin{aligned}
\frac{\partial^2 e_{xx}}{\partial y\partial z}
&=\frac{\partial}{\partial x}\left(-\frac{\partial e_{yz}}{\partial x}
+\frac{\partial e_{zx}}{\partial y}
+\frac{\partial e_{xy}}{\partial z}\right),\\
\frac{\partial^2 e_{yy}}{\partial z\partial x}
&=\frac{\partial}{\partial y}\left(\frac{\partial e_{yz}}{\partial x}
-\frac{\partial e_{zx}}{\partial y}
+\frac{\partial e_{xy}}{\partial z}\right),\\
\frac{\partial^2 e_{zz}}{\partial x\partial y}
&=\frac{\partial}{\partial z}\left(\frac{\partial e_{yz}}{\partial x}
+\frac{\partial e_{zx}}{\partial y}
-\frac{\partial e_{xy}}{\partial z}\right).
\end{aligned}
$$

共 6 个方程（其中 3 个独立），保证由应变场积分得到单值、连续的位移场（在单连通区域内）。

---

## 二、应力与平衡

### 1. 应力张量

物体内部任一点的应力状态由二阶对称张量描述：

$$
[\sigma]=
\begin{pmatrix}
\sigma_{xx} & \sigma_{xy} & \sigma_{xz}\\
\sigma_{yx} & \sigma_{yy} & \sigma_{yz}\\
\sigma_{zx} & \sigma_{zy} & \sigma_{zz}
\end{pmatrix},
\qquad \sigma_{ij}=\sigma_{ji}
$$

- 对角元 $\sigma_{xx},\sigma_{yy},\sigma_{zz}$：正应力（拉为正、压为负）；
- 非对角元 $\sigma_{xy}$ 等：切应力；
- 由力矩平衡得 $\sigma_{ij}=\sigma_{ji}$，故只有 6 个独立分量。
- 斜截面上的面力（应力矢量）：$t_i=\sigma_{ij}n_j$，$n_j$ 为外法向。

### 2. 平衡方程与边界条件

静力平衡（含体积力 $f_i$）：

$$
\frac{\partial \sigma_{ij}}{\partial x_j}+f_i=0
$$

即

$$
\begin{cases}
\dfrac{\partial \sigma_{xx}}{\partial x}+\dfrac{\partial \sigma_{xy}}{\partial y}+\dfrac{\partial \sigma_{xz}}{\partial z}+f_x=0\\[6pt]
\dfrac{\partial \sigma_{yx}}{\partial x}+\dfrac{\partial \sigma_{yy}}{\partial y}+\dfrac{\partial \sigma_{yz}}{\partial z}+f_y=0\\[6pt]
\dfrac{\partial \sigma_{zx}}{\partial x}+\dfrac{\partial \sigma_{zy}}{\partial y}+\dfrac{\partial \sigma_{zz}}{\partial z}+f_z=0
\end{cases}
$$

边界条件：

- 应力边界：$\sigma_{ij}n_j=\bar t_i$（给定面力）；
- 位移边界：$u_i=\bar u_i$（给定位移）；
- 自由表面：$\sigma_{ij}n_j=0$；
- 两介质界面：位移与面力连续。

### 3. 切应力与切变模量

对不含转动的纯切变（原稿用 $\varphi_1+\varphi_2=2e_{12}$ 说明直角改变量）：

$$
\gamma_{xy}=\gamma_{yx}=2e_{xy},\qquad
\tau_{xy}=G\gamma_{xy}=2Ge_{xy}
$$

其中 $G$ 为切变模量（剪切模量）。对各向同性材料：

$$
G=\frac{E}{2(1+\nu)}
$$

### 4. 应力形式的相容方程（Beltrami–Michell 方程）

原稿指出：把广义胡克定律代入应变相容方程，可得到直接用应力表示的 6 个约束方程。标准形式（无体力）为

$$
\boxed{\nabla^2\sigma_{ij}+\frac{1}{1+\nu}\frac{\partial^2\Theta}{\partial x_i\partial x_j}=0},
\qquad \Theta=\sigma_{kk}
$$

写成分量即

$$
\begin{aligned}
\nabla^2\sigma_{xx}+\frac{1}{1+\nu}\frac{\partial^2\Theta}{\partial x^2}&=0, &
\nabla^2\sigma_{xy}+\frac{1}{1+\nu}\frac{\partial^2\Theta}{\partial x\partial y}&=0,\\
\nabla^2\sigma_{yy}+\frac{1}{1+\nu}\frac{\partial^2\Theta}{\partial y^2}&=0, &
\nabla^2\sigma_{yz}+\frac{1}{1+\nu}\frac{\partial^2\Theta}{\partial y\partial z}&=0,\\
\nabla^2\sigma_{zz}+\frac{1}{1+\nu}\frac{\partial^2\Theta}{\partial z^2}&=0, &
\nabla^2\sigma_{zx}+\frac{1}{1+\nu}\frac{\partial^2\Theta}{\partial z\partial x}&=0.
\end{aligned}
$$

> 整理者注：原稿此处用 $p_{ij}$ 写出了含 $E,G,\nu$ 的展开式，但字迹与符号较难逐项辨认；上面给出的是标准 Beltrami–Michell 形式，可由
> $$
> e_{ij}=\frac{1}{E}\left[(1+\nu)\sigma_{ij}-\nu\Theta\delta_{ij}\right]
> $$
> 代入应变相容方程并利用平衡方程消去切应力导数得到。有体力时右端还需加体力项。

---

## 三、本构关系：广义胡克定律

### 1. 正应力与泊松比

单向拉伸：

$$
\sigma=E\varepsilon
$$

横向收缩：

$$
\nu=-\frac{\varepsilon_\perp}{\varepsilon}
$$

其中 $E$ 为杨氏模量，$\nu$ 为泊松比。

### 2. 三向应力状态

三向正应力下：

$$
\begin{cases}
\varepsilon_x=\dfrac1E\left[\sigma_x-\nu(\sigma_y+\sigma_z)\right]\\[6pt]
\varepsilon_y=\dfrac1E\left[\sigma_y-\nu(\sigma_z+\sigma_x)\right]\\[6pt]
\varepsilon_z=\dfrac1E\left[\sigma_z-\nu(\sigma_x+\sigma_y)\right]
\end{cases}
$$

切应变：

$$
\gamma_{xy}=\frac{\tau_{xy}}{G},\qquad
\gamma_{yz}=\frac{\tau_{yz}}{G},\qquad
\gamma_{zx}=\frac{\tau_{zx}}{G}
$$

统一写成张量形式：

$$
e_{ij}=\frac{1}{E}\left[(1+\nu)\sigma_{ij}-\nu\Theta\delta_{ij}\right],
\qquad \Theta=\sigma_{kk}
$$

### 3. 各向同性广义胡克定律

$$
\boxed{\sigma_{ij}=\lambda e_{kk}\delta_{ij}+2\mu e_{ij}}
$$

其中 $\lambda,\mu$ 为拉梅常数，$\mu=G$。写成主方向形式：

$$
\sigma_x=\lambda\theta+2G\varepsilon_x,\quad
\sigma_y=\lambda\theta+2G\varepsilon_y,\quad
\sigma_z=\lambda\theta+2G\varepsilon_z
$$

### 4. 各向同性弹性常数及关系（整理者补充）

| 常数 | 名称 | 与其他常数的关系 |
|---|---|---|
| $E$ | 杨氏模量 | $E=\dfrac{\mu(3\lambda+2\mu)}{\lambda+\mu}$ |
| $\nu$ | 泊松比 | $\nu=\dfrac{\lambda}{2(\lambda+\mu)}$ |
| $G=\mu$ | 切变模量 | $G=\dfrac{E}{2(1+\nu)}$ |
| $K$ | 体积模量 | $K=\lambda+\dfrac23G=\dfrac{E}{3(1-2\nu)}$ |
| $\lambda$ | 拉梅第一常数 | $\lambda=\dfrac{E\nu}{(1+\nu)(1-2\nu)}$ |

各向同性材料只有 **2 个独立弹性常数**，其余均可由它们表示。

体积模量与体应变：

$$
\sigma_m=K\theta,\qquad \sigma_m=\frac13\sigma_{kk}
$$

### 5. 应变能密度

原稿从变形功出发分别计算正应变与切应变贡献。

**正应变部分**：

$$
\begin{aligned}
V_1&=\int\left(p_{11}\mathrm de_{11}+p_{22}\mathrm de_{22}+p_{33}\mathrm de_{33}\right)\\
&=\int\left[\lambda(e_{11}+e_{22}+e_{33})\,\mathrm d(e_{11}+e_{22}+e_{33})
+2G\left(e_{11}\mathrm de_{11}+e_{22}\mathrm de_{22}+e_{33}\mathrm de_{33}\right)\right]\\
&=\frac12(\lambda+2G)\left(e_{11}^2+e_{22}^2+e_{33}^2\right)
+\lambda\left(e_{11}e_{22}+e_{22}e_{33}+e_{33}e_{11}\right).
\end{aligned}
$$

**切应变部分**（原稿记 $\mathrm dW=2G e\,\mathrm de$，积分得 $2G e^2$）：

$$
V_2=\int 4G\left(e_{12}\mathrm de_{12}+e_{13}\mathrm de_{13}+e_{23}\mathrm de_{23}\right)
=2G\left(e_{12}^2+e_{13}^2+e_{23}^2\right).
$$

合并即得应变能密度

$$
w=V_1+V_2=\frac12\lambda(e_{kk})^2+G e_{ij}e_{ij}
=\frac12\sigma_{ij}e_{ij}
$$

也可分解为体积变形能与畸变（剪切）能：

$$
w=\frac12K\theta^2+G\,e'_{ij}e'_{ij}
$$

---

## 四、弹性动力学

### 1. 运动方程（Navier 方程）

原稿对微元体列牛顿第二定律。设体积力为 $f_i$，以 $x$ 方向为例，微元受力为

$$
\mathrm df_x=\left(f_x+\frac{\partial\sigma_{xx}}{\partial x}
+\frac{\partial\sigma_{xy}}{\partial y}
+\frac{\partial\sigma_{xz}}{\partial z}\right)\mathrm dV,
$$

故

$$
\rho\frac{\partial^2u_i}{\partial t^2}
=\frac{\partial\sigma_{ij}}{\partial x_j}+f_i
$$

代入 $\sigma_{ij}=\lambda e_{kk}\delta_{ij}+2\mu e_{ij}$，得

$$
\rho\frac{\partial^2u_i}{\partial t^2}
=(\lambda+\mu)\frac{\partial}{\partial x_i}\left(\frac{\partial u_k}{\partial x_k}\right)
+\mu\nabla^2u_i+f_i
$$

矢量形式：

$$
\boxed{\rho\ddot{\vec u}=(\lambda+\mu)\nabla(\nabla\cdot\vec u)+\mu\nabla^2\vec u+\vec f}
$$

原稿写作

$$
G\nabla^2\vec u+(G+\lambda)\nabla\Theta+\vec f=\rho\frac{\mathrm d^2\vec u}{\mathrm dt^2},
\qquad \Theta=\nabla\cdot\vec u,
$$

与上式相同。这就是**拉梅（Lamé）方程**；配合本构关系、几何关系与边界条件，可完备地解析弹性体系。

利用 $\nabla^2\vec u=\nabla(\nabla\cdot\vec u)-\nabla\times(\nabla\times\vec u)$ 可写成

$$
\rho\ddot{\vec u}=(\lambda+2\mu)\nabla(\nabla\cdot\vec u)
-\mu\nabla\times(\nabla\times\vec u)+\vec f
$$

### 2. 整理者补充：纵波与横波

将位移作亥姆霍兹分解 $\vec u=\nabla\phi+\nabla\times\vec\psi$：

- **膨胀波（纵波、无旋波）**：
  $$
  c_L=\sqrt{\frac{\lambda+2\mu}{\rho}}
  =\sqrt{\frac{K+\frac43G}{\rho}}
  $$
- **剪切波（横波、等容波）**：
  $$
  c_T=\sqrt{\frac{\mu}{\rho}}=\sqrt{\frac{G}{\rho}}
  $$

一般 $c_L>c_T$。平面波 $\vec u=\vec A e^{i(\vec k\cdot\vec r-\omega t)}$ 中，纵波 $\vec A\parallel\vec k$，横波 $\vec A\perp\vec k$。

### 3. 整理者补充：能量与能流

- 动能密度：$\dfrac12\rho\dot u_i\dot u_i$
- 应变能密度：$w=\dfrac12\sigma_{ij}e_{ij}$
- 总能密度：$\varepsilon=\dfrac12\rho\dot u_i\dot u_i+w$
- 能流密度：$S_j=-\sigma_{ij}\dot u_i$
- 无体力时满足能量守恒：
  $$
  \frac{\partial\varepsilon}{\partial t}+\frac{\partial S_j}{\partial x_j}=0
  $$

---

## 五、三自由度问题与六支承例题（原稿第 2、3 页）

原稿以“正六边形薄板 + 六个顶点弹性支承”为例，说明如何用刚体自由度与弹性约束处理静不定问题。

### 1. 几何与转动惯量

设薄板质量 $m$、外接圆半径 $a$，六个支承位于正六边形顶点

$$
\begin{aligned}
&1:(a,0),\quad 2:\left(\frac a2,\frac{\sqrt3a}{2}\right),\quad 3:\left(-\frac a2,\frac{\sqrt3a}{2}\right),\\
&4:(-a,0),\quad 5:\left(-\frac a2,-\frac{\sqrt3a}{2}\right),\quad 6:\left(\frac a2,-\frac{\sqrt3a}{2}\right).
\end{aligned}
$$

坐标满足

$$
\sum_i x_i=\sum_i y_i=0,\qquad
\sum_i x_i^2=\sum_i y_i^2=3a^2,\qquad
\sum_i x_iy_i=0.
$$

正六边形薄板绕面内过中心轴的转动惯量为

$$
I_x=I_y=\frac{5}{24}ma^2,
\qquad
I_z=\frac{5}{12}ma^2.
$$

### 2. 一平动、两转动（原稿 (2,2)）

取广义坐标 $z,\theta_x,\theta_y$。第 $i$ 个支承处的竖直位移为

$$
w_i=z+\theta_xy_i-\theta_yx_i.
$$

动能与势能：

$$
E_k=\frac12m\dot z^2+\frac12I_x\dot\theta_x^2+\frac12I_y\dot\theta_y^2,
$$

$$
\begin{aligned}
E_p&=\frac12k\sum_i w_i^2\\
&=\frac12k\left(6z^2+3a^2\theta_x^2+3a^2\theta_y^2\right).
\end{aligned}
$$

三个自由度解耦，简正频率为

$$
\boxed{\omega_1=\sqrt{\frac{6k}{m}},\qquad
\omega_2=\omega_3=\sqrt{\frac{3ka^2}{I}}=\sqrt{\frac{72k}{5m}}}.
$$

> 整理者注：原稿此处的第一频率字迹介于 $\sqrt{2k/m}$ 与 $\sqrt{6k/m}$ 之间；按六支承势能 $E_p=\frac12k(6z^2+\cdots)$，竖向模应为 $\omega_1=\sqrt{6k/m}$。后文 (3) 中平动模也明确写作 $\sqrt{6k/m}$，可互相印证。

### 3. 面内平动与绕 $z$ 轴转动（原稿 (3)）

取面内位移 $\vec u=(x,y)$ 与转角 $\phi$。支承点的面内位移为

$$
\vec u_i=\vec u+\phi\,\hat e_z\times\vec r_i.
$$

势能与动能：

$$
\begin{aligned}
V&=\frac12k\sum_i\left|\vec u+\phi\,\hat e_z\times\vec r_i\right|^2\\
&=\frac12k\left(6(x^2+y^2)+6a^2\phi^2\right),
\end{aligned}
$$

$$
E_k=\frac12m\left(\dot x^2+\dot y^2\right)+\frac12\left(\frac{5}{12}ma^2\right)\dot\phi^2.
$$

故

$$
\boxed{\omega_1=\omega_2=\sqrt{\frac{6k}{m}},\qquad
\omega_3=\sqrt{\frac{6ka^2}{\frac{5}{12}ma^2}}=\sqrt{\frac{72k}{5m}}}.
$$

### 4. 例一：六支承静不定问题（原稿第 2 页）

设薄板受竖直力 $P$ 与自重 $mg$，$P$ 的作用点水平坐标为 $(x,y)$，记力矩 $P_x=Px$、$P_y=Py$。六个支承反力 $N_i$ 满足刚体平衡：

$$
\sum_i N_i=P+mg,\qquad
\sum_i N_ix_i=P_x,\qquad
\sum_i N_iy_i=P_y.
$$

只有 3 个平衡方程却有 6 个未知反力，本为**静不定**。利用弹性约束：薄板变形后仍为平面，支承处位移（因而反力）是坐标的线性函数，

$$
N_i=A+Bx_i+Cy_i.
$$

代入平衡条件并利用六边形坐标求和：

$$
6A=P+mg,\qquad 3a^2B=P_x,\qquad 3a^2C=P_y,
$$

即

$$
A=\frac{P+mg}{6},\qquad B=\frac{P_x}{3a^2},\qquad C=\frac{P_y}{3a^2}.
$$

于是六个反力为

$$
\boxed{
\begin{aligned}
N_1&=A+\frac{P_x}{3a},\\
N_2&=A+\frac{P_x}{6a}+\frac{\sqrt3P_y}{6a},\\
N_3&=A-\frac{P_x}{6a}+\frac{\sqrt3P_y}{6a},\\
N_4&=A-\frac{P_x}{3a},\\
N_5&=A-\frac{P_x}{6a}-\frac{\sqrt3P_y}{6a},\\
N_6&=A+\frac{P_x}{6a}-\frac{\sqrt3P_y}{6a}.
\end{aligned}}
$$

> 原稿用 $z_i,y_i$ 记两个水平坐标，并写作 $N_i=A+Bz_i+Cy_i$；本文统一用 $x_i,y_i$，结果相同。该例说明：静不定结构的内力分配由“变形协调 + 本构关系”决定，而不只由静力平衡决定。

---

## 六、理论力学方法：拉氏量密度与变分原理

### 1. 拉氏量密度

原稿先由变分原理写出标量场的欧拉-拉格朗日方程，再把它推广到弹性体。引入拉氏量密度

$$
\mathcal L=\frac12\rho\dot u_i\dot u_i
-\left[\frac12\lambda(e_{kk})^2+\mu e_{ij}e_{ij}\right]
+f_i u_i
$$

即

$$
\mathcal L=T-V=\frac12\rho\dot u_i\dot u_i
-\frac12\lambda(\partial_k u_k)^2-\mu e_{ij}e_{ij}+f_i u_i.
$$

原稿的展开形式（用 $\xi,\eta,\zeta$ 记位移分量）为

$$
\begin{aligned}
\mathcal L={}&\frac12\rho(\dot\xi^2+\dot\eta^2+\dot\zeta^2)
-\frac12(\lambda+2G)\left[(\partial_x\xi)^2+(\partial_y\eta)^2+(\partial_z\zeta)^2\right]\\
&-\frac12G\left[(\partial_y\xi+\partial_x\eta)^2+(\partial_z\eta+\partial_y\zeta)^2+(\partial_x\zeta+\partial_z\xi)^2\right]\\
&-\lambda\left(\partial_x\xi\,\partial_y\eta+\partial_y\eta\,\partial_z\zeta+\partial_z\zeta\,\partial_x\xi\right)
+f_iu_i,
\end{aligned}
$$

与紧凑写法完全等价（其中 $f_iu_i=-V_3$，$V_3$ 为原稿记的外力势能）。

### 2. 哈密顿原理与欧拉-拉格朗日方程

对作用量取变分：

$$
\delta S=\delta\int\!\!\int\mathcal L\,\mathrm dV\,\mathrm dt=0
$$

得场论的欧拉-拉格朗日方程：

$$
\frac{\partial\mathcal L}{\partial u_i}
-\frac{\partial}{\partial t}\left(\frac{\partial\mathcal L}{\partial\dot u_i}\right)
-\frac{\partial}{\partial x_j}\left(\frac{\partial\mathcal L}{\partial(\partial_j u_i)}\right)=0
$$

代入 $\mathcal L$：

$$
\frac{\partial\mathcal L}{\partial\dot u_i}=\rho\dot u_i,\qquad
\frac{\partial\mathcal L}{\partial(\partial_j u_i)}=-\sigma_{ij},\qquad
\frac{\partial\mathcal L}{\partial u_i}=f_i
$$

于是

$$
\rho\ddot u_i=\frac{\partial\sigma_{ij}}{\partial x_j}+f_i
$$

即自动导出弹性动力学方程与胡克定律（本构关系）；边界上的变分项自然给出应力边界条件

$$
\sigma_{ij}n_j=\bar t_i
$$

（位移给定则为本质边界条件）。

### 3. 整理者补充：意义

- 一个作用量同时给出**运动方程、本构关系与边界条件**，实现弹性动力学的统一变分表述；
- 由诺特定理（时间平移、空间平移、转动不变性）分别给出能量守恒、动量守恒与角动量守恒；
- 可进一步引入耗散势、温度场等，推广到热弹性耦合与粘弹性问题（原稿未涉及）。
