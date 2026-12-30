(function () {
  'use strict';
  const {bilingual:bi}=globalThis.SmartStudyData;
  const fraction=(a,b)=>a+'/'+b;
  const round=(x,d=3)=>Number(x.toFixed(d));
  // Each recipe has a stem, a checkpoint and a numerical final answer.
  const item=(zh,en,zs,es,step,value,zr,er)=>({
    prompt:bi(zh,en),checkpoint:bi(zs,es),step,value,explanation:bi(zr,er)
  });
  const domains=[
    ['number','arithmetic',bi('数与运算','Number'),[
      n=>item(`一件夹克原价 ${20*n} 美元，降价 15% 后再用 5 美元优惠券。求实付金额（美元）。`,`A jacket costs ${20*n} dollars. It is reduced by 15%, then a 5-dollar voucher is applied. Find the amount paid in dollars.`,
        '先求打折后、用券前的价格','Find the sale price before the voucher',17*n,17*n-5,'用原价乘 0.85，再减 5。','Multiply the original price by 0.85, then subtract 5.'),
      n=>item(`将 ${18*n} m 的绳子按 2∶3∶4 分为三段。求最长段与最短段的长度差（m）。`,`A ${18*n} m rope is cut in the ratio 2:3:4. Find the difference between the longest and shortest pieces in metres.`,
        '先求一份的长度','Find the length of one share',2*n,4*n,'总份数为 9，差为两份。','There are nine shares in total. The difference is two shares.'),
      n=>item(`一辆二手车降价 12% 后售价为 ${88*n} 美元。求降价前的售价（美元）。`,`After a 12% reduction, a used car costs ${88*n} dollars. Find its original price in dollars.`,
        '用小数表示现价是原价的多少倍','Give the sale-to-original price multiplier',.88,100*n,'现价是原价的 0.88 倍，所以用现价除以 0.88。','The sale price is 0.88 times the original price. Divide by 0.88.'),
      n=>item(`本金 ${1000*n} 美元，每年按 10% 复利计息，存款期间没有存取。求两年后共赚了多少利息（美元）。`,`A deposit of ${1000*n} dollars earns compound interest at 10% per year. With no transactions, how much interest is earned in two years?`,
        '求两年后的余额','Find the balance after two years',1210*n,210*n,'本金乘 1.1² 得到余额，再扣除本金。','Multiply the principal by 1.1², then subtract the original deposit.')
    ]],
    ['algebra-graphs','algebra',bi('代数与图像','Algebra and graphs'),[
      n=>item(`解方程 3(x−${n})＝x＋6。`,`Solve 3(x − ${n}) = x + 6.`,
        '把 x 项都放在左边后，求右边的常数','Give the constant on the right after collecting the x terms on the left',3*n+6,fraction(3*n+6,2),'展开括号，整理成 2x＝6＋3×括号内的常数，再除以 2。','Expand and collect to get 2x. Divide the constant on the right by 2.'),
      n=>item(`等差数列前三项是 ${n}、${n+5}、${n+10}。求第 12 项。`,`The first three terms of an arithmetic sequence are ${n}, ${n+5} and ${n+10}. Find the 12th term.`,
        '先求公差','Find the common difference',5,n+55,'从第 1 项到第 12 项，共加 11 次公差。','Add eleven common differences to the first term.'),
      n=>item(`二次曲线 y＝x²−${2*n+3}x＋${n*(n+3)}。求它与 x 轴较右交点的横坐标。`,`The curve y = x² − ${2*n+3}x + ${n*(n+3)} cuts the x-axis twice. Find the greater x-intercept.`,
        '先求轴对称直线的 x 坐标','Find the x-coordinate of the axis of symmetry',n+1.5,n+3,`把二次式分解为 (x−${n})(x−${n+3})，选较大的根。`,`Factor as (x − ${n})(x − ${n+3}) and take the greater root.`),
      n=>item(`两张成人票加三张儿童票共 ${7*n+8} 美元。一张成人票加一张儿童票共 ${3*n+4} 美元。求一张成人票多少钱（美元）。`,`Two adult tickets and three child tickets cost ${7*n+8} dollars. One of each costs ${3*n+4} dollars. Find the adult ticket price in dollars.`,
        '先求一张儿童票的价格','Find a child ticket price first',n,2*n+4,'总价减去两组各一张的价格，得到儿童票价格。再从一组价格中扣除儿童票。','Subtract twice the price of one of each to isolate the child ticket, then subtract it from the price of one of each.')
    ]],
    ['coordinates','geometry',bi('坐标几何','Coordinate geometry'),[
      n=>item(`一条直线经过 (${n},2) 和 (${n+4},10)。求 x＝${2*n} 时的 y。`,`A line passes through (${n}, 2) and (${n+4}, 10). Find y when x = ${2*n}.`,
        '先求斜率','Find the gradient',2,2+2*n,'斜率是 8÷4。从第一个已知点出发，向右移动的距离乘斜率就是纵坐标的增量。','The gradient is 8 divided by 4. Multiply the horizontal change from the first point by the gradient and add the initial y-coordinate.'),
      n=>item(`线段端点为 (2,${n}) 与 (8,${n+10})。求中点的纵坐标。`,`A segment joins (2, ${n}) and (8, ${n+10}). Find the y-coordinate of its midpoint.`,
        '先求中点的横坐标','Find the x-coordinate first',5,n+5,'分别求两端点横、纵坐标的平均数。','Take the mean of each pair of coordinates.'),
      n=>item(`直线 y＝2x＋${n} 的垂线经过 (4,${n+4})。求这条垂线的纵截距。`,`A line perpendicular to y = 2x + ${n} passes through (4, ${n+4}). Find the y-intercept of the perpendicular line.`,
        '先求垂线斜率','Find the perpendicular gradient',-.5,n+6,'垂线斜率为 −1/2。从给出的点向左移动 4 个单位时，直线上升 2 个单位。','The negative reciprocal gradient is −1/2. Moving four units left from the stated point raises the line by two.'),
      n=>item(`A(1,2)、B(${3*n+1},${4*n+2})、C(${3*n+1},2)。求从 A 经 B 到 C 的总长度。`,`Let A(1, 2), B(${3*n+1}, ${4*n+2}) and C(${3*n+1}, 2). Find the total distance from A to B to C.`,
        '先求 AB','Find AB first',5*n,9*n,'AB 用勾股定理，BC 是纵坐标的差，两段相加。','Use Pythagoras for AB and the vertical difference for BC. Add the lengths.')
    ]],
    ['geometry','geometry',bi('几何','Geometry'),[
      n=>item(`某凸多边形有 ${n+4} 条边。若各内角相等，求一个外角的大小（度）。`,`A convex polygon has ${n+4} sides and equal interior angles. Find one exterior angle in degrees.`,
        '先求所有内角的和（度）','Find the interior angle sum in degrees',180*(n+2),fraction(360,n+4),'从同一顶点可分为边数减 2 个三角形。外角总和为 360°，各外角相等。','There are two fewer triangles than sides. The equal exterior angles sum to 360°.' ),
      n=>item(`一个等腰三角形的顶角为 ${2*n+32}°，两条等长边在顶角相交。求一个底角的外角（度）。`,`An isosceles triangle has apex angle ${2*n+32}°. Find the exterior angle at a base vertex in degrees.`,
        '先求一个底角（度）','Find one base angle',74-n,106+n,'两个底角平分 180° 减去顶角，底角与它的外角互补。','Split the remaining interior angle sum equally. The exterior angle is supplementary to the base angle.'),
      n=>item(`A、B、C、D 依次在同一圆上。∠ABC＝${90+n}°，求 ∠ADC 的邻补角（度）。`,`Points A, B, C and D lie on a circle in that order. Angle ABC is ${90+n}°. Find the exterior angle adjacent to ADC in degrees.`,
        '先求 ∠ADC','Find angle ADC first',90-n,90+n,'圆内接四边形的对角互补。∠ADC 与其邻补角再次相加为 180°。','Opposite angles in a cyclic quadrilateral sum to 180°. The exterior angle is supplementary again.'),
      n=>item(`两个相似三角形对应边长之比（小∶大）为 2∶${n}。小三角形面积是 24 cm²，求大三角形面积（cm²）。`,`Two similar triangles have corresponding sides in the ratio 2:${n}, smaller to larger. The smaller area is 24 cm². Find the larger area in cm².`,
        '求面积放大倍数','Find the area scale factor',n*n/4,6*n*n,'面积倍数是边长倍数的平方，再乘以小三角形面积。','Square the length scale factor, then multiply by the smaller area.')
    ]],
    ['mensuration','geometry',bi('面积与体积','Mensuration'),[
      n=>item(`梯形的两条平行边为 ${n+2} cm 和 ${n+8} cm，高为 6 cm。求面积（cm²）。`,`A trapezium has parallel sides of ${n+2} cm and ${n+8} cm and height 6 cm. Find its area in cm².`,
        '求两条平行边的平均长度','Find the mean length of the parallel sides',n+5,6*(n+5),'平行边平均长度乘垂直高度。','Multiply the mean length of the parallel sides by the perpendicular height.'),
      n=>item(`长方体水槽底面长 ${n+4} cm、宽 10 cm。加入 ${10*(n+4)*(n+1)} cm³ 的水后，水深多少厘米？`,`A rectangular tank has a base ${n+4} cm long and 10 cm wide. After adding ${10*(n+4)*(n+1)} cm³ of water, find the depth in centimetres.`,
        '先求底面积（cm²）','Find the base area in cm²',10*(n+4),n+1,'体积等于底面积乘水深。','Volume equals base area times depth.'),
      n=>item(`圆锥底面半径为 ${n} cm，垂直高度为 6 cm。将体积写成 kπ cm³，求 k。`,`A cone has base radius ${n} cm and vertical height 6 cm. Its volume is kπ cm³. Find k.`,
        '将底面积写成 aπ，求 a','Write the base area as aπ and find a',n*n,2*n*n,'圆锥体积是底面积乘高度再除以 3。','Multiply the base area by the perpendicular height and divide by three.'),
      n=>item(`环形区域的内圆半径为 ${n} cm，外圆半径为 ${n+3} cm。将面积写成 kπ cm²，求 k。`,`An annulus has inner radius ${n} cm and outer radius ${n+3} cm. Its area is kπ cm². Find k.`,
        '将外圆面积写成 aπ，求 a','Write the outer circle area as aπ and find a',(n+3)**2,6*n+9,'用外圆面积减去内圆面积。','Subtract the inner circle area from the outer circle area.')
    ]],
    ['trigonometry','geometry',bi('三角学','Trigonometry'),[
      n=>item(`一架长 ${5*n} m 的梯子搭在竖直墙上，梯脚距墙 ${3*n} m。求梯顶离地高度（m）。`,`A ${5*n} m ladder leans against a vertical wall with its foot ${3*n} m from the wall. Find the height reached in metres.`,
        '填写梯长与梯脚距墙的平方之差','Subtract the square of the foot distance from the square of the ladder length',16*n*n,4*n,'梯子是斜边，用勾股定理求高度。','The ladder is the hypotenuse. Apply Pythagoras.'),
      n=>item(`某人距塔底 ${n+10} m，视线仰角为 30°，眼睛离地 1.5 m。地面水平，取 tan 30°＝0.5774。求塔高（m），保留两位小数。`,`On level ground a person stands ${n+10} m from a tower. The angle of elevation is 30° and eye height is 1.5 m. Use tan 30° = 0.5774. Find the tower height in metres to two decimal places.`,
        '求塔顶比眼睛高多少米，保留两位小数','Find the height above eye level to two decimal places',round((n+10)*.5774,2),round((n+10)*.5774+1.5,2),'用水平距离乘正切，然后加眼睛离地高度。','Multiply horizontal distance by the tangent. Add the eye height.'),
      n=>item(`三角形有两条边长为 ${n} cm 和 ${n+2} cm，夹角为 60°。求第三边长，保留三位小数。`,`Two sides of a triangle measure ${n} cm and ${n+2} cm. The included angle is 60°. Find the third side in cm to three decimal places.`,
        '先求第三边长的平方','Find the square of the third side first',n*n+2*n+4,round(Math.sqrt(n*n+2*n+4)),'用余弦定理，cos 60°＝1/2。最后取正平方根。','Use the cosine rule with cos 60° = 1/2. Take the positive square root.'),
      n=>item(`三角形中，30° 的角对边为 ${n} cm。求 45° 的角对边长（cm），保留三位小数。`,`A triangle has a side of ${n} cm opposite its 30° angle. Find the side opposite its 45° angle in cm to three decimal places.`,
        '先求已知边长与其对角正弦的比','Find the ratio of the known side to the sine of its opposite angle',2*n,round(n*Math.sqrt(2)),'用正弦定理。将已知边除以 sin 30°，再乘 sin 45°。','Apply the sine rule. Divide by sin 30°, then multiply by sin 45°.')
    ]],
    ['transformations','geometry',bi('变换与向量','Transformations and vectors'),[
      n=>item(`将点 (${n},3) 向左平移 4 格，再关于 y 轴反射。求最终横坐标。`,`Translate the point (${n}, 3) four units left, then reflect it in the y-axis. Find the final x-coordinate.`,
        '先求平移后的横坐标','Find the translated x-coordinate',n-4,4-n,'向左移动横坐标减 4，再将横坐标取相反数。','Subtract four for the translation, then reverse the sign of the x-coordinate.'),
      n=>item(`以原点为中心、比例因子为 3 放大点 (2,${n})。求像点纵坐标。`,`Enlarge the point (2, ${n}) by scale factor 3 about the origin. Find the y-coordinate of the image.`,
        '先求像点横坐标','Find the image x-coordinate first',6,3*n,'原点到该点的向量乘 3，所以两个坐标都乘 3。','Multiply the displacement from the origin by 3, scaling both coordinates.'),
      n=>item(`O 为原点，A 的位置向量为 (${n},4)，B 的位置向量为 (${n+6},10)。点 P 在线段 AB 上，AP∶PB＝1∶2。求 P 的横坐标。`,`Relative to O, A has position vector (${n}, 4) and B has position vector (${n+6}, 10). Point P divides AB with AP:PB = 1:2. Find the x-coordinate of P.`,
        '填写从 A 到 P 的水平位移','Find the horizontal displacement from A to P',2,n+2,'AP 等于 AB 的三分之一。由 A 向右移动 2 得 P 的横坐标。','AP is one third of AB. Add two to the x-coordinate of A.'),
      n=>item(`点 (${n},5) 以 (2,1) 为中心、比例因子 −2 放大。求像点的横坐标。`,`Enlarge the point (${n}, 5) by scale factor −2 about (2, 1). Find the x-coordinate of the image.`,
        '填写从中心到像点的有向水平位移','Find the signed horizontal displacement from the centre to the image',-2*(n-2),6-2*n,'先从中心求位移，乘 −2，再加回中心横坐标。','Scale the displacement from the centre by −2 and add back the centre’s x-coordinate.')
    ]],
    ['probability','statistics',bi('概率','Probability'),[
      n=>item(`袋中有 ${n} 个绿球、4 个红球和 2 个蓝球。随机取一个，求不是红球的概率。`,`A bag contains ${n} green, four red and two blue balls. Draw one at random. Find the probability it is not red.`,
        '求符合条件的球的数量','Count the favourable balls',n+2,fraction(n+2,n+6),'符合条件的是绿球和蓝球。用其合计除以总数。','Add the green and blue counts, then divide by the total.'),
      n=>item(`转盘的获胜概率为 1/${n}。转盘独立转动 ${12*n} 次，预计未获胜多少次？`,`A spinner has a chance of winning of 1/${n}. It is spun independently ${12*n} times. What is the expected number of losses?`,
        '先求预计获胜次数','Find the expected number of wins',12,12*(n-1),'总次数乘胜率得到期望获胜数，用总数减去它。','Multiply trials by the chance of winning, then subtract from the total.'),
      n=>item(`盒中有 ${n} 个白球和 4 个黑球。随机依次取两个，不放回。求它们颜色不同的概率。`,`A box contains ${n} white and four black balls. Draw two at random without replacement. Find the probability their colours differ.`,
        '先求先白后黑的概率','Find the probability of white then black',fraction(4*n,(n+4)*(n+3)),fraction(8*n,(n+4)*(n+3)),'先白后黑与先黑后白概率相同，将两种顺序相加。','The two possible orders have equal probabilities. Add them.'),
      n=>item(`将 ${n} 张标记为 A 的卡和 5 张标记为 B 的卡洗匀，先后随机翻出两张。已知第一张为 B，求第二张为 A 的概率。`,`Shuffle ${n} cards marked A and five marked B, then reveal two in order. Given the first is B, find the probability that the second is A.`,
        '填写翻出第一张后剩余卡片数','Count the cards left after the first draw',n+4,fraction(n,n+4),'第一张 B 已移除，A 数量保持不变，用 A 的数量除以剩余总数。','One B card has been removed. Divide the unchanged number of A cards by the remaining total.')
    ]],
    ['statistics','statistics',bi('统计','Statistics'),[
      n=>item(`三组测量值为 ${n}、${n+3} 和 ${n+6}，频数分别是 1、2 和 3。求平均值。`,`Values ${n}, ${n+3} and ${n+6} have frequencies 1, 2 and 3. Find the mean.`,
        '求频数加权后的总和','Find the sum of all observations',6*n+24,n+4,'把每个数据乘以频数，再把总和除以总频数 6。','Weight each value by its frequency and divide by the total frequency.'),
      n=>item(`将 7 个观测值排序后是 ${n}、${n+2}、${n+3}、${n+5}、${n+8}、${n+9}、${2*n+11}。求极差。`,`Seven observations in order are ${n}, ${n+2}, ${n+3}, ${n+5}, ${n+8}, ${n+9}, ${2*n+11}. Find the range.`,
        '先填这组数据的中位数','Find the median first',n+5,n+11,'第 4 个值是中位数。极差等于最大值减最小值。','The fourth entry is the median. The range is the maximum minus the minimum.'),
      n=>item(`直方图使用频数密度。组距为 ${n} 的一组有 ${4*n} 个观测值，另一组组距为 ${n+2}，柱高是第一组的两倍。求第二组的频数。`,`A histogram has frequency density on its vertical axis. One class has width ${n} and frequency ${4*n}. The next class has width ${n+2} and a bar twice as high. Find the second class frequency.`,
        '求第一组的频数密度','Find the frequency density of the first class',4,8*(n+2),'频数密度等于频数除以组距。第二组密度为 8，乘组距得频数。','Divide frequency by width to get density. The second density is 8, so multiply by its class width.'),
      n=>item(`一次调查的累计频数曲线上，第 40 个数据对应 28 分，第 ${5*n+40} 个数据对应 45 分。估计高于 28 且不超过 45 分的人数。`,`On a cumulative frequency curve, 28 corresponds to cumulative frequency 40 and 45 corresponds to cumulative frequency ${5*n+40}. Estimate the number scoring above 28 and at most 45.`,
        '填不超过 45 分的累计频数','Find the cumulative frequency at 45',5*n+40,5*n,'将 45 分处的累计频数减去 28 分处的累计频数。','Subtract the cumulative frequency at 28 from that at 45.')
    ]]
  ];

  const routes=[
    {id:'igcse-core',code:'0580',label:bi('IGCSE 数学 · Core','IGCSE Mathematics · Core'),papers:[1,3]},
    {id:'igcse-extended',code:'0580',label:bi('IGCSE 数学 · Extended','IGCSE Mathematics · Extended'),papers:[2,4]}
  ];

  const banks=globalThis.EachVeyaMathTiers.build(routes,domains,{
    prefix:'0580',tierKey:'igcseTier',formatKey:'igcseFormat',startLevel:2,families:2,
    isProbability:(_item,{key,tier,family})=>key==='probability' && (tier===1 || family===0)
  });
  globalThis.EachVeyaIGCSE={routes,banks};
})();
