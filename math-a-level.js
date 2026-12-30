(function () {
  'use strict';
  const {questions,bilingual:bi}=globalThis.SmartStudyData;
  const paperNames = [
    bi('纯数学 1','Pure Mathematics 1'),bi('纯数学 2','Pure Mathematics 2'),bi('纯数学 3','Pure Mathematics 3'),
    bi('力学','Mechanics'),bi('概率统计 1','Probability & Statistics 1'),bi('概率统计 2','Probability & Statistics 2')
  ];
  const routes=[
    {id:'as-pure',code:'9709', label:bi('AS 纯数学','AS Pure Mathematics'), papers:[1,2]},
    {id:'as-mechanics',code:'9709', label:bi('AS 纯数学与力学','AS Pure Mathematics and Mechanics'),papers:[1,4]},
    {id:'as-statistics',code:'9709', label:bi('AS 纯数学与统计','AS Pure Mathematics and Statistics'),papers:[1,5]},
    {id:'a-mechanics',code:'9709', label:bi('A Level 力学与统计','A Level Mechanics and Statistics'),papers:[1,3,4,5]},
    {id:'a-statistics',code:'9709', label:bi('A Level 统计','A Level Statistics'),papers:[1,3,5,6]}
  ];
  const fraction=(a,b)=>b===1||b===1n?String(a):a+'/'+b;
  const round=(x,n=3)=>Number(x.toFixed(n));
  // Each recipe supplies a useful checkpoint and a final value. All three
  // formats share the same parameters and numerical scoring.
  const recipe=(key,label,topic,build)=>({key,label,topic,build});
  const problem=(stem,ask,step,intermediate,value,explanation)=>({stem,ask,step,intermediate,value,explanation});
  const papers=[
    [
      recipe('quadratics',bi('二次式与配方','Quadratics'),'algebra',n=>problem(
        bi('已知 f(x)＝x²−'+(2*n)+'x＋'+(n*n+3)+'。','Let f(x) = x² − '+(2*n)+'x + '+(n*n+3)+'.'),
        bi('求最小值。','Find the minimum value.'),bi('填入顶点的横坐标','Enter the vertex x-coordinate'),n,3,
        bi('配方得 f(x)＝(x−'+n+')²＋3。','Complete the square to get f(x) = (x − '+n+')² + 3.'))),
      recipe('functions',bi('复合与反函数','Functions and inverses'),'functions',n=>problem(
        bi('f(x)＝3x＋'+n+'，g(x)＝x−2。','Let f(x) = 3x + '+n+' and g(x) = x − 2.'),
        bi('若 f(g(x))＝'+(4*n)+'，求 x。','Find x such that f(g(x)) = '+(4*n)+'.'),bi('先求 g(x)','First find g(x)'),n,n+2,
        bi('由 3g(x)＋'+n+'＝'+(4*n)+' 得 g(x)＝'+n+'，再加 2。','Solving the outer function gives g(x) = '+n+'. Then add 2.'))),
      recipe('coordinates',bi('直线与坐标','Coordinate geometry'),'geometry',n=>problem(
        bi('直线经过 (0,'+n+') 和 (4,'+(n+12)+')。','A line passes through (0, '+n+') and (4, '+(n+12)+').'),
        bi('求横坐标为 7 时的纵坐标。','Find the y-coordinate when x = 7.'),bi('先求斜率','First find the gradient'),3,n+21,
        bi('斜率是 12÷4＝3，截距为 '+n+'，把 x＝7 代入。','The gradient is 12/4 = 3 and the intercept is '+n+'. Substitute x = 7.'))),
      recipe('circular',bi('弧度与扇形','Circular measure'),'geometry',n=>problem(
        bi('圆的半径为 '+(2*n)+' 厘米，扇形圆心角为 0.5 弧度。','A circle has radius '+(2*n)+' cm and a sector angle of 0.5 radians.'),
        bi('求扇形面积，单位为平方厘米。','Find the sector area in square centimetres.'),bi('先求弧长（厘米）','First find the arc length in cm'),n,n*n,
        bi('弧长为 rθ，扇形面积为弧长乘半径再除以 2。','The arc length is rθ. The area is half the product of arc length and radius.'))),
      recipe('trigonometry',bi('三角方程','Trigonometric equations'),'functions',n=>problem(
        bi('设 θ 以度为单位，0° ≤ θ ≤ 180°，且 '+n+' sin θ＝'+(n/2)+'。','In degrees, 0° ≤ θ ≤ 180° and '+n+' sin θ = '+(n/2)+'.'),
        bi('求较大的解，单位为度。','Find the larger solution in degrees.'),bi('先求 sin θ','First find sin θ'),.5,150,
        bi('sin θ＝1/2，两解为 30° 和 150°。','The sine is 1/2, giving 30° and 150° in this interval.'))),
      recipe('series',bi('等差数列','Arithmetic series'),'algebra',n=>problem(
        bi('等差数列首项为 '+n+'，公差为 3。','An arithmetic progression starts at '+n+' with common difference 3.'),
        bi('求前 8 项之和。','Find the sum of the first eight terms.'),bi('先求第 8 项','First find the eighth term'),n+21,8*n+84,
        bi('第 8 项为首项加 7 个公差，乘首末项平均值以求和。','Add seven common differences to get the eighth term. Multiply the mean of the endpoints by eight.'))),
      recipe('differentiation',bi('导数与切线','Differentiation'),'functions',n=>problem(
        bi('曲线 y＝x²＋'+n+'x。','Consider the curve y = x² + '+n+'x.'),
        bi('求 x＝3 处切线的纵截距。','Find the y-intercept of the tangent at x = 3.'),bi('先求切线斜率','First find the gradient of the tangent'),6+n,-9,
        bi('斜率为 6＋'+n+'，切点纵坐标为 9＋3×'+n+'。用 y−mx 求截距。','The gradient is 6 + '+n+' and the point has y-coordinate 9 + 3 × '+n+'. The intercept is y − mx.'))),
      recipe('integration',bi('定积分与面积','Integration'),'functions',n=>problem(
        bi('y＝'+n+'x＋2，取 x 从 1 到 3。','Consider y = '+n+'x + 2 from x = 1 to x = 3.'),
        bi('求曲线与 x 轴之间的面积。','Find the area between the graph and the x-axis.'),bi('先求 x＝3 时的函数值','First find y at x = 3'),3*n+2,4*n+4,
        bi('用原函数 '+fraction(n,2)+'x²＋2x 在 3 和 1 的差，或算梯形面积。','Evaluate '+fraction(n,2)+'x² + 2x at 3 and 1 and subtract, or use the trapezium area.')))
    ],
    [
      recipe('algebra',bi('多项式余数','Algebra and remainders'),'algebra',n=>problem(
        bi('P(x)＝x³−'+n+'x＋2。','Let P(x) = x³ − '+n+'x + 2.'),
        bi('P(x) 除以 x−2 的余数是多少？','Find the remainder when P(x) is divided by x − 2.'),bi('先求除式的零点','First find the zero of the divisor'),2,10-2*n,
        bi('由余数定理，余数是 P(2)＝8−2×'+n+'＋2。','By the remainder theorem, the remainder is P(2) = 8 − 2 × '+n+' + 2.'))),
      recipe('logs',bi('指数与对数','Exponentials and logarithms'),'functions',n=>problem(
        bi('已知 log₂(x)＋log₂(4)＝'+n+'，且 x＞0。','Given log₂(x) + log₂(4) = '+n+' and x > 0.'),
        bi('求 x。','Find x.'),bi('先求 log₂(x)','First find log₂(x)'),n-2,2**(n-2),
        bi('log₂(4)＝2，所以 x＝2 的 '+(n-2)+' 次幂。','Since log₂(4) = 2, raise 2 to the power '+(n-2)+'.'))),
      recipe('trig',bi('三角恒等式','Trigonometry'),'functions',n=>problem(
        bi('θ 为锐角，tan θ＝'+fraction(n,3)+'。','An acute angle θ satisfies tan θ = '+fraction(n,3)+'.'),
        bi('求 cos²θ。','Find cos²θ.'),bi('先求 tan²θ','First find tan²θ'),fraction(n*n,9),fraction(9,n*n+9),
        bi('用 1＋tan²θ＝1/cos²θ。','Use 1 + tan²θ = 1/cos²θ.'))),
      recipe('derivative',bi('链式求导','Differentiation'),'functions',n=>problem(
        bi('y＝(x²＋'+n+')³。','Let y = (x² + '+n+')³.'),
        bi('求 x＝1 时的 dy/dx。','Find dy/dx at x = 1.'),bi('先求内层函数在 x＝1 处的值','First find the inner function at x = 1'),n+1,6*(n+1)**2,
        bi('用链式法则，dy/dx＝3(x²＋'+n+')²×2x。','Use the chain rule: dy/dx = 3(x² + '+n+')² × 2x.'))),
      recipe('integral',bi('线性内函数积分','Integration'),'functions',n=>problem(
        bi('取 0 ≤ x ≤ 2，函数为 (2x＋'+n+')²。','Consider (2x + '+n+')² over 0 ≤ x ≤ 2.'),
        bi('求定积分的精确值。','Find the exact definite integral.'),bi('先求上限处括号内的值','First find the inner expression at the upper limit'),n+4,fraction((n+4)**3-n**3,6),
        bi('原函数为 (2x＋'+n+')³/6，在上、下限求值相减。','An antiderivative is (2x + '+n+')³/6. Subtract its value at the lower limit.'))),
      recipe('iteration',bi('数值迭代','Numerical iteration'),'algebra',n=>problem(
        bi('用 xₖ₊₁＝('+n+'＋xₖ)/2 迭代，初值 x₀＝0。','Use xₖ₊₁ = ('+n+' + xₖ)/2 with x₀ = 0.'),
        bi('求 x₂ 的精确值。','Find the exact value of x₂.'),bi('先求 x₁','First find x₁'),fraction(n,2),fraction(3*n,4),
        bi('第一步得 '+fraction(n,2)+'；代回迭代式，再等分。','The first iterate is '+fraction(n,2)+'. Substitute this into the recurrence for the second iterate.')))
    ],
    [
      recipe('partial-fractions',bi('部分分式','Partial fractions'),'algebra',n=>problem(
        bi('(x＋'+n+')/[(x−1)(x＋2)]＝A/(x−1)＋B/(x＋2)。','Write (x + '+n+')/[(x − 1)(x + 2)] = A/(x − 1) + B/(x + 2).'),
        bi('求 B。','Find B.'),bi('先求 A','First find A'),fraction(n+1,3),fraction(2-n,3),
        bi('同乘分母后分别令 x＝1、−2。','Multiply by the common denominator, then set x = 1 and x = −2 respectively.'))),
      recipe('log-model',bi('对数化线性模型','Logarithmic models'),'functions',n=>problem(
        bi('已知 y＝Ae^(kx)，在 x＝0 时 y＝'+n+'，在 x＝2 时 y＝'+n+'e⁶。','Let y = Ae^(kx), with y = '+n+' at x = 0 and y = '+n+'e⁶ at x = 2.'),
        bi('求 k。','Find k.'),bi('先求 A','First find A'),n,3,
        bi('A 是 x＝0 的值；取自然对数从 e^(2k)＝e⁶ 得 2k＝6。','A is the value at x = 0. Taking logs of e^(2k) = e⁶ gives 2k = 6.'))),
      recipe('double-angle',bi('倍角公式','Trigonometric identities'),'functions',n=>problem(
        bi('θ 为锐角，tan θ＝'+fraction(n,2)+'。','An acute angle θ satisfies tan θ = '+fraction(n,2)+'.'),
        bi('求 sin(2θ)。','Find sin(2θ).'),bi('先求 cos²θ','First find cos²θ'),fraction(4,4+n*n),fraction(4*n,4+n*n),
        bi('sin(2θ)＝2tanθ·cos²θ，且 cos²θ＝1/(1＋tan²θ)。','Use sin(2θ) = 2tanθ cos²θ and cos²θ = 1/(1 + tan²θ).'))),
      recipe('implicit',bi('隐函数求导','Implicit differentiation'),'functions',n=>problem(
        bi('曲线 x²＋y²＝'+(9+n*n)+' 经过 (3,'+n+')。','The curve x² + y² = '+(9+n*n)+' passes through (3, '+n+').'),
        bi('求该点法线的斜率。','Find the gradient of the normal at the point.'),bi('先求切线斜率','First find the tangent gradient'),fraction(-3,n),fraction(n,3),
        bi('隐式求导得 y′＝−x/y；法线斜率是切线斜率的负倒数。','Differentiate implicitly to get y′ = −x/y. The normal has the negative reciprocal gradient.'))),
      recipe('by-parts',bi('分部积分','Integration by parts'),'functions',n=>problem(
        bi('用分部积分对 '+n+'x eˣ 从 0 到 1 积分。','Integrate '+n+'x eˣ from x = 0 to 1 using integration by parts.'),
        bi('求积分的精确值。','Find the exact integral.'),bi('取 u 为含 x 的一次因子，填入 du/dx','Take u as the linear factor in x. Enter du/dx'),n,n,
        bi('原函数为 '+n+'(x−1)eˣ，在 1 处为 0，在 0 处为 −'+n+'。','An antiderivative is '+n+'(x − 1)eˣ. Its values at 1 and 0 are 0 and −'+n+'.'))),
      recipe('numerical-root',bi('根的数值逼近','Numerical solution'),'algebra',n=>problem(
        bi('求方程 x²＝'+(n*n+1)+' 的正根，可用 xₖ₊₁＝(xₖ＋'+(n*n+1)+'/xₖ)/2，初值 x₀＝'+n+'。','Approximate the positive root of x² = '+(n*n+1)+' by xₖ₊₁ = (xₖ + '+(n*n+1)+'/xₖ)/2, starting at x₀ = '+n+'.'),
        bi('求 x₂，保留三位小数。','Find x₂ to three decimal places.'),bi('先求 x₁ 的精确值','First find x₁ exactly'),fraction(2*n*n+1,2*n),
        round(((2*n*n+1)/(2*n)+(n*n+1)/((2*n*n+1)/(2*n)))/2),
        bi('两次把上一项代入；中间不舍入，最后才保留三位小数。','Substitute the previous iterate twice, rounding only the final result.'))),
      recipe('vectors',bi('向量与点积','Vectors and scalar products'),'geometry',n=>problem(
        bi('设向量 a＝('+n+',2,−1)，b＝(3,−1,2)。','Let a = ('+n+', 2, −1) and b = (3, −1, 2).'),
        bi('求 (a＋b)·b。','Find (a + b) · b.'),bi('先求 a·b','First find a · b'),3*n-4,3*n+10,
        bi('a·b＝3×'+n+'−4，b·b＝14，利用点积的分配律。','The products are a · b = 3 × '+n+' − 4 and b · b = 14. Distribute the scalar product.'))),
      recipe('differential',bi('可分离微分方程','Differential equations'),'functions',n=>problem(
        bi('当 x＞0 时，dy/dx＝2xy，且 y(1)＝'+n+'。','For x > 0, dy/dx = 2xy and y(1) = '+n+'.'),
        bi('求 y(2)/e³ 的值。','Find y(2)/e³.'),bi('先求 y 从 x＝1 到 x＝2 的指数增量','First find the change in the exponent from x = 1 to x = 2'),3,n,
        bi('分离变量得 ln y＝x²＋C，故 y(2)＝'+n+'e³。','Separate variables to get ln y = x² + C. Hence y(2) = '+n+'e³.'))),
      recipe('complex',bi('复数及其模','Complex numbers'),'algebra',n=>problem(
        bi('设 z＝'+n+'＋2i。','Let z = '+n+' + 2i.'),
        bi('求 z² 的实部。','Find the real part of z².'),bi('先求 z 的模平方','First find the squared modulus of z'),n*n+4,n*n-4,
        bi('模平方是实部平方加虚部平方；展开 z² 时 i²＝−1。','The squared modulus adds the squares of the two parts. When expanding z², use i² = −1.')))
    ],
    [
      recipe('equilibrium',bi('受力与平衡','Forces and equilibrium'),'arithmetic',n=>problem(
        bi('一个木箱用两条竖直轻绳悬挂并保持平衡。木箱重 '+(10*n)+' N，第一条绳张力为 '+(4*n)+' N。','A box of weight '+(10*n)+' N is in equilibrium, suspended by two vertical light strings. The first tension is '+(4*n)+' N.'),
        bi('求第二条绳的张力，单位 N。','Find the second tension in newtons.'),bi('先求两条绳的张力之和（N）','First find the sum of the tensions in N'),10*n,6*n,
        bi('竖直合力为零，向上的张力和等于重力。','The net vertical force is zero, so total upward tension equals the weight.'))),
      recipe('kinematics',bi('直线运动','Straight-line kinematics'),'functions',n=>problem(
        bi('质点以 '+n+' m/s 的初速度和 2 m/s² 的恒加速度沿直线行进 4 秒。','A particle moves in a straight line for 4 s with initial speed '+n+' m/s and constant acceleration 2 m/s².'),
        bi('求位移，单位 m。','Find the displacement in metres.'),bi('先求末速度（m/s）','First find the final speed in m/s'),n+8,4*n+16,
        bi('用 v＝u＋at，位移为平均速度乘时间。','Use v = u + at, then multiply the mean velocity by the time.'))),
      recipe('momentum',bi('动量守恒','Momentum'),'algebra',n=>problem(
        bi('质量为 2 kg 的小车以 '+(3*n)+' m/s 撞上静止的 4 kg 小车，随后两车连在一起。外界冲量可忽略。','A 2 kg trolley travelling at '+(3*n)+' m/s hits a stationary 4 kg trolley. They stick together. Neglect external impulse.'),
        bi('求共同速度，单位 m/s。','Find their common speed in m/s.'),bi('先求碰撞前的总动量','First find the initial total momentum'),6*n,n,
        bi('总动量守恒，除以连接后的总质量 6 kg。','Conserve total momentum and divide by the combined mass of 6 kg.'))),
      recipe('newton',bi('净力与加速度','Newton’s laws'),'algebra',n=>problem(
        bi('质量为 3 kg 的物体在水平面上受 '+(6*n)+' N 向右的力和 '+(3*n)+' N 向左的阻力。','A 3 kg object on a horizontal surface is pulled rightward by '+(6*n)+' N and opposed by a '+(3*n)+' N resistance.'),
        bi('求向右的加速度，单位 m/s²。','Find the rightward acceleration in m/s².'),bi('先求向右的合力（N）','First find the rightward resultant in N'),3*n,n,
        bi('相反方向的力相减，再用 a＝F/m。','Subtract the opposing forces and apply a = F/m.'))),
      recipe('work',bi('功、能与功率','Work, energy and power'),'arithmetic',n=>problem(
        bi('机器用恒定 '+(5*n)+' N 的水平力沿力的方向推动箱子 12 m，历时 6 s。','A machine pushes a box 12 m in the direction of a constant horizontal force of '+(5*n)+' N. This takes 6 s.'),
        bi('求平均功率，单位 W。','Find the mean power in watts.'),bi('先求做功（J）','First find the work done in joules'),60*n,10*n,
        bi('做功等于力乘位移，再除以时间得到平均功率。','Work is force times displacement. Divide by time to obtain mean power.')))
    ],
    [
      recipe('data',bi('数据表示与平均数','Data and averages'),'statistics',n=>problem(
        bi('分数 '+n+'、'+(n+3)+'、'+(n+6)+' 的频数分别为 2、3、1。','Scores '+n+', '+(n+3)+' and '+(n+6)+' have frequencies 2, 3 and 1 respectively.'),
        bi('求平均分的精确值。','Find the exact mean.'),bi('先求总分','First find the sum of scores'),6*n+15,fraction(6*n+15,6),
        bi('按频数加权求和，再除以 6。','Weight each score by its frequency, then divide the total by six.'))),
      recipe('counting',bi('排列与组合','Permutations and combinations'),'statistics',n=>problem(
        bi('从 '+n+' 位不同候选人中选两位。','Two people are chosen from '+n+' distinct candidates.'),
        bi('若不区分职位，人数搭配有几种？','How many pairs are possible if the two positions are identical?'),bi('先求区分两个职位的安排数','First count arrangements with distinct positions'),n*(n-1),n*(n-1)/2,
        bi('每种不分顺序的配对对应两种有序安排。','Each unordered pair corresponds to two ordered arrangements.'))),
      recipe('probability',bi('不放回概率','Probability'),'statistics',n=>problem(
        bi('袋里有 '+n+' 个红球和 3 个蓝球，等概率抽两次，不放回。','A bag has '+n+' red balls and 3 blue balls. Draw two uniformly without replacement.'),
        bi('求一红一蓝的概率。','Find the probability of one red and one blue.'),bi('先求先红后蓝的概率','First find the probability of red then blue'),fraction(3*n,(n+3)*(n+2)),fraction(6*n,(n+3)*(n+2)),
        bi('两个顺序对称，各有概率 '+fraction(3*n,(n+3)*(n+2))+'，相加。','The two orders have equal probability '+fraction(3*n,(n+3)*(n+2))+'. Add them.'))),
      recipe('binomial',bi('离散与二项分布','Discrete and binomial distributions'),'statistics',n=>problem(
        bi('X 服从二项分布 B('+n+', 1/4)。','Let X follow a binomial distribution B('+n+', 1/4).'),
        bi('求 X 的方差。','Find the variance of X.'),bi('先求数学期望','First find the expectation'),fraction(n,4),fraction(3*n,16),
        bi('E(X)＝np，Var(X)＝np(1−p)。','Use E(X) = np and Var(X) = np(1 − p).'))),
      recipe('normal',bi('正态分布与标准化','Normal distribution'),'statistics',n=>problem(
        bi('X 服从均值为 '+(10*n)+'、标准差为 5 的正态分布。','X is normally distributed with mean '+(10*n)+' and standard deviation 5.'),
        bi('给定 Φ(1)＝0.8413，求 P(X＞'+(10*n+5)+')，保留四位小数。','Given Φ(1) = 0.8413, find P(X > '+(10*n+5)+') to four decimal places.'),bi('先求阈值的标准分数 z','First find the standardised threshold z'),1,.1587,
        bi('阈值比均值高一个标准差；右尾概率为 1−Φ(1)。','The threshold is one standard deviation above the mean. Subtract Φ(1) from one.')))
    ],
    [
      recipe('poisson',bi('泊松分布','Poisson distribution'),'statistics',n=>problem(
        bi('X 服从均值为 '+n+' 的泊松分布。','Let X follow a Poisson distribution with mean '+n+'.'),
        bi('求 P(X＝2)/P(X＝0)。','Find P(X = 2)/P(X = 0).'),bi('先求 P(X＝1)/P(X＝0)','First find P(X = 1)/P(X = 0)'),n,n*n/2,
        bi('P(X＝0)＝e^(−λ)，P(X＝2)＝λ²e^(−λ)/2，指数项抵消。','P(X = 0) = e^(−λ) and P(X = 2) = λ²e^(−λ)/2, so the common factor cancels.'))),
      recipe('linear-combinations',bi('随机变量线性组合','Linear combinations of random variables'),'statistics',n=>problem(
        bi('独立随机变量 X、Y 的方差分别为 '+n+' 和 4。设 Z＝2X−Y。','Independent random variables X and Y have variances '+n+' and 4. Let Z = 2X − Y.'),
        bi('求 Z 的方差。','Find Var(Z).'),bi('先求 2X 的方差','First find Var(2X)'),4*n,4*n+4,
        bi('倍数的平方乘方差。独立时相减的两个随机变量方差仍相加。','Square the coefficient when scaling variance. Independent variances add even in a difference.'))),
      recipe('density',bi('连续随机变量','Continuous random variables'),'statistics',n=>problem(
        bi('连续型随机变量的密度为 f(x)＝kx（0≤x≤'+n+'），其余处为 0。','A continuous random variable has density f(x) = kx for 0 ≤ x ≤ '+n+' and zero elsewhere.'),
        bi('求 P(X≤'+fraction(n,2)+')。','Find P(X ≤ '+fraction(n,2)+').'),bi('先求 k','First find k'),fraction(2,n*n),fraction(1,4),
        bi('积分总面积为 1，得 k＝2/n²；前半段的面积占四分之一。','The total integral gives k = 2/n². Integrating up to half the endpoint gives one quarter.'))),
      recipe('sampling',bi('抽样与估计','Sampling and estimation'),'statistics',n=>problem(
        bi('总体服从正态分布，标准差为 '+(3*n)+'。抽取 '+(n*n)+' 个独立观测，样本平均数为 40。给定 95% 正态置信区间临界值 1.96。','The population is normally distributed with standard deviation '+(3*n)+'. A random sample of '+(n*n)+' independent observations has mean 40. Use the 95% normal critical value 1.96.'),
        bi('求均值置信区间的上限。','Find the upper endpoint of the confidence interval for the mean.'),bi('先求样本均值的标准误','First find the standard error of the mean'),3,45.88,
        bi('标准误为 σ/√样本量＝3，上限为 40＋1.96×3。','The standard error is σ/√sample size = 3. The upper endpoint is 40 + 1.96 × 3.'))),
      recipe('hypothesis',bi('假设检验','Hypothesis testing'),'statistics',n=>problem(
        bi('原假设下 X 服从均值为 '+n/2+' 的泊松分布。单侧备择假设为均值减小，观察到 X＝0。','Under H₀, X is Poisson with mean '+n/2+'. The one-sided alternative is a smaller mean, and the observed count is zero.'),
        bi('求 p 值，保留三位小数。','Find the p-value to three decimal places.'),bi('先填所用尾部的最大计数','Enter the greatest count included in the relevant tail'),0,round(Math.exp(-n/2)),
        bi('备择方向向下，尾概率只有 P(X＝0)＝e^(−λ)。','Use the lower tail. The entire probability here is P(X = 0) = e^(−λ).')))
    ]
  ];

  function optionsFor(value, probability, answer) {
    const {numerator,denominator}=globalThis.EachVeyaAi.parseNumber(String(value));
    const alternatives=probability
      ? [fraction(numerator,2n*denominator),fraction(numerator+denominator,2n*denominator),fraction(3n*numerator+denominator,4n*denominator)]
      : [-2n,1n,3n].map(delta=>fraction(numerator+delta*denominator,denominator));
    alternatives.splice(answer,0,String(value));
    return {answer,options:alternatives.map(value=>bi(value,value))};
  }

  // A second structure per syllabus topic adds a different method or context.
  const advanced=[
    [
      n=>problem(bi(`直线 y＝kx−${n*n} 与抛物线 y＝x² 相切，k＞0。`,`The line y = kx − ${n*n} is tangent to y = x², with k > 0.`),
        bi('求 k。','Find k.'),bi('求切点的横坐标','Find the x-coordinate of tangency'),n,2*n,
        bi('交点方程 x²−kx＋n² 有重根。令判别式为零，再取正根。','The intersection quadratic has a double root. Set its discriminant to zero and choose the positive value of k.')),
      n=>problem(bi(`f(x)＝(x−${n})²＋1，定义域 x≥${n}。`,`Let f(x) = (x − ${n})² + 1 for x ≥ ${n}.`),
        bi('求 f⁻¹(26)。','Find f⁻¹(26).'),bi('求 x−顶点横坐标的非负值','Find the non-negative displacement from the vertex'),5,n+5,
        bi('令 f(x)＝26，故 (x−顶点横坐标)²＝25。定义域限定取正平方根。','Set f(x) = 26. The domain selects the positive square root of 25.')),
      n=>problem(bi(`圆 (x−${n})²＋(y−2)²＝25 上有一点 (${n+3},6)。`,`The point (${n+3}, 6) is on the circle (x − ${n})² + (y − 2)² = 25.`),
        bi('求该点的切线与 x 轴交点的横坐标。','Find the x-intercept of the tangent at this point.'),bi('求切线斜率','Find the tangent gradient'),'-3/4',n+11,
        bi('半径的斜率为 4/3，切线斜率为 −3/4。从切点下降 6，向右移动 8。','The radius has gradient 4/3, so the tangent has gradient −3/4. A drop of 6 takes a run of 8.')),
      n=>problem(bi(`一个扇形的半径为 ${n} cm，周长（含两条半径）为 ${3*n+1} cm。`,`A sector has radius ${n} cm and perimeter ${3*n+1} cm, including both radii.`),
        bi('求扇形面积（cm²）。','Find the sector area in cm².'),bi('求弧长（cm）','Find the arc length in cm'),n+1,n*(n+1)/2,
        bi('周长减两条半径得到弧长 l。扇形面积是 rl/2。','Subtract the two radii from the perimeter to get arc length l. The area is rl/2.')),
      n=>problem(bi(`0°≤θ≤180°，且 cos(2θ−${n}°)＝0。`,`For 0° ≤ θ ≤ 180°, cos(2θ − ${n}°) = 0.`),
        bi('求较大的 θ（°）。','Find the larger θ in degrees.'),bi('求区间内较小的 θ（°）','Find the smaller θ in degrees'),(90+n)/2,(270+n)/2,
        bi('在所给范围内，括号内角度为 90° 或 270°，再解 θ。','The angle inside the cosine can be 90° or 270° in the stated interval. Solve for θ.')),
      n=>problem(bi(`某等比数列首项为 ${n}，公比为 −1/2。`,`A geometric progression has first term ${n} and common ratio −1/2.`),
        bi('求其无穷项和。','Find the sum to infinity.'),bi('先求第二项','Find the second term first'),-n/2,fraction(2*n,3),
        bi('公比绝对值小于 1。用首项除以 1−公比。','The common ratio has absolute value below one. Divide the first term by one minus the ratio.')),
      n=>problem(bi(`曲线 y＝x³−${3*n*n}x＋1。`,`Consider y = x³ − ${3*n*n}x + 1.`),
        bi('求局部最小点的纵坐标。','Find the y-coordinate of the local minimum.'),bi('求局部最小点的横坐标','Find the x-coordinate of the local minimum'),n,1-2*n**3,
        bi('一阶导为零得 x＝±n。正根处二阶导为正，再代回原式。','The first derivative vanishes at ±n. At the positive root the second derivative is positive. Substitute into the original curve.')),
      n=>problem(bi(`直线 y＝${n}x 与曲线 y＝x² 围成封闭区域。`,`The line y = ${n}x and the curve y = x² enclose a region.`),
        bi('求封闭区域的面积。','Find the enclosed area.'),bi('求较大交点的横坐标','Find the greater x-coordinate of intersection'),n,fraction(n**3,6),
        bi('两交点之间直线在上，积分 ∫(nx−x²) dx，从 0 到 n。','The line is higher between the intersections. Integrate nx − x² from zero to n.'))
    ],
    [
      n=>problem(bi(`P(x)＝x³＋ax＋${2*n}，且 x＋2 是 P(x) 的因式。`,`Let P(x) = x³ + ax + ${2*n}. The factor x + 2 divides P(x).`),
        bi('求 P(x) 除以 x−1 的余数。','Find the remainder on dividing P(x) by x − 1.'),bi('求系数 a','Find the coefficient a'),n-4,3*n-3,
        bi('由 P(−2)＝0 得 a，再求 P(1)。','Find a from P(−2) = 0, then evaluate P(1).')),
      n=>problem(bi(`一种材料的质量每 3 小时变为原来的 1/2。初始质量为 ${8*n} g。`,`A material halves in mass every three hours. Its initial mass is ${8*n} g.`),
        bi(`经过多少小时，质量首次降至 ${n/2} g？`,`After how many hours does the mass first reach ${n/2} g?`),bi('求初始质量与目标质量之比','Find the ratio of initial to target mass'),16,12,
        bi('16＝2⁴，需要四个半衰期，总时间 12 小时。','A factor of 16 means four half-lives, which take 12 hours.')),
      n=>problem(bi(`θ 为钝角，且 sinθ＝${fraction(2*n,n*n+1)}。`,`An obtuse angle θ satisfies sin θ = ${fraction(2*n,n*n+1)}.`),
        bi('求 tanθ 的精确值。','Find the exact value of tan θ.'),bi('求 cosθ 的精确值','Find the exact value of cos θ'),fraction(1-n*n,n*n+1),fraction(2*n,1-n*n),
        bi('由单位圆恒等式求 cosθ 的绝对值，钝角取负，再以 sinθ 除以 cosθ。','Use the Pythagorean identity, take negative cosine for an obtuse angle, then divide sine by cosine.')),
      n=>problem(bi(`曲线 y＝e^(2x)＋${n}x，通过 (0,1)。`,`The curve y = e^(2x) + ${n}x passes through (0, 1).`),
        bi('求该点法线的斜率。','Find the normal gradient at this point.'),bi('求切线斜率','Find the tangent gradient'),n+2,fraction(-1,n+2),
        bi('在 x＝0 处，指数项的导数为 2。法线斜率为切线斜率的负倒数。','The exponential contributes 2 to the derivative at zero. The normal gradient is the negative reciprocal.')),
      n=>problem(bi(`在区间 0≤x≤3，取 y＝e^(kx) 且 k＝${n}。`,`For 0 ≤ x ≤ 3 let y = e^(kx), where k = ${n}.`),
        bi('将定积分写成 A(e^(3k)−1)，求 A。','Write the definite integral as A(e^(3k) − 1). Find A.'),bi('求导后 e^(kx) 的系数','Give the coefficient of e^(kx) after differentiation'),n,fraction(1,n),
        bi('e^(kx) 的导数带系数 k，原函数需除以 k，再代入积分上下限。','Differentiation brings down k. Divide by k in the antiderivative, then substitute the endpoints.')),
      n=>problem(bi(`设 f(x)＝x³＋x−${n**3+n+1}。正根已经被限制在 [${n},${n+1}] 内。`,`Let f(x) = x³ + x − ${n**3+n+1}. Its positive root is bracketed by [${n}, ${n+1}].`),
        bi('做一次二分后，求保留区间的上端点。','Find the upper endpoint of the retained bracket after one bisection.'),bi('求 f 在区间中点的值','Evaluate f at the midpoint'),(n+.5)**3+(n+.5)-(n**3+n+1),n+.5,
        bi('左端函数值为负，中点函数值为正，因此保留左半区间。','The sign changes between the left endpoint and the midpoint, so retain the left half.'))
    ],
    [
      n=>problem(bi(`(${n}x＋3)/[(x−1)(x＋2)²]＝A/(x−1)＋B/(x＋2)＋C/(x＋2)²。`,`(${n}x + 3)/[(x − 1)(x + 2)²] = A/(x − 1) + B/(x + 2) + C/(x + 2)².`),
        bi('求 C。','Find C.'),bi('先求 A','Find A first'),fraction(n+3,9),fraction(2*n-3,3),
        bi('同乘分母。令 x＝1 求 A；令 x＝−2，得到 −3C＝3−2n。','Multiply by the denominator. Set x = 1 to find A and x = −2 to get −3C = 3 − 2n.')),
      n=>problem(bi(`y＝Axᵏ，A＞0。图像经过 (1,${n}) 与 (3,${27*n})。`,`A model y = Axᵏ with A > 0 passes through (1, ${n}) and (3, ${27*n}).`),
        bi('求 x＝2 时的 y。','Find y at x = 2.'),bi('先求指数 k','Find the exponent k first'),3,8*n,
        bi('两点的 y 值之比为 27，故 3ᵏ＝27。再用 x＝1 求 A，并代入 x＝2。','The ratio of the y-values is 27, so 3ᵏ = 27. Read A at x = 1, then evaluate at x = 2.')),
      n=>problem(bi(`θ 是锐角，且 cos(2θ)＝${fraction(1-n*n,n*n+1)}。`,`The acute angle θ satisfies cos(2θ) = ${fraction(1-n*n,n*n+1)}.`),
        bi('求 tan²θ。','Find tan²θ.'),bi('先求 cos²θ','Find cos²θ first'),fraction(1,n*n+1),n*n,
        bi('用 cos²θ＝(1＋cos(2θ))/2，再用 tan²θ＝1/cos²θ−1。','Use cos²θ = (1 + cos(2θ))/2, then tan²θ = 1/cos²θ − 1.')),
      n=>problem(bi(`参数曲线为 x＝t²＋${n}，y＝t³−3t。`,`A parametric curve is given by x = t² + ${n}, y = t³ − 3t.`),
        bi(`求横坐标为 ${2*n} 且 t＞0 时的 dy/dx，保留三位小数。`,`Find dy/dx where x = ${2*n} and t > 0, to three decimal places.`),
        bi('先填此处的 t²','Find t² at this point'),n,round((3*n-3)/(2*Math.sqrt(n))),
        bi('先从 x 求 t。用 (dy/dt)/(dx/dt)＝(3t²−3)/(2t)。','Find t from x. Use (dy/dt)/(dx/dt) = (3t² − 3)/(2t).')),
      n=>problem(bi(`对 ${n}x/(x²＋4) 从 0 到 2 积分。`,`Integrate ${n}x/(x² + 4) from 0 to 2.`),
        bi('将积分写成 A ln 2，求 A。','Write the integral as A ln 2. Find A.'),bi('在代换 u＝x²＋4 下，求积分上限','Find the upper bound under u = x² + 4'),8,n/2,
        bi('由 du＝2x dx，积分变为 (n/2)∫1/u du，上下限为 4 和 8。','Since du = 2x dx, integrate (n/2)/u between 4 and 8.')),
      n=>problem(bi(`用迭代 xₖ₊₁＝√(${n*n}＋2xₖ)，初值 x₀＝${n}。`,`Use xₖ₊₁ = √(${n*n} + 2xₖ) with x₀ = ${n}.`),
        bi('求 x₂，保留三位小数。','Find x₂ to three decimal places.'),bi('填写 x₁² 的精确值','Enter the exact value of x₁²'),n*n+2*n,round(Math.sqrt(n*n+2*Math.sqrt(n*n+2*n))),
        bi('先对第一步求平方根，再用未舍入的 x₁ 代入第二步。','Take the square root in the first step. Use the unrounded x₁ for the second step.')),
      n=>problem(bi(`直线经过点 (${n},1,0)，方向向量为 (2,1,−1)。`,`A line passes through (${n}, 1, 0) with direction vector (2, 1, −1).`),
        bi('求线上到原点距离最短的点的 y 坐标。','Find the y-coordinate of the point on the line nearest to the origin.'),
        bi('用起点加 t 倍方向向量表示直线，求此点的 t','Find t when the line is parametrised from the given point'),fraction(-2*n-1,6),fraction(5-2*n,6),
        bi('最近点的位置向量与方向向量垂直。点积为 2n＋1＋6t，令其为零。','The position of the closest point is perpendicular to the direction vector. Set the dot product 2n + 1 + 6t to zero.')),
      n=>problem(bi(`y＞0，dy/dx＝−y²，且 y(0)＝1/${n}。`,`Let y > 0 satisfy dy/dx = −y² and y(0) = 1/${n}.`),
        bi('求 y(3)。','Find y(3).'),bi('求 1/y(0)','Find 1/y(0)'),n,fraction(1,n+3),
        bi('分离变量可得 1/y＝x＋C。代入初值确定 C，再令 x＝3。','Separating variables gives 1/y = x + C. Use the initial condition and then set x = 3.')),
      n=>problem(bi(`设 z＝${n}＋3i。`,`Let z = ${n} + 3i.`),
        bi('求 1/z 的虚部。','Find the imaginary part of 1/z.'),bi('先求 |z|²','Find |z|² first'),n*n+9,fraction(-3,n*n+9),
        bi('乘以共轭得到 1/z＝(n−3i)/(n²＋9)。','Multiply by the conjugate to get 1/z = (n − 3i)/(n² + 9).'))
    ],
    [
      n=>problem(bi(`重为 ${5*n} N 的木箱静止在粗糙斜面上。斜面的倾角 θ 满足 sinθ＝3/5，cosθ＝4/5。木箱仅受重力和斜面的作用力。`,`A box of weight ${5*n} N rests on a rough incline with sin θ = 3/5 and cos θ = 4/5. Only its weight and the contact forces act.`),
        bi('求静摩擦力大小（N）。','Find the magnitude of the static friction in N.'),bi('求法向反力（N）','Find the normal reaction in N'),4*n,3*n,
        bi('垂直斜面的分力为重力乘 cosθ，沿斜面下滑分力为重力乘 sinθ，后者由静摩擦力平衡。','The normal reaction balances the cosine component of the weight. Friction balances the downslope sine component.')),
      n=>problem(bi(`小车的速度从 0 在 ${n} s 内匀加速到 12 m/s，然后匀减速，在总第 ${n+6} s 停止。`,`A trolley accelerates uniformly from rest to 12 m/s in ${n} s and then decelerates uniformly to rest at time ${n+6} s.`),
        bi('求全程位移（m）。','Find the total displacement in metres.'),bi('求匀加速阶段的位移（m）','Find the displacement while accelerating in metres'),6*n,6*(n+6),
        bi('位移为速度时间图下两块三角形的面积和。','Add the areas of the two velocity–time triangles.')),
      n=>problem(bi(`一次共线碰撞中，2 kg 小车向右的速度由 ${3*n} m/s 变为 ${n} m/s，原本静止的 4 kg 小车同时受到撞击。`,`In a one-dimensional collision, a 2 kg trolley travelling right slows from ${3*n} m/s to ${n} m/s. It strikes a stationary 4 kg trolley.`),
        bi('忽略外界冲量，求 4 kg 小车碰撞后向右的速度（m/s）。','Neglect external impulse. Find the final rightward speed of the 4 kg trolley in m/s.'),bi('求传给 4 kg 小车的动量（kg·m/s）','Find the momentum transferred to the 4 kg trolley in kg·m/s'),4*n,n,
        bi('轻车损失的动量等于重车获得的动量；用增量除以 4 kg。','The heavy trolley gains the momentum lost by the light trolley. Divide the gain by 4 kg.')),
      n=>problem(bi(`质量为 2 kg 和 3 kg 的两物块在光滑水平面上用轻绳相连。向右在 3 kg 物块上施加 ${5*n} N。`,`A light string connects 2 kg and 3 kg blocks on a smooth horizontal table. A rightward force of ${5*n} N acts on the 3 kg block.`),
        bi('求绳的张力（N）。','Find the string tension in N.'),bi('求整个系统的加速度（m/s²）','Find the system acceleration in m/s²'),n,2*n,
        bi('先对整体用 F＝ma，再对 2 kg 物块单独使用牛顿第二定律。','Apply Newton’s second law to the whole system, then apply it to the 2 kg block alone.')),
      n=>problem(bi(`2 kg 滑块以 ${n+4} m/s 进入一段长 3 m 的粗糙水平轨道，离开时速度为 ${n+1} m/s。摩擦力恒定。`,`A 2 kg block enters a rough horizontal track of length 3 m at ${n+4} m/s and leaves at ${n+1} m/s. Friction is constant.`),
        bi('求摩擦力大小（N）。','Find the magnitude of friction in N.'),bi('求损失的动能（J）','Find the kinetic energy lost in J'),6*n+15,2*n+5,
        bi('动能差为 (n＋4)²−(n＋1)²，等于摩擦力大小乘 3 m。','The loss is (n + 4)² − (n + 1)². Divide by 3 m to find the friction force.'))
    ],
    [
      n=>problem(bi(`一组等宽组距的记录，组中值为 ${n}、${2*n}、${3*n}，频数为 1、2、1。`,`Grouped observations have midpoints ${n}, ${2*n}, ${3*n}, with frequencies 1, 2 and 1.`),
        bi('把数据近似为各组中值，估算标准差，保留三位小数。','Use the class midpoints to estimate the standard deviation to three decimal places.'),bi('先估算方差','Estimate the variance first'),n*n/2,round(n/Math.sqrt(2)),
        bi(`加权平均数为 ${2*n}。左右两组各贡献 ${n*n} 的平方差，除以总频数 4 得 ${n*n/2}，再开平方。`,`The weighted mean is ${2*n}. The outer groups each contribute ${n*n} to the squared deviations. Divide by 4 to get ${n*n/2}, then take the square root.`)),
      n=>problem(bi(`一排有 ${n+2} 本不同的书，其中两本指定的书必须相邻。`,`There are ${n+2} distinct books on a shelf. Two specified books must be next to each other.`),
        bi('符合条件的排列数是无约束排列数的几分之几？','What fraction of all arrangements satisfy this condition?'),bi('把两本指定书看作一组后共有几个排列对象','How many objects are arranged when the two books form a block?'),n+1,fraction(2,n+2),
        bi('把指定书当作一个整体，内部有两种顺序。将 2×(n＋1)! 除以 (n＋2)!。','Treat the two specified books as a block with two internal orders. Divide 2 × (n + 1)! by (n + 2)!.')),
      n=>problem(bi(`甲罐有 ${n} 红 2 蓝，乙罐有 2 红 ${n} 蓝。等可能选一罐，再从该罐随机取出一球。`,`Jar A has ${n} red and 2 blue balls. Jar B has 2 red and ${n} blue. Choose a jar equally likely, then draw one ball at random.`),
        bi('已知取到红球，求它来自甲罐的概率。','Given that the ball is red, find the probability it came from jar A.'),bi('求取到红球的总概率','Find the overall probability of drawing a red ball'),.5,fraction(n,n+2),
        bi('用交集概率 P(甲且红) 除以总概率 P(红)。两罐容量相同，所以后验概率为 n/(n＋2)。','Divide the probability of jar A and red by the total probability of red. The equal jar sizes simplify the result to n/(n + 2).')),
      n=>problem(bi(`独立地做 ${n} 次试验，每次成功概率为 1/5。X 是成功次数。`,`Conduct ${n} independent trials, each with success probability 1/5. X counts successes.`),
        bi('求 P(X≥1)，保留四位小数。','Find P(X ≥ 1) to four decimal places.'),bi('先求 P(X＝0)，保留四位小数','Find P(X = 0) to four decimal places first'),round((4/5)**n,4),round(1-(4/5)**n,4),
        bi('先算全都失败的概率 (4/5)ⁿ，再用 1 减去它。','Find the probability (4/5)ⁿ of all failures, then subtract from one.')),
      n=>problem(bi(`X 服从正态分布，均值 50，标准差 ${n}。给定 Φ(1)＝0.8413。`,`X is normally distributed with mean 50 and standard deviation ${n}. Use Φ(1) = 0.8413.`),
        bi(`求 P(${50-n}＜X＜${50+n})，保留四位小数。`,`Find P(${50-n} < X < ${50+n}) to four decimal places.`),bi('填写标准化后的下限','Enter the standardised lower bound'),-1,.6826,
        bi('两端标准化为 −1 和 1。由对称性，区间概率为 2Φ(1)−1。','Standardise the endpoints to −1 and 1. By symmetry, the interval probability is 2Φ(1) − 1.'))
    ],
    [
      n=>problem(bi(`两台独立仪器在一小时内记录的计数服从泊松分布，均值分别为 ${n/4} 与 0.5。`,`Two independent instruments record Poisson counts during an hour, with respective means ${n/4} and 0.5.`),
        bi('求总计数至少为 2 的概率，保留四位小数。','Find the probability of a total count of at least two, to four decimal places.'),bi('先求总计数的均值','Find the mean of the total count first'),(n+2)/4,round(1-Math.exp(-(n+2)/4)*(1+(n+2)/4),4),
        bi('独立泊松变量相加仍服从泊松分布，均值 λ 相加。用 1−e^(−λ)(1＋λ)。','The independent Poisson counts add to a Poisson variable. Add their means and use 1 − e^(−λ)(1 + λ).')),
      n=>problem(bi(`X、Y 独立且服从正态分布。X 的均值为 ${n}、方差为 4，Y 的均值为 2、方差为 1。设 W＝2X＋Y。`,`Independent normal variables X and Y have means ${n}, 2 and respective variances 4, 1. Let W = 2X + Y.`),
        bi(`求 W＝${2*n+6} 时的标准分数 z，保留三位小数。`,`Find the standardised z-score for W = ${2*n+6}, to three decimal places.`),bi('求 W 的方差','Find the variance of W'),17,round(4/Math.sqrt(17)),
        bi('均值为 2n＋2，方差是 2²×4＋1。用与均值的差除以标准差。','The mean is 2n + 2 and the variance is 2² × 4 + 1. Divide the deviation from the mean by the standard deviation.')),
      n=>problem(bi(`X 的密度为 f(x)＝k(${n}−x)，其中 0≤x≤${n}，其余处为 0。`,`The density is f(x) = k(${n} − x) for 0 ≤ x ≤ ${n}, and zero elsewhere.`),
        bi(`求 P(X＞${n/2})。`,`Find P(X > ${n/2}).`),bi('先求密度系数 k','Find the density constant k first'),fraction(2,n*n),.25,
        bi('整个密度图下是面积 1 的三角形。右半段三角形的高和底均减半，所以面积是 1/4。','The full area is one. The right-hand triangle has half the height and half the base, so its area is one quarter.')),
      n=>problem(bi(`从同一总体独立抽取 4 个样本值，分别为 ${n}、${n+1}、${n+3}、${n+4}。`,`Four independent observations from a population are ${n}, ${n+1}, ${n+3} and ${n+4}.`),
        bi('求总体方差的无偏估计值。','Find the unbiased estimate of the population variance.'),bi('先求样本均值','Find the sample mean first'),n+2,'10/3',
        bi('离均差的平方和为 10。用自由度 3 作分母。','The squared deviations sum to 10. Divide by the three degrees of freedom.')),
      n=>problem(bi(`原假设下，正态总体的均值为 20，标准差为 ${n}。取 16 个独立观测，样本均值为 ${20+n/2}。备择假设为均值增大，给定 Φ(2)＝0.9772。`,`Under the null hypothesis a normal population has mean 20 and standard deviation ${n}. For 16 independent observations, the sample mean is ${20+n/2}. The alternative is a larger mean. Use Φ(2) = 0.9772.`),
        bi('求本次单侧检验的 p 值，保留四位小数。','Find the one-sided p-value to four decimal places.'),bi('先求检验统计量 z','Find the test statistic z first'),2,.0228,
        bi('标准误为 σ/4，故 z＝2。备择方向为均值增大，应取 1−Φ(2)。','The standard error is σ/4, so z = 2. The upper-tailed alternative gives 1 − Φ(2).'))
    ]
  ];

  const formats=['choice','fill','steps'];
  const targets=[30,40,30];
  const optionPositions=[2,0,3,1,1,3,0,2,3,2,1,0];
  const legacyCount=36;

  function addQuestion(paper,spec,variant,format,p,answer,applied=false){
    const difficulty=paper===1?3:[3,6].includes(paper)?5:4;
    const item={
      id:'math-9709-p'+paper+'-'+spec.key+(applied?'-applied':'')+'-'+variant,
      subject:'math',topic:spec.topic,level:'L'+difficulty,skill:format==='steps'?'application':'calculation',
      aLevelPaper:paper,aLevelFormat:format,focusOnly:true,curriculumRefs:[],
      knowledge:{id:'math/'+spec.topic+'/9709-p'+paper+'/'+spec.key,label:spec.label,difficulty,stage:'',foundation:false},
      prompt:bi(p.stem.zh+' '+p.ask.zh,p.stem.en+' '+p.ask.en),
      explanation:p.explanation
    };
    if(format==='choice'){
      const probability=applied
        ? [5,6].includes(paper) && ['counting','probability','binomial','normal','poisson','density','hypothesis'].includes(spec.key)
        : ['probability','normal','density','hypothesis','trig'].includes(spec.key);
      Object.assign(item,optionsFor(p.value,probability,answer));
    }else{
      item.format=format==='steps'?'calculation':'fill';
      item.fields=[{label:bi('最终答案 □','Final answer □'),expected:String(p.value)}];
      if(format==='steps') item.fields.unshift({label:bi(p.step.zh+' □',p.step.en+' □'),expected:String(p.intermediate)});
    }
    questions.push(item);
    return item;
  }

  function targetMix(size){
    const total=targets.map(target=>Math.floor(target/size));
    const rows=Array.from({length:size},()=>[...total]);
    const sum=row=>row.reduce((a,b)=>a+b,0);
    // For each format assign the spare slots to the topics with the lowest total.
    targets.forEach((target,format)=>{
      const order=rows.slice().sort((a,b)=>sum(a)-sum(b));
      for(const row of order.slice(0,target%size)) row[format]++;
    });
    return rows;
  }

  const byPaper = papers.map((templates,index)=>{
    const paper=index+1, choicesByTopic=targetMix(templates.length);
    const variantsPerTopic=Math.floor(legacyCount/templates.length);
    const extraTopics=legacyCount%templates.length;
    let choices=0;
    // Keep the earlier stems, answers, field order and IDs stable for saved work.
    const items=Array.from({length:legacyCount},(_,i)=>{
      const topicIndex=i%templates.length;
      const spec=templates[topicIndex];
      const variant=Math.floor(i/templates.length);
      const extraOffset=topicIndex*(variantsPerTopic-3)+Math.min(topicIndex,extraTopics);
      const formatIndex=(variant<3?topicIndex+variant:extraOffset+variant-3)%formats.length;
      choicesByTopic[topicIndex][formatIndex]--;
      const format=formats[formatIndex];
      const answer=format==='choice'?optionPositions[(choices++ + index)%optionPositions.length]:0;
      return addQuestion(paper,spec,variant+1,format,spec.build(4+variant),answer);
    });
    let newChoices=0;
    for(const [topic,mix] of choicesByTopic.entries()){
      let variant=0;
      for(const [i,count] of mix.entries()){
        for(let slot=0;slot<count;slot++){
          const format=formats[i];
          const answer=format==='choice'?optionPositions[(newChoices++ + index)%optionPositions.length]:0;
          items.push(addQuestion(paper,templates[topic],variant+1,format,advanced[index][topic](4+variant),answer,true));
          variant++;
        }
      }
    }
    return items;
  });
  globalThis.EachVeyaALevel={paperNames,routes,byPaper};
})();
