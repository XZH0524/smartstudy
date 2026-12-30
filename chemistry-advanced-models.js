(function () {
  'use strict';
  const {bilingual:bi}=globalThis.SmartStudyData;
  const pair=value=>bi(...value.split('|'));
  const models={};
  const round=(value,places=3)=>Number(value.toFixed(places));
  function add(id,topic,title,step,goal,method,build){
    models[id]={topic:topic==='solutions'?'amount-concentration':'chem-'+topic,label:pair(title),build:n=>{
      const {context,values,table}=build(n);
      return {id,label:pair(title),context:pair(context),stepLabel:pair(step),goalLabel:pair(goal),
        step:round(values[0]),answer:round(values[1]),method:pair(method),table};
    }};
  }
  const table=(head,rows)=>({head:head.map(pair),rows});
  const record=(context,step,answer,data)=>({context,values:[step,answer],table:data});

  add('spectrum','atoms-bonds','质谱与同位素丰度|Isotope mass spectrum',
    '质量数为 37 的同位素丰度（%）|Abundance of the isotope of mass number 37 (%)',
    '相对原子质量（保留三位小数）|Relative atomic mass (to three decimal places)',
    '质谱峰面积之比是本模型中两种同位素的粒子数之比。质量数以丰度作为权重。|The peak-area ratio represents the particle-number ratio in this model. Use the abundances as weights.',
    n=>record('氯样品质谱已校正，两种同位素响应相同，用质量数近似同位素质量。|A calibrated chlorine spectrum has equal response for both isotopes. Use mass numbers as approximate isotope masses.',
      n/2,35+n/100,table(['质量数|Mass number','归一化峰面积|Normalised peak area'],[[35,200-n],[37,n]])));

  add('gas-mixture','states','气体混合物与分压|Gas mixture and partial pressure',
    '气体 A 的摩尔分数（保留三位小数）|Mole fraction of A (to three decimal places)',
    '气体 A 的分压（kPa，保留三位小数）|Partial pressure of A (kPa, to three decimal places)',
    '分压等于气体摩尔分数乘总压。求分压时使用未舍入的摩尔分数。|Multiply mole fraction by total pressure, using the unrounded fraction.',
    n=>record(`理想混合气体中 A 为 ${n} mmol，B 为 ${100-n} mmol，总压 180 kPa。|An ideal gas mixture contains ${n} mmol of A and ${100-n} mmol of B at a total pressure of 180 kPa.`,n/100,1.8*n));

  add('ideal-gas','states','用理想气体方程判断摩尔质量|Molar mass from the ideal gas equation',
    '气体物质的量（mmol，保留三位小数）|Amount of gas (mmol, to three decimal places)',
    '摩尔质量（g/mol，保留三位小数）|Molar mass (g/mol, to three decimal places)',
    '用 pV = nRT 求物质的量，再用样品质量除以它。kPa·L 等于 J。|Use pV = nRT for amount, then divide sample mass by amount. A kPa·L is one joule.',
    n=>record(`理想气体样品在 300 K、99.72 kPa 时占 ${n/10} L，质量 ${round(n*.128)} g。取 R = 8.31 J/(mol·K)。|An ideal gas sample at 300 K and 99.72 kPa occupies ${n/10} L and has mass ${round(n*.128)} g. Use R = 8.31 J/(mol·K).`,4*n,32));

  add('hydrate','stoichiometry','结晶水与实验式|Water of crystallisation',
    '失去的水（mmol）|Amount of water lost (mmol)',
    'CuSO₄·xH₂O 中的 x|The value of x in CuSO₄·xH₂O',
    '水的失重除以水的摩尔质量，再除以残留无水盐的物质的量。|Divide mass lost by the molar mass of water, then divide by the amount of anhydrous salt.',
    n=>{
      const x=3+n%3;
      return record(`教学模拟中假设样品只含一种硫酸铜水合物，加热后只失水，得到 ${round(.16*n,4)} g CuSO₄，初始质量 ${round((.16+.018*x)*n,4)} g。取摩尔质量：CuSO₄ 160，H₂O 18 g/mol。|A model assumes only one copper sulfate hydrate is present and heating removes water alone. It leaves ${round(.16*n,4)} g CuSO₄; initial mass is ${round((.16+.018*x)*n,4)} g. Use molar masses 160 for CuSO₄ and 18 g/mol for water.`,n*x,x);
    });

  add('oxide-formula','stoichiometry','按增重反推氧化物式|Oxide formula from mass gain',
    '进入氧化物的氧原子（mmol）|Amount of oxygen atoms in the oxide (mmol)',
    '将铁原子系数写成 2 时的氧原子系数|Oxygen subscript when the iron subscript is written as 2',
    '质量增量全是氧。用氧的摩尔质量算氧原子物质的量，并与铁的物质的量作比。|The mass gain is oxygen. Convert to amount of oxygen atoms and compare with the amount of iron.',
    n=>record(`虚拟称量中 ${round(.112*n)} g 铁完全变为单一氧化物，氧化物为 ${round(.16*n)} g。取 Fe = 56、O = 16 g/mol。|In a virtual weighing record, ${round(.112*n)} g Fe converts fully to a single oxide of mass ${round(.16*n)} g. Use Fe = 56 and O = 16 g/mol.`,3*n,3));

  add('redox-titration','metals','铁(II)的氧化还原滴定|Redox titration of iron(II)',
    '试样中的 Fe²⁺（mmol）|Amount of Fe²⁺ in the sample (mmol)',
    '试样原浓度（mol/L，保留三位小数）|Initial sample concentration (mol/L, to three decimal places)',
    '每 1 mol MnO₄⁻接收 5 mol 电子，因此氧化 5 mol Fe²⁺。再除以试样体积。|Each mole of MnO₄⁻ receives five moles of electrons and oxidises five moles of Fe²⁺. Divide by the sample volume.',
    n=>record(`虚拟滴定中，${n} mL Fe²⁺试样恰好消耗 0.020 mol/L MnO₄⁻ 溶液 ${2*n} mL。离子系数为 MnO₄⁻∶Fe²⁺ = 1∶5。|In a simulated titration, ${n} mL of Fe²⁺ sample consumes exactly ${2*n} mL of 0.020 mol/L MnO₄⁻. The ionic ratio MnO₄⁻:Fe²⁺ is 1:5.`,.2*n,.2));

  add('hess-cycle','energetics','赫斯定律与能量循环|Hess cycle',
    '由元素生成产物的总焓变（kJ/mol）|Total enthalpy to form products from the elements (kJ/mol)',
    'A + 2B → C 的标准焓变（kJ/mol）|Standard enthalpy change for A + 2B → C (kJ/mol)',
    '产物的生成焓总和减去反应物的生成焓总和，反应物 B 的系数为 2。|Subtract total formation enthalpy of the reactants from that of the products. Apply the coefficient of two to B.',
    n=>record('A、B、C 是模型物质。表中是标准生成焓。|A, B and C are model substances. The table shows standard enthalpies of formation.',-9*n,-4*n,
      table(['物质|Species','标准生成焓（kJ/mol）|Standard formation enthalpy (kJ/mol)'],[['A',-n],['B',-2*n],['C',-9*n]])));

  add('calorimetry','energetics','用温升推算反应焓|Enthalpy from a temperature change',
    '溶液吸收的能量（J）|Energy absorbed by solution (J)',
    '反应摩尔焓变（kJ/mol）|Molar enthalpy change of reaction (kJ/mol)',
    '先用 q=mcΔT 得到溶液吸热。反应流失同样的热量，J/mmol 的数值等于 kJ/mol。|Use q=mcΔT for the solution. The reaction loses this energy. J/mmol is numerically equal to kJ/mol.',
    n=>record(`虚拟量热计中 ${n} g 溶液从 20 °C 升到 ${20+n/4} °C，比热容取 4.0 J/(g·°C)，消耗 ${n} mmol 限量物。忽略散热和量热计吸热。|In a virtual calorimeter, ${n} g of solution warms from 20 °C to ${20+n/4} °C. Its specific heat is 4.0 J/(g·°C), and ${n} mmol of limiting reactant reacts. Ignore other heat transfers.`,n*n,-n));

  add('kc-ice','reaction-rates','平衡浓度与 Kc|Equilibrium concentrations and Kc',
    'B 的平衡浓度（mol/L）|Equilibrium concentration of B (mol/L)',
    'Kc（保留三位小数）|Kc (to three decimal places)',
    '定容下 A 的减少量等于 B 的增加量。用平衡浓度代入 Kc = [B]/[A]。|At fixed volume, the loss of A equals the gain of B. Substitute equilibrium concentrations in Kc = [B]/[A].',
    n=>record(`定容模型 A ⇌ B，初始只加 A，浓度为 ${n/100} mol/L。达到平衡时 [A] 为 0.015 mol/L。|For A ⇌ B at constant volume, initially only A is present at ${n/100} mol/L. At equilibrium [A] is 0.015 mol/L.`,(n-1.5)/100,(n-1.5)/1.5));

  add('rate-tangent','reaction-rates','切线与瞬时速率|Tangent and instantaneous rate',
    '切线上两点之间浓度的下降量（mmol/L）|Concentration decrease between the tangent points (mmol/L)',
    '该时刻反应物的消耗速率（mmol/(L·s)）|Disappearance rate at that instant (mmol/(L·s))',
    '用浓度对时间的切线斜率估计瞬时变化率。消耗速率取浓度下降的正值。|Use the slope of the tangent for the instantaneous change. Express a disappearance rate as a positive value.',
    n=>record('表中是同一条切线上的两个坐标点。|The table shows two coordinates on the same tangent.',
      4*n,n,table(['时间（s）|Time (s)','切线浓度（mmol/L）|Concentration on tangent (mmol/L)'],[[2,6*n],[6,2*n]])));

  add('acid-indicator','acid-base','滴定、中和与试样浓度|Titration and sample concentration',
    '试样中一元酸（mmol）|Amount of monoprotic acid (mmol)',
    '试样中酸的形式浓度（mol/L，保留三位小数）|Formal acid concentration (mol/L, to three decimal places)',
    '等当点的酸碱物质的量比为 1∶1。将 NaOH 的用量转换为 mmol，再除以酸试液体积。|At equivalence acid and base react 1:1. Find the base amount in mmol and divide by the acid sample volume.',
    n=>record(`虚拟滴定中，50.0 mL 一元酸恰好被 ${n/2} mL、0.100 mol/L 的 NaOH 中和。|A virtual titration exactly neutralises 50.0 mL of monoprotic acid with ${n/2} mL of 0.100 mol/L NaOH.`,n/20,n/1000));

  add('ionisation-pattern','periodic','电离能突跃|Successive ionisation energy',
    '最大的相邻电离能差（kJ/mol）|Largest successive ionisation energy gap (kJ/mol)',
    '用突跃判断的最外层电子数|Outer electrons indicated by the jump',
    '比较各相邻读数的差值。移去最后一个最外层电子后，接下来移走内层电子需要的能量通常大幅增加。|Compare consecutive gaps. Removing the first inner-shell electron after the valence electrons usually needs substantially more energy.',
    n=>{
      const k=1+n%3;
      const values=Array.from({length:4},(_,i)=>400+30*n+250*i+(i>=k?4000+20*n:0));
      return record('表中为某主族元素的模拟电离能数据，只考虑给出的前四次。|The table shows model ionisation energies for a main-group element. Consider only the first four removals.',
        4250+20*n,k,table(['第几次电离|Ionisation number','能量（kJ/mol）|Energy (kJ/mol)'],values.map((x,i)=>[i+1,x])));
    });

  add('alkene-yield','organic','烯烃反应和实际产率|Alkene reaction and actual yield',
    '完全转化时可生成的醇（mmol）|Alcohol at complete conversion (mmol)',
    '实际产率（%，保留三位小数）|Actual yield (%, to three decimal places)',
    '水合反应的乙烯和乙醇物质的量之比为 1∶1。实测产量除以理论产量得产率。|Ethene and ethanol have a 1:1 amount ratio for hydration. Divide actual by theoretical yield.',
    n=>record(`模拟乙烯水合使用 ${n} mmol 乙烯和过量水，得到 ${n-2} mmol 乙醇。|A model hydration uses ${n} mmol ethene and excess water and produces ${n-2} mmol ethanol.`,n,100*(n-2)/n));

  add('infrared-scale','organic','红外光谱数据解读|Interpreting infrared spectra',
    '两个吸收峰的间距（cm⁻¹）|Separation of the two peaks (cm⁻¹)',
    '扣除零点正偏差后的羰基峰位置（cm⁻¹）|Carbonyl peak position (cm⁻¹) after removing the positive offset',
    '醇羟基在给定谱图中对应高波数的宽峰，羰基对应约 1700 cm⁻¹ 的强吸收。公共零点偏差不改变间距。|In the stated spectrum the broad high-wavenumber band is consistent with alcohol O–H, while the strong band near 1700 cm⁻¹ represents C=O. A common offset does not change peak separation.',
    n=>record(`某含羰基和醇羟基样品的模拟红外谱在 ${1710+n} cm⁻¹ 和 3370 cm⁻¹ 有峰，后者为宽峰。波数读数统一偏高 6 cm⁻¹。|The simulated IR spectrum of a sample containing carbonyl and alcohol O–H groups has bands at ${1710+n} cm⁻¹ and 3370 cm⁻¹. The latter is broad. The wavenumber scale reads 6 cm⁻¹ high.`,1660-n,1704+n));

  add('titre-repeat','experimental','滴定重复结果与异常值|Replicate titres and outliers',
    '三次有效滴定的极差（mL）|Range of the three valid titres (mL)',
    '三次有效滴定的平均用量（mL）|Mean of the three valid titres (mL)',
    '先比较用量是否在规定范围内，使用互相最接近的三次结果。极差是最大值减最小值。|Apply the concordance rule and use the closest three titres. Range is the largest minus the smallest.',
    n=>{
      const v=12+n/10;
      return record('虚拟滴定按互相相差不超过 0.10 mL 的三次记录求均值。|Average the three virtual titres that differ from one another by at most 0.10 mL.',
        .1,v+.05,table(['次数|Run','用量（mL）|Titre (mL)'],[[1,v],[2,round(v+.1)],[3,round(v+.05)],[4,v+1]]));
    });

  add('gibbs','energetics','熵、自由能与转折温度|Entropy, Gibbs energy and threshold temperature',
    '300 K 时的 ΔG°（kJ/mol）|Standard Gibbs energy change at 300 K (kJ/mol)',
    '使 ΔG° = 0 的温度（K）|Temperature at which ΔG° = 0 (K)',
    '将 ΔS° 转成 kJ/(mol·K)，代入 ΔG° = ΔH° − TΔS°。令 ΔG° 为零可求阈值。|Convert ΔS° to kJ/(mol·K), then use ΔG° = ΔH° − TΔS°. Solve for the temperature at which ΔG° is zero.',
    n=>record(`模型的 ΔH° = +${round(.4*n)} kJ/mol，ΔS° = +${n} J/(mol·K)，区间内两者近似恒定。|A model reaction has ΔH° = +${round(.4*n)} kJ/mol and ΔS° = +${n} J/(mol·K), both treated as constant.`,.1*n,400));

  add('born-haber','energetics','晶格形成焓|Lattice enthalpy of formation',
    '由元素到分离的气态离子的净焓变（kJ/mol）|Net enthalpy to form the separated gaseous ions (kJ/mol)',
    '晶格形成焓（kJ/mol）|Lattice enthalpy of formation (kJ/mol)',
    '先累加生成气态离子的几个步骤。生成固体的总焓变减去它，就是由气态离子形成晶格的焓变。|Add the steps producing the gaseous ions, then subtract that sum from the enthalpy of formation of the solid.',
    n=>record('模型盐 MX 的各步能变已列出。晶格焓采用晶格形成方向。|The table gives enthalpy changes for model salt MX. Use the lattice formation direction.',
      350+n,-600-2*n,table(['过程|Process','焓变（kJ/mol）|Enthalpy change (kJ/mol)'],[
        [pair('M 的原子化|Atomisation of M'),90+n],[pair('X 的原子化|Atomisation of X'),120],
        [pair('M 的第一电离能|First ionisation of M'),500],[pair('X 的第一电子亲和焓|First electron affinity of X'),-360],
        [pair('固态 MX 的生成|Formation of solid MX'),-250-n]
      ])));

  add('initial-rate','reaction-rates','初始速率与反应级数|Initial rates and reaction order',
    'A 的反应级数|Order with respect to A',
    '实验 3 的初始速率（mmol/(L·s)）|Initial rate in run 3 (mmol/(L·s))',
    'A 的浓度加倍时，速率变为四倍，所以对 A 是二级。第三次浓度为第一次三倍，速率是九倍。|Doubling A quadruples the rate, so the reaction is second order in A. Tripling the concentration multiplies the rate by nine.',
    n=>record('模拟反应中只改变 A 的浓度，其他条件恒定。|In the model reaction only the concentration of A changes. All other conditions are held constant.',
      2,9*n,table(['实验|Run','[A]（mol/L）|[A] (mol/L)','初始速率（mmol/(L·s)）|Initial rate (mmol/(L·s))'],[[1,.10,n],[2,.20,4*n],[3,.30,'?']])));

  add('half-life-rate','reaction-rates','一级反应的半衰期|First-order half-life',
    '经过两个半衰期后的浓度（mmol/L）|Concentration after two half-lives (mmol/L)',
    '经过三个半衰期后的浓度（mmol/L）|Concentration after three half-lives (mmol/L)',
    '一级反应每经过相同的半衰期，剩余浓度减半。每次都对剩余浓度减半。|A first-order concentration halves in every half-life. Each halving applies to the remaining concentration.',
    n=>record(`某一级分解的半衰期为 ${n/2} min，初始浓度为 ${8*n} mmol/L。|A first-order decomposition has a half-life of ${n/2} min and starts at ${8*n} mmol/L.`,2*n,n));

  add('arrhenius','reaction-rates','阿伦尼乌斯图与活化能|Arrhenius plot and activation energy',
    '纵坐标的变化量（终点减起点）|Change in the vertical coordinate (end minus start)',
    '活化能（kJ/mol，保留三位小数）|Activation energy (kJ/mol, to three decimal places)',
    'ln k 对 1/T 作图的斜率为 −Ea/R。计算斜率并换算 J/mol 到 kJ/mol。|The slope of ln k against 1/T is −Ea/R. Find the slope and convert J/mol to kJ/mol.',
    n=>record('表中为阿伦尼乌斯直线上的两点，按表中顺序计算变化。取 R = 8.31 J/(mol·K)。|The table gives two points on an Arrhenius line. Take changes in table order and use R = 8.31 J/(mol·K).',
      -n/10,4.155*n,table(['1/T（K⁻¹）|1/T (K⁻¹)','ln k|ln k'],[[.0026,1],[.0028,round(1-n/10)]])));

  add('buffer','acid-base','缓冲溶液与强酸扰动|Buffer after addition of strong acid',
    '加入强酸后的弱酸 HA（mmol）|Amount of weak acid HA after adding strong acid (mmol)',
    '加入强酸后的 pH（保留三位小数）|pH after adding strong acid (to three decimal places)',
    '强酸先与 A⁻ 反应形成 HA。用反应后的物质的量比代入 pH = pKa + log₁₀([A⁻]/[HA])，两者体积相同。|Strong acid first converts A⁻ to HA. Insert the post-reaction amount ratio into pH = pKa + log₁₀([A⁻]/[HA]); the species share a volume.',
    n=>record(`缓冲液起初含 ${n} mmol HA、${2*n} mmol A⁻，pKa = 4.80。加入 2 mmol 强酸。用理想缓冲模型及反应后的物质的量比。|A buffer initially contains ${n} mmol HA and ${2*n} mmol A⁻. Its pKa is 4.80. Add 2 mmol strong acid and use the ideal buffer model with the post-reaction amounts.`,n+2,4.8+Math.log10((2*n-2)/(n+2))));

  add('weak-ka','acid-base','由平衡 pH 反推 Ka|Ka from equilibrium pH',
    '平衡时未解离的 HA 浓度（mmol/L）|The equilibrium concentration of undissociated HA (mmol/L)',
    'Ka 用 10⁻⁶ 为数值单位表示的数（保留三位小数）|Numerical value of Ka in units of 10⁻⁶ (to three decimal places)',
    '近似忽略水的自电离时 [A⁻] 等于 [H₃O⁺]。代入 Ka = [H₃O⁺][A⁻]/[HA]，把各浓度先转为 mol/L。|Neglecting water autoionisation, [A⁻] equals [H₃O⁺]. Use Ka = [H₃O⁺][A⁻]/[HA] with concentrations in mol/L.',
    n=>record(`0.${String(n).padStart(3,'0')} mol/L 一元弱酸 HA 的平衡 pH 为 3.000。假设水自电离可忽略，活度用浓度近似。|A 0.${String(n).padStart(3,'0')} mol/L solution of monoprotic acid HA has equilibrium pH 3.000. Neglect water autoionisation and use concentrations in place of activities.`,n-1,1000/(n-1)));

  add('kp','reaction-rates','分压平衡常数 Kp|Partial pressures and Kp',
    'NO₂ 的分压（bar）|NO₂ partial pressure (bar)',
    'Kp 数值（用 p/p°，保留三位小数）|Numerical Kp using p/p° (to three decimal places)',
    'NO₂ 分压等于总压减 N₂O₄ 分压。对 N₂O₄ ⇌ 2NO₂，用归一化 NO₂ 分压的平方除以归一化 N₂O₄ 分压。|Subtract the N₂O₄ pressure from the total. Divide squared normalised NO₂ pressure by normalised N₂O₄ pressure.',
    n=>record(`仅含 N₂O₄ 和 NO₂ 的平衡混合物总压为 ${n/50} bar。独立测得 N₂O₄ 分压 ${n/100} bar，标准压强 p° = 1 bar。|An equilibrium mixture of N₂O₄ and NO₂ alone has total pressure ${n/50} bar. The N₂O₄ partial pressure is ${n/100} bar. Use standard pressure p° = 1 bar.`,n/100,n/100));

  add('reaction-quotient','reaction-rates','反应商与平衡位置|Reaction quotient and equilibrium',
    '给定组成的反应商 Qc（保留三位小数）|Reaction quotient Qc for the stated composition (to three decimal places)',
    'Qc 除以 Kc 的值（保留三位小数）|Ratio Qc/Kc (to three decimal places)',
    '对 A ⇌ B，Qc = [B]/[A]。若 Qc 大于 Kc，体系净向左调整，直至 Qc 与 Kc 相等。|For A ⇌ B, Qc = [B]/[A]. If Qc exceeds Kc, net change is to the left until Qc equals Kc.',
    n=>record(`定容模型 A ⇌ B 当前 [A] = 0.010 mol/L，[B] = ${n/1000} mol/L，同温 Kc = 0.25。|In A ⇌ B at fixed volume, currently [A] = 0.010 mol/L and [B] = ${n/1000} mol/L. At this temperature Kc = 0.25.`,n/10,2*n/5));

  add('ksp','acid-base','溶度积与沉淀判断|Solubility product and precipitation',
    '混合后假设未沉淀时的 [Cl⁻]（mmol/L）|Chloride concentration after mixing if no precipitate forms (mmol/L)',
    '离子积除以 Ksp 的值（保留三位小数）|Ion product divided by Ksp (to three decimal places)',
    '等体积混合后两种离子浓度均减半。用 mol/L 计算离子积。离子积大于 Ksp 时，模型预测会沉淀。|Equal volumes halve both concentrations. Find the ion product using mol/L. If it exceeds Ksp the model predicts precipitation.',
    n=>record(`虚拟混合等体积的 ${n/100} mmol/L Ag⁺ 与 0.004 mmol/L Cl⁻ 溶液，体积可加。取 AgCl 的 Ksp = 2.0 × 10⁻¹⁰，活度用浓度近似。|A simulation mixes equal volumes of ${n/100} mmol/L Ag⁺ and 0.004 mmol/L Cl⁻ with additive volumes. Use Ksp = 2.0 × 10⁻¹⁰ for AgCl, approximating activities by concentrations.`,.002,n/20));

  add('cell-potential','electrochemistry','原电池电势与自由能|Cell potential and Gibbs energy',
    '标准电池电势（V）|Standard cell potential (V)',
    '标准摩尔吉布斯能变（kJ/mol，保留三位小数）|Standard molar Gibbs energy change (kJ/mol, to three decimal places)',
    '自发放电方向用电势较高的半电池作阴极。E°cell = E°阴 − E°阳，ΔG° = −nFE°cell。|In the spontaneous galvanic direction, the higher reduction potential is the cathode. Subtract anode reduction potential and use ΔG° = −nFE°cell.',
    n=>record(`模型原电池两个标准还原电势分别为 +${n/100} V 和 −0.25 V。总反应每摩尔转移 2 mol 电子，F = 96500 C/mol。|A model galvanic cell has standard reduction potentials +${n/100} V and −0.25 V. The overall reaction transfers two moles of electrons per mole of reaction. F = 96500 C/mol.`,(n+25)/100,-1.93*(n+25)));

  add('faraday','electrochemistry','电量与金属析出|Charge and plated metal',
    '通过的电量（C）|Charge passed (C)',
    '析出的铜（mmol，保留三位小数）|Copper deposited (mmol, to three decimal places)',
    '电量等于电流乘时间。电子的物质的量等于电量除以 F。Cu²⁺ 每生成 1 mol 铜需 2 mol 电子。|Charge is current multiplied by time. Divide charge by F for moles of electrons; two electrons are needed per copper atom.',
    n=>record(`虚拟记录中稳定电流为 ${n/100} A，持续 965 s。阴极只发生 Cu²⁺ + 2e⁻ → Cu，F = 96500 C/mol。|A virtual record shows a constant current of ${n/100} A for 965 s. The only cathode reaction is Cu²⁺ + 2e⁻ → Cu. F = 96500 C/mol.`,9.65*n,.05*n));

  add('iron-ligand','metals','配位数与氧化态|Coordination number and oxidation state',
    '每份配合物中配体 M 的个数|Number of M ligands in each complex ion',
    '所有配合物离子中金属中心氧化态之和|Sum of the oxidation states of all metal centres',
    '配位数统计直接配位原子数。用配合物电荷减去全部配体电荷即可得到单个金属中心的氧化态。|Coordination number counts directly bound donor atoms. Subtract total ligand charge from the complex charge to find the metal oxidation state.',
    n=>record(`有 ${n} 个模型配合物离子 [X(M)₄(N)₂]²⁻，M 是 −1 价单齿配体，N 是中性单齿配体。|There are ${n} model complex ions [X(M)₄(N)₂]²⁻. M is a monodentate ligand with charge −1, and N is neutral and monodentate.`,4,2*n));

  add('nmr','organic','质子核磁积分比|Proton NMR integration',
    '最小的归一化积分（以 9H 峰为参照）|Smallest normalised integral (using the 9H peak as reference)',
    '单个分子的氢原子总数|Total number of hydrogen atoms in one molecule',
    'NMR 积分与对应环境的氢数成正比。用已知 9H 峰确定比例，再对各峰代表的氢数求和。|Integrals are proportional to the proton populations. Use the known 9H signal to set the scale and sum all proton counts.',
    n=>record('理想化谱图的三个积分峰包含样品分子的全部氢。其中最大峰由九个等效氢产生。|In an idealised spectrum the three integration regions account for all hydrogens. Nine equivalent hydrogens give the largest signal.',
      2,14,table(['信号|Signal','积分面积|Integrated area'],[['A',9*n],['B',3*n],['C',2*n]])));

  add('serial-dilution','experimental','连续稀释与浓度回算|Serial dilution and back-calculation',
    '两步累计稀释倍数|Combined dilution factor',
    '原样品浓度（mmol/L，保留三位小数）|Original sample concentration (mmol/L, to three decimal places)',
    '每次定容都保留所取份额的溶质。稀释倍数相乘，末次浓度乘累计稀释倍数即原浓度。|Each dilution conserves the solute in the aliquot. Multiply the dilution factors, then multiply the final concentration by that factor.',
    n=>record(`模拟记录：先将 5.0 mL 原液定容至 50.0 mL，取其 10.0 mL 再定容至 50.0 mL。测得最后浓度为 ${n/1000} mmol/L。|Virtual records show a 5.0 mL aliquot diluted to 50.0 mL and then a 10.0 mL aliquot of that solution diluted to 50.0 mL. The final concentration is ${n/1000} mmol/L.`,50,n/20));

  add('lewis','atoms-bonds','路易斯结构与形式电荷|Lewis structures and formal charge',
    '该原子的成键电子数的一半|Half the bonding electrons at the specified atom',
    '该原子的形式电荷|Formal charge on the specified atom',
    '形式电荷等于价电子数减去非键电子数，再减一半成键电子数。|Formal charge is valence electrons minus nonbonding electrons and half the bonding electrons.',
    n=>{
      const entries=[
        ['NH₄⁺','氮','nitrogen',5,0,8],
        ['H₃O⁺','氧','oxygen',6,2,6],
        ['NO₃⁻','一个单键氧','a singly bonded oxygen',6,6,2],
        ['CO₂','碳','carbon',4,0,8],
        ['CO₃²⁻','一个双键氧','a doubly bonded oxygen',6,4,4],
        ['NO₃⁻','氮','nitrogen',5,0,8],
        ['NH₃','氮','nitrogen',5,2,6]
      ];
      const [formula,zh,en,ve,nb,b]=entries[n%entries.length];
      const other=(n%3+1);
      return record(`用序号 ${other} 标识一张 ${formula} 结构图。只讨论${zh}，其价电子、非键电子、成键电子数分别为 ${ve}、${nb}、${b}。|Diagram ${other} represents ${formula}. Consider ${en} only, with ${ve} valence, ${nb} nonbonding and ${b} bonding electrons.`,
        b/2,ve-nb-b/2);
    });

  add('bond-regions','atoms-bonds','电子域与几何|Electron domains and geometry',
    '中心原子的孤对电子数|Lone pairs on the central atom',
    '中心原子的电子域总数|Total electron domains at the central atom',
    '中心原子的成键方向每个算一个电子域，不随单键或多键改变。孤对电子各算一个。|Each bond direction counts as one domain regardless of bond order. Each lone pair counts as one domain.',
    n=>{
      const [formula,zh,en,bonds,lone]=[
        ['NH₃','氮','N',3,1],['H₂O','氧','O',2,2],['CH₄','碳','C',4,0],['CO₂','碳','C',2,0],
        ['NH₄⁺','氮','N',4,0],['OF₂','氧','O',2,2],['BF₃','硼','B',3,0]
      ][n%7];
      return record(`结构模型 ${n} 画出 ${formula}。中心${zh}有 ${bonds} 个成键方向，价层模型还标出了 ${lone*2} 个非键电子。|Model diagram ${n} shows ${formula}. Central ${en} has ${bonds} bond directions and ${lone*2} nonbonding electrons.`,lone,lone+bonds);
    });

  add('lattice-trend','atoms-bonds','电荷、离子距与晶格能趋势|Charge, ionic distance and lattice-energy trend',
    'B 的电荷乘积绝对值|Magnitude of the charge product for B',
    '强度指标 B 比 A 的倍数（保留三位小数）|Ratio of the model strength for B to that for A (to three decimal places)',
    '比较给定的 abs(z₊z₋)/r 指标。这个模型说明电荷越大、距离越短，静电作用越强。|Compare abs(z₊z₋)/r. The model shows stronger electrostatic attraction for larger charges or shorter distances.',
    n=>record(`只用 abs(z₊z₋)/r 比较两种模型盐的相邻离子吸引强度。A 电荷为 +1、−1，距离 ${200+n} pm；B 电荷为 +2、−2，距离 ${240+n} pm。|Use only abs(z₊z₋)/r to model attraction between neighbouring ions. A has charges +1 and −1 at ${200+n} pm; B has +2 and −2 at ${240+n} pm.`,
      4,4*(200+n)/(240+n)));

  add('solution-calibration','solutions','吸光度与定标|Absorbance calibration',
    '扣除空白的样品吸光度|Blank-corrected absorbance of the sample',
    '样品浓度（mmol/L，保留三位小数）|Sample concentration (mmol/L, to three decimal places)',
    '在给定线性范围内，扣除空白后的吸光度和浓度成正比。用标准液求比值。|In the given linear range, blank-corrected absorbance is proportional to concentration. Use the standard to set the ratio.',
    n=>record('使用相同的比色皿和波长。样品与标准均在比尔定律近似的线性范围。|The same cuvette path length and wavelength are used. Both readings lie in the linear Beer’s-law range.',
      n/100,.075*n,table(['记录|Record','浓度（mmol/L）|Concentration (mmol/L)','吸光度|Absorbance'],[
        [pair('空白|Blank'),0,.03],[pair('标准液|Standard'),3,.43],[pair('试样|Sample'),'?',round(.03+n/100)]
      ])));

  add('solute-mass','solutions','稀释中的溶质守恒|Solute conservation on dilution',
    '所取原液中的溶质（mmol）|Amount of solute in the original aliquot (mmol)',
    '稀释后浓度（mol/L，保留三位小数）|Concentration after dilution (mol/L, to three decimal places)',
    '先用原液浓度乘取样体积，再除以稀释后的总体积。浓度公式中使用同一套体积单位。|Multiply the stock concentration by the aliquot volume, then divide by final volume using consistent units.',
    n=>record(`一份探究记录把 ${n} mL、0.50 mol/L 的溶液定容到 250.0 mL。溶质不发生反应。|A study record shows ${n} mL of 0.50 mol/L stock diluted to 250.0 mL. The solute does not react.`,.5*n,n/500));

  add('solubility','states','溶解度曲线与析晶|Solubility and crystallisation',
    '较低温度下可溶解的最大质量（g）|Maximum dissolved mass at the lower temperature (g)',
    '冷却到较低温度后析出的无水溶质质量（g）|Mass of anhydrous solute crystallised on cooling (g)',
    '溶解度按每 100 g 水给出。先换算样品中实际水量可溶解的上限，再比较两温度下的溶解量。|Scale the solubilities from their 100 g water basis. Compare the dissolved mass before and after cooling.',
    n=>record(`虚拟样品含 ${n} g 水，高温时溶解度为 60 g/100 g 水并已达饱和。冷却后溶解度为 25 g/100 g 水，水未损失，析出的固体不含结晶水。|A virtual sample has ${n} g water. It starts saturated at a solubility of 60 g per 100 g water and cools to a solubility of 25 g per 100 g water. No water is lost or incorporated in crystals.`,.25*n,.35*n));

  add('periodic-trend','periodic','等电子离子与核电荷|Isoelectronic ions and nuclear charge',
    '所比较离子的共同电子数|Common electron number of the ions',
    '在给定模型中半径最小者的质子数|Proton number of the smallest ion in the model',
    '相同电子数下，核电荷越高对电子吸引越强，半径一般越小。|For an isoelectronic series, increasing nuclear charge generally pulls the electrons closer.',
    n=>{
      const series=[['O²⁻','F⁻','Na⁺',8,9,11,10],['F⁻','Na⁺','Mg²⁺',9,11,12,10],['Na⁺','Mg²⁺','Al³⁺',11,12,13,10],
        ['S²⁻','Cl⁻','K⁺',16,17,19,18],['Cl⁻','K⁺','Ca²⁺',17,19,20,18],['O²⁻','Na⁺','Al³⁺',8,11,13,10]];
      const [a,b,c,za,zb,zc,e]=series[n%6];
      return record(`比较样本组 ${n} 中的三种基态离子，按等电子离子的一般半径趋势判断。|Compare the three ground-state ions in sample set ${n}, using the normal radius trend for isoelectronic ions.`,
        e,zc,table(['离子|Ion','质子数|Protons'],[[a,za],[b,zb],[c,zc]]));
    });

  add('polymer-chain','organic','加聚链段与平均聚合度|Addition polymers and mean chain length',
    '样品中重复单元的物质的量（mmol）|Amount of repeat units in the sample (mmol)',
    '平均每条链的重复单元数|Mean repeat unit count per chain',
    '加聚时重复单元和乙烯单体具有相同的摩尔质量。用质量求重复单元物质的量，再除以链的物质的量。|An ethene addition repeat unit has the same molar mass as the monomer. Divide repeat-unit amount by polymer chain amount.',
    n=>record(`模型聚乙烯样品为 ${round(.56*n)} g。忽略端基，重复单元摩尔质量为 28.0 g/mol，样品含 0.20 mmol 聚合物链。|A model polyethylene sample weighs ${round(.56*n)} g. Ignore chain ends. The repeat-unit molar mass is 28.0 g/mol, and the sample contains 0.20 mmol polymer chains.`,20*n,100*n));

  add('sn-rate','organic','取代机理与速率证据|Substitution mechanism and rate evidence',
    '对亲核试剂的表观反应级数|Observed order in nucleophile',
    '另一条记录中底物加倍后的初始速率（mmol/(L·s)）|Initial rate when substrate doubles in the separate record (mmol/(L·s))',
    '亲核试剂浓度加倍后速率不变，说明对它为零级。底物加倍后速率加倍与底物为一级相符，支持单分子限速步骤。|The unchanged rate on doubling nucleophile means zero order in nucleophile. Doubling the substrate doubles the rate, supporting a unimolecular rate-determining step.',
    n=>record('比较同温下有机取代反应的三条模拟初始速率记录。用前两行判断亲核试剂级数。独立证据给出对底物为一级。|Compare simulated initial-rate records for a substitution at one temperature. Use the first two runs to determine order in nucleophile. Independent evidence establishes first order in substrate.',
      0,2*n,table(['底物（mol/L）|Substrate (mol/L)','亲核试剂（mol/L）|Nucleophile (mol/L)','初始速率（mmol/(L·s)）|Initial rate (mmol/(L·s))'],[[.1,.1,n],[.1,.2,n],[.2,.1,'?']])));

  add('halogen-silver','periodic','卤离子检验与定量沉淀|Halide precipitation',
    '沉淀消耗的 Ag⁺（mmol）|Silver ions consumed (mmol)',
    '溶液中剩余的 Ag⁺（mmol）|Silver ions remaining in solution (mmol)',
    'Cl⁻ 和 Br⁻ 均以 1∶1 与 Ag⁺ 形成沉淀。先加总卤离子，再从银离子初始用量扣除。|Chloride and bromide precipitate silver ions 1:1. Add halide amounts before subtracting from the original silver amount.',
    n=>record(`一份模拟卤离子测定含 ${n} mmol Cl⁻ 与 2 mmol Br⁻，加入 ${2*n} mmol Ag⁺，按理想模型两种卤离子完全沉淀。|A simulated halide analysis contains ${n} mmol Cl⁻ and 2 mmol Br⁻. Add ${2*n} mmol Ag⁺. In the ideal model both halides precipitate completely.`,n+2,n-2));

  add('ionic-electrons','stoichiometry','配平氧化还原反应的电子数|Electron accounting in redox equations',
    '还原所接收的电子（mmol）|Electrons accepted in the reduction (mmol)',
    '参与氧化的 Fe²⁺（mmol）|Fe²⁺ oxidised (mmol)',
    '每 1 mol Cr₂O₇²⁻ 得到 6 mol 电子，每 1 mol Fe²⁺ 氧化为 Fe³⁺ 只失去 1 mol 电子。|Each mole of Cr₂O₇²⁻ accepts six moles of electrons. Each mole of Fe²⁺ oxidised to Fe³⁺ releases one.',
    n=>record(`在纸面反应模型中 ${n} mmol Cr₂O₇²⁻ 全部变为 Cr³⁺，另一半反应只有 Fe²⁺ → Fe³⁺。还原半反应内铬的氧化数从 +6 变为 +3。|In a paper model ${n} mmol Cr₂O₇²⁻ is entirely converted to Cr³⁺. The only coupled oxidation is Fe²⁺ to Fe³⁺. Chromium changes from +6 to +3.`,6*n,6*n));

  add('thermo-equilibrium','energetics','由标准自由能求平衡常数|Equilibrium constant from standard Gibbs energy',
    '−ΔG°/(RT)（保留三位小数）|−ΔG°/(RT), to three decimal places',
    'K（保留三位小数）|K (to three decimal places)',
    '对同一温度，ΔG° = −RT ln K。先统一 J 和 kJ，再对自然对数取指数。|At the same temperature ΔG° = −RT ln K. Use consistent units and exponentiate the natural logarithm.',
    n=>record(`模型在 300 K 时 ΔG° = −${n/10} kJ/mol。取 R = 8.31 J/(mol·K)。|A model at 300 K has ΔG° = −${n/10} kJ/mol. Use R = 8.31 J/(mol·K).`,100*n/2493,Math.exp(100*n/2493)));

  globalThis.EachVeyaChemistryAdvancedModels=models;
})();
