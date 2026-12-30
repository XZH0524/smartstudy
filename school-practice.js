(function () {
  'use strict';
  const { questions, bilingual: bi } = globalThis.SmartStudyData;
  const same = value => bi(value, value);
  const sets = [];

  function add(id, subject, topic, stage, level, title, body, items, revision = {}) {
    const material = { title, body };
    const entries = items.map(({ prompt, explanation, ...answer }, index) => ({
      id: 'school-' + id + '-' + (index + 1), subject, topic, level, prompt, explanation, material,
      schoolSet: id, focusOnly: true, skill: answer.fields ? 'calculation' : 'reasoning', curriculumRefs: [],
      ...(subject === 'english' ? { track: 'cefr', ...(topic === 'reading' ? { passageId: 'school-' + id } : {}) } : {}),
      ...answer
    }));
    const current = entries.map((question, index) => {
      const changes = revision[index + 1];
      if (!changes) return { ...question, focusOnly: false, reviewedSchool: true };
      questions.push({ ...question, retired: true });
      return { ...question, ...changes, id: question.id + '@2', originalId: question.id, version: 2,
        focusOnly: false, reviewedSchool: true };
    });
    questions.push(...current);
    sets.push({ id, subject, stage, level, title, ids: current.map(question => question.id) });
  }

  function choice(prompt, options, answer, explanation) {
    return { prompt: same(prompt), options: options.map(same), answer, explanation };
  }

  function fill(prompt, explanation, fields, type) {
    return { prompt, explanation, format: fields.length > 1 ? 'calculation' : 'fill',
      fields: fields.map(([zh, en, expected]) => ({ label: bi(zh, en), expected, ...(type ? { type } : {}) })) };
  }

  add('radio', 'english', 'vocabulary', 'junior', 'A2', bi('第一次直播', 'On Air'), same(
    'I had practised my lines all week, but when the red light came on, my hands began to shake. It was my first time on school radio. I looked down at my notes. The page was (1) ___. I had put it on the desk with the writing facing down!\n\n' +
    'I quickly turned it over and began to read. Halfway through the weather report, I heard a strange sound. My partner Ben was tapping his pen. I pointed at the pen and he (2) ___ at once. The room was quiet again.\n\n' +
    'After the show, Ben played the recording. I expected to hear a long silence at the start. In fact, the pause lasted just two (3) ___. “It felt like an hour!” I said. The next Friday, when Ben asked who wanted to read the news, I put up my (4) ___ before anyone else.'
  ), [
    choice('Which word fits gap (1)?', ['wet', 'blank', 'full', 'missing'], 1,
      bi('有字的一面朝下，所以看到的是空白的一面。纸还在桌上，排除 missing。', 'The writing was face down. The page was there, but the side facing up was blank.')),
    choice('Which word fits gap (2)?', ['shouted', 'continued', 'stopped', 'arrived'], 2,
      bi('下句说房间又安静了，说明 Ben 停止了敲笔。', 'The room became quiet again, so Ben stopped tapping.')),
    choice('Which word fits gap (3)?', ['seconds', 'days', 'hours', 'weeks'], 0,
      bi('just 表示实际停顿很短，和感觉像一小时形成反差。', 'Just two seconds contrasts with the hour the pause seemed to last.')),
    choice('Which word fits gap (4)?', ['voice', 'desk', 'light', 'hand'], 3,
      bi('Ben 在招募播音员，put up my hand 表示举手自荐。', 'Ben asks for a volunteer. Putting up a hand means offering to do the job.'))
  ]);

  add('club', 'english', 'reading', 'junior', 'A2', bi('周六活动公告', 'Saturday Workshops'), same(
    'SATURDAY WORKSHOPS • River Library\nBook one activity online by Thursday at 6 pm. Both activities are free. Please arrive ten minutes before your activity begins.\n\n' +
    'Map Makers • 9:30–10:30 • Room 2\nDraw a map of your favourite walk. We provide paper and pencils. Bring a photo of a place on your walk.\n\n' +
    'Sound Hunters • 10:00–11:30 • Meet at the front gate\nRecord sounds in the park. Bring headphones. We have recorders for everyone. If it rains, meet in Room 3 instead and make a sound story indoors.\n\n' +
    'Friday update: Rain is expected. Sound Hunters will follow the indoor plan. All times stay the same.'
  ), [
    choice('When can a student still book a place?', ['Thursday at 5 pm', 'Thursday at 7 pm', 'Friday at noon', 'Saturday at 9 am'], 0,
      bi('截止时间是周四下午六点。周五的通知只调整活动地点。', 'Booking closes at 6 pm on Thursday. The Friday update only changes the meeting place.')),
    choice('What should a Map Makers student bring?', ['A pencil', 'A recorder', 'A photo', 'A sheet of paper'], 2,
      bi('图书馆提供纸和笔，参加者自带沿途照片。', 'Paper and pencils are provided. Each participant brings a photo from the walk.')),
    choice('Where and when should Sound Hunters meet after the update?', ['At the gate at 9:50', 'In Room 3 at 9:50', 'In Room 2 at 9:20', 'In Room 3 at 10:10'], 1,
      bi('周五通知启用室内方案，地点改为 3 室。10 点开始，提前十分钟即 9:50。', 'The update moves the group to Room 3. Ten minutes before 10:00 is 9:50.')),
    choice('Even without the one-activity rule, why could a student not attend both sessions in full?', ['They cost too much.', 'They are in different towns.', 'Both require a recorder.', 'Their times overlap.'], 3,
      bi('第一场 10:30 结束，第二场 10:00 开始，中间有半小时重叠。', 'Both sessions run between 10:00 and 10:30.'))
  ]);

  add('queue', 'english', 'reading', 'junior', 'B1', bi('午餐排队调查', 'A Shorter Queue?'), same(
    'The school lunch line often stretched down the stairs. The student council suggested putting a menu at the start of the line so that students could choose their food before reaching the counter.\n\n' +
    'On Monday, without the sign, the team timed 30 students. Their average wait was eight minutes. On Tuesday, with the sign, the average for another 30 students was five minutes. “Our sign saved three minutes per person,” said Leo.\n\n' +
    'Mina was not so sure. She had noticed that a second counter was open on Tuesday. “That could explain the change,” she said. The team decided to run another test over four days, with two counters open each day. They would display the menu on two of those days and time students at the same hour each day.\n\n' +
    'Leo took down his poster announcing the result. In its place he put a question: “Can a menu save us time?”'
  ), [
    choice('How was the sign expected to shorten the wait?', ['By opening another counter.', 'By helping students decide earlier.', 'By moving lunch to a later hour.', 'By offering fewer dishes.'], 1,
      bi('第一段说明菜单让学生在到达窗口前选好食物。', 'The first paragraph says students could choose before reaching the counter.')),
    choice('What do the first two days of data show for certain?', ['Everyone saved three minutes.', 'The sign alone reduced waiting time.', 'The two groups ate the same food.', 'The average wait was shorter on Tuesday.'], 3,
      bi('8 分钟和 5 分钟是两组平均值，无法推出每个人都节省了时间，也无法确定唯一原因。', 'The two averages show a difference between groups, not the effect on each person or its cause.')),
    choice('Why will the team keep two counters open every day in the next test?', ['To keep another possible cause of the change constant.', 'To make the sign easier to read.', 'To double the number of students timed.', 'To make every wait exactly five minutes.'], 0,
      bi('第二个窗口也可能缩短排队时间。固定窗口数后，两种菜单条件更好比较。', 'The extra counter could also reduce waiting. Keeping the number fixed makes the comparison fairer.')),
    choice('What does Leo’s new poster suggest?', ['He thinks the menu has failed.', 'He wants to stop the study.', 'He is willing to check his first conclusion.', 'He believes all students prefer two counters.'], 2,
      bi('Leo 把宣布结果的海报换成疑问句，说明他愿意重新验证原来的结论。', 'Replacing a claim with a question shows Leo is ready to test his conclusion again.'))
  ]);

  add('repair', 'english', 'reading', 'junior', 'A2', bi('修理午间角', 'The Lunch Repair Corner'), same(
    'When Ava broke the zip on her pencil case, she planned to buy another one. On Tuesday, however, she noticed a sign outside the art room: “Repair Corner, Thursday lunchtime. Bring one small item.” She decided to wait.\n\n' +
    'On Thursday, an older student showed Ava how to sew a small button next to the broken zip. The button held the case shut. “It does not have to look new,” the student said. “It just has to work.” Another visitor, Ben, brought a toy car. There were no spare wheels, so he made one from a bottle cap.\n\n' +
    'At first the teachers expected only a few visitors, but nearly twenty students came. Next month, they plan to put a box outside the art room for spare buttons, string and caps. Students can leave useful things there even if they cannot attend at lunchtime.'
  ), [
    choice('Why did Ava decide to wait before buying a new pencil case?', ['The shop was closed.', 'She saw a notice about a repair session.', 'A teacher gave her a new case.', 'Ben offered her a toy car.'], 1,
      bi('第一段说她看到修理活动海报，因此决定等到周四。', 'The notice announced a repair session on Thursday, and Ava decided to wait.')),
    choice('What did Ben use for a wheel?', ['A zip.', 'A button.', 'A bottle cap.', 'A piece of string.'], 2,
      bi('第二段最后一句指出 Ben 用瓶盖做轮子。', 'The second paragraph says he made a wheel from a bottle cap.')),
    choice('What can students do if they cannot attend at lunchtime next month?', ['Leave useful materials in a box.', 'Send their broken items to a shop.', 'Join an extra Tuesday session.', 'Borrow a toy from the art room.'], 0,
      bi('最后一段说明不能到场的学生也可把材料投进收集箱。', 'The last sentence says students can leave supplies even if they cannot attend.')),
    choice('What is the main idea of the passage?', ['Old toys are worth a lot of money.', 'Art lessons should last longer.', 'Schools should stop using buttons.', 'Students find simple ways to make broken things useful again.'], 3,
      bi('全文用两个修理故事和后续计划说明小物品可以修好继续用。', 'The two repairs and the supply-box plan show how students keep broken things useful.'))
  ]);

  add('library', 'english', 'reading', 'junior', 'A2', bi('图书馆送书车', 'Books on Wheels'), same(
    'Last spring, the town library sent a book cart to Lake Park every Saturday. It carried fifty books, and visitors could borrow two at a time. Volunteers first parked it near the main gate. Many people passed it there, but few stopped.\n\n' +
    'Nora, a volunteer, asked several parents about the cart. Most were hurrying toward the playground and did not want to carry books while their children played. The following week, she moved the cart next to the playground and put three chairs beside it. Children began reading while their parents rested.\n\n' +
    'By June, the cart was lending nearly twice as many books each weekend as it had near the gate. Nora did not buy extra books. Instead, she asked visitors what they wanted and changed half the books each Saturday. The library will try the same idea at another park next spring.'
  ), [
    choice('Where was the cart at first?', ['At the playground.', 'Inside the library.', 'Beside the lake.', 'Near the main gate.'], 3,
      bi('第一段交代了送书车起初停在公园正门附近。', 'The first paragraph gives the main gate as its first location.')),
    choice('Why did many parents pass the cart without stopping?', ['They already had library books.', 'They were on their way to the playground.', 'They could only borrow one book.', 'The books were all for adults.'], 1,
      bi('家长急着去游乐场，也不愿在孩子玩耍时拿着书。', 'The parents were hurrying to the playground and did not want to carry books while the children played.')),
    choice('How did Nora change the selection of books?', ['She bought new books each weekend.', 'She kept only the five most popular books.', 'She changed half the books based on visitors’ requests.', 'She took away all the children’s books.'], 2,
      bi('最后一段说明 Nora 征求读者意见，并在每个周六换掉一半的书。', 'Nora asked what visitors wanted and changed half of the books each Saturday.')),
    choice('What lesson does the story suggest?', ['A service can improve when it fits people’s habits.', 'A service needs more supplies to succeed.', 'Most families prefer to read at home.', 'A busy location always works best.'], 0,
      bi('正门人流量大却不适合停留。搬到游乐场旁后，服务才适应家庭的活动习惯。', 'A convenient place to stop and a useful selection mattered more than heavy foot traffic.'))
  ]);

  add('shade', 'english', 'reading', 'senior', 'B1', bi('两条上学路', 'Two Routes to School'), same(
    'The student council wanted to recommend a cooler walking route to school during hot weather. An online map showed that Oak Street was shorter than Canal Road by about two minutes. Several students assumed that it would also be more comfortable, since a shorter trip meant less time outside.\n\n' +
    'To test that idea, two groups walked the routes at the same time on five sunny afternoons. Each group used the same kind of thermometer and followed the same pace. Oak Street had almost no trees, while most of Canal Road ran under trees. The groups swapped routes halfway through the week so that the results would not depend on which group took the readings. On all five days, Canal Road felt cooler to most walkers, even though the air-temperature readings were often close.\n\n' +
    'The council pointed out that a thermometer reading alone does not describe what a walker experiences. Direct sunlight can warm the skin even when the air temperature is similar. It recommended Canal Road for hot, sunny days, but kept Oak Street on the map as the quicker route when shade was less important.'
  ), [
    choice('What assumption did some students make at the beginning?', ['The two roads were equally long.', 'The shorter walk would feel more comfortable.', 'The tree-covered road would take less time.', 'The thermometers would give different readings.'], 1,
      bi('第一段把“少在户外两分钟”和“更舒服”联系起来，正是他们要检验的假设。', 'They assumed that spending less time outdoors would make the walk more comfortable.')),
    choice('Why did the groups swap routes?', ['To keep one group from affecting the comparison.', 'To avoid walking at the same pace.', 'To collect readings on a rainy day.', 'To make both routes take two minutes.'], 0,
      bi('换组可减少不同组的测量方式对结果造成的影响。', 'Swapping reduces the chance that the result is caused by differences between the groups.')),
    choice('What did the measurements and reports show together?', ['The shorter route always had cooler air.', 'The longer route was cooler only when the air reading was lower.', 'Walkers could feel a difference despite similar air readings.', 'People reported identical experiences on the two roads.'], 2,
      bi('第二段说读数常接近，但多数人仍觉得 Canal Road 更凉快。', 'The air readings were often close, yet most walkers found Canal Road cooler.')),
    choice('Which title best reflects the writer’s main point?', ['Why Oak Street Should Be Closed', 'A Guide to Buying Thermometers', 'Five Ways to Walk Faster', 'Choosing a Walking Route Takes More Than Measuring Distance'], 3,
      bi('文章通过比较说明，选路还要考虑遮阴和行走体验。', 'The comparison shows that distance alone misses factors like shade and comfort.'))
  ]);

  add('museum', 'english', 'reading', 'senior', 'B2', bi('博物馆的慢路线', 'A Slower Route through the Museum'), same(
    'On busy Saturdays, visitors to a small city museum hurried past most objects and formed a queue in front of a famous painting. The museum’s director had expected the painting to draw attention. What surprised her was how little visitors remembered about anything else. In brief exit interviews, many could name the painting, but struggled to describe a second object.\n\n' +
    'A curator proposed a “slow route”: instead of sending visitors from one famous object to another, a free card would ask them to spend several minutes looking closely at three ordinary pieces. One prompt asked which marks on a clay bowl might have been left by its maker. Another invited visitors to compare how two everyday tools had been repaired. The prompts were deliberately open; the curator wanted visitors to test an idea against what they could see.\n\n' +
    'After six weeks, interviews showed that card users could describe more details. This did not prove that the card caused the difference, because visitors chose whether to pick one up. People already interested in looking closely might have been more likely to use it. The museum plans to hand cards to every other visitor next month and repeat the interviews before deciding whether to make the route permanent.'
  ), [
    choice('What problem led the museum to try a slow route?', ['The famous painting attracted too few visitors.', 'The museum had too few everyday objects.', 'Visitors remembered little about the other exhibits.', 'Exit interviews took too much time.'], 2,
      bi('第一段说许多人只记住名画，无法描述另一件展品。', 'Many interviewees remembered the painting but could not describe another exhibit.')),
    choice('Why were the card prompts deliberately open?', ['To see how quickly visitors could leave.', 'To let visitors form and test ideas using visible details.', 'To give visitors the single correct explanation.', 'To encourage visitors to read more labels.'], 1,
      bi('第二段最后一句说明，策展人希望参观者用观察到的细节检验想法。', 'The curator wanted visitors to compare their ideas with evidence from the objects.')),
    choice('What limited the conclusion after six weeks?', ['Visitors selected themselves into the card group.', 'The museum did not ask about exhibit details.', 'The prompts changed every Saturday.', 'All visitors received a card.'], 0,
      bi('领卡由参观者自己决定，两组原本对细看展品的兴趣可能不同。', 'People chose whether to take a card, so the groups could already differ in interest.')),
    choice('Why will the museum offer a card to every other visitor?', ['To shorten the painting queue.', 'To replace the old exit interviews.', 'To reduce the effect of who chooses to take a card.', 'To remove all choices from the museum visit.'], 2,
      bi('按顺序轮流发卡可减轻发卡对象完全由个人兴趣决定的问题。', 'Alternating offers reduces the role of visitors’ initial interest in who receives a card.'))
  ]);

  const gardenTitle = bi('校园菜园', 'The School Garden');
  const gardenBody = 'Our school garden (1) ___ (open) last April. Every Friday, our science teacher (2) ___ (bring) a group there after lunch. The taller plants grow next (3) ___ the wall. Last week we grew enough beans (4) ___ (share) with another class.';
  const revisedGarden = { material: { title: gardenTitle, body: same(gardenBody.replace('Our school garden (1) ___ (open)', 'Our school (1) ___ (open) a garden')) } };
  add('garden', 'english', 'grammar', 'junior', 'A2', gardenTitle, same(
    gardenBody
  ), [
    fill(bi('填第 1 空，用 open 的适当形式。', 'Fill blank 1 with the correct form of open.'), bi('last April 是过去时间，用 opened。','“Last April” calls for the past simple “opened”.'), [['□','□','opened']], 'text'),
    fill(bi('填第 2 空，用 bring 的适当形式。', 'Fill blank 2 with the correct form of bring.'), bi('Every Friday 表示习惯，单数主语对应 brings。','The regular action takes “brings” with a singular subject.'), [['□','□','brings']], 'text'),
    fill(bi('填第 3 空，补一个介词。', 'Fill blank 3 with a preposition.'), bi('next to 表示在……旁边。','“Next to” means beside.'), [['□','□','to']], 'text'),
    fill(bi('填第 4 空，用 share 的适当形式。', 'Fill blank 4 with the correct form of share.'), bi('enough + 名词 + to do 表示足够做某事。','“Enough” plus the noun can be followed by the infinitive “to share”.'), [['□','□','to share']], 'text')
  ], {
    1: { ...revisedGarden, prompt: bi('填第 1 空，用 open 的一般过去时。', 'Fill blank 1 with the past simple form of open.') },
    2: revisedGarden,
    3: revisedGarden,
    4: { ...revisedGarden,
      prompt: bi('填第 4 空，用 to 加 share 的适当形式。', 'Fill blank 4 with to and the correct form of share.') }
  });

  add('journals', 'english', 'grammar', 'senior', 'B1', bi('观鸟日志', 'The Bird Journal'), same(
    'In May, a group of students set out (1) ___ (record) the birds in their neighbourhood. The first photographs (2) ___ (take) from the school roof last Friday. The team now meets (3) ___ (regular) to compare its records. The project has changed the way (4) ___ which the students notice their surroundings.'
  ), [
    fill(bi('填第 1 空，用 record 的适当形式。','Fill blank 1 with the correct form of record.'),bi('set out to do 表示着手做某事。','“Set out to do” means to start with that aim.'),[['□','□','to record']],'text'),
    fill(bi('填第 2 空，用 take 的适当形式。','Fill blank 2 with the correct form of take.'),bi('照片是被拍摄的，last Friday 指过去，用 were taken。','The plural photographs were acted on in the past: “were taken”.'),[['□','□','were taken']],'text'),
    fill(bi('填第 3 空，用 regular 的适当形式。','Fill blank 3 with the correct form of regular.'),bi('修饰动词 meets，用副词 regularly。','The verb “meets” is modified by the adverb “regularly”.'),[['□','□','regularly']],'text'),
    fill(bi('填第 4 空，补一个介词。','Fill blank 4 with a preposition.'),bi('the way in which 表示方式。','The fixed construction is “the way in which”.'),[['□','□','in']],'text')
  ], { 2: { prompt: bi('填第 2 空，用 be 和 take 构成一般过去时的被动形式。', 'Fill blank 2 with the past simple passive of take, using be.') } });

  function number(zh, en, expected, reasonZh, reasonEn, unit = '') {
    const label = unit ? '□ ' + unit : '□';
    return fill(bi(zh, en), bi(reasonZh, reasonEn), [[label, label, expected]]);
  }

  add('ticket-sales', 'math', 'algebra', 'junior', 'L2', bi('售票总价与一元一次方程', 'Ticket sales and linear equations'), bi(
    '学校演出共卖出 18 张票。学生票每张 6 元，成人票每张 10 元，总收入 132 元。',
    'A school show sold 18 tickets. Student tickets cost 6 yuan each and adult tickets cost 10 yuan each. Total revenue was 132 yuan.'
  ), [
    number('如果 18 张全是学生票，总收入是多少？', 'How much would all 18 tickets earn at the student price?', 108, '18 × 6 = 108 元。', '18 × 6 = 108 yuan.', 'CNY'),
    fill(bi('设成人票卖出 x 张，将收入方程化为 ax = b，填写 a 和 b。','Let x be the number of adult tickets. Rewrite the revenue equation as ax = b. Enter a and b.'),
      bi('6(18 − x) + 10x = 132，展开并减去 108，得到 4x = 24。','Expand 6(18 − x) + 10x = 132 and subtract 108 from both sides to get 4x = 24.'),
      [['a = □','a = □',4],['b = □','b = □',24]]),
    number('卖出了多少张成人票？', 'How many adult tickets were sold?', 6, '4x = 24，所以 x = 6。检验：12 × 6 + 6 × 10 = 132。', '4x = 24 gives x = 6. Check: 12 × 6 + 6 × 10 = 132.')
  ], { 2: { prompt: bi('设成人票卖出 x 张。展开 6(18 − x) + 10x = 132，合并 x 项，再将 108 移到右边。填写所得 ax = b 的 a、b。',
    'Let x be the number of adult tickets. Expand 6(18 − x) + 10x = 132, combine the x terms and subtract 108 from both sides. Enter a and b in the resulting ax = b.') } });

  add('fountain', 'math', 'functions', 'senior', 'L4', bi('二次函数与抛物线', 'Quadratic functions and a parabola'), bi(
    '一股喷泉的水沿抛物线运动。距出水口的水平距离为 x 米时，水流离地高度为 h(x) = −x² + 6x 米，其中 0 ≤ x ≤ 6。',
    'A fountain jet follows a parabola. Its height in metres is h(x) = −x² + 6x, where x is the horizontal distance in metres from the nozzle and 0 ≤ x ≤ 6.'
  ), [
    number('当 x = 1 时，水流高度是多少？', 'What is the height when x = 1?', 5, '代入 x = 1，得 −1 + 6 = 5。', 'Substitute x = 1: −1 + 6 = 5.', 'm'),
    fill(bi('用配方法写成 h(x) = −(x − p)² + q，求 p、q。','Complete the square to write h(x) = −(x − p)² + q. Find p and q.'),
      bi('−x² + 6x = −(x² − 6x + 9) + 9 = −(x − 3)² + 9。','−x² + 6x = −(x² − 6x + 9) + 9 = −(x − 3)² + 9.'),
      [['p = □','p = □',3],['q = □','q = □',9]]),
    number('水流高度为 8 米时，两个对应位置的水平距离相差多少米？', 'At height 8 m, how far apart are the two horizontal positions?', 2,
      '令 −(x − 3)² + 9 = 8，得 x = 2 或 4，相差 2 米。', 'Solving −(x − 3)² + 9 = 8 gives x = 2 and x = 4, a separation of 2 m.', 'm')
  ]);

  add('resistor', 'physics', 'ohmic-current', 'junior', 'L3', bi('伏安数据与电阻', 'Voltage, current and resistance'), bi(
    '某定值电阻温度保持不变。三次测量如下。\n电压 U（V）：1.5、3.0、4.5\n电流 I（A）：0.15、0.30、0.45',
    'A fixed resistor stays at a constant temperature. Three pairs of readings were recorded.\nVoltage U (V): 1.5, 3.0, 4.5\nCurrent I (A): 0.15, 0.30, 0.45'
  ), [
    number('用第 2 组数据求电阻。','Use the second pair to find the resistance.',10,'R = U/I = 3.0/0.30 = 10 Ω。','R = U/I = 3.0/0.30 = 10 Ω.','Ω'),
    number('电压升到 6.0 V 时，电流是多少？','Find the current at 6.0 V.',0.6,'同一电阻的 R 为 10 Ω。I = 6.0/10 = 0.60 A。','The same resistor has R = 10 Ω. I = 6.0/10 = 0.60 A.','A'),
    number('根据这三组数据，电压增加到原来的 3 倍时，电流增加到原来的几倍？','For these readings, by what factor does the current change when the voltage triples?',3,
      '4.5 V 是 1.5 V 的 3 倍，0.45 A 也是 0.15 A 的 3 倍。','4.5 V is three times 1.5 V, and 0.45 A is three times 0.15 A.')
  ]);

  add('cart', 'physics', 'forces-motion', 'senior', 'L4', bi('小车的受力与加速度', 'A cart’s forces and acceleration'), bi(
    '质量 2 kg 的小车在水平轨道上从静止开始运动。它受到 10 N 的水平拉力和 2 N 的恒定阻力，两力方向相反。拉力持续 3 s。',
    'A 2 kg cart starts from rest on a horizontal track. A horizontal pull of 10 N acts for 3 s. Constant resistance of 2 N acts in the opposite direction.'
  ), [
    number('小车受到的水平合力大小是多少？','Find the magnitude of the net horizontal force.',8,'方向相反，合力为 10 − 2 = 8 N，方向与拉力相同。','The forces oppose one another, so the net force is 8 N in the direction of the pull.','N'),
    fill(bi('求小车的加速度大小和 3 秒末的速率。','Find the magnitude of the acceleration and the speed at 3 s.'),
      bi('a = F/m = 8/2 = 4 m/s²。由静止开始，v = at = 4 × 3 = 12 m/s。','a = F/m = 4 m/s². Starting from rest, v = at = 12 m/s.'),
      [['加速度 □ m/s²','Acceleration □ m/s²',4],['速率 □ m/s','Speed □ m/s',12]]),
    number('前 3 秒小车移动多少米？','How far does the cart travel in the first 3 s?',18,
      '从静止做匀加速运动，距离为 ½at² = ½ × 4 × 9 = 18 m。','From rest at constant acceleration, distance is ½at² = 18 m.','m')
  ]);

  add('salt', 'chemistry', 'mass-percentage', 'junior', 'L3', bi('溶液中溶质的质量分数', 'Mass percentage in a solution'), bi(
    '一份盐水由 12 g 食盐和 108 g 水组成，食盐完全溶解。下面只讨论给定的数据。',
    'A solution contains 12 g of dissolved salt and 108 g of water. Use the supplied data.'
  ), [
    number('溶液质量是多少？','Find the mass of the solution.',120,'盐和水的质量相加：12 + 108 = 120 g。','Add the salt and water: 12 + 108 = 120 g.','g'),
    number('食盐的质量分数是多少？填百分数的数值。','Enter the numerical value of the salt percentage by mass.',10,'12/120 × 100% = 10%。','12/120 × 100% = 10%.','%'),
    number('若只少了 20 g 水，食盐仍完全溶解，新的质量分数是多少？','If only 20 g of water is lost and all salt stays dissolved, what is the new mass percentage?',12,
      '食盐仍是 12 g，溶液质量变成 100 g，所以质量分数为 12%。','Salt stays at 12 g while the solution becomes 100 g, so the new percentage is 12%.','%')
  ]);

  add('dilution', 'chemistry', 'amount-concentration', 'senior', 'L4', bi('物质的量浓度与稀释', 'Molar concentration and dilution'), bi(
    '有 50.0 mL 浓度为 0.40 mol/L 的氯化钠溶液。加水后，溶液的最终体积为 200.0 mL。假设没有溶质损失。',
    'A 50.0 mL sample contains sodium chloride at 0.40 mol/L. Water is added until the final solution volume is 200.0 mL. Assume no solute is lost.'
  ), [
    number('50.0 mL 等于多少升？','Convert 50.0 mL to litres.',0.05,'1 L = 1000 mL，所以 50.0 mL = 0.0500 L。','Divide by 1000 to get 0.0500 L.','L'),
    fill(bi('求稀释前溶质的物质的量和稀释后的浓度。','Find the amount of solute before dilution and its concentration afterwards.'),
      bi('n = cV = 0.40 × 0.0500 = 0.020 mol。用 0.2000 L 除总量，即 0.020 ÷ 0.2000 = 0.10 mol/L。','n = cV = 0.020 mol. Divide the amount by the final volume, 0.2000 L, to get 0.10 mol/L.'),
      [['物质的量 □ mol','Amount □ mol',0.02],['浓度 □ mol/L','Concentration □ mol/L',0.1]]),
    number('从稀释后均匀溶液中取 25.0 mL，其中溶质有多少摩尔？','How many moles of solute are in 25.0 mL of the diluted solution?',0.0025,
      '25.0 mL = 0.0250 L，n = 0.10 × 0.0250 = 0.0025 mol。','25.0 mL = 0.0250 L, so n = 0.10 × 0.0250 = 0.0025 mol.','mol')
  ]);

  add('seedlings', 'biology', 'plant-energy', 'junior', 'L3', bi('幼苗对照实验读数', 'Reading a controlled seedling experiment'), bi(
    '三组同种幼苗长了 7 天。每组 10 株，初始大小、用水量、温度和光源类型相同。每天照光分别为 2、6、10 小时。各组平均新增叶片数分别是 1、3、5 片。',
    'Three groups of ten seedlings of the same species grew for seven days. Starting size, water, temperature and light source were matched. Daily light periods were 2, 6 and 10 hours. Mean numbers of new leaves were 1, 3 and 5, respectively.'
  ), [
    number('每天照光 6 小时的一组平均新增多少片叶？','How many new leaves on average were counted for six hours of light per day?',3,'第二组的平均新增叶片数为 3。','The mean for the middle group was 3.'),
    number('每天照光 10 小时组比 2 小时组平均多长几片新叶？','How many more new leaves on average were counted for ten hours than for two hours?',4,
      '比较两组的平均值：5 − 1 = 4。','Subtract the two means: 5 − 1 = 4.'),
    { prompt: bi('哪项结论有实验数据支持？', 'Which conclusion is supported by these observations?'),
      options: [bi('所有植物在持续光照下长得最好。','Every species grows best under constant light.'),
        bi('这三组中，照光越久，平均新增叶片越多。','More hours of light were associated with more new leaves in these groups.'),
        bi('水对这些植物毫无影响。','Water had no effect on the plants.'),
        bi('每天照光 10 小时组的平均株高翻倍。','The 10-hour group doubled its height.')],
      answer: 1, explanation: bi('数据支持在这三组和这些条件下的关系，记录的是新增叶片数。',
        'The data support the pattern in these groups under the tested conditions. New leaf counts were measured.') }
  ]);

  add('peas', 'biology', 'trait-frequency', 'senior', 'L4', bi('豌豆杂交与表现型概率', 'Pea crosses and phenotype probabilities'), bi(
    '在一个简化的孟德尔模型中，豌豆高茎等位基因 T 对矮茎 t 完全显性。用 Tt 与 Tt 杂交，假定配子等概率、独立结合。',
    'In a simplified Mendelian model for peas, tall T is completely dominant over short t. Two Tt plants are crossed. Assume equally likely gametes and independent fertilisation.'
  ), [
    number('单个后代基因型为 tt 的概率是多少？填百分数的数值。','Enter the probability of a tt offspring as a percentage.',25,'两个亲本都要给出 t，概率为 ½ × ½ = ¼。','Both parents must contribute t: ½ × ½ = ¼.','%'),
    number('已知某后代表现为高茎，它的基因型为 Tt 的概率是多少？用分数作答。','Given a tall offspring, what is the probability it is Tt? Answer with a fraction.','2/3',
      '等可能组合 TT、Tt、tT、tt 中前三种为高茎，其中两种是杂合。','Of the equally likely outcomes TT, Tt, tT and tt, three are tall and two of those are heterozygous.'),
    number('随机取两个独立后代，恰好一个是矮茎的概率是多少？可用分数作答。','For two independent offspring, what is the probability exactly one is short? You can use a fraction.','3/8',
      '先矮后高或先高后矮，概率相加：¼ × ¾ + ¾ × ¼ = 3/8。','Add short–tall and tall–short: ¼ × ¾ + ¾ × ¼ = 3/8.')
  ]);

  // Keep each passage together. Exam sets are opt-in and excluded from CEFR recommendations.
  function passage(id, level, zh, en, body, items, exam = '', topic = 'reading') {
    add(id, 'english', topic, 'general', level, bi(zh, en), same(body), items);
    if (!exam) return;
    sets.at(-1).exam = exam;
    for (const q of questions.slice(-items.length)) {
      q.exam = exam;
      if (q.fields) q.skill = 'application';
      q.focusOnly = true;
    }
  }

  function pick(prompt, options, key, zh, en) {
    return choice(prompt, options.split('|'), key, bi(zh, en));
  }

  function gap(prompt, answer, zh, en) {
    return fill(same(prompt), bi(zh, en), [['□','□',answer]], 'text');
  }

  passage('bus-note','A1','放学留言','After School',
    'Hi Jo,\nI am at the library. Your blue bag is on my chair at home. Please bring my red book. Meet me at the bus stop at four. We can walk to the park from there.\nSam', [
    pick('Who wrote the note?', 'Jo|Sam|A driver|A teacher',1,'末尾署名是 Sam。','Sam signs the note.'),
    pick('Where is the bag?', 'In the park|On a bus|At home|At the library',2,'at home 说明了包的位置。','The bag is on a chair at home.'),
    pick('What does Sam need?', 'A red book|A blue bag|A chair|A ticket',0,'bring 后面是 my red book。','Sam asks Jo to bring a red book.'),
    pick('Where will they meet?', 'In the park|At home|At the library|At the bus stop',3,'公园是下一站，见面地点在车站。','They meet at the bus stop before walking to the park.')
  ]);

  passage('swap','A2','交换书架','The Swap Shelf',
    'Our class has a new book shelf. You can take a book if you leave another one. Please write your name inside the book you bring. We want stories, not school books.\n\nOn Monday, Mia brought a story about a dog and took a book about space. On Friday she came back with her brother. He had no book to give, so they read together by the window.', [
    pick('What must you do to take a book home?', 'Pay a fee|Ask Mia|Leave another book|Come on Friday',2,'第一段的 if 引出换书条件。','The rule requires a book in exchange.'),
    pick('Where should you write your name?', 'Inside the book you bring|On a window|On the shelf|Inside the book you take',0,'注意 bring 指自己带来的书。','Write it in the book you give.'),
    pick('What did Mia leave on Monday?', 'A school book|A space book|A notebook|A dog story',3,'她带来小狗故事，取走太空书。','She brought the dog story and took the space book.'),
    pick('Why did her brother read there?', 'He disliked stories.|He had nothing to exchange.|The shelf was closed.|He forgot his name.',1,'弟弟没有带书，不能换走一本。','He had no book to give in return.')
  ]);

  passage('trail','B1','一条安静的路线','A Quieter Route',
    'When Luis joined the walking club, the map showed only how long each walk took. His first choice was the shortest walk, but it followed a busy road. By the end, nobody had heard much of the guide’s story about the old town.\n\nLuis suggested adding a sound symbol to the map. For a week, members walked each route twice, once before school and once after. Near the market, a path that was peaceful in the morning became noisy when the stalls opened at three. The club decided to print two maps.\n\nLuis still takes the short walk when he is late. On club days, however, he takes visitors along the river, even though it adds ten minutes.', [
    pick('What was missing from the first map?', 'Street names, according to Luis|Information about noise|Walking times|The shortest route',1,'旧地图只标时长，后来才增加声音信息。','Only duration was shown initially.'),
    pick('Why did the club make two maps?', 'The town doubled in size.|Two guides disagreed.|Noise varied by time of day.|The market moved.',2,'市场开摊前后同一路线的噪声不同。','The market path sounded different before and after school.'),
    pick('What does “it” in “it adds ten minutes” refer to?', 'Taking the river route|Opening a stall|Printing a map|Arriving late',0,'多花时间的是沿河走这件事。','The detour along the river costs extra time.'),
    pick('What can we infer about Luis?', 'He avoids the road on every trip.|He prefers maps without symbols.|He values speed above all else.|He chooses routes to suit the purpose.',3,'赶时间走近路，带访客时选安静的路线。','His choices differ when he is late and when he guides visitors.')
  ]);

  passage('seed-bank','B2','种子图书馆','The Seed Library',
    'A library began lending packets of seeds. Gardeners were asked to return seeds from their harvest, along with notes about the growing conditions. In its first year, fewer than half the packets produced a return. A local columnist called the project a failure.\n\nThe librarian disagreed. Several gardeners had sent detailed accounts of crops that failed in shaded gardens. Those reports helped staff recommend different varieties the following spring. Yet the catalogue recorded only packets received. A gardener who supplied a useful warning counted for exactly as much as one who had simply forgotten the scheme.\n\nThe library now lists observations separately from seed returns. It still buys seeds when supplies run low, and the librarian admits that useful advice alone cannot fill an empty shelf.', [
    pick('Which measure shaped the columnist’s verdict?', 'Cost per seed|Number of visitors|Share of packets yielding returns|Length of reports',2,'评论紧接在不足一半的归还率之后。','The verdict follows the low return rate.'),
    pick('How did failed crops help?', 'They removed the need to buy seeds.|They informed advice about planting.|They increased seed stocks.|They reduced shade.',1,'失败记录帮助工作人员调整品种推荐。','Staff changed recommendations using the reports.'),
    pick('What was wrong with the original catalogue?', 'It hid a meaningful difference between two groups.|It counted every note twice.|It excluded successful crops.|It listed costs as returns.',0,'提供观察和完全忘记的人都显示为零归还。','Useful observers and inactive members appeared identical.'),
    pick('Why include the librarian’s final admission?', 'To reject all observations|To excuse lost notes|To announce a closure|To acknowledge a practical limit',3,'信息有价值，但种子库存仍需补充。','Advice cannot replenish physical stocks.')
  ]);

  passage('archive','C1','档案中的空白','Gaps in the Archive',
    'A searchable collection of factory letters seems to offer an unusually direct account of working life. Its editors have even charted a steep decline in complaints after 1910. Tempting as it is to credit the reforms introduced that year, the timetable of a less celebrated innovation deserves attention.\n\nIn 1910 the factory installed a box for unsigned complaints. Its contents were read aloud at weekly meetings and then destroyed. Signed letters continued to be filed. The reform may well have improved conditions, but it also coincided with a change in the likelihood that dissatisfaction would leave a permanent trace.\n\nMeeting minutes survive for two departments. They record the time spent discussing complaints, though not the number raised. Such evidence is hardly a substitute for the lost slips. It does, however, complicate any account that treats the archive as a transparent window onto the factory floor.', [
    pick('What is the “less celebrated innovation”?', 'A new filing team|The complaint box|A digital catalogue|Shorter meetings',1,'第二段介绍了同年设立的匿名意见箱。','The next paragraph identifies the box installed in 1910.'),
    pick('Which assumption does the chart-based interpretation require?', 'All reforms were costly.|All letters were unsigned.|Workers attended meetings daily.|Complaints were similarly likely to be preserved across periods.',3,'依据存档量推断实际投诉量，需要留存机会可比。','The inference relies on comparable preservation rates.'),
    pick('What can the minutes establish directly?', 'The exact number of slips|The authors of complaints|Discussion time in two departments|Factory-wide satisfaction',2,'会议记录只给出了两个部门讨论投诉的时间。','The surviving minutes record duration, not counts.'),
    pick('Which view best captures the writer’s position?', 'Conditions may have improved, but the chart alone cannot establish that.|The reforms certainly failed.|Unsigned complaints are always unreliable.|The minutes replace the missing slips.',0,'作者承认改善的可能，同时指出证据的限制。','The writer allows for improvement while questioning its proof.')
  ]);

  passage('translation','C2','译者的选择','The Translator’s Alibi',
    'Reviewers praised the translation for its unobtrusiveness. The author, they said, had been allowed to speak. An odd compliment, given that in the original the author is forever interrupting herself, qualifying a noun three lines after it has appeared and leaving the reader to decide which of two incompatible assurances to distrust.\n\nThe translator has an engaging defence. A hesitation that once sounded conversational now strikes contemporary readers as a studied eccentricity. To reproduce it verbatim would therefore be to invent an affectation. Fair enough. But in smoothing every hesitation away, the translation supplies the one assurance the original so elaborately withholds: that the teller knows precisely what she means.\n\nOne might wish for a translation less scrupulously faithful to the ease with which the book was once read, and more alert to the unease with which, even then, it was understood.', [
    pick('What is ironic about the reviewers’ praise?', 'They object to conversational prose.|They prefer translations to originals.|They celebrate an authorial voice whose interruptions have been removed.|They mistake the translator for a reviewer.',2,'被赞为作者本色的流畅感，恰好抹去了原作不断自我修正的特点。','The praised fluency erases a distinctive feature of the voice.'),
    pick('What premise underpins the translator’s defence?', 'The social effect of a stylistic device can change over time.|All hesitation is artificial.|Modern readers avoid long novels.|The original was deliberately archaic.',0,'原先自然的停顿如今可能显得刻意。','Formerly casual hesitations can now sound affected.'),
    pick('What work does “Fair enough” do?', 'It withdraws the entire criticism.|It marks a change of speaker.|It endorses literal imitation.|It concedes a point before challenging the remedy.',3,'先承认照搬有问题，再质疑全删的做法。','It accepts the diagnosis before disputing the solution.'),
    pick('What distinction drives the final sentence?', 'Private reading versus public performance|Surface readability versus uncertainty of interpretation|Historical truth versus fiction|Length versus precision',1,'ease 指阅读流畅，unease 指理解时仍有疑虑。','A readable text can still unsettle the reader’s interpretation.')
  ]);

  passage('ielts-roofs','B2','屋顶研究 · 摘要填空','Roof Study · Summary Completion',
    'A city team compared two identical sheds. One roof was covered with pale tiles and the other with dark tiles. Sensors recorded the temperature just below each roof every ten minutes. At noon the gap between the readings was greatest. By sunset it had almost disappeared.\n\nThe trial ran for six weeks in a dry coastal town. Before advising inland communities, the researchers plan to repeat it in a valley where fog often lasts until midday.\n\nComplete the summary with ONE WORD from the passage for each gap.\nThe team varied the colour of the (1) ___. They used (2) ___ to collect readings. The greatest difference occurred at (3) ___. The next location is often affected by (4) ___.', [
    gap('Gap 1','tiles','两座小屋的瓦片颜色不同。','Pale and dark describe the tiles.'),
    gap('Gap 2','sensors','记录温度的设备是第一段的 Sensors。','Sensors recorded the readings.'),
    gap('Gap 3','noon','差值最大对应 greatest，时间是正午。','The gap was greatest at noon.'),
    gap('Gap 4','fog','下一处地点是常有雾的山谷。','Fog often lasts until midday in the valley.')
  ],'ielts');

  passage('ielts-ferry','C1','渡轮试行 · 段落标题','Ferry Trial · Matching Headings',
    'A. Commuters repeatedly complained that the ferry was slow. Yet a journey audit showed that passengers spent more time waiting to board than crossing the river.\n\nB. Instead of buying a faster boat, the operator introduced timed boarding passes. Travellers without smartphones could collect printed passes from kiosks.\n\nC. Average queues shortened, but cyclists now had to wait for a member of staff to unlock a separate gate. Several missed their allotted crossing.\n\nD. The operator will compare passenger diaries with gate records before deciding whether to retain the system. Neither source alone captures people who left before boarding.', [
    pick('Best heading for A?', 'A costly replacement|Locating the real delay|Fewer commuters|An unexpected safety benefit',1,'审查区分乘船和等候时间。','The audit identifies waiting as the larger delay.'),
    pick('Best heading for B?', 'A ticket price rise|A second route|An online-only service|A new system with two ways to access it',3,'电子和纸质两种方式都能取票。','Timed passes are available digitally and on paper.'),
    pick('Best heading for C?', 'An improvement with uneven benefits|An end to missed crossings|A rise in all waiting times|The removal of a gate',0,'平均排队时间缩短，骑车人却遇到障碍。','Shorter queues conceal a problem for cyclists.'),
    pick('Best heading for D?', 'A final decision|Abandoning passenger feedback|Combining evidence before a decision|Replacing the entire fleet',2,'决定之前计划比对两类记录。','Diaries and gate records will be compared.')
  ],'ielts');

  passage('toefl-email','B1','校园邮件 · 信息判断','Campus Email · Reading for Details',
    'From: Media Desk\nSubject: Equipment collection\nYour microphone is ready. While the main desk is being painted, collect equipment from Studio B between 2 and 5 pm. Bring your student card. If a classmate collects it for you, email us their name in advance. They must show their own card.\n\nPlease return the microphone to the usual locker by 9 am on Monday. The temporary arrangements apply only to collection.', [
    pick('Why was this email sent?', 'To cancel a booking|To change a course|To request a payment|To explain pickup arrangements',3,'邮件说明临时领取地点和要求。','It provides instructions for collecting equipment.'),
    pick('Where can the student pick up the microphone?', 'Studio B|The main desk|The locker|A classroom',0,'装修期间到 B 室领取。','Studio B is the temporary pickup site.'),
    pick('What must the borrower do before sending a classmate?', 'Lend them a card|Reserve a locker|Email the classmate’s name|Change the return date',2,'提前发邮件告知代领人的姓名。','The borrower must name the collector in advance.'),
    pick('Which instruction still applies on Monday?', 'Collect a card at 2 pm.|Use the usual locker for returns.|Return the item to Studio B.|Wait until 5 pm.',1,'临时安排只影响领取。','The usual return locker is still in use.')
  ],'toefl');

  passage('toefl-sand','B2','学术短文 · 沙丘','Academic Passage · Dunes',
    'When wind carries sand across a bare beach, even a small obstacle can slow the air close to the ground. Some grains then settle behind it. A young plant may serve as such an obstacle, gradually collecting a mound of sand around its base.\n\nBurial usually limits plant growth. Certain dune grasses, however, produce new shoots as sand accumulates. These shoots trap still more grains, reinforcing the process. This feedback has limits. If deposition is too rapid, the new shoots cannot reach the light.\n\nFor this reason, counting the plants on a beach at a single moment tells us little about how quickly its dunes will grow. The rate at which sand arrives matters too.', [
    pick('What causes some grains to settle?', 'Slower air near an obstacle|A rise in temperature|Brighter light|A lack of salt',0,'障碍物使近地气流减慢，沙粒沉积。','The obstacle slows the air carrying the grains.'),
    pick('“Reinforcing” is closest in meaning to ...', 'measuring|reversing|strengthening|interrupting',2,'新芽会进一步拦截沙粒，形成加强作用。','More shoots trap more sand, strengthening the process.'),
    pick('Why mention shoots failing to reach light?', 'To explain why wind stops|To show a limit to the feedback|To compare two beaches|To prove all burial is beneficial',1,'过快的沉积超过新芽的生长速度。','Rapid burial can overwhelm the growth response.'),
    pick('What else should a researcher measure besides plant numbers?', 'Tourist numbers|The colour of the shoots|The age of the beach|The rate of sand deposition',3,'末段指出沙粒到达的速率也是关键变量。','The last sentence identifies sand supply over time.')
  ],'toefl');

  passage('cambridge-cloze','B2','词汇搭配 · 完形填空','B2 First · Multiple-choice Cloze',
    'When our theatre group decided to put on a play, I agreed to (1) ___ responsibility for the lighting. At first I found it hard to (2) ___ track of the changes in the script. I started keeping a notebook so I could (3) ___ back to my notes during rehearsals. In the end, all that preparation (4) ___ off: every light came on at the right moment.', [
    pick('Gap 1','do|make|take|hold',2,'take responsibility for 表示负责。','The phrase is take responsibility for.'),
    pick('Gap 2','keep|save|catch|stay',0,'keep track of 表示持续掌握变化。','Keep track of means to follow changes.'),
    pick('Gap 3','reply|refer|repeat|recall',1,'refer back to 表示回头查阅。','Refer back to means consult again.'),
    pick('Gap 4','went|took|put|paid',3,'付出得到回报用 pay off，过去式为 paid off。','Paid off means produced a good result.')
  ],'cambridge','vocabulary');

  passage('cambridge-forms','C1','词形转换 · 展览筹备','C1 Advanced · Word Formation',
    'Use the word in capitals to form a word that fits each gap.\n\nThe museum invited local residents to comment on the proposed exhibition. Their (1) ___ (RESPOND) was overwhelmingly positive. Several visitors stressed the (2) ___ (IMPORTANT) of clear labels. The designers therefore tested the text for (3) ___ (READABLE) before printing it. They also asked two historians to check the factual (4) ___ (ACCURATE) of every caption.', [
    gap('Gap 1 · RESPOND','response','Their 后需名词，was 提示用单数。','The possessive and singular verb require response.'),
    gap('Gap 2 · IMPORTANT','importance','the importance of 表示……的重要性。','The noun in the importance of is required.'),
    gap('Gap 3 · READABLE','readability','for 后用名词，去掉 -ble 再加 -bility。','The noun readability means ease of reading.'),
    gap('Gap 4 · ACCURATE','accuracy','factual 修饰名词 accuracy，表示事实准确性。','The adjective factual modifies the noun accuracy.')
  ],'cambridge','grammar');


  // Original exam practice. Stable option order preserves saved responses.
  passage("ielts-canal", "B2", "运河浮桥 · 判断与摘要", "Canal Crossings · Statements & summary", "When repairs closed the stone bridge, the council rented a temporary pontoon for pedestrians. Engineers chose the narrowest stretch of the canal, although this meant extending the path through an orchard. They fitted a surface made from recycled rubber after a timber sample became slippery in rain. During the first fortnight a steward counted crossings by hand. Later, a camera recorded totals without storing images. Use peaked on market days, not at weekends. The floating structure was removed in October, a month after the old bridge reopened.", [
    Object.assign(pick("The council bought the temporary crossing.", "TRUE|FALSE|NOT GIVEN", 1, "租用并非购买。“rented”", "Contradicted by “rented”."), { judgment: true }),
    Object.assign(pick("The orchard belonged to the council.", "TRUE|FALSE|NOT GIVEN", 2, "未说明果园归属。", "The text gives no information about ownership of the orchard."), { judgment: true }),
    Object.assign(pick("Automatic counting began after a period of manual counting.", "TRUE|FALSE|NOT GIVEN", 0, "先由工作人员人工计数。“a steward counted crossings by hand”", "Supported by “a steward counted crossings by hand”."), { judgment: true }),
    Object.assign(pick("The old bridge reopened before the temporary crossing was removed.", "TRUE|FALSE|NOT GIVEN", 0, "石桥早一个月恢复通行。“a month after”", "Supported by “a month after”."), { judgment: true }),
    gap("Type of floating structure rented · ONE WORD from the passage", "pontoon", "在原文中定位 “pontoon” 所在的句子。When repairs closed the stone bridge, the council rented a temporary pontoon for pedestrians.", "The source sentence is “When repairs closed the stone bridge, the council rented a temporary pontoon for pedestrians.”"),
    gap("Material used for the walking surface · ONE WORD from the passage", "rubber", "在原文中定位 “rubber” 所在的句子。They fitted a surface made from recycled rubber after a timber sample became slippery in rain.", "The source sentence is “They fitted a surface made from recycled rubber after a timber sample became slippery in rain.”"),
    gap("Device that replaced the human counter · ONE WORD from the passage", "camera", "在原文中定位 “camera” 所在的句子。Later, a camera recorded totals without storing images.", "The source sentence is “Later, a camera recorded totals without storing images.”"),
    gap("Month of removal · ONE WORD from the passage", "October", "在原文中定位 “October” 所在的句子。The floating structure was removed in October, a month after the old bridge reopened.", "The source sentence is “The floating structure was removed in October, a month after the old bridge reopened.”")
  ], "ielts", "reading");

  passage("ielts-night", "C1", "城市夜间调查 · 判断与摘要", "After Dark · Statements & summary", "Two districts agreed to dim street lamps after midnight for a trial lasting eight weeks. A third district kept its usual lighting as a comparison. Volunteers recorded the number of moths visiting identical white screens. To reduce the effect of weather, the teams worked on the same dates and abandoned observations whenever wind exceeded a fixed limit. In the dimmed districts more insects were counted near gardens, but fewer appeared directly under lamps. The researchers cautioned that redistribution alone could explain the difference. Their next survey will include balconies above street level.", [
    Object.assign(pick("Every participating district changed its lighting.", "TRUE|FALSE|NOT GIVEN", 1, "有一个区保持原有照明。“kept its usual lighting”", "Contradicted by “kept its usual lighting”."), { judgment: true }),
    Object.assign(pick("The observers were paid travel expenses.", "TRUE|FALSE|NOT GIVEN", 2, "没有提到交通补助。", "The text gives no information about travel expenses."), { judgment: true }),
    Object.assign(pick("The observation dates were coordinated across districts.", "TRUE|FALSE|NOT GIVEN", 0, "各区同日观测。“on the same dates”", "Supported by “on the same dates”."), { judgment: true }),
    Object.assign(pick("The team ruled out a change in where the insects gathered.", "TRUE|FALSE|NOT GIVEN", 1, "研究者保留了重新分布的可能。“redistribution alone could explain”", "Contradicted by “redistribution alone could explain”."), { judgment: true }),
    gap("Time after which lighting was reduced · ONE WORD from the passage", "midnight", "在原文中定位 “midnight” 所在的句子。Two districts agreed to dim street lamps after midnight for a trial lasting eight weeks.", "The source sentence is “Two districts agreed to dim street lamps after midnight for a trial lasting eight weeks.”"),
    gap("Insects counted on the screens · ONE WORD from the passage", "moths", "在原文中定位 “moths” 所在的句子。Volunteers recorded the number of moths visiting identical white screens.", "The source sentence is “Volunteers recorded the number of moths visiting identical white screens.”"),
    gap("Weather factor that could stop a count · ONE WORD from the passage", "wind", "在原文中定位 “wind” 所在的句子。To reduce the effect of weather, the teams worked on the same dates and abandoned observations whenever wind exceeded a fixed limit.", "The source sentence is “To reduce the effect of weather, the teams worked on the same dates and abandoned observations whenever wind exceeded a fixed limit.”"),
    gap("Elevated sites planned for the next survey · ONE WORD from the passage", "balconies", "在原文中定位 “balconies” 所在的句子。Their next survey will include balconies above street level.", "The source sentence is “Their next survey will include balconies above street level.”")
  ], "ielts", "reading");

  passage("ielts-pottery", "B2", "陶片与贸易 · 判断与摘要", "Tracing Pottery · Statements & summary", "A coastal excavation yielded bowls whose decoration resembled that of an inland workshop. Initially the team assumed that the finished vessels had travelled by river. Examination under a microscope revealed tiny fragments of shell in the clay, a feature shared with local bricks but absent from every inland sample examined. A second clue came from a damaged kiln near the harbour containing partly fired bowls. The team now favours local production, possibly by visiting craftspeople. To test this interpretation it plans to compare the marks left by tools on vessels from both regions.", [
    Object.assign(pick("The original explanation involved transport of completed goods.", "TRUE|FALSE|NOT GIVEN", 0, "最初推测运来的是成品。“finished vessels had travelled”", "Supported by “finished vessels had travelled”."), { judgment: true }),
    Object.assign(pick("Some of the tested inland samples contained the same fragments.", "TRUE|FALSE|NOT GIVEN", 1, "内陆样品中均未发现。“absent from every inland sample”", "Contradicted by “absent from every inland sample”."), { judgment: true }),
    Object.assign(pick("The researchers identified the visiting craftspeople by name.", "TRUE|FALSE|NOT GIVEN", 2, "没有提供姓名信息。", "The text gives no information about the identities of the craftspeople."), { judgment: true }),
    Object.assign(pick("The team has already compared the marks from both regions.", "TRUE|FALSE|NOT GIVEN", 1, "比较尚在计划中。“plans to compare”", "Contradicted by “plans to compare”."), { judgment: true }),
    gap("Proposed transport route in the first theory · ONE WORD from the passage", "river", "在原文中定位 “river” 所在的句子。Initially the team assumed that the finished vessels had travelled by river.", "The source sentence is “Initially the team assumed that the finished vessels had travelled by river.”"),
    gap("Material embedded in the clay · ONE WORD from the passage", "shell", "在原文中定位 “shell” 所在的句子。Examination under a microscope revealed tiny fragments of shell in the clay, a feature shared with local bricks but absent from every inland sample examined.", "The source sentence is “Examination under a microscope revealed tiny fragments of shell in the clay, a feature shared with local bricks but absent from every inland sample examined.”"),
    gap("Firing structure found by the harbour · ONE WORD from the passage", "kiln", "在原文中定位 “kiln” 所在的句子。A second clue came from a damaged kiln near the harbour containing partly fired bowls.", "The source sentence is “A second clue came from a damaged kiln near the harbour containing partly fired bowls.”"),
    gap("Objects that left marks to be compared · ONE WORD from the passage", "tools", "在原文中定位 “tools” 所在的句子。To test this interpretation it plans to compare the marks left by tools on vessels from both regions.", "The source sentence is “To test this interpretation it plans to compare the marks left by tools on vessels from both regions.”")
  ], "ielts", "reading");

  passage("ielts-queueing", "C1", "排队心理 · 判断与摘要", "Waiting Rooms · Statements & summary", "A clinic tested whether giving visitors more information would change their perception of a delay. On alternate mornings a display showed the estimated wait in minutes. On the remaining mornings it showed only a queue number. Visitors completed a short questionnaire before leaving. Actual waiting times, measured from arrival to consultation, barely differed between the two conditions. People who saw an estimate generally rated the service more favourably, except when the prediction proved too optimistic. The effect was strongest among newcomers. The clinic is now testing a range instead of a single figure.", [
    Object.assign(pick("Visitors chose which display they would see.", "TRUE|FALSE|NOT GIVEN", 1, "显示方式由日期决定。“On alternate mornings”", "Contradicted by “On alternate mornings”."), { judgment: true }),
    Object.assign(pick("Estimates were displayed in several languages.", "TRUE|FALSE|NOT GIVEN", 2, "未交代显示语言。", "The text gives no information about languages on the display."), { judgment: true }),
    Object.assign(pick("The estimate had little impact on the measured duration of the wait.", "TRUE|FALSE|NOT GIVEN", 0, "实际时长相近。“barely differed”", "Supported by “barely differed”."), { judgment: true }),
    Object.assign(pick("An underestimate could undermine the benefit of providing information.", "TRUE|FALSE|NOT GIVEN", 0, "过于乐观的预测会削弱好处。“except when the prediction proved too optimistic”", "Supported by “except when the prediction proved too optimistic”."), { judgment: true }),
    gap("Unit used for the predicted wait · ONE WORD from the passage", "minutes", "在原文中定位 “minutes” 所在的句子。On alternate mornings a display showed the estimated wait in minutes.", "The source sentence is “On alternate mornings a display showed the estimated wait in minutes.”"),
    gap("Form completed on departure · ONE WORD from the passage", "questionnaire", "在原文中定位 “questionnaire” 所在的句子。Visitors completed a short questionnaire before leaving.", "The source sentence is “Visitors completed a short questionnaire before leaving.”"),
    gap("Group showing the largest effect · ONE WORD from the passage", "newcomers", "在原文中定位 “newcomers” 所在的句子。The effect was strongest among newcomers.", "The source sentence is “The effect was strongest among newcomers.”"),
    gap("Alternative to a single figure under trial · ONE WORD from the passage", "range", "在原文中定位 “range” 所在的句子。The clinic is now testing a range instead of a single figure.", "The source sentence is “The clinic is now testing a range instead of a single figure.”")
  ], "ielts", "reading");

  passage("ielts-snow", "B2", "雪地水源 · 判断与摘要", "Snow and Water · Statements & summary", "A mountain town once predicted summer water supplies from the depth of snow at a single pass. Following several poor forecasts, surveyors added measurements of density, since equal depths can contain different amounts of water. They also moved some sampling sites into forest where melting begins later than on open slopes. An automatic station transmits readings by radio, but manual surveys continue each spring to check the equipment. Forecast errors have fallen over the last four years. Officials hesitate to credit the instruments alone because recent winters have been unusually mild.", [
    Object.assign(pick("The earlier method relied on several mountain passes.", "TRUE|FALSE|NOT GIVEN", 1, "只用一处山口。“a single pass”", "Contradicted by “a single pass”."), { judgment: true }),
    Object.assign(pick("Snow on open slopes starts melting earlier than snow among trees.", "TRUE|FALSE|NOT GIVEN", 0, "林中融雪较晚。“melting begins later than on open slopes”", "Supported by “melting begins later than on open slopes”."), { judgment: true }),
    Object.assign(pick("The automatic station uses solar power.", "TRUE|FALSE|NOT GIVEN", 2, "只提到传输方式。", "The text gives no information about the power supply."), { judgment: true }),
    Object.assign(pick("Officials are certain the equipment accounts for all the improvement.", "TRUE|FALSE|NOT GIVEN", 1, "仍有天气因素。“hesitate to credit the instruments alone”", "Contradicted by “hesitate to credit the instruments alone”."), { judgment: true }),
    gap("Property measured in addition to depth · ONE WORD from the passage", "density", "在原文中定位 “density” 所在的句子。Following several poor forecasts, surveyors added measurements of density, since equal depths can contain different amounts of water.", "The source sentence is “Following several poor forecasts, surveyors added measurements of density, since equal depths can contain different amounts of water.”"),
    gap("Wooded environment added to the sample · ONE WORD from the passage", "forest", "在原文中定位 “forest” 所在的句子。They also moved some sampling sites into forest where melting begins later than on open slopes.", "The source sentence is “They also moved some sampling sites into forest where melting begins later than on open slopes.”"),
    gap("Method of sending station readings · ONE WORD from the passage", "radio", "在原文中定位 “radio” 所在的句子。An automatic station transmits readings by radio, but manual surveys continue each spring to check the equipment.", "The source sentence is “An automatic station transmits readings by radio, but manual surveys continue each spring to check the equipment.”"),
    gap("Description of the recent winters · ONE WORD from the passage", "mild", "在原文中定位 “mild” 所在的句子。Officials hesitate to credit the instruments alone because recent winters have been unusually mild.", "The source sentence is “Officials hesitate to credit the instruments alone because recent winters have been unusually mild.”")
  ], "ielts", "reading");

  passage("ielts-labels", "C1", "展签与参观行为 · 判断与摘要", "Museum Labels · Statements & summary", "An art gallery replaced long descriptions with a short question beside each portrait. Visitors could still obtain the original text in a printed booklet. Observers timed how long people faced each painting, excluding school groups because their schedules were fixed. Median viewing time increased, particularly for portraits hung near the entrance. Interviews suggested that companions often discussed possible answers. People visiting alone, however, were just as likely as before to move on quickly. The gallery will repeat the study with sculpture before deciding whether to extend the scheme.", [
    Object.assign(pick("The longer descriptions became completely inaccessible.", "TRUE|FALSE|NOT GIVEN", 1, "原文仍可获取。“could still obtain the original text”", "Contradicted by “could still obtain the original text”."), { judgment: true }),
    Object.assign(pick("Organised school visits were omitted from the timing study.", "TRUE|FALSE|NOT GIVEN", 0, "计时排除了学校团体。“excluding school groups”", "Supported by “excluding school groups”."), { judgment: true }),
    Object.assign(pick("The gallery charged for copies of the text.", "TRUE|FALSE|NOT GIVEN", 2, "材料未说明是否收费。", "The text gives no information about the price of printed copies."), { judgment: true }),
    Object.assign(pick("Solo visitors became less likely to move on quickly.", "TRUE|FALSE|NOT GIVEN", 1, "独自参观者未发生这一变化。“just as likely as before”", "Contradicted by “just as likely as before”."), { judgment: true }),
    gap("New form of text next to each portrait · ONE WORD from the passage", "question", "在原文中定位 “question” 所在的句子。An art gallery replaced long descriptions with a short question beside each portrait.", "The source sentence is “An art gallery replaced long descriptions with a short question beside each portrait.”"),
    gap("Printed source of the previous descriptions · ONE WORD from the passage", "booklet", "在原文中定位 “booklet” 所在的句子。Visitors could still obtain the original text in a printed booklet.", "The source sentence is “Visitors could still obtain the original text in a printed booklet.”"),
    gap("Location associated with a particularly large increase · ONE WORD from the passage", "entrance", "在原文中定位 “entrance” 所在的句子。Median viewing time increased, particularly for portraits hung near the entrance.", "The source sentence is “Median viewing time increased, particularly for portraits hung near the entrance.”"),
    gap("Art form selected for the next trial · ONE WORD from the passage", "sculpture", "在原文中定位 “sculpture” 所在的句子。The gallery will repeat the study with sculpture before deciding whether to extend the scheme.", "The source sentence is “The gallery will repeat the study with sculpture before deciding whether to extend the scheme.”")
  ], "ielts", "reading");

  passage("ielts-orchard", "B2", "果园授粉 · 判断与摘要", "Fruit Trees · Statements & summary", "To investigate uneven fruit production, growers mapped the distance from each apple tree to the nearest flowering hedge. Trees close to these boundaries produced more fruit, even after differences in tree age were taken into account. A second survey recorded visits by wild bees during blossom time. The observers counted visits only in the morning, when staff were available. As the sheltered edges also tended to be warmer, the team has installed a network of small thermometers. It will wait for another season of observations before recommending changes to orchard layouts.", [
    Object.assign(pick("The analysis allowed for the age of the trees.", "TRUE|FALSE|NOT GIVEN", 0, "分析考虑了树龄。“tree age”", "Supported by “tree age”."), { judgment: true }),
    Object.assign(pick("Afternoon visits were included in the insect counts.", "TRUE|FALSE|NOT GIVEN", 1, "仅在上午统计。“only in the morning”", "Contradicted by “only in the morning”."), { judgment: true }),
    Object.assign(pick("The fruit was sold to a local supermarket.", "TRUE|FALSE|NOT GIVEN", 2, "没有说明销售去向。", "The text gives no information about the destination of the harvest."), { judgment: true }),
    Object.assign(pick("The team is waiting for more evidence before advising growers.", "TRUE|FALSE|NOT GIVEN", 0, "还要观察一季。“another season of observations”", "Supported by “another season of observations”."), { judgment: true }),
    gap("Flowering boundary used to measure distance · ONE WORD from the passage", "hedge", "在原文中定位 “hedge” 所在的句子。To investigate uneven fruit production, growers mapped the distance from each apple tree to the nearest flowering hedge.", "The source sentence is “To investigate uneven fruit production, growers mapped the distance from each apple tree to the nearest flowering hedge.”"),
    gap("Wild insects observed visiting the blossom · ONE WORD from the passage", "bees", "在原文中定位 “bees” 所在的句子。A second survey recorded visits by wild bees during blossom time.", "The source sentence is “A second survey recorded visits by wild bees during blossom time.”"),
    gap("Part of the day when visits were recorded · ONE WORD from the passage", "morning", "在原文中定位 “morning” 所在的句子。The observers counted visits only in the morning, when staff were available.", "The source sentence is “The observers counted visits only in the morning, when staff were available.”"),
    gap("Instruments added to investigate temperature differences · ONE WORD from the passage", "thermometers", "在原文中定位 “thermometers” 所在的句子。As the sheltered edges also tended to be warmer, the team has installed a network of small thermometers.", "The source sentence is “As the sheltered edges also tended to be warmer, the team has installed a network of small thermometers.”")
  ], "ielts", "reading");

  passage("ielts-textiles", "C1", "织物修复 · 判断与摘要", "Historic Textiles · Statements & summary", "Conservators examining a faded banner found its original colour preserved inside a folded seam. Rather than exposing the fabric to strong light, they examined loose threads using a portable scanner. The results pointed to two dyes, one of which faded much faster than the other. A digital reconstruction showed how the banner might once have looked. The museum displayed this image alongside the original for three months, then returned the fabric to storage. A replica intended for schools will use modern pigments chosen for their resistance to light.", [
    Object.assign(pick("Both dyes lost colour at the same rate.", "TRUE|FALSE|NOT GIVEN", 1, "两种染料褪色速度不同。“much faster than the other”", "Contradicted by “much faster than the other”."), { judgment: true }),
    Object.assign(pick("The original and a digital image were exhibited together.", "TRUE|FALSE|NOT GIVEN", 0, "实物和重建图同展。“alongside the original”", "Supported by “alongside the original”."), { judgment: true }),
    Object.assign(pick("The school replica will use the original dyes.", "TRUE|FALSE|NOT GIVEN", 1, "复制品将改用现代颜料。“modern pigments”", "Contradicted by “modern pigments”."), { judgment: true }),
    Object.assign(pick("The name of the person who made the banner is known.", "TRUE|FALSE|NOT GIVEN", 2, "没有提及制作者身份。", "The text gives no information about the maker’s identity."), { judgment: true }),
    gap("Folded feature protecting the original colour · ONE WORD from the passage", "seam", "在原文中定位 “seam” 所在的句子。Conservators examining a faded banner found its original colour preserved inside a folded seam.", "The source sentence is “Conservators examining a faded banner found its original colour preserved inside a folded seam.”"),
    gap("Portable device used to examine threads · ONE WORD from the passage", "scanner", "在原文中定位 “scanner” 所在的句子。Rather than exposing the fabric to strong light, they examined loose threads using a portable scanner.", "The source sentence is “Rather than exposing the fabric to strong light, they examined loose threads using a portable scanner.”"),
    gap("Destination of the fabric after the display · ONE WORD from the passage", "storage", "在原文中定位 “storage” 所在的句子。The museum displayed this image alongside the original for three months, then returned the fabric to storage.", "The source sentence is “The museum displayed this image alongside the original for three months, then returned the fabric to storage.”"),
    gap("Modern colouring substances selected for the replica · ONE WORD from the passage", "pigments", "在原文中定位 “pigments” 所在的句子。A replica intended for schools will use modern pigments chosen for their resistance to light.", "The source sentence is “A replica intended for schools will use modern pigments chosen for their resistance to light.”")
  ], "ielts", "reading");

  passage("ielts-cargo", "B2", "货运自行车 · 判断与摘要", "Neighbourhood Deliveries · Statements & summary", "A delivery company transferred parcels from vans to cargo bikes at a former garage on the edge of the shopping district. Riders initially followed the vans’ routes. After a week they began using permitted shortcuts through pedestrian areas before shops opened. The average delivery took less time, although the largest parcels still travelled by van. A headline figure for reduced fuel use omitted journeys to the transfer point. In response, the company revised its estimate to include those trips and asked an independent auditor to check the calculation.", [
    Object.assign(pick("Bikes were assigned entirely new routes from the first day.", "TRUE|FALSE|NOT GIVEN", 1, "起初沿用货车路线。“initially followed the vans’ routes”", "Contradicted by “initially followed the vans’ routes”."), { judgment: true }),
    Object.assign(pick("Riders received a bonus for early deliveries.", "TRUE|FALSE|NOT GIVEN", 2, "没有交代报酬。", "The text gives no information about riders’ pay."), { judgment: true }),
    Object.assign(pick("Vans continued to carry some items.", "TRUE|FALSE|NOT GIVEN", 0, "大件仍由货车运输。“largest parcels still travelled by van”", "Supported by “largest parcels still travelled by van”."), { judgment: true }),
    Object.assign(pick("The first fuel calculation included trips to the transfer site.", "TRUE|FALSE|NOT GIVEN", 1, "首次计算漏掉该段行程。“omitted journeys”", "Contradicted by “omitted journeys”."), { judgment: true }),
    gap("Previous use of the transfer building · ONE WORD from the passage", "garage", "在原文中定位 “garage” 所在的句子。A delivery company transferred parcels from vans to cargo bikes at a former garage on the edge of the shopping district.", "The source sentence is “A delivery company transferred parcels from vans to cargo bikes at a former garage on the edge of the shopping district.”"),
    gap("Routes that saved distance before opening time · ONE WORD from the passage", "shortcuts", "在原文中定位 “shortcuts” 所在的句子。After a week they began using permitted shortcuts through pedestrian areas before shops opened.", "The source sentence is “After a week they began using permitted shortcuts through pedestrian areas before shops opened.”"),
    gap("Figure revised following criticism · ONE WORD from the passage", "estimate", "在原文中定位 “estimate” 所在的句子。In response, the company revised its estimate to include those trips and asked an independent auditor to check the calculation.", "The source sentence is “In response, the company revised its estimate to include those trips and asked an independent auditor to check the calculation.”"),
    gap("Independent professional asked to verify the calculation · ONE WORD from the passage", "auditor", "在原文中定位 “auditor” 所在的句子。In response, the company revised its estimate to include those trips and asked an independent auditor to check the calculation.", "The source sentence is “In response, the company revised its estimate to include those trips and asked an independent auditor to check the calculation.”")
  ], "ielts", "reading");

  passage("ielts-maps", "C1", "旧地图的证据 · 判断与摘要", "Changing Shorelines · Statements & summary", "Researchers comparing historical maps initially interpreted a shifting coastline as evidence of erosion. A note in one surveyor’s diary revealed that the older map marked the waterline at high tide, whereas its successor used low tide. The team aligned both maps using a stone tower that had remained in place. It then consulted modern records of tidal height to estimate the size of the discrepancy. The adjustment explained most, but not all, of the apparent movement. The remaining difference is smaller than the width of a pencil line on the earlier map.", [
    Object.assign(pick("The two maps used different tidal reference points.", "TRUE|FALSE|NOT GIVEN", 0, "两张地图分别以高潮和低潮为准。“high tide, whereas its successor used low tide”", "Supported by “high tide, whereas its successor used low tide”."), { judgment: true }),
    Object.assign(pick("The stone landmark had been relocated.", "TRUE|FALSE|NOT GIVEN", 1, "地标位置未变。“remained in place”", "Contradicted by “remained in place”."), { judgment: true }),
    Object.assign(pick("Both maps were drawn by the same surveyor.", "TRUE|FALSE|NOT GIVEN", 2, "不能据一本日记确定两图作者。", "The text gives no information about who drew both maps."), { judgment: true }),
    Object.assign(pick("The correction removed the entire discrepancy.", "TRUE|FALSE|NOT GIVEN", 1, "只解释了大部分差异。“most, but not all”", "Contradicted by “most, but not all”."), { judgment: true }),
    gap("Personal document that revealed the mapping method · ONE WORD from the passage", "diary", "在原文中定位 “diary” 所在的句子。A note in one surveyor’s diary revealed that the older map marked the waterline at high tide, whereas its successor used low tide.", "The source sentence is “A note in one surveyor’s diary revealed that the older map marked the waterline at high tide, whereas its successor used low tide.”"),
    gap("Stone structure used for alignment · ONE WORD from the passage", "tower", "在原文中定位 “tower” 所在的句子。The team aligned both maps using a stone tower that had remained in place.", "The source sentence is “The team aligned both maps using a stone tower that had remained in place.”"),
    gap("Tidal measurement taken from recent records · ONE WORD from the passage", "height", "在原文中定位 “height” 所在的句子。It then consulted modern records of tidal height to estimate the size of the discrepancy.", "The source sentence is “It then consulted modern records of tidal height to estimate the size of the discrepancy.”"),
    gap("Drawing implement used in the final comparison · ONE WORD from the passage", "pencil", "在原文中定位 “pencil” 所在的句子。The remaining difference is smaller than the width of a pencil line on the earlier map.", "The source sentence is “The remaining difference is smaller than the width of a pencil line on the earlier map.”")
  ], "ielts", "reading");

  passage("ielts-librarybus", "B2", "流动图书馆 · 判断与摘要", "Books on Wheels · Statements & summary", "The county library moved a mobile stop from a village square to a nearby station to attract commuters. Loans increased, yet the number of individual borrowers fell. Interviews revealed that a small group now borrowed books for several neighbours. Counting library cards therefore understated the service’s reach. To supplement the figures, staff introduced an optional survey asking how many people shared each loan. They also restored a monthly visit to the square on Saturdays. The extra journey is funded by a temporary grant that ends next spring.", [
    Object.assign(pick("More books were borrowed after the move.", "TRUE|FALSE|NOT GIVEN", 0, "借阅量上升。“Loans increased”", "Supported by “Loans increased”."), { judgment: true }),
    Object.assign(pick("The number of individual borrowers rose as well.", "TRUE|FALSE|NOT GIVEN", 1, "登记借阅人数减少。“individual borrowers fell”", "Contradicted by “individual borrowers fell”."), { judgment: true }),
    Object.assign(pick("Every borrower had to complete the new form.", "TRUE|FALSE|NOT GIVEN", 1, "填写自愿。“optional survey”", "Contradicted by “optional survey”."), { judgment: true }),
    Object.assign(pick("Most commuters preferred fiction to other books.", "TRUE|FALSE|NOT GIVEN", 2, "未提书籍偏好。", "The text gives no information about commuters’ reading preferences."), { judgment: true }),
    gap("New location chosen to reach commuters · ONE WORD from the passage", "station", "在原文中定位 “station” 所在的句子。The county library moved a mobile stop from a village square to a nearby station to attract commuters.", "The source sentence is “The county library moved a mobile stop from a village square to a nearby station to attract commuters.”"),
    gap("Optional method for measuring shared use · ONE WORD from the passage", "survey", "在原文中定位 “survey” 所在的句子。To supplement the figures, staff introduced an optional survey asking how many people shared each loan.", "The source sentence is “To supplement the figures, staff introduced an optional survey asking how many people shared each loan.”"),
    gap("Days chosen for the monthly return visit · ONE WORD from the passage", "Saturdays", "在原文中定位 “Saturdays” 所在的句子。They also restored a monthly visit to the square on Saturdays.", "The source sentence is “They also restored a monthly visit to the square on Saturdays.”"),
    gap("Temporary source of money for the additional journey · ONE WORD from the passage", "grant", "在原文中定位 “grant” 所在的句子。The extra journey is funded by a temporary grant that ends next spring.", "The source sentence is “The extra journey is funded by a temporary grant that ends next spring.”")
  ], "ielts", "reading");

  passage("ielts-acoustics", "C1", "音乐厅声学 · 判断与摘要", "Hall Acoustics · Statements & summary", "A concert hall tested removable panels intended to improve the clarity of speech. In an empty auditorium the improvement was striking. During rehearsals, however, musicians reported that they could no longer hear one another clearly. Engineers repeated the measurements with volunteers occupying every third seat. The audience absorbed some of the reflections that the players relied on. A compromise involved leaving the surfaces above the stage uncovered while treating the rear wall. The hall now keeps separate configurations for lectures and concerts, each documented in a photographic guide.", [
    Object.assign(pick("The initial test took place without an audience.", "TRUE|FALSE|NOT GIVEN", 0, "最初空场测试。“empty auditorium”", "Supported by “empty auditorium”."), { judgment: true }),
    Object.assign(pick("Volunteers occupied every seat in the later test.", "TRUE|FALSE|NOT GIVEN", 1, "每三个座位只坐一人。“every third seat”", "Contradicted by “every third seat”."), { judgment: true }),
    Object.assign(pick("The same arrangement is now used for talks and musical performances.", "TRUE|FALSE|NOT GIVEN", 1, "演讲与音乐会布置不同。“separate configurations”", "Contradicted by “separate configurations”."), { judgment: true }),
    Object.assign(pick("The modifications were completed within the original budget.", "TRUE|FALSE|NOT GIVEN", 2, "没有说明预算。", "The text gives no information about the cost of the modifications."), { judgment: true }),
    gap("Removable units used to improve speech clarity · ONE WORD from the passage", "panels", "在原文中定位 “panels” 所在的句子。A concert hall tested removable panels intended to improve the clarity of speech.", "The source sentence is “A concert hall tested removable panels intended to improve the clarity of speech.”"),
    gap("Item of furniture occupied at regular intervals · ONE WORD from the passage", "seat", "在原文中定位 “seat” 所在的句子。Engineers repeated the measurements with volunteers occupying every third seat.", "The source sentence is “Engineers repeated the measurements with volunteers occupying every third seat.”"),
    gap("Area above which surfaces were left bare · ONE WORD from the passage", "stage", "在原文中定位 “stage” 所在的句子。A compromise involved leaving the surfaces above the stage uncovered while treating the rear wall.", "The source sentence is “A compromise involved leaving the surfaces above the stage uncovered while treating the rear wall.”"),
    gap("Illustrated reference used to reproduce each arrangement · ONE WORD from the passage", "guide", "在原文中定位 “guide” 所在的句子。The hall now keeps separate configurations for lectures and concerts, each documented in a photographic guide.", "The source sentence is “The hall now keeps separate configurations for lectures and concerts, each documented in a photographic guide.”")
  ], "ielts", "reading");

  passage("toefl-studio", "B1", "录音室预约 · 阅读理解", "Recording Studio · Reading", "Subject: Studio bookings during renovation\n\nFrom Monday, the main studio will be closed for two weeks. Existing bookings will move automatically to Room 14, except for groups of more than four. Larger groups should email me by Friday so I can reserve the theatre. The theatre has no recording equipment, but a portable kit can be collected at the media desk against a student card.\n\nRoom 14 has a keyboard but no piano. Anyone needing a piano may postpone a session without losing a booking credit. Please use the original confirmation link to do so. The booking website will continue to show the old room number until Sunday.\n\nLena, Media Services", [
    pick("Why did Lena write?", "Recruit theatre staff|Announce a new course|Explain arrangements during repairs|Collect unpaid fees", 2, "因翻修调整预约。原文 “renovation”。", "Evidence: “Subject: Studio bookings during renovation\n\nFrom Monday, the main studio will be closed for two weeks.”"),
    pick("How long will the main studio be unavailable?", "Two weeks|Until Friday|One day|All semester", 0, "关闭两周。原文 “closed for two weeks”。", "Evidence: “Subject: Studio bookings during renovation\n\nFrom Monday, the main studio will be closed for two weeks.”"),
    pick("Where will a trio normally meet?", "The theatre|The main studio|The media desk|Room 14", 3, "三人不超过四人。原文 “more than four”。", "Evidence: “Existing bookings will move automatically to Room 14, except for groups of more than four.”"),
    pick("What must a group of six do?", "Cancel online|Email Lena by Friday|Wait until Monday|Bring a keyboard", 1, "大组要邮件联系。原文 “email me by Friday”。", "Evidence: “Larger groups should email me by Friday so I can reserve the theatre.”"),
    pick("What is missing from the theatre?", "A stage|Student seating|Lighting|Recording gear", 3, "剧场缺少录音设备。原文 “no recording equipment”。", "Evidence: “The theatre has no recording equipment, but a portable kit can be collected at the media desk against a student card.”"),
    pick("What is needed to borrow the kit?", "A cash deposit|A tutor’s signature|A student card|A theatre ticket", 2, "凭学生证领取。原文 “against a student card”。", "Evidence: “The theatre has no recording equipment, but a portable kit can be collected at the media desk against a student card.”"),
    pick("Which request can be met without losing credit?", "Adding three sessions|Delaying a session to use a piano|Borrowing a second kit|Switching to a private lesson", 1, "需要钢琴可延期。原文 “without losing a booking credit”。", "Evidence: “Anyone needing a piano may postpone a session without losing a booking credit.”"),
    pick("Why might a student see the previous location on Saturday?", "The website has not yet been updated.|The repairs are cancelled.|The student has lost a credit.|The theatre is full.", 0, "周日前网页仍显示旧房间。原文 “until Sunday”。", "Evidence: “The booking website will continue to show the old room number until Sunday.”")
  ], "toefl", "reading");

  passage("toefl-fieldtrip", "B1", "地质考察 · 阅读理解", "Geology Field Trip · Reading", "Friday’s geology trip will go ahead despite the forecast. Instead of climbing to the exposed ridge, we will examine rock layers in the sheltered quarry below it. The coach leaves the east gate at 8:15, fifteen minutes earlier than advertised. Please arrive ten minutes before departure.\n\nBring a packed lunch and wear boots. The department supplies helmets, which must be returned before boarding the coach for the journey home. Sketches are required because photographs alone rarely capture the boundaries we want to study. Anyone unable to travel should contact Dr Lin before Thursday for an alternative task based on maps. Both groups must submit their observations on Tuesday.", [
    pick("What has changed because of the forecast?", "The subject of the course|The study site|The report deadline|The day of travel", 1, "改去避风的采石场。原文 “sheltered quarry”。", "Evidence: “Instead of climbing to the exposed ridge, we will examine rock layers in the sheltered quarry below it.”"),
    pick("Where should students gather?", "A railway platform|The ridge|The department office|The east gate", 3, "集合地点为东门。原文 “east gate”。", "Evidence: “The coach leaves the east gate at 8:15, fifteen minutes earlier than advertised.”"),
    pick("When should participants arrive?", "8:15|8:30|8:05|7:50", 2, "八点十五分前十分钟。原文 “ten minutes before departure”。", "Evidence: “Please arrive ten minutes before departure.”"),
    pick("What time was originally advertised for departure?", "8:30|8:00|8:05|8:45", 0, "原时间需加十五分钟。原文 “fifteen minutes earlier”。", "Evidence: “The coach leaves the east gate at 8:15, fifteen minutes earlier than advertised.”"),
    pick("Which item is provided?", "Lunch|Boots|A helmet|A camera", 2, "头盔由院系提供。原文 “supplies helmets”。", "Evidence: “The department supplies helmets, which must be returned before boarding the coach for the journey home.”"),
    pick("Why are drawings necessary?", "Cameras are prohibited.|Photos may miss important boundaries.|Maps are unavailable.|The trip takes place at night.", 1, "照片难以呈现地层边界。原文 “photographs alone rarely capture”。", "Evidence: “Sketches are required because photographs alone rarely capture the boundaries we want to study.”"),
    pick("What will non-travellers use?", "Maps|Helmets|Video interviews|New rock samples", 0, "替代任务使用地图。原文 “based on maps”。", "Evidence: “Anyone unable to travel should contact Dr Lin before Thursday for an alternative task based on maps.”"),
    pick("What is shared by both groups?", "The study location|The equipment list|The transport plan|The submission deadline", 3, "两组都在周二交。原文 “Both groups”。", "Evidence: “Both groups must submit their observations on Tuesday.”")
  ], "toefl", "reading");

  passage("toefl-cafe", "B1", "餐厅减废 · 阅读理解", "Dining Hall Pilot · Reading", "Starting next week, the north dining hall will offer smaller first servings at lunch. Students may return for more at no extra cost until the counter closes at 2 pm. The change applies to hot dishes only. The salad bar and evening service will operate as usual.\n\nLast term staff weighed all discarded food together, so they could not distinguish kitchen scraps from unfinished meals. This time diners will empty their plates into a separate container before returning trays. Staff will compare waste per lunch served, rather than daily totals, since attendance varies considerably. At the end of four weeks the student committee will decide whether to recommend a wider trial.", [
    pick("What will be smaller?", "Initial portions of hot food|Dinner plates|Salad bowls|The dining hall", 0, "午餐热菜首份减少。原文 “smaller first servings”。", "Evidence: “Starting next week, the north dining hall will offer smaller first servings at lunch.”"),
    pick("How can a diner get more hot food at 1:30 pm?", "Buy a second ticket|Return to the counter for free|Wait for dinner|Ask the committee", 1, "两点前免费续取。原文 “at no extra cost”。", "Evidence: “Students may return for more at no extra cost until the counter closes at 2 pm.”"),
    pick("Which service remains unchanged?", "Hot lunches|Plate disposal|Waste measurement|Evening meals", 3, "晚餐不变。原文 “evening service”。", "Evidence: “The salad bar and evening service will operate as usual.”"),
    pick("What was wrong with the old measurement?", "It excluded leftovers.|It counted only drinks.|It mixed two sources of waste.|It took place weekly.", 2, "不同来源混在一起称重。原文 “weighed all discarded food together”。", "Evidence: “Last term staff weighed all discarded food together, so they could not distinguish kitchen scraps from unfinished meals.”"),
    pick("What should diners do before returning trays?", "Record attendance|Separate their leftovers|Weigh the trays|Complete a survey", 1, "先把剩菜倒入单独的容器。原文 “empty their plates”。", "Evidence: “This time diners will empty their plates into a separate container before returning trays.”"),
    pick("Why adjust for attendance?", "More diners can increase total waste.|Every diner eats the same amount.|Attendance is fixed.|Meals cost more on busy days.", 0, "就餐人数不同会影响总量。原文 “attendance varies considerably”。", "Evidence: “Staff will compare waste per lunch served, rather than daily totals, since attendance varies considerably.”"),
    pick("Who will consider expanding the trial?", "The kitchen supplier|The head librarian|The student committee|The evening staff", 2, "学生委员会提出建议。原文 “student committee”。", "Evidence: “At the end of four weeks the student committee will decide whether to recommend a wider trial.”"),
    pick("What is still undecided?", "When lunch service ends|Which meals are included|How long the first trial lasts|Whether to test the idea elsewhere", 3, "是否扩大试点尚未决定。原文 “whether to recommend a wider trial”。", "Evidence: “At the end of four weeks the student committee will decide whether to recommend a wider trial.”")
  ], "toefl", "reading");

  passage("toefl-bark", "B2", "树皮与火 · 阅读理解", "Bark and Heat · Reading", "Bark can slow the transfer of heat to living tissue beneath it. In a brief grass fire, a thick layer may keep that tissue cool enough to survive. Yet thickness alone is an imperfect predictor of protection. Cracks can expose narrow strips of tissue, and a slow fire at the base of a trunk can heat even well-insulated areas.\n\nIn one model study, researchers wrapped identical cylinders in bark samples. They applied the same external temperature to each and recorded how long the centre took to warm by ten degrees. Cylinders covered in deeply cracked bark warmed sooner than those in smooth bark of equal thickness. The investigators stress that their cylinders lack the water movement of living trees. Their results isolate one physical effect rather than predict the fate of an entire forest.", [
    pick("What function of bark is discussed?", "Producing seeds|Attracting insects|Delaying heat transfer|Absorbing soil minerals", 2, "树皮延缓热传递。原文 “slow the transfer”。", "Evidence: “Bark can slow the transfer of heat to living tissue beneath it.”"),
    pick("Why mention a slow fire?", "Exposure time also matters.|Most fires start underground.|It produces no heat.|It repairs damaged bark.", 0, "加热时间也有影响。原文 “heat even well-insulated areas”。", "Evidence: “Cracks can expose narrow strips of tissue, and a slow fire at the base of a trunk can heat even well-insulated areas.”"),
    pick("What can cracks do?", "Prevent all water loss|Make bark grow faster|Cool the inner tissue|Leave tissue less protected", 3, "裂缝使组织暴露。原文 “expose narrow strips”。", "Evidence: “Cracks can expose narrow strips of tissue, and a slow fire at the base of a trunk can heat even well-insulated areas.”"),
    pick("What did researchers keep constant?", "Depth of cracks|External temperature|Time to warm up|Bark texture", 1, "外部温度相同。原文 “same external temperature”。", "Evidence: “They applied the same external temperature to each and recorded how long the centre took to warm by ten degrees.”"),
    pick("What was measured?", "Number of trees surviving|Maximum flame height|Weight of each forest|Time for a fixed temperature rise", 3, "测量升温十度所需时间。原文 “how long”。", "Evidence: “They applied the same external temperature to each and recorded how long the centre took to warm by ten degrees.”"),
    pick("Which sample offered less insulation at equal thickness?", "Smooth bark|Both were identical|Deeply cracked bark|Neither was tested", 2, "升温更快说明隔热较弱。原文 “warmed sooner”。", "Evidence: “Cylinders covered in deeply cracked bark warmed sooner than those in smooth bark of equal thickness.”"),
    pick("What feature was absent from the model?", "A central region|Internal water movement|An outer covering|A heat source", 1, "模型没有树体水分流动。原文 “lack the water movement”。", "Evidence: “The investigators stress that their cylinders lack the water movement of living trees.”"),
    pick("Which claim is best supported?", "Surface structure can affect insulation.|Thickness has no effect.|All thick trees survive fires.|Models reproduce entire forests.", 0, "同等厚度下结构仍有影响。原文 “equal thickness”。", "Evidence: “Cylinders covered in deeply cracked bark warmed sooner than those in smooth bark of equal thickness.”")
  ], "toefl", "reading");

  passage("toefl-sediment", "B2", "湖底记录 · 阅读理解", "Layers in a Lake · Reading", "Some lakes receive pale mineral particles when spring streams carry material from nearby slopes. Later in the year, dark organic debris settles to the bottom. In deep water with little oxygen, few animals disturb these deposits. A pale band and a dark band may therefore survive as a record of one year.\n\nThe pattern is not a perfect calendar. A summer storm can deliver a second pulse of pale material, while a dry spring may leave almost none. To check a sequence, researchers look for layers of volcanic ash linked to eruptions of known dates. If the count between two ash layers exceeds the number of intervening years, they examine the sediment for evidence of extra deposits rather than immediately assuming an error in the eruption dates.", [
    pick("Where do the pale particles normally come from?", "Deep-water animals|Nearby slopes|Volcanic gases|Aquatic leaves", 1, "浅色颗粒来自附近坡地。原文 “nearby slopes”。", "Evidence: “Some lakes receive pale mineral particles when spring streams carry material from nearby slopes.”"),
    pick("What forms the darker layer?", "Spring minerals|Ice crystals|Clean sand|Organic debris", 3, "深色来自有机碎屑。原文 “dark organic debris”。", "Evidence: “Later in the year, dark organic debris settles to the bottom.”"),
    pick("How does low oxygen help preserve bands?", "Water stops moving entirely.|More ash falls.|Fewer animals mix the sediment.|Minerals become darker.", 2, "扰动沉积物的动物较少。原文 “few animals disturb”。", "Evidence: “In deep water with little oxygen, few animals disturb these deposits.”"),
    pick("What may one pair of bands represent?", "A year|A week|A single eruption|A decade", 0, "一对可能代表一年。原文 “one year”。", "Evidence: “A pale band and a dark band may therefore survive as a record of one year.”"),
    pick("What might create an extra pale band?", "A very dry spring|Lower oxygen alone|A summer storm|A dark winter night", 2, "夏季风暴可能带来第二批颗粒。原文 “second pulse”。", "Evidence: “A summer storm can deliver a second pulse of pale material, while a dry spring may leave almost none.”"),
    pick("What is the purpose of the ash layers?", "Measure oxygen directly|Provide dated reference points|Prevent erosion|Supply organic matter", 1, "已知喷发日期提供时间标记。原文 “known dates”。", "Evidence: “To check a sequence, researchers look for layers of volcanic ash linked to eruptions of known dates.”"),
    pick("What does “intervening” describe?", "Between two events|Before the first event|After the final event|Without a date", 0, "指两次事件之间。原文 “between two ash layers”。", "Evidence: “If the count between two ash layers exceeds the number of intervening years, they examine the sediment for evidence of extra deposits rather than immediately assuming an error in the eruption dates.”"),
    pick("What would researchers first investigate if they counted too many bands?", "A new lake location|A change in lake colour|Errors in all eruption dates|Additional sediment deliveries", 3, "先检查额外沉积。原文 “extra deposits”。", "Evidence: “If the count between two ash layers exceeds the number of intervening years, they examine the sediment for evidence of extra deposits rather than immediately assuming an error in the eruption dates.”")
  ], "toefl", "reading");

  passage("toefl-printing", "B2", "印刷与版本 · 阅读理解", "Printing in Batches · Reading", "Readers often expect every copy of an early printed book to contain identical words. In practice a printer might notice a mistake halfway through a run. Stopping the press to replace a few letters was relatively easy. Discarding sheets already printed was expensive, however, so printers frequently retained them.\n\nSheets for different pages were printed in separate batches and assembled later. One volume might contain an early version of page ten but a corrected version of page twenty. Another might show the reverse. Consequently, finding one correction does not establish that an entire volume was printed later. Scholars compare many copies, recording which readings occur together. Even then, a change is not always an improvement. A printer could introduce a fresh error while trying to remove an old one.", [
    pick("Which expectation does the passage challenge?", "All copies have identical wording.|Old books contain pages.|Printers use letters.|Readers collect books.", 0, "同一版本也可能有文字差异。原文 “identical words”。", "Evidence: “Readers often expect every copy of an early printed book to contain identical words.”"),
    pick("When could a correction occur?", "Only before printing|During printing|Only after binding|After every copy was sold", 1, "印刷过程中可修改。原文 “halfway through a run”。", "Evidence: “In practice a printer might notice a mistake halfway through a run.”"),
    pick("Why keep flawed sheets?", "They were legally required.|They were easier to read.|They contained illustrations.|Replacing them was costly.", 3, "丢弃已印纸张代价大。原文 “Discarding sheets already printed was expensive”。", "Evidence: “Discarding sheets already printed was expensive, however, so printers frequently retained them.”"),
    pick("What does “retained” mean here?", "Burned|Translated|Kept|Numbered", 2, "因不愿浪费而保留。原文 “retained them”。", "Evidence: “Discarding sheets already printed was expensive, however, so printers frequently retained them.”"),
    pick("Why discuss pages ten and twenty?", "To identify missing chapters|To illustrate mixed versions|To explain page sizes|To date a specific book", 1, "举例说明新旧页混装。原文 “Another might show the reverse”。", "Evidence: “Another might show the reverse.”"),
    pick("What cannot be inferred from one corrected page?", "The order of whole volumes|That a change exists|The wording on that page|The location of that change", 0, "单页不足以判断整本先后。原文 “does not establish”。", "Evidence: “Consequently, finding one correction does not establish that an entire volume was printed later.”"),
    pick("What do scholars record?", "Readers’ names|Binding prices|Combinations of textual variants|Delivery routes", 2, "记录不同文本组合。原文 “which readings occur together”。", "Evidence: “Scholars compare many copies, recording which readings occur together.”"),
    pick("What qualification appears at the end?", "Corrections always improve accuracy.|Early copies were never altered.|Printers avoided changing text.|A revision can create another mistake.", 3, "修订可能引入新错误。原文 “a fresh error”。", "Evidence: “A printer could introduce a fresh error while trying to remove an old one.”")
  ], "toefl", "reading");

  passage("toefl-shadows", "B2", "日影观测 · 单词补全", "Following a Shadow · Complete the words", "Complete each word. Each underscore represents one missing letter.\n\nStudents placed a straight pole in the centre of a level playground. At regular (1) inter____ they marked the (2) posi____ of its shadow with chalk. The line grew (3) shor___ as the morning passed and reached its minimum (4) len___ near local noon. It then began to (5) incr____ again. To make a fair (6) compa_____, the class repeated the activity on another clear day without moving the pole. A slight (7) diffe_____ between the two sets of marks prompted a (8) discu_____ about seasonal change.", [
    withAlternatives(gap("Gap 1 · inter____ · Type the whole word", "intervals", "时间间隔。At regular intervals they marked the ___ of its shadow with chalk. · inter + vals", "At regular intervals they marked the ___ of its shadow with chalk. · inter + vals"), ["vals"]),
    withAlternatives(gap("Gap 2 · posi____ · Type the whole word", "position", "影子的位置。At regular ___ they marked the position of its shadow with chalk. · posi + tion", "At regular ___ they marked the position of its shadow with chalk. · posi + tion"), ["tion"]),
    withAlternatives(gap("Gap 3 · shor___ · Type the whole word", "shorter", "逐渐变短。The line grew shorter as the morning passed and reached its minimum ___ near local noon. · shor + ter", "The line grew shorter as the morning passed and reached its minimum ___ near local noon. · shor + ter"), ["ter"]),
    withAlternatives(gap("Gap 4 · len___ · Type the whole word", "length", "最小长度。The line grew ___ as the morning passed and reached its minimum length near local noon. · len + gth", "The line grew ___ as the morning passed and reached its minimum length near local noon. · len + gth"), ["gth"]),
    withAlternatives(gap("Gap 5 · incr____ · Type the whole word", "increase", "再次增加。It then began to increase again. · incr + ease", "It then began to increase again. · incr + ease"), ["ease"]),
    withAlternatives(gap("Gap 6 · compa_____ · Type the whole word", "comparison", "公平比较。To make a fair comparison, the class repeated the activity on another clear day without moving the pole. · compa + rison", "To make a fair comparison, the class repeated the activity on another clear day without moving the pole. · compa + rison"), ["rison"]),
    withAlternatives(gap("Gap 7 · diffe_____ · Type the whole word", "difference", "细微差别。A slight difference between the two sets of marks prompted a ___ about seasonal change. · diffe + rence", "A slight difference between the two sets of marks prompted a ___ about seasonal change. · diffe + rence"), ["rence"]),
    withAlternatives(gap("Gap 8 · discu_____ · Type the whole word", "discussion", "引发讨论。A slight ___ between the two sets of marks prompted a discussion about seasonal change. · discu + ssion", "A slight ___ between the two sets of marks prompted a discussion about seasonal change. · discu + ssion"), ["ssion"])
  ], "toefl", "vocabulary");

  passage("toefl-bridges", "B2", "结构与负荷 · 单词补全", "Paper Bridges · Complete the words", "Complete each word. Each underscore represents one missing letter.\n\nA class tested how shape affects the strength of paper. Each team received an (1) ident____ sheet and placed it across a gap between two books. A flat sheet could (2) supp___ only a few coins. Folding the paper into a series of narrow (3) rid___ made it much more (4) resis____ to bending. The teams added coins (5) gradu____ until the paper collapsed. To reduce the (6) influ____ of chance, they repeated each test and calculated the (7) aver___ load. The best design used no (8) addit_____ material.", [
    withAlternatives(gap("Gap 1 · ident____ · Type the whole word", "identical", "完全相同的纸张。Each team received an identical sheet and placed it across a gap between two books. · ident + ical", "Each team received an identical sheet and placed it across a gap between two books. · ident + ical"), ["ical"]),
    withAlternatives(gap("Gap 2 · supp___ · Type the whole word", "support", "承受重量。A flat sheet could support only a few coins. · supp + ort", "A flat sheet could support only a few coins. · supp + ort"), ["ort"]),
    withAlternatives(gap("Gap 3 · rid___ · Type the whole word", "ridges", "狭窄的凸棱。Folding the paper into a series of narrow ridges made it much more ___ to bending. · rid + ges", "Folding the paper into a series of narrow ridges made it much more ___ to bending. · rid + ges"), ["ges"]),
    withAlternatives(gap("Gap 4 · resis____ · Type the whole word", "resistant", "抵抗弯曲。Folding the paper into a series of narrow ___ made it much more resistant to bending. · resis + tant", "Folding the paper into a series of narrow ___ made it much more resistant to bending. · resis + tant"), ["tant"]),
    withAlternatives(gap("Gap 5 · gradu____ · Type the whole word", "gradually", "逐步添加。The teams added coins gradually until the paper collapsed. · gradu + ally", "The teams added coins gradually until the paper collapsed. · gradu + ally"), ["ally"]),
    withAlternatives(gap("Gap 6 · influ____ · Type the whole word", "influence", "偶然因素的影响。To reduce the influence of chance, they repeated each test and calculated the ___ load. · influ + ence", "To reduce the influence of chance, they repeated each test and calculated the ___ load. · influ + ence"), ["ence"]),
    withAlternatives(gap("Gap 7 · aver___ · Type the whole word", "average", "平均负荷。To reduce the ___ of chance, they repeated each test and calculated the average load. · aver + age", "To reduce the ___ of chance, they repeated each test and calculated the average load. · aver + age"), ["age"]),
    withAlternatives(gap("Gap 8 · addit_____ · Type the whole word", "additional", "额外材料。The best design used no additional material. · addit + ional", "The best design used no additional material. · addit + ional"), ["ional"])
  ], "toefl", "vocabulary");

  passage("toefl-memory", "B2", "词汇记忆 · 单词补全", "Learning in Context · Complete the words", "Complete each word. Each underscore represents one missing letter.\n\nTwo groups learned unfamiliar words. The first group saw each word in a single (1) sent____ repeated several times. The second group encountered it in a (2) vari___ of short texts. Both groups spent an (3) equ__ amount of time studying. On an immediate test their scores were (4) simi___, but a week later the second group showed better (5) rec___. The researchers suggested that different contexts might provide several routes to the same (6) mean___. They warned that the small (7) sam___ made it difficult to draw a firm (8) concl_____.", [
    withAlternatives(gap("Gap 1 · sent____ · Type the whole word", "sentence", "一个句子。The first group saw each word in a single sentence repeated several times. · sent + ence", "The first group saw each word in a single sentence repeated several times. · sent + ence"), ["ence"]),
    withAlternatives(gap("Gap 2 · vari___ · Type the whole word", "variety", "多种不同的短文。The second group encountered it in a variety of short texts. · vari + ety", "The second group encountered it in a variety of short texts. · vari + ety"), ["ety"]),
    withAlternatives(gap("Gap 3 · equ__ · Type the whole word", "equal", "相等的时间。Both groups spent an equal amount of time studying. · equ + al", "Both groups spent an equal amount of time studying. · equ + al"), ["al"]),
    withAlternatives(gap("Gap 4 · simi___ · Type the whole word", "similar", "分数相近。On an immediate test their scores were similar, but a week later the second group showed better ___. · simi + lar", "On an immediate test their scores were similar, but a week later the second group showed better ___. · simi + lar"), ["lar"]),
    withAlternatives(gap("Gap 5 · rec___ · Type the whole word", "recall", "回忆能力。On an immediate test their scores were ___, but a week later the second group showed better recall. · rec + all", "On an immediate test their scores were ___, but a week later the second group showed better recall. · rec + all"), ["all"]),
    withAlternatives(gap("Gap 6 · mean___ · Type the whole word", "meaning", "相同含义。The researchers suggested that different contexts might provide several routes to the same meaning. · mean + ing", "The researchers suggested that different contexts might provide several routes to the same meaning. · mean + ing"), ["ing"]),
    withAlternatives(gap("Gap 7 · sam___ · Type the whole word", "sample", "样本较小。They warned that the small sample made it difficult to draw a firm ___. · sam + ple", "They warned that the small sample made it difficult to draw a firm ___. · sam + ple"), ["ple"]),
    withAlternatives(gap("Gap 8 · concl_____ · Type the whole word", "conclusion", "得出结论。They warned that the small ___ made it difficult to draw a firm conclusion. · concl + usion", "They warned that the small ___ made it difficult to draw a firm conclusion. · concl + usion"), ["usion"])
  ], "toefl", "vocabulary");

  passage("toefl-tides", "B2", "潮间带 · 单词补全", "Life Between Tides · Complete the words", "Complete each word. Each underscore represents one missing letter.\n\nThe rocky shore is divided into zones according to how often the sea covers it. Organisms near the upper (1) boun____ may spend hours exposed to dry air. Some close their shells to (2) prev___ water loss. Others hide in narrow (3) crev____ where moisture remains. Lower down, the risk of drying is less (4) sev___, but space is in greater (5) dem___. Many species compete for a (6) limi___ area of rock. Their final (7) distri______ reflects both physical conditions and (8) compet_____ with neighbours.", [
    withAlternatives(gap("Gap 1 · boun____ · Type the whole word", "boundary", "上部边界。Organisms near the upper boundary may spend hours exposed to dry air. · boun + dary", "Organisms near the upper boundary may spend hours exposed to dry air. · boun + dary"), ["dary"]),
    withAlternatives(gap("Gap 2 · prev___ · Type the whole word", "prevent", "防止水分流失。Some close their shells to prevent water loss. · prev + ent", "Some close their shells to prevent water loss. · prev + ent"), ["ent"]),
    withAlternatives(gap("Gap 3 · crev____ · Type the whole word", "crevices", "细小岩缝。Others hide in narrow crevices where moisture remains. · crev + ices", "Others hide in narrow crevices where moisture remains. · crev + ices"), ["ices"]),
    withAlternatives(gap("Gap 4 · sev___ · Type the whole word", "severe", "不那么严重。Lower down, the risk of drying is less severe, but space is in greater ___. · sev + ere", "Lower down, the risk of drying is less severe, but space is in greater ___. · sev + ere"), ["ere"]),
    withAlternatives(gap("Gap 5 · dem___ · Type the whole word", "demand", "需求较大。Lower down, the risk of drying is less ___, but space is in greater demand. · dem + and", "Lower down, the risk of drying is less ___, but space is in greater demand. · dem + and"), ["and"]),
    withAlternatives(gap("Gap 6 · limi___ · Type the whole word", "limited", "有限面积。Many species compete for a limited area of rock. · limi + ted", "Many species compete for a limited area of rock. · limi + ted"), ["ted"]),
    withAlternatives(gap("Gap 7 · distri______ · Type the whole word", "distribution", "最终分布。Their final distribution reflects both physical conditions and ___ with neighbours. · distri + bution", "Their final distribution reflects both physical conditions and ___ with neighbours. · distri + bution"), ["bution"]),
    withAlternatives(gap("Gap 8 · compet_____ · Type the whole word", "competition", "与邻居竞争。Their final ___ reflects both physical conditions and competition with neighbours. · compet + ition", "Their final ___ reflects both physical conditions and competition with neighbours. · compet + ition"), ["ition"])
  ], "toefl", "vocabulary");

  passage("toefl-noise", "B2", "城市声景 · 单词补全", "Mapping Sound · Complete the words", "Complete each word. Each underscore represents one missing letter.\n\nA group of volunteers created a sound map of their city. They used the same type of (1) micro_____ at every location and recorded for a fixed (2) dura____. To avoid giving busy roads too much (3) wei___, they included quiet courtyards in the survey. The results revealed a clear (4) cont____ between weekday and weekend mornings. One unexpected (5) find___ was that a narrow lane seemed louder than a nearby square. The researchers proposed that sound could (6) refl___ off the walls. They planned a further (7) exper_____ to test this (8) explan_____.", [
    withAlternatives(gap("Gap 1 · micro_____ · Type the whole word", "microphone", "录音设备。They used the same type of microphone at every location and recorded for a fixed ___. · micro + phone", "They used the same type of microphone at every location and recorded for a fixed ___. · micro + phone"), ["phone"]),
    withAlternatives(gap("Gap 2 · dura____ · Type the whole word", "duration", "固定时长。They used the same type of ___ at every location and recorded for a fixed duration. · dura + tion", "They used the same type of ___ at every location and recorded for a fixed duration. · dura + tion"), ["tion"]),
    withAlternatives(gap("Gap 3 · wei___ · Type the whole word", "weight", "比重过大。To avoid giving busy roads too much weight, they included quiet courtyards in the survey. · wei + ght", "To avoid giving busy roads too much weight, they included quiet courtyards in the survey. · wei + ght"), ["ght"]),
    withAlternatives(gap("Gap 4 · cont____ · Type the whole word", "contrast", "鲜明对照。The results revealed a clear contrast between weekday and weekend mornings. · cont + rast", "The results revealed a clear contrast between weekday and weekend mornings. · cont + rast"), ["rast"]),
    withAlternatives(gap("Gap 5 · find___ · Type the whole word", "finding", "意外发现。One unexpected finding was that a narrow lane seemed louder than a nearby square. · find + ing", "One unexpected finding was that a narrow lane seemed louder than a nearby square. · find + ing"), ["ing"]),
    withAlternatives(gap("Gap 6 · refl___ · Type the whole word", "reflect", "声音反射。The researchers proposed that sound could reflect off the walls. · refl + ect", "The researchers proposed that sound could reflect off the walls. · refl + ect"), ["ect"]),
    withAlternatives(gap("Gap 7 · exper_____ · Type the whole word", "experiment", "进一步实验。They planned a further experiment to test this ___. · exper + iment", "They planned a further experiment to test this ___. · exper + iment"), ["iment"]),
    withAlternatives(gap("Gap 8 · explan_____ · Type the whole word", "explanation", "检验这一解释。They planned a further ___ to test this explanation. · explan + ation", "They planned a further ___ to test this explanation. · explan + ation"), ["ation"])
  ], "toefl", "vocabulary");

  passage("toefl-migration", "B2", "迁徙与风向 · 单词补全", "Flight Routes · Complete the words", "Complete each word. Each underscore represents one missing letter.\n\nA tracking project followed birds on their autumn journey. Instead of taking the (1) shor____ route, several birds made a wide (2) det___ along the coast. Weather records showed that they had taken (3) advan____ of favourable winds. Although they covered a greater (4) dist____, they reached their destination earlier than expected. The team used a computer (5) mod__ to estimate energy use. Its initial (6) predic_____ agreed with the tracking data, but the scientists remained (7) caut____ because wind conditions can vary (8) consid______ from year to year.", [
    withAlternatives(gap("Gap 1 · shor____ · Type the whole word", "shortest", "最短路线。Instead of taking the shortest route, several birds made a wide ___ along the coast. · shor + test", "Instead of taking the shortest route, several birds made a wide ___ along the coast. · shor + test"), ["test"]),
    withAlternatives(gap("Gap 2 · det___ · Type the whole word", "detour", "绕道而行。Instead of taking the ___ route, several birds made a wide detour along the coast. · det + our", "Instead of taking the ___ route, several birds made a wide detour along the coast. · det + our"), ["our"]),
    withAlternatives(gap("Gap 3 · advan____ · Type the whole word", "advantage", "利用顺风。Weather records showed that they had taken advantage of favourable winds. · advan + tage", "Weather records showed that they had taken advantage of favourable winds. · advan + tage"), ["tage"]),
    withAlternatives(gap("Gap 4 · dist____ · Type the whole word", "distance", "更长距离。Although they covered a greater distance, they reached their destination earlier than expected. · dist + ance", "Although they covered a greater distance, they reached their destination earlier than expected. · dist + ance"), ["ance"]),
    withAlternatives(gap("Gap 5 · mod__ · Type the whole word", "model", "计算机模型。The team used a computer model to estimate energy use. · mod + el", "The team used a computer model to estimate energy use. · mod + el"), ["el"]),
    withAlternatives(gap("Gap 6 · predic_____ · Type the whole word", "predictions", "初步预测。Its initial predictions agreed with the tracking data, but the scientists remained ___ because wind conditions can vary ___ from year to year. · predic + tions", "Its initial predictions agreed with the tracking data, but the scientists remained ___ because wind conditions can vary ___ from year to year. · predic + tions"), ["tions"]),
    withAlternatives(gap("Gap 7 · caut____ · Type the whole word", "cautious", "保持谨慎。Its initial ___ agreed with the tracking data, but the scientists remained cautious because wind conditions can vary ___ from year to year. · caut + ious", "Its initial ___ agreed with the tracking data, but the scientists remained cautious because wind conditions can vary ___ from year to year. · caut + ious"), ["ious"]),
    withAlternatives(gap("Gap 8 · consid______ · Type the whole word", "considerably", "变化幅度很大。Its initial ___ agreed with the tracking data, but the scientists remained ___ because wind conditions can vary considerably from year to year. · consid + erably", "Its initial ___ agreed with the tracking data, but the scientists remained ___ because wind conditions can vary considerably from year to year. · consid + erably"), ["erably"])
  ], "toefl", "vocabulary");

  passage("cambridge-volunteer", "B2", "志愿者培训 · 词形转换", "Training Volunteers · Word formation", "Use the word in capitals to form a word that fits the gap.\n\nThe centre depends on the (1) ___ (GENEROUS) of local residents. No previous experience is (2) ___ (NECESSITY), but regular (3) ___ (ATTEND) is expected. Each new volunteer receives a short (4) ___ (INTRODUCE) to the building. A supervisor explains how to deal with visitors (5) ___ (POLITE) and what to do in an (6) ___ (EMERGENT). The first shift can be tiring, yet most people find the work deeply (7) ___ (SATISFY). Many volunteers have made lasting (8) ___ (FRIEND) through the project.", [
    gap("Gap 1 · GENEROUS · Change the word form", "generosity", "名词表示慷慨。generous → generosity · The centre depends on the generosity of local residents.", "generous → generosity · The centre depends on the generosity of local residents."),
    gap("Gap 2 · NECESSITY · Change the word form", "necessary", "形容词作表语。necessity → necessary · No previous experience is necessary, but regular ___ is expected.", "necessity → necessary · No previous experience is necessary, but regular ___ is expected."),
    gap("Gap 3 · ATTEND · Change the word form", "attendance", "出勤这一抽象名词。attend → attendance · No previous experience is ___, but regular attendance is expected.", "attend → attendance · No previous experience is ___, but regular attendance is expected."),
    gap("Gap 4 · INTRODUCE · Change the word form", "introduction", "介绍用名词。introduce → introduction · Each new volunteer receives a short introduction to the building.", "introduce → introduction · Each new volunteer receives a short introduction to the building."),
    gap("Gap 5 · POLITE · Change the word form", "politely", "副词修饰待人方式。polite → politely · A supervisor explains how to deal with visitors politely and what to do in an ___.", "polite → politely · A supervisor explains how to deal with visitors politely and what to do in an ___."),
    gap("Gap 6 · EMERGENT · Change the word form", "emergency", "紧急情况用单数名词。emergent → emergency · A supervisor explains how to deal with visitors ___ and what to do in an emergency.", "emergent → emergency · A supervisor explains how to deal with visitors ___ and what to do in an emergency."),
    gap("Gap 7 · SATISFY · Change the word form", "satisfying", "工作令人满意用现在分词形容词。satisfy → satisfying · The first shift can be tiring, yet most people find the work deeply satisfying.", "satisfy → satisfying · The first shift can be tiring, yet most people find the work deeply satisfying."),
    withAlternatives(gap("Gap 8 · FRIEND · Change the word form", "friendships", "make friends 指结交朋友，make friendships 指建立友谊。这里两种复数名词都成立。", "The plural noun can describe the people (friends) or the relationships (friendships)."), ["friends"])
  ], "cambridge", "vocabulary");

  passage("cambridge-festival", "B2", "电影节筹备 · 词形转换", "A Film Festival · Word formation", "Use the word in capitals to form a word that fits the gap.\n\nThe festival began as a small (1) ___ (GATHER) of film students. Its growing (2) ___ (POPULAR) soon forced the organisers to find a larger venue. This year the (3) ___ (SELECT) committee received over a hundred films. Each entry was judged (4) ___ (INDEPENDENT) by two reviewers. The opening film was an (5) ___ (ADAPT) of a novel, notable for its (6) ___ (IMAGINE) use of colour. Despite a brief technical (7) ___ (FAIL), the evening was a great (8) ___ (SUCCEED).", [
    gap("Gap 1 · GATHER · Change the word form", "gathering", "一次聚会用名词。gather → gathering · The festival began as a small gathering of film students.", "gather → gathering · The festival began as a small gathering of film students."),
    gap("Gap 2 · POPULAR · Change the word form", "popularity", "日益增长的受欢迎程度。popular → popularity · Its growing popularity soon forced the organisers to find a larger venue.", "popular → popularity · Its growing popularity soon forced the organisers to find a larger venue."),
    gap("Gap 3 · SELECT · Change the word form", "selection", "评选委员会用名词作定语。select → selection · This year the selection committee received over a hundred films.", "select → selection · This year the selection committee received over a hundred films."),
    gap("Gap 4 · INDEPENDENT · Change the word form", "independently", "独立地评审用副词。independent → independently · Each entry was judged independently by two reviewers.", "independent → independently · Each entry was judged independently by two reviewers."),
    gap("Gap 5 · ADAPT · Change the word form", "adaptation", "小说改编作品用名词。adapt → adaptation · The opening film was an adaptation of a novel, notable for its ___ use of colour.", "adapt → adaptation · The opening film was an adaptation of a novel, notable for its ___ use of colour."),
    gap("Gap 6 · IMAGINE · Change the word form", "imaginative", "富有创意的用形容词。imagine → imaginative · The opening film was an ___ of a novel, notable for its imaginative use of colour.", "imagine → imaginative · The opening film was an ___ of a novel, notable for its imaginative use of colour."),
    gap("Gap 7 · FAIL · Change the word form", "failure", "技术故障用名词。fail → failure · Despite a brief technical failure, the evening was a great ___.", "fail → failure · Despite a brief technical failure, the evening was a great ___."),
    gap("Gap 8 · SUCCEED · Change the word form", "success", "一次成功用名词。succeed → success · Despite a brief technical ___, the evening was a great success.", "succeed → success · Despite a brief technical ___, the evening was a great success.")
  ], "cambridge", "vocabulary");

  passage("cambridge-repairclub", "B2", "维修社团 · 词形转换", "Repair Club · Word formation", "Use the word in capitals to form a word that fits the gap.\n\nThe club encourages the (1) ___ (USE) of old objects by giving them a second life. Its members share (2) ___ (PRACTICE) skills and offer advice to complete (3) ___ (BEGIN). Before any work starts, members make a careful (4) ___ (ASSESS) of the damage. If a repair seems (5) ___ (SAFE), they refuse to attempt it. The club makes no charge, although small (6) ___ (DONATE) are welcome. The most (7) ___ (VALUE) lesson is often the (8) ___ (IMPORTANT) of patience.", [
    withAlternatives(gap("Gap 1 · USE · Change the word form", "reuse", "再次使用加前缀。use → reuse · The club encourages the reuse of old objects by giving them a second life.", "use → reuse · The club encourages the reuse of old objects by giving them a second life."), ["re-use"]),
    gap("Gap 2 · PRACTICE · Change the word form", "practical", "实用的技能用形容词。practice → practical · Its members share practical skills and offer advice to complete ___.", "practice → practical · Its members share practical skills and offer advice to complete ___."),
    gap("Gap 3 · BEGIN · Change the word form", "beginners", "初学者泛指多人。begin → beginners · Its members share ___ skills and offer advice to complete beginners.", "begin → beginners · Its members share ___ skills and offer advice to complete beginners."),
    gap("Gap 4 · ASSESS · Change the word form", "assessment", "评估用名词。assess → assessment · Before any work starts, members make a careful assessment of the damage.", "assess → assessment · Before any work starts, members make a careful assessment of the damage."),
    gap("Gap 5 · SAFE · Change the word form", "unsafe", "拒绝尝试暗示不安全。safe → unsafe · If a repair seems unsafe, they refuse to attempt it.", "safe → unsafe · If a repair seems unsafe, they refuse to attempt it."),
    gap("Gap 6 · DONATE · Change the word form", "donations", "由复数谓语判断捐款用复数。donate → donations · The club makes no charge, although small donations are welcome.", "donate → donations · The club makes no charge, although small donations are welcome."),
    gap("Gap 7 · VALUE · Change the word form", "valuable", "有价值的用形容词。value → valuable · The most valuable lesson is often the ___ of patience.", "value → valuable · The most valuable lesson is often the ___ of patience."),
    gap("Gap 8 · IMPORTANT · Change the word form", "importance", "重要性用名词。important → importance · The most ___ lesson is often the importance of patience.", "important → importance · The most ___ lesson is often the importance of patience.")
  ], "cambridge", "vocabulary");

  passage("cambridge-walking", "B2", "步行城市 · 词形转换", "Walking in Town · Word formation", "Use the word in capitals to form a word that fits the gap.\n\nThe town commissioned an (1) ___ (INVESTIGATE) into why so few people walked to work. Residents complained about the (2) ___ (ABSENT) of shade and the (3) ___ (WIDE) of the roads they had to cross. Some found the signs (4) ___ (CONFUSE) because arrows pointed in opposite directions. The council responded by making crossings more (5) ___ (ACCESS) and placing benches at (6) ___ (REGULAR) spaced intervals. A follow-up study recorded a (7) ___ (SIGNIFICANCE) rise in pedestrian numbers, particularly in (8) ___ (RESIDE) areas.", [
    gap("Gap 1 · INVESTIGATE · Change the word form", "investigation", "一项调查用名词。investigate → investigation · The town commissioned an investigation into why so few people walked to work.", "investigate → investigation · The town commissioned an investigation into why so few people walked to work."),
    gap("Gap 2 · ABSENT · Change the word form", "absence", "缺乏用名词。absent → absence · Residents complained about the absence of shade and the ___ of the roads they had to cross.", "absent → absence · Residents complained about the absence of shade and the ___ of the roads they had to cross."),
    gap("Gap 3 · WIDE · Change the word form", "width", "宽度是不规则名词。wide → width · Residents complained about the ___ of shade and the width of the roads they had to cross.", "wide → width · Residents complained about the ___ of shade and the width of the roads they had to cross."),
    gap("Gap 4 · CONFUSE · Change the word form", "confusing", "标牌令人困惑。confuse → confusing · Some found the signs confusing because arrows pointed in opposite directions.", "confuse → confusing · Some found the signs confusing because arrows pointed in opposite directions."),
    gap("Gap 5 · ACCESS · Change the word form", "accessible", "更易到达用形容词。access → accessible · The council responded by making crossings more accessible and placing benches at ___ spaced intervals.", "access → accessible · The council responded by making crossings more accessible and placing benches at ___ spaced intervals."),
    gap("Gap 6 · REGULAR · Change the word form", "regularly", "副词修饰间距安排。regular → regularly · The council responded by making crossings more ___ and placing benches at regularly spaced intervals.", "regular → regularly · The council responded by making crossings more ___ and placing benches at regularly spaced intervals."),
    gap("Gap 7 · SIGNIFICANCE · Change the word form", "significant", "显著的增长用形容词。significance → significant · A follow-up study recorded a significant rise in pedestrian numbers, particularly in ___ areas.", "significance → significant · A follow-up study recorded a significant rise in pedestrian numbers, particularly in ___ areas."),
    gap("Gap 8 · RESIDE · Change the word form", "residential", "住宅区用形容词。reside → residential · A follow-up study recorded a ___ rise in pedestrian numbers, particularly in residential areas.", "reside → residential · A follow-up study recorded a ___ rise in pedestrian numbers, particularly in residential areas.")
  ], "cambridge", "vocabulary");

  passage("cambridge-reviewers", "C1", "同行评议 · 词形转换", "Reviewing Evidence · Word formation", "Use the word in capitals to form a word that fits the gap.\n\nThe panel questioned the (1) ___ (RELIABLE) of the figures. A minor (2) ___ (DISCREPANT) between two tables had initially gone (3) ___ (NOTICE) until a reader pointed it out. The authors readily acknowledged their (4) ___ (RESPONSIBLE) for the error. They explained that one column had been deleted (5) ___ (ACCIDENTAL) during the (6) ___ (PREPARE) of the report. The revised figures were (7) ___ (CONSISTENCY) with the original argument, but the incident highlighted the need for greater (8) ___ (TRANSPARENT).", [
    gap("Gap 1 · RELIABLE · Change the word form", "reliability", "可靠性用名词。reliable → reliability · The panel questioned the reliability of the figures.", "reliable → reliability · The panel questioned the reliability of the figures."),
    gap("Gap 2 · DISCREPANT · Change the word form", "discrepancy", "差异用单数名词。discrepant → discrepancy · A minor discrepancy between two tables had initially gone ___ until a reader pointed it out.", "discrepant → discrepancy · A minor discrepancy between two tables had initially gone ___ until a reader pointed it out."),
    gap("Gap 3 · NOTICE · Change the word form", "unnoticed", "起初未被注意用否定形式。notice → unnoticed · A minor ___ between two tables had initially gone unnoticed until a reader pointed it out.", "notice → unnoticed · A minor ___ between two tables had initially gone unnoticed until a reader pointed it out."),
    gap("Gap 4 · RESPONSIBLE · Change the word form", "responsibility", "责任用名词。responsible → responsibility · The authors readily acknowledged their responsibility for the error.", "responsible → responsibility · The authors readily acknowledged their responsibility for the error."),
    gap("Gap 5 · ACCIDENTAL · Change the word form", "accidentally", "意外地用副词。accidental → accidentally · They explained that one column had been deleted accidentally during the ___ of the report.", "accidental → accidentally · They explained that one column had been deleted accidentally during the ___ of the report."),
    gap("Gap 6 · PREPARE · Change the word form", "preparation", "准备过程用名词。prepare → preparation · They explained that one column had been deleted ___ during the preparation of the report.", "prepare → preparation · They explained that one column had been deleted ___ during the preparation of the report."),
    gap("Gap 7 · CONSISTENCY · Change the word form", "consistent", "与某事一致用形容词。consistency → consistent · The revised figures were consistent with the original argument, but the incident highlighted the need for greater ___.", "consistency → consistent · The revised figures were consistent with the original argument, but the incident highlighted the need for greater ___."),
    gap("Gap 8 · TRANSPARENT · Change the word form", "transparency", "透明度用名词。transparent → transparency · The revised figures were ___ with the original argument, but the incident highlighted the need for greater transparency.", "transparent → transparency · The revised figures were ___ with the original argument, but the incident highlighted the need for greater transparency.")
  ], "cambridge", "vocabulary");

  passage("cambridge-theatre", "C1", "舞台设计 · 词形转换", "Stage Design · Word formation", "Use the word in capitals to form a word that fits the gap.\n\nThe (1) ___ (SIMPLE) of the set was deliberate. Its designer wanted to avoid a single (2) ___ (DISTRACT) from the dialogue. A single chair was the only easily (3) ___ (RECOGNISE) piece of furniture. Changes in lighting created the (4) ___ (ILLUDE) of movement, while the actors remained (5) ___ (MOTION) throughout the scene. The effect was (6) ___ (SURPRISING) powerful. Several critics praised the (7) ___ (ORIGINAL) of the production and the remarkable (8) ___ (PRECISE) of the performers.", [
    gap("Gap 1 · SIMPLE · Change the word form", "simplicity", "简洁性用名词。simple → simplicity · The simplicity of the set was deliberate.", "simple → simplicity · The simplicity of the set was deliberate."),
    gap("Gap 2 · DISTRACT · Change the word form", "distraction", "分散注意力的事物。distract → distraction · Its designer wanted to avoid a single distraction from the dialogue.", "distract → distraction · Its designer wanted to avoid a single distraction from the dialogue."),
    withAlternatives(gap("Gap 3 · RECOGNISE · Change the word form", "recognisable", "可辨认的用形容词。recognise → recognisable · A single chair was the only easily recognisable piece of furniture.", "recognise → recognisable · A single chair was the only easily recognisable piece of furniture."), ["recognizable"]),
    gap("Gap 4 · ILLUDE · Change the word form", "illusion", "错觉用名词。illude → illusion · Changes in lighting created the illusion of movement, while the actors remained ___ without moving a muscle.", "illude → illusion · Changes in lighting created the illusion of movement, while the actors remained ___ without moving a muscle."),
    gap("Gap 5 · MOTION · Change the word form", "motionless", "灯光造成移动的错觉，演员本身静止。remain 后接形容词，给 motion 加上表示缺少的后缀 -less。", "The movement is an illusion produced by light. Remained takes an adjective here. Add -less to motion to describe the actors.") ,
    gap("Gap 6 · SURPRISING · Change the word form", "surprisingly", "副词修饰强有力。surprising → surprisingly · The effect was surprisingly powerful.", "surprising → surprisingly · The effect was surprisingly powerful."),
    gap("Gap 7 · ORIGINAL · Change the word form", "originality", "独创性用名词。original → originality · Several critics praised the originality of the production and the remarkable ___ of the performers.", "original → originality · Several critics praised the originality of the production and the remarkable ___ of the performers."),
    gap("Gap 8 · PRECISE · Change the word form", "precision", "精确性用名词。precise → precision · Several critics praised the ___ of the production and the remarkable precision of the performers.", "precise → precision · Several critics praised the ___ of the production and the remarkable precision of the performers.")
  ], "cambridge", "vocabulary");

  passage("cambridge-cycling", "B2", "单车旅行 · 开放填空", "On Two Wheels · Open cloze", "Use one word in each gap.\n\nI had never travelled (1) ___ bicycle for more than a day until last summer. A friend (2) ___ mine suggested a trip along the coast. Neither of us knew how (3) ___ the journey would take, so we allowed ourselves a week. We set (4) ___ at dawn in order (5) ___ avoid the traffic. The hills were steeper (6) ___ we had expected, but the scenery made (7) ___ for the effort. By the time we reached the coast, we had run out (8) ___ water.", [
    gap("Gap 1 · One word", "by", "固定结构或语境搭配 “by bicycle”。", "by bicycle"),
    gap("Gap 2 · One word", "of", "固定结构或语境搭配 “a friend of mine”。", "a friend of mine"),
    gap("Gap 3 · One word", "long", "固定结构或语境搭配 “how long something takes”。", "how long something takes"),
    withAlternatives(gap("Gap 4 · One word", "off", "固定结构或语境搭配 “set off at dawn”。", "set off at dawn"), ["out"]),
    gap("Gap 5 · One word", "to", "固定结构或语境搭配 “in order to”。", "in order to"),
    gap("Gap 6 · One word", "than", "固定结构或语境搭配 “steeper than”。", "steeper than"),
    gap("Gap 7 · One word", "up", "固定结构或语境搭配 “make up for”。", "make up for"),
    gap("Gap 8 · One word", "of", "固定结构或语境搭配 “run out of”。", "run out of")
  ], "cambridge", "grammar");

  passage("cambridge-readingclub", "B2", "读书会 · 开放填空", "A Reading Group · Open cloze", "Use one word in each gap.\n\nOur group meets once (1) ___ month. Each member takes (2) ___ in turns to choose a book. We used to insist (3) ___ finishing every chapter before meeting, but that put people (4) ___ joining. Now anyone can come, regardless (5) ___ how much they have read. There is no need (6) ___ prepare notes. What matters (7) ___ that everyone has a chance to speak, even (8) ___ they disagree with the rest of us.", [
    withAlternatives(gap("Gap 1 · One word", "a", "固定结构或语境搭配 “once a month”。", "once a month"), ["per"]),
    gap("Gap 2 · One word", "it", "固定结构或语境搭配 “take it in turns”。", "take it in turns"),
    withAlternatives(gap("Gap 3 · One word", "on", "固定结构或语境搭配 “insist on doing”。", "insist on doing"), ["upon"]),
    gap("Gap 4 · One word", "off", "固定结构或语境搭配 “put someone off doing”。", "put someone off doing"),
    gap("Gap 5 · One word", "of", "固定结构或语境搭配 “regardless of”。", "regardless of"),
    gap("Gap 6 · One word", "to", "固定结构或语境搭配 “no need to”。", "no need to"),
    gap("Gap 7 · One word", "is", "固定结构或语境搭配 “what matters is that”。", "what matters is that"),
    withAlternatives(gap("Gap 8 · One word", "if", "固定结构或语境搭配 “even if”。", "even if"), ["though","when"])
  ], "cambridge", "grammar");

  passage("cambridge-market", "B2", "集市经营 · 开放填空", "Market Day · Open cloze", "Use one word in each gap.\n\nIt was not (1) ___ I helped at a market that I realised how much work was involved. Apart (2) ___ setting up the stall, we had to keep track (3) ___ every sale. Hardly had we finished arranging the fruit (4) ___ the first customers arrived. Some wanted to know (5) ___ or not the apples were local. Others were interested (6) ___ buying whole boxes. By midday we had sold twice (7) ___ many pears as apples and had very (8) ___ pears left. Only three remained from the original crate of eighty.", [
    withAlternatives(gap("Gap 1 · One word", "until", "not until 表示直到那时才发生，till 也可用。", "Not until marks the point when the speaker realised this. Till also fits."), ["till"]),
    gap("Gap 2 · One word", "from", "固定结构或语境搭配 “apart from”。", "apart from"),
    gap("Gap 3 · One word", "of", "固定结构或语境搭配 “keep track of”。", "keep track of"),
    gap("Gap 4 · One word", "when", "固定结构或语境搭配 “hardly had … when”。", "hardly had … when"),
    gap("Gap 5 · One word", "whether", "固定结构或语境搭配 “whether or not”。", "whether or not"),
    gap("Gap 6 · One word", "in", "固定结构或语境搭配 “interested in”。", "interested in"),
    gap("Gap 7 · One word", "as", "固定结构或语境搭配 “twice as many … as”。", "twice as many … as"),
    gap("Gap 8 · One word", "few", "80 个梨只剩 3 个，表示数量很少。pears 是可数名词复数，使用 few。", "Only three of eighty remained. Use few for a small number of countable objects.")
  ], "cambridge", "grammar");

  passage("cambridge-underground", "B2", "地下车站 · 开放填空", "Below the City · Open cloze", "Use one word in each gap.\n\nThe station is well worth (1) ___ visit, even for those (2) ___ have no intention of catching a train. Its walls are covered (3) ___ tiles, each of (4) ___ depicts a local landmark. Not (5) ___ do the pictures brighten the platforms, but they also help passengers find their way. The designers paid particular attention (6) ___ the exits so (7) ___ visitors could recognise them from a distance. The project took less time (8) ___ anyone had predicted.", [
    gap("Gap 1 · One word", "a", "固定结构或语境搭配 “worth a visit”。", "worth a visit"),
    withAlternatives(gap("Gap 2 · One word", "who", "固定结构或语境搭配 “those who”。", "those who"), ["that"]),
    withAlternatives(gap("Gap 3 · One word", "with", "固定结构或语境搭配 “covered with”。", "covered with"), ["in"]),
    gap("Gap 4 · One word", "which", "固定结构或语境搭配 “each of which”。", "each of which"),
    gap("Gap 5 · One word", "only", "固定结构或语境搭配 “not only … but also”。", "not only … but also"),
    gap("Gap 6 · One word", "to", "固定结构或语境搭配 “pay attention to”。", "pay attention to"),
    gap("Gap 7 · One word", "that", "固定结构或语境搭配 “so that”。", "so that"),
    gap("Gap 8 · One word", "than", "固定结构或语境搭配 “less time than”。", "less time than")
  ], "cambridge", "grammar");

  passage("cambridge-debate", "C1", "辩论技巧 · 开放填空", "Listening to Arguments · Open cloze", "Use one word in each gap.\n\nThere is little point (1) ___ winning a debate if nobody understands your argument. A speaker should be able (2) ___ explain a difficult idea without relying (3) ___ specialist terms. The more familiar you are with a subject, (4) ___ easier it is to forget what a beginner needs. Rather (5) ___ dismissing a question, try to work (6) ___ why it was asked. It may turn (7) ___ that the listener has spotted a weakness you were unaware (8) ___.", [
    gap("Gap 1 · One word", "in", "固定结构或语境搭配 “little point in doing”。", "little point in doing"),
    gap("Gap 2 · One word", "to", "固定结构或语境搭配 “be able to”。", "be able to"),
    withAlternatives(gap("Gap 3 · One word", "on", "固定结构或语境搭配 “rely on”。", "rely on"), ["upon"]),
    gap("Gap 4 · One word", "the", "固定结构或语境搭配 “the more … the easier”。", "the more … the easier"),
    gap("Gap 5 · One word", "than", "固定结构或语境搭配 “rather than”。", "rather than"),
    gap("Gap 6 · One word", "out", "固定结构或语境搭配 “work out why”。", "work out why"),
    gap("Gap 7 · One word", "out", "固定结构或语境搭配 “turn out that”。", "turn out that"),
    gap("Gap 8 · One word", "of", "固定结构或语境搭配 “unaware of”。", "unaware of")
  ], "cambridge", "grammar");

  passage("cambridge-restoration", "C1", "古建筑修缮 · 开放填空", "An Old Mill · Open cloze", "Use one word in each gap.\n\nNo sooner had repairs begun (1) ___ the builders uncovered a second floor beneath the first. What appeared (2) ___ be ordinary dust contained fragments of glass. In (3) ___ of the delay, the owners agreed to leave everything in place (4) ___ a specialist arrived. Had it not been (5) ___ a photograph taken decades earlier, the purpose of the room might never (6) ___ been established. As (7) ___ turned out, the building had once served (8) ___ a workshop.", [
    gap("Gap 1 · One word", "than", "固定结构或语境搭配 “no sooner … than”。", "no sooner … than"),
    gap("Gap 2 · One word", "to", "固定结构或语境搭配 “appear to be”。", "appear to be"),
    gap("Gap 3 · One word", "spite", "固定结构或语境搭配 “in spite of”。", "in spite of"),
    withAlternatives(gap("Gap 4 · One word", "until", "固定结构或语境搭配 “until someone arrived”。", "until someone arrived"), ["till","before"]),
    gap("Gap 5 · One word", "for", "固定结构或语境搭配 “had it not been for”。", "had it not been for"),
    gap("Gap 6 · One word", "have", "固定结构或语境搭配 “might never have been”。", "might never have been"),
    gap("Gap 7 · One word", "it", "固定结构或语境搭配 “as it turned out”。", "as it turned out"),
    gap("Gap 8 · One word", "as", "固定结构或语境搭配 “serve as”。", "serve as")
  ], "cambridge", "grammar");

  function withAlternatives(item, accepted) {
    item.fields[0].accepted = accepted;
    return item;
  }

  // Independent vocabulary items for mixed Cambridge English rounds.
  const collocations = [
    ['Could you ___ an eye on my bag while I buy the tickets?', 'keep|hold|watch|see',0,'keep an eye on','照看'],
    ['It took several talks to ___ an agreement on the price.', 'arrive|reach|touch|get',1,'reach an agreement','达成协议'],
    ['The guide drew our ___ to a tiny detail in the painting.', 'notice|view|attention|thought',2,'draw attention to','使人注意'],
    ['The lecture was cancelled at very short ___.', 'warning|time|news|notice',3,'at short notice','临时通知'],
    ['I tried to phone the office, but I could not get ___.', 'over|through|along|across',1,'get through','接通电话'],
    ['Please ___ in mind that the last bus leaves at six.', 'hold|stay|take|bear',3,'bear in mind','记住'],
    ['The committee will ___ out a survey before changing the rules.', 'carry|bring|move|set',0,'carry out a survey','开展调查'],
    ['The curtains were made by ___ rather than by machine.', 'arm|finger|hand|palm',2,'by hand','手工制作'],
    ['The two reports have very little in ___.', 'similar|general|common|equal',2,'have little in common','几乎没有共同点'],
    ['We had to ___ off the match because of heavy rain.', 'call|take|bring|leave',0,'call off','取消'],
    ['To my ___, the missing file was still on the old laptop.', 'relieve|relieved|relieving|relief',3,'to my relief','令我松了一口气'],
    ['There has been a sharp ___ in demand since January.', 'raise|rise|grow|lift',1,'a rise in demand','需求增长'],
    ['The teacher encouraged us to ___ advantage of the library.', 'make|do|get|take',3,'take advantage of','充分利用'],
    ['The team made steady ___ despite a number of setbacks.', 'process|progress|procedure|project',1,'make steady progress','稳步进展'],
    ['We came ___ an old diary while clearing the attic.', 'along|through|across|around',2,'come across','偶然发现'],
    ['The result depends ___ how accurately you measure the distance.', 'on|in|at|for',0,'depend on','取决于'],
    ['The plan was rejected on the ___ that it was too expensive.', 'purpose|grounds|reasons|causes',1,'on the grounds that','理由是'],
    ['The school places great ___ on learning independently.', 'priority|concern|emphasis|emphasise',2,'place emphasis on','重视'],
    ['There is no ___ in waiting if the shop is closed all day.', 'point|reason|cause|aim',0,'no point in doing','做某事没有意义'],
    ['The delay was completely ___ our control.', 'above|over|past|beyond',3,'beyond our control','超出控制范围'],
    ['Mia turned ___ the offer because the hours were unsuitable.', 'off|out|down|over',2,'turn down an offer','拒绝提议'],
    ['We need to ___ a distinction between cost and value.', 'draw|pull|hold|write',0,'draw a distinction','加以区分'],
    ['The new evidence casts ___ on the original account.', 'doubtful|doubt|doubting|doubted',1,'cast doubt on','使人怀疑'],
    ['The keys were hidden in plain ___ on the kitchen table.', 'look|watch|scene|sight',3,'in plain sight','就在眼前']
  ];
  for (let group=0;group<3;group++) {
    const batch=collocations.slice(group*8,group*8+8);
    passage('cambridge-usage-'+(group+1),'B2','语境搭配 '+(group+1),'English in Use '+(group+1),
      'Choose the word that best completes each sentence.',
      batch.map(([p,choices,key,phrase,meaning])=>pick(p,choices,key,phrase+' 表示“'+meaning+'”。',phrase+' — '+p.replace('___',choices.split('|')[key]))),
      'cambridge','vocabulary');
  }


  // Original IDs remain readable for completed sessions and backups.
  const lookup = new Map(questions.map(q=>[q.id,q]));
  for (const set of sets.filter(s=>s.subject==='english')) {
    const parts = set.ids.map(id=>lookup.get(id));
    const first = parts[0];
    if (!/\(1\)\s*[a-z]*_{2,}/i.test(first.material.body.en)) continue;
    const id = 'passage-'+set.id;
    const fields = parts.map((q,i)=>{
      q.wholeId=id;
      const choices=q.options?.map(o=>o.en);
      return { ...(q.fields?.[0] || {type:'text',expected:choices[q.answer],choices}),
        label:same('Gap '+(i+1)+' □'), reason:q.explanation };
    });
    const instruction=first.options?'Complete each gap with one of the words shown.':
      set.id==='garden'||set.id==='journals'?'Complete the passage. Change the words in brackets where necessary.':
      set.exam==='toefl'?'Complete all the words in context.':set.id==='ielts-roofs'?'Complete the summary using one word from the text per gap.':'Complete all the gaps in the passage.';
    questions.push({id,subject:'english',level:set.level,topic:first.topic,track:'cefr',
      ...(set.exam?{exam:set.exam}:{}),schoolSet:set.id,focusOnly:true,whole:true,reviewedSchool:first.reviewedSchool,parts:set.ids.slice(),
      skill:'application',format:'fill',fields,material:first.material,prompt:same(instruction),
      explanation:bi(...['zh','en'].map(lang=>parts.map((q,i)=>'('+(i+1)+') '+q.explanation[lang]).join('\n')))});
  }

  // Short single-answer TOEFL tasks keep a long mixed round from requiring
  // eight separate full passages, and avoid recycling a passage in one round.
  const shortTasks = [
    ['The dean moved the talk to a larger venue because the original room lacked sufficient cap_____.','capacity','capacity means the number of people a room can hold','可容纳的人数'],
    ['Students must submit the form by Friday. Late applications will not be acc_____.','accepted','After will not be, use the past participle of accept','被动语态用过去分词'],
    ['The two essays reach opposite conclusions despite relying on the same evi_____.','evidence','Evidence is the information used to support an argument','支撑论点的证据'],
    ['The experiment was repeated to find out whether the results were repr________.','reproducible','A reproducible result can be obtained again','能重复得到的结果'],
    ['The team used a map to determine the exact loc_____ of the old well.','location','Location means the place where something is situated','具体所在位置'],
    ['The storm forced the organisers to pos_____ the outdoor concert until next week.','postpone','Postpone means move to a later date','推迟到下周'],
    ['The author compares two theories and explains the main dif_______ between them.','difference','The singular noun follows the main','主要区别用单数名词'],
    ['The laboratory keeps the samples at a constant tem________ of four degrees Celsius.','temperature','Degrees Celsius measure temperature','摄氏度是温度单位'],
    ['The deadline has been ext_____ by three days to allow more time for revision.','extended','The passive form is has been extended','延长截止期限'],
    ['Students may bor___ a laptop from the library for up to two days.','borrow','Borrow something from someone','从图书馆借入'],
    ['The lift is out of order, so please use the sta___ to reach the second floor.','stairs','Stairs connect the floors of a building','连接楼层的楼梯'],
    ['You need written per_______ from your supervisor before entering the archive.','permission','Written permission is formal approval','书面许可'],
    ['The conference fee includes lunch but does not cover tra___ expenses such as train tickets.','travel','Travel expenses include the cost of a journey','交通差旅费用'],
    ['All members voted in favour of the proposal. The decision was una______.','unanimous','Unanimous means everyone agreed','全体一致'],
    ['The samples were stored in separate containers to avoid cross-con___________.','contamination','Cross-contamination is transfer between samples','交叉污染'],
    ['The graph illustrates a steady dec____ in attendance, from 120 to just 65.','decline','A decline is a fall in numbers','人数下降']
  ];
  shortTasks.forEach(([sentence,word,reason,zh],i)=>{
    const body=sentence.replace(/([a-z]+)_+/i,(_,prefix)=>prefix+'_'.repeat(word.length-prefix.length));
    questions.push({id:'toefl-context-'+(i+1),subject:'english',exam:'toefl',track:'cefr',focusOnly:true,
      topic:'vocabulary',level:[4,5,8,9,10,11,12,15].includes(i)?'B1':'B2',skill:'application',
      ...gap('Complete the word. Type the entire word.\n'+body,word,zh+'。',reason+'.')});
  });

  // Single gaps for short rounds. Keep longer passages intact in extended practice.
  const shortCambridge = [
    ['Despite the rain, the match went ahead as ___ (PLAN).','planned','as planned 表示按原计划进行，省略了 it had been。','Use the past participle in the reduced clause as it had been planned.'],
    ['The new timetable has made a noticeable ___ (DIFFER) to journey times.','difference','noticeable 修饰名词，make a difference to 表示对某事有影响。','An adjective after the article a requires a singular noun. The expression is make a difference to.'],
    ['The two accounts were so ___ (CONTRADICT) that neither could be trusted.','contradictory','两个说法彼此矛盾，so 后用形容词。','After so, use the adjective meaning inconsistent with each other.'],
    ['The judges do not know the ___ (IDENTIFY) of the author of each entry.','identity','此处需要表示作者身份的名词。','The noun names who the author is, rather than the process of identifying them.'],
    ['The charity relies on the ___ (GENEROUS) of its supporters.','generosity','the 与 of 之间需要表示慷慨这一品质的名词。','The frame the … of calls for a noun naming a quality.'],
    ['A week-long road ___ (CLOSE) forced drivers to take a detour.','closure','road closure 指道路封闭这一事件，a 后接单数名词。','Use the singular noun for an event that shuts a road to traffic.'],
    ['The lid must be fitted ___ (SECURE) before the parcel is sent.','securely','用副词说明盖子必须如何固定。','Modify fitted with an adverb describing how firmly the lid is attached.'],
    ['Neither estimate was remotely ___ (RELY), so we repeated the survey.','reliable','remotely 修饰形容词，语境要求表示可信。','Use the adjective meaning worthy of trust. Neither already supplies the negative.'],
    ['The decision was met with widespread ___ (APPROVE) from residents, who voted unanimously against it.','disapproval','反对票说明态度是否定的，使用带否定前缀的名词。','The vote against the decision signals a negative noun. Add dis- to approval.'],
    ['With no map and no signal, it was virtually ___ (POSSIBLE) to locate the cabin.','impossible','缺少地图和信号使寻找木屋几乎不可能。','The two obstacles point to a negative adjective. Use im- before p.'],
    ['The long interruption made it hard to maintain ___ (CONTINUOUS) between the two episodes.','continuity','maintain 后接名词，表示两集之间的连贯性。','Use the noun for an unbroken connection between the episodes.'],
    ['The committee insisted on an independent ___ (ASSESS) of the risks.','assessment','an independent 后需要可数名词单数，表示评估。','The article an requires a singular noun. Add -ment to assess.'],
    ['Under no circumstances ___ visitors allowed to enter this room alone. Use the present simple.','are','否定短语置于句首需倒装，复数主语 visitors 搭配 are。','Move the plural present form of be before visitors after the negative opening.'],
    ['The guide stopped so ___ everyone could hear the announcement.','that','so that 引导目的状语从句。','Complete so that to introduce the purpose of stopping.'],
    ['No sooner had the doors opened ___ the seats began to fill.','than','句首 no sooner 与 than 搭配。','No sooner pairs with than to link events in quick succession.'],
    ['It was the first time I ___ ever seen snow, and I still remember that morning. Use the past perfect.','had','过去的参照点之前的经历用过去完成时，结构为 had 加过去分词。','The landmark is in the past. The past perfect requires had before the participle seen.']
  ];
  shortCambridge.forEach(([sentence,answer,zh,en],i)=>{
    const form=i<12;
    const instruction=form?'Change the word in capitals to complete the sentence.':'Complete the sentence with one word.';
    questions.push({id:'cambridge-short-'+(form?'word-form':'clause')+'-'+(i+1),subject:'english',
      exam:'cambridge',track:'cefr',focusOnly:true,topic:form?'vocabulary':'grammar',
      level:[8,10,12,14].includes(i)?'C1':'B2',skill:'application',
      ...gap(instruction+'\n'+sentence,answer,zh,en)});
  });

  passage('cefr-archive-access', 'C2', '档案访问', 'Access to the Archive',
    'The archive announced that it would remove its application fee. Researchers welcomed the news until they read the new terms: requests would be reviewed only twice a year, and evidence of a grant would count in an applicant’s favour. The director defended the change on the ground that staff could now spend more time assisting each successful applicant. The decision might indeed improve a visit, though only for those whose work could wait. The archive subsequently reported a drop in rejected applications. It had not asked how many researchers had abandoned theirs before submission.', [
    pick('What distinction underlies the writer’s criticism?', 'The quality of access once granted versus the opportunity to obtain access|The value of public grants versus the value of private donations|The cost of staff time versus the cost of preserving documents|The speed of submitting a request versus the speed of reading a document',0,'作者承认获准后体验可能改善，但等待和筛选会影响谁能进入。','“Only for those whose work could wait” limits the director’s claim to researchers able to gain access.'),
    pick('What does the final sentence call into question?', 'Whether the archive ever charged a fee|Whether the new assistance takes longer than before|Whether the fall in rejections indicates wider access|Whether grant evidence was required from every applicant',2,'未提交的人不计入拒绝数，拒绝变少不能说明机会增多。','A decline in rejections can result from discouraged applicants dropping out before review.'),
    pick('Which additional evidence would best test the writer’s concern?', 'The number of documents read per completed visit|The proportion of grant holders among staff|The exact date the fee was removed|Whether researchers with urgent deadlines stopped applying',3,'作者关注无法等待的研究者是否因此被挡在申请之外。','Data on deadline-constrained researchers would test whether the review schedule deterred applications.'),
    pick('How does the writer treat the director’s defence?', 'As factually disproved by the rejection figures|As plausible within a narrower scope than the policy claim suggests|As an explanation of why removing fees increases staff costs|As decisive evidence that access has improved overall',1,'让步承认每次访问可能改善，再限定受益人群。','“Might indeed” concedes a possible benefit for successful applicants before narrowing who can benefit.')
  ]);

  passage('cefr-river-gauge', 'C2', '河流水位读数', 'Reading the River', 
    'A district installed a new river gauge to improve its flood warnings. In its first winter, the gauge issued no warnings on three days when a footpath flooded. The engineer said this was unsurprising: the gauge measured conditions upstream and was configured to warn of danger to houses, not inconvenience on paths. The council nonetheless described the results as proof that lower paths could remain open more often. A resident pointed out that the gauge had worked exactly as specified. She meant this as a criticism of the council’s inference, and was disappointed to hear it repeated as an endorsement of the policy.', [
    pick('Why does correct operation fail to support the council’s conclusion?', 'The warnings predict when the upstream gauge will fail|The gauge uses residents’ reports to set house prices|The gauge cannot distinguish dry winters from wet winters|The warning threshold concerns a different outcome from path safety',3,'仪器的警报目标是房屋受威胁，不能据此推断低处步道安全。','A tool configured to detect risk to houses can operate correctly while missing flooded paths.'),
    pick('What did the resident intend her comment to convey?', 'The specification lets the gauge work while leaving the policy question unresolved|The engineer had secretly changed the warning threshold|The council had a legal duty to remove the houses|The paths could be reopened if residents monitored them personally',0,'她借仪器按要求工作指出，问题出在推论而非仪器故障。','The result shows the gauge meets its specification; it does not settle whether paths are safe.'),
    pick('Which proposal would most directly fill the gap in the evidence?', 'Relocate the existing gauge farther upstream without changing its purpose|Ask people whether they have heard the house warnings|Record water depth on lower paths alongside upstream readings|Replace the footpath signs with notices about the houses',2,'同步测量步道水深才能检验上游读数与步道安全的关系。','Paired measurements would show whether upstream readings can predict actual path conditions.'),
    pick('What is the main function of the final sentence?', 'To reveal that the engineer was mistaken about the instrument|To show how agreement on a fact can hide disagreement about its implications|To explain why the resident wanted to stop all flood warnings|To concede that flooded paths were never part of the debate',1,'双方承认同一个事实，却用于相反的论证。','The resident and council agree about performance but draw different conclusions from it.')
  ]);

  passage('cefr-museum-letters', 'C2', '展签里的声音', 'Whose Voice Is on the Label?',
    'A museum invited local residents to write labels for objects that had previously been described by curators alone. The new labels appeared beneath a banner celebrating several voices. In the catalogue, however, they were signed collectively as “the community”, whereas every curatorial note carried its author’s name. One participant said she did not mind anonymity in itself. What troubled her was that two residents had disagreed about what the same kitchen tool represented, yet the catalogue read as though one person had simply changed her mind. The museum had made room for more contributors without quite making their disagreement legible.', [
    pick('What precisely troubles the participant?', 'Residents’ differing interpretations are made to look like one inconsistent account|Individual curators can no longer sign their own work|The museum asks residents to publish their addresses|The object has been removed from the display',0,'集体署名掩盖了两个人不同的看法。','The catalogue makes disagreement between people look like a change of mind by one speaker.'),
    pick('What does “legible” mean in the final sentence?', 'Physically large enough to read|Formally approved by curators|Recognisable as disagreement between distinct contributors|Protected against copying',2,'这里的 legible 指不同观点能被辨认出来。','The issue is whether readers can recognise whose perspectives differ, rather than text size.'),
    pick('Which change best addresses her concern while preserving anonymity?', 'Remove one label wherever residents disagree|Attribute each label to a distinct pseudonym|Replace all labels with one jointly approved sentence|Remove the curators’ names from the catalogue',1,'不同化名既保护姓名，也能区分作者。','Separate pseudonyms distinguish voices without revealing real names.'),
    pick('How does the catalogue qualify the promise of “several voices”?', 'It makes the objects inaccessible to local residents|It shows that residents had all agreed beforehand|It identifies which of the residents was mistaken|It displays more accounts but obscures who is taking each position',3,'展示了多种说法，却没有让读者看出立场来自不同人。','More texts appear, but their collective attribution conceals distinct positions.')
  ]);

  const judgment = (prompt, key, zh, en) => ({ ...pick(prompt, "TRUE|FALSE|NOT GIVEN", key, zh, en), judgment: true });

  passage('ielts-crossing-inference', 'C2', '过街安全研究', 'Measuring a Safer Crossing',
    'A trial replaced fixed pedestrian signals with sensors that could extend the crossing time. During the trial, people using walking aids were less likely to be on the road when the signal changed. The report noted that observations took place in dry weather. It made no estimate of the cost of maintaining the sensors. A commentator recommended installing the devices at every crossing, although some roads had neither the foot traffic nor the layout of the trial site. The researchers responded that their finding concerned the trial site and did not by itself establish where else the scheme would be justified.', [
    judgment('The sensors could allow pedestrians extra time to cross.',0,'首句说传感器可以延长过街时间。','The first sentence says the sensors could extend crossing time.'),
    judgment('The trial found that people using walking aids were more often on the road when the signal changed.',1,'原文为 less likely，题干说 more often，方向相反。','The text reports that they were less likely to be in the road.'),
    judgment('The devices were purchased from a local supplier.',2,'原文未说明设备供应商的所在地。','The text does not identify the supplier or its location.'),
    judgment('The researchers treated the trial as sufficient evidence for installing the sensors at every crossing.',1,'最后一句明确说试点结果不足以决定其他地点是否适用。','The researchers explicitly limit what the trial can establish.')
  ], 'ielts');

  passage('toefl-observation', 'C2', '观测偏差', 'Observing Urban Birds',
    'A study reported that more bird species were recorded in residential streets than in public parks. It had assigned the same number of volunteers to each setting, but instructed street observers to follow fixed routes and park observers to remain beside entrances. The team initially treated equal staffing as evidence of equal effort. A later review distinguished hours spent observing from how much habitat those hours sampled. By reanalysing only records from within fifty metres of each study site’s starting point, the reviewers found no clear difference. They cautioned that this result did not show that street and park communities were identical; restricting the data might simply have removed the observations needed to distinguish them.', [
    pick('Why was equal staffing an inadequate control?', 'The kinds of habitat sampled during an observation period still differed.|Street observers all knew more about birds than park observers.|Volunteer numbers were recorded on only half the survey days.|The observers visited the parks only after the streets had been surveyed.',0,'人数相同仍无法抵消巡查路线和定点观察造成的采样差异。','The routes and fixed stations sampled space differently despite equal staffing.'),
    pick('What best describes the purpose of the fifty-metre rule?', 'To convert observation hours to walking distance|To make the geographical scope of the compared records more alike|To count only birds whose nests had been located|To identify a boundary beyond which there were no parks',1,'限制距离使两类观测的空间覆盖更容易比较。','The rule brings the spatial coverage of the two sets closer together.'),
    pick('Why are the reviewers cautious about their result?', 'Later surveys had confirmed the original result.|The rule had increased the number of observations in both groups.|The analysis did not use data from either type of location.|Filtering the data may have removed evidence of a genuine difference.',3,'找不到明确差异可能是因为有效信息被筛掉。','The restricted dataset may no longer contain enough evidence to detect a difference.'),
    pick('Which design most directly addresses the original problem?', 'Ask each volunteer to record the weather before a shift.|Assign twice as many observers to the more diverse setting.|Use comparable routes and observation schedules in both locations.|Replace volunteer counts with a questionnaire about favourite birds.',2,'统一路线和时间安排能直接改善两类观测的可比性。','Comparable sampling procedures address the unequal geographical coverage.')
  ], 'toefl');

  const advancedUsage = [
    ["The committee's approval did not ___ it of the duty to consult residents.",'absolve|deprive|prevent|deter',0,'absolve someone of a duty 表示免除某人的义务。','Absolve someone of a duty means release them from it. Prevent and deter take from.'],
    ['The forecast is ___ to revision if the winter data differ materially.','liable|bound|prone|subject',3,'subject to revision 表明可能按条件修订。','Subject to revision means it may be revised. Bound would take to be revised.'],
    ['The amendment is narrowly ___ to exempt reports filed before July.','drawn|pulled|painted|traced',0,'narrowly drawn 表示条文的适用范围写得很窄。','In legal English, a narrowly drawn rule is worded to apply in limited circumstances.'],
    ['The judge reserved judgment, leaving the key issue ___ for a later hearing.','unmarked|unresolved|unwritten|unfounded',1,'留待下次聆讯，说明问题尚未解决。','Unresolved describes a question that has yet to be decided.']
  ];
  passage('cambridge-advanced-usage','C2','正式语境搭配','Formal Collocations',
    'Choose the word that best completes each sentence.',
    advancedUsage.map(([prompt,options,answer,zh,en])=>pick(prompt,options,answer,zh,en)),
    'cambridge','vocabulary');

  // Reuse existing skills practice at its original level to fill gaps in exam routes.
  // Separate IDs preserve each route’s progress, while bridgeFrom preserves provenance.
  const bridgeTopics = {
    ielts: ['reading', 'vocabulary', 'grammar'],
    toefl: ['reading', 'vocabulary', 'grammar'],
    cambridge: ['grammar', 'vocabulary', 'reading']
  };
  const sources = questions.filter(q => q.subject === 'english' && !q.exam &&
    !q.retired && !q.diagnosticOnly && !q.focusOnly && !q.wholeId &&
    !(q.fields?.length === 1 && q.prompt.en.endsWith('(' + q.fields[0].expected + ')')));
  for (const [exam, topics] of Object.entries(bridgeTopics)) {
    const native = questions.filter(q => q.exam === exam && !q.retired && !q.wholeId && !q.diagnosticOnly);
    const target = Math.max(...globalThis.SmartStudyData.levels.english.map(level => native.filter(q => q.level === level).length));
    for (const level of globalThis.SmartStudyData.levels.english) {
      const current = native.filter(q => q.level === level);
      const remaining = sources.filter(q => q.level === level);
      let fills = current.filter(q => q.fields).length;
      for (let i = 0; current.length + i < target; i++) {
        const prefersFill = fills < (current.length + i + 1) / 2;
        const topic = topics[i % topics.length];
        const next = [
          q => q.topic === topic && Boolean(q.fields) === prefersFill,
          q => Boolean(q.fields) === prefersFill,
          q => q.topic === topic,
          () => true
        ].map(match => remaining.findIndex(match)).find(index => index >= 0);
        const [source] = remaining.splice(next, 1);
        if (source.fields) fills++;
        questions.push({ ...source, id: 'bridge-' + exam + '-' + source.id,
          exam, bridgeFrom: source.id, focusOnly: true });
      }
    }
  }

  const gapBank = `
A1|Use the present simple form of the verb in brackets.
Nina ___ the bus at eight on school days. (take)|takes|Nina is third-person singular, so take ends in -s.
On Mondays, my cousins ___ dinner at our house. (eat)|eat|The plural subject takes the base form.
My sister ___ her homework before dinner. (finish)|finishes|Add -es to finish with a singular third-person subject.
The blue bag ___ to my brother. (belong)|belongs|The singular subject bag takes belongs.
Our neighbours ___ in the flat above us. (live)|live|Use the base form with the plural subject.
The shop ___ at nine every morning. (open)|opens|The singular subject shop takes opens.
The students ___ their books to class every day. (bring)|bring|Students is plural, so the verb stays in the base form.
On Fridays, Dad ___ home after six. (get)|gets|Dad is one person, so use gets.
My friend and I ___ the same class. (attend)|attend|Two subjects linked by and take the base form.
Kim ___ her lunch in a blue box. (carry)|carries|After a consonant, change y to ies for the singular form.
Our teacher ___ the instructions twice. (say)|says|The third-person singular of say is says.
The two buses ___ at the same stop. (wait)|wait|The subject two buses is plural.
My grandfather ___ his glasses by the bed. (keep)|keeps|A singular third-person subject takes keeps.
Both doors ___ onto the playground. (lead)|lead|Both doors is plural.
My aunt ___ English at a small school. (teach)|teaches|Teach takes -es after ch.
These birds ___ south in winter. (fly)|fly|These birds takes the plural form.
The baby ___ when the room is cold. (cry)|cries|Change consonant + y to ies after a singular subject.
The kitchen and the hall ___ a window onto the garden. (share)|share|The two nouns form a plural subject.
A1|Use the plural form of the noun in brackets.
Our class has two ___ for the races. (team)|teams|Use the plural noun after two.
Three ___ wait at the gate after school. (child)|children|Child has the irregular plural children.
We need four ___ to cut the apples safely. (knife)|knives|Knife changes f to v before -es.
The farmer keeps six ___ behind the barn. (sheep)|sheep|Sheep has the same form in the singular and plural.
The cat saw two ___ under the chair. (mouse)|mice|Mouse has the irregular plural mice.
Both ___ are open. Choose the one on the right. (box)|boxes|Add -es to the noun box.
Three ___ help my grandmother with the shopping. (person)|people/persons|People is the usual plural here; persons is possible in a more formal register.
Nora packs two ___ for the long bus ride. (sandwich)|sandwiches|A noun ending in ch normally adds -es.
We put the books on two separate ___. (shelf)|shelves|The plural of shelf is shelves.
Two ___ are playing near the supermarket. (woman)|women|Woman changes to women in the plural.
There are six ___ in the picture, but only one is empty. (bus)|buses|Bus normally adds -es.
We counted ten ___ near the pond. (duck)|ducks|Add -s to form the regular plural.
Both of my ___ hurt after the long walk. (foot)|feet|Foot has the irregular plural feet.
The tree has lost most of its ___. (leaf)|leaves|Leaf becomes leaves in the plural.
I buy four ___ to make a salad. (tomato)|tomatoes|Tomato takes -es in the plural.
I saw three ___ moving slowly across the field. (cow)|cows|After three, use the regular plural cows.
A2|Use the past simple form of the verb in brackets.
The rain ___ us on the way home yesterday. (catch)|caught|The irregular past form of catch is caught.
When the lights came on, the show ___. (begin)|began|Use began in the simple past to continue the narrative.
Yesterday I ___ my travel pass in the library. (lose)|lost|Lose changes to lost in the simple past.
I ___ an extra chair to class this morning. (bring)|brought|Brought is the irregular past form.
Last Tuesday, both buses ___ at the wrong gate. (stop)|stopped|Double the final p before adding -ed.
They ___ in different rooms during the trip last week. (sleep)|slept|Sleep changes to slept in the past.
At breakfast yesterday, I ___ some tea on the table. (spill)|spilled/spilt|Both spilled and spilt are accepted past forms.
Sophie ___ her new shoes at the match last Saturday. (wear)|wore|The past form of wear is wore.
The team ___ the match after scoring twice in the final minute. (win)|won|Win has the irregular past form won.
I ___ the yellow door instead of the brown one by mistake. (choose)|chose|Choose changes to chose in the simple past.
Nora ___ me where to wait before she left. (tell)|told|Tell changes to told in the past.
We ___ over the narrow bridge on the way home yesterday. (drive)|drove|Drove is the irregular simple past of drive.
Omar ___ the notebook across the table yesterday. (slide)|slid|Slide becomes slid in the past.
The price ___ again last winter. (rise)|rose|Rose is the simple past of rise.
The coach ___ the game to explain a new rule. (pause)|paused|Pause ends in e, so add only d.
A2|Use the comparative form of the adjective in brackets.
The second bag is ___ than the first, even though it looks smaller. (heavy)|heavier|Change y to i and add -er.
This road is ___ than the one through town, so allow extra time. (long)|longer|Add -er to long to compare two roads.
The new hall is ___ than the old one and can hold twice as many people. (large)|larger|Add -r when the adjective already ends in e.
Today's soup is ___ than yesterday's, so I'll wait before tasting it. (hot)|hotter|Double the t before -er.
The instructions in the new guide are ___ than the ones in my copy. (clear)|clearer/more clear|Clearer is the usual comparative; more clear also fits.
Our seats are ___ to the stage than yours. (close)|closer|Close becomes closer.
The river is ___ after the storm than it was last week. (deep)|deeper|Use deeper before than.
The blue chair is ___ than the wooden one. (comfortable)|more comfortable|Use more with this longer adjective.
The second test was ___ than I had expected. (easy)|easier|Change y to i before -er.
My appointment is ___ than yours, so I'll be there first. (early)|earlier|Early changes to earlier.
The view from this side is ___ than the one from the car park. (good)|better|Good has the irregular comparative better.
The night was ___ than we expected, so we put on our coats. (cold)|colder|Add -er to cold.
The path by the lake is ___ than the one beside the main road. (quiet)|quieter/more quiet|Both comparative constructions are possible.
A2|Use going to with the correct present form of be and the verb in brackets.
We've bought the paint. We ___ the room this weekend. (paint)|are going to paint|Use are going to for an existing plan with we.
Look at those dark clouds. It ___ soon. (rain)|is going to rain|Use is going to for a prediction based on visible evidence.
Leo has packed his guitar. He ___ at the party. (play)|is going to play|He takes is before going to.
B1|Use the present perfect form of the verb in brackets. Use the full form.
The library is still closed. The staff ___ the repair yet. (not finish)|have not finished|Yet links the unfinished repair to the present.
Aya ___ here since she left school. (work)|has worked|Since introduces a period that continues to the present.
I can't use this bicycle because someone ___ its front wheel. (remove)|has removed|The removal has a visible result now.
We ___ the new timetable twice this month. (change)|have changed|This month is an unfinished time period.
The forms are ready. I ___ all three already. (sign)|have signed|Already marks completion before now.
The bus has arrived, but the passengers ___ yet. (not get off)|have not got off/have not gotten off|Both regional past participles fit the unfinished action.
The coach ___ the team list, so check your name before leaving. (post)|has posted|The posted list is now available.
Our school ___ the garden for three years, and it still looks after it. (manage)|has managed|For three years describes the time up to now.
This is the first time I ___ a speech in English. (give)|have given|The first time refers to experience up to the present.
Noah ___ all the lessons in the unit and is ready for the test. (complete)|has completed|The completed work explains Noah's present readiness.
B1|Use the past simple form of the verb in brackets in a second conditional.
If the sports hall ___ later on Fridays, we could practise after class. (close)|closed|The if-clause uses the past form for an imagined present change.
We would take the train if it ___ less. (cost)|cost|Cost has the same base and past form.
If Nora ___ the recipe, she would help us make the sauce. (know)|knew|Knew marks a hypothetical situation here.
I would join the club if they ___ on a different day. (meet)|met|The result clause has would, so use the past form in the if-clause.
If this path ___ better lighting, more people would use it. (have)|had|Had is the past form required in this hypothetical condition.
If we ___ the chairs outside, the hall would feel less crowded. (move)|moved|Combine a past form in the condition with would in the result.
If she ___ the first bus, she would get there before us. (catch)|caught|Use the irregular past form of catch.
We could buy more books if the shop ___ used copies. (sell)|sold|The past form fits the imagined possibility.
If I ___ closer to school, I would walk there every day. (live)|lived|Lived describes an imagined present situation.
B2|Use the verb in brackets in the tense indicated.
The witness said she could not recognise the driver because she ___ him before. (never meet, past perfect)|had never met|The lack of a meeting precedes the past report.
Before we added the second filter, the water ___ through only one material. (pass, past perfect)|had passed|The passage through one material preceded the change.
When the sound cut out, the band ___ for forty minutes. (play, past perfect continuous)|had been playing|The activity continued up to the interruption.
By next July, our team ___ the monitoring project. (finish, future perfect)|will have finished|Completion is projected before a future deadline.
I asked why the report ___ from the website before the meeting. (disappear, past perfect)|had disappeared|The disappearance preceded the past enquiry.
At this time tomorrow, the delegates ___ the second proposal. (discuss, future continuous)|will be discussing|The discussion will be underway at the specified future time.
By the time the road closed, we ___ three alternative routes. (identify, past perfect)|had identified|The alternatives were identified before the closure.
The equipment ___ intermittently for several months when the team finally withdrew it from service. (fail, past perfect continuous)|had been failing|The repeated failures preceded the first noted fault.
The editor said the latest version ___ two new errors. (introduce, past perfect)|had introduced|The change occurred before the editor's past comment.
By Friday, the technicians ___ each of the replacement units. (test, future perfect)|will have tested|Future perfect expresses completion by Friday.
B2|Use the passive voice in the tense indicated.
Applicants ___ on Friday whether they have reached the next stage. (tell, future simple)|will be told|Applicants receive the information, so use will be plus the participle.
The key ___ before anyone noticed it was missing. (return, past perfect)|had been returned|Return occurred before the discovery, and the key received the action.
The road ___ overnight, so traffic is heavy this morning. (close, present perfect)|has been closed|Use has been plus the past participle for a closure with a present result.
The designs ___ by an independent person when I called. (check, past continuous)|were being checked|The checking was in progress, and designs is plural.
The recordings ___ under different names every time they are copied. (save, present simple)|are saved|This describes a repeated passive action.
The number ___ in the final report even though the technician had queried it. (include, past simple)|was included|The number is the thing included, and the report is in the past.
By next Tuesday the missing panels ___ with stronger glass. (replace, future perfect)|will have been replaced|The replacement will be complete by the specified future time.
The survey ___ before the new parking rules took effect. (complete, past perfect)|had been completed|The passive completion precedes another past event.
These trees ___ at the moment because of the planned housing development. (inspect, present continuous)|are being inspected|At the moment signals an ongoing inspection.
The evidence ___ twice since the appeal was lodged. (review, present perfect)|has been reviewed|Since indicates a process extending to the present; evidence is uncountable.
B2|Change the word in capitals to fit the sentence.
The fee is ___ if you cancel at least a week before the course. (REFUND)|refundable|The adjective describes a fee that can be returned.
The council wants to improve the ___ of buses outside peak hours. (RELY)|reliability|Reliability names the quality of operating consistently.
I wrote to ask for ___ because the two instructions seemed to conflict. (CLARIFY)|clarification|A noun is needed after for to describe making something clear.
The volunteers completed the survey without any ___ from the organiser. (ASSIST)|assistance|Assistance is the uncountable noun meaning help.
There is considerable ___ about how the work should be paid for. (CERTAIN)|uncertainty|Considerable modifies the noun; conflicting ideas signal uncertainty.
The shelter needs to be ___ to people who use wheelchairs. (ACCESS)|accessible|An adjective after be describes who can use the shelter.
The delay was entirely ___ if the team had checked the route in advance. (AVOID)|avoidable|The adjective means the delay could have been prevented.
The second interview was far more ___ than the first because the questions asked for examples. (INFORM)|informative|The response gave more useful information, so use informative.
The former manager is ___ for the change, although she did not implement it. (RESPONSIBILITY)|responsible|Responsible for is the adjective construction.
The door slammed so ___ that the people in the next room stopped talking. (LOUD)|loudly|Use an adverb to describe how the door slammed.
C1|Change the word in capitals to fit the sentence.
The assertion was widely repeated although its ___ had never been established. (VALID)|validity|The noun identifies whether the assertion is sound.
The company withdrew the device because its failure was not an ___ incident. (ISOLATE)|isolated|Use the participial adjective meaning separate from other cases.
The survey measured whether the service was evenly ___ across the city. (DISTRIBUTE)|distributed|Use the participle after was in the passive construction.
The audit looked at the policy's long-term financial ___. (SUSTAIN)|sustainability|The noun names whether the policy can be maintained over time.
The article was criticised for relying on an ___ small sample. (EXCEPTION)|exceptionally|Use an adverb to modify the adjective small.
The chief objection was the ___ of the procedure under emergency conditions: it took far too long to carry out. (PRACTICAL)|impracticality|The objection targets the difficulty of applying the procedure, so use the negative noun.
After the loss of one witness, the two remaining accounts did not provide enough ___ for the allegation to stand. (CORROBORATE)|corroboration|The uncountable noun means independent supporting evidence.
The design reduced the risk of ___ disclosure when reports were forwarded. (INADVERTENCE)|inadvertent|The adjective modifies disclosure and means unintentional.
Only a small fraction of the variance was ___ to measured differences in rainfall. (ATTRIBUTE)|attributable|Attributable to expresses what can be ascribed to a cause.
The new method offers greater ___ across laboratories using different equipment. (REPRODUCIBLE)|reproducibility|The noun refers to obtaining comparable results elsewhere.
C1|Complete the sentence with one word.
Only after the second footbridge closed ___ the council commission a wider review. Keep the verb commission in the simple past construction.|did|A limiting fronted phrase triggers inversion with past auxiliary did.
___ it not been for the local volunteers, the archive would have closed years ago.|Had|Had it not been for introduces an inverted past counterfactual.
The council would start the project, but it refused to say ___ or not it would maintain it afterwards.|whether|Whether can occur before the immediate phrase or not.
The document was redrafted so as ___ avoid any implication that access was guaranteed.|to|So as to expresses purpose.
Not ___ did the tenants organise the repairs, but they also paid for the materials.|only|The parallel construction is not only … but also.
The director had no sooner announced the new policy ___ several people asked about its cost.|than|No sooner pairs with than.
Rarely ___ an increase in funding been accompanied by such strict limits on how the money can be spent. Use the present perfect.|has|Inversion places has before the singular subject.
Were the data ___ become available, we could review the decision immediately.|to|Were … to introduces a formal inverted conditional.
Much ___ I admire her writing, I find her claim about the survey hard to defend.|as|Much as introduces a concessive clause.
The form must be signed by the applicant, failing ___ the application will be treated as incomplete.|which|Failing which refers to not meeting the preceding requirement.
C2|Change the word in capitals to fit the sentence.
The revisions answered the procedural objection but did nothing to resolve the underlying ___ between the two accounts. (CONSISTENT)|inconsistency|The discrepancy requires a negative noun describing lack of agreement.
The judge rejected the claim that the two duties were fundamentally ___ with each other. (COMPATIBILITY)|incompatible|With each other modifies an adjective; the claim alleges the duties conflict.
What appeared to be a simple omission turned out to be a deliberate act of ___. (CONCEAL)|concealment|Use the noun for purposeful hiding.
The policy's technical language makes its assumptions ___ to anyone unfamiliar with the terminology. (PENETRATE)|impenetrable|The context requires a negative adjective meaning very hard to understand.
The board requested a report on the commercial ___ of the smaller site. (VIABLE)|viability|The noun describes whether the site can operate successfully.
The discrepancy was initially dismissed as a statistical ___ and became significant only when repeated. (ANOMALOUS)|anomaly|The singular count noun denotes an unusual result.
The witness's ___ to elaborate was consistent with his earlier refusal to discuss the documents. (RELUCTANT)|reluctance|The possessive takes a noun naming unwillingness.
The panel found that the two estimates were not directly ___ because their definitions differed. (COMPARE)|comparable|The adjective means capable of being compared meaningfully.
The proposed explanation became ___ once direct observation ruled out its central assumption. (TENABLE)|untenable|The negative adjective means the explanation can no longer be defended.

The diagram concealed the ___ of the two processes, which could not in fact be run separately. (INTERDEPENDENT)|interdependence|Use a noun for mutual reliance between the processes.
The office published a ___ account of its dealings, describing events from its own point of view. (JUSTIFY)|self-justifying|The compound adjective describes an account that defends its author's own actions.
The legal team questioned whether the restriction was ___ in light of the minor risk involved. (PROPORTION)|proportionate/proportional|Both adjectives can describe a measure commensurate with the risk.
The archive regarded the direct identification of contributors as ___ with its promise of anonymity. (CONSISTENCY)|inconsistent|Naming contributors contradicts the promise, so the negative adjective fits.
The risk was ___ small for each individual, yet substantial once all cases were added together. (VANISH)|vanishingly|The adverb intensifies small to mean close to zero.
The two statements are not merely different; they are mutually ___. (EXCLUDE)|exclusive|Mutually exclusive propositions cannot both hold.
The team sought evidence that would distinguish a temporary fluctuation from a ___ change in behaviour. (SUSTAIN)|sustained|The participial adjective describes a change maintained over time.
Without the original ledger, the assertion remains ___ and cannot support the finding. (SUBSTANTIATE)|unsubstantiated|The negative participial adjective indicates a lack of evidence.
The repairs improved appearance, but the underlying defect remained ___ and resisted every attempted treatment. (TRACTABLE)|intractable|The negative adjective describes a problem that is difficult to resolve.
The agreement guarantees access, subject to the ___ that staff can suspend visits during restoration. (PROVIDE)|proviso|A proviso is a condition attached to an agreement.
The author warns against interpreting the silence as ___ consent. (IMPLY)|implicit|Implicit consent is inferred instead of stated openly.
The document's deliberate ___ allowed two mutually incompatible readings to remain in circulation. (AMBIGUOUS)|ambiguity|The noun names the possibility of more than one interpretation.
The inquiry criticised the assumption that all losses were directly ___ to inadequate supervision. (ASCRIBE)|ascribable|Ascribable to identifies something that can be attributed to a cause.
The new rule is ___ by nature and cannot be applied to cases decided before it took effect. (PROSPECT)|prospective|In legal contexts a prospective rule takes effect going forward.
The second witness offered independent ___, recalling the same unusual sequence of events. (CORROBORATE)|corroboration|Corroboration refers to independent supporting evidence.
C2|Complete the sentence with one word.
The finding, persuasive ___ it may appear, depends entirely on one disputed record.|as|The pattern adjective + as + subject + verb makes a concession.
The decision applies to all applicants, save ___ expressly provided under section six.|as|Save as means except as.
The investigator could find no evidence with ___ to identify the source of the leak.|which|The preposition with precedes the relative pronoun which.
There is little to be gained ___ entertaining a counterfactual that no available evidence could test.|by/from|By describes the means; from describes the source of the gain.
The restriction applies even to earlier cases, ___ the wording of the original agreement. Use a one-word preposition meaning despite.|notwithstanding|Notwithstanding introduces a noun phrase meaning despite the original wording.
Only once the rival account had been ruled out ___ the committee prepared to announce a finding. Use the simple past of be.|was|Inversion places was before the singular subject.
C2|Change the word in capitals to fit the sentence.
The terms were framed so ___ that two competing parties could each claim the agreement endorsed their proposal. (EQUIVOCAL)|equivocally|The adverb modifies framed and describes wording open to more than one interpretation.
B1|Use the present perfect form of the verb in brackets. Use the full form.
This is the most useful field guide I ___ this year. (read)|have read|A superlative about this year refers to experience up to now.
My parents ___ this flat since 2018, and they still live here. (own)|have owned|Since 2018 marks the starting point of a continuing state.
A1|Use the plural form of the noun in brackets.
Sam puts one job on each of the four ___. (list)|lists|Four requires the plural lists.
Two ___ stop near my house, but only one goes to the pool. (train)|trains|The quantity two requires a plural noun.
The teacher puts six ___ in the box, one for each group. (brush)|brushes|A noun ending in sh adds -es.
The park has three ___ for different kinds of birds. (pond)|ponds|After three, form the regular plural by adding -s.
The woman buys two ___, one for herself and one for her son. (watch)|watches|Watch adds -es after ch.
I have two ___ here, one for the front door and one for the back door. (key)|keys|The y follows a vowel, so add -s directly.
We need two ___: one for the food and one for the cups. (table)|tables|Use a plural after two.
Dad buys four ___ because there are four of us. (ticket)|tickets|Form the regular plural with -s.
  `;
  let level, instruction;
  const gapNumbers = new Map();
  for (const row of gapBank.trim().split('\n')) {
    if (!row.trim()) continue;

    const [line, value, reason] = row.trim().split('|');
    if (!reason) {
      level = line;
      instruction = value;
      continue;
    }
    const n = (gapNumbers.get(level) || 0) + 1;
    gapNumbers.set(level, n);
    const [answer, ...alternatives] = value.split('/');
    const item = gap(instruction + '\n' + line, answer, reason, reason);
    if (alternatives.length) withAlternatives(item, alternatives);
    questions.push({ ...item, id: 'english-practice-gap-' + level.toLowerCase() + '-' + n,
      subject: 'english', track: 'cefr', topic: instruction.startsWith('Change') ? 'vocabulary' : 'grammar',
      level, focusOnly: true, balancedOnly: true });
  }

  const readingBank = `
A1|borrow-a-bike|Borrowing a Bike
You can borrow a blue bike outside the station. Go to the ticket office first and show your name card. Take a helmet from the green box. After 5 p.m. the ticket office is closed. If you have a bike after that time, leave it near the station door and put the key in the red box.
Where should you go before taking a bike?|The ticket office|The green box|The station door|The car park|You need to show your card at the ticket office first.
What can you take from the green box?|A helmet|A name card|A bike key|A ticket|The note directs you to the green box for a helmet.
What should you do with the bike key at six?|Put it in the red box|Keep it until morning|Give it to the ticket office|Put it in the green box|At six the office is closed, so the red box is used for keys.
Which person can follow only the return instructions at six?|Someone who already has a bike|Someone who wants to buy a ticket|Someone who needs a name card|Someone who wants to borrow a bike now|After five the note explains how to return a bike already borrowed.

A1|picnic-change|A Change of Plan
Hi Mei, the park is closed today. Let's eat at my house instead. Ben can bring some fruit, and I have sandwiches. We need something to drink. My mum can drive you home at four, but she can't meet you before lunch. Call me when you get to our street. Ana
Where will the group have lunch?|At Ana's home|At the park|At Ben's home|In the car|Ana proposes eating at her house because the park is closed.
What could Mei bring that the group still needs?|Juice|Sandwiches|Fruit|Plates|Fruit and sandwiches are already arranged; the group needs drinks.
When can Ana's mother help with transport?|After lunch|Before lunch|On the way to the park|Only tomorrow|Her offer is to drive Mei home at four.
When should Mei call Ana?|When she reaches Ana's street|When the park opens|As soon as she gets home|Before Ben gets the fruit|Ana asks for a call upon arrival in her street.

C1|empty-leg|The Empty Leg
A small theatre offered a shuttle from the town centre for an evening performance. More seats were booked than expected. The manager attributed the result to the shuttle, although it had been announced only after most seats were sold. A volunteer suggested comparing bookings before and after the announcement. She also noted that the bus was full on the outward leg and nearly empty on the return. Since the final scene ended later than advertised, some audience members had left early to catch the last train. High use in one direction could therefore coexist with a gap in the overall journey.
What weakens the manager's explanation?|Most purchases predated the announcement.|The shuttle was advertised in the town centre.|The theatre had several volunteers.|The outward service was full.|People could not respond to an announcement that had not been made when they booked.
What does the mismatch between the two trips suggest?|The timetable may not have suited the audience's return plans.|No one knew that a bus would run before the show.|The return bus travelled to a different town.|The performance should have started after the last train.|An unexpectedly late ending conflicts with audience members' onward travel.
What additional information would best distinguish the shuttle's effect from pre-existing demand?|Comparable booking patterns for evenings without a shuttle|The name of the company that owned the bus|How often volunteers attended performances|The colour of printed tickets|A comparison evening helps establish how bookings evolve without a shuttle.
What lesson is implied by the final sentence?|Assess a transport offer as a complete journey.|Count the return trips before counting outward trips.|Always arrange an evening train from the theatre.|Treat outward demand as proof of the service's success.|A service can be popular in one direction while failing to complete the trip people need.

C1|viewing-window|The Viewing Window
An online archive moved a set of interviews behind a short registration form. Its published figures showed that the people who completed the form listened for longer on average. The director called this an improvement in engagement. The analyst reported the same numbers but pointed out that casual listeners might now leave before the player appeared. She proposed recording how many people reached the recording from the first page. The director accepted the measure on condition that the team report it separately from listening duration, since an increase in reach could coincide with less time spent listening per person.
Why does longer average listening not settle the question of engagement?|The people included in the average may have changed.|The interviews moved to a different recording format.|The figures do not identify who directed the archive.|The form took longer to complete than the interviews.|The new barrier may remove casual listeners from the group whose listening time is measured.
What would the new measure show?|How much of the starting audience actually reaches the player|How many interviews were recorded in the building|How long each completed interview lasts|How frequently the archive changes its director|The analyst wants to track the path from initial arrival to access.
Why does the director want separate figures?|The two measures can move in different directions.|The listening times are stated in different units.|The analyst uses two registration pages.|One figure has already been published by another organisation.|The passage explicitly envisages more listeners alongside shorter listening per person.
Which title best captures the passage's concern?|Why a More Committed Audience May Also Be a Narrower One|How to Record a Longer Interview|What Interviewers Can Learn from Archives|Why Forms Take Time to Design|The apparent gain in commitment may coexist with fewer people reaching the materials.

C1|borrowed-shade|Shade in the Courtyard
A university put removable shade sails in one courtyard during a heatwave. More students stayed there at lunchtime than during a similar week the previous year. Department heads proposed installing the same sails on every campus. The facilities team observed that the pilot courtyard had previously offered little shade, whereas some campuses already had large trees. They also noted that one campus had few available seats, even where shade was plentiful. The team therefore suggested trying local changes before choosing a design for all sites.
What problem with the proposed rollout does the facilities team identify?|The pilot addresses a constraint that varies by site.|The original university had too many trees.|The surveys compared courtyards at different times of day.|The sails worked only in winter.|Existing shade and seating differ across campuses, so the same intervention may not solve each problem.
Which change best addresses the campus with plenty of shade and few seats?|Add benches under existing trees.|Put shade sails over empty pavement.|Replace large trees with decorative lights.|Move all lunchtime activity indoors.|At this campus seating rather than shade is the reported limitation.
What can the comparison with the previous year establish on its own?|Use of the pilot courtyard was higher during the observed week.|The sails were the sole cause of the difference.|Every campus had increased midday use.|The sails reduced the temperature by a known amount.|The comparison reports a change in use; it does not isolate a cause or measure temperature.
How does the team respond to the pilot results?|It uses them as a reason to investigate local conditions.|It says that the lunchtime count must be fabricated.|It recommends suspending all trials.|It treats the pilot as sufficient evidence for every location.|The proposed local trials use the findings without assuming universal applicability.

A1|missing-lunch|Two Lunch Bags
Hi Leo, I left my lunch bag in our classroom. It is blue. The blue bag in the gym is Mia's. Please give mine to Ms Green before you go to the gym. She can bring it to me in the library at lunchtime. Dan
How can Leo tell which blue bag belongs to Dan?|Check where the bag is.|Look for a green bag.|Ask Dan to bring the bag.|Choose the one in the gym.|The bags have the same colour, but Dan left his in the classroom.
Who should get Dan's bag first?|Ms Green|Mia|Dan at the gym|A librarian|Leo is asked to hand the bag to Ms Green before going to the gym.
Where will Dan receive his bag?|At the library|At the gym|In the classroom|At home|Ms Green will bring it to the library at lunchtime.
Which action follows the message correctly?|Take the classroom bag to Ms Green.|Take both bags to Mia.|Wait for Dan to come to the gym.|Leave the gym bag with Ms Green.|The location identifies Dan's bag and Ms Green is the person who will pass it on.

A1|saturday-hours|Two Shops
The bookshop opens at ten on Saturday. The fruit shop next door opens two hours earlier. Ben needs apples for a picnic at eleven. His sister Jo wants to choose a book with him. Jo is free only before nine or after twelve. The bookshop closes at one.
What can Ben do with Jo before nine?|Buy the apples|Choose the book|Have the picnic|Return a book to the bookshop|The fruit shop opens at eight, while the bookshop opens at ten.
When can Ben and Jo choose a book together?|Between twelve and one|Between eight and nine|Between nine and ten|After one|Jo is free after twelve and the shop closes at one.
What explains why they cannot buy the book before the picnic?|Jo's free time and the bookshop's hours do not overlap that morning.|Ben cannot get apples until after eleven.|The fruit shop closes before nine.|The bookshop opens at the picnic time.|Before nine is too early for the bookshop, and Jo is busy from nine until twelve.
Which plan fits all the information?|Get fruit early, go to the picnic, then visit the bookshop.|Choose a book first at eight, then get apples.|Go to the picnic early and buy its apples afterwards.|Visit the bookshop with Jo at eleven.|This sequence uses the available shops at the right times and includes Jo when she is free.

A1|swap-table|The Friday Swap
On Friday, put toys for the swap on the long table before class. Write your name on a piece of paper and leave it beside your toy. You may take a toy from the table after lunch, but ask its owner first. The table by the door is for toys that belong to the school. Those toys stay in class.
Which table should Ana use for a toy she brings from home?|The long table|The table by the door|The teacher's desk|The lunch table|The long table is for toys that children bring to swap.
Why do children write their names on paper?|So others know whom to ask about a toy.|So the teacher can mark the paper.|So they can reserve toys before class.|So the school can keep their toys.|Names identify the owners, who must agree before a toy is taken.
What should Ana do if she likes a toy by the door?|Leave it in class.|Take it after lunch.|Put her own name beside it.|Ask a classmate to swap it.|The toys by the door belong to the school and stay in class.
When can a child take another child's toy?|After lunch, if its owner agrees.|Before class, with a name card.|At any time, if the toy looks old.|After class, without asking anyone.|Both the time and the owner's permission are required.
  `;
  for (const block of readingBank.trim().split(/\n\s*\n/)) {
    const [header, body, ...items] = block.trim().split('\n');
    const [level, slug, title] = header.split('|');
    const material = { title: same(title), body: same(body) };
    items.forEach((row, index) => {
      const [prompt, ...rest] = row.split('|');
      const explanation = rest.pop();
      const answer = (index * 3 + slug.length) % rest.length;
      const options = rest.slice(1);
      options.splice(answer, 0, rest[0]);
      questions.push({ ...choice(prompt, options, answer, same(explanation)), material,
        id: 'english-practice-reading-' + slug + '-' + (index + 1), passageId: slug,
        subject: 'english', track: 'cefr', topic: 'reading', level, focusOnly: true, balancedOnly: true });
    });
  }

  // Each slot belongs to a single category. An article with four separate
  // questions contributes four reading items, and an intact cloze contributes one.
  const category = q => q.topic === 'reading' ? 'reading' : q.fields ? 'fill' : 'choice';
  const limits = {choice:30, fill:40, reading:30};
  const levels = globalThis.SmartStudyData.levels.english;
  const available = questions.filter(q => q.subject === 'english' && !q.retired && !q.wholeId &&
    !q.diagnosticOnly && (q.exam || !q.focusOnly || q.whole || q.balancedOnly) &&
    !(q.fields?.length === 1 && q.prompt.en.endsWith('(' + q.fields[0].expected + ')')));
  const general = available.filter(q => !q.exam);
  const oldBridges = new Map(available.filter(q => q.bridgeFrom).map(q => [q.exam + '/' + q.bridgeFrom,q]));

  function orderByPassage(items) {
    const groups = new Map();
    for (const item of items) {
      const key = item.schoolSet || item.passageId || item.id;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    const queues = [...groups.values()];
    const ordered = [];
    while (ordered.length < items.length) {
      for (const queue of queues) if (queue.length) ordered.push(queue.shift());
    }
    return ordered;
  }

  const balanced = {};
  for (const track of ['cefr','ielts','toefl','cambridge']) {
    const native = track === 'cefr' ? general : available.filter(q => q.exam === track && !q.bridgeFrom);
    balanced[track] = levels.flatMap(level => Object.entries(limits).flatMap(([type, limit]) => {
      const matches = q => q.level === level && category(q) === type;
      const ranked = items => orderByPassage(items.slice().sort((a,b) =>
        Number(Boolean(b.balancedOnly)) - Number(Boolean(a.balancedOnly)) ||
        Number(Boolean(b.material)) - Number(Boolean(a.material)) || b.prompt.en.length - a.prompt.en.length));
      const selected = ranked(native.filter(matches)).slice(0,limit);
      if (track !== 'cefr') {
        for (const item of ranked(general.filter(matches)).slice(0,limit-selected.length)) {
          const existing = oldBridges.get(track + '/' + item.id);
          if (existing) { selected.push(existing); continue; }
          const copy = { ...item, id:'bridge-' + track + '-' + item.id,
            exam:track, bridgeFrom:item.id, focusOnly:true };
          questions.push(copy);
          selected.push(copy);
        }
      }
      if (selected.length !== limit) throw new Error('Incomplete English bank: ' + track + ' ' + level + ' ' + type + ' (' + selected.length + ')');
      return selected;
    }));
  }

  // Band is a practice target. The existing item level is used only to order
  // material within the bank and never converted into an IELTS score.
  const ieltsBands = Array.from({length:17}, (_, i) => (1+i/2).toFixed(1));
  const ieltsBandBanks = new Map();
  for (const [index, band] of ieltsBands.entries()) {
    const position = index * (levels.length - 1) / (ieltsBands.length - 1);
    const low = Math.floor(position);
    const high = Math.ceil(position);
    const bank = Object.entries(limits).flatMap(([type, limit]) => {
      const up = Math.round((position - low) * limit);
      const tiers = low === high ? [[low,limit]] : [[low,limit-up],[high,up]];
      return tiers.flatMap(([tier,count]) => {
        const sameTier = q => q.level === levels[tier] && category(q) === type;
        const native = available.filter(q => q.exam === 'ielts' && !q.bridgeFrom && sameTier(q));
        const supplements = balanced.ielts.filter(q => q.bridgeFrom && sameTier(q));
        const combined = orderByPassage([...native, ...supplements].filter(q => !q.whole || type === 'reading'));
        const ordered = [...combined.filter(q=>!q.bridgeFrom), ...combined.filter(q=>q.bridgeFrom)];
        const selected = ordered.slice(0,count);
        if (selected.length !== count) throw new Error('Incomplete IELTS band '+band+' '+type);
        return selected.map(item => ({
          ...item, id:'ielts-band-'+band.replace('.','')+'-'+item.id,
          practiceBand:band, bandSource:item.bridgeFrom || item.id
        }));
      });
    });
    ieltsBandBanks.set(band,bank);
    questions.push(...bank);
  }

  const toeflTargets = ['A1','A1','A2','A2','B1','B1','B2','B2','C1','C1','C2']
    .map((level,index) => ({level, id:(1+index/2).toFixed(1), alternate:index%2===1}));
  const cambridgeTargets = [
    {id:'starters',label:'Pre A1 Starters',level:'A1'},
    {id:'movers',label:'A1 Movers',level:'A1',alternate:true},
    {id:'flyers',label:'A2 Flyers',level:'A2'},
    {id:'key',label:'A2 Key',level:'A2',alternate:true},
    {id:'preliminary',label:'B1 Preliminary',level:'B1'},
    {id:'first',label:'B2 First',level:'B2'},
    {id:'advanced',label:'C1 Advanced',level:'C1'},
    {id:'proficiency',label:'C2 Proficiency',level:'C2'}
  ];
  const targets = {
    ielts: ieltsBands.map(id=>({id,label:'Band '+id})),
    toefl: toeflTargets.map(target=>({...target,label:'TOEFL iBT '+target.id})),
    cambridge: cambridgeTargets
  };
  const targetBanks = {ielts:ieltsBandBanks};
  const bridgeCopies = new Map(questions.filter(q=>q.bridgeFrom).map(q=>[q.exam+'/'+q.bridgeFrom,q]));
  for (const track of ['toefl','cambridge']) {
    const banks = new Map();
    for (const target of targets[track]) {
      const bank = Object.entries(limits).flatMap(([type, limit]) => {
        const matches = q => q.level === target.level && category(q) === type;
        const native = orderByPassage(available.filter(q=>q.exam===track && !q.bridgeFrom && matches(q)));
        const seed = balanced[track].filter(q=>q.bridgeFrom && matches(q)).map(q=>q.bridgeFrom);
        const preference = new Map(seed.map((id,index)=>[id,index]));
        const supplements = orderByPassage(general.filter(matches).sort((a,b)=>
          (preference.get(a.id) ?? Infinity) - (preference.get(b.id) ?? Infinity) ||
          a.prompt.en.length - b.prompt.en.length));
        if (target.alternate && supplements.length > 1) {
          const offset = Math.max(1,Math.floor(supplements.length/3));
          supplements.push(...supplements.splice(0,offset));
        }
        const selected = [...native,...supplements].slice(0,limit);
        if (selected.length !== limit) throw new Error('Incomplete '+track+' target '+target.id+' '+type);
        return selected.map(item => {
          const known = item.exam ? item : bridgeCopies.get(track+'/'+item.id);
          return {
            ...(known || item), id:track+'-target-'+target.id.replace('.','')+'-'+item.id,
            exam:track, practiceBand:target.id, bandSource:item.id, focusOnly:true,
            ...(item.exam ? {} : {bridgeFrom:item.id})
          };
        });
      });
      banks.set(target.id,bank);
      questions.push(...bank);
    }
    targetBanks[track]=banks;
  }

  // Replace bridge slots by category while keeping older question IDs available
  // to backups, interrupted rounds and the review page.
  function addSpecialist(item, track, level, targetIds, id, examArea) {
    const source = { ...item, id, level, exam:track, examArea, track:'cefr',
      subject:'english', focusOnly:true, specialist255:true };
    questions.push(source);
    for (const target of targetIds.split(',')) {
      const bank=targetBanks[track].get(target);
      const slot=bank.findLastIndex(q=>q.bridgeFrom && category(q)===category(source));
      if (slot<0) throw new Error('No bridge slot for '+id+' at '+target);
      const assigned={ ...source, id:track+'-specialist-'+target.replace('.','')+'-'+id,
        practiceBand:target, bandSource:id };
      bank[slot]=assigned;
      questions.push(assigned);
    }
  }

  const specialistReading = `
ielts|A1|1.0,1.5,2.0,2.5|notice-swap|A Book Swap
The book swap is on Friday in Room 8. Bring one book before 10 a.m. A volunteer will write your name on a card. Come back after lunch to choose a book. You can take a different book home. The school will give any books left at the end of the day to another school.
The swap takes place in Room 8.|T|The notice gives Room 8 as the location.
You must bring a book after lunch.|F|The book must be brought before 10 a.m. After lunch is the time to choose one.
The volunteer has worked at the school for two years.|N|The notice gives no information about the volunteer's work history.
Books left over will go to another school.|T|The last sentence states where leftover books will go.

ielts|A2|1.0,1.5,2.0,2.5,3.0,3.5,4.0,4.5|park-hire|Hiring a Bike in the Park
Visitors can hire a bike by the south entrance from Monday to Saturday. A helmet is included in the price. Bikes may be returned at the north entrance before five, even if they were hired in the south. On wet days, the riverside path is closed, but the path through the gardens remains open.
Visitors must pay separately to use a helmet.|F|A helmet is included in the hire price.
A bike hired at the south entrance can be returned at the north entrance.|T|The notice explicitly allows this before five.
The garden path is shorter than the riverside path.|N|The notice gives no information about either path's length.
Visitors can hire a bike at the south entrance on Sunday.|F|Bike hire runs Monday through Saturday.

ielts|B1|3.0,3.5,4.0,4.5,5.0|shed-trial|Sharing Garden Tools
A group of neighbours set up a shared tool shed after a survey found that several households had bought the same kinds of equipment. During the pilot, tools could be booked online or in person at the library. The group initially considered charging by the hour but chose a flat yearly fee to avoid discouraging longer jobs. Borrowers had to report damage, even when a tool still worked.
The organisers found that some equipment was owned by more than one household.|T|The survey found some households had bought the same kinds of tools.
During the pilot, bookings could only be made online.|F|Library bookings were also available.
The yearly fee paid for all repairs during the pilot.|N|The account explains the reason for the fee and gives no repair accounts.
Any damage had to be reported regardless of whether the tool kept working.|T|The last sentence specifically includes tools that still worked.

ielts|C2|8.0,8.5,9.0|publication-register|The Missing Register
A city reported that, after it introduced an online register, fewer public records had been withheld. It defined a withheld record as one recorded in the register and explicitly marked unavailable. A former employee pointed out that some departments had put disputed files aside before making an entry, so the new system did not necessarily count these files at all. The city argued that no published figure had been misstated. The employee agreed, but argued that accurate counting within the stated category could not establish that the category itself captured public access.
The disagreement included whether the definition covered the files relevant to public access.|T|The former employee questioned the scope of the category, which might omit files set aside before entry.
The former employee maintained that the stated count itself was inaccurate.|F|The employee agreed that the figure had not been misstated.
More disputed files were put aside after the register was introduced than before.|N|The text indicates that this happened in some departments and gives no comparison over time.
A record absent from the register could still be included as withheld under the stated definition.|F|A register entry was an explicit condition of the definition.

ielts|C2|8.5,9.0|maintenance-ledger|A Ledger of Repairs
Two towns agreed to compare what they spent on road maintenance. Northbank recorded work when a road was repaired; Westfield recorded a cost when an invoice was paid. In a year of exceptionally late invoicing, Northbank appeared to spend markedly more. After standardising the dates, the researchers still found a difference, but they noted that Westfield classified drainage as a separate service, even when done as part of a road repair. The accountants said the figures for each town were suitable for preparing that town's annual budget. They did not claim that the figures measured the same activity across towns.
Aligning the dates fully removed the difference between the totals.|F|A difference remained after the dates were standardised.
The accounting difference concerned both when spending was recorded and what work was counted.|T|The towns used different dates and included drainage differently.
Westfield's drainage work cost more than Northbank's drainage work.|N|There is no figure comparing the cost of drainage in the two towns.
The accountants distinguished the figures' usefulness for local budgets from their usefulness for comparison.|T|They supported their local use without claiming that the figures had the same scope.

toefl|A1|1.0,1.5,2.0,2.5|studio-door|A Message from the Art Studio
Hi Dan. The art studio door is stuck. For today's class, use the side door next to the small garden. Bring your blue folder. You can borrow pencils in the room. Please leave your sports bag beside the side door so people can walk between the tables. Class still starts at two. —Mina
Why was the message sent?|To explain what to do before an art class|To move the lesson to another day|To ask Dan to repair the studio door|To invite Dan to a sports lesson|The note changes the entrance and lists what Dan should bring or leave outside.
Which item does Dan need to bring into the studio?|His blue folder|A box of pencils|His sports bag|A garden tool|The folder is required, pencils may be borrowed, and the bag should be left by the door.
Where is the entrance for today's lesson?|Beside the small garden|Between the tables|By the sports field|Behind the main entrance|The side door next to the small garden is the entrance specified in the message.
What has stayed the same?|The lesson's start time|The door students use|The place where bags go|The number of people using each table|The message says class still starts at two.

toefl|A2|1.0,1.5,2.0,2.5|club-collection|Campus Bike Club
Thanks for registering for Saturday's ride. Meet at the eastern gate at 9:15 to collect a map. If you borrowed a helmet on Friday, keep it until after the ride. New riders should tell Jo when they arrive so she can put them with a guide. The café will open late, so bring a drink. We expect to be back by noon.
What should a new rider do when arriving?|Tell Jo|Return a helmet|Go directly to the café|Wait at the western gate|Jo needs to know who should go with a guide.
Why should riders bring a drink?|The café may not be open before the ride.|There will be no shops along the route.|Drinks must be shared with a guide.|The ride has been delayed until noon.|The message links the instruction to the café's late opening.
Who should keep a borrowed helmet until the ride is over?|A member who borrowed one on Friday|Only riders travelling with a guide|Jo and the other organisers|Anyone who arrived without a map|The instruction explicitly addresses members who borrowed a helmet on Friday.
What will riders receive at the gate?|A map|A helmet|A drink|A new bicycle|People meet at the gate to collect a map.

toefl|C1|5.0,5.5,6.0|greenhouse-sample|Why a Larger Sample Can Mislead
A greenhouse study found that plants grew faster in the room with brighter lamps. Investigators measured sixty plants in each room, but used only one room for each lighting condition. A reviewer noted that the rooms differed in ventilation. Measuring more plants could reduce uncertainty about the average growth in each room, yet it could not reveal whether the difference between the rooms was caused by their lamps. The reviewer proposed repeating both lighting conditions in several rooms, randomly distributing the lights.
What limitation does the reviewer identify?|Lighting was changed at the room level, so room differences could explain the result.|Plant height cannot be measured accurately in a greenhouse.|The team included fewer plants in the brighter room.|The investigators measured ventilation rather than growth.|With one room per condition, lighting is inseparable from other characteristics of that room.
Why does the passage mention measuring more plants?|To distinguish precision within a room from evidence about the cause of the difference|To imply that large experiments usually use bright lamps|To show that the investigators failed to record enough measurements|To explain why ventilation is likely to increase with sample size|Extra measurements refine each room mean but do not solve the problem of assignment by room.
What does the proposed design change?|It separates lighting conditions from the characteristics of a particular room.|It lets researchers grow more than one species in each room.|It removes the need to record how much plants grow.|It applies one lighting condition to every room.|Replicating each condition across rooms helps separate lamp effects from room effects.
Which finding is supported by the original study?|The plants in the brighter room grew faster during the study.|Brighter lamps caused faster growth in all greenhouses.|Ventilation caused the plants to grow at different rates.|Random allocation explains the growth difference.|The observed difference is supported; its causal explanation remains uncertain.

toefl|C2|5.0,5.5,6.0|trial-substitution|When an Indicator Changes
Ecologists studying a river restoration counted fish that stayed within a marked section. Early comparisons suggested a rise in numbers after the work. The team later found that clearer water had made fish easier to spot and that the design had created shelter just outside the marked section. Rather than correct the count using a single multiplier, the authors proposed two parallel measures: repeated observations to estimate the probability of spotting fish in the section, and tracking to see whether fish had moved into the new shelter. The distinction mattered because the first issue affected what observers saw, whereas the second affected what their chosen area represented.
Why are the two new measures needed?|Visibility and movement create different problems for interpreting the count.|Repeated observation is cheaper than tracking fish.|The original study counted only fish in the new shelter.|The researchers want to replace observations with interviews.|One measure addresses detection and the other addresses whether the area still represents habitat use.
What does the passage imply about the reported rise?|It cannot be interpreted as population growth on the original evidence alone.|It must have resulted entirely from clearer water.|It shows that the shelter failed to attract fish.|It would be larger if the water were less clear.|Changing visibility and habitat use both complicate the inference about actual numbers.
What would repeated observations within the section help estimate?|How often fish that are present are actually seen|The number of fish that never enter the section|The total cost of building the shelter|The previous length of the section|Repeated observations are intended to measure detection probability inside the relevant area.
Which result would most directly show the limits of the marked section?|Tagged fish regularly use the shelter beyond its boundary.|The observers agree about the colour of the water.|The count begins at the same hour every day.|The original survey uses a longer form.|Tracking fish outside the area shows that the section misses part of the habitat used.

cambridge|A1|starters,movers|picnic-bag|The Picnic Bag
Kim has two bags. The small green bag has a blanket in it. The large blue bag has lunch in it. Kim gives Max the blue bag and carries the green bag. They meet their friend Eva at the park gate. Eva brings water.
What is in the small bag?|A blanket|Lunch|Water|A hat|The blanket is in the small green bag.
Who carries the lunch?|Max|Kim|Eva|Their teacher|Kim gives Max the blue bag, and lunch is in it.
Where do they meet Eva?|At the park gate|At Kim's house|By a shop|At the bus stop|The story names the park gate.
What does Eva bring?|Water|The green bag|A blanket|Sandwiches|Eva brings water to the picnic.

cambridge|A1|starters,movers|painting-room|A Place to Paint
Sam wants to paint at the kitchen table, but his sister is making lunch there. Dad puts some paper on the round table in the garden. Sam takes his red box of paints outside. Then rain starts. Dad moves the paper to the little table near the front door. Sam paints a picture there.
Why can't Sam start in the kitchen?|The kitchen table is being used.|There are no windows in the kitchen.|He cannot find his paints.|Dad is reading a book there.|His sister is making lunch at the kitchen table.
What is in the red box?|Paints|Paper|Lunch|Water|Sam takes a red box of paints outside.
Why does Dad move the paper again?|It begins to rain.|Sam has finished his picture.|The round table is too small.|It is time for lunch.|He moves the paper after rain starts.
Where does Sam finish the picture?|At the table near the front door|At the table in the garden|On the kitchen floor|At his sister's desk|The final painting place is near the front door.

cambridge|A2|flyers,key|pool-message|A Message About Swimming
Hi Leila. Sunday morning's swimming lesson has moved to the small pool because there is a race in the large pool. Go in by the same door as usual and wait near the office. I will bring your glasses. You need a towel, and please tell your brother that his lesson is still at eleven. —Mum
Why has Leila's lesson moved?|Another event is using the large pool.|The office will be closed.|Her brother has changed his lesson.|It is taking place a day later.|The large pool is needed for a race.
Where should Leila wait?|Near the office|At the entrance to the large pool|In the car park|Outside the race area|The message instructs Leila to wait near the office.
What does Leila need to bring herself?|A towel|Glasses|A map|Her brother's shoes|Mum is bringing her glasses; Leila is asked to bring a towel.
Which information should Leila pass on?|Her brother's lesson is at its usual time.|The race starts at eleven.|Her brother must use a different door.|There will be no lesson in the small pool.|Mum says the brother's lesson is still at eleven.

cambridge|A2|flyers,key|garden-note|A Job for the Garden Team
Because the soil is still wet, do not plant the beans beside the fence. Move the pots to the covered shelf instead. Some pots have yellow labels and belong to the younger class; leave those where they are. On Thursday, check the soil again. If it is dry, plant the beans and bring the empty pots back to the shed.
Why should the team wait to plant the beans?|The soil is too wet now.|They cannot find the pots.|The fence is being painted.|The younger class will plant them first.|The first sentence identifies wet soil as the reason.
Which pots should stay where they are?|Those with yellow labels|Those without any beans|All pots on the covered shelf|The pots from the shed|The note reserves the yellow-labelled pots for the younger class.
What should happen first on Thursday?|Check the soil.|Return the empty pots.|Move the fence.|Take the labels off.|Checking the soil determines whether planting can go ahead.
When should the team return the pots?|After planting the beans|Before checking the ground|Only if it rains|When the younger class arrives|The pots go back once empty, after planting.

cambridge|B1|preliminary|small-festival|The Smallest Film Festival
Our town's first film festival used a room behind a café. I went because a friend had made a short film. The sound sometimes failed, but the organisers asked the directors to explain what was happening when it did. I expected people to complain; instead the audience started asking how the films were made. A bigger hall would have been more comfortable, but I doubt the evening would have felt as friendly.
Why did the writer originally decide to go?|To see a friend's work|To learn how to repair the sound system|To review the café|To meet the organiser|The writer says a friend's short film was the reason.
How did the organisers respond to the sound problem?|They involved the directors in helping the audience.|They ordered the audience to leave immediately.|They replayed every film from the start.|They moved the festival to a different hall.|They asked directors to explain what was happening.
How did the audience's reaction differ from what the writer expected?|They showed curiosity rather than complaining.|They left sooner than the writer expected.|They asked the café to stop serving food.|They refused to speak to the directors.|The writer expected complaints, but the audience asked about filmmaking.
What is the writer's opinion about moving to a bigger hall?|It could improve comfort without keeping the same atmosphere.|It would make sound problems impossible.|It would encourage the directors to make longer films.|It could attract only people who knew the directors.|The final sentence contrasts greater comfort with losing the friendly feeling.

cambridge|B1|preliminary|workshop-visit|Visiting the Workshop
Visitors who book a place at the Saturday workshop should arrive ten minutes before the start. They may borrow tools during the session. The first part is a demonstration, so anyone arriving late should wait outside until it finishes. Please do not bring in broken devices; everyone will practise on the same sample. After the session, the tutor can suggest local repair groups.
Why should late visitors wait outside?|A demonstration will be in progress.|The tutor will be collecting broken devices.|The workshop doors have to be repaired.|Tools are given out before booking.|The notice says that late arrivals should wait during the first, demonstration part.
What will participants practise on?|A sample provided for everyone|A device each visitor brings|The tutor's own tools|Devices from local repair groups|The same sample is used by all participants.
When can participants ask about other groups?|After the session|Before the workshop begins|During the demonstration|Only on a different day|The tutor offers information about groups after the session.
Who is the notice mainly for?|People who have a place at the workshop|People waiting to purchase second-hand tools|Volunteers who want to give a demonstration|Local repair groups looking for a tutor|It opens with instructions for visitors who have booked a place.

cambridge|C1|advanced,proficiency|unused-seat|An Empty Seat
The theatre proudly advertised that it had made every performance more accessible by reserving seats at reduced prices. The director based this on the number of seats listed, not the number actually used. Applicants could reserve them only by visiting the box office between ten and two on weekdays. A student volunteer suggested an evening or online booking option. One manager objected that the existing offer was open to everyone. She replied that an offer could be universal in theory while its conditions placed it beyond the reach of many of the people it was meant to help.
What difference is central to the volunteer's reply?|The difference between formal availability and practical access|The difference between offering weekday and weekend shows|The difference between advertising prices and collecting payments|The difference between online and printed ticket quality|The offer is technically open to everyone, but its booking conditions limit who can use it.
Why does it matter what the director counted?|Counting listed seats cannot show who was able to use them.|Only the seats used were listed publicly.|The director counted people who bought tickets elsewhere.|Booking statistics were the volunteer's own responsibility.|Advertised availability and actual bookings measure different things.
Why did the manager say that the offer was open to everyone?|To challenge the claim that the booking arrangement excluded people in practice|To invite more people to volunteer at the box office|To explain why the tickets should return to full price|To show that weekday shows start at ten|The manager used formal eligibility to challenge the volunteer's description of access barriers.
Which change most directly responds to the volunteer's concern?|Let people reserve seats without visiting during working hours.|Reserve a fixed number of full-price seats.|Print a larger notice in the existing booking office.|Hold more weekday daytime performances.|Offering alternative reservation channels removes the specific restriction identified.

cambridge|C2|advanced,proficiency|saved-caption|What the Caption Saves
The curator apologised that an exhibition label implied the portrait's sitter was unknown. The label had said, precisely, that the museum could not establish the sitter's identity. Relatives had supplied a name, supported by an inscription on a photograph, but the museum's records used a different spelling. The curator refused to remove the qualification; what she agreed to change was its apparent subject. The revised label explained the disagreement between records. Visitors could now distinguish uncertainty about how to name the sitter in this catalogue from uncertainty about whether anyone knew who the sitter was.
What was wrong with the first wording?|It encouraged visitors to infer a wider ignorance than the records justified.|It asserted that the relatives' identification had been forged.|It said that the photograph was never submitted to the museum.|It openly preferred the family's spelling without consulting the catalogue.|The institution's uncertainty was read as a statement that nobody knew the identity.
What change did the curator agree to make?|She made the scope of the remaining uncertainty clearer.|She adopted the family's spelling without qualification.|She removed all mention of the photograph from the exhibition.|She announced that the museum had resolved both spellings.|The revision retains the qualification but shows exactly what remains disputed.
What does “its apparent subject” refer to?|What or whose knowledge the label seemed to be describing|The painter named in the museum's catalogue|The position of the sitter within the portrait|The department in charge of the collection|The apparent claim shifts from the museum's records to the identity being generally unknown.
What does the episode illustrate?|A factually limited claim can invite a much broader inference when context is missing.|Museums routinely treat spelling disagreements as proof of forgery.|An inscription cannot be used to support an identification.|Uncertainty should never appear in a public label.|The original wording was qualified, but the circumstances of uncertainty were not explained.

ielts|A2|1.0,1.5,2.0,2.5,3.0,3.5,4.0,4.5|community-pottery|Booking a Pottery Lesson
The community centre offers a pottery lesson on Tuesday evenings. You must reserve a place before Monday afternoon. Tools are provided, but beginners should bring an old shirt to protect their clothes. On the last evening, participants can take home one piece they have made. Those who want to make more pieces can join a separate course in July.
The regular lesson takes place on a Tuesday evening.|T|The first sentence gives Tuesday evenings as the schedule.
Beginners must take their own tools to the lesson.|F|Tools are provided. Beginners are asked to bring an old shirt.
The instructor will choose the best finished piece on the last evening.|N|The text says participants may take one piece home and does not describe a contest.
The course in July is separate from the current lesson series.|T|The final sentence calls the July course separate.

ielts|C2|9.0|restoration-window|A Window on Recovery
After a fire, a nature reserve reported that almost all surviving trees had produced new leaves within a year. Officials said this gave reason to keep the existing fire plan. Ecologists pointed out that the sample began six months after the fire, so the trees that died earlier were not counted. The report included a footnote saying its figures described surviving trees. The ecologists accepted that the figure was informative for planning watering and pruning, but argued that its relevance to the effectiveness of the original fire plan was limited.
The report described the condition of trees that had survived until sampling began.|T|The footnote defines the measured group as surviving trees and sampling began six months later.
Deaths in the first six months were included in the sample.|F|The ecologists explicitly say trees that died before sampling were not counted.
Pruning started earlier than watering in the restoration programme.|N|The actions are mentioned as planning uses, with no account of timing.
The ecologists argued that the reported figure could be useful for some decisions.|T|They accepted its relevance to watering and pruning while questioning the broader use.
  `;
  for (const block of specialistReading.trim().split(/\n\s*\n/)) {
    const [header, body, ...rows] = block.trim().split('\n');
    const [track,level,targetIds,slug,title]=header.split('|');
    const material={title:same(title),body:same(body)};
    rows.forEach((row,index)=>{
      const [prompt,...data]=row.split('|');
      const reason=data.pop();
      const judgment=track==='ielts';
      const answer=judgment ? ['T','F','N'].indexOf(data[0]) : (index+slug.length)%data.length;
      const options=judgment ? ['TRUE','FALSE','NOT GIVEN'] : data.slice(1);
      if (!judgment) options.splice(answer,0,data[0]);
      const id=track+'-'+slug+'-'+(index+1);
      const item={...choice(prompt,options,answer,same(reason)),topic:'reading', material, passageId:slug,
        ...(judgment?{judgment:true}:{})};
      const area=judgment?'judgment':track==='cambridge'?'reading':level==='C1'||level==='C2'?'academic':'campus';
      addSpecialist(item,track,level,targetIds,id,area);
    });
  }

  const specialistCompletion = `
toefl|A1|1.0,1.5,2.0,2.5|completion|Complete the word. Type the whole word.
I can't find my class on this floor. Where are the stairs to the sec___ floor?|second|Second tells us which floor to go to.
Take your wet coat off and hang it near the door to dr_.|dry|Dry describes what happens as the water leaves the coat.
I put the book on the ta___ beside the window.|table|The sentence describes where the book was placed, and table fits the letters.
Your room is on the right, just pa__ the kitchen.|past|Past means you go beyond the kitchen before you reach the room.
toefl|C1|5.0,5.5,6.0|completion|Complete the word. Type the whole word.
If the two microscopes give different measurements every time, a single reading may be misle_____.|misleading|Misleading describes a result that could lead to the wrong conclusion.
The reviewers asked whether the team could repro____ the finding using a new sample.|reproduce|Reproduce means obtain the same finding independently.
The researcher stated the limitations explicitly to avoid oversta____ what the data showed.|overstating|Overstating means presenting the evidence as stronger than it is.
The survey was given before and after the changes. That does not mean the changes caused the observed diffe______.|differences|Differences describes the contrasts between the two sets of observations.
cambridge|A1|starters,movers|openGap|Use the plural form of the word in brackets.
Tess put two clean ___ by the sink so she and her brother could get a drink. (glass)|glasses|Two requires a plural. Glass ends in ss, so add es.
At the picnic there were six ___, so the group took three people in each car. (child)|children|Children is the irregular plural of child.
Both ___ have the same picture on the front, but only one has our homework inside. (box)|boxes|A word ending in x adds es in the plural.
We put down two ___ so the people carrying the bags could sit and rest. (chair)|chairs|Use the plural chairs after two.
cambridge|A2|flyers,key|openGap|Use the past simple of the verb in brackets.
When Ada came back from lunch, she ___ the lamp off because there was enough light. (turn)|turned|The sentence describes a completed action in the past.
The last bus was full, so we ___ home along the river instead. (walk)|walked|The walk followed a finished past event, so use walked.
Nora looked in the gym first, then ___ her coat near the music room. (find)|found|The irregular past simple of find is found.
I ___ the wrong notebook to class this morning and had to share a copy. (take)|took|Use took for the completed action earlier today.
cambridge|B1|preliminary|openGap|Complete the sentence with one word.
Mina is interested ___ joining the drama club, but she has a piano lesson on Tuesdays.|in|The adjective interested is followed by in before an activity.
We can't afford ___ replace the whole bike, so we'll try repairing the wheel.|to|Afford is followed by a to-infinitive.
The box was too wide ___ fit through the opening. Complete the structure with an infinitive.|to|The construction too … to describes a limit that prevents the action.
I asked my friend ___ or not the parcel had arrived while we were away.|whether|Use whether immediately before or not.
cambridge|C1|advanced,proficiency|formation|Change the word in capitals to fit the sentence.
The proposal was commercially ___, even though the design itself was technically sound. (VIABLE)|unviable/nonviable/non-viable|The contrast requires an adjective meaning it cannot succeed commercially.
The witness added a ___ to her account, noting that she had not seen the entire exchange. (QUALIFY)|qualification|Qualification names a condition or limitation added to a statement.
Their apparent ___ was short-lived; within days, they disagreed publicly again. (RECONCILE)|reconciliation|Use the noun that names the restoration of agreement.
The policy's ___ led neighbouring districts to interpret the same clause in different ways. (AMBIGUOUS)|ambiguity|The noun ambiguity means the wording allowed multiple readings.
  `;
  let current, index=0;
  for (const row of specialistCompletion.trim().split('\n')) {
    const [prompt,value,reason,...rest]=row.trim().split('|');
    if (rest.length) {
      current={track:prompt,level:value,targetIds:reason,area:rest[0],instruction:rest[1]};
      index=0;
      continue;
    }
    const [answer,...alternatives]=value.split('/');
    const item=gap(current.instruction+'\n'+prompt,answer,reason,reason);
    if (alternatives.length) withAlternatives(item,alternatives);
    const {track,level,targetIds,area}=current;
    item.topic=area==='openGap'?'grammar':'vocabulary';
    const id=track+'-specialist-completion-'+level.toLowerCase()+'-'+(++index);
    addSpecialist(item,track,level,targetIds,id,area);
  }

  const newSpecialists = new Map();
  function registerSpecialist(item, exam, group, level, id, examArea) {
    const source = { ...item, id, exam, examArea, level, track:'cefr',
      subject:'english', focusOnly:true, specialist256:true };
    const key = exam+'/'+group;
    if (!newSpecialists.has(key)) newSpecialists.set(key,[]);
    newSpecialists.get(key).push(source);
    questions.push(source);
  }

  const judgmentPassages = `
A2|lower|boat-tickets|River Boat Tickets
The town boat runs from the market to Mill Island on Saturdays. Tickets are sold at the market from nine. Children under five travel free with an adult. The first return boat leaves the island at eleven. Visitors cannot take bicycles, but folding pushchairs are allowed. When river levels are high, staff post a notice at the market instead of selling tickets.
Children under five must buy a ticket when travelling with an adult.|F|The notice says this group travels free with an adult.
The first boat back leaves Mill Island at eleven.|T|Eleven is the first listed return time.
The island has a café next to the landing.|N|The notice contains no information about cafés on the island.
A folding pushchair is permitted on the boat.|T|The notice explicitly allows folding pushchairs.
A traveller can always buy a ticket on Saturday.|F|The service does not sell tickets during high river levels.
The company provides bicycle lockers at the market.|N|The restriction on carrying bikes does not tell us about lockers.

A2|lower|hillside-tools|Tools for the Hillside Garden
The garden committee keeps shared tools in a shed behind the greenhouse. Members may take one tool at a time and must enter its number on a sheet inside the door. A tool taken on Friday may be returned on Monday. Broken tools go on a separate shelf. The committee plans to put a second shed near the entrance, provided a volunteer can supervise it.
The sheet for recording tool numbers is inside the shed door.|T|The first instructions place the sheet inside the door.
Each member can borrow two tools at once.|F|The limit is one at a time.
The committee has already raised the money for a second shed.|N|The plan mentions a volunteer condition, with no funding information.
A tool borrowed on Friday can be brought back on Monday.|T|The borrowing rules explicitly allow Monday returns.
Members should return broken tools to the ordinary rack.|F|Broken tools go on a separate shelf.
The planned second shed would be near the entrance.|T|The proposal specifies that position.

B1|lower|orchard-paths|Changing a Walking Route
The village opened an orchard path to avoid a road crossing. In the first month, walkers complained that surface water made one corner slippery. The council added a short raised section there and kept the rest of the route as it was. A later survey found that most walkers liked the route, but cyclists were not surveyed because the path was designated for pedestrians. The council plans no lighting, as the orchard closes at dusk.
The path let walkers avoid crossing a road.|T|That was the reason for opening the orchard path.
The council raised the surface along the whole route.|F|Only the slippery corner received a raised section.
The work cost less than the council had expected.|N|The account gives neither an estimated nor an actual cost.
Cyclists took part in the later survey.|F|The passage explicitly excludes cyclists from the survey.
The orchard closes at dusk.|T|The closing time is the reason given for the lighting decision.
The first complaints concerned wet conditions at one point on the route.|T|Walkers reported surface water making one corner slippery.

B2|middle|heat-audit|Counting Cool Rooms
A city measured temperatures in public buildings during a heatwave. It planned to extend opening hours in the coolest facilities, but the survey team discovered that one library was used as a night shelter, and so already stayed open later than the others. The team published readings from each site separately. It avoided claiming that cooler buildings were cheaper to run, because some used air conditioning throughout the day while others had large trees outside.
The city intended to extend hours in buildings that stayed coolest.|T|That was the initial plan described in the second sentence.
All surveyed buildings had the same opening hours.|F|One library already stayed open later.
The night shelter operated on the ground floor.|N|The floor used by the shelter is unspecified.
The report claimed that low indoor temperatures proved low operating costs.|F|The team explicitly avoided that conclusion.
Some of the sites had outdoor tree cover.|T|Large trees are mentioned as one reason temperatures could differ.
The team combined every temperature into one citywide figure instead of reporting individual sites.|F|The readings were published separately.

B2|middle|library-letters|A Reservation Experiment
A library tested sending readers a reminder whenever a reservation was ready. During the pilot, it already held each item for five days, and this period did not change. The reminder did not replace the library's email receipt: it arrived only after an item had been placed on the collection shelf. Fewer books were left uncollected, but the team avoided estimating the effect on borrowing overall because several library branches were outside the trial.
The holding period was extended during the trial.|F|It remained five days.
A reminder could be sent before the book was placed on the shelf.|F|The reminder arrived only after shelving.
The trial was more successful with children's books than other books.|N|No breakdown by type of book was reported.
The library retained its earlier email receipt system.|T|The reminder did not replace the receipt.
After the change, fewer reserved items went uncollected.|T|The passage explicitly reports that outcome.
Every library branch took part in the trial.|F|Several branches were outside the trial.

C2|upper|fixed-window|A Fixed Window
A coastal observatory described a decade of records as unusually stable. Its headline figure considered measurements from the same two weeks each year. A critic noted that storm seasons had shifted in the region, so keeping the calendar window fixed did not necessarily preserve the weather conditions sampled. The observatory replied that altering the dates after seeing the data could manufacture a trend. Both accepted that dates should be chosen in advance. They disagreed about whether an advance rule tied to seasonal markers would be more informative than fixed dates.
The reported figure used a fixed fortnight each year.|T|The same two calendar weeks were used annually.
The critic suggested choosing whichever dates best supported a trend after inspecting the data.|F|Both sides agreed that the rule should be selected in advance.
The observatory ran a second analysis using seasonal markers.|N|The passage discusses the proposed rule and gives no result from such an analysis.
A change in storm timing could affect how representative the fixed window was.|T|That is the reason for the critic's concern.
The two sides disagreed about whether any selection rule should be set in advance.|F|They explicitly agreed on advance selection.
The season-marker proposal would necessarily make the reported trend stronger.|N|The argument concerns informativeness, not the direction or strength of the result.

C2|upper|exit-survey|The Exit Survey
A gallery measured visitor satisfaction by asking patrons, at the exit, whether they would return. After an exhibition redesign, the proportion answering yes increased. A researcher observed that the exit used for the survey was next to the new shop, and that visitors could now leave through a quieter side door. The gallery pointed out that its exit survey had always excluded groups leaving after hours. The researcher agreed that this exclusion predated the redesign, but argued that the increase in choice of exit was itself a new reason to question the comparison.
The redesigned gallery allowed visitors to leave by a side door.|T|The quieter side door became a possible exit.
The researcher regarded the exclusion of late groups as a new feature of the redesign.|F|The researcher agreed that this exclusion already existed.
The side door was used mainly by visitors who disliked the exhibition.|N|The passage says nothing about how side-door users rated the exhibition.
The question asked at the survey exit concerned whether visitors would return.|T|That was the survey question.
The redesign left the surveyed population unaffected because the question stayed the same.|F|A new exit can alter who actually reaches the survey.
Staff recorded the time each visitor spent in the shop.|N|The shop location is given, but no time measurements are described.

C2|upper|loan-threshold|The Loan Threshold
A public library lowered the age at which teenagers could borrow laptops. Six months later it reported that more teenagers used the service, defining a user as anyone who had borrowed at least once. The number of borrowing days per active user fell. An evaluator remarked that the new policy might be reaching a larger group while serving less intensive needs. The report did not identify how many individuals had stopped borrowing, or whether borrowers had switched to other devices. The director nevertheless described the programme as meeting a wider range of needs.
The library counted someone as a user after one loan.|T|Any individual who borrowed at least once qualified.
Average borrowing days per active user rose after the age change.|F|The average fell.
Most former laptop borrowers switched to tablets.|N|The report did not identify switching or specify device types.
The evaluator regarded wider reach as compatible with less intense use.|T|This is the possibility the evaluator describes.
The report quantified how many people stopped borrowing.|F|The passage explicitly says it did not.
The wider range of needs was measured with a questionnaire before and after the change.|N|No questionnaire or measure of variety of needs is described.
  `;
  for (const block of judgmentPassages.trim().split(/\n\s*\n/)) {
    const [header, body, ...rows] = block.trim().split('\n');
    const [level,group,slug,title]=header.split('|');
    const material={title:same(title),body:same(body)};
    rows.forEach((row,index)=>{
      const [prompt,mark,reason]=row.split('|');
      const item={...choice(prompt,['TRUE','FALSE','NOT GIVEN'],['T','F','N'].indexOf(mark),same(reason)),
        topic:'reading',material,passageId:slug,judgment:true};
      registerSpecialist(item,'ielts',group,level,'ielts-256-'+slug+'-'+(index+1),'judgment');
    });
  }

  const newReading = `
toefl|A2|foundation|mail-room|Mail Collection
The student mail room will close at four on Friday so that staff can move shelves. Collect large parcels from the main entrance before that time. Small letters will stay in your usual box, which can be opened until eight. If you cannot collect a parcel, bring the numbered slip to the temporary desk on Monday. The desk is beside the library entrance.
Why will the mail room close early?|Staff will move some shelves.|The post office is moving to the library.|The entrance will close for an exam.|Students have stopped collecting mail.|The notice gives shelf moving as the reason for the early closure.
Which items can students collect until eight?|Letters in their usual boxes|Parcels at the main entrance|New numbered slips|Shelves from the mail room|Only the usual boxes remain accessible until eight.
What should a student bring to the temporary desk?|The numbered slip|An empty parcel box|A library card|A photograph of the entrance|The notice specifies the numbered slip for deferred collection.
On which day will the temporary desk be available?|Monday|Friday evening|Saturday morning|Sunday afternoon|The alternative collection is on Monday.
How can a student find the temporary desk?|Go to the library entrance.|Go to the student mail boxes.|Wait at the main entrance at four.|Follow the shelves to the former post office.|The desk is beside the library entrance.

toefl|A2|foundation|garden-work|Campus Garden Work
The garden club needs volunteers on Wednesday. Meet at the gate next to Building C. Most people will move small pots into the greenhouse; anyone who needs to stay seated can label seed packets instead. Wear shoes suitable for wet ground. If rain becomes heavy, the outdoor work will stop, but packet labelling will continue in Room 3.
What is the announcement mainly for?|Finding volunteers and explaining what they will do|Selling seed packets to students|Closing the garden for the whole week|Changing the location of Building C|The message calls for volunteers and outlines duties and arrangements.
Which task can volunteers do while sitting?|Label seed packets.|Move pots to the greenhouse.|Open the gate.|Check paths for water.|The message explicitly offers labelling as the seated option.
What should volunteers wear?|Shoes for wet ground|A greenhouse uniform|Shoes with white laces|A certificate on a neck strap|The instruction is to wear shoes suitable for wet ground.
What will happen if the rain becomes heavy?|One task will continue in Room 3.|All volunteers will finish early.|Seeds will be planted outside Building C.|The club will move the pots into the library.|Packet labelling continues indoors; outdoor work stops.
Where should volunteers go first?|The gate beside Building C|Room 3|The centre of the greenhouse|The student dining hall|The initial meeting point is the gate.

toefl|A1|foundation|study-room|Evening Study Rooms
Room B is open for quiet study after school. Groups can work together in Room D. On Tuesday the key for Room D will be at the office because the usual desk is closed. Leave the key in the box outside the office when you finish. Room B does not need a key, but students must leave by six.
Who should choose Room D?|Students who want to discuss their work together|Students who need complete silence|Students looking for the office|Teachers collecting the key box|Group work is allowed in Room D.
Where can students collect the Room D key on Tuesday?|At the office|At the usual desk|Inside Room B|In the return box|The usual desk is closed and the office holds the key.
What should a student do after using the key?|Leave it in the box outside the office.|Give it to another group personally.|Keep it until Wednesday.|Place it on a desk in Room B.|The notice gives a specific return box.
What rule applies to Room B?|Everyone must leave by six.|Every visitor needs a key.|Groups may meet there on Tuesday.|It is only open in the morning.|Quiet study ends at six.
Which room can a student use without collecting a key?|Room B|Room D|Both rooms|Neither room|Only Room B is explicitly key-free.

toefl|A2|foundation|cafe-shift|Help at the Campus Café
The campus café is trying a new menu on Thursday. Volunteers should arrive fifteen minutes before opening and meet the cook outside the kitchen. One person will write comments from customers; two others will bring samples to the tables. Volunteers should eat before arriving because the samples are for customers. The manager will collect the comment forms before the café closes.
Why should volunteers arrive a little early?|To meet the cook before opening|To choose a new menu|To order a free meal|To close the kitchen|They need to meet the cook outside the kitchen first.
What task needs two volunteers?|Taking samples to the tables|Recording comments|Collecting the forms|Preparing the café menu|The note assigns two people to serve samples.
Why should volunteers eat beforehand?|The samples are meant for customers.|The café will be too cold.|They must all work in the kitchen.|The manager cannot order ingredients.|The note explains that volunteers should not rely on customer samples for food.
Who collects the comment forms?|The manager|The cook|The two volunteers at the tables|Customers|The last sentence assigns this task to the manager.
Which day is the trial?|Thursday|Tuesday|Friday|Monday|The opening sentence names Thursday.

toefl|C1|upper|contaminated-baseline|A Contaminated Baseline
Researchers estimated the effect of a new transit route by comparing ridership before and after its opening. In the weeks before opening, construction repeatedly closed a nearby street where buses had previously stopped. The report used the immediately preceding weeks as its baseline. A reviewer argued that the new route might still have improved service, but the comparison could exaggerate the gain by treating the temporary disruption as ordinary. She proposed also examining the same weeks in previous years and an unaffected corridor serving similar destinations.
Why might the comparison exaggerate the effect of the new route?|The baseline included a temporary reduction in bus access.|Construction continued at the same rate after opening.|The new route used fewer vehicles than the old service.|Ridership was measured only on the new buses.|Construction could depress the before measurement relative to normal conditions.
Why use the same weeks in previous years?|To compare similar times of year without the immediate disruption|To determine which street was closest to the depot|To count the buses bought after construction|To calculate the price of a journey|Historical data can give a seasonally comparable reference.
What role would the unaffected corridor play?|A comparison exposed to broader changes but not the local closure|An alternative route for construction vehicles|A source of ridership only after the project|A way of measuring the quality of road repairs|A similar unaffected route helps identify common variation.
What did the reviewer concede?|The improvement could still be real.|The calculations contained a proven arithmetic error.|Construction did not affect any buses.|Previous records were unavailable.|She questioned the measured size, while allowing the possibility of improved service.
Which finding would most support the concern?|Ridership had fallen just as street closures started.|Riders bought tickets through a new app.|The bus depot opened earlier than the route.|The new buses have more seats.|The timing would link a depressed baseline to construction disruption.

toefl|C2|upper|catalogue-survivors|Survival and Selection
A historian inferred that a workshop mainly used walnut because most surviving furniture from it was walnut. Customs records made clear that the workshop imported several other woods. A conservator suggested that the surviving objects were a selective sample: walnut pieces were costly, so families might have chosen to repair them repeatedly rather than discard them. This did not prove that walnut had been rare. The argument was that the collection alone could not separate the original choice of material from what happened to pieces after they left the workshop.
What distinction does the conservator draw?|Production choices versus the survival of produced objects|Domestic supply versus the original owner of the workshop|Furniture repair versus furniture colour|Cataloguing dates versus import duties|The collection reflects both amounts originally produced and later survival.
Why does the passage mention the cost of walnut pieces?|To suggest why owners might preserve them preferentially|To estimate the import duty for walnut|To imply that every piece was made for one purchaser|To compare the workshop with a modern repair shop|Expensive furniture could be more likely to be repaired and kept.
What inference does the text explicitly resist?|That walnut must have been rare in the original output|That more than one type of wood was imported|That some pieces had been repaired|That the current collection contains walnut|The conservator's explanation does not demonstrate that walnut was originally uncommon.
What evidence would best address the original production mix?|Contemporary workshop sales records that list materials|A price list from a modern museum|A current list of furniture restorers|A map showing where descendants live|Sales records could describe pieces at production rather than after selective survival.
What can the predominance of walnut in the collection establish by itself?|The composition of the surviving sample|Which wood was most used in production|How often customs records were updated|The number of pieces sold in each decade|The sample supports a description of survivors but cannot distinguish production and survival.

toefl|C1|upper|wetland-season|Seasonal Wetlands
A survey compared insects in two restored wetlands. One was visited in early spring and the other late in summer. The team initially explained the difference in observed species by the different restoration methods. A colleague noted that water level and breeding season affected when some species could be seen. The revised plan was to visit both wetlands repeatedly through the year, record water levels, and keep observation time similar at each visit.
What initially prevented a confident comparison?|Different sites were observed in different seasons.|The sites contained exactly the same species.|The locations had already been restored identically.|The survey recorded water temperature every day.|Season differed alongside the restoration method.
Why record water levels?|To help interpret whether conditions affect which species are observed|To choose the name of each wetland|To replace every insect count with a depth reading|To estimate how many volunteers are required|Water level may change the detectability of species.
What advantage do repeated observations provide?|They allow comparison across shared periods.|They ensure that both wetlands will attract the same insects.|They make records of breeding seasons unnecessary.|They shorten every visit.|Repeated visits make the seasonal patterns comparable.
Which factor is held more consistent in the revised plan?|Observation time per visit|The amount of rain at both sites|The month in which each insect breeds|The restoration choices already made|The plan deliberately uses similar observation times.
What is the main idea of the passage?|Differences in survey conditions can be mistaken for effects of a treatment.|Wetland restoration only works in spring.|All seasonal surveys give inaccurate data.|Some insects are impossible to observe in summer.|The observed difference may reflect survey timing rather than restoration methods.

toefl|C2|upper|reassigned-metric|Two Meanings of Reach
An exhibition's online page recorded more unique visits after a redesign while the proportion of visitors who opened a full catalogue entry declined. The designer defined reach as the number of people who arrived at the page. An educator used the word reach for visitors who engaged with substantial material. Neither challenged the underlying figures. The project manager proposed reporting the total number of full entries opened as well as the proportion, since a lower share of a larger audience might correspond to either a higher or a lower number.
Why did the designer and educator appear to disagree?|They used the same word for different outcomes.|They used incompatible counting software.|They looked at different exhibition dates.|They disagreed over the size of the page audience.|Their definitions of reach refer to arrival and deeper engagement respectively.
What does the declining proportion establish?|A smaller share of visitors opened a full entry.|Fewer entries were opened in absolute terms.|The redesigned page had fewer visitors.|Visitors spent less time in every entry.|A proportion does not give the absolute number without its denominator.
Why report the total number of entries opened?|To see whether deeper visits increased in absolute terms|To estimate the catalogue's printing costs|To separate visitors by age group|To remove unique visits from all reports|The additional total answers a question that the share alone cannot settle.
What did the designer and educator both accept?|The reported measurements|A single definition of reach|That the project should end|That the audience was smaller|Their disagreement leaves the figures themselves intact.
Which pair of increases could coexist with a reduction in the reported proportion?|More arrivals and a smaller proportional increase in full-entry opens|More full-entry opens and fewer arrivals|Fewer arrivals and unchanged opens|No change in arrivals and more opens|A faster increase in arrivals than in opens lowers the share even as both counts rise.

cambridge|A1|foundation|lost-lunch-card|The Lunch Card
Rosa's lunch card is in her yellow coat, but she wears a blue coat to school. At lunchtime she tells Mr Lee. He says she can use a paper card today. At home Rosa takes the lunch card out of her yellow coat and puts it in her school bag, beside the notebook.
Which coat holds the lunch card at first?|The yellow one|The blue one|A red one|A green one|The story places it in the yellow coat.
What does Mr Lee let Rosa use for lunch?|A paper card|A notebook|His lunch bag|A yellow coat|He lets her use a paper card for that day.
When does Rosa find the original card?|At home after school|On her way to school|Before she tells Mr Lee|While she eats lunch|She takes it out of her coat at home.
Where does Rosa put the card for next time?|In her school bag|In Mr Lee's bag|In the blue coat|On the lunch table|The last sentence puts it beside the notebook in her bag.
Which sentence matches the story?|Rosa leaves the card in a coat she doesn't wear.|Rosa takes the yellow coat to school.|Mr Lee finds the card in the classroom.|The paper card is Rosa's original card.|Rosa wears the blue coat while the card stays in the yellow one.

cambridge|A1|foundation|red-bench|The Red Bench
Tess and Ben take a ball to the park. They agree to meet their mother at the red bench after the game. The ball rolls under a low bridge. Ben goes to fetch it, but he leaves his hat on the grass. Tess takes the hat to the red bench. Both children meet their mother there when the game is finished.
Where do the children plan to meet their mother?|At the red bench|Under the low bridge|On the grass|At the park door|They agree on the red bench before the game.
What rolls under the bridge?|The ball|The hat|The bench|A shoe|The ball rolls away while they are playing.
What does Ben leave on the grass?|His hat|The ball|His coat|A bag|The story specifies his hat.
Who brings the hat to the bench?|Tess|Ben|Their mother|A gardener|Tess picks it up and takes it to the bench.
When do they both meet their mother?|After the game|Before getting the ball|As they enter the park|While Ben is still under the bridge|The meeting happens once the game has ended.

cambridge|A2|foundation|market-box|The Market Box
The school's Friday market collected books for a club. Imani wrote “recipes” on one box and “stories” on another. Her father brought a book about birds. Because it did not belong in either box, Imani put it next to her chair and started a new “nature” box after lunch. A boy went home with the bird book. He left two books about trees in the nature box.
Why did Imani put the first nature book beside her chair?|It did not fit either of the existing categories.|The boxes were both too small for it.|Her father asked her to keep it.|It was damaged on the way to the market.|The first two boxes were labelled for different subjects.
Which book did Imani's father bring?|A book about birds|A recipe book|Two books about trees|A collection of stories|The passage names his book.
When did Imani start the new box?|After lunch|Before the market opened|While her father was writing labels|The following morning|She first set the book aside and started the box later.
What did the boy contribute?|Two books about trees|A box for recipes|Another bird book|A chair for the market|He left two tree books in the newly labelled box.
What was the purpose of the labels?|To group books by what they were about|To mark which books cost the most|To show who was allowed to take them|To keep all books from the same family together|The labels identify subjects.

cambridge|B1|foundation|railway-clock|A Clock for the Station
A group wanted to restore the old station clock. A retired worker remembered that it had often lost time, so she suggested putting it on display beside the ticket office and installing a separate reliable clock for passengers. At first the committee thought this would make the original clock less important. After hearing how station staff had reset it during quiet periods, they made that story part of the display.
Why did the former worker propose a second clock?|Passengers need a clock they can rely on.|The original did not belong to the station.|The old clock had already been sold.|Staff could not find the ticket office.|The original often showed the wrong time.
What worried the committee at first?|The original might seem less important.|The station would close for too long.|Volunteers could not agree where to park.|There would be no one to buy tickets.|The committee feared the new clock would diminish the old one.
What changed the committee's response?|It heard how past staff dealt with the clock's faults.|The former worker offered to pay for both clocks.|The station stopped opening to passengers.|A visitor repaired the clock in one evening.|Resetting the clock became part of the story they could tell.
What role does the original object have in the final plan?|It helps tell a story about work at the station.|It keeps exact time for departing trains.|It sets the time for the second clock.|It replaces the ticket office sign.|It is included in an explanatory display rather than relied upon for scheduling.
Which statement best describes the decision?|They kept the original's history and met passengers' practical needs separately.|They decided that visitors were interested only in modern objects.|They restored the original so that two clocks were unnecessary.|They cancelled the plans when the committee disagreed.|The proposal preserves both purposes using different clocks.

cambridge|C1|upper|surprise-credit|An Unexpected Credit
A composer licensed a recording for a student documentary. When the festival programme credited her as the film's composer, she asked for the wording to be changed. The student director pointed out that the music had been properly licensed and prominently attributed. The composer agreed on both points. She explained that the credit implied she had shaped the film's score, although the director had selected the recording and decided where it should be used.
What objection did the composer raise?|The credit suggested a role that she had not played.|The recording had been used without permission.|Her name did not appear anywhere.|The documentary's director had used no music.|She distinguishes a licensed recording from composing or shaping the score for this film.
Why did the student mention licensing and attribution?|He understood the problem as one of permission or recognition.|He was explaining why the music had to be deleted.|He wanted the composer to direct the documentary.|He had failed to read the festival programme.|The student points to authorisation and acknowledgment, both of which the composer accepts.
What had the director decided?|Where to place the recording in the film|Which instruments the composer had originally used|Whether to create a new studio|Which name the composer should adopt|The placement and selection of the recording were the director's choices.
Which revised wording best reflects her contribution?|Music includes a licensed recording by the composer.|Score composed for the film by the composer.|Original score designed jointly with the director.|Musical direction by the composer.|The recording was used with a licence and she did not design the film's score.
What broader point does the incident illustrate?|An accurate name can still be attached to a misleading description of a role.|Prominent credit always removes copyright concerns.|A director should write all music for a documentary.|Licences cannot cover existing recordings.|The attribution named the correct person but implied the wrong kind of work.

cambridge|C2|upper|evidence-index|An Index of Absences
A historian praised a digitisation project for making previously inaccessible correspondence searchable. Another welcomed the access but objected to a prominent dashboard showing that letters from factories were scarce. The dashboard counted only items for which an institution had supplied a subject label. The label “factory” was used by only a few institutions; others labelled the same kind of material by town or by sender. The historian's objection was not to counting labels, but to giving those counts a title that invited readers to treat them as counts of actual letters.
Why might the dashboard underestimate factory correspondence?|Institutions used different subject labels for comparable items.|Factory letters were all withheld from digitisation.|The dashboard had a display limit of one institution.|The historian could not search by town.|Comparable letters could lack the particular label counted by the dashboard.
What did the second historian welcome?|Better access to the source material|A single standard for every historic letter|The dashboard's broad title|An instruction to stop counting labels|The second historian welcomes access while challenging the interpretation of the dashboard.
What alteration most directly addresses the objection?|Label the figure as items carrying the factory tag.|Remove all town names from the underlying index.|Add factory letters without checking their content.|Make the dashboard harder to find.|A precise label would identify what is counted without suggesting complete coverage.
What assumption would be needed to infer that actual factory letters were rare?|That the tag consistently identifies such letters throughout the collection|That the dashboard can display numbers correctly|That all letters were filed by the same sender|That there were no letters from towns outside the region|A count of tags could stand for a count of letters only with sufficiently consistent tagging.
What is the passage's central distinction?|A measure may accurately report its defined category while misleading readers about a broader category.|Historical indexing is useful only for town names.|Public institutions never record an item's subject reliably.|Search tools reduce the need to understand archives.|The criticism concerns interpretation of the category rather than the arithmetic.

cambridge|C1|upper|unbuilt-annex|The Unbuilt Annex
A school voted to spend its building fund on an annex. The original estimate omitted the cost of changing a public path, so the council later offered an alternative on land already controlled by the school. It would have the same number of classrooms but no separate entrance. The campaign group initially rejected the alternative as a betrayal of the vote. One supporter observed that the campaign leaflet had stressed extra classrooms, while the consultation report had also promised independent access for evening classes. Depending on which document people remembered, they could disagree honestly about what the vote had settled.
Why did the council propose a different site?|The initial estimate had omitted a cost related to the original site.|The school wanted to reduce the number of classrooms.|The building fund was restricted to evening activities.|Parents asked for the public path to be widened.|Moving to school-controlled land avoids the omitted path change.
What would the alternative omit?|A separate entrance|Some classrooms|A school-owned site|The main budget contribution|The new site matches the classroom count but lacks independent access.
Why might two supporters read the same vote differently?|They could be relying on different statements about the project.|One of them might be unaware that an annex was proposed.|They could disagree on how many votes had been counted.|Their classrooms might be in different buildings.|The campaign leaflet and consultation report highlight different commitments.
Which statement captures the supporter's point?|Agreement on a broad goal can coexist with disagreement about specific promises.|Voters are never informed about building changes.|The consultation report contained no information about evening use.|One side must have invented its concerns.|Different source documents can support different reasonable interpretations.
What claim is the passage careful not to make?|That only one group's memory of the promises was genuine|That the alternative retained the number of classrooms|That the path change was not initially costed|That the campaign group refused the alternative at first|It explicitly allows an honest disagreement.

cambridge|C2|upper|fixed-attribution|The Joint Translation
Two translators produced a bilingual edition. One drafted the translations and the other revised wording in dialogue with her. A reviewer praised one translator's handling of an unusually abrupt sentence, taking a name on the edition's cover as proof of who had written it. The editors replied that the cover gave both translators credit for the book and no credit at sentence level. The reviewer conceded that personal attribution was uncertain but maintained that the sentence itself was effective.
Why did the editors object to the reviewer's attribution?|The cover did not identify who had shaped any individual sentence.|The person praised had never worked on the edition.|The sentence had been cut from the published book.|The cover named only the reviewer.|Book-level credit does not establish individual responsibility for a line.
What did the reviewer continue to defend?|The quality of the translated sentence|The certainty of the named translator's authorship|A rule against bilingual editions|The design of the cover|The reviewer withdrew certainty about attribution while retaining the critical judgment.
What does the account suggest about the production process?|The final wording could reflect both translators' work.|The reviser was prevented from commenting on wording.|All sentences were translated twice independently.|The two translators were credited on separate editions.|Drafting and revision took place in discussion.
Which restatement would address the editors' point without abandoning the review?|The edition is particularly effective in its treatment of the abrupt sentence.|Only the translator named first could have written the line.|The sentence is ineffective unless the drafter is known.|The cover provides definitive evidence of individual credit.|The new statement evaluates the translation without attributing a line to one person.
What distinction is most important?|Judging the result versus identifying an individual's contribution|Translating fiction versus translating factual material|Crediting the reviewer versus crediting the publisher|Naming a book versus identifying a language|One can assess effectiveness even when precise authorship within a collaboration is uncertain.
  `;
  for (const block of newReading.trim().split(/\n\s*\n/)) {
    const [header, body, ...rows] = block.trim().split('\n');
    const [exam,level,group,slug,title]=header.split('|');
    const material={title:same(title),body:same(body)};
    rows.forEach((row,index)=>{
      const [prompt,...data]=row.split('|');
      const reason=data.pop();
      const answer=(index+slug.length)%data.length;
      const options=data.slice(1);
      options.splice(answer,0,data[0]);
      const item={...choice(prompt,options,answer,same(reason)),topic:'reading',material,passageId:slug};
      const area=exam==='cambridge'?'reading':group==='upper'?'academic':'campus';
      registerSpecialist(item,exam,group,level,exam+'-256-'+slug+'-'+(index+1),area);
    });
  }

  const newCompletion = `
toefl|A2|foundation|completion
At reception, {show} the card with your name, then wait beside the window.|The verb means let the receptionist see it.
Please {return} the borrowed speaker to the office before the weekend.|The item must be given back.
Our class will {meet} near the station before walking to the museum.|The students will come together at the station.
The lamp doesn't work because the {battery} is empty.|A battery supplies power to the lamp.
The coat belongs to the girl who {left} just before lunch.|The completed action is in the past.
We need a clear {label} so nobody puts the water bottle in the wrong box.|A label identifies the item.
The shop on the corner sells a {range} of sizes, from very small to extra large.|A range is a set of different possibilities.
To save time, we {joined} the shorter line next to the window.|Joined means became part of the line.
The bus {driver} told us that the usual stop was closed for repairs.|Driver is the person operating the bus.
The west {entrance} is closed, so go through the door beside the office.|An entrance is a place to go in.
A spare key is kept in an {envelope} with the room number written on it.|An envelope can hold an item and be labelled on the outside.
If it is too windy, the coach will {cancel} the trip to the lake.|Cancel means decide the trip will not happen.
The corner shop is just {opposite} the school, on the other side of the road.|Opposite identifies a place across from another.
The school {library} lends books but closes early on Fridays.|A library is where books can be borrowed.
Put the dry towels in the empty {basket} beside the door.|A basket is the container for the towels.
The notice has a {picture} of the hall so visitors can recognise it from outside.|A picture shows what the building looks like.

toefl|C1|upper|completion
The analysis rested on the {assumption} that demand would remain stable throughout the winter.|An assumption is a premise taken as given.
The participants were randomly {assigned} to either the morning or evening group.|Assigned means allocated to a group.
A steady increase at every site would be less consistent with a {local} disturbance.|A local disturbance would affect one place rather than every site.
The sample was too small to support a firm {conclusion} about the treatment's effect.|A conclusion is a judgment drawn from the evidence.
The investigators checked whether the new instrument was {sensitive} enough to detect small changes.|Sensitivity is the ability to respond to small differences.
The paper presents two {competing} explanations that cannot both account for the same observation.|Competing accounts offer rival interpretations.
The field notes made it possible to {reconstruct} the order in which the events occurred.|Reconstruct means infer an earlier sequence from records.
The researchers added a second observer to check that the behaviour was being {classified} consistently.|Classified means assigned to categories.
The two estimates differ because they use non-identical {definitions} of what counts as a repair.|Definitions determine the scope of the measured category.
The old model was useful as an {approximation}, but ignored several smaller influences.|An approximation is a simplified estimate rather than an exact account.
The authors were unable to {isolate} the effect of temperature from changes in humidity.|To isolate an effect is to distinguish it from other influences.
The evidence was {consistent} with both explanations, so the researchers could not choose between them.|Consistent with means compatible with the observed evidence.
The results are {provisional} until independent researchers repeat the survey.|Provisional means subject to later confirmation or change.
The apparent increase could reflect greater {visibility} rather than a rise in population.|Visibility affects the chance of seeing what is already there.
No single measurement provided a {reliable} indicator of the entire system's condition.|Reliable means sufficiently trustworthy or consistent to use.
The reviewers found that the conclusion was supported only in a limited {context}.|Context refers to the circumstances in which the conclusion holds.

cambridge|A2|foundation|openGap
I left my keys ___ the table beside the front door.|on|On describes a position on the top surface.
There is a bus ___ the town centre every twenty minutes.|to|To introduces the destination.
If the first room is full, go one floor ___ and wait by the stairs. Use the opposite of down.|up|One floor up indicates a higher floor.
The boy went to the office to ask ___ his missing bag. Use a preposition meaning on the subject of.|about|Ask about means enquire about a topic.
The shop is closed ___ Sunday afternoons.|on|Use on with a named day and its part of the day.
The new pool is a long way ___ our school. Use the preposition that indicates separation.|from|A long way from expresses distance from a place.
There aren't ___ chairs left for us. Use the determiner that normally accompanies a negative sentence when the quantity is zero.|any|Any is conventional with a negative verb when referring to an unspecified quantity.
I know the green bag is ___ because its label shows my name. Use the possessive pronoun for I.|mine|Mine replaces my bag.
How ___ notebooks do we need for the group?|many|Notebooks is countable and plural.
You don't need to print the form. Just send it ___ email.|by/via|By email and via email both describe the sending method.
The small car belongs ___ my uncle.|to|Belong to identifies the owner.
Would you like ___ glass of water? Use the indefinite article.|a|Glass starts with a consonant sound and is singular.
This test is harder ___ the one we did yesterday.|than|Than introduces the item being compared.
Tess has lived in this town ___ 2019.|since|Since introduces a starting point.
We waited ___ half an hour before the room opened.|for|For introduces a length of time.
The bus reached the station ten minutes ___, before the shop had opened. Use the adverb that places the event before now.|ago|A duration followed by ago locates the event before the present time.

cambridge|C2|upper|formation
The authors treated the observed pattern as preliminary because it proved ___ when tested in another region. (REPRODUCE)|irreproducible|The negative adjective indicates it could not be reproduced in independent testing.
The manager had made a commitment that proved legally ___. (ENFORCE)|enforceable|The adjective means capable of being enforced.
After the finer detail was removed, the two proposed designs were virtually ___. (DISTINGUISH)|indistinguishable|The negative adjective means their remaining differences could not be told apart.
The writer's ___ of the rival view made it easier to refute than the argument its supporters had actually made. (REPRESENT)|misrepresentation|The sentence signals a distorted account of the rival case.
The new evidence was ___; it narrowed the possibilities without establishing a cause. (CONCLUDE)|inconclusive|The adjective describes evidence insufficient for a definite conclusion.
The amendment reduced official ___ in cases where the conditions were already prescribed. (DISCRETIONARY)|discretion|The noun describes officials' freedom to make a judgment.
The device was ___ cheap to install, but its maintenance costs were high. (COMPARE)|comparatively|An adverb of relative comparison modifies cheap.
The repair could not be interrupted without ___ the structural integrity of the roof. (COMPROMISE)|compromising|Without takes an -ing form here; the action would put the structure at risk.
The historic documents were unusually ___, each recording information from the same period. (CONSISTENCY)|consistent|The adjective means the accounts agree with each other.
The writer said the omission was ___ and that the missing line would be restored. (INTEND)|unintentional|The negative adjective indicates a mistake rather than a deliberate choice.
The board required a fresh ___ of whether the project remained commercially viable. (EVALUATE)|evaluation|The count noun names the appraisal requested.
The proposal offered only superficial savings and was therefore financially ___. (SUSTAIN)|unsustainable|The negative adjective describes a measure that cannot be maintained over time.
The exhibition deliberately left its most controversial claim open to ___. (INTERPRET)|interpretation|The noun names the activity of making sense of the claim.
His professional ___ depended on disclosing the source of the material. (CREDIBLE)|credibility|The noun refers to whether the person can be believed.
A second judge asked whether this was an ___ burden for such a minor breach. (PROPORTION)|disproportionate|The negative adjective indicates a burden excessive relative to the offence.
The details of the incident are ___, even though its long-term consequences remain disputed. (CONTROVERSY)|uncontroversial|The contrast separates facts that are not disputed from their contested consequences.
  `;
  for (const block of newCompletion.trim().split(/\n\s*\n/)) {
    const [header,...rows]=block.trim().split('\n');
    const [exam,level,group,area]=header.split('|');
    rows.forEach((row,index)=>{
      let [sentence,value,reason]=row.split('|');
      let instruction;
      if(exam==='toefl'){
        const word=sentence.match(/\{([a-z]+)\}/)[1];
        const shown=Math.ceil(word.length/2);
        sentence=sentence.replace('{'+word+'}',word.slice(0,shown)+'_'.repeat(word.length-shown));
        reason=value;
        value=word;
        instruction='Complete the word. Type the whole word.';
      } else {
        instruction=area==='formation'?'Change the word in capitals to fit the sentence.':'Complete the sentence with one word.';
      }
      const [answer,...alternatives]=value.split('/');
      const item=gap(instruction+'\n'+sentence,answer,reason,reason);
      if(alternatives.length) withAlternatives(item,alternatives);
      item.topic=area==='openGap'?'grammar':'vocabulary';
      registerSpecialist(item,exam,group,level,exam+'-256-'+group+'-gap-'+(index+1),area);
    });
  }

  const specialistTargets={ielts:30,toefl:42,cambridge:45};
  for(const [exam,banks] of Object.entries(targetBanks)){
    for(const [target,bank] of banks){
      const current=bank.filter(q=>!q.bridgeFrom).length;
      const needed=specialistTargets[exam]-current;
      if(!needed) continue;
      const goal=targets[exam].find(item=>item.id===target);
      const group=exam==='ielts' ? Number(target)>=8 ? 'upper' : Number(target)>=4.5 ? 'middle' : 'lower' :
        exam==='toefl' ? Number(target)>=5?'upper':'foundation' :
        ['advanced','proficiency'].includes(target)?'upper':'foundation';
      const base=goal.level || levels[Math.round((Number(target)-1)*5/8)];
      const rank=level=>Math.abs(levels.indexOf(level)-levels.indexOf(base));
      const pool=newSpecialists.get(exam+'/'+group);
      const remaining={};
      for(const type of Object.keys(limits)){
        remaining[type]=bank.filter(q=>q.bridgeFrom && category(q)===type).length;
      }
      const byType=Object.keys(limits).map(type=>orderByPassage(pool.filter(q=>category(q)===type)
        .sort((a,b)=>rank(a.level)-rank(b.level))).slice(0,remaining[type]));
      const replacements=[];
      while(replacements.length<needed && byType.some(queue=>queue.length)){
        for(const queue of byType) if(queue.length&&replacements.length<needed)replacements.push(queue.shift());
      }
      if(replacements.length!==needed) throw new Error('Incomplete specialist target: '+exam+' '+target+' '+replacements.length+'/'+needed);
      for(const source of replacements){
        const slot=bank.findLastIndex(q=>q.bridgeFrom&&category(q)===category(source));
        const assigned={ ...source,id:exam+'-specialist-'+target.replace('.','')+'-'+source.id,
          practiceBand:target,bandSource:source.id };
        bank[slot]=assigned;
        questions.push(assigned);
      }
    }
  }

  // Revise the visible prompt after the banks are assigned, keeping existing bridge IDs and answers.
  const formRevisions=[
    ['fill-english-present-simple-1', 'has / have / had', 'Use the present simple.', '使用一般现在时。'],
    ['fill-english-present-simple-5', 'lived / lives / live', 'Use the present simple.', '使用一般现在时。'],
    ['fill-english-present-simple-8', 'keep / kept / keeps', 'Use the present simple.', '使用一般现在时。'],
    ['english-practice-gap-a1-2', 'ate / eat / eats', 'Use the present simple.', 'Use the present simple.'],
    ['english-practice-gap-a1-5', 'lives / lived / live', 'Use the present simple.', 'Use the present simple.'],
    ['english-practice-gap-a1-7', 'bring / brings / brought', 'Use the present simple.', 'Use the present simple.'],
    ['english-practice-gap-a1-9', 'attended / attend / attends', 'Use the present simple.', 'Use the present simple.'],
    ['english-practice-gap-a1-12', 'waits / waited / wait', 'Use the present simple.', 'Use the present simple.'],
    ['english-practice-gap-a1-14', 'lead / led / leads', 'Use the present simple.', 'Use the present simple.'],
    ['english-practice-gap-a1-16', 'flies / fly / flew', 'Use the present simple.', 'Use the present simple.'],
    ['english-practice-gap-a1-18', 'shared / shares / share', 'Use the present simple.', 'Use the present simple.'],
    ['english-practice-gap-a1-22', 'sheep / sheeps / sheepes', 'Choose the correct plural.', 'Choose the correct plural.'],
    ['english-practice-gap-b1-12', 'costed / costs / cost', 'Use the usual past form in this second conditional.', 'Use the usual past form in this second conditional.'],
  ];
  const revisions=new Map(formRevisions.map(([id,forms,en,zh])=>[id,{forms,en,zh}]));
  for(const question of questions){
    const revision=revisions.get(question.id);
    if(!revision) continue;
    const {forms,en,zh}=revision;
    const sentence=prompt=>prompt.slice(prompt.indexOf('\n')+1).replace(/ \([^()]+\)$/u,'');
    question.prompt=bi(zh+'\n'+sentence(question.prompt.zh)+' ('+forms+')',
      en+'\n'+sentence(question.prompt.en)+' ('+forms+')');
  }

  globalThis.EachVeyaEnglishBanks = { balanced, category, ieltsBands, ieltsBandBanks, targets, targetBanks };

  globalThis.EachVeyaSchoolPractice = sets;
})();
