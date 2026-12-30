(function () {
  'use strict';
  const {questions,bilingual:bi}=globalThis.SmartStudyData;
  const models=globalThis.EachVeyaPhysicsCourseModels;
  const topics={
    motion:'motion-forces',thermal:'energy-thermal',waves:'waves-light',
    electric:'electric-magnetic',nuclear:'nuclear-physics',space:'space-physics',matter:'matter-pressure'
  };
  const area=(id,topic,zh,en,...models)=>({id,topic:topics[topic],label:bi(zh,en),models});
  const route=(id,zh,en,rank,areas,papers,examNote)=>({id,label:bi(zh,en),rank,areas,papers,examNote});
  const motion=area('kinematics','motion','运动学','Kinematics','constant-acceleration','acceleration-integral');
  const forces=area('dynamics','motion','力与平动','Force and translational dynamics','horizontal-friction','drag-law');
  const energy=area('energy','motion','功、能与功率','Work, energy and power','efficiency-ramp');
  const momentum=area('momentum','motion','线动量','Linear momentum','momentum-bounce');
  const rotation=area('rotation','motion','力矩与转动','Torque and rotational dynamics','torque-balance','rotating-masses');
  const ang=area('angular-momentum','motion','转动能与角动量','Rotational energy and angular momentum','angular-momentum');
  const oscillations=area('oscillations','waves','振动','Oscillations','spring-energy');
  const fields=area('field-potential','electric','电荷、电场与电势','Charge, field and potential','potential-uniform');
  const circuits=area('circuits','electric','电路与电容','Circuits and capacitors','parallel-circuit','voltage-divider','capacitor-store');
  const magnet=area('magnetic-induction','electric','磁场与电磁感应','Magnetism and induction','magnetic-radius','flux-induction');
  const ibA=(...recipes)=>area('ib-a','motion','A · 空间、时间与运动','A · Space, time and motion',...recipes);
  const ibB=(...recipes)=>area('ib-b','thermal','B · 物质的微粒性质','B · Particulate nature of matter',...recipes);
  const ibC=(...recipes)=>area('ib-c','waves','C · 波的行为','C · Wave behaviour',...recipes);
  const ibD=(...recipes)=>area('ib-d','electric','D · 场','D · Fields',...recipes);
  const ibE=(...recipes)=>area('ib-e','nuclear','E · 核与量子物理','E · Nuclear and quantum physics',...recipes);

  const routes=[
    route('cam-9702-as','剑桥物理 9702 · AS','Cambridge Physics 9702 · AS',3,[
      area('measure','motion','测量与实验数据','Measurement and practical data','alternating-fit','uncertainty-length'),
      area('forces-motion','motion','运动与动力学','Kinematics and dynamics','constant-acceleration','momentum-bounce'),
      area('energy-equilibrium','motion','力矩、做功与能量','Moments, work and energy','torque-balance','efficiency-ramp'),
      area('materials','matter','密度与材料形变','Density and deformation','elastic-wire','fluid-height'),
      area('waves','waves','波、叠加与干涉','Waves, superposition and interference','standing-air','double-slit'),
      area('electric','electric','电学与直流电路','Electricity and DC circuits','parallel-circuit','voltage-divider'),
      area('particles','nuclear','原子核与粒子','Nuclei and particles','particle-charge','quark-charge')
    ],[1,2,3]),
    route('cam-9702-a','剑桥物理 9702 · A Level','Cambridge Physics 9702 · A Level',4,[
      area('mechanics-gravity','motion','力学与引力场','Mechanics and gravitational fields','momentum-bounce','gravitational-orbit','field-grav-energy'),
      area('thermal','thermal','热学、气体与热力学','Thermal physics, gases and thermodynamics','heat-budget','gas-law','first-law'),
      area('oscillations','waves','振动与波','Oscillations and waves','spring-energy','oscillator-derivative','double-slit'),
      area('fields-caps','electric','电场、电势与电容','Electric fields, potential and capacitors','potential-uniform','capacitor-store','rc-discharge'),
      area('mag-ac','electric','磁场、感应与交流','Magnetism, induction and alternating current','magnetic-radius','flux-induction','ac-rms'),
      area('quantum-nuclear','nuclear','量子与核物理','Quantum and nuclear physics','photoelectric','decay-time','binding-energy'),
      area('medical-astro','space','医学物理与天体物理','Medical physics and astronomy','ultrasound-delay','xray-attenuation','stellar-flux'),
      area('practical','motion','实验数据与不确定度','Practical data and uncertainty','uncertainty-length','alternating-fit')
    ],[1,2,3,4,5]),
    route('ib-physics-sl','IB 物理 · SL','IB Physics · SL',3,[
      ibA('constant-acceleration','momentum-bounce','efficiency-ramp'),
      ibB('heat-budget','gas-law','thermal-radiation','parallel-circuit'),
      ibC('spring-energy','standing-air','double-slit','doppler-source'),
      ibD('gravitational-orbit','potential-uniform','magnetic-radius'),
      ibE('line-spectrum','decay-time','binding-energy','stellar-flux')
    ],null,bi('按 IB 五个主题整理，含实测数据解读。','Organised by the five IB themes, with data interpretation.')),
    route('ib-physics-hl','IB 物理 · HL','IB Physics · HL',4,[
      ibA('rotating-masses','angular-momentum','relative-time','momentum-bounce'),
      ibB('first-law','thermal-pressure','gas-law','voltage-divider'),
      ibC('oscillator-derivative','double-slit','doppler-source','wave-beats'),
      ibD('field-grav-energy','magnetic-radius','variable-flux','flux-induction'),
      ibE('photoelectric','de-broglie','decay-time','stellar-flux')
    ],null,bi('含 HL 专题，例如相对论和电磁感应。','Includes HL topics such as relativity and induction.')),
    route('ap-physics-1','AP Physics 1 · 代数','AP Physics 1 · Algebra-based',3,[
      {...motion,models:['constant-acceleration']},forces,energy,momentum,rotation,ang,oscillations,
      area('fluids','matter','流体','Fluids','fluid-height')
    ],null,bi('按 Physics 1 的八个单元整理，使用代数。','Covers the eight Physics 1 units through algebra.')),
    route('ap-physics-2','AP Physics 2 · 代数','AP Physics 2 · Algebra-based',4,[
      area('thermal','thermal','热力学','Thermodynamics','first-law','thermal-pressure','gas-law'),
      fields,circuits,magnet,
      area('optics','waves','几何光学','Geometric optics','lens-image'),
      area('waves','waves','波、声音与物理光学','Waves, sound and physical optics','standing-air','doppler-source','double-slit'),
      area('modern','nuclear','现代物理','Modern physics','photoelectric','line-spectrum','decay-time')
    ],null,bi('按 Physics 2 的七个单元整理，使用代数。','Covers the seven Physics 2 units through algebra.')),
    route('ap-physics-c-mech','AP Physics C · 力学','AP Physics C · Mechanics',4,[
      area('kinematics','motion','运动学','Kinematics','kinematics-derivative','acceleration-integral'),
      area('dynamics','motion','力与平动','Force and translational dynamics','drag-law','horizontal-friction'),
      area('energy','motion','功、能与功率','Work, energy and power','variable-work'),
      area('momentum','motion','线动量','Linear momentum','force-impulse','momentum-bounce'),
      area('rotation','motion','力矩与转动','Torque and rotational dynamics','rod-inertia','rotating-masses'),
      area('angular-momentum','motion','转动能与角动量','Rotational energy and angular momentum','axial-torque','angular-momentum'),
      area('oscillations','waves','振动','Oscillations','oscillator-derivative','spring-energy')
    ],null,bi('力学独立考试，含求导、积分和转动。','Separate mechanics exam with differentiation, integration and rotation.')),
    route('ap-physics-c-em','AP Physics C · 电与磁','AP Physics C · Electricity and Magnetism',4,[
      area('gauss','electric','电荷、电场与高斯定律','Charge, field and Gauss’s law','gauss-sphere'),
      area('potential','electric','电势','Electric potential','potential-integral','potential-uniform'),
      area('capacitors','electric','导体与电容','Conductors and capacitors','capacitor-store'),
      area('circuits','electric','电路','Electric circuits','rc-discharge','voltage-divider'),
      area('magnetism','electric','磁场与磁力','Magnetic fields and forces','ampere-loop','magnetic-radius'),
      area('induction','electric','电磁感应','Electromagnetic induction','variable-flux','flux-induction')
    ],null,bi('电与磁独立考试，含高斯定律、电场积分与感应。','Separate electricity and magnetism exam with Gauss’s law, field integrals and induction.'))
  ];

  const formats=['choice','fill','data'];
  const totals=[30,40,30];
  const optionsOrder=[1,3,0,2,2,0,3,1];

  function allocation(size){
    const result=Array.from({length:size},()=>totals.map(total=>Math.floor(total/size)));
    let index=0;
    totals.forEach((total,format)=>{
      for(let i=0;i<total%size;i++) result[index++%size][format]++;
    });
    return result;
  }

  const banks=new Map(routes.map((course,courseIndex)=>{
    const bank=[];
    let choiceIndex=0;
    const mix=allocation(course.areas.length);
    course.areas.forEach(({id,topic,models:keys},areaIndex)=>{
      const variants=Array(keys.length).fill(0);
      formats.forEach((format,formatIndex)=>{
        for(let slot=0;slot<mix[areaIndex][formatIndex];slot++){
          const family=(slot+formatIndex)%keys.length;
          const key=keys[family];
          const model=models[key];
          const variant=++variants[family];
          // Distinct parameter ranges keep shared physics concepts from creating identical course exercises.
          const parameter=4+16*courseIndex+variant;
          const material=model.build(parameter);
          const difficulty=Math.min(5,course.rank-1+(variant+formatIndex)%3);
          const questionId='physics-'+course.id+'-'+id+'-'+key+'-'+variant;
          const q={
            id:questionId,subject:'physics',topic,level:'L'+difficulty,
            skill:format==='choice'?'application':'calculation',physicsCourse:course.id,physicsArea:id,
            physicsFormat:format,focusOnly:true,curriculumRefs:[],
            schoolSet:questionId,knowledge:{id:'physics/'+topic+'/'+course.id+'/'+id+'/'+key,
              label:model.label,difficulty,stage:'',foundation:false},
            material:{title:model.label,body:material.body,table:material.table},
            prompt:format==='choice'?material.concept:material.ask,
            explanation:material.explanation
          };
          if(format==='choice'){
            const [correct,...wrong]=material.options;
            q.answer=optionsOrder[(choiceIndex++ +courseIndex)%optionsOrder.length];
            wrong.splice(q.answer,0,correct);
            q.options=wrong;
          }else{
            q.format=format==='data'?'calculation':'fill';
            q.fields=[{label:bi('最终答案 □','Final answer □'),expected:String(material.answer)}];
            if(format==='data'){
              q.fields.unshift({label:bi(material.checkpoint.zh+' □',material.checkpoint.en+' □'),expected:String(material.step)});
            }
          }
          bank.push(q);
        }
      });
    });
    questions.push(...bank);
    return [course.id,bank];
  }));
  globalThis.EachVeyaPhysicsCourses={routes,banks};
})();
