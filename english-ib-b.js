(function () {
  'use strict';
  // Five original stimuli per level and skill, aligned to the five Language B themes.
  const reading={
    sl:[
      ['The name I chose',`When I joined the school radio team, the producer shortened my name without asking. I laughed at first because I did not want to sound difficult. Later, hearing the recording, I realised that my laugh had made the change seem welcome. The next morning I sent the team a ten-second recording of my name. The producer asked if he could play it at the start of our next programme. We did not make pronunciation a condition of joining the team; we made asking a habit.`,
        [
          'Which detail first prompts the narrator to act?|Hearing the recording|Being refused a place|Reading a team rule|Presenting the next programme',
          'Why does the narrator laugh initially?|To avoid appearing difficult|To encourage the new name|To entertain listeners|To show the producer an error',
          'Which action lets the team hear how to say the name?|Sending a short audio recording|Printing a radio schedule|Writing a new team rule|Playing a listener’s message',
          'Which idea does the last sentence emphasise?|Asking can become an ordinary form of respect|Applicants should pass a pronunciation test|A public apology is always required|It is best to avoid names on air',
          'Which object is reviewed before the narrator takes action?::recording|the recording'
        ]],
      ['A map for walking slowly',`Our walking group drew a map of the riverside. A fastest-route map already existed, so we noted benches, shade and noisy stretches instead. A visitor who usually walked for exercise told us she had used three benches on her first trip after an injury. She did not thank us for improving the route itself; she thanked us for making its pauses visible. We printed the map in large letters and left copies at the library, where anyone can suggest another useful stop.`,
        [
          'What makes this map different?|It shows where people can pause|It gives only the shortest path|It replaces the paths with photographs|It follows the river upstream only',
          'Why is the visitor’s account included?|To illustrate who benefits from the new information|To show that the map caused an injury|To argue that exercise is unnecessary|To explain why the library closed',
          'Where can people obtain a printed map?|The library|The riverside café|The bus depot|The exercise clinic',
          'What does “making its pauses visible” mean?|Marking places where walkers can rest|Closing the river path for breaks|Writing down the visitor’s walking speed|Making everyone stop at the same place',
          'What kind of seats did the visitor use?::benches'
        ]],
      ['The repair table',`At our first repair café I treated the table like a drop-off desk. I put down a lamp and expected someone to fix it while I bought lunch. Instead, the volunteer sat beside me and asked me to trace the wire with my finger, with the lamp unplugged. The fault turned out to be in the plug. I left with a working lamp and a new respect for careful diagnosis. People at the next table were working on a torn bag. The tools were different, but the habit was the same: look closely before doing anything.`,
        [
          'What initially surprises the visitor?|The volunteer involves the owner in the repair|The café serves no food|The lamp is too old to repair|Everyone must bring the same tool',
          'What precaution is mentioned?|The lamp is unplugged|The café closes its door|The volunteer removes the shade|The visitor wears a face mask',
          'Why is the bag mentioned?|To show the same approach applies to another repair|To claim bags are harder than lamps|To recommend buying a different tool|To compare prices at two cafés',
          'What does the narrator value by the end?|Finding the cause before trying to fix it|Replacing broken items quickly|Finishing before lunch|Leaving repairs to specialists',
          'Where was the fault?::plug|the plug'
        ]],
      ['Who gets to speak?',`The youth council used to take comments only during an evening meeting. Our librarian suggested leaving written comment cards by the entrance. The first week brought messages from students with evening jobs and from people who wanted time to think. We read each card aloud after the speakers had finished. Some regulars complained that cards slowed the meetings down. The chair kept them anyway and shortened the opening announcements instead. By the end of term, neither spoken nor written comments had to compete with the notices.`,
        [
          'What problem did the cards address?|Some people could not contribute at the meeting|The chair could not read the notices|Too many people worked in the library|The room had too many entrances',
          'Who proposed the cards?|The librarian|The council chair|An evening worker|A regular speaker',
          'How did the chair respond to concerns about time?|By shortening the opening announcements|By removing written comments|By moving the meeting to the morning|By limiting who could attend',
          'Which principle does the change illustrate?|Participation can improve when people have several ways to contribute|Meetings are fair only when every person speaks|Written remarks should always replace discussion|The most frequent speakers should write the rules',
          'What items carried comments that could be read aloud?::cards|comment cards'
        ]],
      ['A garden with a lighter footprint',`Our community garden used a hose every evening. After the summer tap broke, we compared beds covered with leaves and beds with exposed soil. The covered soil stayed damp longer, even though both beds received the same amount of water. We now spread leaves over the beds, but we leave some bare patches for insects that need open ground. Visitors sometimes call the garden untidy. We explain that the layout is deliberate and invite them to look beneath the leaves before making up their minds.`,
        [
          'What were the two kinds of beds given equally?|Water|Shade|Leaves|Insects',
          'What did the comparison show?|Soil under leaves held moisture for longer|Exposed soil always produced more plants|Leaves stopped all insects entering|The hose could repair itself',
          'Why are some bare patches retained?|Some insects need exposed ground|Leaves are too expensive for the whole garden|Visitors prefer identical beds|The tap waters only empty patches',
          'What does the last sentence invite visitors to do?|Examine the evidence before judging the garden|Remove the leaves from every bed|Report the broken tap|Collect insects to count at home',
          'What covered the soil in the comparison?::leaves|dry leaves'
        ]]
    ],
    hl:[
      ['A museum of correct names',`Our museum once labelled each donated object with the name its previous owner used. A new catalogue combined objects under standard categories, making them easier to search. The curator praised this advance until a donor pointed out that her family’s word for a bread basket named a particular weaving technique. Filing it under “container” made the object easier to find and the technique harder to imagine. Now the catalogue shows both terms, though the software still insists that one be labelled “primary”. The category is useful. The hierarchy is the part we have started to question.`,
        [
          'What tension is central to the account?|Searchable categories can obscure locally meaningful information|Old labels were more expensive to print|Donors and curators disagree about museum hours|Digital searches have made all labels unnecessary',
          'What did the family word communicate beyond the object’s use?|A weaving technique|The donor’s occupation|The sale price|The date the bread was baked',
          'Why is “primary” put in quotation marks?|To draw attention to the software’s claim of priority|To indicate a word spoken by the donor|To mark a technical term for weaving|To signal that the word has been translated badly',
          'What does the final pair of sentences distinguish?|A useful classification from an imposed order of importance|Old search software from newer software|Curators from donors|Spoken descriptions from written descriptions',
          'Which generic catalogue noun obscured the technique?::container'
        ]],
      ['A spare seat',`The exchange programme asked participants to photograph a meal that made them feel at home. I photographed the spare chair at the boarding-house table. In my family an empty chair meant a late guest was expected. Here the landlady left it because the table looked uneven with three chairs. My caption offered both explanations. The organiser shortened it to “An international symbol of welcome.” The picture had not changed. Between my caption and hers, however, the chair had lost its capacity to mean something different to the person who put it there.`,
        [
          'Why does the narrator resist the shortened caption?|It replaces two situated interpretations with a single universal one|It reveals the landlady’s address|It removes the photograph from the display|It suggests the table had three legs',
          'What motivates the landlady’s arrangement?|Visual balance around the table|A guest who regularly arrives late|A programme photography rule|The narrator’s family custom',
          'What does “the picture had not changed” underscore?|Interpretation can shift when its framing changes|The photo was too blurry to reprint|Caption writers cannot influence readers|The photograph already proves a universal custom',
          'Which distinction is most important to the last sentence?|What an observer associates with an object and why its owner placed it there|Whether the chair is wood or metal|Whether the exchange programme is local or international|How many people ate the meal',
          'What object is given competing meanings?::chair|the chair|spare chair|the spare chair'
        ]],
      ['Benchmarks for a quiet machine',`To test our translation tool, we measured the time volunteers took to finish a task with and without it. They finished sooner with it. When we asked them to describe how they had chosen their wording, several could only repeat the machine’s last suggestion. Others had used the saved time to compare alternatives and could explain why they rejected the first version. The result on speed remained sound. What changed was our account of what the result meant: the same efficiency gain could either narrow reflection or create space for it.`,
        [
          'What change does the author make after the interviews?|They revise the interpretation of a valid timing result|They replace the timing data with fabricated scores|They conclude the machine was slower for everyone|They treat personal explanation as impossible to study',
          'What distinguished the second group of volunteers?|They could justify rejecting an initial suggestion|They avoided the tool completely|They all finished last|They refused to compare the two tasks',
          'How does the final clause develop the argument?|It identifies opposite consequences of the same gain|It offers an unrelated reason to value speed|It reports a new experiment with more users|It withdraws the measured speed difference',
          'Which additional measure would best clarify the finding?|Whether students can explain their independent wording choices|How many pages the computer manual has|How quickly the testers type their names|Which machine uses the least electricity',
          'What outcome did the original test measure directly?::time|completion time|speed'
        ]],
      ['A queue without a front',`The council switched consultations to an online forum and removed the practice of calling on speakers in order. The forum’s default order showed replies with the most reactions first. A resident jokingly called it a queue that had lost its front. In fact the front had moved: posts seen early gathered reactions quickly, while late posts, even careful ones, were rarely opened. Restoring chronological order changed who was read but did not solve every problem. The experiment taught the council that a display setting can quietly make an argument about whose attention counts.`,
        [
          'What does the author mean by “the front had moved”?|The ordering rule still gave some contributions priority|Residents began attending in person again|Nobody could tell when replies were written|The site stopped showing reactions',
          'What disadvantage did late posts have?|They were less likely to be opened|They were automatically deleted|They received too many reactions|They appeared first in the forum',
          'Why is the solution described as incomplete?|A different order affects visibility without guaranteeing broad participation|The forum could not display times|The council went back to meetings immediately|Chronological order made the same residents first every time',
          'What is the article’s broader claim?|Technical defaults can affect how participation is valued|Digital discussion should always ban reactions|A queue can only exist in a physical room|Consultation outcomes depend on weather',
          'What did the initial sorting rule count?::reactions'
        ]],
      ['The second shoreline',`From the lookout the restored marsh looked like a thin green border. The planning report counted hectares restored, a figure that rose each year. A kayaker showed us a different border: the places where fish could travel between pools at low tide. Some large new plots sat behind narrow culverts that interrupted those routes. This did not make the hectare count false. It made it a partial description. In the next report the council printed a map of tidal connections beside the total area, and the two drawings did not always grow in step.`,
        [
          'Which comparison drives the passage?|Area restored and continuity of water routes measure different outcomes|Old maps were larger than new maps|Kayakers and fish prefer identical routes|Low tide always reduces restored land area',
          'What could interrupt travel between pools?|Narrow culverts|The height of the lookout|A larger report|The date of a council meeting',
          'Why does the author call the area figure “partial”?|It omits how easily life can move through the marsh|It was rounded to the nearest decimal|It excluded the final year by accident|It was based on a kayaker’s personal opinion',
          'What does “did not always grow in step” suggest?|The two indicators could improve at different rates|The council printed one figure upside down|The maps used different paper sizes|Neither indicator rose once restoration started',
          'In what unit did the original report count restored area?::hectares'
        ]]
    ]
  };
  // Audio is synthetic speech from eSpeak NG (built-in en-gb/en-us voices).
  // Original scripts and rendered clips ship with the site. The synthesizer runs only at authoring time.
  const listening={
    sl:[
      ['Messages for home',`Host: Today our language club is collecting voice messages, not photographs. Choose a phrase somebody says at home and record the meaning in your own words. You may read your message yourself instead of recording another person. We start at noon in the library, but the editing session is on Friday in the media room. If your recording names someone, ask before sharing it with the club.`,
        ['What is the club collecting?|Voice messages|Photographs|Library cards|Video interviews',
         'What should the speaker explain?|The meaning of a phrase used at home|The history of the club|How to book a microphone|Where to borrow a book',
         'What option avoids recording someone else?|Read the message yourself|Upload a photo|Leave the club early|Use the media room today',
         'Where is the Friday session?|The media room|The library|The main hall|The sports field','At what time does today’s session start?::noon|midday|12 noon|twelve']],
      ['The trip after the rain',`Guide: Tomorrow’s hill walk will still go ahead. We are using the woodland route because the rocks on the ridge stay slippery for hours. Meet at the station entrance at eight thirty, not at the car park. Bring a light lunch; the café will open after our group has left. If you want to borrow walking poles, reserve them this evening by replying to the group message.`,
        ['Why has the route changed?|The rocks on the ridge will be slippery|The woods will be too dark|The station is closed|The café moved to the ridge',
         'Where should walkers meet?|At the station entrance|In the car park|At the café|At the trail summit',
         'Why should walkers bring food?|The café will open too late|The café will refuse the group|The walk ends before lunch|Eating outdoors is compulsory',
         'How should someone reserve poles?|Reply to the group message|Call the train company|Visit the car park|Ask after the walk','What time should they meet?::8:30|8.30|eight thirty|half past eight']],
      ['Prototype on Tuesday',`Welcome to the school design lab. Our first prototype tells its wearer when a plant needs water. Please do not test it on the healthiest plants. Choose a pot whose soil has already begun to dry, and compare the device with a simple finger test. Write down any disagreement. On Tuesday we will discuss those disagreements before changing the design. You do not need to repair a device yourself during the trial.`,
        ['What is the device designed to detect?|When a plant needs water|When a pot needs replacing|Whether a room is too bright|How quickly a plant is growing',
         'What type of pot should a tester choose?|One with soil beginning to dry|The one with the healthiest plant|One filled with water|One without any soil',
         'What comparison should the tester make?|Device reading versus a finger test|Price versus size|Wet soil versus plastic|Two different rooms',
         'What should testers do about a disagreement?|Record it for discussion|Repair the device straight away|Discard the result|Water every plant','On which day will the group discuss the results?::tuesday']],
      ['The new borrowing hour',`From next week, the tool library will open at six on Thursday evenings as well as on Saturday mornings. We added the evening slot after members told us they work on weekends. If you are returning a tool, put it on the inspection table, not back on the shelf. We check each tool before the next person takes it. New members can sign up in person; please bring proof of your address.`,
        ['Why was Thursday added?|Some members work at weekends|The library lost its Saturday room|The inspection table is broken|People wanted more tools on the shelf',
         'Where do returned items go?|The inspection table|The shelf|The entrance mat|The sign-up desk',
         'What happens before someone borrows a returned tool?|It is checked|It is replaced|The borrower buys it|The shelf is moved',
         'What must a new member bring?|Proof of address|A spare tool|A Saturday ticket|A library uniform','What time does the Thursday session start?::six|6|6 pm|six pm']],
      ['The river count',`On Sunday volunteers will count litter along the river. We have marked three short sections so groups can compare the same distances. Count each piece even if it is too large to remove. Photographs are useful for reporting a large object; please leave it in place. Last year bottle caps were the most common item. Bring a pencil, because felt-tip ink can run if the paper gets wet.`,
        ['Why use marked sections?|To compare equal distances|To ensure only large objects are visible|To keep the river closed|To measure the depth of the water',
         'What should someone do with a large object?|Count and report it, leaving it in place|Break it into pieces|Remove it without telling the group|Ignore it in the total',
         'What litter was most common last year?|Bottle caps|Drink cans|Paper bags|Fishing nets',
         'Why does the speaker recommend a pencil?|It avoids the problem of ink running on wet paper|Pencils are cheaper than bottles|The river team has no paper|Photography is not permitted','On what day will volunteers do the count?::sunday']]
    ],
    hl:[
      ['The untranslatable label',`When we invited multilingual visitors to name the same sculpture, the first batch of labels looked inconsistent. Some named the material; others described what the shape seemed to be doing. A translator could have aligned all the descriptions around one word, but that would have removed a result of the experiment. We kept the differences and added a key explaining the reasoning behind each label. Visitors now spend longer at the sculpture, although we cannot yet say whether they are studying the object or the labels.`,
        ['Why did the team keep the inconsistencies?|They were part of the experiment’s finding|The labels were too costly to print again|No translator could be found|The sculpture changed between visits',
         'What does the key explain?|The reasoning behind each description|How much the sculpture cost|Why one label won|Where to register as a visitor',
         'Which inference does the speaker explicitly avoid?|That longer visits mean more study of the object itself|That material terms differ from action terms|That translation choices can shape the outcome|That visitors spend longer at the display',
         'What contrast does the final sentence preserve?|Observed behaviour versus its uncertain interpretation|Translations versus the cost of materials|Staff attendance versus opening times|Labels on paper versus labels on screens','What did visitors name?::sculpture|the sculpture']],
      ['Travel in reverse',`My diary from the exchange began as a list of surprising customs. At the final meeting, our hosts read their own diary about us. They noticed how often we apologised before asking for help, a detail I had never considered a custom. I changed the title of my account from “How they live” to “What we noticed”. That did not make every interpretation equally persuasive. It helped me ask what each person had seen before judging why they had described it that way.`,
        ['What unsettles the narrator’s original perspective?|The hosts noticed a custom in the visitors’ behaviour|The exchange diary was lost|The organisers refused to meet|All the hosts agreed with the first account',
         'What did the visitors do before requesting help?|Apologised frequently|Wrote in a diary|Asked for permission to travel|Discussed the title aloud',
         'What does the new title emphasise?|Observation from a particular point of view|A complete account of all customs|The authority of the organisers|The rules of the exchange programme',
         'What claim is qualified at the end?|Considering perspective does not make every interpretation equally convincing|A diary can only describe one person|The hosts knew every detail of the visit|Changing a title always disproves an account','What text did both groups write?::diary|a diary|diaries']],
      ['The quieter alert',`Our bus app sent a vibration every time a route prediction changed. Some passengers liked the detail; others began ignoring even important alerts. The design team removed alerts about minor timing changes and let people request more frequent messages. Complaints fell, but one group still struggled: passengers who switched buses at a stop with no display. The team is now testing whether a different setting is needed during a connection, rather than drawing a single conclusion about how much information everybody wants.`,
        ['Why did some users ignore important alerts?|Frequent minor alerts had made them tune out|Route predictions never changed|The app could not vibrate|The stop display already warned them',
         'What initial setting did the team change?|It reduced routine notices about small timing changes|It removed every alert|It stopped sending route predictions|It blocked passengers from requesting notices',
         'Which users still faced a problem?|People transferring at a stop without a display|Drivers on the first bus|People with no need to transfer|Passengers travelling after a complaint was resolved',
         'Why test context-specific settings?|The useful amount of information can differ by situation|The team wants every app to display the same message|Complaints increased after each change|The team cannot distinguish a bus from a stop','How did the original app notify passengers without a sound?::vibration|a vibration']],
      ['A budget with two clocks',`Our school council used to fund the clubs that could spend their money by June. A gardening group proposed autumn planting and was told its plan looked unready. The next year we let groups explain why money would be useful after summer. Some applicants offered a clear seasonal reason and others only wanted extra time. A short explanation requirement did not remove the deadline entirely. It helped us decide when the deadline measured readiness and when it merely rewarded activities that happened to fit our calendar.`,
        ['Why did the gardening plan appear unready?|Its planting season did not fit the spending calendar|The group had no autumn plan|It had already spent the full budget|Planting supplies could only be purchased by June',
         'What did the revised process require?|An explanation for using funds after summer|A permanent waiver for every group|Two gardening proposals from each club|A smaller council budget',
         'What is the distinction made in the final sentence?|An indicator of preparedness versus a preference created by the timetable|A deadline in June versus an identical one in July|Autumn planting versus indoor study|Ready clubs versus clubs with too much money',
         'What does the speaker regard as the improvement?|Better judgement about exceptions to a shared rule|Removal of all deadlines|Guaranteeing funding to every applicant|Keeping the original rule unchanged','What growing season did the gardening group propose?::autumn|fall']],
      ['A meter is not a promise',`A hotel chain announced that its water use per occupied room had fallen. The chain’s figures were accurate, but it had opened two more hotels; its total consumption was higher. One resident argued that comparisons per room encouraged efficiency. Another accepted that point but asked whether the local reservoirs could provide the higher total. Those positions are compatible. The public report now includes both figures and explains that a ratio and a total answer different questions about exactly the same activity.`,
        ['Why could total consumption rise despite the reported efficiency gain?|The chain expanded its operations|The figures were not accurate|The chain stopped counting occupied rooms|The reservoirs supplied less water per room',
         'What benefit does the first resident see in the ratio?|It encourages efficiency per occupied room|It shows the exact capacity of the reservoirs|It proves expansion is always harmful|It replaces the need for a total',
         'What concern motivates the second resident?|Whether local supplies can serve the overall demand|Whether occupied rooms are comfortable|Whether each guest receives the same meter reading|Whether hotels can open early',
         'Why does the report give both figures?|They answer distinct questions and can both be true|Reports are required to contain two copies of every figure|Neither figure can be independently measured|A higher total makes the ratio impossible','What local resources are mentioned in the second view?::reservoirs|local reservoirs|the reservoirs']]
    ]
  };
  const themes=[
    ['Identities','身份认同',
      'a student club decides whether to ask new members how they want their names pronounced',
      'the school magazine has shortened multilingual contributors’ names in its search index',
      'a contributor can keep an original spelling and add a separate phonetic guide',
      ['Names checked in advance','Names corrected later'],[18,7],
      'Mara was asked to read the winners’ names from a sheet. She paused at the one she knew best. It was her brother’s name, printed without its first syllable. He caught her eye from the back of the room and nodded, as though the question she was about to ask belonged to both of them.'],
    ['Experiences','经历',
      'a visiting class can spend its last afternoon on a fast tour or one extended conversation with local students',
      'a travel club’s edited exhibition has removed visitors’ accounts of moments when they misunderstood local customs',
      'one participant describes a misunderstanding and explains what a later conversation changed',
      ['Stops on the fast tour','Stops on the conversation route'],[8,2],
      'On the last evening Ravi packed the same map he had carried on the first day. It was torn along the route he no longer took. He had pencilled a bench into a blank square, though there was nothing to see there except the neighbour who had sat down beside him each morning.'],
    ['Human ingenuity','人类创造力',
      'a homework group tries a shared translation tool and notices that some students accept the first suggestion',
      'a youth innovation fair wants to compare products by speed while participants argue for measuring independent judgement too',
      'a second test asks users to explain why they rejected an initial suggestion',
      ['Users who tried the tool','Users who compared alternatives'],[24,11],
      'The machine returned the sentence before Lena had finished reading her own. She copied the first three words and then stopped. The next word was perfectly ordinary, which was what made it wrong. The person she was writing to would have noticed the difference before noticing any mistake in spelling.'],
    ['Social organization','社会组织',
      'a youth council considers accepting written comments alongside speeches at evening meetings',
      'a committee’s online consultation sorts replies by reactions, and arguments made later receive less attention',
      'a trial alternates the order of contributions and records who gets a response',
      ['Spoken contributions','Written contributions'],[12,17],
      'When the chair called for anyone else, Leila put her thumb on the corner of her folded note. Two people stood. Her neighbour did not. He had spent the whole bus ride helping her find the right words, and now he moved his cup away from the paper so she had room to slide it forward.'],
    ['Sharing the planet','共享地球',
      'a community garden has to choose where to keep bare soil while spreading leaves to save water',
      'a city counts restored wetland by surface area, while residents want it to measure whether wildlife can move between pools',
      'the review shows the area restored alongside the number of routes that remain connected at low tide',
      ['Covered beds retaining moisture','Uncovered beds retaining moisture'],[14,6],
      'The first pool was still there. From the bridge, so was the second. At low water, however, the channel between them showed a bright stripe of dry mud. Jo drew the two patches on the back of a notice and decided that the line she could not draw mattered as much as either shape.']
  ];
  const forms=[
    ['a proposal to the people making the decision','Recommend a trial and explain how to measure its effect.','I propose a four-week trial with one clear measure of success.'],
    ['a feature article for the student magazine','Explain why reasonable people might disagree and include a concrete example.','The disagreement is easiest to understand through the experience of one student.'],
    ['a speech to a student audience','Acknowledge a concern and end with a specific action the audience could take.','Before we decide, think about who is affected and who has had a chance to speak.'],
    ['a letter to a local organizer','Describe the concern respectfully and request one practical change.','I am writing to ask for a small change that we can test before making it permanent.'],
    ['an online discussion post for students','Explain your initial reaction, then show what evidence could change your mind.','At first I supported the simplest option, but one detail made me reconsider.']
  ];
  const angles=[
    ['Describe one detail from the stimulus and explain why it matters.','Which detail could a different reader interpret differently?','One detail matters because it reveals what the people in the situation value.'],
    ['Compare two possible perspectives on the situation.','What experience might explain the difference between the perspectives?','One person might value the result, while another might care about how it was reached.'],
    ['Connect the stimulus to a realistic experience or community example.','Where does the comparison stop working?','A comparable situation in another community helps show why the issue is not limited to this example.'],
    ['Explain a possible response and weigh one drawback.','What information would tell you whether the response worked?','A small trial would reveal whether the change addresses the real problem.'],
    ['Explain what the stimulus leaves unclear and suggest one question to investigate.','How would a different answer change your view?','I would ask why the people involved made that choice before assuming what it means.']
  ];
  const routes=[
    {id:'ib-b-sl',title:'IB English B · SL',skills:['reading','listening','writing','speaking']},
    {id:'ib-b-hl',title:'IB English B · HL',skills:['reading','listening','writing','speaking']}
  ];
  const objective=(source,id,theme,skill)=>source[2].map((line,i)=>{
    const [prompt,remainder]=line.split('::');
    if(remainder) return {id:id+'-'+(i+1),theme,skill,prompt,answers:remainder.split('|')};
    const [question,correct,...wrong]=line.split('|');
    const answer=(i+Number(id.at(-1)))%4;
    wrong.splice(answer,0,correct);
    return {id:id+'-'+(i+1),theme,skill,prompt:question,options:wrong,answer};
  });
  const banks=Object.fromEntries(routes.map((route,index)=>{
    const tier=index?'hl':'sl';
    const groups=[];
    for(const [i,[name,zh,sl,hl,evidence,labels,counts,extract]] of themes.entries()){
      const theme={name,zh};
      for(const [skill,sources] of [['reading',reading],['listening',listening]]){
        const material=sources[tier][i],id=route.id+'-'+skill+'-'+(i+1);
        groups.push({
          id,skill,theme,title:material[0],body:material[1],
          audio:skill==='listening'?'english-audio-'+tier+'-'+(i+1)+'.wav':'',
          tasks:objective(material,id,theme,skill)
        });
      }
      const scenario=index?hl:sl;
      const writingId=route.id+'-writing-'+(i+1);
      groups.push({id:writingId,skill:'writing',theme,title:name,body:'',tasks:forms.map(([format,brief,opening],j)=>({
        id:writingId+'-'+(j+1),theme,skill:'writing',
        prompt:`Scenario: ${scenario}. Write ${format}. ${brief}`,
        target:index?[450,600]:[250,400],
        checklist:['Make the text type and intended audience clear.','Develop a concrete example rather than only stating an opinion.',brief,'Use paragraphs to develop a clear sequence of ideas.'],
        model:`${opening} One concrete option is this: ${evidence}. Explain who this would help, what it might miss, and how the reader could respond.`
      }))});
      const speakingId=route.id+'-speaking-'+(i+1);
      groups.push({id:speakingId,skill:'speaking',theme,title:name,
        body:index?extract:'',visual:index?null:{labels,counts},
        tasks:angles.map(([prompt,followup,opening],j)=>({
          id:speakingId+'-'+(j+1),theme,skill:'speaking',prompt,followup,
          checklist:['Begin with a clear response to the prompt.','Refer to a specific detail in the stimulus.','Explain your reasoning and respond to the follow-up in your own words.'],
          model:index?`${opening} In the extract, pay attention to the final action or image. Explain how it changes the way you understand what happened at the beginning.`
            :`${opening} The two values shown are ${counts[0]} and ${counts[1]}. Explain what the contrast shows and mention a conclusion that the figures alone cannot support.`
        }))
      });
    }
    return [route.id,groups];
  }));
  globalThis.EachVeyaEnglishIB={routes,banks,reading,objective};
})();
