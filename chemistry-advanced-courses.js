(function () {
  'use strict';
  const {bilingual:bi}=globalThis.SmartStudyData;
  const area=(id,zh,en,...models)=>({id,label:bi(zh,en),models});
  const ib=(matter,bonds,classification,energy,extent,mechanisms)=>[
    area('s1','结构 1 · 微粒与物质的量','Structure 1 · Particles and amount',...matter),
    area('s2','结构 2 · 键合与结构','Structure 2 · Bonding and structure',...bonds),
    area('s3','结构 3 · 物质分类','Structure 3 · Classifying matter',...classification),
    area('r1','反应 1 · 能量与驱动力','Reactivity 1 · Energy and driving forces',...energy),
    area('r2','反应 2 · 速率与反应限度','Reactivity 2 · Rate and extent',...extent),
    area('r3','反应 3 · 反应机理','Reactivity 3 · Reaction mechanisms',...mechanisms)
  ];
  globalThis.EachVeyaChemistryAdvancedRoutes=[
    {
      id:'cam-9701-as',label:bi('剑桥化学 9701 · AS','Cambridge Chemistry 9701 · AS'),rank:3,papers:[1,2,3],
      areas:[
        area('atoms','原子结构与周期趋势','Atomic structure and periodic trends','spectrum','ionisation-pattern','periodic-trend'),
        area('amount','化学计量与气体','Stoichiometry and gases','ideal-gas','hydrate','oxide-formula'),
        area('bonding','键合与物态','Bonding and states of matter','bond-regions','solubility'),
        area('energy','焓变与热化学','Enthalpy and energetics','hess-cycle','calorimetry'),
        area('equilibrium','平衡与反应速率','Equilibrium and reaction rates','kc-ice','rate-tangent','kp'),
        area('inorganic','无机化学与氧化还原','Inorganic chemistry and redox','halogen-silver','ionic-electrons'),
        area('organic','有机反应与光谱','Organic reactions and spectra','alkene-yield','infrared-scale','polymer-chain'),
        area('lab','实验数据与滴定','Practical data and titration','titre-repeat','acid-indicator','serial-dilution')
      ]
    },{
      id:'cam-9701-a',label:bi('剑桥化学 9701 · A Level','Cambridge Chemistry 9701 · A Level'),rank:4,papers:[1,2,3,4,5],
      areas:[
        area('energy','晶格焓、熵与自由能','Lattice enthalpy, entropy and Gibbs energy','born-haber','gibbs','hess-cycle'),
        area('electro','电化学与氧化还原','Electrochemistry and redox','cell-potential','faraday','redox-titration'),
        area('equilibrium','平衡、缓冲与溶度积','Equilibrium, buffers and solubility product','buffer','weak-ka','ksp','kp'),
        area('kinetics','速率方程与反应机理','Rate equations and mechanisms','initial-rate','half-life-rate','sn-rate'),
        area('transition','过渡元素与配合物','Transition elements and complexes','iron-ligand','redox-titration'),
        area('organic','有机转化与聚合物','Organic transformations and polymers','sn-rate','alkene-yield','polymer-chain'),
        area('analysis','光谱与结构分析','Spectra and structural analysis','nmr','infrared-scale'),
        area('lab','实验设计与定量分析','Experimental analysis','titre-repeat','serial-dilution','solution-calibration')
      ]
    },{
      id:'ib-chemistry-sl',label:bi('IB DP 化学 · SL','IB DP Chemistry · SL'),rank:3,
      areas:ib(['spectrum','hydrate','ideal-gas'],['bond-regions','solute-mass','solubility'],
        ['periodic-trend','ionisation-pattern','alkene-yield'],['calorimetry','hess-cycle'],
        ['kc-ice','rate-tangent','reaction-quotient'],['acid-indicator','ionic-electrons','halogen-silver'])
    },{
      id:'ib-chemistry-hl',label:bi('IB DP 化学 · HL','IB DP Chemistry · HL'),rank:4,
      areas:ib(['spectrum','gas-mixture','ideal-gas'],['lewis','bond-regions','lattice-trend'],
        ['ionisation-pattern','infrared-scale','nmr'],['gibbs','born-haber','thermo-equilibrium'],
        ['initial-rate','arrhenius','reaction-quotient'],['buffer','cell-potential','faraday','sn-rate'])
    },{
      id:'ap-chemistry',label:bi('AP 化学','AP Chemistry'),rank:4,
      areas:[
        area('unit1','单元 1 · 原子结构与性质','Unit 1 · Atomic structure and properties','spectrum','periodic-trend','hydrate'),
        area('unit2','单元 2 · 分子与离子结构','Unit 2 · Molecular and ionic structure','lewis','bond-regions','lattice-trend'),
        area('unit3','单元 3 · 分子间作用与物质性质','Unit 3 · Intermolecular forces and properties','ideal-gas','gas-mixture','solution-calibration','solute-mass','solubility'),
        area('unit4','单元 4 · 化学反应','Unit 4 · Chemical reactions','ionic-electrons','acid-indicator','redox-titration'),
        area('unit5','单元 5 · 反应动力学','Unit 5 · Kinetics','initial-rate','rate-tangent','half-life-rate'),
        area('unit6','单元 6 · 热化学','Unit 6 · Thermochemistry','calorimetry','hess-cycle'),
        area('unit7','单元 7 · 平衡','Unit 7 · Equilibrium','reaction-quotient','kc-ice','kp','ksp'),
        area('unit8','单元 8 · 酸与碱','Unit 8 · Acids and bases','buffer','weak-ka','acid-indicator'),
        area('unit9','单元 9 · 热力学与电化学','Unit 9 · Thermodynamics and electrochemistry','gibbs','thermo-equilibrium','cell-potential','faraday')
      ]
    }
  ];
})();
