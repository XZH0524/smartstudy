(() => {
  'use strict';
  const titles = [['日常英语','Everyday English'],['中考语境','School English'],['雅思学术词汇','IELTS academic vocabulary']];
  const books = [
    `borrow|借入/借|take and return later|May I ___ your pen until lunch?
return|归还/还|give back|Please ___ the library book by Friday.
invite|邀请|ask someone to come|Can we ___ Sam to the party?
carry|搬/携带/拿|take something with you|I can ___ both bags upstairs.
choose|选择/挑选|pick from several options|You can ___ one of these three books.
quiet|安静的/安静|making little noise|The baby is asleep, so please be ___.
early|提前/早|before the usual time|We arrived ten minutes ___.
forget|忘记/忘|fail to remember|Do not ___ to lock the door.
share|分享/共用|use together|Can we ___ an umbrella?
repair|修理/修复|fix something broken|My uncle can ___ a broken bike.
nearby|在附近/附近|not far away|I walk to school because I live ___.
enough|足够/足够的|as much as needed|We have ___ chairs for everyone.`,
    `improve|改善/提高/改进|make better|Reading aloud can ___ your pronunciation.
protect|保护|keep safe|Helmets help ___ our heads.
reduce|减少/降低|make smaller|Reusable bags help ___ plastic waste.
instead|代替/反而/改为|as an alternative|The bus was full, so we walked ___.
although|虽然/尽管|even though|___ it was raining, the match continued.
notice|注意到/察觉|become aware of|Did you ___ the change in the timetable?
provide|提供/供应|supply|The library will ___ paper for the workshop.
suggest|建议/提议|put forward an idea|I ___ taking the earlier train.
expect|预料/期待/预计|think something will happen|We ___ the train to arrive at noon.
average|平均的/平均|calculated by dividing a total by a count|The ___ waiting time fell from eight minutes to five.
compare|比较/对比|look for similarities and differences|We need to ___ the results of both tests.
decision|决定/决策|a choice made after thinking|It took us a week to make a ___.`,
    `evidence|证据/依据|facts supporting a claim|The data provide strong ___ for this theory.
assess|评估/评价|judge the quality or value of|Researchers will ___ the impact of the new policy.
decline|下降/减少/衰退|a decrease|The chart shows a steady ___ in sales.
estimate|估算/估计|calculate approximately|We can ___ the population from a sample.
factor|因素/因子|something influencing a result|Cost is one ___ in the decision.
indicate|表明/显示/指出|show or suggest|The results ___ a need for further research.
significant|显著的/重要的/重大的|important or noticeable|The study found a ___ difference between the groups.
method|方法/办法|a way of doing something|Both teams used the same research ___.
reliable|可靠的/可信的|worthy of trust|Repeated tests can give more ___ results.
source|来源/源头|where something comes from|The report names the ___ of each figure.
vary|变化/不同/有差异|differ or change|Prices ___ from region to region.
conclusion|结论|a judgment based on information|The authors reached a different ___.`
  ].map(book => book.split('\n').map(row => row.split('|')));
  const normal = s => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!。！]+$/,'');
  function parse(text) {
    const seen = new Set();
    const rows = text.trim().split(/\r?\n/).filter(line => line.trim()).map(line => {
      const match = /^([a-zA-Z][a-zA-Z'’ -]{0,63}?)\s*(?:\t|,|，|\|)\s*(.+)$/.exec(line.trim());
      if (!match) return null;
      const word = match[1].trim(), meaning = match[2].trim();
      if (!meaning || meaning.length > 120 || seen.has(normal(word))) return null;
      seen.add(normal(word));
      return [word, meaning];
    });
    return rows.length && rows.length <= 500 && rows.every(Boolean) ? rows : null;
  }
  function setup(main, key, escape, date) {
    let snapshot, data, lang, draft = '';
    const tr = (zh,en) => lang === 'zh' ? zh : en;
    const btn = (action,label,primary=false) => `<button type="button" class="button ${primary?'':'secondary'}" data-word="${action}">${label}</button>`;
    const rows = () => books[data.book] || data.custom[data.book - books.length].rows;
    const title = i => titles[i]?.[lang === 'zh'?0:1] || data.custom[i-books.length].name;
    const stat = i => data.progress[data.book + ':' + i];
    const today = () => date(new Date());
    function queue(kind) {
      const ids = rows().map((_,i)=>i);
      if (kind === 'errors') return ids.filter(i=>stat(i)?.wrong);
      const due = ids.filter(i=>stat(i)?.due <= today()).sort((a,b)=>stat(a).due.localeCompare(stat(b).due));
      const fresh = ids.filter(i=>!stat(i));
      return kind === 'due' ? due : kind === 'new' ? fresh : [...due,...fresh];
    }
    function home() {
      const names = [...titles,...data.custom].map((_,i)=>!title(i) ? "" : `<option value="${i}" ${i===data.book?'selected':''}>${escape(title(i))}</option>`);
      const total = rows().length, fresh = queue('new').length, due = queue('due').length;
      const errors = queue('errors').length;
      return `<label>${tr('我的词书','My word books')}<select id="word-book">${names.join('')}</select></label>
        <h2>${tr('已练','Practised')} ${total-fresh} / ${total}</h2>
        <progress max="${total}" value="${total-fresh}"></progress>
        <p>${tr('到期复习','Due')} ${due}　·　${tr('未学','New')} ${fresh}　·　${tr('错词','Missed')} ${errors}</p>
        <form id="word-start"><label>${tr('练习方式','Exercise')}<select name="mode">
        <option value="spell">${tr('看释义拼英文','Spell from a definition')}</option>
        ${books[data.book]?'<option value="gap">'+tr('例句填空','Sentence completion')+'</option>':''}
        <option value="meaning">${tr('看英文写释义','Write the meaning')}</option></select></label>
        <label>${tr('每轮词数','Words per round')}<select name="size"><option>5</option><option>10</option><option>20</option></select></label>
        <div class="inline-actions"><button class="button" name="kind" value="today">${due+fresh?tr('开始学习','Start'):tr('再练一轮','Practise again')}</button>
        ${errors?'<button class="button secondary" name="kind" value="errors">'+tr('重练错词','Review mistakes')+'</button>':''}</div></form>
        <details><summary>${tr('查看单词','Browse words')}</summary>${rows().map(([word,meaning,en],i)=>`<p><b>${escape(word)}</b> · ${escape(lang==='en' && en || meaning)} ${stat(i)?' · '+stat(i).due:''}</p>`).join('')}</details>
        <details><summary>${tr('＋ 创建个人词书','＋ Create a word book')}</summary>
        <form id="word-import"><input name="name" maxlength="40" required placeholder="${tr('词书名称','Book title')}">
        <p>${tr('每行一个单词和释义，用逗号分隔。多个释义用 / 分隔，每本最多 500 词。','One word,meaning per line. Separate alternatives with /. Up to 500 entries.')}</p>
        <textarea required name="list" rows="5" placeholder="credit,学分/信用&#10;specific,具体的"></textarea>
        <button class="button">${tr('保存词书','Save book')}</button></form></details>
        ${books[data.book]?'':btn('delete',tr('删除这本个人词书','Delete this book'))}
        <p>${tr('先复习到期词，再学新词。词书和进度仅存在此浏览器，独立于练习备份。','Due words come first. Books and progress stay in this browser, outside practice backups.')}</p>
        ${btn('reset',tr('清除背词数据','Clear vocabulary data'))}`;
    }
    function card(s) {
      const [word,meaning,en,example] = rows()[s.ids[s.pos]];
      const def = s.language === 'en' && en || meaning;
      const full = s.preview || s.feedback;
      const prompt = s.mode === 'meaning' ? word : s.mode === 'gap' ? example.replace('___',word[0] + '___') : def;
      return `<div class="inline-actions">${btn('leave',tr('暂停','Pause'))}<b>${escape(title(data.book))} · ${s.pos+1} / ${s.ids.length}</b></div>
        <p>${s.preview?tr('先认识这些词','Preview'):s.mode==='meaning'?tr('写出一个释义','Write one meaning'):tr('写出完整英文单词','Type the complete English word')}</p>
        <h2>${escape(full?word:prompt)}</h2>
        ${full?`<p>${escape(def)}</p>${example?'<p>'+escape(example.replace('___',word))+'</p>':''}`:''}
        ${s.feedback?`<strong role="status">${s.feedback.ok?tr('答对了','Correct'):tr('再巩固一下','Review again')} · ${tr('你的答案','Your answer')} ${escape(s.feedback.answer||'—')}</strong>
        <p>${tr('下次复习','Next review')} ${stat(s.ids[s.pos]).due}</p>`:''}
        ${full?btn('next',s.pos+1<s.ids.length?tr('下一个','Next'):s.preview?tr('开始默写','Start recall'):tr('查看结果','Results'),true):
        `<form id="word-answer"><input required maxlength="120" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${tr('答案','Answer')}" name="answer" value="${escape(draft)}">
        <div class="inline-actions"><button class="button">${tr('提交答案','Check')}</button>${btn('skip',tr('想不起来','Skip'))}</div></form>`}`;
    }
    function render(language) {
      lang = language;
      try {
        snapshot = localStorage.getItem(key);
        data = snapshot === null ? {book:0,custom:[],progress:{}} : JSON.parse(snapshot);
        const s = data.session;
        const content = s && !s.paused ? card(s) : (s ? btn('resume',tr('继续上次背词','Resume'),true) : '') +
          (data.result ? '<h2>'+tr('上轮答对','Last round')+' '+data.result+'</h2>' : '') + home();
        main.innerHTML = `<section class="word-panel panel"><a href="#practice">← ${tr('返回练习','Practice')}</a><h1>${tr('背单词','Vocabulary')}</h1>${content}<p role="alert" id="word-error"></p></section>`;
        const selector = main.querySelector("#word-book");
        if (selector) selector.value = String(data.book);
      } catch {
        main.textContent = tr('无法读取词书，请检查浏览器存储。','Cannot read word books. Check browser storage.');
      }
    }
    function save() {
      if (localStorage.getItem(key) !== snapshot) {
        render(lang);
        throw Error(tr('其他页面已有更新，请重试。','Updated elsewhere. Try again.'));
      }
      localStorage.setItem(key,JSON.stringify(data));
      draft = '';
      render(lang);
      main.querySelector('#word-answer input')?.focus();
    }
    function grade(answer) {
      const s = data.session, i = s.ids[s.pos], [word,meaning,en] = rows()[i];
      const expected = s.mode==='meaning' ? (s.language==='en' && en ? en + '/' + meaning : meaning) : word;
      const ok = !!normal(answer) && expected.split('/').some(value=>normal(value)===normal(answer));
      const old = stat(i);
      const now = new Date();
      const step = ok ? Math.min(5,(old?.step || 0) + (old?.due > today()?0:1)) : 0;
      now.setDate(now.getDate()+[1,1,3,7,14,30][step]);
      data.progress[data.book+':'+i] = {wrong:!ok, step, due:ok && old?.due > today()?old.due:date(now)};
      s.feedback = {ok,answer};
      if (ok) s.correct++;
    }
    function handle(action,form) {
      const s = data.session;
      if (action==='word-start') {
        const kind = form.kind;
        let ids = queue(kind);
        if (!ids.length) ids = globalThis.SmartStudyCore.shuffled(rows().map((_,i)=>i));
        if (s && !confirm(tr('结束暂停的这一轮？已提交的答案会保留。','End the paused round? Your answers are saved.'))) return render(lang);
        data.session = {ids:ids.slice(0,Number(form.size)),pos:0,preview:true,correct:0,mode:form.mode,language:lang};
        data.result = null;
      } else if (action==='next') {
        s.feedback = null;
        if (++s.pos === s.ids.length) {
          if (s.preview) {
            s.preview = false;
            s.pos = 0;
            s.ids = globalThis.SmartStudyCore.shuffled(s.ids,Math.random);
          } else {
            data.result = s.correct+' / '+s.ids.length;
            data.session = null;
          }
        }
      } else if (action==='word-answer' || action==='skip') {
        if (!s || s.preview || s.feedback) return;
        grade(form?.answer.trim() || '');
      } else if (action==='leave') s.paused = true;
      else if (action==='resume') s.paused = false;
      else if (action==='reset') {
        if (!confirm(tr('清除所有个人词书和背词进度？','Clear all personal books and vocabulary history?'))) return;
        data = {book:0,custom:[],progress:{}};
      } else {
        if (action==='word-import') {
          const entries = parse(form.list);
          if (!entries || !form.name.trim()) throw Error(tr('检查词书名称、每行释义、重复单词和数量。','Check title, meanings, duplicates and book size.'));
          if (s && !confirm(tr('结束暂停的这一轮并切换词书？','End the paused round and switch books?'))) return;
          data.custom.push({name:form.name.trim(),rows:entries});
          data.book = books.length + data.custom.length - 1;
        } else if (action==='delete') {
          if (!confirm(tr('删除当前个人词书和对应进度？','Delete this book and its progress?'))) return;
          for (const id of Object.keys(data.progress)) {
            if (id.startsWith(data.book + ":")) delete data.progress[id];
          }
          data.custom[data.book-books.length] = {name:"",rows:[]};
          data.book = 0;
        } else if (action==='book') {
          if (s && !confirm(tr('结束暂停的这一轮并切换词书？','End the paused round and switch books?'))) return render(lang);
          data.book = Number(form);
        } else return;
        data.session = null;
        data.result = null;
      }
      save();
    }
    function act(...args) {
      try { handle(...args); }
      catch (error) {
        data = snapshot ? JSON.parse(snapshot) : {book:0,custom:[],progress:{}};
        main.querySelector('#word-error').textContent = error.message;
      }
    }
    main.addEventListener('input',event=>{
      if (event.target.form?.id==='word-answer') draft = event.target.value;
    });
    main.addEventListener('change',event=>{
      if (event.target.id==='word-book') act('book',event.target.value);
    });
    main.addEventListener('click',event=>{
      const button = event.target.closest('[data-word]');
      if (button) act(button.dataset.word);
    });
    main.addEventListener('submit',event=>{
      if (!event.target.id.startsWith('word-')) return;
      event.preventDefault();
      const form = Object.fromEntries(new FormData(event.target));
      form.kind = event.submitter?.value || 'today';
      act(event.target.id,form);
    });
    return render;
  }
  globalThis.EachVeyaWords = {setup};
})();
