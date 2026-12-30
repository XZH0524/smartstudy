(function () {
  'use strict';
  const ib=globalThis.EachVeyaEnglishIB;
  const routes=[
    {id:'cam-9093-as',title:'Cambridge 9093 · AS Level',skills:['p1','p2']},
    {id:'cam-9093-a',title:'Cambridge 9093 · A Level',skills:['p1','p2','p3','p4']}
  ];
  const original=[
    ['After the last bus',`By midnight the illuminated timetable still said Please Wait. The driver of the replacement van read it through a steamed-up windscreen and turned off the engine. For three winters the town had called the night service a trial, although the bakery already timed its first deliveries around it. The notice announcing its cancellation thanked passengers for their patience. Nobody at the stop could see where, on the notice, they were meant to put the patience they had left.`],
    ['Notice to allotment holders',`Please return borrowed tools by Friday. Leaving a spade by the shed counts as returning it only if the shed is unlocked. We mention this because three handles split after a week of rain, and a machine can dry the wood faster than a notice can dry it. Members who cannot come on Friday can arrange a key with their plot neighbour. If the neighbour is also unable to come, please contact the coordinator. A tool that stays usable is more helpful than a perfectly punctual apology.`],
    ['A sound for quiet rooms',`I expected silence from the headphones. What I heard was not silence but distance: the kettle seemed to be boiling in a different building and the doorbell had become someone else’s problem. The headphones made the station announcement difficult to distinguish, too. Here is the question I would ask before buying them. Which sounds are genuinely interruptions, and which ones are telling you what you need to know? At the office I kept them. At the station I put them away.`],
    ['Green seats',`Councillors, last winter a resident placed a chair at the top of the hill because there was nowhere to stop. The chair blew away. It was replaced by a box and then by a crate. The council says it has provided enough benches, and I believe the number. Tonight I am asking you to look at where they are rather than how many there are. A bench at the end of the walk cannot do the work of a bench in the middle.`],
    ['Archive receipt',`Your donation has been received, said the email. Beneath that line it listed thirty-seven documents and a reference code. My aunt had called the papers her winter letters. Only after opening the parcel did I understand why: she answered each one on the back of an unused envelope, and stored the envelopes with the season’s heating bills. The archive had indexed thirty-seven letters. I had handed over thirty-seven exchanges. We were both counting accurately, but our units were not the same.`]
  ];
  const readingMoves=[
    ['Explain how the opening establishes the relationship between the narrator or writer and the reader.',
     'Quote one early phrase and discuss what it invites the reader to assume.','Start with the opening’s viewpoint or address. Link a specific phrase to what the reader is encouraged to notice first.'],
    ['Analyse how the text develops a tension between its first impression and its final point.',
     'Choose one transition and one later detail.','Set up the earlier expectation, quote the turning point, and explain how the final wording revises that expectation.'],
    ['Write an 80–120 word report for a school newsletter about the situation presented in the text.',
     'Select source details that a reader needs and use a suitable report register.','Lead with a concise account of what happened. Include two verifiable source details and reserve interpretation for the final sentence.'],
    ['Rewrite the opening as a public notice of 60–90 words, then explain one language choice you changed.',
     'Separate the new notice from your commentary.','Put a clear action or purpose at the top. In the commentary compare your direct wording with the tone and focus of the original.'],
    ['Compare the effects of two deliberate language choices in the source.',
     'Quote both choices and explain a different effect for each.','Compare effects directly, for example how a concrete image sets an expectation while a later qualification alters what readers can conclude.']
  ];
  const subjectBriefs=[
    ['An evening study room','a school proposes keeping one study room open after lessons','students who travel long distances may not be able to stay'],
    ['A bag repair service','students propose a repair counter for everyday items','the counter has limited space and a waiting list'],
    ['Classroom announcements','a school considers moving daily announcements into a single digital notice','some families rely on printed copies'],
    ['A quiet crossing','parents and pupils propose making one street outside school quieter at arrival time','nearby residents need predictable access'],
    ['A work-shadow day','a careers day adds options beyond the usual office visits','some students cannot travel to placements on their own'],
    ['Reused instruments','a music club proposes sharing instruments between students','cleaning and repair take time'],
    ['A market stall','a student enterprise plans a stall at the weekend market','the budget cannot cover supplies for every product idea'],
    ['Library without desks','the library is rearranging its study spaces','silent revision and group meetings both need space'],
    ['Making room for neighbours','residents consider a shared noticeboard beside the entrance','the noticeboard could be dominated by a few contributors'],
    ['Two rules for phones','students compare classroom phone rules at two schools','the same rule can affect access to translation or schedules'],
    ['Loaning outdoor equipment','a school club considers sharing equipment for day trips','families vary in what they can store and maintain'],
    ['Enlarging a lunch hall','a school asks for proposals to reduce queueing','some solutions create a quieter experience while others prioritise speed'],
    ['A local memory project','contributors invite residents to share accounts of a changing town','accounts may differ about what has improved'],
    ['The final hour','organizers consider adding a low-cost final session to a public festival','transport may stop before the session ends'],
    ['Public rehearsal','a theatre group proposes open rehearsals','actors need both audience feedback and protected time to make mistakes']
  ];
  const writingMoves=[
    ['Write a magazine feature that gives both points of view.','Lead with an example. Move from the practical benefit to the concern it leaves unresolved.'],
    ['Write a formal letter recommending a small trial.','State the request in the first paragraph. Give a measure of success and say when you would review it.'],
    ['Write the opening of a speech that persuades a sceptical audience.','Concede a credible objection and answer it with a specific feature of the proposal. Address the listeners directly.'],
    ['Write a narrative opening in which a character first encounters this decision.','Make the decision visible through a small action or an object. Let the reader infer the conflict before it is explained.'],
    ['Write a descriptive opening set where this discussion is about to happen.','Choose a viewpoint. Use two sensory details that establish atmosphere and carry through the paragraph.']
  ];
  const p3=[
    ['change','A notice then and now',`Fictional notices. 1890: “Persons seeking admission are requested to present themselves at the principal entrance.” Present day: “Coming in? Show your pass at the main door.” The author and purpose of the two notices are otherwise comparable.`],
    ['change','Language in service letters',`Constructed customer correspondence, 1948: “We regret to inform you that the article is out of stock. Should you desire a substitute, kindly advise us.” Modern message: “Sorry, this item is out of stock. Want a similar one? Let us know.”`],
    ['change','Comparing word counts',`Constructed samples per 10,000 words. Formal letters, 1920: “shall” 76, “will” 128. Emails, 2020: “shall” 9, “will” 96. These samples differ in medium as well as date.`],
    ['acquisition','One word at a time',`Fictional transcript. Adult: “The red cup is on the table.” Child: “Cup there.” Adult: “Yes, the cup is there.” Later, the child says “Blue cup there.” The exchange occurred during play, with the objects in sight.`],
    ['acquisition','A confident regular rule',`Fictional transcript. Child: “I goed to the bridge.” Adult: “You went to the bridge?” Child: “I goed fast.” Earlier, the same child used “went” while repeating part of a story word for word.`],
    ['acquisition','Who knows the story?',`Constructed observations of the same child. With a sibling: “She put it there.” With a visitor: “Nina put the toy in the blue box.” Both responses follow “What happened next?” The sibling had seen the event. The visitor had not.`]
  ];
  const p4=[
    ['world','A bus announcement for several audiences',`Fictional municipal trial. At stations, staff use local-language announcements followed by abbreviated English summaries. Visiting passengers appreciate the summaries, but residents say they sometimes lose information about diversions. The operator must decide where detail is essential in both languages.`],
    ['world','A study group across time zones',`Fictional messages. “Can we use one shared set of labels for the experiment?” “Yes, but please keep the local terms beside them, because they distinguish two kinds of sample.” A group communicates in English while drawing on three other languages.`],
    ['world','An international team style guide',`Constructed policy excerpt: “Use plain wording in shared documents. Local teams may retain regional forms of English in public messages. Where precision matters, agree what a term means before substituting a supposedly universal equivalent.”`],
    ['self','A voice in two rooms',`Fictional interview: “With my grandparents I rarely explain where our expressions come from. At debate club I speak more slowly and choose words that my new teammates have heard before. Both feel like my voice. Neither is easy to sustain all day.”`],
    ['self','Names and the right to explain',`Fictional survey comments. “I use one version of my name in my gaming group and another in school.” “I did not change my name; the register took out a mark that my family uses.” Two students describe apparently similar outcomes achieved under very different degrees of choice.`],
    ['self','The comment below the video',`Fictional transcript. Creator: “I left the local term in the subtitles because the joke depends on it.” Viewer: “I understood the plot but had to look up the phrase.” Creator: “I can add a gloss without cutting the line.”`]
  ];
  const analysisMoves={
    change:[
      ['Analyse one grammatical change or difference between the extracts.','Distinguish a difference shown by these samples from a claim about all English.'],
      ['Explain one change in register or address.','Quote contrasting wording and connect the effect to audience or medium.'],
      ['Discuss what an analyst would need to make a stronger claim about language change.','Compare date, medium and genre. Explain one control.'],
      ['Write a paragraph comparing two features of the data.','Separate each observed feature from a proposed explanation.']
    ],
    acquisition:[
      ['Explain one pattern of language development illustrated by the source.','Quote precise evidence and avoid conclusions about ability from one observation.'],
      ['Discuss the role of the other speaker or the listening situation.','Separate what the source shows from a possible explanation.'],
      ['Compare two explanations for the language choice shown.','Name what further observation would help you decide between them.'],
      ['Write a short source-based analysis with one limitation.','Link a concrete detail to a pattern in language use without treating a single child as typical of every learner.'],
      ['Propose an ethical observation that would test your interpretation.','Change one context at a time and do not assume that an unfamiliar form is an error.']
    ],
    world:[
      ['Discuss one benefit and one limitation of using English as a shared language in this situation.','Explain the trade-off using two details from the source.'],
      ['Analyse how the source distinguishes intelligibility from uniformity.','Use specific wording and develop your own example.'],
      ['Evaluate whose needs the decision privileges.','Explain a change that would make the trade-off more visible.'],
      ['Build a short discussion around a claim the source suggests.','Give a counterexample or a reasonable alternative interpretation.']
    ],
    self:[
      ['Discuss how the source illustrates a connection between language and identity.','Use one quoted detail and explain why context matters.'],
      ['Explain how choice and external pressure can produce similar language behaviour.','Distinguish the speaker’s position from a judgement you might make as an outsider.'],
      ['Evaluate the idea that changing register means changing identity.','Use evidence from the source and one independent example.'],
      ['Analyse what another participant might infer from the language choices.','Explain the limit of inferring identity only from the words used.'],
      ['Write a balanced discussion of when adaptation can support participation.','Explain one benefit and one possible cost of adaptation.']
    ]
  };

  const makeGroup=(route,skill,index,title,body,moves)=>{
    const id=route.id+'-'+skill+'-'+(index+1);
    return {id,skill,title,body,tasks:moves.map(([prompt,focus,model],i)=>({
      id:id+'-'+(i+1),skill,prompt,target:skill==='p1'&&i===2?[80,120]:skill==='p1'&&i===3?[80,130]:[100,180],
      checklist:[focus,'Check that your examples actually support the interpretation or purpose.','Use precise wording and make each paragraph do a distinct job.'],
      model:model || focus+' Start with a defensible claim, show how the source supports it, and state what remains uncertain.'
    }))};
  };
  const banks=Object.fromEntries(routes.map((route,tier)=>{
    const reading=tier?ib.reading.hl:[...original,...ib.reading.sl];
    const briefs=tier?subjectBriefs.slice(10):subjectBriefs.slice(0,10);
    const groups=reading.map(([title,body],i)=>makeGroup(route,'p1',i,title,body,readingMoves));
    groups.push(...briefs.map(([title,issue,objection],i)=>makeGroup(route,'p2',i,title,
      `Situation: ${issue}. One consideration is that ${objection}.`,
      writingMoves.map(([prompt,model])=>[prompt,'Make audience, purpose and form evident to the reader.',model]))));
    if(tier){
      for(const [skill,sources] of [['p3',p3],['p4',p4]]){
        groups.push(...sources.map(([topic,title,body],i)=>{
          const moves=analysisMoves[topic].slice(0,i===5?5:4);
          return {...makeGroup(route,skill,i,title,body,moves),topic};
        }));
      }
    }
    return [route.id,groups];
  }));
  globalThis.EachVeyaEnglish9093={routes,banks};
})();
