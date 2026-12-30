(function () {
  'use strict';
  const {questions,topics,topicsBySubject,bilingual:bi}=globalThis.SmartStudyData;
  const choice=(zh,en,zhOptions,enOptions,whyZh,whyEn)=>({
    prompt:bi(zh,en),options:zhOptions.split('|').map((text,i)=>bi(text,enOptions.split('|')[i])),
    explanation:bi(whyZh,whyEn)
  });
  const number=(zh,en,expected,whyZh,whyEn)=>({prompt:bi(zh,en),expected,explanation:bi(whyZh,whyEn)});
  const table=(zh,en,rows)=>({head:zh.split('|').map((label,i)=>bi(label,en.split('|')[i])),rows});
  const scenario=(key,zh,en,zhBody,enBody,items,data)=>({key,label:bi(zh,en),body:bi(zhBody,enBody),items,data});
  const domains=[
    ['motion-forces',bi('运动与力','Motion and forces'),[
      scenario('journey','骑行与停歇','Cycling and stopping',
        '骑行者沿直线远离起点，速度保持不变或为零。表格记录从起点出发的时间和累计路程。',
        'A cyclist travels straight away from the start at a steady speed in each interval, stopping for part of the journey.',
        [
          choice('哪段时间在休息？','During which interval was the cyclist stopped?','10–15 s|0–10 s|15–25 s|全程都在休息','10–15 s|0–10 s|15–25 s|The entire trip','10 s 和 15 s 的路程相同，中间没有继续前进。','Distance is unchanged from 10 s to 15 s.'),
          number('最后 10 秒的平均速率是多少（m/s）？','What was the average speed over the final 10 seconds in m/s?',3,'最后一段路程为 50−20＝30 m，除以 10 s。','The cyclist travels 50−20 = 30 m in 10 s.'),
          choice('哪一段的路程—时间线最陡？','Which segment of a distance–time plot is steepest?','15–25 s|0–10 s|10–15 s|三段一样陡','15–25 s|0–10 s|10–15 s|All three are equally steep','斜率表示速率。三段的速率分别是 2、0、3 m/s。','Slope represents speed. The three speeds are 2, 0 and 3 m/s.'),
          number('去掉休息时间，只计算骑行时的平均速率（m/s）。','Exclude the stopped interval. Find the average moving speed in m/s.',2.5,'全程 50 m，骑行时间 25−5＝20 s。','Divide the total 50 m by the 20 s spent moving.')
        ],table('时间（s）|路程（m）','Time (s)|Distance (m)',[[0,0],[10,20],[15,20],[25,50]])),
      scenario('cart-forces','小车的推力与阻力','Push and drag on a trolley',
        '一辆质量 3 kg 的小车正在向右运动。推力水平向右 12 N，阻力水平向左 3 N，两力保持不变。',
        'A 3 kg trolley is moving to the right. A constant 12 N push acts to the right and a constant 3 N resistive force acts to the left.',
        [
          choice('小车接下来怎样运动？','How does the trolley move next?','向右加速|向右匀速|向右减速|立即向左运动','It speeds up rightward|It moves right at constant speed|It slows down while moving right|It immediately moves left','合力与速度方向相同，因此向右的速度增大。','The resultant force is in the direction of the velocity, so the rightward speed increases.'),
          number('小车加速度大小是多少（m/s²）？','Find the magnitude of the acceleration in m/s².',3,'合力为 12−3＝9 N，用 F＝ma。','The resultant is 12−3 = 9 N. Use F = ma.'),
          choice('若把推力减为 3 N，其他条件相同，会怎样？','If the push falls to 3 N while all else stays the same, what happens?','继续向右匀速|立即停止|向右加速|加速度向左','It continues rightward at constant speed|It instantly stops|It speeds up rightward|Its acceleration points left','两力抵消，速度保持原来的大小和方向。','The forces balance, so the trolley retains its velocity.'),
          number('要让它以 2 m/s² 向右加速，推力要多大（N）？','What push in N would give a rightward acceleration of 2 m/s²?',9,'所需合力 3×2＝6 N，再加上 3 N 阻力。','The required resultant is 3×2 = 6 N. Add the 3 N resistance.')
        ]),
      scenario('braking','看速度表分析刹车','Interpreting braking data',
        '两辆自行车从同一初速开始制动，各自的减速度在停车前保持不变。表中记录制动开始后的速度。',
        'Two cyclists brake from the same speed. Each has constant deceleration until stopping. The table gives their speeds after braking begins.',
        [
          choice('哪辆车制动减速度更大？','Which cycle has the larger deceleration?','甲|乙|一样大|初速相同所以无法判断','A|B|They are equal|Equal starting speeds make it impossible to tell','甲每秒减速 4 m/s，乙每秒减速 2 m/s。','A loses 4 m/s each second; B loses 2 m/s each second.'),
          number('乙车需要多久才停下（s）？','How long does cycle B take to stop in seconds?',6,'乙的速度每秒减少 2 m/s，12÷2＝6 s。','B loses 2 m/s each second, so 12÷2 = 6 s.'),
          number('甲车在停下前走了多少米？','How far does A travel before stopping, in metres?',18,'甲经过 3 s 停车。速度线下是三角形，面积为 ½×3×12。','A stops in 3 s. The area under the speed line is ½×3×12.'),
          choice('若另有相同的反应时间，两车的总停车距离会怎样变化？','If both riders also have the same reaction time, how do their total stopping distances change?','两车增加的距离相同|乙增加更多|甲增加更多|两车都不变','They increase by the same distance|B gains more distance|A gains more distance|Neither changes','反应期间两车都以相同的初速前进，因此增加的距离相等。','Both cover the same distance at their common initial speed during the reaction interval.')
        ],table('时间（s）|甲速度（m/s）|乙速度（m/s）','Time (s)|Speed A (m/s)|Speed B (m/s)',[[0,12,12],[1,8,10],[2,4,8],[3,0,6]])),
      scenario('springs','弹簧载荷实验','Spring loading experiment',
        '对同一弹簧逐次加载，表中给出了荷载与伸长量。只根据加载数据回答，不假设卸载后的形状。',
        'A spring is loaded in steps. The table shows its extension under each load. Use the loading data only; no unloading observations are given.',
        [
          choice('哪一步最先有证据表明伸长不再与力成正比？','Which measurement first gives evidence that extension is no longer proportional to load?','8 N|6 N|4 N|2 N','8 N|6 N|4 N|2 N','前面每 2 N 伸长 1 cm。由 6 N 到 8 N 却多伸长了 2 cm。','Initially every 2 N adds 1 cm. From 6 to 8 N the extension increases by 2 cm.'),
          number('按线性区拟合，弹簧劲度系数是多少（N/m）？','Find the spring constant from the linear region in N/m.',200,'例如取 4 N 对应 0.02 m。k＝F/x＝200 N/m。','For example use 4 N at 0.02 m. The ratio F/x is 200 N/m.'),
          choice('仅凭表格能断定卸载后会留下永久形变吗？','Can you tell from the table whether the spring will remain permanently stretched?','不能，需要卸载后的长度|能，因为最后一点不成正比|能，因为前面数据线性|能，因为弹簧受到了向下的力','No, a length after unloading is needed|Yes, because the last point is nonlinear|Yes, because the earlier points are linear|Yes, because the force is downward','非线性伸长不等于永久变形。要检查卸载后是否恢复原长。','Nonproportional extension does not prove permanent deformation. Measure the unloaded length.'),
          number('如果 5 N 仍在线性区，估计伸长量（cm）。','Assuming 5 N remains in the linear region, estimate the extension in cm.',2.5,'线性区每 1 N 伸长 0.5 cm，5×0.5＝2.5。','The initial slope is 0.5 cm/N, so the extension is 2.5 cm.')
        ],table('力（N）|伸长（cm）','Load (N)|Extension (cm)',[[0,0],[2,1],[4,2],[6,3],[8,5]])),
      scenario('collision','两辆小车相撞','A trolley collision',
        '向右为正。质量 2 kg 的甲车以 +5 m/s 运动，质量 3 kg 的乙车以 −1 m/s 运动。碰撞后两车连在一起，外界冲量可忽略。',
        'Take right as positive. Trolley A (2 kg) moves at +5 m/s and trolley B (3 kg) at −1 m/s. They stick on collision. External impulse is negligible.',
        [
          number('碰撞后的共同速度是多少（m/s）？','Find the common velocity after collision in m/s.',1.4,'初动量 2×5−3×1＝7 kg·m/s，除以总质量 5 kg。','The initial momentum is 10−3 = 7 kg·m/s. Divide by the total mass of 5 kg.'),
          choice('碰撞期间一定守恒的是哪一项？','Which quantity is conserved during the collision?','两车的总动量|两车各自的动量|两车的总动能|两车各自的速度','The total momentum of both trolleys|Each trolley’s momentum|The total kinetic energy of the trolleys|Each trolley’s velocity','外界冲量可忽略，所以系统总动量守恒。两车粘连，动能会减少。','Negligible external impulse conserves the system’s momentum. Sticking reduces kinetic energy.'),
          number('两车碰撞前后总动能少了多少（J）？','How much kinetic energy is lost, in joules?',21.6,'碰前动能为 25＋1.5＝26.5 J。碰后为 ½×5×1.4²＝4.9 J，差为 21.6 J。','Before: 25+1.5 = 26.5 J. After: ½×5×1.4² = 4.9 J. The loss is 21.6 J.'),
          choice('乙车受到的碰撞冲量方向是什么？','Which way does the collision impulse on B point?','向右|向左|竖直向上|冲量为零','Rightward|Leftward|Upward|There is no impulse','乙车速度从 −1 变成 +1.4 m/s，动量变化向右。','B changes from −1 to +1.4 m/s, so its momentum change points right.')
        ])
    ]],
    ['energy-thermal',bi('能量与热学','Energy and thermal physics'),[
      scenario('stairs','登楼做功','Climbing stairs','两名学生分别匀速爬上垂直高度相同的楼梯。每人重 500 N，楼梯高 4 m，甲用 8 s，乙用 10 s。忽略其他能量损失。','Two students each weigh 500 N. They climb the same vertical height of 4 m at steady speeds. A takes 8 s and B takes 10 s. Ignore other energy losses.',[
        choice('谁增加的重力势能较多？','Who gains more gravitational potential energy?','两人一样多|甲|乙|无法比较','Both gain the same|A|B|It cannot be determined','重量与垂直高度相同，重力势能增加量相同。','Both have the same weight and gain the same vertical height.'),
        number('甲的平均有用功率是多少（W）？','What is A’s average useful power in watts?',250,'提升做功是 500×4＝2000 J，再除以 8 s。','Divide the 2000 J gain in potential energy by 8 s.'),
        choice('若改走更长但高度相同的无摩擦坡道，重力势能增加量怎样变化？','On a longer frictionless ramp to the same height, how would the gain in potential energy change?','不变|变大|变小|变为零','It stays the same|It increases|It decreases|It becomes zero','重力势能只依赖重量和高度变化，与经过的路程无关。','The gain depends on weight and vertical rise, regardless of path length.'),
        number('乙的平均有用功率比甲少多少（W）？','By how many watts is B’s average useful power lower?',50,'乙为 2000÷10＝200 W，甲为 250 W。','B delivers 200 W while A delivers 250 W.')
      ]),
      scenario('motor','小马达的能量账','An energy budget for a motor','一个小马达在 6 s 内消耗 240 J 电能，把一个 30 N 的重物匀速提升 6 m。装置初末动能相同。','In 6 s a motor uses 240 J of electrical energy and lifts a 30 N load by 6 m at constant speed. Its initial and final kinetic energies are equal.',[
        number('输入功率是多少（W）？','What is the input power in watts?',40,'输入功率为 240 J÷6 s。','Divide 240 J by 6 s.'),
        choice('哪部分是这次提升的有用输出？','Which is the useful output for this lifting task?','重物重力势能的增加|电池输出的全部电能|马达外壳增加的内能|摩擦转移到空气的能量','The load’s gain in potential energy|All electrical energy supplied|The casing’s gain in internal energy|Energy transferred to the air by friction','这次任务的目的就是提高重物的高度。','The purpose of the device here is to raise the load.'),
        number('这次提升的效率是多少（填百分数，如 60）？','Find the efficiency as a percentage (enter a number such as 60).',75,'有用能量 30×6＝180 J，180÷240×100＝75。','The useful gain is 180 J. Divide by 240 J and multiply by 100.'),
        choice('其余输入能量到哪里去了？','What happens to the rest of the input energy?','主要转入装置和周围的内能|被摩擦消灭|全部留在重物的动能中|使重物质量变小','Mostly increases internal energy in the motor and surroundings|Friction destroys it|It remains entirely as the load’s kinetic energy|It reduces the load’s mass','能量守恒。摩擦和电阻会把部分输入转移到装置和环境。','Energy is conserved. Friction and electrical resistance transfer part of the input to the motor and surroundings.')
      ]),
      scenario('cooling','保温杯对照实验','Comparing insulated cups','完全相同的两只杯子各装同量的水，初温均为 70 °C。甲盖紧杯盖，乙没有盖子。室温为 20 °C，测量时不取下杯盖。','Two identical cups contain equal amounts of water at 70 °C. A has a closed lid and B is uncovered. Room temperature is 20 °C. Measurements do not require removing the lid.',[
        choice('哪条结论直接受数据支持？','Which conclusion is supported directly by the data?','本实验中有盖的杯子冷却较慢|杯盖完全阻止了传热|有盖杯中的水越来越热|散热只可能通过杯壁','In this test the covered cup cools more slowly|The lid prevents all heat transfer|Water in the covered cup gets hotter|Heat can only leave through the walls','同一时刻甲杯水温更高，但甲杯温度也在下降。','A remains warmer, but it still cools.'),
        number('乙在前 4 min 的平均降温速率（°C/min）是多少？','Find B’s average cooling rate in the first four minutes in °C/min.',3.75,'前 4 min 降低 70−55＝15 °C。','In four minutes the temperature falls by 15 °C.'),
        choice('若想提高结论可靠性，哪种做法最好？','Which change would most improve the reliability of the conclusion?','重复试验并交换两杯的盖子和位置|给甲杯多加水|把乙放在冷风口|用不同大小的杯子','Repeat while swapping which cup is covered and the cups’ positions|Add more water to A|Put B in a cold draught|Use different cup sizes','保持用水量等条件相同，并交换杯子位置，可降低位置及杯子个体差异的影响。','Keep conditions such as the amount of water fixed. Swap positions and lids to reduce effects of position and cup differences.'),
        number('从第 4 到第 8 分钟，甲比乙少降温多少（°C）？','By how many degrees does A cool less than B from minute 4 to minute 8?',4,'甲降 64−60＝4 °C，乙降 55−47＝8 °C。','A falls by 4 °C and B by 8 °C, a difference of 4 °C.')
      ],table('时间（min）|甲（°C）|乙（°C）','Time (min)|A (°C)|B (°C)',[[0,70,70],[4,64,55],[8,60,47]])),
      scenario('thermal-capacity','加热金属与水','Heating a metal and water','将 0.5 kg 水和 0.5 kg 金属分别加热。水的比热容是 4200 J/(kg·°C)，金属是 900 J/(kg·°C)。忽略散热和容器吸热。','Heat 0.5 kg of water and 0.5 kg of metal separately. Their specific heat capacities are 4200 and 900 J/(kg·°C), respectively. Ignore heat loss and heating of the containers.',[
        number('若水升温 8 °C，它吸收了多少能量（J）？','How much energy in joules does water absorb for a rise of 8 °C?',16800,'按 Q＝mcΔT，0.5×4200×8＝16800 J。','Use Q = mcΔT = 0.5×4200×8.'),
        choice('若两种样品吸收同样多的热，哪种升温多？','If both absorb the same amount of heat, which warms more?','金属|水|一样多|取决于加热器颜色','The metal|The water|They warm equally|It depends on heater colour','质量与吸热相同，比热容小的温升更大。','With equal mass and energy, the smaller specific heat capacity gives a larger rise.'),
        number('金属吸收 5400 J 后升温多少（°C）？','How many degrees does the metal warm after absorbing 5400 J?',12,'ΔT＝5400÷(0.5×900)＝12 °C。','Divide 5400 by the heat capacity 0.5×900 J/°C.'),
        choice('用时长和额定功率估算加热能量，若漏算散热，会怎样影响算出的比热容？','If all heater energy is assumed to heat the sample and some escapes, how is the calculated specific heat capacity affected?','偏大|偏小|不变|必定为零','It is too high|It is too low|It is unchanged|It must be zero','把逸散的能量也算作样品吸收，分子偏大，因此 Q/(mΔT) 偏大。','Including energy that escaped overestimates the numerator in Q/(mΔT).')
      ]),
      scenario('skater','滑道上的能量转化','Energy on a skate ramp','60 kg 滑板者从高 5 m 处静止下滑，到底部时速率为 8 m/s。以底部为势能零点，取 g＝10 N/kg。','A 60 kg skater starts from rest at a height of 5 m and reaches the bottom at 8 m/s. Take potential energy as zero at the bottom and g = 10 N/kg.',[
        number('到底部时，转移到内能等其他形式的能量是多少（J）？','How much energy in joules has transferred to thermal and other stores by the bottom?',1080,'起点能量 3000 J，底部动能 ½×60×8²＝1920 J，相差 1080 J。','The initial energy is 3000 J and the final kinetic energy is 1920 J. Subtract.'),
        choice('如果下滑路径改变，但起终点高度不变，哪种量一定不变？','If the path changes but both endpoint heights are fixed, what must stay the same?','重力势能的减少量|摩擦转移的能量|底部速度|下滑时间','The loss of potential energy|Energy transferred through friction|Speed at the bottom|Time taken','重力势能差取决于质量、重力场强与高度差。','Potential energy change depends on mass, gravitational field strength and change in height.'),
        number('若从底部滑上另一侧的光滑坡道，最高可到多少米？','How high in metres could the skater climb from the bottom on a frictionless second ramp?',3.2,'动能 1920 J 完全转成 mgh，1920÷600＝3.2 m。','All 1920 J becomes mgh, so the height is 1920÷600.'),
        choice('为什么真实下降过程的末速低于无摩擦模型的预测？','Why is the final speed lower than in a frictionless model?','部分机械能通过摩擦转移到其他能量库|重力势能在实际模型中不存在|质量在下滑过程中减小|重力在滑道底部变成零','Some mechanical energy is transferred to other stores through friction|Potential energy does not exist in the real case|The skater loses mass|Gravity vanishes at the bottom','总能量守恒，但并非所有重力势能都变成动能。','Total energy is conserved, but not all the gravitational energy becomes kinetic energy.')
      ])
    ]],
    ['electric-magnetic',bi('电路与电磁','Electricity and magnetism'),[
      scenario('series','串联灯泡','Lamps in series','在 12 V 理想电源两端串联两只灯泡。电流为 0.5 A，灯甲两端电压为 4 V。','Two lamps are in series across an ideal 12 V supply. The current is 0.5 A and lamp A has a voltage of 4 V.',[
        choice('通过乙灯的电流与通过甲灯的电流怎样比较？','How does current in lamp B compare with current in A?','一样大|更大|更小|为零','The same|Larger|Smaller|Zero','串联电路只有一条电流路径。','A series circuit provides a single current path.'),
        number('乙灯两端电压是多少（V）？','Find the voltage across B in volts.',8,'串联各元件分得的电压之和为 12 V。','The series voltage drops add to 12 V.'),
        choice('若拆掉其中一只灯，会怎样？','What happens if either lamp is removed?','两灯都熄灭|另一只更亮|另一只亮度不变|电源电压一定变成零','Both lamps go out|The other gets brighter|The other is unchanged|The supply voltage must vanish','拆掉元件使唯一的电流路径断开。','Removing either lamp opens the only current path.'),
        number('甲灯的工作功率是多少（W）？','Find lamp A’s operating power in watts.',2,'P＝UI＝4×0.5。','Use P = VI = 4×0.5.')
      ]),
      scenario('ohm-data','电压电流实验','Voltage and current investigation','两个元件分别接入可调电源。每次读数前等待稳定；实验记录如下。','Two components are tested separately on a variable supply. Readings are taken after each setting has stabilized.',[
        choice('哪个元件在表中满足欧姆定律的比例关系？','Which component shows proportional voltage and current in the table?','甲|乙|两者都满足|两者都不满足','A|B|Both|Neither','甲每增加 2 V 都增加 0.2 A，且电压与电流的比值相同。','For A, every 2 V adds 0.2 A and voltage divided by current is constant.'),
        number('甲的电阻是多少（Ω）？','Find A’s resistance in ohms.',10,'取一组读数，用 4÷0.4＝10 Ω。','Use V/I, for example 4÷0.4 = 10 Ω.'),
        choice('乙的工作电阻随电压升高怎样变化？','As voltage rises, what happens to B’s operating resistance?','变大|变小|不变|先变小再变大','It increases|It decreases|It is constant|It falls first, then rises','乙的 V/I 依次约为 10、13.3、15 Ω。','For B, V/I is approximately 10, 13.3, then 15 ohms.'),
        number('乙在 6 V 时的功率是多少（W）？','Find B’s power at 6 V in watts.',2.4,'由表读出 0.4 A，用 P＝UI＝6×0.4。','Read 0.4 A from the table and use P = VI.')
      ],table('电压（V）|甲电流（A）|乙电流（A）','Voltage (V)|Current A (A)|Current B (A)',[[2,.2,.2],[4,.4,.3],[6,.6,.4]])),
      scenario('parallel','并联的两条支路','Two parallel branches','6 Ω 和 3 Ω 两只电阻并联在 6 V 理想电源两端，导线电阻忽略不计。','A 6 Ω resistor and a 3 Ω resistor are connected in parallel across an ideal 6 V supply. Ignore wire resistance.',[
        number('总电流是多少（A）？','Find the total current in amperes.',3,'两支路分别为 1 A 和 2 A，汇合后相加。','The branch currents are 1 A and 2 A. Add them.'),
        choice('断开 3 Ω 支路，6 Ω 支路的电流如何变化？','How does current through 6 Ω change when the 3 Ω branch is opened?','不变|增大|减小但不为零|变为零','It stays the same|It increases|It falls but remains above zero|It becomes zero','理想电源保持端电压不变，6 Ω 支路的电阻也没变。','The ideal source maintains the same voltage and the 6 Ω resistance is unchanged.'),
        number('原并联电路的等效电阻是多少（Ω）？','Find the original equivalent resistance in ohms.',2,'整个并联网络电压为 6 V，总电流 3 A，等效电阻 2 Ω。','The network has 6 V across it and carries 3 A.'),
        choice('哪只电阻每秒产生的热量更多？','Which resistor converts more energy to heat each second?','3 Ω|6 Ω|两者相同|仅凭已知无法判断','The 3 Ω resistor|The 6 Ω resistor|They are equal|The information is insufficient','两支路电压相同，3 Ω 支路电流更大，P＝UI 更大。','Both have the same voltage. The 3 Ω branch takes more current and dissipates more power.')
      ]),
      scenario('magnet-test','电磁铁的可比试验','A fair electromagnet test','同一铁芯与相同规格导线在不同匝数、电流下吸起的回形针数量如下。这是虚拟实验记录。','This virtual experiment uses the same iron core and wire type, varying the turns and current. The table records how many paper clips are lifted.',[
        choice('要单独比较增加匝数的影响，应比较哪两组？','Which pair isolates the effect of increasing the number of turns?','A 与 B|A 与 C|A 与 D|B 与 C','A and B|A and C|A and D|B and C','A 与 B 的电流相同，只改变匝数。','A and B hold current constant and change only turns.'),
        number('保持电流为 0.4 A 时，匝数翻倍多吸起几枚？','At 0.4 A, how many more clips are lifted when the turns double?',6,'比较 C、D，15−9＝6。','Compare C and D: 15−9 = 6.'),
        choice('A 与 D 的对比能说明什么？','What can a comparison of A and D establish?','两因素一起改变，不能独立分辨各自影响|匝数的影响一定是电流的两倍|电流没有影响|匝数没有影响','Both changed, so their individual effects cannot be isolated|Turns have exactly twice the effect of current|Current has no effect|Turns have no effect','A、D 同时改变匝数和电流，不能把全部差异归给任何一个量。','Both factors change, so the difference cannot be attributed entirely to either one.'),
        number('用 B、D 比较电流改变的影响，回形针增加几枚？','Comparing B with D to test the effect of current, how many additional clips are lifted?',5,'匝数保持 40 匝，电流提高后数量从 10 到 15。','Turns stay at 40 while the count rises from 10 to 15.')
      ],table('组别|匝数|电流（A）|回形针数','Trial|Turns|Current (A)|Clips',[['A',20,.2,5],['B',40,.2,10],['C',20,.4,9],['D',40,.4,15]])),
      scenario('transformer','理想变压器','An ideal transformer','虚拟理想变压器的原线圈 300 匝、副线圈 75 匝。原线圈接入 24 V 交流电，副线圈接 3 Ω 电阻。','A simulated ideal transformer has 300 primary turns and 75 secondary turns. The input is 24 V AC, and the secondary supplies a 3 Ω resistor.',[
        number('副线圈的电压是多少（V）？','Find the secondary voltage in volts.',6,'按匝数比，24×75÷300＝6 V。','Use the turns ratio: 24×75÷300.'),
        choice('若将输入改为稳定直流，只考虑接通后的稳定阶段，为什么副线圈电压为零？','Why is there no secondary voltage in steady operation with constant direct current at the input?','穿过副线圈的磁通不再变化|磁场一直以更高频率反转|副线圈的匝数自动变为零|磁通变化变得更强','The flux through the secondary stops changing|The field reverses at a higher frequency|The secondary loses all its turns|The change in flux becomes stronger','需要磁通变化才会感应电压，稳定直流时磁通不变。','Induction requires changing flux, which steady DC does not provide.'),
        number('正常交流工作时，原线圈电流是多少（A）？','In normal AC operation, find the primary current in amperes.',.5,'副线圈电流 6÷3＝2 A，输出功率 12 W；理想情况下输入功率同为 12 W。12÷24＝0.5 A。','The secondary carries 2 A and delivers 12 W. The ideal input also supplies 12 W, so 12÷24 = 0.5 A.'),
        choice('保持 24 V 交流输入，若副线圈的匝数翻倍，输出电压怎样变？','At fixed 24 V AC input, how does doubling secondary turns affect output voltage?','翻倍|减半|不变|降为零','It doubles|It halves|It stays the same|It becomes zero','原线圈匝数和输入电压固定，输出电压与副线圈匝数成正比。','Output voltage is proportional to secondary turns at fixed input and primary turns.')
      ])
    ]],
    ['waves-light',bi('声、光与波','Sound, light and waves'),[
      scenario('wave-pulses','比较水波','Comparing water waves','在同一浅水槽中，甲、乙两列水波的传播速率相同。读数表示已稳定的波。','Two wave trains move at the same speed in one shallow tank. The measurements are for steady waves.',[
        choice('乙的波峰到波谷的竖直距离更大，说明哪项更大？','B has a greater vertical crest-to-trough distance. Which property is greater?','振幅|波速|波长|频率','Amplitude|Wave speed|Wavelength|Frequency','波峰到波谷的高度是振幅的两倍。','Crest-to-trough height is twice the amplitude.'),
        number('甲的波速是多少（cm/s）？','Find the speed of A in cm/s.',24,'v＝fλ＝3×8＝24 cm/s。','Use v = fλ = 3×8.'),
        choice('如果维持波速而提高频率，波峰间距怎样变？','What happens to the crest spacing if frequency increases at the same speed?','减小|增大|不变|先增后减','It decreases|It increases|It stays the same|It rises then falls','波长就是相邻波峰间距，λ＝v/f。','Crest spacing is the wavelength. At fixed speed, λ = v/f.'),
        number('乙的波长是多少（cm）？','Find B’s wavelength in centimetres.',4,'乙也以 24 cm/s 传播，用 24÷6。','Divide the shared wave speed of 24 cm/s by 6 Hz.')
      ],table('波列|频率（Hz）|波长（cm）|峰谷高差（cm）','Wave|Frequency (Hz)|Wavelength (cm)|Crest-to-trough height (cm)',[['A',3,8,1],['B',6,'—',2]])),
      scenario('echo','回声定位','Locating a wall with echoes','球场边的同学拍手后 0.40 s 听见墙面回声。空气中声速取 340 m/s。墙面静止。','A student claps and hears an echo from a stationary wall 0.40 s later. Use 340 m/s for sound in air.',[
        choice('回声用时对应的路径是什么？','Which path is measured by the echo time?','到墙再返回|只到墙|只从墙返回|声音沿墙面传播','To the wall and back|Only to the wall|Only back from the wall|Along the wall','墙面反射，时间包括来回两程。','The wall reflects the sound, so both legs are timed.'),
        number('同学距墙多少米？','How far is the student from the wall in metres?',68,'往返路程 340×0.40＝136 m，取一半。','The round trip is 136 m. Halve it.'),
        number('若同学再向墙走 17 m，预计回声时间（s）是多少？','What is the echo time in seconds after walking 17 m towards the wall?',.3,'新距离 51 m，往返时间 2×51÷340＝0.3 s。','The new distance is 51 m. Divide the 102 m round trip by 340.'),
        choice('同一气温下只是拍得更响，回声往返时间怎样变？','If the student only claps louder at the same air temperature, how does the echo time change?','基本不变|加倍|减半|等于零','It stays essentially unchanged|It doubles|It halves|It becomes zero','声音响度不同不改变此情境中的声速与路径长度。','Loudness does not change the wave speed or path length in this situation.')
      ]),
      scenario('reflection','用法线读反射角','Using the normal to read reflection angles','在平面镜实验中，以镜面法线为基准量角，三次测量如下。角度读数可能有小误差。','Angles in a plane-mirror experiment are measured from the normal. The readings may contain small measurement errors.',[
        choice('数据最支持什么关系？','Which law is best supported by the readings?','反射角约等于入射角|两角之和总是 90°|反射角约为入射角的一半|反射角不受入射角影响','Reflection angle is approximately equal to incidence angle|The angles always sum to 90°|Reflection angle is about half the incidence angle|Reflection angle is independent of incidence','每组角度差最多 1°，在小误差下支持两角相等。','Each pair differs by at most one degree, consistent with equality.'),
        number('按理论，若入射光与镜面夹角为 25°，反射角为多少度？','If the incoming ray makes 25° with the mirror surface, what is the ideal reflection angle from the normal?',65,'入射角按法线测量，为 90°−25°，反射角相等。','The angle from the normal is 90°−25°. The reflection angle equals it.'),
        choice('想减少角度读数误差，装置上最有帮助的改进是什么？','Which change would most help reduce angle-reading uncertainty?','标清入射点和法线并使用窄光束|把镜面涂成黑色|增加房间灯光就能消除误差|改成量光斑大小','Mark the incidence point and normal, and use a narrow beam|Paint the mirror black|Increase room lighting to remove all error|Measure spot size instead','清楚的法线和窄光束让两条角度边更容易定位。','A well-marked normal and narrow beam make both angle directions easier to identify.'),
        number('入射角为 35° 时，按理论在同一侧纸面上从入射点向两条光线各画一条射线，其夹角多少度？','At 35° incidence, what angle in degrees separates the two rays drawn outwards from the point of incidence?',70,'两条向外画的射线各与法线成 35°，分别在法线两侧。','The two outward rays lie on opposite sides of the normal, 35° from it on each side.')
      ],table('入射角（°）|反射角（°）','Incidence (°)|Reflection (°)',[[20,21],[35,34],[55,55]])),
      scenario('refraction','光从空气进入玻璃','Light entering glass','单色光从空气以 30° 入射到玻璃，角度从法线量。空气折射率近似 1，玻璃折射率为 1.5；取空气中光速 3×10⁸ m/s。','Monochromatic light enters glass from air at 30° from the normal. Use refractive indices 1 and 1.5, and an air speed of 3×10⁸ m/s.',[
        choice('进入玻璃的光向哪里偏折？','Which way does the transmitted ray bend?','向法线靠近|远离法线|方向反转|无论入射角如何都不偏折','Towards the normal|Away from the normal|It reverses|It never bends at any incidence','光从低折射率介质进入高折射率介质，折射角小于入射角。','Entering the higher-index medium gives a smaller angle from the normal.'),
        number('光在玻璃中的速率是空气中的几分之几？','Give the ratio of light speed in glass to its speed in air.','2/3','v＝c/n，得到 1÷1.5＝2/3。','Use v = c/n to obtain 1/1.5 = 2/3.'),
        choice('与空气中相比，玻璃中的频率和波长怎样变化？','Compared with air, how do frequency and wavelength change in glass?','频率不变，波长变短|频率变小，波长变长|频率不变，波长变长|频率和波长都不变','Frequency unchanged, wavelength shorter|Frequency lower, wavelength longer|Frequency unchanged, wavelength longer|Neither changes','跨越界面时频率保持不变，光速降低，所以波长缩短。','Frequency remains fixed at the boundary. Lower speed means shorter wavelength.'),
        number('折射角正弦的精确值是多少？','Find the exact sine of the refraction angle.','1/3','斯涅尔定律给出 sin30°/1.5＝1/3。','Snell’s law gives sin 30° divided by 1.5.')
      ]),
      scenario('lens','用凸透镜投影','Projection with a converging lens','一只薄凸透镜焦距 10 cm，物体高 4 cm，距透镜 15 cm。在另一侧的屏幕上调出清晰的像。使用薄透镜公式。','A thin converging lens of focal length 10 cm images a 4 cm tall object placed 15 cm away. A sharp image forms on a screen on the other side. Use the thin-lens equation.',[
        number('像距是多少（cm）？','Find the image distance in cm.',30,'1/v＝1/10−1/15＝1/30。','Use 1/v = 1/10−1/15 = 1/30.'),
        choice('屏上所成的像有什么特点？','What is the image on the screen like?','倒立且放大|正立且放大|倒立且缩小|正立且等大','Inverted and magnified|Upright and magnified|Inverted and reduced|Upright and life-sized','物距介于一倍和两倍焦距之间，像在两倍焦距之外，倒立且放大。','An object between one and two focal lengths forms an inverted enlarged image beyond two focal lengths.'),
        number('像的高度绝对值是多少（cm）？','What is the magnitude of the image height in cm?',8,'放大率绝对值为 v/u＝30/15＝2，像高 8 cm。','The magnification magnitude is 30/15 = 2, giving a height of 8 cm.'),
        choice('物体移到离透镜 8 cm 后，把屏幕平移能否再接到清晰像？','Can moving the screen catch a sharp image after the object is moved to 8 cm from the lens?','不能，物体在焦点以内，只形成虚像|可以，屏移到 8 cm 即可|可以，屏移到 10 cm 即可|不能，因为凸透镜从不成像','No, an object inside the focal length forms a virtual image|Yes, at 8 cm|Yes, at 10 cm|No, converging lenses never form images','物体在焦点内时出射光发散，屏上接不到实像。','Within the focal length the emerging rays diverge, so no screen position captures a real image.')
      ])
    ]],
    ['matter-pressure',bi('密度、压强与浮力','Density, pressure and buoyancy'),[
      scenario('displacement','用排水法测密度','Density by displacement','小石块在水中下沉。天平测得石块质量 78 g，石块完全浸没，未触底。水无溢出。','A small stone sinks in water. Its measured mass is 78 g. It is fully submerged without touching the bottom, and no water spills.',[
        choice('若石块上附有气泡，算出的密度会怎样？','How would air bubbles attached to the stone affect the calculated density?','偏小|偏大|不变|必定变成水的密度','Too low|Too high|Unchanged|Forced to equal water density','气泡也排水，让测得的体积偏大。质量不变，密度偏小。','The bubbles also displace water, overestimating volume without increasing measured mass.'),
        number('石块的体积是多少（cm³）？','Find the stone’s volume in cubic centimetres.',30,'82 mL−52 mL＝30 mL，等于 30 cm³。','The rise is 30 mL, equivalent to 30 cm³.'),
        number('石块的平均密度是多少（g/cm³）？','Find the stone’s mean density in g/cm³.',2.6,'ρ＝m/V＝78÷30。','Divide its mass of 78 g by 30 cm³.'),
        choice('读水面刻度时应怎样观察？','How should the water level be read?','视线与凹液面最低处等高|始终从上方看液面|始终从下方看液面|读取露出水面的石块顶端','At eye level with the bottom of the meniscus|From above the water surface|From below the water surface|Read the top of the stone','视线水平可以减少视差，水的凹液面以最低处为准。','Eye level reduces parallax. Read the bottom of water’s concave meniscus.')
      ],table('状态|量筒读数（mL）','State|Cylinder reading (mL)',[[bi('浸没前','Before immersion'),52],[bi('浸没后','After immersion'),82]])),
      scenario('footprint','雪地上的接触面积','Contact area on snow','某人的重量为 600 N。双脚均匀站立时，普通鞋的总接触面积为 0.04 m²，雪鞋为 0.24 m²。','A person weighs 600 N. Standing evenly on both feet, ordinary shoes have total contact area 0.04 m² and snowshoes have 0.24 m².',[
        choice('雪鞋不容易陷下去的主要原因是什么？','Why are snowshoes less likely to sink?','把相同的力分散到更大面积|减少了重力场强|人体质量随换鞋减少|让力集中在更小面积','They spread the same force across a larger area|They reduce gravitational field strength|The person’s mass falls|They concentrate the force on a smaller area','重力相同，增大接触面积降低平均压强。','The weight stays the same. Increasing area lowers average pressure.'),
        number('双脚穿雪鞋站立时，平均压强是多少（Pa）？','Find the average pressure in Pa when standing on both snowshoes.',2500,'用 p＝F/A＝600÷0.24。','Use p = F/A = 600÷0.24.'),
        number('普通鞋压强是雪鞋压强的多少倍（双脚都着地）？','How many times the snowshoe pressure do ordinary shoes exert when both feet are on the ground?',6,'力不变，压强与面积反比；0.24÷0.04＝6。','At fixed force, pressure is inversely proportional to area.'),
        choice('若只用一只雪鞋承重，压强与双脚穿雪鞋站立相比如何？','How does the pressure on one snowshoe compare with standing on two?','变为两倍|减半|一样大|变为六倍','It doubles|It halves|It stays the same|It becomes six times greater','总支撑力仍为 600 N，接触面积减半。','The full weight is supported over half the contact area.')
      ]),
      scenario('depth','水槽中的水压','Water pressure in a tank','三个传感器都在同一敞口水槽内，测量的是超过大气压的表压。水密度 1000 kg/m³，g＝10 N/kg。','Three sensors in one open tank measure gauge pressure above atmospheric pressure. The density is 1000 kg/m³ and g is 10 N/kg.',[
        choice('乙、丙在同一深度，但丙靠近侧壁。表压怎样比较？','B and C are at equal depth, but C is near a side wall. How do their gauge pressures compare?','一样大|乙更大|丙更大|两者都为零','They are equal|B is greater|C is greater|Both are zero','静水压取决于液面以下深度，横向位置不影响同一连通水体中的表压。','Hydrostatic pressure depends on depth; lateral position does not matter.'),
        number('乙的表压是多少（Pa）？','Find the gauge pressure at B in pascals.',4000,'p＝ρgh＝1000×10×0.4。','Use p = ρgh = 1000×10×0.4.'),
        choice('若换成密度较小的液体并保持深度，表压怎样变？','At the same depth, what happens to gauge pressure in a less dense liquid?','减小|增大|不变|都等于大气压','It decreases|It increases|No change|It equals atmospheric pressure','在 g、h 固定时，表压与液体密度成正比。','At fixed g and depth, gauge pressure is proportional to density.'),
        number('乙与甲的表压相差多少（Pa）？','By how many pascals does B’s gauge pressure exceed A’s?',2500,'只需计算深度差 0.25 m 对应的压强。','Use ρg times the depth difference of 0.25 m.')
      ],table('位置|深度（m）','Position|Depth (m)',[['A',.15],['B',.4],['C',.4]])),
      scenario('buoyant','测力计读数与浮力','Buoyancy from spring-balance readings','同一物体静止悬挂，在空气中示数为 12 N，完全浸没在水中时为 7 N。物体不碰容器，忽略空气浮力；g＝10 N/kg，水密度 1000 kg/m³。','An object hangs at rest. The balance reads 12 N in air and 7 N when fully submerged in water. It touches no part of the container. Ignore air buoyancy; use g = 10 N/kg and water density 1000 kg/m³.',[
        number('水对物体的浮力是多少（N）？','Find the buoyant force in newtons.',5,'浮力抵消了部分重力，大小为 12−7＝5 N。','The buoyant force supplies the missing 5 N of upward force.'),
        choice('若物体仍完全浸没但放得更深，浮力如何变？','If the object moves deeper but remains fully submerged, how does buoyancy change?','基本不变|变大|变小|变成零','It stays essentially the same|It increases|It decreases|It becomes zero','水密度与排水体积均不变，排开水的重量不变。','Density and displaced volume are unchanged, so displaced water has the same weight.'),
        number('物体体积是多少（cm³）？','Find the object’s volume in cubic centimetres.',500,'5 N 等于 0.5 kg 水的重力，0.5 kg 水占 500 cm³。','A 5 N buoyant force displaces 0.5 kg of water, or 500 cm³.'),
        choice('完全浸没在密度更大的液体中，测力计读数会怎样（物体仍悬挂且不碰壁）？','What happens to the balance reading in a denser liquid if the object stays fully submerged and suspended?','变小|变大|不变|必定等于 12 N','It decreases|It increases|It is unchanged|It must be 12 N','排开液体的重量增大，浮力增大，向上的拉力变小。','Denser fluid increases buoyancy, so a smaller upward tension is required.')
      ]),
      scenario('gas','密闭气体的压缩','Compressing a fixed amount of gas','一管密闭气体通过活动活塞缓慢压缩。每次稳定后等待温度回到初温。表中是绝对压强。','A fixed sample of gas is compressed slowly with a piston. Before taking each reading, the gas returns to its initial temperature. The pressures are absolute.',[
        choice('哪组关系受表中数据支持？','Which relationship is supported by the data?','压强和体积乘积保持不变|压强与体积正比|压强与体积之差固定|压强与体积之和固定','Pressure times volume is constant|Pressure is directly proportional to volume|Pressure minus volume is constant|Pressure plus volume is constant','100×60、120×50、150×40 都等于 6000。','The three pressure–volume products are all 6000.'),
        number('同样温度下体积压到 30 cm³，预期压强多少（kPa）？','At the same temperature, predict the pressure at 30 cm³ in kPa.',200,'用恒定乘积 6000÷30。','Divide the constant product 6000 by 30.'),
        choice('若压缩很快，立即测得压强比同体积下缓慢测的更大，最合理的解释是什么？','Why might very rapid compression give a higher immediate pressure than slow compression at the same volume?','气体暂时升温|气体分子全部消失|活塞下气体体积变为零|外界大气一定降为零','The gas temporarily warms|All the molecules disappear|The gas volume becomes zero|Atmospheric pressure must vanish','快速压缩时热量来不及传出，气体内能和温度可能上升。','In rapid compression the gas may warm before it can transfer energy out.'),
        number('若绝对压强从 100 kPa 增为 240 kPa，恒温下体积减少多少（cm³）？','At constant temperature, by how many cubic centimetres does volume fall as pressure rises from 100 to 240 kPa?',35,'新体积 6000÷240＝25 cm³，原体积 60 cm³，少了 35。','The new volume is 25 cm³, down from 60 cm³.')
      ],table('绝对压强（kPa）|体积（cm³）','Absolute pressure (kPa)|Volume (cm³)',[[100,60],[120,50],[150,40]]))
    ]]
  ];

  const reviewedWaveScenario=scenario('wave-traces','比较水波与声音波形','Comparing water waves and sound traces',
    '两份模拟记录分别测量水波和扬声器。两段声音来自同一扬声器，观测条件相同。表中周期指一次完整振动所需时间，峰谷高差是振幅的两倍。',
    'Two model records describe water waves and sound from one speaker. Both sound traces use the same conditions. Period is the time for one complete oscillation. The crest-to-trough height is twice the amplitude.',
    [
      choice('乙的音调比甲高，哪一项数据支持这个判断？','Which measurement supports the claim that B has a higher pitch than A?',
        '乙的振动周期更短|乙的峰谷高差更小|水波的波长为 6 cm|甲的峰谷高差更大',
        'B has a shorter period|B has a smaller crest-to-trough height|The water wavelength is 6 cm|A has a greater crest-to-trough height',
        '周期越短，每秒完整振动的次数越多。在这两段声音中，乙的频率较高。峰谷高差对应振幅，与音调是不同的量。',
        'A shorter period means more complete cycles per second, so B has a higher frequency. Crest-to-trough height describes amplitude rather than pitch.'),
      number('从声音甲的峰谷高差求振幅，单位为格。','Find the amplitude of sound A in divisions from its crest-to-trough height.',3,
        '从波峰到波谷经过平衡位置，路程是两个振幅。6 格的一半是 3 格。','The path from peak to trough spans two amplitudes. Half of 6 divisions is 3.'),
      choice('声音甲只调大响度，音调保持不变。示波图会怎样变化？','Sound A becomes louder while its pitch stays the same. What changes on its wave trace?',
        '振幅增大，周期不变|振幅不变，周期缩短|振幅减小，周期增大|振幅和周期均不变',
        'Amplitude increases and period stays the same|Amplitude stays the same and period decreases|Amplitude decreases and period increases|Both stay the same',
        '响度增加对应振幅变大。音调未变说明频率未变，因此周期也不变。',
        'Louder sound has greater amplitude under the same conditions. Unchanged pitch means unchanged frequency and period.'),
      number('表中的水波每秒振动 4 次，相邻波峰相距 6 cm。波速是多少 cm/s？','The water wave makes 4 oscillations per second with crests 6 cm apart. Find its speed in cm/s.',24,
        '相邻波峰间距是波长。每秒前进 4 个波长，即 4 × 6 = 24 cm。','Crest spacing is the wavelength. The wave travels four wavelengths per second, or 24 cm/s.')
    ],table('记录|周期（ms）|峰谷高差（格）|水波频率（Hz）|水波波长（cm）','Record|Period (ms)|Crest-to-trough height (divisions)|Water frequency (Hz)|Water wavelength (cm)',
      [[bi('声音甲','Sound A'),5,6,'—','—'],[bi('声音乙','Sound B'),2,4,'—','—'],[bi('水波','Water wave'),'—','—',4,6]]));

  const answerOrder=[2,0,3,1,1,0,2,3];
  const bank=[], archive=[];
  domains.forEach(([topic,label,sets],domain)=>{
    topics[topic]=label;
    topicsBySubject.physics.push(topic);
    function addScenario({key,label:point,body,items,data},tier,archived=false){
      const group='physics-general-'+key;
      const knowledge={id:'physics/'+topic+'/'+key,label:point,difficulty:tier+1,stage:'',foundation:false};
      const material={title:point,body,table:data};
      let choiceCount=0;
      items.forEach(({prompt,options,expected,explanation},index)=>{
        const q={
          id:group+'-'+(index+1),subject:'physics',topic,level:'L'+(tier+1),
          skill:options?'application':'calculation',curriculumRefs:[],focusOnly:true,
          physicsGeneral:true,physicsGeneralArchive:archived,schoolSet:group,knowledge,material,prompt,explanation
        };
        if(options){
          q.answer=answerOrder[(2*tier+2*domain+choiceCount++)%answerOrder.length];
          const [correct,...distractors]=options;
          distractors.splice(q.answer,0,correct);
          q.options=distractors;
        }else{
          q.format='fill';
          q.fields=[{label:bi('最终答案 □','Final answer □'),expected:String(expected)}];
        }
        (archived?archive:bank).push(q);
      });
    }
    sets.forEach((item,tier)=>{
      if(item.key==='wave-pulses'){
        addScenario(item,tier,true);
        addScenario(reviewedWaveScenario,tier);
      }else addScenario(item,tier);
    });
  });
  questions.push(...bank,...archive);
  globalThis.EachVeyaPhysicsGeneral={bank,domains:domains.map(([id,label])=>({id,label}))};
})();
