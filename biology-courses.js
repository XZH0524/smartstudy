(function () {
  'use strict';
  const {questions,topics,topicsBySubject,bilingual:bi}=globalThis.SmartStudyData;
  const models=globalThis.EachVeyaBiologyModels, concepts=globalThis.EachVeyaBiologyConcepts;
  const area=(id,zh,en,...models)=>({id,label:bi(zh,en),models});
  const domains=[
    area('cells','细胞与显微观察','Cells and microscopy','cell-parts','scale-bar','magnification','surface-area','mitotic-index'),
    area('molecules','生物分子与酶','Biomolecules and enzymes','food-stores','enzyme-rate','enzyme-curve','enzyme-curve','substrate-inference'),
    area('transport','膜运输与水分传输','Membranes and transport','diffusion','osmosis-mass','plant-water','osmosis-crossing','osmosis-crossing'),
    area('energy','光合作用与呼吸','Photosynthesis and respiration','plant-starch','leaf-disc','light-limit','plant-net','respiratory-ratio'),
    area('physiology','生理调节与器官系统','Physiology and coordination','stomata','plant-response','reflex-latency','cardiac-output','ventilation'),
    area('genetics','生殖与遗传','Reproduction and heredity','germination','monohybrid','testcross','dihybrid','chi-square'),
    area('expression','DNA 与基因表达','DNA and gene expression','base-pairs','base-pairs','codons','gene-isoforms','expression-data'),
    area('ecology','生态系统与种群','Ecosystems and populations','quadrat','trophic','carbon-budget','mark-recapture','logistic'),
    area('evolution','分类、变异与演化','Classification, variation and evolution','classification','selection-shift','selection-shift','allele-count','hardy-weinberg'),
    area('lab','实验与数据分析','Experiments and data analysis','sampling-bias','replicate-mean','control-difference','uncertainty','measurement-ratio')
  ];
  for(const domain of domains){
    topics['bio-'+domain.id]=domain.label;
    topicsBySubject.biology.push('bio-'+domain.id);
  }
  const ig=extended=>[
    area('classification','生物分类与组织','Classification and organisation','classification','cell-parts','scale-bar'),
    area('membranes','细胞运输','Movement across cell membranes','diffusion','osmosis-mass',...(extended?['osmosis-crossing']:[])),
    area('enzymes','生物分子、酶与营养','Biomolecules, enzymes and nutrition','food-stores','enzyme-rate',...(extended?['enzyme-curve']:[])),
    area('plant','植物营养与运输','Plant nutrition and transport','plant-starch','leaf-disc','stomata',...(extended?['plant-water','light-limit']:[])),
    area('animals','循环、气体交换及呼吸','Circulation, gas exchange and respiration','cardiac-output','reflex-latency',...(extended?['plant-net']:[])),
    area('coordination','调节与响应','Coordination and response','plant-response','reflex-latency',...(extended?['temperature-control','filtration']:[])),
    area('inheritance','生殖、遗传与变异','Reproduction, inheritance and variation','germination',...(extended?['monohybrid','testcross','base-pairs']:['selection-shift','classification'])),
    area('ecology','有机体与环境','Organisms and their environment','trophic','quadrat','carbon-budget'),
    area('selection','自然选择与人类影响','Natural selection and human influences','selection-shift','carbon-budget','sampling-bias'),
    area('skills','实验技能与数据','Practical and data skills','replicate-mean','control-difference','uncertainty')
  ];
  const ib=(a,b,c,d)=>[
    area('theme-a','A · 统一性与多样性','A · Unity and diversity',...a),
    area('theme-b','B · 形态与功能','B · Form and function',...b),
    area('theme-c','C · 相互作用与依存','C · Interaction and interdependence',...c),
    area('theme-d','D · 延续与变化','D · Continuity and change',...d)
  ];
  const routes=[
    {id:'igcse-0610-core',label:bi('IGCSE 生物 0610 · Core','IGCSE Biology 0610 · Core'),rank:2,papers:[1,3],areas:ig(false)},
    {id:'igcse-0610-extended',label:bi('IGCSE 生物 0610 · Extended','IGCSE Biology 0610 · Extended'),rank:3,papers:[2,4],areas:ig(true)},
    {id:'cam-9700-as',label:bi('剑桥生物 9700 · AS','Cambridge Biology 9700 · AS'),rank:3,papers:[1,2,3],areas:[
      area('cells','细胞结构与分裂','Cell structure and mitosis','magnification','surface-area','mitotic-index'),
      area('molecules','生物分子','Biological molecules','food-stores','base-pairs'),
      area('enzymes','酶与速率','Enzymes and rates','enzyme-rate','enzyme-curve','substrate-inference'),
      area('membranes','膜与物质运输','Membranes and movement','osmosis-crossing','diffusion','osmosis-mass'),
      area('nucleic','核酸与蛋白质合成','Nucleic acids and protein synthesis','base-pairs','codons'),
      area('plant','植物运输','Transport in plants','plant-water','stomata'),
      area('mammals','哺乳动物运输与气体交换','Transport and gas exchange in mammals','cardiac-output','ventilation'),
      area('skills','实验与数据处理','Experimental data and skills','replicate-mean','uncertainty','control-difference')
    ]},
    {id:'cam-9700-a',label:bi('剑桥生物 9700 · A Level','Cambridge Biology 9700 · A Level'),rank:4,papers:[1,2,3,4,5],areas:[
      area('energy','呼吸、光合作用与能量','Respiration, photosynthesis and energy','respiratory-ratio','plant-net','light-limit'),
      area('regulation','内稳态与协调','Homeostasis and coordination','filtration','plant-response','temperature-control','reflex-latency'),
      area('inheritance','遗传、连锁与统计','Inheritance, linkage and statistics','dihybrid','linkage','chi-square'),
      area('selection','选择与演化','Selection and evolution','hardy-weinberg','allele-count','selection-shift'),
      area('biodiversity','多样性与保护','Biodiversity and conservation','quadrat','biodiversity','mark-recapture'),
      area('gene','基因表达与数据','Gene expression and evidence','codons','expression-data','base-pairs'),
      area('cells','细胞、酶与膜','Cells, enzymes and membranes','mitotic-index','substrate-inference','osmosis-crossing'),
      area('skills','实验设计与证据','Experimental design and evidence','control-difference','uncertainty','sampling-bias')
    ]},
    {id:'ib-biology-sl',label:bi('IB DP 生物 · SL','IB DP Biology · SL'),rank:3,areas:ib(
      ['base-pairs','classification','scale-bar','selection-shift'],
      ['surface-area','diffusion','cardiac-output','stomata','osmosis-mass'],
      ['enzyme-rate','plant-net','trophic','quadrat','plant-water','respiratory-ratio'],
      ['codons','monohybrid','mitotic-index','germination','carbon-budget','control-difference'])},
    {id:'ib-biology-hl',label:bi('IB DP 生物 · HL','IB DP Biology · HL'),rank:4,areas:ib(
      ['base-pairs','classification','mitotic-index','hardy-weinberg','allele-count'],
      ['surface-area','osmosis-crossing','ventilation','cardiac-output','plant-water'],
      ['substrate-inference','respiratory-ratio','biodiversity','mark-recapture','plant-net','carbon-budget'],
      ['linkage','dihybrid','chi-square','expression-data','gene-isoforms','filtration'])},
    {id:'ap-biology',label:bi('AP 生物','AP Biology'),rank:4,areas:[
      area('unit1','单元 1 · 生命的化学基础','Unit 1 · Chemistry of life','food-stores','base-pairs'),
      area('unit2','单元 2 · 细胞结构与功能','Unit 2 · Cell structure and function','surface-area','osmosis-crossing','diffusion','magnification'),
      area('unit3','单元 3 · 细胞能量学','Unit 3 · Cellular energetics','enzyme-curve','substrate-inference','plant-net','respiratory-ratio'),
      area('unit4','单元 4 · 细胞通信与细胞周期','Unit 4 · Cell communication and cell cycle','cell-signal','mitotic-index','control-difference'),
      area('unit5','单元 5 · 遗传','Unit 5 · Heredity','dihybrid','linkage','chi-square','testcross'),
      area('unit6','单元 6 · 基因表达与调控','Unit 6 · Gene expression and regulation','expression-data','gene-isoforms','codons'),
      area('unit7','单元 7 · 自然选择','Unit 7 · Natural selection','hardy-weinberg','allele-count','selection-shift'),
      area('unit8','单元 8 · 生态学','Unit 8 · Ecology','logistic','trophic','biodiversity','carbon-budget','quadrat')
    ]}
  ];
  const types=[['choice',30],['fill',40],['data',30]];
  const groups=[1,2,3,4,5].map(rank=>({
    id:'L'+rank,route:'general',rank,areas:domains.map(item=>({...item,models:[item.models[rank-1]]}))
  })).concat(routes.map(route=>({...route,route:route.id})));
  function buildGroup(group,index){
    const bank=[];
    const counts=group.areas.map(()=>0), variants=new Map();
    let remainder=index,choiceIndex=index;
    for(const [format,size] of types){
      const quota=group.areas.map(()=>Math.floor(size/group.areas.length));
      for(let i=0;i<size%group.areas.length;i++) quota[remainder++%group.areas.length]++;
      group.areas.forEach((section,areaIndex)=>{
        for(let i=0;i<quota[areaIndex];i++){
          const slot=counts[areaIndex]++;
          const key=section.models[slot%section.models.length];
          const model=models[key];
          const occurrence=variants.get(key)||0;
          variants.set(key,occurrence+1);
          const n=7+index*14+occurrence;
          const {body,step,answer,table}=model.build(n);
          const topic='bio-'+model.area;
          const q={id:'biology-'+group.id.toLowerCase()+'-'+section.id+'-'+(slot+1),
            subject:'biology',topic,level:'L'+group.rank,biologyGroup:group.id,biologyRoute:group.route,
            biologyArea:section.id,biologyFormat:format,biologyModel:key,biologyParameter:n,
            skill:format==='choice'?'application':'calculation',curriculumRefs:[],focusOnly:true,
            knowledge:{id:'biology/'+topic+'/'+key,label:model.title,difficulty:group.rank,stage:'',foundation:false},
            material:{title:model.title,body,table},
            prompt:bi('求'+model.final.zh+'。','Find the '+model.final.en[0].toLowerCase()+model.final.en.slice(1)+'.'),
            explanation:bi(model.why.zh+' 结果为 '+answer+'。',model.why.en+' The result is '+answer+'.')};
          const concept=group.id==='L1' && slot===0 ? concepts[section.id] : null;
          if(concept){
            const [correct,...wrong]=concept.options;
            q.answer=choiceIndex++%4;
            wrong.splice(q.answer,0,correct);
            q.options=wrong;
            q.prompt=concept.prompt;
            q.explanation=concept.why;
            q.knowledge={...q.knowledge,id:'biology/'+topic+'/concept-'+section.id,label:concept.title};
            q.biologyModel='concept-'+section.id;
            delete q.material;
          }else if(format==='choice'){
            const delta=Number.isInteger(answer)?Math.max(1,Math.round(Math.abs(answer)*.1)):.05;
            const [correct,...wrong]=[...new Set([answer,step,answer+delta,answer+2*delta,answer+3*delta].map(x=>Number(x.toFixed(3))))].slice(0,4).map(value=>bi(String(value),String(value)));
            q.answer=choiceIndex++%4;
            wrong.splice(q.answer,0,correct);
            q.options=wrong;
          }else{
            q.format=format==='data'?'calculation':'fill';
            const field=(label,value)=>({label:bi(label.zh+' □',label.en+' □'),expected:String(value)});
            q.fields=[field(model.final,answer)];
            if(format==='data') q.fields.unshift(field(model.first,step));
          }
          bank.push(q);
        }
      });
    }
    return bank;
  }
  const groupsById=new Map(groups.map((group,index)=>[group.id,buildGroup(group,index)]));
  const bank=[...groupsById.values()].flat();
  questions.push(...bank);
  globalThis.EachVeyaBiology={domains,routes,groupsById,bank};
})();
