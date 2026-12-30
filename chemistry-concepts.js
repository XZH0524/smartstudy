(function () {
  'use strict';
  const { bilingual: bi } = globalThis.SmartStudyData;
  const pair = value => bi(...value.split('|'));
  const item = (id,label,prompt,answers,explanation) =>
    ({id,label:pair(label),prompt:pair(prompt),options:answers.split(';').map(pair),explanation:pair(explanation)});
  globalThis.EachVeyaChemistryConcepts = [
    [
      item('evaporation-surface','蒸发|Evaporation','两份水温相同，水量也相同。一份摊在浅盘中，另一份放在窄杯中。空气条件相同，哪份通常蒸发更快？|Equal amounts of water at the same temperature are in a shallow tray and a narrow cup. With the same air conditions, which usually evaporates faster?',
        '浅盘中的水|Water in the tray;窄杯中的水|Water in the cup;两者都不会蒸发|Neither evaporates;两者一定一样快|Both must have the same rate','浅盘中水的暴露表面积更大，单位时间内有更多水分子能从表面逸出。|The larger exposed area permits more water molecules to escape from the surface per unit time.'),
      item('solid-liquid','物态性质|States of matter','一份物质倒入两个不同形状的容器，体积保持不变，形状跟随容器底部变化。它最可能是什么状态？|A material holds the same volume when poured into two differently shaped containers, taking the shape of the bottom of each. Which state fits?',
        '液态|Liquid;固态|Solid;气态|Gas;无法区分液态和气态|Liquid and gas cannot be distinguished','液体保有近似固定的体积，会随容器改变形状。气体通常充满可用空间。|A liquid has an approximately fixed volume but takes the container’s shape. A gas normally fills the available space.'),
      item('heating-plateau','熔化平台|Melting plateau','一份纯固体在加热曲线上出现熔化平台。继续加热时，输入能量主要改变了什么？|A pure solid is on the melting plateau of its heating curve. What primarily changes as energy is supplied?',
        '克服粒子间的吸引作用|Interparticle attractions are overcome;粒子平均动能持续增大|Average kinetic energy keeps rising;粒子总数增加|The number of particles increases;原子核开始分解|Atomic nuclei start to break apart','平台代表温度稳定。能量用于改变粒子间的相互作用。|The temperature stays constant on the plateau. Energy changes interactions between particles.')
    ],
    [
      item('mixtures','混合物与化合物|Mixtures and compounds','样品中有纯铜和纯硫两种可分辨的颗粒，两者没有反应。整个样品属于什么？|A sample contains distinguishable particles of pure copper and pure sulfur, with no reaction between them. How is the whole sample classified?',
        '混合物|A mixture;化合物|A compound;元素铜|Elemental copper;单一分子|One molecule','两种物质未形成新的化学结合，仍是混合物。|The substances remain distinct and have not combined chemically.'),
      item('ionic-charge','离子化合物|Ionic compounds','一个离子化合物中只有 Mg²⁺ 和 Cl⁻。哪种离子比使总体电荷为零？|An ionic compound contains only Mg²⁺ and Cl⁻. Which ion ratio gives zero overall charge?',
        '1 个 Mg²⁺ 对 2 个 Cl⁻|1 Mg²⁺ to 2 Cl⁻;2 个 Mg²⁺ 对 1 个 Cl⁻|2 Mg²⁺ to 1 Cl⁻;1 个 Mg²⁺ 对 1 个 Cl⁻|1 Mg²⁺ to 1 Cl⁻;3 个 Mg²⁺ 对 2 个 Cl⁻|3 Mg²⁺ to 2 Cl⁻','一个 +2 的离子需要两个 −1 的离子平衡电荷，因此化学式为 MgCl₂。|One +2 ion is balanced by two −1 ions, giving MgCl₂.'),
      item('graphite-layers','石墨结构|Graphite structure','石墨能留下划痕，而且沿层方向能导电。哪种结构同时解释这两个现象？|Graphite leaves a mark on paper and conducts along its layers. Which structure explains both observations?',
        '层间作用较弱，层内有离域电子|Weak attractions between layers and delocalised electrons within them;各层之间有可移动离子|Mobile ions move between layers;碳原子没有外层电子|Carbon atoms have no outer electrons;所有粒子都能自由移动|All particles move freely','石墨层容易相互滑动。离域电子可以沿层移动并携带电荷。|The layers slide easily, and delocalised electrons can move along the layers to carry charge.')
    ],
    [
      item('equation-atoms','方程式与原子守恒|Equations and atom conservation','方程式 H₂ + O₂ → H₂O 没有配平。哪种改法既保留物质身份，又使原子数守恒？|H₂ + O₂ → H₂O is unbalanced. Which change preserves the identities of the substances and balances atoms?',
        '2H₂ + O₂ → 2H₂O|2H₂ + O₂ → 2H₂O;H₂ + O₂ → H₂O₂|H₂ + O₂ → H₂O₂;H₂ + 2O₂ → H₂O|H₂ + 2O₂ → H₂O;2H₂ + O₂ → H₂O|2H₂ + O₂ → H₂O','通过改变系数配平。修改化学式会改变物质。|Change coefficients to balance an equation. Changing a formula changes the substance.'),
      item('formula-ratio','化学式中的原子比|Atom ratio in a formula','Al₂O₃ 样品增加一倍，样品中的铝原子与氧原子个数比变成多少？|A sample of Al₂O₃ doubles in amount. What becomes the ratio of aluminium to oxygen atoms in the sample?',
        '2∶3|2:3;4∶3|4:3;2∶6|2:6;1∶1|1:1','样品加倍时两种原子的个数都加倍，比例不变。|The counts of both atoms double, leaving their ratio unchanged.'),
      item('limiting-ratio','限量反应物|Limiting reactants','反应 2A + B → P。起始有 6 mol A 和 4 mol B。哪项判断正确？|For 2A + B → P, the mixture starts with 6 mol A and 4 mol B. Which claim is correct?',
        'A 先耗尽，B 剩 1 mol|A runs out first and 1 mol B remains;B 先耗尽，A 剩 2 mol|B runs out first and 2 mol A remains;两者同时耗尽|Both run out together;只能由粒子质量判断|Only particle masses can decide','6 mol A 需要 3 mol B，少于已有的 4 mol。|Six moles of A need three moles of B, less than the four available.')
    ],
    [
      item('conducting-state','离子导电条件|Conditions for ionic conduction','某盐固态时不导电，熔化后导电。最合理的解释是什么？|A salt does not conduct as a solid but conducts when molten. Which explanation fits?',
        '熔融时带电离子能移动|Charged ions can move when molten;固态中离子没有电荷|Ions have no charge in the solid;熔化时生成了新的原子|Melting produces new atoms;熔融时所有离子都失去电荷|All ions lose charge on melting','导电需要电荷可以移动。晶格中的离子受限，熔融时可以迁移。|Charge carriers must be mobile. Ions are held in the lattice but can move in the melt.'),
      item('plating-object','电镀连接|Electroplating connection','在电镀原理图中，需要在钥匙上镀铜。钥匙应接为哪个电极？|In an electroplating diagram, a key is to be coated in copper. Which electrode should the key be?',
        '阴极|Cathode;阳极|Anode;与两个电极都连接|Both electrodes;不连接任何电极|Neither electrode','铜离子在阴极得到电子并形成铜，因此待镀物连接在阴极。|Copper ions gain electrons and form copper at the cathode, so the item being plated is the cathode.'),
      item('copper-half-equation','半反应与电荷守恒|Half-equations and charge balance','哪条半反应表示 Cu²⁺ 在阴极变成铜？|Which half-equation shows Cu²⁺ turning into copper at a cathode?',
        'Cu²⁺ + 2e⁻ → Cu|Cu²⁺ + 2e⁻ → Cu;Cu²⁺ → Cu + 2e⁻|Cu²⁺ → Cu + 2e⁻;Cu²⁺ + e⁻ → Cu|Cu²⁺ + e⁻ → Cu;Cu → Cu²⁺ + 2e⁻|Cu → Cu²⁺ + 2e⁻','还原是得到电子。铜离子需要两个电子，使两边净电荷相同。|Reduction is electron gain. Two electrons balance the charge of the copper ion.')
    ],
    [
      item('temperature-evidence','放热证据|Evidence of energy release','两种同温液体混合后，温度上升；不发生这次变化的空白组温度不变。这个结果支持哪项判断？|When two liquids at the same temperature are mixed, the temperature rises. A blank without the change stays at the same temperature. Which interpretation is supported?',
        '该变化向周围传递热量|The change transfers energy to the surroundings;该变化从周围吸热|The change absorbs heat from the surroundings;温度与能量无关|Temperature is unrelated to energy;反应物一定都是金属|The reactants must all be metals','样品升温而空白不升温，支持混合引起的变化释放了能量。|A rise in the sample, absent in the blank, is evidence of energy release associated with mixing.'),
      item('energy-direction','反应能级|Reaction energy levels','能量图显示产物低于反应物。反应进行时，哪项判断符合图示？|An energy diagram shows products below reactants. Which conclusion follows?',
        '总过程放热|The overall process is exothermic;总过程吸热|The overall process is endothermic;无能量转移|No energy is transferred;一定没有能垒|There can be no energy barrier','产物能量较低，初末差值对应向周围释放的能量。|The difference between the higher reactant level and the lower product level is energy released.'),
      item('catalyst-barrier','催化剂与能量图|Catalysts and energy diagrams','给同一反应加入催化剂，能量图的哪些特征通常改变？|Which feature normally changes when a catalyst is used for the same reaction?',
        '活化能降低，反应能量差不变|Lower activation energy with unchanged net energy change;产物能量降低|Lower energy of products;反应物能量升高|Higher energy of reactants;正负热效应互换|The sign of the energy change reverses','催化剂提供能垒更低的途径，反应的起点和终点保持相同。|The catalyst gives a lower-barrier pathway between the same initial and final states.')
    ],
    [
      item('area-rate','表面积与速率|Surface area and rate','同质量的固体分别是一整块和小碎片。给定相同温度和过量溶液，为什么碎片通常反应更快？|Equal masses of a solid are in one block or small pieces. Why do the pieces usually react faster with the same excess solution at the same temperature?',
        '碎片暴露的总表面积更大|The pieces have a greater total exposed surface area;碎片原子质量变小|Atoms in the pieces are lighter;碎片中的固体质量变多|The pieces contain more solid;溶液浓度一定升高|The solution concentration must increase','可与溶液接触的固体表面积增大，碰撞更频繁。|More solid is exposed to the solution, so collisions occur more frequently.'),
      item('rate-control','反应速率的公平比较|Fair comparison of rates','两次模拟只想比较温度对反应速率的影响。哪种安排最合理？|Two simulations aim to test only how temperature affects reaction rate. Which setup gives a fair comparison?',
        '只改变温度，保持其余条件一致|Change only temperature and keep all other conditions the same;同时增加温度和浓度|Increase both temperature and concentration;选择两种不同反应物|Use different reactants;使用不同计时起点|Use different measurement start points','只改变一个因素，才能把观察到的速率差与这个因素联系起来。|Changing one factor isolates its effect on the observed rate.'),
      item('dynamic-balance','动态平衡|Dynamic equilibrium','密闭容器中正反应速率等于逆反应速率，宏观浓度保持不变。此时微观上发生了什么？|Forward and reverse rates are equal in a closed vessel and concentrations are constant. What is happening at particle level?',
        '两个方向仍在以相同速率反应|Both directions continue at equal rates;两个方向都停止|Both directions have stopped;只有正反应在继续|Only the forward reaction continues;反应物与产物一定等量|Reactants and products must have equal amounts','动态平衡要求两方向速率相等，浓度可不同。|Dynamic equilibrium requires equal rates; concentrations can be different.')
    ],
    [
      item('ph-evidence','酸碱的判别|Identifying acid and base','25 °C 时，样品甲 pH 为 3，乙为 8。哪项正确？|At 25 °C sample A has pH 3 and B has pH 8. Which is correct?',
        '甲酸性，乙碱性|A is acidic and B is alkaline;两份都呈酸性|Both are acidic;甲中性，乙碱性|A is neutral and B is alkaline;两份都呈碱性|Both are alkaline','在给定温度下，pH 小于 7 呈酸性，大于 7 呈碱性。|At the stated temperature, pH below 7 is acidic and above 7 is alkaline.'),
      item('base-carbonate','酸与碳酸盐的产物|Products of an acid–carbonate reaction','酸与碳酸盐的模拟反应生成盐和水，同时出现气泡。气体是什么？|A simulated acid–carbonate reaction produces a salt, water and bubbles. What is the gas?',
        '二氧化碳|Carbon dioxide;氢气|Hydrogen;氧气|Oxygen;氮气|Nitrogen','酸与碳酸盐反应放出二氧化碳。金属与酸的另一类反应可能产生氢气。|Acid reacting with a carbonate releases carbon dioxide. Hydrogen can be produced in a different reaction between a metal and an acid.'),
      item('strong-dilute','强酸与稀酸|Strength and concentration','某强酸溶液被大量水稀释。哪项表述合理？|A strong acid solution is diluted with a large amount of water. Which statement is valid?',
        '浓度降低，酸的电离类型未改变|Its concentration falls but it is still classed as a strong acid;浓度升高|Its concentration rises;必然变成弱酸|It necessarily becomes a weak acid;溶液必然按加入水的量生成盐|Salt necessarily forms when water is added','强弱描述电离程度，浓稀描述单位体积所含的量。|Strength describes extent of ionisation; concentration describes amount per unit volume.')
    ],
    [
      item('period-groups','同族元素|Elements in a group','锂和钠在周期表中同族。哪一项最直接解释它们部分化学性质相似？|Lithium and sodium share a periodic-table group. Which fact best explains their similar chemistry?',
        '最外层电子数相同|They have the same number of outer electrons;质子数相同|They have the same proton number;中子数必然相同|They must have the same neutron count;已占电子层数相同|They have the same number of occupied shells','锂和钠都只有一个最外层电子，在类似反应中可失去该电子。|Both have one outer electron, which they can lose in similar reactions.'),
      item('noble-gases','稀有气体的稳定性|Noble gas stability','氖在普通条件下很少参与反应。哪一项最符合其电子排布？|Neon rarely reacts under ordinary conditions. Which feature explains this?',
        '最外层已填满|Its outer shell is full;只有一个最外层电子|It has one outer electron;没有质子|It contains no protons;所有电子都自由移动|All its electrons are free to move','氖的电子排布为 2,8，最外层完整。|Neon has electron arrangement 2,8 and a full outer shell.'),
      item('transition-ions','过渡元素的离子|Transition-element ions','发现两个盐分别含 Fe²⁺ 和 Fe³⁺。这一点支持什么结论？|Two salts contain Fe²⁺ and Fe³⁺ respectively. What does this support?',
        '铁可形成不同电荷的离子|Iron can form ions with different charges;铁在两个盐中的质子数不同|Iron has different proton counts in the two salts;两种离子的电子数相同|Both ions have the same electron count;铁在两种盐中都没有氧化态|Iron has no oxidation state in either salt','离子电荷差一单位，对应电子数差一，原子核仍是铁核。|The charges differ by one, corresponding to one electron. The nuclei are still iron nuclei.')
    ],
    [
      item('conductivity-metals','金属导电|Metallic conduction','普通金属丝导电时，主要由什么微粒在金属内移动并传递电荷？|When a typical metal wire carries current, what chiefly moves to carry charge within the metal?',
        '离域电子|Delocalised electrons;原子核|Nuclei;整块晶格|The whole lattice;中子|Neutrons','金属中的离域电子可以移动，晶格中的金属离子保持在其位置附近。|Delocalised electrons move through the metal while the metal ions remain near fixed lattice sites.'),
      item('rust-barrier','锈蚀防护|Rust prevention','一块铁板刷了完整的保护漆。哪项最直接解释它不易生锈？|An iron plate has an intact paint coating. Which explanation best accounts for the reduced rusting?',
        '漆层阻碍水和氧气接触铁|The coating blocks water and oxygen from reaching iron;漆层改变铁的原子序数|The coating changes iron’s atomic number;漆层移去空气中的氮气|The coating removes nitrogen from the air;漆层让铁失去全部电子|The coating removes all electrons from iron','铁锈形成通常需要水和氧气，完整涂层能起隔离作用。|Rusting normally requires water and oxygen, which an intact layer helps exclude.'),
      item('sacrificial','牺牲保护|Sacrificial protection','锌与一段铁紧密相连，即使铁表面有小划痕也有保护作用。主要原因是什么？|Zinc is attached to iron and provides protection even at a small scratch. What chiefly explains this?',
        '锌更易氧化，优先失电子|Zinc oxidises more readily and loses electrons preferentially;锌比铁不易氧化|Zinc is less readily oxidised than iron;锌吸收所有水分子|Zinc absorbs all water molecules;铁变成了另一种元素|Iron turns into another element','锌比铁活泼。在能形成电化学回路的条件下，氧化优先发生在锌上。|Zinc is more reactive than iron. Where an electrochemical circuit can form, zinc is preferentially oxidised.')
    ],
    [
      item('water-quality','水处理的目的|Purposes of water treatment','模拟水处理站先过滤，再进行消毒。哪一种说明最准确？|A simulated treatment plant filters water and then disinfects it. Which explanation is accurate?',
        '过滤去悬浮物，消毒降低微生物风险|Filtration removes suspended material and disinfection reduces microbial risk;两步都仅为去除溶解盐|Both steps only remove dissolved salts;过滤会杀死所有微生物|Filtration kills all microbes;消毒使所有混合物变成纯水|Disinfection turns all mixtures into pure water','过滤和消毒各有不同的主要目的。|Filtration and disinfection serve different main purposes.'),
      item('carbon-monoxide','不完全燃烧|Incomplete combustion','燃料在氧气不足时可能产生哪种有毒的含碳气体？|Which toxic carbon-containing gas can form when fuel burns with insufficient oxygen?',
        '一氧化碳|Carbon monoxide;氮气|Nitrogen;氧气|Oxygen;水蒸气|Water vapour','氧气不足时可能发生不完全燃烧，生成一氧化碳。|Limited oxygen can lead to incomplete combustion, which can produce carbon monoxide.'),
      item('greenhouse','温室气体与能量传递|Greenhouse gases and energy transfer','二氧化碳和甲烷影响地球能量收支，主要和哪一种过程有关？|Carbon dioxide and methane affect Earth’s energy balance through which process?',
        '吸收并再发射部分红外辐射|Absorbing and re-emitting some infrared radiation;直接消耗空气中的氮气|Directly consuming atmospheric nitrogen;使太阳停止发光|Stopping the Sun from shining;只阻止一切可见光进入大气|Blocking all incoming visible light','温室气体可吸收地球表面发出的部分红外辐射，并向各方向再发射。|Greenhouse gases absorb some infrared radiation emitted by Earth and re-emit it in different directions.')
    ],
    [
      item('alkene-bond','烯烃中的双键|The alkene double bond','乙烷和乙烯各有两个碳原子。哪一项区分它们？|Ethane and ethene each have two carbon atoms. Which statement distinguishes them?',
        '乙烯有碳碳双键，乙烷只有碳碳单键|Ethene has a carbon–carbon double bond and ethane has a single bond;乙烷含氧|Ethane contains oxygen;乙烯没有氢|Ethene contains no hydrogen;两者分子式相同|They have identical molecular formulas','碳碳双键使乙烯属于烯烃，乙烷是饱和的烷烃。|The double bond makes ethene an alkene. Ethane is a saturated alkane.'),
      item('organic-name','有机物类别|Classes of organic compounds','给出四个标签：甲烷、乙烯、乙醇、乙酸。哪一个代表醇？|Which label names an alcohol: methane, ethene, ethanol or ethanoic acid?',
        '乙醇|Ethanol;甲烷|Methane;乙烯|Ethene;乙酸|Ethanoic acid','乙醇含羟基，英文名称以 -ol 结尾。乙酸含羧基。|Ethanol contains a hydroxyl group and its name ends in -ol. Ethanoic acid contains a carboxyl group.'),
      item('structural-isomers','结构异构|Structural isomerism','丁-1-烯和丁-2-烯属于哪种关系？|What is the relationship between but-1-ene and but-2-ene?',
        '分子式相同，双键位置不同|Same molecular formula, different double-bond positions;分子式不同，双键位置相同|Different formulas, same double-bond position;两者是同一结构|They have the same structure;其中一个是醇|One is an alcohol','两者的分子式均为 C₄H₈，主链上的双键位置不同。|Both have molecular formula C₄H₈ but their double bonds are in different positions.')
    ],
    [
      item('filter-method','分离方法选择|Choosing a separation method','目标是从水中分出不溶的细砂，并保留细砂。最合适的方法是什么？|Which method is best for separating insoluble sand from water while keeping the sand?',
        '过滤|Filtration;用 pH 试纸检测|Testing with pH paper;纸色谱|Paper chromatography;加水稀释|Dilution with water','砂粒作为滤渣留下，水可以通过滤纸。|The sand remains as the residue while water passes through the filter.'),
      item('gas-evidence','气体的观测证据|Observational evidence for a gas','一份模拟鉴别记录显示，某气体使澄清石灰水变浑浊。记录最支持哪种气体？|A simulated identification record shows a gas turning clear limewater cloudy. Which gas is best supported?',
        '二氧化碳|Carbon dioxide;氢气|Hydrogen;氮气|Nitrogen;氧气|Oxygen','二氧化碳可以与石灰水反应，生成使液体浑浊的碳酸钙。|Carbon dioxide can form calcium carbonate in limewater, making it cloudy.'),
      item('chromatogram-evidence','色谱证据强度|Strength of chromatography evidence','在同一纸色谱图中，某混合物的一个斑点与参照物处于同一高度。最严谨的结论是什么？|On one chromatogram, a mixture spot reaches the same height as a reference. What is the most careful conclusion?',
        '该成分可能是参照物，可用另一种溶剂继续鉴别|It may be the reference, and a different solvent can provide more evidence;必然就是参照物|It must be the reference;混合物一定是纯物质|The mixture must be pure;二者必定没有相同成分|They definitely share no compound','同条件下相同 Rf 是支持证据，但不同物质也可能在一种溶剂中恰好给出相同 Rf。|Matching Rf in one solvent is supporting evidence, but different compounds may match under a single set of conditions.')
    ]
  ];
})();
