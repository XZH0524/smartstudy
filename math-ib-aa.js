(function () {
  'use strict';
  const {bilingual:bi}=globalThis.SmartStudyData;
  const f=(a,b)=>a+'/'+b;
  const r=(x,d=3)=>Number(x.toFixed(d));
  const q=(zh,en,zs,es,step,value,zr,er,probability=false)=>({
    prompt:bi(zh,en),checkpoint:bi(zs,es),step,value,explanation:bi(zr,er),probability
  });
  const domains=[
    ['number-algebra','algebra',bi('数与代数','Number and algebra'),[
      n=>q(`等差数列第 4 项是 ${n+12}，第 9 项是 ${n+32}。求前 10 项之和。`,`The fourth and ninth terms of an arithmetic sequence are ${n+12} and ${n+32}. Find the sum of the first ten terms.`,
        '求公差','Find the common difference',4,10*n+180,'两项差 20，间隔 5。首项比第 4 项小 12，以首末项平均值乘 10。','The terms are five steps and 20 apart. Subtract 12 from the fourth term to get the first, then average the endpoints and multiply by ten.'),
      n=>q(`某装置第 1 次耗水 ${16*n} L，此后每次耗水为上一次的 3/4。求无限次循环的总耗水量（L）。`,`A device uses ${16*n} L on its first cycle and 3/4 as much as the previous cycle each time. Find the total for infinitely many cycles in litres.`,
        '求第二次耗水量（L）','Find the second cycle volume',12*n,64*n,'等比数列总量为首项除以 1−3/4。','Divide the first term by one minus the common ratio.'),
      n=>q(`设 x＞1，且 log₂(x−1)＋log₂4＝${n}，求 x。`,`Solve log₂(x − 1) + log₂4 = ${n} for x > 1.`,
        '求 log₂(x−1)','Find log₂(x − 1)',n-2,2**(n-2)+1,'用 log₂4＝2 整理，再转换为指数形式。','Use log₂4 = 2, then convert to exponential form.'),
      n=>q(`求 (1＋${n}x)⁵ 展开式中 x² 的系数。`,`Find the coefficient of x² in (1 + ${n}x)⁵.`,
        '求从 5 个括号中选 2 个的选法数','Count the ways to choose two of the five factors',10,10*n*n,'任选两个括号取含 x 项，再乘 x 系数的平方。','Choose two of the five factors and multiply by the square of the coefficient of x.'),
      n=>q(`求复数 (${n}＋2i)² 的模。`,`Find the modulus of the complex number (${n} + 2i)².`,
        '求该平方的虚部','Find the imaginary part of the square',4*n,n*n+4,'模具有乘法性质。平方的模等于原复数模的平方。','The modulus of the square is the original modulus squared.'),
      n=>q(`将 (2＋x)^−${n} 在 |x|＜2 内展开。若 x² 的系数是 A/2^(${n+3})，求 A。`,`Expand (2 + x)^−${n} for |x| < 2. Write the coefficient of x² as A/2^(${n+3}) and find A.`,
        `求 (1＋u)^−${n} 展开中 u² 的系数`,`Find the coefficient of u² in (1 + u)^−${n}`,n*(n+1)/2,n*(n+1),'先提出 2 的负幂，再对 u＝x/2 使用广义二项展开。','Factor out the power of two and use the generalized binomial expansion with u = x/2.'),
      n=>q(`三个数满足 x＋y＋z＝${n+5}，2x＋y−z＝${n-1}，x−y＋z＝${n+1}。求 x。`,`Solve for x given x + y + z = ${n+5}, 2x + y − z = ${n-1} and x − y + z = ${n+1}.`,
        '求 y','Find y',2,f(2*n,3),'第一式减第三式得 2y，第二式加第三式得 3x。','Subtract the third equation from the first to get 2y, then add the second and third to get 3x.'),
      n=>q(`z 的模是 ${n}，辐角是 60°。求 z³ 的实部。`,`The modulus of z is ${n} and its argument is 60°. Find the real part of z³.`,
        '求三次方后的辐角（0° 到 360°）','Find the argument of the cube between 0° and 360°',180,-(n**3),'棣莫弗公式将辐角乘 3、模取三次方。180° 在负实轴上。','By de Moivre’s theorem, triple the argument and cube the modulus. An argument of 180° lies on the negative real axis.')
    ]],
    ['functions','functions',bi('函数','Functions'),[
      n=>q(`f(x)＝3x＋${n}，g(x)＝x²−1。求 (g∘f)(2)。`,`Let f(x) = 3x + ${n} and g(x) = x² − 1. Find (g∘f)(2).`,
        '求 f(2)','Find f(2)',n+6,(n+6)**2-1,'先算 f，再代入 g。','Evaluate f first, then substitute into g.'),
      n=>q(`函数 f(x)＝(x−${n})²＋2，定义域 x≥${n}。求 f⁻¹(38)。`,`Let f(x) = (x − ${n})² + 2 for x ≥ ${n}. Find f⁻¹(38).`,
        '求括号中非负的差','Find the nonnegative expression inside the brackets',6,n+6,'令函数值等于 38。根据定义域取正平方根，再加回平移量。','Set the output to 38, take the root allowed by the domain, and add the horizontal shift.'),
      n=>q(`函数 f(x)＝(${n}x＋1)/(x−2)。求水平渐近线的纵坐标。`,`Let f(x) = (${n}x + 1)/(x − 2). Find the y-coordinate of its horizontal asymptote.`,
        '求竖直渐近线的横坐标','Find the x-coordinate of the vertical asymptote',2,n,'分子、分母同为一次式，取最高次项系数之比。','Divide the leading coefficients of the two first-degree polynomials.'),
      n=>q(`函数 f(x)＝x²−${2*n}x＋${n*n-16}。求它的两个实根之差（较大减较小）。`,`For f(x) = x² − ${2*n}x + ${n*n-16}, find its greater real zero minus its smaller one.`,
        '求对称轴的横坐标','Find the x-coordinate of the axis of symmetry',n,8,'配方后两个零点各离对称轴 4 个单位。','Completing the square gives roots four units on either side of the axis.'),
      n=>q(`多项式 P(x)＝x³＋ax²−${n*n}x−${n*n}。已知 x＋1 是因式。求另两个根中较大的一个。`,`The factor x + 1 divides P(x) = x³ + ax² − ${n*n}x − ${n*n}. Find the greater of the other two roots.`,
        '求 a','Find a',1,n,'用 P(−1)＝0 得 a，再分组分解。','Use P(−1) = 0 to find a, then factor by grouping and apply the difference of squares.'),
      n=>q(`设 f(x)＝(${n}x＋3)/(x−2)，求 f⁻¹(${n+1})。`,`Let f(x) = (${n}x + 3)/(x − 2). Find f⁻¹(${n+1}).`,
        '求 f 的水平渐近线纵坐标','Find the y-coordinate of the horizontal asymptote',n,2*n+5,'令函数值等于分子首项系数加 1，再清除分母解一次方程。','Set the output to one above the leading coefficient of the numerator, then clear the denominator and solve.'),
      n=>q(`曲线 y＝|${n}x−6| 与直线 y＝2x＋2 有两个交点。求较大横坐标。`,`The graph y = |${n}x − 6| and the line y = 2x + 2 intersect twice. Find the greater x-coordinate.`,
        '求较小横坐标','Find the smaller x-coordinate',f(4,n+2),f(8,n-2),'按绝对值内部正负分段解方程，再检查两根所在区间。','Solve for both branches and check the sign at each solution.'),
      n=>q(`解不等式 (x−${n})/(x＋2)＜0。求解集对应的开区间长度。`,`Solve (x − ${n})/(x + 2) < 0. Find the length of the resulting open interval.`,
        '求分母的零点','Find the zero of the denominator',-2,n+2,'在分子和分母的零点之间两者异号。用右端点减左端点。','The numerator and denominator have opposite signs between their zeros. Subtract the endpoints.')
    ]],
    ['geometry-trig','geometry',bi('几何与三角','Geometry and trigonometry'),[
      n=>q(`三角形两边为 ${n} cm 和 ${n+4} cm，夹角为 30°。求面积（cm²）。`,`Two sides of a triangle are ${n} cm and ${n+4} cm, with included angle 30°. Find the area in cm².`,
        '求夹角的正弦','Find the sine of the included angle',.5,n*(n+4)/4,'用两边乘夹角正弦再除以 2。','Multiply the sides and the sine of their included angle, then halve.'),
      n=>q(`圆半径 ${n} cm，扇形弧长为 ${2*n+1} cm。求扇形面积（cm²）。`,`A sector has radius ${n} cm and arc length ${2*n+1} cm. Find its area in cm².`,
        '求圆心角（弧度）的精确值','Find the exact central angle in radians',f(2*n+1,n),n*(2*n+1)/2,'弧长除以半径等于弧度。面积等于一半的半径乘弧长。','Divide the arc length by the radius for the angle. The area is half the radius times the arc length.'),
      n=>q(`在 0°≤θ≤360° 内，${n} cos θ＝−${n/2}。求较大的解（度）。`,`For 0° ≤ θ ≤ 360°, solve ${n} cos θ = −${n/2}. Find the greater solution in degrees.`,
        '求参考角（度）','Find the reference angle in degrees',60,240,'cos θ＝−1/2，参考角为 60°，取第三象限的解。','The cosine is −1/2. The reference angle is 60°, and the greater solution is in quadrant III.'),
      n=>q(`相对于水平面，塔顶的仰角为 45°。朝塔底沿水平地面前进 ${n} m 后，仰角变为 arctan(2)。求塔高（m）。忽略眼睛离地高度。`,`On level ground, the angle of elevation to a tower top is 45°. After moving ${n} m towards the tower, the angle is arctan(2). Ignoring eye height, find the height in metres.`,
        '求从第二个观察点到塔底的距离（m）','Find the distance from the second point to the tower base in metres',n,2*n,'远处的水平距离等于塔高。近处距离少了行走距离，且塔高等于近处距离的两倍。','The initial distance equals the height. The nearer distance is smaller by the walking distance and equals half the height.'),
      n=>q(`直线位置向量 r＝(${n},0,1)＋t(2,1,−1)。求线上距原点最近的点的 y 坐标。`,`A line has position vector r = (${n}, 0, 1) + t(2, 1, −1). Find the y-coordinate of the point on it closest to the origin.`,
        '求方向向量的模的平方','Find the squared length of the direction vector',6,f(1-2*n,6),'最近点的位置向量垂直于直线方向。令点积 2n−1＋6t＝0，且 y＝t。','At the nearest point the position vector is perpendicular to the direction. Set the dot product to zero and use y = t.'),
      n=>q(`某平面经过 (${n},1,0)，法向量为 (2,3,−1)。平面与 z 轴的交点，其 z 坐标是多少？`,`A plane passes through (${n}, 1, 0) with normal (2, 3, −1). Find the z-coordinate where it intersects the z-axis.`,
        '将平面写为 2x＋3y−z＝d，求 d','Write the plane as 2x + 3y − z = d and find d',2*n+3,-2*n-3,'将已知点代入求常数；再令 x＝y＝0。','Substitute the known point to obtain the constant, then set x and y to zero.'),
      n=>q(`向量 a＝(${n},1,0)，b＝(0,2,0)。求由这两向量张成的平行四边形面积。`,`Vectors a = (${n}, 1, 0) and b = (0, 2, 0) span a parallelogram. Find its area.`,
        '求 a×b 的 z 分量','Find the z-component of a × b',2*n,2*n,'叉积仅有 z 分量，平行四边形面积是叉积的模。','Only the z-component of the cross product is nonzero. Its magnitude is the area.'),
      n=>q(`设 θ 为锐角且 tan θ＝${n}。求 cos(2θ) 的精确值。`,`Let θ be acute with tan θ = ${n}. Find cos(2θ) exactly.`,
        '求 cos²θ','Find cos²θ',f(1,1+n*n),f(1-n*n,1+n*n),'用 cos²θ＝1/(1＋tan²θ)，再代入 cos(2θ)＝2cos²θ−1。','Use cos²θ = 1/(1 + tan²θ), then cos(2θ) = 2cos²θ − 1.')
    ]],
    ['statistics-probability','statistics',bi('统计与概率','Statistics and probability'),[
      n=>q(`某项目每次成功概率为 1/4，独立试做 ${n} 次。求至少成功一次的概率，保留四位小数。`,`A task succeeds with probability 1/4 on each of ${n} independent trials. Find the probability of at least one success to four decimal places.`,
        '求零次成功概率，保留四位小数','Find the probability of zero successes to four decimal places',r(.75**n,4),r(1-.75**n,4),'用 1 减去所有试做都失败的概率。','Subtract the probability that all trials fail from one.',true),
      n=>q(`X 服从正态分布，均值为 ${5*n}，标准差为 ${n}。取 Φ(1.5)＝0.9332，求 P(X＞${6.5*n})，保留四位小数。`,`X is normal with mean ${5*n} and standard deviation ${n}. Use Φ(1.5) = 0.9332 to find P(X > ${6.5*n}) to four decimal places.`,
        '求该阈值的标准分数','Find the standardized threshold',1.5,.0668,'标准化得 1.5，所求为右尾概率。','Standardize to 1.5 and take the upper tail.',true),
      n=>q(`某小组测得 x 的平均值是 ${n}、y 的平均值是 ${3*n+4}。y 对 x 的回归直线斜率为 3。求横坐标为样本 x 均值加 2 时的预测 y。`,`A sample has mean x of ${n} and mean y of ${3*n+4}. The regression line of y on x has slope 3. Predict y at two above the sample mean of x.`,
        '求回归直线的纵截距','Find the intercept of the regression line',4,3*n+10,'回归直线经过平均值点。横坐标从均值右移 2 时，预测值升高 6。','The regression line passes through the mean point. Two more in x adds six to the prediction.'),
      n=>q(`离散随机变量 X 取 0、${n}、${2*n} 的概率分别是 0.2、0.3、0.5。求 E(X)。`,`A discrete random variable X takes values 0, ${n} and ${2*n} with probabilities 0.2, 0.3 and 0.5. Find E(X).`,
        `求最大取值 ${2*n} 对期望的贡献`,`Find the contribution of the largest value ${2*n} to the expectation`,n,13*n/10,'用各个取值乘对应概率，再相加。','Multiply each outcome by its probability and add the products.'),
      n=>q(`甲箱有 ${n} 个红球、2 个蓝球；乙箱有 2 个红球、${n} 个蓝球。选甲箱的概率为 2/3，从选中箱随机抽一球。已知抽到红球，求选了甲箱的概率。`,`Box A contains ${n} red and two blue balls; box B has two red and ${n} blue. Choose A with probability 2/3, then draw from the chosen box. Given red, find the probability that A was chosen.`,
        '求抽到红球的总概率','Find the overall probability of drawing red',f(2*n+2,3*(n+2)),f(n,n+1),'用甲箱且抽到红球的概率除以抽到红球的总概率。','Divide the joint probability of choosing A and drawing red by the total probability of drawing red.',true),
      n=>q(`连续随机变量密度为 f(x)＝kx²，0≤x≤${n}，区间外为 0。求 E(X)。`,`A continuous variable has density f(x) = kx² on 0 ≤ x ≤ ${n} and zero elsewhere. Find E(X).`,
        '求 k 的精确值','Find k exactly',f(3,n**3),3*n/4,'令密度的积分为 1 求 k，再对 x 乘密度积分。','Normalize the density, then integrate x times the density.'),
      n=>q(`随机变量 X 以相等概率取 ${n} 和 ${3*n}。设 Y＝3X−4，求 Var(Y)。`,`A random variable X takes ${n} and ${3*n} with equal probability. Let Y = 3X − 4. Find Var(Y).`,
        '求 Var(X)','Find Var(X)',n*n,9*n*n,'两取值与均值的距离相同。平移不改变方差，乘以 3 会把方差放大 9 倍。','Both outcomes have the same distance from the mean. A translation leaves variance fixed and scaling by 3 multiplies it by nine.'),
      n=>q(`两个独立事件 A、B 的概率分别为 1/${n} 和 1/3。已知至少一个发生，求恰好一个发生的概率。`,`Independent events A and B have probabilities 1/${n} and 1/3. Given that at least one occurs, find the probability that exactly one occurs.`,
        '求至少一个事件发生的概率','Find the probability that at least one occurs',f(n+2,3*n),f(n+1,n+2),'把并集概率减去交集概率，得到恰好一个发生的概率，再除以并集概率。','Subtract the intersection from the union to get the probability of exactly one. Divide by the union probability.',true)
    ]],
    ['calculus','functions',bi('微积分','Calculus'),[
      n=>q(`曲线 y＝x³−${3*n*n}x。求其局部最小点的纵坐标。`,`The curve is y = x³ − ${3*n*n}x. Find the y-coordinate of its local minimum.`,
        '求局部最小点的横坐标','Find the x-coordinate of the local minimum',n,-2*n**3,'令导数为 0。正临界点处导数由负变正，把该横坐标代回曲线。','Set the derivative to zero. At the positive critical point the derivative changes from negative to positive. Substitute into the curve.'),
      n=>q(`直线 y＝${n}x 与 y＝x² 围出一块区域。求它的面积。`,`The line y = ${n}x and y = x² enclose a region. Find its area.`,
        '求非零交点的横坐标','Find the nonzero x-coordinate of intersection',n,f(n**3,6),'在两交点之间，用上方直线减去抛物线再积分。','Integrate the upper line minus the parabola between the intersections.'),
      n=>q(`矩形三边需围栏，第四边靠墙。可用围栏总长 ${4*n} m。求最大面积（m²）。`,`A rectangular enclosure uses ${4*n} m of fencing on three sides, with the fourth side along a wall. Find the maximum area in m².`,
        '求使面积最大的垂直墙边长度（m）','Find the optimum length perpendicular to the wall',n,2*n*n,'设宽为 x，面积等于 x 乘剩下的围栏长度。令面积导数为零并检查是最大值。','Write the area as width times the remaining fencing. Set the derivative to zero and check it gives a maximum.'),
      n=>q(`质点速度为 v(t)＝${n}−2t（m/s），0≤t≤${n}。求总路程（m）。`,`A particle has velocity v(t) = ${n} − 2t in m/s for 0 ≤ t ≤ ${n}. Find the total distance in metres.`,
        '求速度变号的时刻（s）','Find when the velocity changes sign in seconds',n/2,n*n/2,'速度图在轴的两侧各形成面积相同的三角形，路程为面积绝对值之和。','The velocity graph forms equal triangles on either side of the axis. Add the magnitudes of their areas.'),
      n=>q(`计算 ∫₀¹ ${n}x eˣ dx 的精确值。`,`Find the exact value of ∫₀¹ ${n}x eˣ dx.`,
        `取 u＝${n}x 时，求 du/dx`,`Find du/dx when u = ${n}x`,n,n,'分部积分得原函数为 x−1 与指数项及原系数的乘积，在上下限求差。','By parts the antiderivative is the coefficient times (x − 1)eˣ. Evaluate at the endpoints.'),
      n=>q(`设 y＞0 且 dy/dx＝−y²，y(0)＝1/${n}。求 y(4)。`,`Let y > 0 satisfy dy/dx = −y² and y(0) = 1/${n}. Find y(4).`,
        '求 1/y(0)','Find 1/y(0)',n,f(1,n+4),'分离变量得 1/y＝x＋C，用初值求 C。','Separate variables to get 1/y = x + C and apply the initial condition.'),
      n=>q(`求 limₓ→₀ sin(${n}x)/sin(2x)，角以弧度计。`,`Find limₓ→₀ sin(${n}x)/sin(2x), with angles in radians.`,
        `求 limₓ→₀ sin(${n}x)/x`,`Find limₓ→₀ sin(${n}x)/x`,n,n/2,'上下同除以 x，然后用 sin(u)/u 在零点的极限 1。','Divide numerator and denominator by x, then use the limit of sin(u)/u at zero.'),
      n=>q(`把 y＝(1＋${n}x)⁻¹ 在 x＝0 做麦克劳林展开。求 x³ 项系数。`,`Expand y = (1 + ${n}x)⁻¹ as a Maclaurin series. Find the coefficient of x³.`,
        '求 x² 项系数','Find the coefficient of x²',n*n,-(n**3),'几何级数的公比为 −nx。三次项是该公比的三次方。','Use the geometric series with ratio −nx. Its cubic term is the cube of that ratio.')
    ]]
  ];
  const routes=[
    {id:'ib-aa-sl',code:'IB AA',tierName:'SL',title:'IB Mathematics AA',label:bi('IB 数学 AA · SL','IB Mathematics AA · SL')},
    {id:'ib-aa-hl',code:'IB AA',tierName:'HL',title:'IB Mathematics AA',label:bi('IB 数学 AA · HL','IB Mathematics AA · HL')}
  ];
  const banks=globalThis.EachVeyaMathTiers.build(routes,domains,{
    prefix:'ib-aa',tierKey:'ibTier',formatKey:'ibFormat',startLevel:4,
    families:4,isProbability:built=>built.probability
  });
  globalThis.EachVeyaIBAA={routes,banks};
})();
