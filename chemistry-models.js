(function () {
  'use strict';

  const { bilingual: bi } = globalThis.SmartStudyData;
  const pair = value => bi(...value.split('|'));
  const model = (id, label, context, stepLabel, step, goalLabel, answer, method) =>
    ({ id, label: pair(label), context: pair(context), stepLabel: pair(stepLabel), step,
      goalLabel: pair(goalLabel), answer, method: pair(method) });
  const round = value => Number(value.toFixed(4));

  const states = n => [
    model('condensation','冷凝记录|Condensation records',
      `装置由两个容器组成。总质量为 ${n+30} g，其中空容器共重 30 g。气态水和液态水的总质量保持不变，最后仍有 2 g 水蒸气。|Two connected containers have a combined mass of ${n+30} g including their contents. The empty containers total 30 g. The total mass of water stays constant, with 2 g remaining as vapour.`,
      '水的总质量（g）|Total water mass (g)',n,'冷凝后的液态水质量（g）|Mass of liquid water after condensation (g)',n-2,
      '先减去容器质量，再减去仍是气态的水。|Subtract the mass of the containers, then subtract the water still in the vapour phase.'),
    model('evaporation','蒸发记录|Evaporation records',
      `一份模拟称量记录中，空杯为 30 g，初始总质量为 ${30+4*n} g，日终总质量为 ${30+3*n} g。只有水蒸发。|In a simulated weighing record, an empty cup has a mass of 30 g. The initial total is ${30+4*n} g and the final total is ${30+3*n} g. Only water evaporates.`,
      '初始的水质量（g）|Initial mass of water (g)',4*n,'蒸发的水质量（g）|Mass of water evaporated (g)',n,
      '空杯质量不变。两次总质量之差就是蒸发的水质量。|The cup mass is constant, so the change in the total mass is the water that evaporated.'),
    model('heating-curve','加热曲线与熔化|Heating curve and melting',
      `模拟记录显示，纯物质在第 ${n} 秒开始熔化，第 ${n+8} 秒全部熔化。加热器恒定传给样品 ${n} W 的功率。|A simulated record shows a pure substance starts melting at ${n} s and finishes at ${n+8} s. The sample receives energy at a constant rate of ${n} W.`,
      '熔化所用时间（s）|Time spent melting (s)',8,'熔化阶段样品吸收的能量（J）|Energy absorbed during melting (J)',8*n,
      '用平台两端的时间之差得到历时，再乘每秒吸收的能量。熔化时温度保持不变。|Find the duration of the plateau, then multiply by the energy supplied each second. The temperature stays constant during melting.'),
    model('cooling-curve','冷却曲线与凝固|Cooling curve and freezing',
      `模拟观测中，液体从 ${n+40} °C 开始降温，第 ${n} 秒到达 ${n+20} °C 并开始凝固。假设凝固前温度均匀下降。|A simulated liquid cools from ${n+40} °C and reaches ${n+20} °C at ${n} s, when it begins to freeze. Assume the cooling rate before freezing is constant.`,
      '凝固前温度下降量（°C）|Temperature drop before freezing (°C)',20,'凝固前平均降温速率（°C/s，保留四位小数）|Average cooling rate before freezing (°C/s, to four decimal places)',round(20/n),
      '先用初温减去凝固开始时的温度，再除以达到凝固点所用时间。|Subtract the freezing temperature from the initial temperature, then divide by the time taken to reach it.'),
    model('phase-energy','凝固平台与热损失|Freezing plateau and heat loss',
      `模拟数据中，${n} g 样品从第 10 秒到第 30 秒凝固。装置每秒散出 ${n+4} J，其中 4 J 每秒来自装置本身。|In a simulation, a ${n} g sample freezes between 10 s and 30 s. The system loses ${n+4} J each second, of which 4 J each second comes from the apparatus itself.`,
      '样品每秒放出的能量（J）|Energy released per second by the sample (J)',n,'样品每克凝固时放出的能量（J/g）|Energy released per gram as it freezes (J/g)',20,
      '从总散热速率扣除装置的贡献，乘以凝固持续时间，再除以样品质量。|Subtract the apparatus contribution from the rate of energy loss, multiply by the freezing time, then divide by the sample mass.')
  ];

  const atoms = n => {
    const isotopes = [['硼','boron',5,10,11],['碳','carbon',6,12,13],['氧','oxygen',8,16,18],['镁','magnesium',12,24,26],['硅','silicon',14,28,30],['氯','chlorine',17,35,37],['氖','neon',10,20,22],['铜','copper',29,63,65]];
    const [zh,en,z,a,b]=isotopes[n%isotopes.length];
    const abundance=2*n+20;
    return [
      model('atomic-number','同位素与中子|Isotopes and neutrons',
        `取 ${n} 个中性${zh}原子，每个原子的原子序数为 ${z}，质量数为 ${a}。|A set contains ${n} neutral ${en} atoms, each with atomic number ${z} and mass number ${a}.`,
        '每个原子的电子数|Electrons per atom',z,'全部原子的中子总数|Total neutrons in the set',(a-z)*n,
        '中性原子电子数等于质子数。质量数减质子数得每个原子的中子数，再乘原子个数。|A neutral atom has as many electrons as protons. Subtract the proton number from the mass number and multiply by the number of atoms.'),
      model('ion-electrons','离子的电子数|Electrons in an ion',
        `假想模型中有 ${n} 个原子，每个有 ${z} 个质子。每个原子失去 ${z%2+1} 个电子并形成离子。|A hypothetical model has ${n} atoms with ${z} protons each. Each atom loses ${z%2+1} electrons and forms an ion.`,
        '每个原子失电子前的电子数|Electrons per atom before the loss',z,'所得离子的电子总数|Total electrons in the resulting ions',n*(z-(z%2+1)),
        '失去电子只改变电子数，先算每个离子余下的电子，再乘以离子数。|Find the electrons left per ion, then multiply by the number of ions.'),
      model('average-mass','同位素的加权平均|Weighted mean of isotopes',
        `一个模拟${zh}样品只含质量数 ${a} 和 ${b} 的两种同位素，轻同位素占 ${abundance}%。用质量数近似同位素的相对质量。|A simulated ${en} sample contains only isotopes of mass numbers ${a} and ${b}. The lighter one makes up ${abundance}%. Use mass numbers as approximate isotope masses.`,
        '重同位素百分数（%）|Percentage of the heavier isotope (%)',100-abundance,'相对原子质量的估计值|Estimated relative atomic mass',round((a*abundance+b*(100-abundance))/100),
        '用 100% 减去轻同位素比例，再将两种质量数乘以各自比例并相加。|Subtract the lighter percentage from 100%, then multiply each mass by its fraction and add.'),
      model('isotope-mixture','从平均质量反推丰度|Inferring abundance from a mean mass',
        `模拟${zh}样品仅含质量数 ${a} 和 ${b} 的同位素。按质量数近似的平均值为 ${round(a+(b-a)*abundance/100)}。|A simulated ${en} sample contains only isotopes of mass numbers ${a} and ${b}. The mean calculated from those mass numbers is ${round(a+(b-a)*abundance/100)}.`,
        '两种同位素的质量数差|Difference in the mass numbers',b-a,'重同位素的百分数（%）|Percentage of the heavier isotope (%)',abundance,
        '平均质量数减轻同位素的质量数，再除以两端的质量数差并化为百分数。|Subtract the lighter mass number from the mean. Divide by the gap between the two mass numbers and convert to a percentage.'),
      model('isotope-recovery','混合后的同位素记录|Isotope records for a mixture',
        `同一种元素的两份模拟样品有相同同位素。甲有 ${10*n} 个原子，其中 20% 为重同位素；乙有 ${20*n} 个原子，其中 50% 为重同位素。|Two simulated samples of the same element have the same isotopes. A contains ${10*n} atoms, 20% heavy isotope; B contains ${20*n} atoms, 50% heavy isotope.`,
        '两份样品的重同位素总数|Total number of heavy-isotope atoms',12*n,'混合后重同位素百分数（%）|Heavy-isotope percentage in the mixture (%)',40,
        '分别计算重同位素原子数并相加，再除以混合后的总原子数。|Add the heavy-isotope atom counts, then divide by the total atom count.')
    ];
  };

  const amounts = n => [
    model('formula-mass','由化学式求式量|Formula mass from a formula',
      `一张标签列出 ${n} 个 CO₂ 分子组成的一组微粒。取 C 的相对原子质量 12，O 为 16。|A label shows a set of ${n} CO₂ molecules. Use relative atomic masses C = 12 and O = 16.`,
      '一组中的氧原子总数|Total number of oxygen atoms in the set',2*n,'一组分子的相对分子质量之和|Sum of the relative molecular masses for the set',44*n,
      '每个 CO₂ 有两个氧原子。每个分子的相对分子质量是 12 + 2 × 16。|Each CO₂ molecule contains two oxygen atoms and has relative molecular mass 12 + 2 × 16.'),
    model('mass-balance','配平后的质量比|Mass ratio in a balanced equation',
      `模型反应为 C + O₂ → CO₂。消耗 ${3*n} g 碳。取 C = 12，O = 16，碳全部反应。|The model equation is C + O₂ → CO₂. It uses ${3*n} g of carbon. Take C = 12 and O = 16. All the carbon reacts.`,
      '消耗的氧气质量（g）|Mass of oxygen gas used (g)',8*n,'生成的二氧化碳质量（g）|Mass of carbon dioxide formed (g)',11*n,
      '配平式给出质量比 12∶32∶44。也可用反应物质量相加验证产物质量。|The balanced equation gives the mass ratio 12:32:44. The product mass also equals the sum of the reacting masses.'),
    model('moles','化学计量与物质的量|Amounts and stoichiometry',
      `模拟反应 2Mg + O₂ → 2MgO。镁的摩尔质量为 24 g/mol，有 ${12*n} g 镁完全反应。|The simulated reaction is 2Mg + O₂ → 2MgO. The molar mass of magnesium is 24 g/mol and ${12*n} g reacts completely.`,
      '消耗的镁（mol）|Amount of magnesium used (mol)',n/2,'消耗的氧气（mol）|Amount of oxygen used (mol)',n/4,
      '用镁的质量除以摩尔质量，再按配平式取一半作为氧气的物质的量。|Divide the magnesium mass by its molar mass, then use the 2:1 ratio of Mg to O₂.'),
    model('limiting','限量反应物|Limiting reactant',
      `模型反应 2Mg + O₂ → 2MgO。初始有 ${6*n} mmol Mg 和 ${2*n} mmol O₂，反应完全。|In the model reaction 2Mg + O₂ → 2MgO, ${6*n} mmol Mg and ${2*n} mmol O₂ are initially present. The reaction goes to completion.`,
      '反应消耗的镁（mmol）|Amount of magnesium consumed (mmol)',4*n,'剩余的镁（mmol）|Amount of magnesium left (mmol)',2*n,
      '氧气先耗尽。每份氧气消耗两份镁，从初始镁的量减去消耗量。|Oxygen is limiting. Each unit of oxygen consumes two units of magnesium, which must be subtracted from the starting amount.'),
    model('yield','限量反应与百分产率|Limiting reactant and percentage yield',
      `模型反应 2Mg + O₂ → 2MgO，初始有 ${6*n} mmol Mg 和 ${2*n} mmol O₂。实际收集到 ${3*n} mmol MgO。|The model reaction 2Mg + O₂ → 2MgO starts with ${6*n} mmol Mg and ${2*n} mmol O₂. The actual amount of MgO collected is ${3*n} mmol.`,
      '理论产物（mmol）|Theoretical amount of product (mmol)',4*n,'产率（%）|Percentage yield (%)',75,
      '先用限量的氧气求理论产量。产率为实际产量除以理论产量再乘 100%。|Use the limiting oxygen to calculate the theoretical amount. Divide actual by theoretical yield and multiply by 100%.')
  ];

  const row = (id, label, context, step, goal, rule) =>
    model(id, label, context, step[0], step[1], goal[0], goal[1], rule);

  function electro(n) {
    const a=2*n+10;
    return [
      row('electrode-charge','电极与离子迁移|Electrodes and ion movement',
        `模拟图中，${a} 个带正电的离子和 ${n} 个带负电的离子移向不同电极。|A model shows ${a} positive ions and ${n} negative ions travelling to different electrodes.`,
        ['向阳极移动的离子数|Number moving towards the anode',n],['向阴极移动的离子数比向阳极多几个|How many more ions move towards the cathode than the anode',a-n],
        '阴离子移向正极（阳极），阳离子移向负极（阴极）。用两者数量相减。|Anions move to the positive anode and cations to the negative cathode. Subtract the counts.'),
      row('copper-deposit','阴极质量变化|Cathode mass change',
        `铜电镀的三次模拟称量记录依次为 ${a}、${a+n}、${a+3*n} mg。相邻两次读数的时间间隔相同。|Three simulated cathode mass readings during copper plating are ${a}, ${a+n} and ${a+3*n} mg at equal time intervals.`,
        ['第一段时间的质量增加量（mg）|Mass gain in the first interval (mg)',n],['第二段时间的质量增加量（mg）|Mass gain in the second interval (mg)',2*n],
        '比较相邻称量值。铜在阴极沉积，所以质量上升。|Subtract consecutive mass readings. Copper deposits at the cathode and increases its mass.'),
      row('electron-balance','阴极半反应|Cathode half-equation',
        `模拟记录有 ${a} mmol Cu²⁺到达阴极，只有 ${n} mmol 得到电子并沉积为 Cu。|In a simulation, ${a} mmol of Cu²⁺ reach the cathode. Only ${n} mmol gain electrons and deposit as copper metal.`,
        ['未还原的 Cu²⁺（mmol）|Amount of Cu²⁺ not reduced (mmol)',a-n],['还原过程消耗的电子（mmol）|Amount of electrons consumed (mmol)',2*n],
        '先找实际还原的 Cu²⁺数量。Cu²⁺ + 2e⁻ → Cu，每个离子消耗两个电子。|Use the amount actually reduced. Cu²⁺ + 2e⁻ → Cu consumes two electrons per ion.'),
      row('electrode-loss','电极间的铜转移|Copper transfer between electrodes',
        `一份理想化硫酸铜电解模型用两支铜电极，无副反应。阴极质量从 ${a} mg 增至 ${a+n} mg，阳极起始质量为 ${a+2*n} mg。|An idealised copper sulfate electrolysis model uses two copper electrodes and has no side reactions. The cathode increases from ${a} mg to ${a+n} mg. The anode initially has a mass of ${a+2*n} mg.`,
        ['阴极增加的质量（mg）|Cathode mass gain (mg)',n],['阳极的最终质量（mg）|Final mass of the anode (mg)',a+n,
        ],'铜在阴极析出，在阳极溶解。理想模型中两极的铜质量变化量相等、方向相反。|Copper deposits at the cathode and dissolves at the anode. In the ideal model the two mass changes are equal and opposite.'),
      row('charge-efficiency','电荷与电流效率|Charge and current efficiency',
        `模拟铜电镀共通过 ${10*n} mmol 电子，其中 80% 用于将 Cu²⁺ 还原为 Cu。|A plating simulation passes ${10*n} mmol of electrons. Of them, 80% reduce Cu²⁺ to Cu.`,
        ['用于还原铜离子的电子（mmol）|Electrons used to reduce copper ions (mmol)',8*n],['沉积的铜（mmol）|Copper deposited (mmol)',4*n],
        '先按 80% 扣除旁路消耗。Cu²⁺ 每沉积 1 mol 需 2 mol 电子。|Take 80% of the total electron amount, then divide by two electrons per copper ion.')
    ];
  }

  function energy(n) {
    const t=20+n;
    return [
      row('exo-shift','放热的温度证据|Temperature evidence for an exothermic process',
        `模拟观测中，混合物 A 从 20 °C 升到 ${t} °C，空白 B 从 20 °C 升到 22 °C。用 B 的升温量作背景修正。|In a simulation, mixture A rises from 20 °C to ${t} °C. Blank B rises from 20 °C to 22 °C. Use the blank rise as a background correction.`,
        ['A 的观测升温量（°C）|Observed temperature rise for A (°C)',n],['修正后的升温量（°C）|Corrected temperature rise (°C)',n-2],
        '分别求温度变化，再减去空白的升温。修正后的正温变是放热的证据。|Find both temperature rises and subtract the blank. A positive corrected change is evidence of energy release.'),
      row('endo-cold','吸热的温度证据|Temperature evidence for an endothermic process',
        `虚拟记录中，溶液 A 从 ${t} °C 降到 20 °C，空白同温起始后下降 1 °C。|In virtual records, solution A cools from ${t} °C to 20 °C. A blank starts at the same temperature and cools by 1 °C.`,
        ['A 的观测降温量（°C）|Observed temperature drop for A (°C)',n],['扣除空白后的降温量（°C）|Temperature drop after the blank correction (°C)',n-1],
        '先用初温减末温，再扣除空白的 1 °C 降温。|Subtract final temperature from initial temperature, then subtract the 1 °C blank drop.'),
      row('energy-profile','能量剖面图|Reaction energy profile',
        `同一能量零点下，反应物、最高点、产物分别位于 ${5*n}、${9*n}、${3*n} kJ/mol。|On a shared energy scale, reactants, the peak and products are at ${5*n}, ${9*n} and ${3*n} kJ/mol.`,
        ['正向反应的活化能（kJ/mol）|Forward activation energy (kJ/mol)',4*n],['反向反应的活化能（kJ/mol）|Reverse activation energy (kJ/mol)',6*n],
        '正向从反应物出发，反向从产物出发，分别用峰值减去各自起点。|Subtract the starting energy from the peak. The starting point is the reactants for the forward direction and the products for the reverse.'),
      row('bond-energy','断键、成键与能量|Bond breaking, bond making and energy',
        `某模型中，断键共需 ${12*n} kJ/mol，成键放出 ${15*n} kJ/mol。催化剂把正向峰值相对于反应物的高度从 ${11*n} 降为 ${7*n} kJ/mol。|A model reaction requires ${12*n} kJ/mol to break bonds and releases ${15*n} kJ/mol in forming bonds. A catalyst lowers the forward barrier from ${11*n} to ${7*n} kJ/mol.`,
        ['活化能下降量（kJ/mol）|Decrease in activation energy (kJ/mol)',4*n],['反应净能量变化（kJ/mol，含正负号）|Net energy change (kJ/mol, with its sign)',-3*n],
        '断键为吸收，成键为放出。活化能下降不改变两端的能量差。|Bond breaking is an energy input and bond making releases energy. A changed barrier does not change the net energy difference.'),
      row('heat-correction','量热校正与摩尔能变|Calorimetry correction and molar energy change',
        `模拟量热记录中，溶液吸收 ${10*n} J，装置吸收 ${2*n} J。反应物消耗 ${3*n} mmol，无其他能量转移。|In a calorimetry simulation, the solution absorbs ${10*n} J and the apparatus absorbs ${2*n} J. The reaction uses ${3*n} mmol of reactant, with no other transfers.`,
        ['周围总共吸收的能量（J）|Total energy absorbed by the surroundings (J)',12*n],['按该反应物计的摩尔能变（kJ/mol，含正负号）|Molar energy change per mole of that reactant (kJ/mol, with its sign)',-4,
        ],'周围吸热就是反应放热。J/mmol 在数值上等于 kJ/mol，放热取负号。|Energy gained by the surroundings is lost by the reaction. J/mmol has the same numerical value as kJ/mol. Use a negative sign for release.')
    ];
  }

  function rates(n) {
    return [
      row('gas-count','从产气记录比较反应|Comparing gas production',
        `虚拟记录中，两次反应起始气体收集量均为 0。20 s 后，甲收集到 ${3*n} cm³，乙收集到 ${2*n} cm³。|Both runs start with no gas collected. The virtual readings after 20 s are ${3*n} cm³ for A and ${2*n} cm³ for B.`,
        ['甲前 20 s 的产气量（cm³）|Gas produced by A in 20 s (cm³)',3*n],['同一时段甲比乙多收集的气体（cm³）|Extra gas collected from A in the same time (cm³)',n,
        ],'用同一时段的产气量比较两次反应，甲的平均产气速率较高。|Compare gas production over equal times. Run A has the greater mean gas production rate.'),
      row('rate-average','平均反应速率|Mean reaction rate',
        `虚拟气量记录在第 5 秒为 ${n} cm³，第 15 秒为 ${4*n} cm³。|Virtual gas readings are ${n} cm³ at 5 s and ${4*n} cm³ at 15 s.`,
        ['两次读数之差（cm³）|Difference between the readings (cm³)',3*n],['这段时间平均产气速率（cm³/s）|Mean gas production rate over this interval (cm³/s)',3*n/10],
        '气体增加量除以两次读数之间的时间差。|Divide the increase in volume by the time interval.'),
      row('catalyst-control','催化剂与产量|Catalyst and yield',
        `模拟中两组物料相同，甲有催化剂。两组均收集到 ${4*n} cm³ 后不再产气；甲耗时 20 s，乙耗时 40 s。|Two simulated runs use identical reactant amounts. A uses a catalyst. Both stop producing gas at ${4*n} cm³; A takes 20 s and B takes 40 s.`,
        ['甲全过程平均产气速率（cm³/s）|Mean gas production rate for A (cm³/s)',n/5],['甲平均产气速率是乙的几倍|Ratio of the mean rate for A to the rate for B',2],
        '产气终值相同，所以平均速率之比等于用时的反比。|With equal total gas volumes, the mean rates are inversely proportional to the times.'),
      row('rate-intervals','判断斜率变化|Comparing slopes over two intervals',
        `反应开始后 0、10、30 秒的模拟累计气量是 0、${6*n}、${8*n} cm³。|Simulated cumulative gas volumes at 0, 10 and 30 seconds are 0, ${6*n} and ${8*n} cm³.`,
        ['前 10 秒平均产气速率（cm³/s）|Mean gas production rate in the first 10 s (cm³/s)',3*n/5],['前一段速率是后一段的几倍|Ratio of the early rate to the later rate',6],
        `后一段只增加了 ${2*n} cm³，跨 20 秒。比较两个区间的斜率。|The volume increases by ${2*n} cm³ during the later 20 s. Compare the interval slopes.`),
      row('reversible-flow','可逆反应的净速率|Net rate of a reversible reaction',
        `密闭模型 A ⇌ B 中，开始记录后的每秒正向转化 ${5*n} 个粒子，逆向转化 ${3*n} 个粒子。假设这两个速率在开始的 4 s 内保持不变。|In a closed A ⇌ B model, ${5*n} particles convert forward and ${3*n} backward each second. Assume the rates are constant over the first 4 s.`,
        ['B 每秒净增加粒子数|Net increase in B particles per second',2*n],['前 4 秒 B 的净增加粒子数|Net increase in B particles over 4 s',8*n],
        '净变化等于正向转化减去逆向转化。两者相等时才是动态平衡。|Net change equals forward conversion minus reverse conversion. Dynamic equilibrium requires equal rates.')
    ];
  }

  const acids = n => [
    row('indicator','酸碱指标|Acid–base indicators',
      `虚拟检测共有 ${5*n} 份样品。其中 pH 小于 7 的有 ${2*n} 份，pH 大于 7 的有 ${n} 份。检测温度为 25 °C。|A virtual survey at 25 °C has ${5*n} samples. ${2*n} have pH below 7 and ${n} have pH above 7.`,
      ['非中性样品数|Number of non-neutral samples',3*n],['中性样品数|Number of neutral samples',2*n],
      '25 °C 时，中性水溶液的 pH 为 7。总样品数减去酸性和碱性样品数。|A neutral aqueous sample has pH 7 at 25 °C. Subtract acidic and alkaline samples from the total.'),
    row('titration-reading','滴定管刻度|Reading a burette',
      `一份虚拟滴定记录中，滴定管起点读数为 ${n} cm³，终点读数为 ${n+14} cm³。另一次可比滴定的用量为 16 cm³。|A virtual titration records a burette reading of ${n} cm³ at the start and ${n+14} cm³ at the endpoint. A separate comparable run delivers 16 cm³.`,
      ['第一次滴定的用量（cm³）|Volume delivered in the first run (cm³)',14],['两次用量的算术平均值（cm³）|Arithmetic mean of both delivered volumes (cm³)',15],
      '滴定管实际用量是末读数减初读数。平均值按两次实际用量计算。|The delivered volume is the final reading minus the initial reading. Average the delivered volumes.'),
    row('neutralisation','一比一的中和|One-to-one neutralisation',
      `虚拟模型中，HCl + NaOH → NaCl + H₂O。一份溶液含 ${4*n} mmol HCl，加入了 ${n} mmol NaOH。|In a simulation, HCl + NaOH → NaCl + H₂O. A sample with ${4*n} mmol HCl receives ${n} mmol NaOH.`,
      ['形成的 NaCl（mmol）|Amount of NaCl formed (mmol)',n],['剩余的 HCl（mmol）|Amount of HCl remaining (mmol)',3*n],
      '按 1∶1 消耗，加入的碱用完，每消耗 1 mol 碱生成 1 mol 盐。|The reactants are consumed 1:1. The added base is limiting and gives one mole of salt per mole of base.'),
    row('titration-ratio','按反应系数推算浓度|Concentration from stoichiometric titration',
      `模拟滴定中，${n} mL H₂SO₄ 恰好被 ${2*n} mL、浓度为 0.30 mol/L 的 NaOH 中和。H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O。|In a titration simulation, ${n} mL of H₂SO₄ is exactly neutralised by ${2*n} mL of 0.30 mol/L NaOH. H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.`,
      ['消耗的 H₂SO₄（mmol）|Amount of H₂SO₄ used (mmol)',round(.3*n)],['H₂SO₄ 的浓度（mol/L）|H₂SO₄ concentration (mol/L)',.3],
      '用碱的浓度乘毫升数得 mmol，再按 2∶1 换算为酸的量。酸的 mmol 除以 mL 得 mol/L。|Multiply the base concentration by mL to find mmol. Apply the 2:1 ratio then divide acid mmol by mL for mol/L.'),
    row('back-titration','返滴定中的剩余量|Excess reagent in a back titration',
      `虚拟模型中，碳酸钙与过量的 ${8*n} mmol HCl 反应，剩余酸恰好由 ${2*n} mmol NaOH 中和。CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O。|In a simulation, calcium carbonate reacts with ${8*n} mmol excess HCl. The leftover acid is exactly neutralised by ${2*n} mmol NaOH. CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O.`,
      ['与碳酸钙反应的 HCl（mmol）|Amount of HCl reacting with calcium carbonate (mmol)',6*n],['原有 CaCO₃（mmol）|Initial amount of CaCO₃ (mmol)',3*n],
      '扣除被碱中和的酸，再按 2 mol HCl 对应 1 mol CaCO₃ 换算。|Subtract the acid neutralised by the base, then apply the ratio of two HCl to one CaCO₃.')
  ];

  const periodic = n => [
    row('group-pattern','主族与最外层电子|Main group and outer electrons',
      `在微粒图中，${n} 个钠原子与 ${2*n} 个氯原子各自保持中性，每个钠原子有 1 个外层电子、每个氯原子有 7 个。|A particle diagram shows ${n} neutral sodium atoms and ${2*n} neutral chlorine atoms. Each sodium has one outer electron; each chlorine has seven.`,
      ['氯原子的外层电子总数|Total number of outer electrons on chlorine atoms',14*n],['两类原子的外层电子总数|Total number of outer electrons on all atoms',15*n],
      '分别用原子数乘该元素每个原子的外层电子数，再相加。|Multiply each atom count by its number of outer electrons and add.'),
    row('noble-shell','周期与完整电子层|Periods and full outer shells',
      `模型画出 ${n} 个氦原子和 ${2*n} 个氖原子。氦的电子排布为 2，氖的电子排布为 2,8。|A model shows ${n} helium atoms and ${2*n} neon atoms. Helium has electron arrangement 2; neon has 2,8.`,
      ['氖原子的外层电子总数|Total number of outer electrons on the neon atoms',16*n],['两种原子的外层电子总数|Total number of outer electrons on all atoms',18*n],
      '两者最外层都已填满，但氦的最外层只容纳 2 个电子。按给定的原子数累计。|Both outer shells are full. For helium the full outer shell contains two electrons. Count each kind separately.'),
    row('halogen-trend','卤素置换|Halogen displacement',
      `两组模拟记录各有 ${3*n} 个溴离子。甲加入足量氯气，乙加入足量碘。考虑卤素置换，甲反应完全。|Two simulated samples each have ${3*n} bromide ions. A receives excess chlorine and B excess iodine. Consider halogen displacement; the reaction in A goes to completion.`,
      ['乙中剩余的溴离子数|Number of bromide ions remaining in B',3*n],['两组被氧化的溴离子总数|Total number of bromide ions oxidised across both samples',3*n],
      '氯比溴活泼，可以氧化溴离子。碘比溴不活泼，不能这样置换。|Chlorine is more reactive than bromine and oxidises bromide. Iodine is less reactive than bromine and does not displace it.'),
    row('displacement-ratio','卤素置换的定量关系|Stoichiometry of halogen displacement',
      `模拟系统中有 ${6*n} mmol Br⁻，加入 ${2*n} mmol Cl₂，反应式为 Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂。|A simulation starts with ${6*n} mmol Br⁻. Add ${2*n} mmol Cl₂. Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂.`,
      ['形成的 Br₂（mmol）|Amount of Br₂ formed (mmol)',2*n],['剩余的 Br⁻（mmol）|Amount of Br⁻ remaining (mmol)',2*n],
      '每 1 mol Cl₂ 对应消耗 2 mol Br⁻，生成 1 mol Br₂。|Each mole of Cl₂ consumes two moles of Br⁻ and forms one mole of Br₂.'),
    row('successive-ion','比较移走外层与内层电子|Removing outer and inner electrons',
      `某模型元素连续三次移去电子的图示代价为 ${2*n}、${3*n}、${15*n} 个单位。假设最大突跃发生在开始移走内层电子时。|A model element has successive electron-removal costs of ${2*n}, ${3*n} and ${15*n} units. Assume the largest jump marks the first removal of an inner-shell electron.`,
      ['最大的相邻代价增加量|Largest increase between consecutive removal costs',12*n],['由突跃推断的外层电子数|Outer electrons inferred from the jump',2],
      '大的代价变化发生在第二和第三个电子之间，说明前两个电子来自外层。|The jump is between the second and third removals, so the first two electrons occupied the outer shell.')
  ];

  const metals = n => [
    row('reactivity','金属活动性比较|Comparing metal reactivity',
      `模拟置换记录中，有 ${n} 张锌放入硫酸铜的图和 ${2*n} 张铜放入硫酸锌的图。各图里的溶液和金属均存在。|A simulated set contains ${n} diagrams of zinc in copper sulfate solution and ${2*n} of copper in zinc sulfate solution. Each diagram contains both the metal and the solution.`,
      ['会发生置换的图数|Diagrams showing a possible displacement',n],['不会发生置换的图数|Diagrams without displacement',2*n],
      '锌比铜活泼，可以从铜盐中置换出铜；反过来不能置换。|Zinc is more reactive than copper and displaces it from its salt; the reverse displacement does not occur.'),
    row('corrosion','铁锈的对比证据|Contrasting rust observations',
      `虚拟记录中，有水和空气的 ${3*n} 片铁中有 ${2*n} 片出现锈迹。干燥组有 ${n} 片铁，均无锈迹。|In virtual records, ${2*n} of ${3*n} iron samples exposed to both water and air show rust. None of the ${n} samples in the dry group rust.`,
      ['湿组无锈迹的样品数|Samples without rust in the wet group',n],['两组无锈迹的总样品数|Total samples without rust',2*n],
      '从湿组总数减去有锈数，再加上干燥组的样品数。|Subtract the rusting samples from the wet-group total, then add the dry-group samples.'),
    row('metal-displacement','金属置换与离子数量|Metal displacement and ion counts',
      `模拟式 Zn + Cu²⁺ → Zn²⁺ + Cu。最初有 ${4*n} mmol Cu²⁺，加入 ${n} mmol Zn 并反应完全。|The model reaction is Zn + Cu²⁺ → Zn²⁺ + Cu. Initially there are ${4*n} mmol Cu²⁺; ${n} mmol Zn is added and reacts completely.`,
      ['生成的铜（mmol）|Copper formed (mmol)',n],['剩余的 Cu²⁺（mmol）|Cu²⁺ remaining (mmol)',3*n],
      '锌每反应 1 mol，就消耗 1 mol Cu²⁺并生成 1 mol 铜。|Every mole of zinc consumes one mole of Cu²⁺ and produces one mole of copper.'),
    row('ore-mass','矿石品位与金属质量|Ore grade and metal mass',
      `一份质量为 ${10*n} g 的虚拟矿样含 40% Fe₂O₃，其余不含铁。取 Fe = 56，O = 16，假设氧化铁中的铁全部取出。|A ${10*n} g virtual ore sample contains 40% Fe₂O₃ and no other source of iron. Take Fe = 56 and O = 16. Assume all iron in the oxide is recovered.`,
      ['Fe₂O₃ 质量（g）|Mass of Fe₂O₃ (g)',4*n],['铁的质量（g）|Mass of iron (g)',round(2.8*n)],
      'Fe₂O₃ 的式量为 160，其中两个铁原子贡献 112。把氧化铁质量乘以 112/160。|Fe₂O₃ has formula mass 160, of which 112 comes from iron. Multiply the oxide mass by 112/160.'),
    row('ore-recovery','含铁量与回收率|Iron content and recovery',
      `虚拟记录中，${10*n} g 矿样含 40% Fe₂O₃，其他成分不含铁。到最终阶段只回收了理论铁质量的 75%。取 Fe = 56，O = 16。|A virtual ${10*n} g ore sample is 40% Fe₂O₃, with no other iron source. The final recovery is 75% of the theoretical iron mass. Take Fe = 56 and O = 16.`,
      ['理论铁质量（g）|Theoretical mass of iron (g)',round(2.8*n)],['实际回收的铁（g）|Recovered mass of iron (g)',round(2.1*n)],
      '先按矿样组成和式量求理论铁质量，再乘以 75% 回收率。|Find the theoretical iron mass using the ore composition and formula mass, then apply the 75% recovery.')
  ];

  const environment = n => [
    row('air-composition','空气组成模型|Air composition model',
      `一张空气模型图把干燥空气近似为 21% 氧气和 79% 其他气体，全图共有 ${100*n} 个等量单位。|A dry-air diagram models air as 21% oxygen and 79% other gases. The diagram uses ${100*n} equal units.`,
      ['氧气代表的单位数|Units representing oxygen',21*n],['其他气体代表的单位数|Units representing other gases',79*n],
      '先用总数乘氧气比例，剩余单位归入其他气体。|Multiply the total by the oxygen fraction; the remaining units represent other gases.'),
    row('water-filter','水处理与悬浮颗粒|Water treatment and suspended particles',
      `虚拟记录中，原水含 ${8*n} 个单位的悬浮固体和 ${n} 个单位的溶解盐。过滤截留 ${5*n} 个单位的悬浮固体，溶解盐全部通过。|A virtual water sample contains ${8*n} units of suspended solids and ${n} units of dissolved salt. A filter traps ${5*n} units of suspended solids and all the dissolved salt passes.`,
      ['过滤后剩余悬浮固体的单位数|Units of suspended solids remaining',3*n],['过滤后两类物质合计的单位数|Combined units of both materials after filtration',4*n],
      '过滤截留部分悬浮物。按给定模型，溶解盐未被截留，要计入结果。|The filter removes some suspended solids. Under the stated model the dissolved salt remains and must be included.'),
    row('combustion-count','燃烧与二氧化碳|Combustion and carbon dioxide',
      `模拟有 ${n} mmol CH₄ 和足量氧气。反应为 CH₄ + 2O₂ → CO₂ + 2H₂O。|A simulation burns ${n} mmol CH₄ in excess oxygen. CH₄ + 2O₂ → CO₂ + 2H₂O.`,
      ['消耗的 O₂（mmol）|Amount of O₂ consumed (mmol)',2*n],['生成的 CO₂（mmol）|Amount of CO₂ produced (mmol)',n],
      '按配平式，每 1 mol 甲烷消耗 2 mol 氧气并产生 1 mol 二氧化碳。|Each mole of methane uses two moles of oxygen and produces one mole of carbon dioxide.'),
    row('emission-control','比较减排措施|Comparing emission controls',
      `某虚拟排放模型中，每小时排出 ${10*n} g 的一种气体。改进后排放前体生成量降低 40%，其余部分再去除一半。|A virtual emissions model releases ${10*n} g per hour of a gas. A change cuts the amount initially formed by 40%, then a control removes half of the remainder.`,
      ['第一项改进后、控制前的排放量（g/h）|Emission after the first change, before the control (g/h)',6*n],['两项改进后的排放量（g/h）|Emission after both changes (g/h)',3*n],
      '第二项措施针对第一项措施后的剩余量。依次乘以 60% 和 50%。|The second measure applies to what remains after the first. Multiply by 60% and then by 50%.'),
    row('carbon-per-energy','按能源产出比较排放|Comparing emissions per energy output',
      `模拟记录 A 排放 ${12*n} kg CO₂，提供 ${3*n} GJ 有用能量。B 排放 ${15*n} kg CO₂，提供 ${5*n} GJ 有用能量。|Simulation A emits ${12*n} kg CO₂ to deliver ${3*n} GJ of useful energy. B emits ${15*n} kg CO₂ to deliver ${5*n} GJ.`,
      ['A 每 GJ 有用能量的排放（kg/GJ）|Emissions per GJ of useful energy for A (kg/GJ)',4],['A 每 GJ 比 B 多排放的 CO₂（kg/GJ）|Extra CO₂ emitted by A per GJ, compared with B (kg/GJ)',1],
      '两组各自用排放量除以有用能量，再计算两个比值的差。|Divide emissions by useful energy for each model, then subtract the rates.')
  ];

  const organic = n => [
    row('hydrocarbon','辨认碳氢化合物|Recognising hydrocarbons',
      `分子图中有 ${n} 个 CH₄ 分子、${2*n} 个 C₂H₆ 分子和 ${n} 个 C₂H₅OH 分子。|A molecular diagram shows ${n} CH₄ molecules, ${2*n} C₂H₆ molecules and ${n} C₂H₅OH molecules.`,
      ['不是碳氢化合物的分子数|Number of molecules that are not hydrocarbons',n],['碳氢化合物的分子数|Number of hydrocarbon molecules',3*n],
      '碳氢化合物只含碳和氢。乙醇还含氧，剩下的甲烷和乙烷符合条件。|Hydrocarbons contain only carbon and hydrogen. Ethanol contains oxygen; methane and ethane are hydrocarbons.'),
    row('homologous','比较烷烃组成|Comparing alkane composition',
      `模型有 ${n} 个乙烷（C₂H₆）分子和 ${2*n} 个丙烷（C₃H₈）分子。|A model contains ${n} ethane (C₂H₆) molecules and ${2*n} propane (C₃H₈) molecules.`,
      ['全部分子的碳原子总数|Total number of carbon atoms',8*n],['全部分子的氢原子总数|Total number of hydrogen atoms',22*n],
      '按两种化学式分别数每个分子的碳和氢，再按分子个数相乘、相加。|Use both formulas to count atoms per molecule, multiply by the molecule counts and add.'),
    row('addition','烯烃的加成反应|Alkene addition',
      `模拟一组 ${3*n} 个乙烯分子。每个反应的乙烯分子消耗 1 个 H₂ 并成为 1 个乙烷；有 ${n} 个乙烯分子完成加成。|A simulated set contains ${3*n} ethene molecules. Each that reacts consumes one H₂ and becomes one ethane molecule. ${n} ethene molecules complete the addition.`,
      ['消耗的 H₂ 分子数|Number of H₂ molecules consumed',n],['剩余的乙烯分子数|Number of remaining ethene molecules',2*n],
      '乙烯与氢按 1∶1 加成。反应只发生在给出的那部分乙烯分子中。|Ethene adds hydrogen in a 1:1 ratio. Subtract only the ethene molecules that reacted.'),
    row('cracking-balance','裂解产物的原子守恒|Atom balance in cracking products',
      `模型中 ${n} mmol C₁₀H₂₂ 完全裂解。每个原分子生成一个 C₆H₁₄ 和一个相同的未知分子。|In a model, ${n} mmol C₁₀H₂₂ cracks completely. Each original molecule forms one C₆H₁₄ molecule and one identical unknown molecule.`,
      ['每个未知分子的碳原子数|Carbon atoms in each unknown molecule',4],['所有未知分子含有的氢原子总量（mmol）|Amount of hydrogen atoms in all unknown molecules (mmol)',8*n],
      '未知分子剩余 10−6 个碳、22−14 个氢。未知分子的量与反应的原分子相等。|The unknown has 10−6 carbons and 22−14 hydrogens. Its amount equals the amount of original molecules consumed.'),
    row('polymer-balance','转化率与聚合物质量|Conversion and polymer mass',
      `虚拟乙烯加聚加入 ${10*n} g 单体，单体转化率为 80%。无小分子副产物，产品回收率为 75%。|A simulated ethene addition polymerisation starts with ${10*n} g of monomer. Conversion is 80%, with no small-molecule by-products. Product recovery is 75%.`,
      ['反应形成的聚合物质量（g）|Mass of polymer formed (g)',8*n],['回收的聚合物质量（g）|Mass of polymer recovered (g)',6*n],
      '加聚不脱去小分子。先算转化后的产物质量，再乘产品回收率。|Addition polymerisation does not eliminate small molecules. Apply monomer conversion first and product recovery second.')
  ];

  const lab = n => [
    row('separation','分离与称量差|Separation and tare mass',
      `虚拟分离记录中，湿样初始为 ${11*n} g；分离后干滤纸和干固体一共 ${6*n} g，干滤纸为 ${n} g。|In a virtual separation record, the starting wet sample is ${11*n} g. The dry filter and the recovered dry solid total ${6*n} g. The dry filter alone is ${n} g.`,
      ['回收干固体的质量（g）|Mass of the recovered dry solid (g)',5*n],['湿样质量与回收干固体质量之差（g）|Difference between wet sample and recovered dry solid masses (g)',6*n],
      '先扣除滤纸质量再与初始样品比较。质量差可含液体和其他未回收成分。|Subtract the filter mass before comparing with the starting sample. The difference can include liquid and any other unrecovered components.'),
    row('repeat-readings','重复测量与平均值|Repeated measurements and the mean',
      `四次虚拟读数为 ${n}、${n+2}、${n+1}、${n+12} mL。记录注明第四次因为读数时漏液而无效。|Four virtual readings are ${n}, ${n+2}, ${n+1} and ${n+12} mL. The record marks the fourth run invalid because liquid leaked during the measurement.`,
      ['有效读数的极差（mL）|Range of the valid readings (mL)',2],['有效读数的平均值（mL）|Mean of the valid readings (mL)',n+1],
      '只用三次有效读数。极差取最大减最小，平均值取总和除以 3。|Use the three valid readings. The range is the maximum minus the minimum; the mean is the sum divided by three.'),
    row('chromatogram','纸色谱与比移值|Chromatography and Rf',
      `虚拟色谱图中，溶剂前沿距基线 ${5*n} mm，斑点 A 和 B 的中心距基线分别为 ${n} 和 ${3*n} mm。|On a virtual chromatogram the solvent front is ${5*n} mm from the baseline. The centres of spots A and B are ${n} and ${3*n} mm from the baseline.`,
      ['斑点 A 的 Rf|Rf of spot A',.2],['B 与 A 的 Rf 之差|Difference in Rf between B and A',.4],
      '对每个斑点，用斑点距基线的距离除以溶剂前沿距基线的距离，再求差。|For each spot, divide its travel from the baseline by the solvent-front travel, then subtract the two ratios.'),
    row('scale-correction','读数零点校正|Correcting a zero offset',
      `模拟称量装置空载显示 ${n} mg。对同一样品有两次读数，分别是 ${3*n} 和 ${5*n} mg。模型中校正后采用两次平均值。|An unloaded simulated balance reads ${n} mg. It gives ${3*n} and ${5*n} mg for two measurements of the same sample. The model uses their mean after correction.`,
      ['校正前的读数平均值（mg）|Mean reading before correction (mg)',4*n],['校正后的估计质量（mg）|Estimated mass after correction (mg)',3*n],
      '两次读数共有同一零点偏差。可从每个读数减去偏差，也可从均值中一次减去。|Both readings share the same zero offset. Subtract it from each or from their mean.'),
    row('uncertainty-bounds','两次读数的最大误差|Worst-case error from two readings',
      `虚拟量筒第一次读数 ${n} mL，第二次读数 ${3*n} mL，每次最大读数误差为 0.5 mL。按最不利情况估计。|A virtual cylinder reads ${n} mL and later ${3*n} mL. Each reading has a maximum error of 0.5 mL. Use worst-case bounds.`,
      ['体积差的最佳估计（mL）|Best estimate of the volume difference (mL)',2*n],['真实体积差的上界（mL）|Upper bound for the true volume difference (mL)',2*n+1,
      ],'用末读数减初读数。上界取末读数加 0.5、初读数减 0.5。|Subtract initial from final. For the upper bound, add 0.5 to the final and subtract 0.5 from the initial reading.')
  ];

  globalThis.EachVeyaChemistryModels=[states,atoms,amounts,electro,energy,rates,acids,periodic,metals,environment,organic,lab];
})();
