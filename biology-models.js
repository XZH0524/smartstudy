(function () {
  'use strict';
  const {bilingual:bi}=globalThis.SmartStudyData;
  const pair=text=>bi(...text.split('|'));
  const models={};
  const r=(n,d=3)=>Number(n.toFixed(d));
  const table=(heads,rows)=>({head:heads.split(';').map(pair),rows});
  const data=(body,step,answer,table)=>({body:pair(body),step:r(step),answer:r(answer),table});
  function model(id,area,title,first,final,why,build){
    models[id]={area,title:pair(title),first:pair(first),final:pair(final),why:pair(why),build};
  }

  model('cell-parts','cells','细胞观察|Observing cells','有可见细胞核的细胞数|Cells with a visible nucleus',
    '有可见细胞核的细胞数比其余细胞数多几个|Difference between cells with and without a visible nucleus',
    '先找出观察到细胞核的细胞，再减去未看清细胞核的细胞。看不清不等于没有。|Count cells with a clearly visible nucleus, then compare with the others. An unclear nucleus is not evidence that it is absent.',
    n=>data(`图像记录中有 ${3*n+4} 个细胞，其中 ${n+2} 个看不清细胞核。|An image record contains ${3*n+4} cells. The nucleus is not clearly visible in ${n+2} of them.`,2*n+2,n));

  model('scale-bar','cells','显微图片比例尺|Micrograph scale bar','实际比例（µm/mm）|Actual scale (µm/mm)',
    '细胞实际长度（µm）|Actual cell length (µm)',
    '实际比例是比例尺标值除以图上尺长。乘图上细胞长度得到实际大小。|Divide the marked distance by the measured scale-bar length, then multiply by the measured cell length.',
    n=>data(`图片上 5 mm 长的比例尺表示 10 µm，某细胞在图片上长 ${n/5} mm。|A 5 mm scale bar represents 10 µm. A cell measures ${n/5} mm on the image.`,2,2*n/5));

  model('magnification','cells','显微镜放大倍数|Magnification','图上长度（µm）|Image length (µm)',
    '图像的放大倍数|Image magnification',
    '先把图上的毫米换成微米，再用图上大小除以实际大小。放大倍数没有单位。|Convert image length from millimetres to micrometres, then divide by actual size. Magnification is unitless.',
    n=>data(`虚拟显微图中一个细胞图像长度为 ${n/2} mm，实际长度为 50 µm。|A virtual micrograph shows a cell measuring ${n/2} mm on the image. Its actual length is 50 µm.`,500*n,10*n));

  model('surface-area','cells','表面积与体积比|Surface-area-to-volume ratio','模型立方体的表面积（mm²）|Model cube surface area (mm²)',
    '表面积与体积之比（mm⁻¹，保留三位小数）|Surface area divided by volume (mm⁻¹, to three decimal places)',
    '立方体有六个相同的面。表面积除以体积后为 6/边长。|A cube has six equal faces. Dividing the surface area by volume simplifies the ratio to six divided by side length.',
    n=>{const side=r(1+n/20,2);return data(`用边长 ${side} mm 的立方体模拟细胞，估算可供交换的外表面积相对体积的大小。|A cube of side ${side} mm represents a model cell. Compare its exchange surface with its volume.`,6*side**2,6/side);});

  model('mitotic-index','cells','有丝分裂指数|Mitotic index','处于有丝分裂的细胞总数|Total number of cells undergoing mitosis',
    '有丝分裂指数（%，保留三位小数）|Mitotic index (%, to three decimal places)',
    '有丝分裂指数只计算正在分裂的四个阶段，分母包括间期细胞。|The numerator is the sum of the four mitotic stages. The denominator also includes interphase.',
    n=>data('洋葱根尖模拟切片不同阶段的计数如下。|The table shows simulated counts for an onion root-tip section.',
      n+9,100*(n+9)/(3*n+19),table('间期|Interphase;前期|Prophase;中期|Metaphase;后期|Anaphase;末期|Telophase',[[2*n+10,n,4,2,3]])));

  model('food-stores','molecules','比较生物分子组成|Comparing biomolecules','两种模型材料的蛋白质差（g）|Protein difference (g)',
    'A 中被列出的蛋白质与糖原总质量（g）|Combined protein and glycogen mass listed for A (g)',
    '从同一列比较蛋白质，用 A 的同一行相加求两类物质总量。|Compare protein in the same column and sum both entries for A.',
    n=>data('表格给出两份等质量的动物组织模型中部分成分的质量。|The table gives two components of equal-mass model animal tissue samples.',
      n,n+7,table('样本|Sample;蛋白质（g）|Protein (g);糖原（g）|Glycogen (g)',[['A',n+3,4],['B',3,6]])));

  model('enzyme-rate','molecules','酶促反应速率|Enzyme reaction rate','虚拟反应中形成的产物（µmol）|Product formed in the simulation (µmol)',
    '研究时段内平均产物生成速率（µmol/s）|Mean product formation rate (µmol/s)',
    '用末读数减起始读数得到产量，再除以历时。|Subtract the starting reading from the final reading, then divide by elapsed time.',
    n=>data(`模拟消化酶反应在 10 s 时有 2 µmol 产物，30 s 时为 ${n+2} µmol。|A virtual digestive-enzyme reaction has 2 µmol product at 10 s and ${n+2} µmol at 30 s.`,n,n/20));

  model('enzyme-curve','molecules','底物浓度与饱和|Substrate concentration and saturation','中、高浓度之间的速率增量（单位/s）|Rate increase from the medium to high concentration (units/s)',
    '低、中浓度之间的速率增量比中、高浓度之间大多少（单位/s）|How much greater the low-to-medium rate increase is (units/s)',
    '比较相邻速率差。高浓度时额外底物带来的速率增量较小，符合酶逐渐饱和的趋势。|Compare successive increases. A smaller increase at high substrate concentration is consistent with approaching enzyme saturation.',
    n=>data('同一酶量、同一温度的模型。三组底物浓度按相同间距增加。|The model keeps enzyme concentration and temperature fixed. Substrate concentration increases in equal steps.',
      2,n-2,table('底物浓度单位|Substrate concentration units;初始速率（单位/s）|Initial rate (units/s)',[[1,10],[2,10+n],[3,12+n]])));

  model('substrate-inference','molecules','酶表观半饱和|Apparent enzyme half-saturation','基准最大速率的一半（单位/s）|Half the reference maximum rate (units/s)',
    '处理组达到半最大速率所需底物浓度是对照组的几倍|Ratio of treated to control substrate concentration at half maximum',
    '两组的最大速率均为表中平台值。先找一半，再比较达到该速率所需的底物浓度。|Find half the shared plateau rate and compare the substrate concentrations needed to reach it.',
    n=>data('虚拟数据中两组均达到共同的平台。用表中给定读数作比较。|Both virtual datasets reach the same plateau. Compare the stated observations.',
      n,3,table('底物浓度（单位）|Substrate concentration (units);对照速率|Control rate;处理组速率|Treatment rate',[[2,n,r(.5*n)],[6,r(1.5*n),n],[100,2*n,2*n]])));

  model('osmosis-mass','transport','渗透与鲜重变化|Osmosis and fresh mass','组织条净质量变化（g，含正负号）|Net mass change (g, with its sign)',
    '按初始质量算的变化百分比（%）|Percentage change from initial mass (%)',
    '计算末减初，再除以初始质量。质量增加与组织净吸收水一致。|Subtract the initial mass, then divide by the initial mass for a percentage. Mass gain is consistent with net water uptake.',
    n=>data(`虚拟记录中的一份植物组织初始质量 ${n/2} g，最后质量 ${r(.6*n)} g；没有组织脱落。|A virtual plant tissue sample starts at ${n/2} g and ends at ${r(.6*n)} g with no tissue fragments lost.`,n/10,20));

  model('osmosis-crossing','transport','由渗透数据估计等渗点|Estimating the isotonic point','两观测值的质量变化百分数相差几个百分点|Gap between the two mass changes in percentage points',
    '线性内插得到的等渗浓度（mol/L）|Isotonic concentration by linear interpolation (mol/L)',
    '零变化位于正值和负值之间。用正值占两点差距的比例，在给出的浓度区间内内插。|Zero change lies between the two observations. Interpolate across the concentration interval using the positive value as a fraction of the full gap.',
    n=>data('虚拟组织质量变化结果如下。假定表中两点之间近似线性。|The virtual tissue data are approximately linear between these points.',
      .6*n,.4,table('外液浓度（mol/L）|External concentration (mol/L);质量变化（%）|Mass change (%)',[[.3,r(.2*n)],[.6,r(-.4*n)]])));

  model('diffusion','transport','扩散距离与浓度|Diffusion and concentration change','外室减少的色素单位数|Pigment units lost from the outer chamber',
    '内室末时单位体积的色素浓度（单位/mL）|Final inner chamber pigment concentration (units/mL)',
    '总色素单位守恒。内室最初没有色素，外室失去的进入内室，再除以内室体积。|Pigment is conserved. All pigment lost from the outer chamber enters the initially empty inner one. Divide by inner volume.',
    n=>data(`虚拟双室模型中，外室的色素从 ${n+20} 个单位降到 20 个。起初没有色素的内室体积为 5 mL，体积恒定。|In a two-chamber model, pigment in the outer chamber falls from ${n+20} to 20 units. The initially clear inner chamber has a fixed volume of 5 mL.`,n,n/5));

  model('plant-water','transport','蒸腾与对照|Transpiration and controls','扣除空白后的吸水量（µL）|Blank-corrected uptake (µL)',
    '平均吸水速率（µL/min）|Mean water uptake rate (µL/min)',
    '先扣除空白管中的读数变化，再除以时间。吸水率是该条件下蒸腾的间接指标。|Subtract the blank change, then divide by elapsed time. Water uptake is an indirect indicator of transpiration under these conditions.',
    n=>data(`在 5 min 的虚拟实验中，带枝条的装置显示用水 ${n+5} µL，无枝条的对照用水 5 µL。|In a 5 min simulation, a setup with a shoot shows ${n+5} µL uptake. A shoot-free blank shows 5 µL.`,n,n/5));

  model('plant-net','energy','光合作用和净交换|Photosynthesis and net exchange','估算的光下总产氧速率（单位/min）|Estimated gross oxygen production in light (units/min)',
    '总产氧中被呼吸消耗的百分比（%，保留三位小数）|Percentage of gross production used by respiration (%, to three decimal places)',
    '光照读数是净产氧。呼吸速度相同的假设下，总产氧为净产氧加呼吸消耗的氧。|The light reading is net oxygen production. With respiration assumed constant, add oxygen used in respiration to get gross production.',
    n=>data(`同一植物模型在恒温光下净产氧 ${n} 单位/min，在黑暗中每分钟消耗 4 单位氧。假定两种条件的呼吸速率相同。|At one temperature a plant model produces net oxygen at ${n} units/min in light and consumes 4 units/min in darkness. Assume equal respiration rates.`,n+4,400/(n+4)));

  model('light-limit','energy','光照与限制因素|Light and limiting factors','前一段速率增量（单位/min）|Rate increase in the first interval (units/min)',
    '第二段比第一段少增加的速率（单位/min）|Difference between first and second rate increases (units/min)',
    '光强等步长增加时，若速率增量变小，光可能不再是唯一限制因素。这个趋势不能单独确定另一因素。|With equal light increments, a smaller increase can indicate another limiting factor. The trend alone does not identify it.',
    n=>data('同温的虚拟叶片净碳吸收结果如下。|The table gives simulated leaf net carbon uptake at the same temperature.',
      n,n-2,table('光强（相对单位）|Relative light intensity;净吸收速率（单位/min）|Net uptake (units/min)',[[10,5],[20,n+5],[30,n+7]])));

  model('respiratory-ratio','energy','呼吸商与气体交换|Respiratory quotient and gas exchange','单位时间耗氧（mL/min）|Oxygen consumption per minute (mL/min)',
    '呼吸商 CO₂/O₂（保留三位小数）|Respiratory quotient CO₂/O₂ (to three decimal places)',
    '用同一时段产生的二氧化碳体积除以消耗的氧气体积。先确定体积变化是净生成量还是净消耗量。|Divide carbon dioxide produced by oxygen consumed in the same interval. Identify which net change is production and which is consumption.',
    n=>data(`5 min 内，虚拟模型产生 ${n} mL 二氧化碳并消耗 ${n+10} mL 氧气。所有气体体积在相同状态下测量。|Over 5 min the simulated tissue produces ${n} mL carbon dioxide and consumes ${n+10} mL oxygen, with volumes measured at the same conditions.`,(n+10)/5,n/(n+10)));

  model('plant-starch','energy','叶片与光照证据|Light and starch evidence','受光后呈阳性的叶片数|Leaves with a positive result after illumination',
    '受光组比遮光组多出的阳性叶片数|Extra positive leaves in the illuminated group',
    '组大小相同，直接比较阳性数。该结果支持光照与淀粉积累有关。|The groups have the same size, so compare positive counts directly. This supports a link between light and starch accumulation.',
    n=>data(`虚拟数据中，两组各有 ${n+3} 片叶。光照组仅 2 片结果阴性，遮光组仅 1 片阳性。|Two virtual groups each contain ${n+3} leaves. The illuminated group has only 2 negatives; the shaded group has only 1 positive.`,n+1,n));

  model('stomata','physiology','气孔和叶片表面|Stomata and leaf surfaces','下表皮气孔密度（个/mm²）|Lower surface stomatal density (per mm²)',
    '下表皮比上表皮多出的气孔密度（个/mm²）|Excess stomatal density of the lower surface (per mm²)',
    '两张观察区域的面积相同。先把每边的计数除以面积，再求密度之差。|The two fields have the same area. Divide each count by that area before subtracting.',
    n=>data(`虚拟观察同一叶的两个 0.5 mm² 区域，上表皮有 5 个气孔，下表皮有 ${n+5} 个。|Two simulated fields of the same leaf each cover 0.5 mm². The upper surface has 5 stomata and the lower surface has ${n+5}.`,2*(n+5),2*n));

  model('cardiac-output','physiology','每搏输出量与心输出量|Stroke volume and cardiac output','活动时的心输出量（mL/min）|Cardiac output during activity (mL/min)',
    '相对于静息增加的输出量（mL/min）|Increase in output above rest (mL/min)',
    '两种状态分别用每分钟心率乘每搏输出量。用活动状态减静息状态。|Multiply heart rate by stroke volume separately in each state. Subtract resting output from activity output.',
    n=>data('下表是匿名虚拟生理记录。|The table gives a fictional physiology record.',
      (70+n)*80,(70+n)*80-4200,table('状态|State;心率（次/min）|Heart rate (beats/min);每搏量（mL）|Stroke volume (mL)',[[pair('静息|Rest'),70,60],[pair('活动|Activity'),70+n,80]])));

  model('ventilation','physiology','分钟通气量与有效通气|Minute and effective ventilation','分钟总通气量（mL/min）|Total minute ventilation (mL/min)',
    '估计进入肺泡的分钟通气量（mL/min）|Estimated alveolar ventilation (mL/min)',
    '总量用潮气量乘频率。肺泡通气量先从每次潮气量扣除无效腔体积，再乘频率。|Multiply tidal volume by frequency for total ventilation. Subtract dead space per breath before multiplying for alveolar ventilation.',
    n=>data(`虚拟记录：每次潮气量为 ${400+n} mL，呼吸 15 次/min，每次无效腔体积近似为 150 mL。|In a fictional record, tidal volume is ${400+n} mL, frequency is 15 breaths/min and estimated dead space is 150 mL per breath.`,15*(400+n),15*(250+n)));

  model('filtration','physiology','过滤与重吸收|Filtration and reabsorption','被重吸收的溶质量（mg）|Amount of solute reabsorbed (mg)',
    '排出的溶质占最初滤出量的百分比（%）|Percentage of filtered solute excreted (%)',
    '根据题设先计算重吸收量。没有额外分泌时，排出量等于滤出量减去重吸收量。|Find the reabsorbed amount first. With no secretion, excretion equals filtration minus reabsorption.',
    n=>data(`虚拟肾单位滤出 ${5*n} mg 某溶质，随后重吸收 80%，无额外分泌。|A model nephron filters ${5*n} mg of a solute and then reabsorbs 80% with no secretion.`,4*n,20));

  model('monohybrid','genetics','单基因杂交|Monohybrid cross','预期杂合后代数|Expected heterozygous offspring',
    '预期隐性表型后代数|Expected offspring with the recessive phenotype',
    'Aa × Aa 的基因型期望比例为 1 AA : 2 Aa : 1 aa。只有 aa 表现隐性。预计数量不表示每批恰好如此。|Aa × Aa has expected genotypes in the ratio 1:2:1. Only aa shows the recessive phenotype. Expected counts need not match an individual sample.',
    n=>data(`一种完全显性的虚拟花色性状，两株杂合亲本 Aa × Aa，模型中共有 ${4*n} 株后代，求期望数。|A fictional flower-colour trait has complete dominance. Two Aa plants are crossed and the model has ${4*n} offspring. Use expected counts.`,2*n,n));

  model('testcross','genetics','测交预测|Testcross predictions','预期显性表型数|Expected number with the dominant phenotype',
    '两批后代的隐性表型期望总数|Total expected recessive-phenotype offspring in both batches',
    'Aa × aa 每次传入 A 或 a 的概率相同，后代的显性与隐性期望比为 1∶1。将两批总数分别计入。|For Aa × aa, the heterozygote passes A or a equally often. The expected phenotype ratio is 1:1. Include both batches as requested.',
    n=>data(`模型豌豆 Aa × aa，两批分别有 ${2*n} 和 ${4*n} 株。第一空只算第一批显性表型，第二空合计两批。|A model pea cross Aa × aa has batches of ${2*n} and ${4*n} plants. The first answer refers to dominant plants in batch 1; the second combines both batches.`,n,3*n));

  model('dihybrid','genetics','独立分配与双因子遗传|Independent assortment and a dihybrid cross','同时具备两个隐性表型的期望数|Expected number recessive for both traits',
    '对第一性状显性、第二性状隐性的期望数|Expected number dominant for the first trait and recessive for the second',
    '独立分配时，将两个性状的表型概率相乘：双隐性为 1/16，第一显性第二隐性为 3/16。|Under independent assortment, multiply probabilities: both recessive is 1/16, and first dominant with second recessive is 3/16.',
    n=>data(`虚拟植物 AaBb × AaBb，两个基因独立分配且均完全显性。总计 ${16*n} 株后代。|Model plants AaBb × AaBb have independently assorting loci and complete dominance at both. There are ${16*n} offspring.`,n,3*n));

  model('linkage','genetics','基因连锁与重组率|Linkage and recombination frequency','重组型后代总数|Recombinant offspring total',
    '重组频率（%，保留三位小数）|Recombination frequency (%, to three decimal places)',
    '由题设识别两类重组型，合计后除以所有后代数。|Use the stated recombinant classes, sum their counts and divide by all offspring.',
    n=>data('虚拟果蝇测交中，R1 和 R2 是已根据亲本组合确认的重组型。|In a model fruit-fly testcross, R1 and R2 are identified as recombinants from the parental combinations.',
      n+6,100*(n+6)/(5*n+26),table('类别|Class;后代数|Offspring',[[ 'P1',2*n+10],['P2',2*n+10],['R1',n],['R2',6]])));

  model('chi-square','genetics','遗传数据拟合|Goodness of fit for inheritance data','显性表型的期望数|Expected count for the dominant phenotype',
    'χ² 统计量（保留三位小数）|Chi-squared statistic (to three decimal places)',
    '按 3∶1 算期望数。分别计算两类 (观察值−期望值)²/期望值，再相加。单看统计量还需结合自由度和显著性阈值。|Use 3:1 expectations and add (observed−expected)²/expected for both classes. Inference also requires degrees of freedom and a significance threshold.',
    n=>data(`虚拟杂交报告共 ${4*n} 株，假设显隐比为 3∶1。实际观察为 ${3*n-2} 株显性、${n+2} 株隐性。|A virtual cross has ${4*n} plants with a hypothesised 3:1 ratio. Observed counts are ${3*n-2} dominant and ${n+2} recessive.`,3*n,4/(3*n)+4/n));

  model('base-pairs','expression','双链 DNA 的碱基组成|Base composition of double-stranded DNA','胸腺嘧啶总数|Total thymine bases',
    '鸟嘌呤总数|Total guanine bases',
    '按碱基互补，A 与 T 个数相同、G 与 C 个数相同。剩余碱基属于 G 和 C，平分即可。|Complementarity gives equal A and T counts and equal G and C counts. Split the remaining bases equally between G and C.',
    n=>data(`一个虚拟双链 DNA 片段共有 ${6*n} 个碱基（两条链合计），其中腺嘌呤数为 ${n}。|A model double-stranded DNA fragment contains ${6*n} bases across both strands. Of these, ${n} are adenine.`,n,2*n));

  model('codons','expression','读码框与氨基酸数|Reading frames and amino-acid counts','包含终止信号在内的密码子个数|Number of codons including the stop',
    '所得肽链最初的氨基酸数|Number of amino acids initially in the translated peptide',
    '三个核苷酸构成一个密码子。给定的终止密码子不编码氨基酸。|Each codon uses three nucleotides. The stated stop codon does not specify an amino acid.',
    n=>data(`一个抽象真核成熟 mRNA 模型在给定读码框中从起始密码子至唯一终止密码子共有 ${3*n} 个核苷酸，计算时包括终止密码子。不考虑翻译后加工。|An abstract mature eukaryotic mRNA model contains ${3*n} nucleotides from its start to its sole stop codon in the stated reading frame, including the stop. Ignore processing after translation.`,n,n-1));

  model('expression-data','expression','基因表达的对照比较|Comparing gene expression with a control','处理组扣除背景后的信号（单位）|Background-corrected treatment signal (units)',
    '处理组校正信号是对照组的几倍（保留三位小数）|Ratio of corrected treatment to control (to three decimal places)',
    '两组都先扣除相同空白读数，再用处理组相对于对照组求倍数。|Subtract the same blank from both sets before calculating the treatment-to-control ratio.',
    n=>data('已有虚拟植物组织观测数据如下。信号与目标 RNA 的相对量近似线性。|Existing virtual plant observations are shown. Signal is approximately linear with relative target RNA abundance.',
      n, n/5,table('组别|Group;信号（单位）|Signal (units)',[[pair('空白|Blank'),2],[pair('对照|Control'),7],[pair('处理组|Treatment'),n+2]])));

  model('gene-isoforms','expression','可选外显子与转录本|Optional exons and transcript variants','允许的前两个可选位点组合数|Allowed combinations for the first two optional sites',
    '完整模型可形成的转录本数|Number of distinct transcripts in the complete model',
    '前两个位点至多选择一个，可能为都不选、只选第一个、只选第二个。第三个独立选择保留或跳过。|At most one of the first two sites is kept: neither, first only or second only. The third site independently has two options.',
    n=>data(`编号 ${n} 的抽象转录本模型含三个可选外显子。第 1 和第 2 个不可同时保留，第 3 个独立可选。其余部分固定，只计外显子保留方案。|Abstract transcript record ${n} has three optional exons. Exons 1 and 2 cannot both remain. Exon 3 varies independently. The rest is fixed, and only retention patterns are counted.`,3,6));

  model('quadrat','ecology','样方估算数量|Quadrat abundance estimates','样方平均株数（四舍五入至三位小数）|Mean plant count per quadrat (to three decimal places)',
    '整个区域的预计植株数（用未舍入均值）|Estimated plant count in the area (using the unrounded mean)',
    '三次计数求平均后，用总体面积除以单个样方面积，再乘样方平均数。样方需要有代表性。|Average the counts, then multiply by the number of quadrat-sized areas. The estimate depends on representative sampling.',
    n=>data(`用三个随机的 1 m² 样方估算一片 30 m² 草地的某植物数量。观察株数为 ${n}、${n+2}、${n+4}。|Three random 1 m² quadrats sample a plant in a 30 m² meadow. Counts are ${n}, ${n+2} and ${n+4}.`,n+2,30*(n+2)));

  model('trophic','ecology','食物链能量传递|Food chain energy transfer','第二营养级可利用的能量（kJ）|Energy at the second trophic level (kJ)',
    '第三营养级可利用的能量（kJ）|Energy at the third trophic level (kJ)',
    '每一步对紧邻的上一营养级应用该步传递效率。|Apply each transfer efficiency to energy at the immediately preceding trophic level.',
    n=>data(`虚拟食物链生产者有 ${100*n} kJ，至初级消费者的传递率为 10%，至次级消费者的下一次传递率为 20%。|A model food chain starts with ${100*n} kJ in producers. Transfer to primary consumers is 10%, then transfer to secondary consumers is 20% of the preceding level.`,10*n,2*n));

  model('mark-recapture','ecology','标记重捕估算|Mark–recapture estimates','第二次捕捉中有标记的比例（%）|Tagged percentage in the second sample (%)',
    '种群大小的估计值（四舍五入到整数）|Estimated population size (nearest whole individual)',
    '假定标记个体充分混合、种群封闭且捕获概率近似相同。第二次样本的标记比例近似等于总体中的标记比例。|Assume tags mix thoroughly, the population is closed and capture probabilities are similar. The tagged fraction in the second sample estimates the tagged fraction in the population.',
    n=>data(`已有虚拟蝴蝶记录：第一次标记并放回 ${2*n} 只，第二次观察 ${5*n} 只，其中 ${n} 只有标记。|Existing simulated butterfly records show ${2*n} tagged and released initially. The second sample of ${5*n} includes ${n} tagged individuals.`,20,10*n));

  model('logistic','ecology','种群增长约束|Limits to population growth','N/K（保留三位小数）|N/K (to three decimal places)',
    '该时点的模型净增长率（个体/年，保留三位小数）|Instantaneous model net growth (individuals/year, to three decimal places)',
    '把给定的种群大小代入 rN(1−N/K)。括号中的比例随种群接近环境容纳量而减小。|Substitute the stated population into rN(1−N/K). The crowding factor shrinks as the population approaches carrying capacity.',
    n=>data(`鹿的虚拟种群符合 dN/dt = rN(1−N/K)，参数 r = 0.4/年，K = 400，当前 N = ${2*n}。|A simulated deer population follows dN/dt = rN(1−N/K), with r = 0.4 per year, K = 400 and current N = ${2*n}.`,n/200,.8*n*(1-n/200)));

  model('biodiversity','ecology','群落多样性与优势种|Biodiversity and dominance','样方个体总数|Total individuals in the sample',
    '多样性指标 1−Σpᵢ²（保留三位小数）|Diversity metric 1−Σpᵢ² (to three decimal places)',
    '每个物种的比例等于其数量除以总数。比例分别平方、相加，再用 1 减掉结果。|Divide each count by the total for its proportion, add the squares of those proportions, then subtract from 1.',
    n=>data('用给出的物种计数计算定义明确的多样性指标，pᵢ 为各物种个体比例。|Use the observed counts to calculate the defined diversity metric. Each pᵢ is a species proportion.',
      n+12,1-(n*n+80)/(n+12)**2,table('物种|Species;个体数|Individuals',[['A',n],['B',8],['C',4]])));

  model('classification','evolution','分类和同源特征|Classification and shared traits','具有羽毛的记录数|Number of records with feathers',
    '具有鳞片、无羽毛的记录数|Number of records with scales but no feathers',
    '先用羽毛特征识别鸟的记录，再在无羽毛的类别中筛出有鳞片的记录。此模型特征已明确给出。|First identify the feathered records, then filter for scaly animals without feathers. The traits are stated in this model.',
    n=>data('根据给出的分类记录筛选，鸟类只使用羽毛作判别特征。|Filter the classification records using the stated traits. Feathers identify bird records here.',
      n,n+4,table('分类记录|Group;数量|Count',[[pair('有羽毛|Feathers'),n],[pair('有鳞片但无羽毛|Scales without feathers'),n+4],[pair('两者均无|Neither'),7]])));

  model('selection-shift','evolution','选择前后的表型比例|Phenotype frequency before and after selection','初代的深色比例（%）|Initial dark-phenotype percentage (%)',
    '末代深色比例相较初代上升的百分点|Increase in dark-phenotype frequency in percentage points',
    '两次频率都使用各次调查的总样本数为分母，最后求百分点差。频率变化本身还不足以排除其他机制。|Use the full count in each survey, then subtract their percentages. A change in frequency alone cannot rule out other causes.',
    n=>data(`两次虚拟蛾类观察各有 ${5*n} 只，初代有 ${n} 只深色，末代有 ${2*n} 只深色。|Two virtual moth surveys each contain ${5*n} moths. Initially ${n} are dark, and in the final survey ${2*n} are dark.`,20,20));

  model('allele-count','evolution','由基因型数推算等位基因频率|Allele frequency from genotype counts','全样本 A 等位基因数|Total number of A copies',
    'A 的等位基因频率（%，保留三位小数）|Frequency of A (%, to three decimal places)',
    '每个 AA 有两个 A，每个 Aa 有一个 A。二倍体个体每个有两个对应位点，分母是样本数的两倍。|Each AA supplies two A copies and each Aa supplies one. Every diploid individual supplies two copies at the locus.',
    n=>data(`虚拟植物群体中 AA、Aa、aa 分别有 ${n}、10、20 株。所有个体均为二倍体。|The model plant sample has ${n} AA, 10 Aa and 20 aa. All individuals are diploid.`,2*n+10,100*(2*n+10)/(2*(n+30))));

  model('hardy-weinberg','evolution','哈迪–温伯格预期比例|Hardy–Weinberg expectations','隐性等位基因频率（%）|Recessive allele frequency (%)',
    '预期杂合子数量|Expected number of heterozygotes',
    '达到平衡时隐性个体频率为 q²，因此 q 为开方值。杂合子频率是 2q(1−q)。|Under the equilibrium assumptions the recessive phenotype has frequency q². Take its square root, then use 2q(1−q) for heterozygotes.',
    n=>data(`虚拟二倍体种群有 ${100*n} 个个体，其中可辨认的隐性表型有 ${4*n} 个。假定满足哈迪–温伯格平衡且隐性表型只有 aa 才出现。|A simulated diploid population has ${100*n} individuals, with ${4*n} recessive phenotypes. Assume Hardy–Weinberg equilibrium and that only aa shows the recessive phenotype.`,20,32*n));

  model('sampling-bias','lab','调查样本和对照|Sampling and comparison groups','第二区域样本数|Sample size of the second area',
    '两个区域合计的记录数|Combined observations across both areas',
    '剔除有明确证据的重复项，再合并两区计数。合并的样本量不能纠正非随机抽样。|Remove confirmed duplicate records before adding the counts. A larger pooled sample does not correct non-random selection.',
    n=>data(`虚拟植物调查的第一区有 ${n} 个有效记录。第二区有 ${n+7} 条，其中 3 条是重复扫描记录，应去掉。|A virtual plant survey has ${n} valid records in area one. Area two has ${n+7} records, of which 3 are confirmed duplicate scans to remove.`,n+4,2*n+4));

  model('replicate-mean','lab','重复测量和异常记录|Replicates and invalid measurements','有效数据的极差（mm）|Range of valid data (mm)',
    '有效数据的平均值（mm）|Mean of valid data (mm)',
    '剔除有明确测量故障的那次，保留其余结果。最大减最小是极差，平均值为总和除以次数。|Exclude the reading with a documented measurement error. The range is maximum minus minimum; divide their sum by the number of valid observations for the mean.',
    n=>data(`同一虚拟样品四次读数为 ${n}、${n+2}、${n+4}、${n+20} mm。第四次记录注明零点未校准，其余三次有效。|Four virtual readings of the same specimen are ${n}, ${n+2}, ${n+4} and ${n+20} mm. The fourth reading is invalid because the instrument was not zeroed.`,4,n+2));

  model('control-difference','lab','基线变化与对照|Baseline and control changes','处理组的增长量（mm）|Increase in the treatment group (mm)',
    '扣除对照变化后的额外增长（mm）|Extra growth after correcting for change in the control (mm)',
    '对每一组先计算自己的期末减期初，再从处理组变化扣掉对照组变化。不能直接只比期末读数。|Compute final minus initial for each group, then subtract the control-group change from the treatment-group change. Final values alone do not do this.',
    n=>data('模拟幼苗长度均值如下，时间跨度相同。|The table gives mean seedling lengths in a simulation over equal intervals.',
      n+3,n,table('组别|Group;期初（mm）|Start (mm);期末（mm）|End (mm)',[[pair('处理|Treatment'),10,n+13],[pair('对照|Control'),12,15]])));

  model('uncertainty','lab','读数差的最大误差|Worst-case uncertainty of a difference','表观长度变化（mm）|Observed length change (mm)',
    '在最不利误差下的最小变化（mm）|Minimum change within the worst-case error (mm)',
    '同一差值中两次误差可朝相反方向叠加。下界取末读数减去它的误差，再减初读数和初读数的误差。|Opposite reading errors can combine in a difference. Subtract the final error from the final reading, then subtract the largest possible initial reading.',
    n=>data(`虚拟幼苗长度从 ${n} mm 变成 ${n+7} mm。每次读数最大误差 ±0.5 mm。|A virtual seedling changes from ${n} mm to ${n+7} mm. Each reading has a maximum error of ±0.5 mm.`,7,6));

  model('leaf-disc','energy','叶圆片观察与光合证据|Leaf disc evidence for photosynthesis',
    '光照组浮起的比例（%）|Percentage floating in light (%)',
    '光照组比遮光组多浮起的叶圆片数|Extra floating discs under light',
    '先按所在组总数求比例，再比较两组浮起数。析出的氧气是浮起的一种解释，仍要有对照。|First find the proportion in the light group, then compare counts. Oxygen production is one explanation for floating; the control still matters.',
    n=>data(`同一段时间后，模拟光照组 ${2*n} 片中有 ${n} 片浮起，遮光组同样 ${2*n} 片，只有 2 片浮起。|After equal times in a simulation, ${n} of ${2*n} discs float under light. Of ${2*n} discs in shade, just 2 float.`,50,n-2));

  model('reflex-latency','physiology','刺激和反应的延迟|Stimulus and response delay',
    '模拟刺激到反应的总延迟（ms）|Total delay from model stimulus to response (ms)',
    '去掉仪器延迟后的反应时（ms）|Response time after correcting for instrument delay (ms)',
    '用记录到的两个时间相减得到总延迟。若系统延迟叠加在该读数内，应从总延迟扣除。|Subtract the stimulus time to find observed latency. A known instrument delay adds to that latency and should be subtracted.',
    n=>data(`模拟记录中，刺激出现于 100 ms，反应记录于 ${250+n} ms。装置自身延迟已知为 20 ms。|In a simulated record the stimulus appears at 100 ms, and the response is recorded at ${250+n} ms. A known equipment delay adds 20 ms.`,150+n,130+n));

  model('plant-response','physiology','向性与控制变量|Tropism and controls',
    '处理组平均角度增加量（°）|Treatment group mean angle change (°)',
    '处理组超过对照组的角度变化（°）|Extra angle change relative to the control (°)',
    '对每组分别算期末减期初。处理组使用单侧照光，对照均匀照光，其他条件相同。|For each group subtract the starting angle. The treatment receives directional light and the control uniform light under otherwise matching conditions.',
    n=>data('比较虚拟种植记录中的幼苗弯曲。|Compare seedling curvature in fictional records.',
      n+4,n+2,table('组别|Group;初始角度（°）|Initial angle (°);终点角度（°）|Final angle (°)',[[pair('单侧光|Directional light'),3,n+7],[pair('均匀光|Uniform light'),5,7]])));

  model('germination','genetics','开花植物与种子萌发|Seed germination in flowering plants',
    '第一组萌发率（%）|Germination in group one (%)',
    '第一组比第二组多萌发的百分点|How many more percentage points germinated in group one',
    '两个分母不同，先分别求百分数再相减。这个结果只支持题设条件下两组比较。|The sample sizes differ, so calculate percentages separately before subtracting. The comparison applies to the conditions described.',
    n=>data(`两组虚拟观察中，第一组 ${4*n} 粒种子有 ${3*n} 粒萌发；第二组 ${2*n} 粒有 ${n} 粒萌发。|In virtual observations ${3*n} of ${4*n} seeds germinate in the first group, and ${n} of ${2*n} in the second group.`,75,25));

  model('temperature-control','physiology','体温调节数据|Thermoregulation data',
    '汗液蒸发带走的能量（J）|Energy removed by evaporating sweat (J)',
    '调节前后估计的身体能量净增加量（J）|Estimated net energy gain by the body (J)',
    '用蒸发质量乘每克带走的能量。以获得能量减去蒸发带走的能量计算净变化。|Multiply evaporation mass by energy removed per gram. Subtract evaporative heat loss from heat gain.',
    n=>data(`在一份教材虚拟记录中，模型身体由其他途径净获得 ${3000*n} J，期间有 ${n} g 汗液蒸发，每克带走 2400 J。|A fictional body model gains ${3000*n} J by all other routes. ${n} g of sweat evaporates, removing 2400 J per gram.`,2400*n,600*n));

  model('carbon-budget','ecology','生态系统碳收支|Ecosystem carbon budget',
    '两类呼吸的碳释放总量（单位）|Combined carbon release from respiration (units)',
    '生态系统净碳摄取（单位）|Net ecosystem carbon uptake (units)',
    '在这个指定边界的模型中，将植物与其他生物呼吸释放相加，再从总光合摄取量中扣除。|Within the stated boundary, add plant and other respiration releases and subtract the total from gross photosynthetic uptake.',
    n=>data(`一个封闭碳账目模型，植物光合作用摄取 ${6*n} 单位碳，植物呼吸释放 ${2*n} 单位，其他生物呼吸释放 ${n} 单位，无其他交换。|A model carbon budget has gross photosynthetic uptake ${6*n} units, plant respiration release ${2*n} units and other respiration release ${n} units, with no other flows.`,3*n,3*n));

  model('cell-signal','physiology','细胞信号与受体|Cell signalling and receptors',
    '有受体组的处理效应（单位）|Treatment effect with receptors (units)',
    '扣除无受体组后，仅与受体存在相关的额外效应（单位）|Extra effect associated with receptor presence, after subtracting the receptor-free effect',
    '先分别比较同一受体状态下有信号和无信号的读数，再比较效应。结果支持受体与响应有关，仍需独立证据确认。|Compare signal and no-signal controls within each receptor condition, then compare the effects. The result supports a role for the receptor and still needs independent evidence.',
    n=>data('虚拟植物细胞的报告信号如下。两组使用同一量表。|The table shows a model reporter response in plant cells. Both rows use the same scale.',
      n+2,n,table('受体状态|Receptor state;无信号分子|No ligand;有信号分子|Ligand present',
        [[pair('保留受体|Present'),5,n+7],[pair('无受体|Absent'),4,6]])));

  model('measurement-ratio','lab','比值与测量不确定度|Ratios and measurement uncertainty',
    '末次读数的最小可能值（mm）|Minimum possible final reading (mm)',
    '长度增长倍数的保守下界（保留三位小数）|Lower bound of the final-to-initial length ratio (to three decimal places)',
    '为使正值比值最小，分子取最小值、分母取最大值。先完整计算，再把结果舍入到题目要求的精度。|For the smallest positive ratio, use the smallest allowed numerator and largest allowed denominator. Compute the ratio before rounding.',
    n=>data(`虚拟幼苗生长前后图像的长度估计为 ${n} mm 与 ${2*n+3} mm，分别有 ±1 mm 和 ±2 mm 的误差界限。按误差界限可各自到达的最不利情况估计。|Two virtual length estimates are ${n} mm and ${2*n+3} mm, with error bounds of ±1 mm and ±2 mm respectively. Treat these as independently attainable worst-case bounds.`,
      2*n+1,(2*n+1)/(n+1)));

  const concepts={
    cells:['结构与功能|Structure and function','叶片里的哪种细胞结构直接参与光合作用？|Which leaf-cell structure directly carries out photosynthesis?',
      '叶绿体|Chloroplast;液泡|Vacuole;细胞壁|Cell wall;细胞核|Nucleus','叶绿体内含捕获光能的色素和光合作用所需成分。|Chloroplasts contain light-capturing pigments and photosynthetic machinery.'],
    molecules:['酶的专一性|Enzyme specificity','为什么能分解淀粉的酶通常不能分解蛋白质？|Why does a starch-digesting enzyme usually not digest proteins?',
      '活性位点与特定底物相互作用|Its active site interacts with particular substrates;蛋白质完全没有化学键|Proteins have no chemical bonds;酶没有分子结构|An enzyme has no molecular structure;分解任何物质都必须消耗该酶|Any breakdown consumes the enzyme','酶的活性位点形状和化学性质使其与某些底物更匹配。|The active site’s shape and chemistry favour particular substrates.'],
    transport:['膜的选择透过性|Selective permeability','隔膜允许水通过，但溶质完全不能通过。隔膜两边有不同浓度的糖水，哪种描述合理？|A membrane passes water but excludes the solute. Sugar solutions have different concentrations. Which description fits?',
      '水可跨膜移动，糖被阻挡|Water can cross and sugar is blocked;只有糖能跨膜|Only sugar can cross;糖水不含水分子|Sugar solution contains no water;两边都不可能发生分子运动|No molecules can move','题设明确给出了膜的选择性，水可以跨膜。|The stated permeability allows water to move across the membrane.'],
    energy:['光在光合作用中的作用|Light in photosynthesis','一棵植物在光照下用二氧化碳和水形成有机物，光主要提供什么？|A plant uses carbon dioxide and water to make organic compounds in light. What chiefly does the light supply?',
      '能量|Energy;有机物的全部碳原子|All of the carbon atoms;水的全部氢原子|All of the hydrogen atoms;形成植物组织的细胞|Whole cells to build the plant','植物吸收光能，利用二氧化碳中的碳构建有机物。|Plants capture light energy and use carbon from carbon dioxide to build organic molecules.'],
    physiology:['心脏与循环|Heart and circulation','运动时肌肉获得更多含氧血液，哪个器官直接推动血液流动？|More oxygenated blood reaches active muscles. Which organ directly drives blood flow?',
      '心脏|Heart;肺|Lungs;胃|Stomach;肾|Kidneys','心脏通过收缩产生压差，推动血液流动。|The heart contracts to create pressure differences that drive circulation.'],
    genetics:['表型与基因型|Phenotype and genotype','一个花色模型中 AA 和 Aa 都开紫花。观察到紫花，能得出什么结论？|In a flower-colour model both AA and Aa are purple. What does a purple flower show?',
      '可能是 AA，也可能是 Aa|It may be AA or Aa;一定是 AA|It is certainly AA;一定是 Aa|It is certainly Aa;一定是 aa|It is certainly aa','完全显性时，两个不同的基因型可具有相同表型。|Under complete dominance different genotypes can have the same phenotype.'],
    expression:['碱基互补|Base pairing','通常的双链 DNA 结构中，胞嘧啶与哪个碱基互补？|Which base ordinarily pairs with cytosine in double-stranded DNA?',
      '鸟嘌呤|Guanine;胸腺嘧啶|Thymine;腺嘌呤|Adenine;尿嘧啶|Uracil','DNA 中的常规配对是 C–G 和 A–T。|The standard DNA base pairs are C–G and A–T.'],
    ecology:['生产者与消费者|Producers and consumers','在青草 → 蝗虫 → 鸟的食物链中，哪个是生产者？|Which is the producer in grass → grasshopper → bird?',
      '青草|Grass;蝗虫|Grasshopper;鸟|Bird;三个都是|All three','青草能通过光合作用合成有机物。后两者通过取食获得能量。|Grass makes organic material by photosynthesis. The animals obtain energy by feeding.'],
    evolution:['证据与分类|Evidence and classification','观察到海豚浮到水面进行肺呼吸，并用乳汁喂幼崽，这最支持哪一分类？|Dolphins breathe air with lungs and nurse their young with milk. Which classification is best supported?',
      '哺乳动物|Mammals;鱼类|Fish;鸟类|Birds;两栖动物|Amphibians','用乳汁喂幼崽是哺乳动物的重要特征。生活在水中本身并不能决定分类。|Nursing with milk characterises mammals. Living in water alone does not determine classification.'],
    lab:['公平对照|Fair comparison','要比较光照是否影响幼苗弯曲，哪种记录最有说服力？|Which comparison best tests whether lighting affects seedling bending?',
      '同种幼苗同温同水量，只改变光照条件|Same species, temperature and water, changing only the lighting;同时改变光照和浇水|Change both light and watering;只记录弯曲最大的一株|Record only the most curved seedling;更换植物种类和年龄|Change plant species and age','尽量控制其他条件，并使用两组观察，才能把变化与被测试的因素联系起来。|Use two sets of observations with other conditions matched to isolate the tested factor.']
  };
  globalThis.EachVeyaBiologyConcepts=Object.fromEntries(Object.entries(concepts).map(([id,item])=>{
    const [title,prompt,choices,why]=item;
    return [id,{title:pair(title),prompt:pair(prompt),why:pair(why),options:choices.split(';').map(pair)}];
  }));

  globalThis.EachVeyaBiologyModels=models;
})();
