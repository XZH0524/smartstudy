(function () {
  'use strict';
  const {questions,topics,topicsBySubject,bilingual:bi}=globalThis.SmartStudyData;
  const text=(zh,en)=>bi(zh,en);
  const list=(zh,en)=>zh.split('|').map((value,i)=>text(value,en.split('|')[i]));
  const table=(zh,en,rows)=>({head:list(zh,en),rows});
  const decision=(zh,en,zOpts,eOpts,zWhy,eWhy)=>({
    prompt:text(zh,en),options:list(zOpts,eOpts),explanation:text(zWhy,eWhy)
  });
  const calc=(zh,en,value,zStep,eStep,step,zWhy,eWhy)=>({
    prompt:text(zh,en),value,checkpoint:text(zStep,eStep),step,explanation:text(zWhy,eWhy)
  });
  const task=(key,zh,en,zBody,eBody,readings,concept,numeric)=>({
    key,title:text(zh,en),body:text(zBody,eBody),readings,concept,numeric
  });
  const round=(value,digits=2)=>Number(value.toFixed(digits));
  const f=(a,b)=>a+'/'+b;
  const core=[
    [
      n=>task('ramp-timing','斜坡小车计时','Timing a trolley',
        `小车从同一标记出发，经过长 ${2*n+4} m 的路段。三次计时如下。用三次用时的平均值估算速率。`,
        `A trolley starts at the same mark each time and takes the recorded times to cover ${2*n+4} m. Use the mean time to estimate its speed.`,
        table('试次|用时（s）','Trial|Time (s)',[[1,n-.2],[2,n],[3,n+.2]]),
        decision('重复三次计时的主要用处是什么？','What is the main benefit of repeating the timing?',
          '降低偶然波动对平均值的影响|消除所有系统误差|让斜坡长度变得更准确|只保留最短的结果','Reduce the effect of random variation on the mean|Remove all systematic errors|Make the ramp length more accurate|Keep only the shortest result',
          '重复测量并取平均能减弱偶然误差；固定的起点偏差仍需单独检查。','A mean reduces the effect of random variation. A fixed bias in the start point would need a separate check.'),
        calc('估算平均速率（m/s），保留两位小数。','Estimate the speed in m/s to two decimal places.',round((2*n+4)/n),'三次用时平均值（s）','Mean of the three times (s)',n,'三次读数中心是中间一项。路程除以平均用时。','The readings are symmetric about the middle value. Divide the distance by the mean time.')),
      n=>task('balanced-beam','杠杆平衡','Balancing a beam',
        '轻质横杆绕支点自由转动。左边向下的已知力和右边向下的待求力使横杆保持水平，两力都垂直于杆。',
        'A light horizontal beam pivots freely. A downward force on each side holds it level. Both forces are perpendicular to the beam.',
        table('一侧|距支点（cm）|力（N）','Side|Distance from pivot (cm)|Force (N)',[[text('左','Left'),30,n],[text('右','Right'),20,'?']]),
        decision('把右边的力向支点移动，仍保持平衡时右边的力需要怎样变？','If the right force moves towards the pivot, how must it change to keep the beam balanced?',
          '增大|减小|保持不变|变成零','Increase|Decrease|Stay unchanged|Fall to zero',
          '右边力矩要与左边相同。力臂变短，所需的力增大。','The right moment must match the left. A shorter lever arm needs a larger force.'),
        calc('求右侧的力（N）。','Find the right-hand force in N.',1.5*n,'左侧力矩（N·cm）','Left moment (N·cm)',30*n,'左右力矩大小相等。将左侧力矩除以右侧力臂 20 cm。','Equate the opposing moments, then divide the left moment by the 20 cm lever arm.'))
    ],
    [
      n=>task('insulation','烧杯降温对照','Comparing cup insulation',
        '两个同样大小的容器装入等量热水。一只外面包隔热材料，另一只不包。两杯同时放在同一房间测温。',
        'Two identical vessels hold equal amounts of hot water. One is insulated and the other is bare. Both cool in the same room.',
        table('时间（min）|有隔热层（°C）|无隔热层（°C）','Time (min)|Insulated (°C)|Bare (°C)',[[0,70,70],[4,70-n,70-3*n],[8,70-2*n,70-4*n]]),
        decision('为了公平比较隔热层，以下哪个条件应保持相同？','Which condition must be held constant for a fair comparison of the insulation?',
          '初始水温|第 4 分钟的水温|前 4 分钟降温幅度|最后的水温','Initial water temperature|Water temperature after four minutes|First four minutes’ temperature drop|Final water temperature',
          '初始水温影响热量向环境传递的速率。其余几项是结果，不应预先强制相同。','The initial temperature affects transfer to the surroundings. The later temperatures and drops are outcomes.'),
        calc('前 4 分钟，无隔热层的水比有隔热层的多降多少度？','In the first four minutes, how many more degrees does the bare vessel cool?',2*n,'有隔热层的降温（°C）','Temperature fall with insulation (°C)',n,'先各自用初温减去 4 分钟的温度，再相减。','Subtract each four-minute reading from its starting temperature, then compare the falls.')),
      n=>task('melting','升温曲线的平坦段','The plateau in a heating curve',
        '某纯固体吸收能量并逐渐熔化，温度读数如下。在所列时段开始和结束时，温度在读数间按图中趋势变化。',
        'A pure solid absorbs energy and melts. The listed points trace a heating curve with straight segments between readings.',
        table('时间（min）|温度（°C）','Time (min)|Temperature (°C)',[[0,10],[2,30],[2+n,30],[4+n,46]]),
        decision('平坦段里仍有能量输入，温度为什么保持不变？','Why does temperature stay flat while energy is still supplied?',
          '能量用于改变粒子间的作用状态|加热器不再提供能量|粒子完全停止运动|周围的温度必定是 30 °C','Energy goes into changing interactions between particles|The heater stops transferring energy|The particles stop moving entirely|The surroundings must be at 30 °C',
          '熔化时输入能量改变粒子间结合状态，平均动能指标温度保持在熔点。','During melting, energy changes particle interactions while the temperature remains at the melting point.'),
        calc('熔化平台持续多少分钟？','How long does the melting plateau last in minutes?',n,'平台开始时刻（min）','Time at the start of the plateau (min)',2,'找出温度不变的连续区间，结束时刻减去开始时刻。','Find the interval of constant temperature and subtract the start time from the end time.'))
    ],
    [
      n=>task('ripple-fronts','观察水波波前','Observing ripple fronts',
        '学生在浅水槽中记下波峰间距和每秒经过固定点的波峰数。可用波速＝频率×波长。',
        'A student records crest spacing and crests passing a point per second in a ripple tank. Use speed = frequency × wavelength.',
        table('波列|波峰间距（cm）|每秒波峰数','Wave|Crest spacing (cm)|Crests per second',[['A',n,4],['B',2*n,2]]),
        decision('波列 B 的周期与 A 比怎样？','How does B’s period compare with A’s?',
          '是两倍|是一半|相等|是四倍','Twice as long|Half as long|The same|Four times as long',
          '波列 B 的频率是 A 的一半，周期等于频率的倒数。','B has half the frequency. Period is the reciprocal of frequency.'),
        calc('求波列 A 的传播速率（cm/s）。','Find A’s speed in cm/s.',4*n,'波列 A 的波长（cm）','Wavelength of A (cm)',n,'相邻波峰的距离是波长，与每秒波峰数相乘。','The spacing between adjacent crests is the wavelength. Multiply it by the frequency.')),
      n=>task('mirror-measure','比较反射角的读数','Comparing reflection readings',
        '用平面镜测量反射，记录的是相对法线的角度。第三个入射角只记录了相对镜面的夹角。',
        'The table gives mirror readings from the normal. For a third ray, only its angle to the mirror surface was recorded.',
        table('量|角度（°）','Quantity|Angle (°)',[[text('第一次入射角','Trial 1 incidence'),20],[text('第一次反射角','Trial 1 reflection'),21],[text('第三束入射光与镜面的夹角','Third incoming ray to surface'),n+20]]),
        decision('为什么要先画法线？','Why should the normal be drawn before measuring an angle?',
          '反射定律中的角以法线为基准|镜面不在图内|所有光线都沿法线走|画了法线就没有测量误差','Reflection angles are measured from the normal|The mirror is outside the diagram|All rays travel along the normal|The normal removes all uncertainty',
          '入射角和反射角都从同一条垂直于镜面的法线量起。','Both angles are measured from the same perpendicular to the mirror.'),
        calc('按理论，第三束光的反射角是多少度？','Find the ideal reflection angle of the third ray in degrees.',70-n,'镜面与法线的夹角（°）','Angle between the mirror and its normal (°)',90,'把与镜面的角换成与法线的互余角，再用反射角等于入射角。','Subtract the surface angle from 90° to find incidence. The reflection angle equals it.'))
    ],
    [
      n=>task('lamp-branches','并联两盏小灯','Two lamps in parallel',
        '理想低压电源给并联的两盏小灯供电。忽略导线内阻，下面是两支路电流。',
        'An ideal low-voltage supply powers two parallel lamps. Ignore wire resistance. The branch currents are shown.',
        table('支路|电流（mA）','Branch|Current (mA)',[['A',20*n],['B',30*n]]),
        decision('若只断开支路 B，A 两端的电压怎样变化？','What happens to the voltage across A if only branch B is opened?',
          '不变|变成原先两倍|变成零|变成原先一半','Unchanged|Doubles|Falls to zero|Halves',
          'A 仍直接接在这个理想电源的两端。','A remains connected across the same ideal supply.'),
        calc('两灯均接通时求电源总电流（mA）。','Find the total supply current in mA with both branches connected.',50*n,'较大支路电流（mA）','Larger branch current (mA)',30*n,'总电流等于两条支路电流的和。','Add the two branch currents.')),
      n=>task('electric-slope','电压与电流','Voltage and current',
        '在虚拟电路中改变同一电阻的电流。取三个稳定读数，实验中的电阻温度保持相同。',
        'Three steady readings are taken in a simulated resistor experiment. The resistor stays at the same temperature.',
        table('电流（A）|电压（V）','Current (A)|Voltage (V)',[[.2,n],[.4,2*n],[.6,3*n]]),
        decision('为何要等待电阻温度稳定？','Why should the resistor’s temperature be kept steady?',
          '温度变化可能改变电阻|温度变化会改变安培的定义|否则电流必定为零|温度越高测量值一定越准','Changing temperature can change resistance|Temperature changes the definition of an ampere|Otherwise current must be zero|Higher temperature always improves accuracy',
          '对比各组读数时，温度是影响电阻的另一个变量。','Temperature is another variable that can affect resistance.'),
        calc('用第二组数据求电阻（Ω）。','Use the second reading to find the resistance in ohms.',5*n,'第二组的电压（V）','Voltage in the second reading (V)',2*n,'R＝U/I，用第二组电压除以 0.4 A。','Use R = V/I with the second voltage and 0.4 A.'))
    ],
    [
      n=>task('decay-curve','读取半衰期','Reading a half-life',
        '这是虚拟衰变模型。表中只记录仍未衰变的原子核数，初始数目是 800。',
        'In a virtual decay model, the table shows the number of nuclei remaining. Initially there are 800.',
        table('时间（min）|未衰变数目','Time (min)|Nuclei remaining',[[0,800],[n,400],[2*n,200],[3*n,100]]),
        decision('从第一个半衰期到第二个半衰期，衰变的比例怎样？','How does the fraction of nuclei lost in the second half-life compare with the first?',
          '两次都损失各自期初的一半|第二次损失期初的四分之一|两次损失的粒子数必须相同|第二次一定没有衰变','Both lose half of what is present at the start of their interval|The second loses a quarter of what was present at its start|Both must lose the same number of nuclei|No decay is possible in the second interval',
          '半衰期相同意味着相同比例的平均衰变，不等于每段失去相同数量。','A half-life means the same proportional loss, not the same number lost.'),
        calc('降到 200 个未衰变的原子核一共经过多少分钟？','How many minutes are needed to reach 200 undecayed nuclei?',2*n,
          '由 800 到 200 经过几个半衰期？','How many half-lives take 800 to 200?',2,'800 先降到 400，再到 200，经过两个半衰期。','It takes two successive halving intervals.')),
      n=>task('isotopes','区分两种同位素','Comparing isotopes',
        '表中是同一元素的两种原子。两者都不带电。',
        'The table describes neutral atoms of two isotopes of one element.',
        table('原子|质子数|核子数','Atom|Protons|Nucleon number',[['A',n,n+6],['B',n,n+8]]),
        decision('为何甲乙是同一种元素？','Why do A and B belong to the same element?',
          '它们的质子数相同|它们的中子数相同|它们的核子数相同|它们的原子核质量相同','They have the same number of protons|They have the same number of neutrons|They have the same nucleon number|Their nuclei have equal mass',
          '元素由质子数决定；同位素的中子数可以不同。','The proton number fixes the element. Isotopes have different neutron numbers.'),
        calc('将两种原子各取一个，它们的原子核共有多少个粒子？','How many particles are in the two nuclei together, one atom of each isotope?',2*n+14,
          '乙原子含多少个中子？','Number of neutrons in B',8,'乙的中子数是核子数减质子数；总核子数把两种的核子数相加即可。','Subtract the proton number from B’s nucleon number to find its neutrons, and add both nucleon numbers for the total.'))
    ],
    [
      n=>task('sunlight-delay','太阳光到地球要多久','The sunlight travel delay',
        '模型取太阳到地球约 15000 万 km。真空中的光速取 30 万 km/s。另一个虚拟行星比地球离太阳更远。',
        'Take the Sun–Earth distance as 150 million km and the speed of light as 300,000 km/s. A second, fictional planet lies farther from the Sun.',
        table('目标|距太阳（百万 km）','Destination|Distance from the Sun (million km)',[[text('地球','Earth'),150],[text('虚拟行星','Fictional planet'),150+30*n]]),
        decision('虚拟行星上的观察者比地球上的观察者更早还是更晚接收到同一次太阳闪光？','Would an observer on the fictional planet receive the same solar flash earlier or later than an observer on Earth?',
          '更晚，因为光要走更远|更早，因为离太阳远光速更快|同时，因为太阳只闪了一次|更晚，因为光停止一段时间','Later, because light travels farther|Earlier, because light is faster farther from the Sun|At the same time, because there was just one flash|Later, because light pauses',
          '光速相同，距太阳越远，用时越长。','At the same speed, a longer journey takes more time.'),
        calc('虚拟行星上的观察者比地球晚接收到多少秒？','How many seconds later does the flash reach the fictional planet?',100*n,
          '两目标距离之差（百万 km）','Difference in distance (million km)',30*n,'将两距离相减，把光速写成 0.3 百万 km/s，再相除。','Subtract the distances, then divide by 0.3 million km/s.')),
      n=>task('red-spectrum','观测星系的红移','Reading a galaxy spectrum',
        '在地球实验室测得某条谱线的位置。同一条谱线在两个遥远星系的光谱中有不同位置。',
        'A spectral line is measured in a laboratory on Earth. Its positions are measured again in spectra from two distant galaxies.',
        table('来源|波长（nm）','Source|Wavelength (nm)',[[text('实验室','Laboratory'),500],['A',500+n],['B',500+2*n]]),
        decision('两个星系的观测波长都比实验室大。这支持什么结论？','Both observed wavelengths exceed the laboratory value. What does this evidence support?',
          '两星系都在远离我们|两星系都在靠近我们|两星系发出的光完全相同于实验室|两星系内没有恒星','Both galaxies are moving away from us|Both galaxies are moving towards us|The measured wavelengths match the laboratory line|The galaxies have no stars',
          '比参考波长更长是红移，通常表明光源相对观测者远离。','A shift to longer wavelength is redshift, consistent here with recession.'),
        calc('求 B 的谱线相对实验室位置增加了多少 nm。','Find the increase in wavelength of B relative to the laboratory, in nm.',2*n,
          'A 的波长相对实验室增加值（nm）','Wavelength increase of A (nm)',n,'分别用星系的波长减实验室参考波长。','Subtract the laboratory reference from each observed wavelength.'))
    ]
  ];

  const extended=[
    [
      n=>task('joining-trolleys','碰撞中的动量与能量','Momentum and energy in a collision',
        '两辆虚拟小车沿同一直线运动，取向右为正。它们碰后连在一起，外力冲量忽略。',
        'In a simulation, two trolleys move along one line, with right positive. They stick on impact. External impulse is negligible.',
        table('小车|质量（kg）|碰前速度（m/s）','Trolley|Mass (kg)|Initial velocity (m/s)',[['A',2,n],['B',3,-2]]),
        decision('碰撞前后为什么可以对两车整体使用动量守恒？','Why can momentum conservation be applied to both trolleys as one system?',
          '系统所受外力冲量可忽略|两车各自速度保持不变|两车质量相等|碰撞中动能一定不变','External impulse on the system is negligible|Each trolley’s velocity is unchanged|Both trolleys have equal mass|Kinetic energy must be constant',
          '两车相互作用的冲量是内力冲量，在系统中相互抵消。','The internal collision impulses cancel within the two-trolley system.'),
        calc('求碰后的共同速度（m/s，向右为正）。','Find the common velocity in m/s, with right positive.',(2*n-6)/5,
          '两车碰前总动量（kg·m/s）','Initial total momentum (kg·m/s)',2*n-6,'计算带方向的总动量，再除以 5 kg。','Add the signed momenta, then divide by the combined 5 kg.')),
      n=>task('speed-area','速度图下面的面积','Area under a speed–time graph',
        '传感器记录小车的速度，图线上各相邻读数由直线连接，小车全程同向运动。',
        'A sensor records trolley speeds. Adjacent readings are joined by straight lines on the graph. Motion is always in the same direction.',
        table('时间（s）|速度（m/s）','Time (s)|Speed (m/s)',[[0,0],[2,n],[6,n],[8,0]]),
        decision('若只把匀速段时间延长一倍，其余段不变，路程是否翻倍？','If only the constant-speed interval is doubled, does the whole distance double?',
          '不会，只有图中矩形面积翻倍|会，全图面积翻倍|不会，面积完全不变|会，因为加速度翻倍','No, only the rectangular area doubles|Yes, the full area doubles|No, the area is entirely unchanged|Yes, because acceleration doubles',
          '加速和减速两段三角形面积保持不变。','The two triangular areas during acceleration and braking stay unchanged.'),
        calc('求整个过程的路程（m）。','Find the distance for the entire record in metres.',6*n,
          '中间匀速段的路程（m）','Distance during the constant-speed interval (m)',4*n,'中间矩形是 4×峰值速度，两边三角形各为 1×峰值速度。','Add the middle rectangle and the two triangles under the speed–time graph.'))
    ],
    [
      n=>task('heating-block','测固体比热容','Measuring specific heat capacity',
        '在虚拟实验中，已知电加热器功率和加热时间。金属块质量 0.5 kg，温升 12 °C。假定输入能量都被金属吸收。',
        'In a virtual experiment, a 0.5 kg block warms by 12 °C. Use the heater power and time shown. Assume the block receives all the supplied energy.',
        table('加热功率（W）|时间（s）','Heater power (W)|Time (s)',[[10*n,90]]),
        decision('若有部分能量散入环境但仍用电加热器的总输出计算，比热容估计会怎样？','If some energy escapes but the calculation uses total heater output, how is the estimate affected?',
          '偏大|偏小|一定正确|必定为零','Too high|Too low|Exactly correct|Zero',
          '算式把散失的能量也计为金属吸热，分子偏大。','Escaped energy is counted as energy absorbed by the block, overestimating the numerator.'),
        calc('求金属块的比热容（J/(kg·°C)）。','Find the specific heat capacity in J/(kg·°C).',150*n,
          '加热器供给的能量（J）','Energy supplied (J)',900*n,'用时间乘功率，然后除以质量与温升的乘积。','Multiply power by time, then divide by mass times temperature rise.')),
      n=>task('isothermal','恒温压缩数据','Isothermal compression',
        '虚拟气缸中封闭的气体质量固定，每次缓慢改变体积并等待温度恢复到相同值。',
        'A fixed mass of gas is in a virtual cylinder. After each slow compression, the gas returns to the same temperature.',
        table('状态|体积（cm³）|绝对压强（kPa）','State|Volume (cm³)|Absolute pressure (kPa)',[['A',10*n,120],['B',5*n,240],['C',n+14,'?']]),
        decision('要检验压强与体积成反比，哪种作图最直接？','Which plot most directly tests whether pressure is inversely proportional to volume?',
          '压强对体积的倒数，检验是否为过原点的直线|压强对体积，检验是否为过原点的直线|压强对时间，检验是否水平|体积对温度，检验是否为抛物线','Pressure versus reciprocal volume, looking for a line through the origin|Pressure versus volume, looking for a line through the origin|Pressure versus time, looking for a horizontal line|Volume versus temperature, looking for a parabola',
          '如果 pV 恒定，p 与 1/V 成正比。','If pV is constant, p is proportional to 1/V.'),
        calc('求 C 状态的压强（kPa），四舍五入到整数。','Find the pressure at state C in kPa, rounded to the nearest integer.',round(1200*n/(n+14),0),
          '用 A 求压强乘体积（kPa·cm³）','Pressure multiplied by volume at A (kPa·cm³)',1200*n,'用 A 的压强体积乘积除以 C 的体积。','Divide the product at A by the volume at C.'))
    ],
    [
      n=>task('critical-angle','光纤中的全反射','Total internal reflection in a fibre',
        `虚拟光纤的芯层折射率为 1.5，包层折射率为 ${(110+n)/100}。表记录光从芯层到包层的入射角及观察结果，角度相对法线。`,
        `A simulated fibre has core index 1.5 and cladding index ${(110+n)/100}. The angles for light incident from the core are measured from the normal.`,
        table('相对法线角度（°）|观察到进入包层的光','Angle to normal (°)|Transmission into cladding',[[37+n,text('有','Present')],[54+n,text('无','Absent')]]),
        decision('为什么较大角度时几乎没有光进入包层？','Why is there almost no transmitted light at the larger angle?',
          '光从高折射率一侧射向低折射率一侧，入射角超过临界角|光从低折射率一侧进入高折射率一侧|入射角越大光的频率越低|玻璃不允许任何光传播','The ray goes from higher to lower index above the critical angle|The ray travels from lower to higher index|Increasing incidence lowers the frequency|Glass cannot transmit any light',
          '从高折射率进入低折射率且超过临界角时发生全反射。','Total internal reflection requires travel from higher to lower index and incidence above the critical angle.'),
        calc('若令入射角恰等于临界角，入射线与界面的夹角是多少度？四舍五入到整数。','If incidence is exactly at the critical angle, find the angle from the interface in degrees to the nearest whole degree.',round(90-Math.asin((110+n)/150)*180/Math.PI,0),
          '临界角的正弦（填精确分数）','Sine of the critical angle (exact fraction)',f(110+n,150),'先用包层与芯层折射率之比求 sin c。光线相对界面的角与相对法线的角互余。','The sine of the critical angle is the cladding-to-core index ratio. A ray’s surface and normal angles are complementary.')),
      n=>task('wave-medium','水波越过深浅交界','Water waves crossing a boundary',
        '波源稳定，水波从深水区进入浅水区。在交界处频率保持不变。表中给出两边的读数。',
        'A steady source sends waves from deep to shallow water. Frequency is unchanged at the boundary. The readings are shown below.',
        table('位置|波长（cm）|波速（cm/s）','Region|Wavelength (cm)|Speed (cm/s)',[[text('深水','Deep'),2*n,12*n],[text('浅水','Shallow'),n,'?']]),
        decision('如果波斜向进入浅水，波的传播方向通常怎样变化？','If the waves enter the shallow region obliquely, how does the direction of travel usually change?',
          '向法线偏折|背离法线|变成与原方向完全相反|频率不变所以方向一定不变','Bends towards the normal|Bends away from the normal|Reverses|Direction must be fixed because frequency is fixed',
          '在低波速区波前一部分先减速，使传播方向向法线偏折。','The part of the crest entering the slower region first slows first, bending the direction towards the normal.'),
        calc('求浅水波速（cm/s）。','Find the shallow-water wave speed in cm/s.',6*n,
          '波源频率（Hz）','Source frequency (Hz)',6,'先用深水的波速与波长求频率，再乘浅水波长。','Use deep-water speed divided by deep-water wavelength, then multiply by the shallow-water wavelength.'))
    ],
    [
      n=>task('mixed-network','串并联电路中的功率','Power in a mixed circuit',
        `虚拟电路中，一个 ${n} Ω 电阻与一个并联网络串联。图表给出并联的两支路。电源是 ${3*n} V 的理想电源。`,
        `A ${n} Ω resistor is in series with a parallel network in a simulation. The branches are shown below. The ideal supply is ${3*n} V.`,
        table('并联支路|电阻（Ω）','Parallel branch|Resistance (Ω)',[['A',2*n],['B',2*n]]),
        decision('若断开一条并联支路，流过串联电阻的电流如何变化？','If one of the parallel branches is opened, what happens to the current in the series resistor?',
          '减小|增大|不变|必为零','It decreases|It increases|No change|It becomes zero',
          '并联部分等效电阻变大，整个电路的电流变小。另一支路仍闭合。','Removing a branch raises the total resistance. The other branch still completes the circuit.'),
        calc('求串联的那个电阻消耗的功率（W）。','Find the power dissipated by the series resistor, in watts.',2.25*n,
          '整个电路的等效电阻（Ω）','Equivalent resistance of the entire circuit (Ω)',2*n,
          '相同的两支路并联后电阻减半。加上串联电阻，求总电流，再用 P＝I²R。','The equal parallel pair halves its branch resistance. Add the series resistance, use I = V/Rtotal, then apply P = I²R.')),
      n=>task('transformer-load','比较线圈和负载','Transformer turns and load',
        '用虚拟理想变压器驱动电阻负载。以有效值作答，输入端接 24 V 交流电。',
        'A simulated ideal transformer powers a resistive load from a 24 V AC input. Use RMS values.',
        table('原线圈匝数|副线圈匝数|负载电阻（Ω）','Primary turns|Secondary turns|Load resistance (Ω)',[[120,10*n,4]]),
        decision('如果副线圈匝数增大而输入电压保持 24 V，副线圈电压怎样变化？','If the secondary turns increase at fixed 24 V input, what happens to secondary voltage?',
          '增大|减小|不变|必定出现直流电压','Increases|Decreases|Stays fixed|Must become a DC voltage',
          '输入电压和原线圈匝数固定时，副线圈电压与副线圈匝数成正比。','At fixed primary voltage and turns, secondary voltage is proportional to secondary turns.'),
        calc('求负载电流（A）。','Find the load current in amperes.',n/2,
          '副线圈电压（V）','Secondary voltage (V)',2*n,'用匝数比找到副线圈电压，再除以负载电阻。','Find secondary voltage from the turns ratio, then divide by load resistance.'))
    ],
    [
      n=>task('background-count','有背景读数的衰变数据','Decay readings with background',
        '这是虚拟探测器的计数数据。没有样品时测得背景 20 次/min，各次测量背景保持不变。',
        'A virtual detector gives the following readings. With no sample it reads 20 counts/min. Background stays constant.',
        table('时间（min）|总计数率（次/min）','Time (min)|Total count rate (counts/min)',[[0,180],[n,100],[2*n,60],[3*n,40]]),
        decision('确定半衰期前，应如何处理每次计数？','What should be done to the readings before determining half-life?',
          '每个总计数率都减去背景|只从第一次减去背景|把总计数率除以背景|用背景代替所有读数','Subtract background from every total|Subtract it from the first reading only|Divide every total by the background|Replace all readings with background',
          '探测器读到样品和背景之和。需要先求来自样品的净计数率。','The instrument detects both source and background. Subtract background to isolate the source.'),
        calc('求样品的半衰期（min）。','Find the sample’s half-life in minutes.',n,
          '样品最初的净计数率（次/min）','Initial net count rate (counts/min)',160,'净计数从 160 降到 80 时经历一个半衰期。','The net rate drops from 160 to 80 in one half-life.')),
      n=>task('beta-nuclide','从核素表分析 β⁻ 衰变','Reading a beta-minus decay table',
        '下面是核素变化的教学模型。甲核发生一次 β⁻ 衰变变成乙核。只考虑给出的核子与质子数。',
        'In a textbook nuclide model, A turns into B after one beta-minus decay. Use the given nucleon and proton counts.',
        table('核素|核子数|质子数','Nuclide|Nucleon number|Protons',[['A',4*n,n],['B',4*n,'?']]),
        decision('β⁻ 衰变后乙的质子数变化是什么？','How does the proton number change after beta-minus decay?',
          '增加 1|减少 1|不变|减少 2','Increases by one|Decreases by one|No change|Decreases by two',
          '在 β⁻ 衰变中，一个中子变成质子，核子总数保持不变。','In beta-minus decay, a neutron becomes a proton, and the nucleon number stays fixed.'),
        calc('求乙核的中子数。','Find the number of neutrons in B.',3*n-1,
          '乙核的质子数','Proton number of B',n+1,'核子数保持不变。把乙的质子数从核子数中减去。','The nucleon number stays the same. Subtract the new proton number.'))
    ],
    [
      n=>task('hubble-line','用星系数据求哈勃常量','Estimating the Hubble constant',
        '表中是假设的星系距离和退行速率。用简单关系 v＝H₀d，保持表头单位，不需要换算成每秒。',
        'The table gives simulated recession speeds and distances. Use v = H₀d with the stated units; a conversion to per second is not needed.',
        table('观测对象|距离（Mpc）|速率（km/s）','Object|Distance (Mpc)|Speed (km/s)',[['A',40,40*(60+n)],['B',80,80*(60+n)],['C',120,'?']]),
        decision('用多颗星系求 H₀ 时，哪种方法最合适？','What is the best way to estimate H₀ from many galaxies?',
          '画出速率对距离的图并求最佳趋势线斜率|把每个速度和距离的数值相加|只取最小的速度|取距离数值最大的一个作为常量','Plot speed against distance and find the best-fit gradient|Add each speed to its distance|Use only the smallest speed|Take the largest distance as the constant',
          '按关系式 H₀ 是斜率，使用多点可减小个别星系的偏离影响。','In this model H₀ is the slope. A fit reduces the influence of one discrepant galaxy.'),
        calc('按该关系预测 C 的退行速率（km/s）。','Predict C’s recession speed in km/s.',120*(60+n),
          'H₀ 的数值（(km/s)/Mpc）','H₀ in (km/s)/Mpc',60+n,'用已知星系的速率除距离求比例，再乘 C 的距离。','Divide a known speed by its distance, then multiply by C’s distance.')),
      n=>task('satellite-orbit','卫星圆轨道与观测','A satellite’s circular orbit',
        '虚拟卫星在近似圆轨道运行，轨道半径从行星中心算起。计算时取 π＝3.14。',
        'A satellite is modelled on a circular orbit, with radius measured from the planet centre. Use π = 3.14.',
        table('轨道半径（km）|绕一周时间（min）','Orbital radius (km)|Period (min)',[[1000*n,100]]),
        decision('卫星质量不变，圆轨道上速度大小稳定。为什么仍有加速度？','Speed is steady in the circular orbit. Why is the satellite still accelerating?',
          '速度方向在不断改变|速度是零|重力无法影响运动|圆轨道必定静止','The direction of velocity keeps changing|Its speed is zero|Gravity cannot affect the motion|A circular orbit must be stationary',
          '速度是矢量，只改变方向也有加速度；引力指向轨道中心。','Velocity has direction. Gravity changes that direction towards the centre.'),
        calc('求平均轨道速率（km/min）。','Find the mean orbital speed in km/min.',628*n/10,
          '轨道周长（km）','Orbital circumference (km)',6280*n,'圆周长是 2πr，除以一周所用时间。','Calculate 2πr and divide by the period.'))
    ]
  ];

  const sound=[
    [
      ['choice',task('sound-medium','钟罩里的声音','Sound inside a bell jar',
        '在虚拟钟罩实验中，振动传感器固定在声源上，麦克风位于罩外。依次比较罩内有空气和抽走大部分空气的两种状态。',
        'In a virtual bell-jar experiment, a vibration sensor is attached to a source and a microphone stays outside. Compare the jar with air and after most air is removed.',
        table('钟罩状态|传感器记录声源振动|罩外麦克风','Jar condition|Source still vibrates|Outside microphone',
          [[text('有空气','With air'),text('是','Yes'),text('声音清楚','Clear sound')],[text('空气很少','Little air'),text('是','Yes'),text('声音明显变弱','Much weaker sound')]]),
        decision('这组结果最支持哪项结论？','Which conclusion is best supported?',
          '声源仍在振动，空气减少削弱了振动向外传播|抽气后声源停止振动|声音只能通过真空传播|抽气使频率必定加倍',
          'The source still vibrates, but less air weakens transmission|Removing air stops the source vibrating|Sound can travel only through a vacuum|Removing air must double the frequency',
          '振动传感器显示声源一直在动。声波需要介质，罩内空气减少会削弱经空气传播的声音。',
          'The sensor shows the source still vibrating. Sound requires a medium, so removing air weakens that transmission.'))],
      ['choice',task('sound-pitch-level','从振动读数判断音调和响度','Pitch and loudness from vibration data',
        '在同一麦克风、相同距离下录下 A、B 两个纯音。表中振幅经同一刻度测得。',
        'Two pure tones are recorded with the same microphone at the same distance. The amplitudes use the same scale.',
        table('声音|频率（Hz）|振幅（格）','Tone|Frequency (Hz)|Amplitude (divisions)',[['A',300,5],['B',600,2]]),
        decision('B 与 A 相比，听起来怎样？','How does B sound compared with A?',
          '音调更高、响度更小|音调更低、响度更大|音调相同、响度更大|音调更高、响度相同',
          'Higher pitch and quieter|Lower pitch and louder|Same pitch and louder|Higher pitch and equally loud',
          '频率增大使音调升高；在这组相同测量条件下，振幅较小意味着声音较弱。',
          'Higher frequency gives higher pitch. Under these fixed recording conditions, the smaller amplitude indicates quieter sound.'))],
      ['fill',task('sound-microphones','双麦克风测声速','Measuring sound speed with two microphones',
        '同一个声音依次到达沿传播方向放置的两个麦克风。表中时间由同一个计时器记录。',
        'A pulse reaches two microphones placed one after the other along its path. Both times come from the same clock.',
        table('麦克风|离第一支麦克风的距离（m）|收到脉冲时刻（s）','Microphone|Distance from first mic (m)|Arrival time (s)',[['A',0,.012],['B',6.12,.03]]),
        null,calc('根据两个麦克风的读数求声速（m/s）。','Find the speed of sound in m/s from the two readings.',340,
          '到达时刻之差（s）','Difference in arrival times (s)',.018,'该声波走过 6.12 m 所用时间为 0.030−0.012＝0.018 s。','The pulse travels 6.12 m in 0.030−0.012 = 0.018 s. Divide distance by time.'))],
      ['fill',task('sound-frequency-range','可听频率与超声','Audible frequencies and ultrasound',
        '信号发生器产生四种频率。按考纲的近似人耳可听范围 20–20,000 Hz 作答。',
        'A generator produces four frequencies. Use the approximate human hearing range of 20–20,000 Hz.',
        table('信号|频率（Hz）','Signal|Frequency (Hz)',[['A',12],['B',180],['C',14000],['D',28000]]),
        null,calc('有几个信号处在人耳典型可听范围内？','How many signals are within the stated typical hearing range?',2,
          '超过上限的信号数','Number of signals above the upper limit',1,'180 Hz 和 14,000 Hz 在范围内；12 Hz 太低，28,000 Hz 属于超声。','180 Hz and 14,000 Hz are in range. 12 Hz is below it and 28,000 Hz is ultrasound.'))],
      ['fill',task('sound-tuning-wavelength','从音叉频率求波长','Wavelength of a tuning-fork tone',
        '音叉振动周期稳定。其声音在给定条件的空气中传播。',
        'A tuning fork vibrates at a steady rate. Its sound travels through air under the stated conditions.',
        table('发声频率（Hz）|声速（m/s）','Frequency (Hz)|Sound speed (m/s)',[[440,330]]),
        null,calc('求声音的波长（m）。','Find the wavelength in metres.',.75,
          '频率（Hz）','Frequency (Hz)',440,'用波长等于声速除以频率，330÷440＝0.75。','Wavelength equals speed divided by frequency, 330÷440 = 0.75.'))],
      ['data',task('sound-clap-echo','读回声的两个时间点','Reading echo timestamps',
        '同一个传感器记录拍手原声和从墙面返回的回声。声速取 340 m/s，传感器与拍手位置重合。',
        'A sensor records a clap and its return echo reflected at a wall. The clap and sensor are at the same point. Use 340 m/s.',
        table('事件|时刻（s）','Event|Time (s)',[[text('原声','Clap'),.06],[text('回声','Echo'),.26]]),
        null,calc('拍手位置离墙多远（m）？','How far from the wall was the clap, in metres?',34,
          '声音往返的时间（s）','Round-trip time (s)',.2,'回声比原声晚 0.20 s。声波走的是往返路程 68 m，墙距为 34 m。','The delay is 0.20 s. The 68 m sound path goes to the wall and back, so halve it.'))],
      ['data',task('sound-repeat-delay','用重复读数测声速','Estimating sound speed from repeats',
        '声脉冲通过相距 6.8 m 的两个麦克风。三次测到从第一支到第二支的延时如下。',
        'A sound pulse passes microphones 6.8 m apart. Three trials give the delay from the first to the second microphone.',
        table('试次|延时（ms）','Trial|Delay (ms)',[[1,19],[2,20],[3,21]]),
        null,calc('用平均延时估算声速（m/s）。','Use the mean delay to estimate speed in m/s.',340,
          '平均延时（ms）','Mean delay (ms)',20,'平均 20 ms，即 0.020 s。两支麦克风之间只经过一程，用 6.8÷0.020。','The mean is 20 ms, or 0.020 s. The pulse travels one way between microphones: 6.8÷0.020.'))],
      ['data',task('sound-cycle-comparison','从振动记录比较频率','Comparing frequencies from cycle counts',
        '用同一个计时器记录两个音叉的完整振动次数。比较两者的音调，在此用频率表示。',
        'A timer counts complete vibrations of two tuning forks. Compare their pitch by calculating frequency.',
        table('音叉|完整振动次数|测量时间（s）','Fork|Complete vibrations|Time (s)',[['A',150,.5],['B',220,.5]]),
        null,calc('B 的频率比 A 高多少（Hz）？','By how many hertz is B’s frequency higher than A’s?',140,
          'A 的频率（Hz）','Frequency of A (Hz)',300,'将各自振动次数除以 0.5 s，得到 300 Hz 与 440 Hz，再相减。','Divide each count by 0.5 s to find 300 Hz and 440 Hz, then take the difference.'))]
    ],
    [
      ['choice',task('sound-compression','声波的疏密区','Compressing and spreading out air',
        '在一列向右传播的声音中，三个等大的很短区域内的气体分子数如下。',
        'A sound wave is moving right. The table gives the number of gas molecules in three small, equal-sized regions.',
        table('区域|相对分子数','Region|Relative molecule count',[['A',120],['B',80],['C',100]]),
        decision('哪项正确识别了压缩区和稀疏区？','Which identifies a compression and a rarefaction?',
          'A 压缩，B 稀疏|B 压缩，A 稀疏|C 压缩，A 稀疏|A 与 B 都压缩',
          'A is a compression and B a rarefaction|B is a compression and A a rarefaction|C is a compression and A a rarefaction|Both A and B are compressions',
          '等大区域里分子更多表示密度较高的压缩区。分子更少的是稀疏区。粒子振动方向与声波传播方向平行。',
          'More molecules in the same volume indicate a compression. Fewer indicate a rarefaction. Particle motion is parallel to propagation.'))],
      ['choice',task('sound-medium-time','比较声波在三种介质的走时','Comparing travel time in three media',
        '在模拟中，声音沿等长路径分别通过空气、水和一根钢棒。只比较表中的走时。',
        'In a simulation, a sound pulse travels the same distance through air, water and a steel rod. Compare only the recorded travel times.',
        table('介质|走时（ms）','Medium|Travel time (ms)',
          [[text('空气','Air'),8.8],[text('水','Water'),2],[text('钢','Steel'),.6]]),
        decision('按照传播速率从高到低排序。','Rank the media from greatest to least speed.',
          '钢、水、空气|空气、水、钢|水、钢、空气|钢、空气、水',
          'Steel, water, air|Air, water, steel|Water, steel, air|Steel, air, water',
          '路径等长，走时最短的传播最快。','For equal distances, the shortest travel time gives the greatest speed.'))],
      ['fill',task('sound-speed-ratio','水与钢中的传播速率','Comparing speed through water and steel',
        '同一声脉冲分别沿两条路径传播。两个接收器都记录了单程到达时间。',
        'A pulse travels along each path. Each receiver records a one-way travel time.',
        table('介质|路径长度（m）|走时（ms）','Material|Path length (m)|Travel time (ms)',
          [[text('水','Water'),3,2],[text('钢','Steel'),6,1.2]]),
        null,calc('钢中声速是水中声速的几倍？结果用精确分数表示。','How many times the speed in water is the speed in steel? Give an exact fraction.','10/3',
          '水中声速（m/s）','Speed in water (m/s)',1500,'两种速度分别是 1500 m/s 和 5000 m/s，相除得到 10/3。','The speeds are 1500 m/s and 5000 m/s. Their ratio is 10/3.'))],
      ['fill',task('sound-longitudinal-wavelength','相邻压缩中心之间的距离','Spacing between compressions',
        '某纵波沿 x 轴传播，表中列出同一时刻连续两个压缩中心的位置。声源频率为 800 Hz。',
        'A longitudinal wave travels along the x-axis. The table gives two consecutive compression centres at the same time. The source is 800 Hz.',
        table('压缩中心|位置（m）','Compression centre|Position (m)',[[1,.12],[2,.54]]),
        null,calc('求该声音的传播速率（m/s）。','Find the speed of the sound in m/s.',336,
          '波长（m）','Wavelength (m)',.42,'相邻压缩中心相距一个波长，为 0.42 m。乘 800 Hz 得 336 m/s。','Consecutive compression centres are one wavelength apart: 0.42 m. Multiply by 800 Hz.'))],
      ['fill',task('sound-ultrasound-wavelength','超声在水中的波长','Ultrasound wavelength in water',
        '传感器在水槽中发送短波列，频率和测得的波速如下。',
        'A sensor sends a short wave train into a tank. The frequency and measured speed are shown.',
        table('频率（kHz）|波速（m/s）','Frequency (kHz)|Wave speed (m/s)',[[50,1500]]),
        null,calc('求波长（mm）。','Find the wavelength in millimetres.',30,
          '频率（Hz）','Frequency (Hz)',50000,'50 kHz 等于 50,000 Hz。1500÷50,000＝0.030 m，也就是 30 mm。','Convert to 50,000 Hz. The wavelength is 0.030 m, or 30 mm.'))],
      ['data',task('sound-sonar-two-echoes','区分两次声呐回波','Interpreting two sonar echoes',
        '在虚拟水槽的一条竖直线上，两个反射面位于探头正下方。水中声速 1500 m/s，时间从发射脉冲算起。',
        'In a virtual tank, two reflectors lie directly below a probe. Take sound speed as 1500 m/s. Times are measured from emission.',
        table('回波|返回时间（ms）','Echo|Return delay (ms)',[[1,4],[2,10]]),
        null,calc('两反射面的垂直距离是多少（m）？','Find the vertical separation of the reflectors in metres.',4.5,
          '第二回波比第一回波多走的往返路程（m）','Additional round-trip path of echo 2 (m)',9,
          '两回波相差 6 ms，对应的额外往返路程是 9 m。单程深度差为 4.5 m。',
          'A 6 ms delay difference corresponds to 9 m of additional round-trip distance. Halve it for the depth difference.'))],
      ['data',task('sound-pulse-testing','用回波定位材料中的反射面','Locating a reflector in a solid',
        '虚拟探伤用同一探头发射和接收超声。第一个信号从材料内部的界面返回，第二个从材料底面返回。材料中的声速 6000 m/s。',
        'A virtual inspection probe both transmits and receives ultrasound. The first signal reflects from an internal interface, the second from the far face. Use 6000 m/s in the solid.',
        table('反射位置|发射到返回（µs）','Reflector|Round-trip time (µs)',
          [[text('内部界面','Internal interface'),20],[text('材料底面','Far face'),80]]),
        null,calc('内部界面距底面多少毫米？','How many millimetres is the internal interface from the far face?',180,
          '内部界面距探头的深度（mm）','Depth of internal interface from the probe (mm)',60,
          '两深度分别是 60 mm 和 240 mm。各自用声速乘往返时间再除以 2，最后相减。',
          'The depths are 60 mm and 240 mm. Multiply each round-trip time by speed, halve, and subtract.'))],
      ['data',task('sound-scope-cycle','从示波器刻度读超声频率','Reading ultrasound frequency on a scope',
        '虚拟示波器上相邻两个压缩峰间距为 2.5 格，水平时间刻度如下。每一峰与下一峰相隔一个周期。',
        'Successive compression peaks on a simulated oscilloscope are 2.5 horizontal divisions apart. A peak-to-peak interval is one period.',
        table('每格时间（µs）|相邻峰距（格）','Time per division (µs)|Peak separation (divisions)',[[10,2.5]]),
        null,calc('求声波的频率（kHz）。','Find the frequency in kilohertz.',40,
          '一个周期（µs）','One period (µs)',25,'周期为 10×2.5＝25 µs。其倒数是 40,000 Hz，高于 20 kHz，所以是超声。',
          'The period is 25 microseconds. Its reciprocal is 40,000 Hz, above 20 kHz, so the wave is ultrasound.'))]
    ]
  ];

  const domains=[
    {id:'motion-forces',label:text('运动、力与能量','Motion, forces and energy')},
    {id:'energy-thermal',label:text('热学','Thermal physics')},
    {id:'waves-light',label:text('波动、光学与声音','Waves, light and sound')},
    {id:'electric-magnetic',label:text('电学与磁学','Electricity and magnetism')},
    {id:'nuclear-physics',label:text('原子与核物理','Nuclear physics')},
    {id:'space-physics',label:text('空间物理','Space physics')}
  ];
  for(const {id,label} of domains){
    if(!topicsBySubject.physics.includes(id)){
      topics[id]=label;
      topicsBySubject.physics.push(id);
    }
  }
  const routes=[
    {id:'igcse-physics-core',label:text('IGCSE 0625 · Core','IGCSE 0625 · Core'),papers:[1,3]},
    {id:'igcse-physics-extended',label:text('IGCSE 0625 · Extended','IGCSE 0625 · Extended'),papers:[2,4]}
  ];
  const formats=['choice','fill','data'];
  const answerOrder=[2,0,3,1,1,0,2,3];
  function makeQuestion(route,tier,topic,problem,variant,format,difficulty,answer){
    const group='physics-0625-'+(tier?'extended':'core')+'-'+problem.key+'-'+variant;
    const {numeric,concept}=problem;
    const q={
      id:group,subject:'physics',topic,level:'L'+difficulty,
      skill:format==='choice'?'application':'calculation',physicsCourse:route.id,physicsFormat:format,
      schoolSet:group,focusOnly:true,curriculumRefs:[],
      knowledge:{id:'physics/'+topic+'/0625-'+problem.key,label:problem.title,difficulty,stage:'',foundation:false},
      material:{title:problem.title,body:problem.body,table:problem.readings},
      prompt:format==='choice'?concept.prompt:numeric.prompt,
      explanation:format==='choice'?concept.explanation:numeric.explanation
    };
    if(format==='choice'){
      q.answer=answer;
      const [correct,...distractors]=concept.options;
      distractors.splice(q.answer,0,correct);
      q.options=distractors;
    }else{
      q.format=format==='data'?'calculation':'fill';
      q.fields=[{label:text('最终答案 □','Final answer □'),expected:String(numeric.value)}];
      if(format==='data'){
        q.fields.unshift({label:text(numeric.checkpoint.zh+' □',numeric.checkpoint.en+' □'),expected:String(numeric.step)});
      }
    }
    return q;
  }

  const banks=new Map(routes.map((route,tier)=>{
    const bank=[];
    let choiceIndex=0;
    const recipes=tier?extended:core;
    domains.forEach(({id:topic},domain)=>{
      const mix=[5,6+Number(domain<4),5];
      const used=[0,0];
      formats.forEach((format,index)=>{
        for(let item=0;item<mix[index];item++){
          const family=(item+index)%2;
          const variant=++used[family];
          const problem=recipes[domain][family](4+variant);
          const difficulty=1+2*tier+(Math.floor((variant-1)/2)+family)%3;
          const answer=format==='choice'?answerOrder[(choiceIndex++ +tier)%answerOrder.length]:0;
          bank.push(makeQuestion(route,tier,topic,problem,variant,format,difficulty,answer));
        }
      });
    });
    const soundBank=sound[tier].map(([format,problem],index)=>{
      const difficulty=2+tier+Number(format==='data');
      const answer=answerOrder[(index+tier)%answerOrder.length];
      const q=makeQuestion(route,tier,'waves-light',problem,1,format,difficulty,answer);
      q.physicsSound=true;
      return q;
    });
    // Keep old IDs and mark only the questions replaced in the practice bank.
    for(const format of formats){
      const count=soundBank.filter(q=>q.physicsFormat===format).length;
      const replaced=bank.filter(q=>q.topic==='waves-light' && q.physicsFormat===format).slice(-count);
      for(const q of replaced) q.physicsCourseArchive=true;
    }
    questions.push(...bank,...soundBank);
    return [route.id,[...bank.filter(q=>!q.physicsCourseArchive),...soundBank]];
  }));
  globalThis.EachVeyaPhysicsIGCSE={routes,domains,banks};
})();
