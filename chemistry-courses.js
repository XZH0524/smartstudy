(function () {
  'use strict';
  const { questions, topics, topicsBySubject, bilingual: bi } = globalThis.SmartStudyData;
  const models = globalThis.EachVeyaChemistryModels;
  const domains = [
    ['states','物态与微粒','States of matter'],
    ['atoms-bonds','原子、元素与化合物','Atoms, elements and compounds'],
    ['stoichiometry','化学式与定量关系','Stoichiometry'],
    ['electrochemistry','电化学','Electrochemistry'],
    ['energetics','反应能量','Chemical energetics'],
    ['reaction-rates','化学反应与速率','Chemical reactions and rates'],
    ['acid-base','酸、碱与盐','Acids, bases and salts'],
    ['periodic','元素周期表','The Periodic Table'],
    ['metals','金属与材料','Metals'],
    ['environment','环境化学','Environmental chemistry'],
    ['organic','有机化学','Organic chemistry'],
    ['experimental','实验方法与数据','Experimental techniques and data']
  ].map(([id,zh,en]) => ({id:'chem-'+id,label:bi(zh,en)}));

  const routes = [
    {id:'igcse-0620-core',label:bi('IGCSE 化学 0620 · Core','IGCSE Chemistry 0620 · Core'),papers:[1,3]},
    {id:'igcse-0620-extended',label:bi('IGCSE 化学 0620 · Extended','IGCSE Chemistry 0620 · Extended'),papers:[2,4]}
  ];
  const advancedRoutes=globalThis.EachVeyaChemistryAdvancedRoutes;
  const advancedModels=globalThis.EachVeyaChemistryAdvancedModels;
  // Each list contains only model ranks aligned to the selected syllabus tier.
  const extendedRanks = [[2,3,4],[1,3,4],[2,3,4],[2,3,4],[2,3,4],[2,3,4],
    [2,3,4],[2,3,4],[2,3,4],[2,3,4],[2,3,4],[1,2,3]];
  const groups = [1,2,3,4,5].map(rank=>({id:'L'+rank,route:'general',rank})).concat(
    routes.map(({id})=>({id,route:id})));
  const distribution = [['choice',30],['fill',40],['data',30]];
  const concept = globalThis.EachVeyaChemistryConcepts;
  for(const {id,label} of domains){
    topics[id]=label;
    topicsBySubject.chemistry.push(id);
  }

  function optionsFor({answer,step}) {
    const delta = Math.abs(answer)>=10 ? Math.max(1,Math.floor(Math.abs(answer)/4)) : answer % 1 === 0 ? 1 : .1;
    const values = new Set([answer,step,answer+delta,answer+2*delta,answer+3*delta].map(value=>Number(value.toFixed(4))));
    if(answer>=0 && !values.has(0) && answer>delta) values.add(answer-delta);
    return [...values].slice(0,4).map(value=>bi(String(value),String(value)));
  }

  function applyContent(q,entry,conceptItem,choiceIndex) {
    const format=q.chemistryFormat;
    if(conceptItem){
      q.prompt=conceptItem.prompt;
      q.explanation=conceptItem.explanation;
    }else{
      const ask=entry.goalLabel;
      q.material={title:entry.label,body:entry.context,table:entry.table};
      q.prompt=bi('求'+ask.zh+'。','Find the '+ask.en[0].toLowerCase()+ask.en.slice(1)+'.');
      q.explanation=bi(entry.method.zh+' 结果为 '+entry.answer+'。',entry.method.en+' The result is '+entry.answer+'.');
    }
    if(format==='choice'){
      const [correct,...wrong]=conceptItem?.options || optionsFor(entry);
      q.answer=choiceIndex%4;
      wrong.splice(q.answer,0,correct);
      q.options=wrong;
    }else{
      q.format=format==='data'?'calculation':'fill';
      const field=(label,value)=>({label:bi(label.zh+' □',label.en+' □'),expected:String(value)});
      q.fields=[field(entry.goalLabel,entry.answer)];
      if(format==='data') q.fields.unshift(field(entry.stepLabel,entry.step));
    }
  }

  function buildBank(group,groupIndex) {
    const bank=[];
    const core=group.route===routes[0].id;
    const extended=group.route===routes[1].id;
    let remainder=groupIndex, choice=groupIndex;
    const variantByDomain=domains.map(()=>0);
    for(const [format,total] of distribution){
      const quota=domains.map(()=>Math.floor(total/domains.length));
      for(let i=0;i<total%domains.length;i++) quota[remainder++%domains.length]++;
      domains.forEach(({id:topic},area)=>{
        for(let k=0;k<quota[area];k++){
          const slot=variantByDomain[area]++;
          const modelRank=group.rank || (core?1+slot%2:extendedRanks[area][slot%3]);
          const parameter=7+slot+(core?11:extended?22:0);
          const entry=models[area](parameter)[modelRank-1];
          const conceptItem=format==='choice' && k===0 && (group.rank===2 || core || extended)
            ? concept[area][core?1:extended?2:0] : null;
          const id='chemistry-'+group.id.toLowerCase()+'-'+topic.slice(5)+'-'+(slot+1);
          const level=group.rank || (core?modelRank+1:Math.max(3,modelRank));
          const knowledgeKey=conceptItem?.id || entry.id;
          const label=conceptItem?.label || entry.label;
          const q={id,subject:'chemistry',topic,level:'L'+level,chemistryRoute:group.route,
            chemistryGroup:group.id,chemistryFormat:format,chemistryModel:knowledgeKey,
            chemistryParameter:parameter,skill:format==='choice'?'application':'calculation',
            curriculumRefs:[],focusOnly:true,
            knowledge:{id:'chemistry/'+topic+'/'+knowledgeKey,label,difficulty:level,stage:'',foundation:false}};
          applyContent(q,entry,conceptItem,choice);
          if(format==='choice') choice++;
          bank.push(q);
        }
      });
    }
    return bank;
  }

  function buildAdvancedBank(route,routeIndex) {
    const bank=[];
    let remainder=routeIndex, choice=routeIndex;
    const slots=route.areas.map(()=>0);
    const variants=new Map();
    for(const [format,total] of distribution){
      const quota=route.areas.map(()=>Math.floor(total/route.areas.length));
      for(let i=0;i<total%route.areas.length;i++) quota[remainder++%route.areas.length]++;
      route.areas.forEach((area,index)=>{
        for(let k=0;k<quota[index];k++){
          const slot=slots[index]++;
          const key=area.models[slot%area.models.length];
          const model=advancedModels[key];
          const variant=variants.get(key)||0;
          variants.set(key,variant+1);
          const parameter=7+16*routeIndex+variant;
          const entry=model.build(parameter);
          const {topic,label}=model;
          const id='chemistry-'+route.id+'-'+area.id+'-'+(slot+1);
          const q={id,subject:'chemistry',topic,level:'L'+route.rank,
            chemistryRoute:route.id,chemistryGroup:route.id,chemistryArea:area.id,
            chemistryFormat:format,chemistryModel:key,chemistryParameter:parameter,
            skill:format==='choice'?'application':'calculation',focusOnly:true,curriculumRefs:[],
            knowledge:{id:'chemistry/'+topic+'/'+key,label,difficulty:route.rank,stage:'',foundation:false}};
          applyContent(q,entry,null,choice);
          if(format==='choice') choice++;
          bank.push(q);
        }
      });
    }
    return bank;
  }

  const groupsById=new Map(groups.map((group,index)=>[group.id,buildBank(group,index)]));
  for(const [index,route] of advancedRoutes.entries()) groupsById.set(route.id,buildAdvancedBank(route,index));

  const bank=[...groupsById.values()].flat();
  questions.push(...bank);
  globalThis.EachVeyaChemistry={domains,routes:[...routes,...advancedRoutes],groupsById,bank};
})();
