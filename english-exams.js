(function () {
  'use strict';
  const sources=[globalThis.EachVeyaEnglishIB,globalThis.EachVeyaEnglish9093];
  const routes=sources.flatMap(source=>source.routes);
  const banks=Object.assign({},...sources.map(source=>source.banks));
  const labels={
    reading:['阅读','Reading'],listening:['听力','Listening'],writing:['写作','Writing'],speaking:['口语','Speaking'],
    p1:['Paper 1 阅读与文本分析','Paper 1 Reading and text analysis'],
    p2:['Paper 2 写作','Paper 2 Writing'],
    p3:['Paper 3 语言分析','Paper 3 Language analysis'],
    p4:['Paper 4 语言专题','Paper 4 Language topics']
  };
  const objective=task=>Boolean(task.options || task.answers);
  const normalize=value=>String(value??'').normalize('NFKC').toLowerCase()
    .replace(/[’‘]/g,"'").trim().replace(/[.!?。！？]+$/u,'').trim().replace(/\s+/g,' ');
  const wordCount=value=>(String(value).match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[]).length;

  function mark(task,value){
    if(task.options){
      if(value===null || !/^[0-3]$/.test(String(value))) return null;
      const choice=Number(value);
      return choice<task.options.length?{choice,correct:choice===task.answer}:null;
    }
    if(task.answers){
      const response=normalize(value);
      if(!response || response.length>100) return null;
      return {correct:task.answers.some(answer=>normalize(answer)===response)};
    }
    return null;
  }

  function nextGroup(groups,record){
    const incomplete=groups.filter(group=>group.tasks.some(task=>!record(task.id)));
    const skillCount=skill=>groups.filter(group=>group.skill===skill)
      .reduce((count,group)=>count+group.tasks.filter(task=>record(task.id)).length,0);
    return incomplete.sort((a,b)=>skillCount(a.skill)-skillCount(b.skill))[0];
  }

  function setup(main,escapeHtml,getLanguage,getOwner,storagePrefix){
    const memory=new Map(), drafts=new Map();
    let current=null,timer=0;
    const tr=(zh,en)=>getLanguage()==='zh'?zh:en;
    const heading=title=>`<div class="page-heading"><h1>${escapeHtml(title)}</h1></div>`;
    const label=skill=>tr(...labels[skill]);
    const href=(route,group,index)=>'#english-exams/'+route.id+(group?'/'+group.id:'')+(index===undefined?'':'/'+index);
    const btn=(text,url,variant='secondary')=>`<a class="button ${variant}" href="${url}">${escapeHtml(text)}</a>`;
    const storageKey=id=>storagePrefix+'.english-exams.v1.'+getOwner()+'.'+id;
    const checked=record=>record?.done===true || typeof record?.correct==='boolean';
    const record=id=>{
      const key=storageKey(id);
      try{
        const persisted=JSON.parse(localStorage.getItem(key));
        if(checked(persisted)) return persisted;
      }catch(_){}
      return memory.get(key);
    };
    const remember=(id,value)=>{
      const key=storageKey(id);
      memory.set(key,value);
      try{localStorage.setItem(key,JSON.stringify(value));}catch(_){}
    };
    const nextTask=group=>{
      const i=group.tasks.findIndex(task=>!record(task.id));
      return i<0?0:i;
    };
    const progress=(groups,skill)=>groups.filter(group=>!skill||group.skill===skill)
      .flatMap(group=>group.tasks).filter(task=>record(task.id)).length;

    function overview(route){
      const groups=banks[route.id],next=nextGroup(groups,record);
      const total=groups.reduce((count,g)=>count+g.tasks.length,0);
      const completed=progress(groups);
      const other=routes.find(item=>item!==route && item.id.startsWith(route.id.startsWith('ib-b-')?'ib-b-':'cam-9093-'));
      return heading(route.title)+`<section class="panel exam-panel">
        <div class="exam-actions">${btn(other.title,href(other))} <a class="exam-level-link" href="#english-exams">${tr('全部层级','All course levels')}</a></div>
        <p>${tr('已完成','Completed')} <strong>${completed} / ${total}</strong></p>
        <div class="exam-skills">${route.skills.map(skill=>{
          const count=groups.filter(g=>g.skill===skill).reduce((n,g)=>n+g.tasks.length,0);
          return `<div><strong>${label(skill)}</strong><span>${progress(groups,skill)} / ${count}</span></div>`;
        }).join('')}</div>
        <p class="field-help">${route.id.startsWith('ib-b-')
          ? tr('听读题自动评分。写作和口语提供示范与自评要点。','Reading and listening answers are marked automatically. Writing and speaking offer models and self-review.')
          : tr('阅读、写作与语言专题采用开放作答，配有示范思路和自评要点。','Reading, writing and language topics use open responses with model approaches and self-review.')}
          ${tr('练习进度存在此浏览器，作答内容不上传。','Progress stays in this browser. Responses are not uploaded.')}</p>
        <div class="exam-actions">${next?btn(tr('开始或继续练习','Start or continue'),href(route,next,nextTask(next)),''):''}
          ${btn(tr('返回英语练习','Back to English practice'),'#practice')}</div>
        <details class="study-details"><summary>${tr('全部练习材料','All practice sets')}</summary>
          <ul>${groups.map(group=>`<li><a href="${href(route,group,nextTask(group))}">${escapeHtml(group.title)} · ${label(group.skill)}</a> · ${group.tasks.filter(task=>record(task.id)).length}/${group.tasks.length}</li>`).join('')}</ul>
        </details>
      </section>`;
    }

    function stimulus(group){
      if(group.audio){
        const complete=group.tasks.every(task=>record(task.id));
        return `<section class="exam-stimulus">
          <p lang="en">Listen to the recording, then answer the questions.</p>
          <audio controls preload="metadata" src="${group.audio}"></audio>
          <p id="exam-audio-error" class="inline-error" hidden>${tr('录音无法播放。可以返回选择其他练习。','The audio could not play. You can return to choose another exercise.')}</p>
          ${complete?`<details><summary>${tr('查看听力原文','Show transcript')}</summary><p lang="en">${escapeHtml(group.body)}</p></details>`:''}
        </section>`;
      }
      if(group.visual) return `<figure class="exam-stimulus" lang="en">
        <figcaption>${escapeHtml(group.theme.name)} · Visual stimulus</figcaption>
        ${group.visual.labels.map((name,i)=>`<div class="exam-bar"><span>${escapeHtml(name)}</span><meter value="${group.visual.counts[i]}" min="0" max="${Math.max(...group.visual.counts)}"></meter><strong>${group.visual.counts[i]}</strong></div>`).join('')}
      </figure>`;
      return group.body?`<section class="exam-stimulus" lang="en"><p>${escapeHtml(group.body)}</p></section>`:'';
    }

    function markedTask(task,index){
      const result=record(task.id);
      return `<form class="exam-task" data-exam-mark="${task.id}">
        <fieldset lang="en"><legend>${index+1}. ${escapeHtml(task.prompt)}</legend>
        ${task.options?task.options.map((option,i)=>`<label class="exam-option"><input type="radio" name="response" value="${i}" required
          ${i===result?.choice?'checked':''} ${result?'disabled':''}> <span>${escapeHtml(option)}</span></label>`).join('')
          :result?'':`<label class="sr-only" for="${task.id}-input">Your answer</label><input id="${task.id}-input" name="response" class="exam-input" maxlength="100" required placeholder="Your answer">`}
        </fieldset>
        ${result?`<p class="exam-feedback" tabindex="-1">${result.correct?tr('正确','Correct'):tr('再看一下参考答案','Review the reference answer')}
          · <span lang="en">${escapeHtml(task.options?.[task.answer]||task.answers[0])}</span></p>`
          :`<button class="button secondary" type="submit">${tr('检查答案','Check answer')}</button>`}
        <p class="inline-error" role="alert" hidden>${tr('请输入有效的答案。','Enter a valid answer.')}</p>
      </form>`;
    }

    function openTask(task){
      const saved=record(task.id),draft=drafts.get(storageKey(task.id))||'';
      const speak=task.skill==='speaking',count=wordCount(draft);
      return `<form class="exam-task" data-exam-open="${task.id}">
        <h2 lang="en" id="exam-task-title">${escapeHtml(task.prompt)}</h2>
        ${speak?`<p lang="en"><strong>Follow-up</strong> ${escapeHtml(task.followup)}</p>
          <div class="exam-actions"><button type="button" class="button secondary" data-exam-timer>${tr('开始两分钟口述','Start a two-minute response')}</button>
          <span id="exam-timer" role="timer">2:00</span></div>`
          :`<p lang="en">Practice target: ${task.target[0]}–${task.target[1]} words.</p>`}
        <label for="exam-draft">${speak?tr('口述提纲（可选）','Speaking notes (optional)'):tr('写下你的作答','Write your response')}</label>
        <textarea id="exam-draft" lang="en" name="response" maxlength="7500" rows="${speak?3:8}" ${speak||saved?'':'required'}>${escapeHtml(draft)}</textarea>
        ${speak?'':`<output id="exam-word-count" for="exam-draft">${count} ${tr('词','words')}</output>`}
        ${saved?`<div class="exam-feedback" tabindex="-1"><h3>${tr('自评要点与示范','Self-review and model guidance')}</h3>
          <p>${tr('比较你的作答和下面的要点。此题没有自动评分。','Compare your response against the points below. This task has no automatic grade.')}</p>
          <ul lang="en">${task.checklist.map(point=>`<li>${escapeHtml(point)}</li>`).join('')}</ul>
          <p lang="en">${escapeHtml(task.model)}</p></div>`
          :`<button class="button" type="submit">${speak?tr('完成口述并查看要点','Finish speaking and view guidance'):tr('完成作答并查看要点','Finish response and view guidance')}</button>`}
        <p class="inline-error" role="alert" hidden>${tr('请先写下你的作答。','Write your response first.')}</p>
      </form>`;
    }

    function exercise(route,group,index){
      const next=nextGroup(banks[route.id],record);
      const task=group.tasks[index],auto=objective(task);
      const following=index+1<group.tasks.length?href(route,group,index+1):next?href(route,next,nextTask(next)):href(route);
      return heading(group.title)+`<section class="panel exam-panel">
        <p><strong>${escapeHtml(route.title)}</strong> · ${label(group.skill)}${auto?'':' · '+(index+1)+' / '+group.tasks.length}</p>
        ${stimulus(group)}
        ${auto?group.tasks.map(markedTask).join(''):openTask(task)}
        <div class="exam-actions">
          ${btn(tr('返回方向总览','Back to course'),href(route))}
          ${!auto && index>0?btn(tr('上一项','Previous item'),href(route,group,index-1)):''}
          ${auto?next&&next!==group?btn(tr('继续练习','Continue practice'),href(route,next,nextTask(next)),''):''
            :btn(tr('下一项','Next item'),following,'')}
        </div>
      </section>`;
    }

    function render(){
      window.clearInterval(timer);
      const [,routeId,groupId,indexText]=location.hash.slice(1).split('/');
      const route=routes.find(item=>item.id===routeId);
      current=null;
      if(!route){
        main.innerHTML=heading(tr('英语国际课程','International English courses'))+`<section class="panel exam-panel"><div class="exam-actions">
          ${routes.map(route=>btn(route.title,href(route))).join('')}</div></section>`;
        return;
      }
      const group=banks[route.id].find(item=>item.id===groupId);
      const parsed=Number(indexText);
      const index=group?(Number.isInteger(parsed)&&parsed>=0&&parsed<group.tasks.length?parsed:nextTask(group)):0;
      current=group?{group,index,owner:getOwner()}:null;
      main.innerHTML=group?exercise(route,group,index):overview(route);
      const audio=main.querySelector('audio');
      audio?.addEventListener('error',()=>{main.querySelector('#exam-audio-error').hidden=false;});
    }

    function refresh(taskId){
      const audio=main.querySelector('audio');
      const position=audio?.currentTime||0;
      render();
      const replacement=main.querySelector('audio');
      if(replacement && position>0){
        const seek=()=>{if(Number.isFinite(replacement.duration)) replacement.currentTime=Math.min(position,replacement.duration);};
        if(replacement.readyState) seek();
        else replacement.addEventListener('loadedmetadata',seek,{once:true});
      }
      main.querySelector(`[data-exam-mark="${taskId}"] .exam-feedback, [data-exam-open="${taskId}"] .exam-feedback`)?.focus();
    }

    main.addEventListener('input',event=>{
      if(event.target.id!=='exam-draft'||!current||current.owner!==getOwner()) return;
      const task=current.group.tasks[current.index];
      drafts.set(storageKey(task.id),event.target.value);
      const output=main.querySelector('#exam-word-count');
      if(output) output.textContent=wordCount(event.target.value)+' '+tr('词','words');
    });
    main.addEventListener('submit',event=>{
      const {examMark,examOpen}=event.target.dataset;
      if(!examMark&&!examOpen) return;
      event.preventDefault();
      if(!current||current.owner!==getOwner()) return;
      const task=current.group.tasks.find(task=>task.id===(examMark||examOpen));
      if(!task||record(task.id)) return;
      const response=new FormData(event.target).get('response');
      const result=examMark?mark(task,response):(task.skill==='speaking'||wordCount(response)>0?{done:true}:null);
      if(!result){
        event.target.querySelector('.inline-error').hidden=false;
        return;
      }
      if(examOpen) drafts.set(storageKey(task.id),String(response??''));
      remember(task.id,result);
      refresh(task.id);
    });
    main.addEventListener('click',event=>{
      const button=event.target.closest('[data-exam-timer]');
      if(!button) return;
      button.disabled=true;
      const output=main.querySelector('#exam-timer'),until=Date.now()+120000;
      const update=()=>{
        const seconds=Math.max(0,Math.ceil((until-Date.now())/1000));
        if(!output.isConnected || !seconds){window.clearInterval(timer);button.disabled=false;}
        output.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
      };
      window.clearInterval(timer);
      timer=window.setInterval(update,250);
    });
    return {render};
  }
  globalThis.EachVeyaEnglishExams={routes,banks,mark,nextGroup,wordCount,setup};
})();
