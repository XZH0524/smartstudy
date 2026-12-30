(function () {
  'use strict';
  const {questions,bilingual:bi}=globalThis.SmartStudyData;
  const fraction=(a,b)=>a+'/'+b;
  const formats=['choice','fill','steps'];
  const counts=[30,40,30];

  function makeOptions(value, probability, answer){
    const {numerator,denominator}=globalThis.EachVeyaAi.parseNumber(String(value));
    const alternatives=probability
      ? [fraction(numerator,2n*denominator),fraction(numerator+denominator,2n*denominator),fraction(3n*numerator+denominator,4n*denominator)]
      : [-2n,1n,3n].map(delta=>denominator===1n?String(numerator+delta):fraction(numerator+delta*denominator,denominator));
    alternatives.splice(answer,0,String(value));
    return alternatives.map(text=>bi(text,text));
  }

  function build(routes,domains,{prefix,tierKey,formatKey,startLevel,families,isProbability}){
    const banks=new Map();
    for(const [tier,route] of routes.entries()){
      const mix=domains.map(()=>counts.map(count=>Math.floor(count/domains.length)));
      // Spread the extra slots without giving any topic more than one extra item overall.
      let offset=0;
      for(const [format,count] of counts.entries()){
        for(let extra=0;extra<count%domains.length;extra++){
          mix[offset++%domains.length][format]++;
        }
      }
      const bank=[], answerOrder=[2,0,3,1,1,3,0,2];
      let choices=0;
      for(const [domain,[key,topic,label,recipes]] of domains.entries()){
        const difficulty=tier+startLevel;
        const knowledge={id:'math/'+topic+'/'+prefix+'-'+route.id+'/'+key,label,difficulty,stage:'',foundation:false};
        const variants=Array(families).fill(0);
        for(const [index,format] of formats.entries()){
          for(let slot=0;slot<mix[domain][index];slot++){
            const family=(slot+index)%families;
            const variant=++variants[family];
            const built=recipes[families*tier+family](4+variant);
            const q={
              id:'math-'+prefix+'-'+route.id+'-'+key+'-'+(family+1)+'-'+variant,
              subject:'math',topic,level:'L'+difficulty,skill:format==='steps'?'application':'calculation',
              [tierKey]:route.id,[formatKey]:format,focusOnly:true,curriculumRefs:[],knowledge,
              prompt:built.prompt,explanation:built.explanation
            };
            if(format==='choice'){
              q.answer=answerOrder[(choices++ + tier)%answerOrder.length];
              q.options=makeOptions(built.value,isProbability(built,{key,tier,family}),q.answer);
            }else{
              q.format=format==='steps'?'calculation':'fill';
              q.fields=[{label:bi('最终答案 □','Final answer □'),expected:String(built.value)}];
              if(format==='steps'){
                q.fields.unshift({label:bi(built.checkpoint.zh+' □',built.checkpoint.en+' □'),expected:String(built.step)});
              }
            }
            bank.push(q);
          }
        }
      }
      banks.set(route.id,bank);
      questions.push(...bank);
    }
    return banks;
  }
  globalThis.EachVeyaMathTiers={build};
})();
