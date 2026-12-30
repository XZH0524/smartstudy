(function () {
  'use strict';
  const Core = globalThis.SmartStudyCore;
  const Learning = globalThis.SmartStudyLearning;
  const AI = globalThis.EachVeyaAi;
  const Science = globalThis.EachVeyaScience;
  const Coach = globalThis.EachVeyaCoach;
  const Lessons = globalThis.EachVeyaLessons;
  const Pilot = globalThis.EachVeyaPilot;

  const schoolPractice = globalThis.EachVeyaSchoolPractice;
  const QuestionVersions = globalThis.EachVeyaQuestionVersions;
  const focusSkills = globalThis.EachVeyaSkills?.skills;
  const StudyUI = globalThis.EachVeyaStudyUI;
  const Sound = globalThis.EachVeyaSound;
  const Backup = globalThis.EachVeyaBackup;
  const Account = globalThis.EachVeyaAccount;
  const data = globalThis.SmartStudyData;
  const main = document.getElementById('main');
  const soundButton = document.getElementById('sound-toggle');

  // Reading history with an incomplete bank can drop otherwise valid answers.
  const completeBank = data?.subjects?.length && data.subjects.every(({ id, available }) => {
    if (!available) return true;
    const practice = data.questions.filter(question =>
      question.subject === id && !question.retired && !question.diagnosticOnly && !question.focusOnly);
    const fillCount = practice.filter(question => question.fields).length;
    return fillCount >= 100 && practice.length - fillCount >= 400;
  });
  const workshopSubjects = new Set(data?.questions?.filter(question => !question.retired && question.purpose === 'followup').map(question => question.subject));
  const completeWorkshops = typeof Lessons?.roundIds === 'function' && data?.subjects?.every(({ id, available }) =>
    !available || (Lessons.workshops?.[id] && Lessons.starterPairs?.[id]?.length === 2 && workshopSubjects.has(id)));
  const availableQuestions = new Set(data?.questions?.filter(question => !question.retired).map(question => question.id));
  const completePilots = typeof Pilot?.stepResults === 'function' && data?.subjects?.every(({ id, available }) =>
    !available || Pilot.routes[id]?.stages.every(stage => stage.items.every(item => availableQuestions.has(item.questionId))));
  if (!globalThis.EachVeyaVisuals || !globalThis.EachVeyaMathUnits || !globalThis.EachVeyaKnowledge || !Learning?.pointStats || !completeBank || !completeWorkshops || !completePilots || QuestionVersions?.version !== 7
    || Core?.VERSION !== 10 || !Core?.equationStructure || !Core?.readingPassage || !Coach?.changeTaskDate
    || !StudyUI?.hasDialogue || !AI?.ROUND_FORMATS || [Learning, Science, focusSkills, Backup, schoolPractice].some(component => !component)) {
    document.getElementById('language').disabled = true;
    main.innerHTML = `<section class="panel configuration" role="alert">
      <h1>练习页面未加载完整</h1>
      <p>请刷新后重试。此浏览器中的学习记录已保留。</p>
      <p lang="en">Practice could not finish loading. Reload to try again. Your study history is still saved in this browser.</p>
      <button id="startup-reload" type="button" class="button">重新加载 · Reload</button>
    </section>`;
    document.getElementById('startup-reload').addEventListener('click', () => location.reload());
    return;
  }

  const { subjects, topics, topicsBySubject, levels, skills, curricula, questions: bank } = data;
  const brandName = 'EachVeya';
  const localPreview = location.protocol === 'file:' || ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
  const currentUrl = new URL(location.href);
  const testing = localPreview && currentUrl.searchParams.get('test') === '1';
  if (!localPreview && currentUrl.searchParams.has('test')) {
    currentUrl.searchParams.delete('test');
    currentUrl.hash = 'home';
    history.replaceState(history.state, '', currentUrl);
  }
  const accountEnabled = Boolean(Account?.enabled && !testing);
  // The original keys also hold the records created before the rename.
  const storagePrefix = testing ? 'smart-study.tests' : 'smart-study';
  const LEGACY_STORAGE_KEYS = [9, 8, 7, 6, 5, 4, 3, 2, 1].map(version => `${storagePrefix}.v${version}`);
  const STORAGE_KEY = `${storagePrefix}.v${Core.VERSION}`;
  const Art = globalThis.EachVeyaVisuals;
  const renderWords = globalThis.EachVeyaWords?.setup(main, storagePrefix + '.words.v1', escapeHtml, Core.localDate,()=>account?.space||null);
  const copy = {
    'english-exams':['英语国际课程','International English courses'],
    words: ['背单词','Vocabulary'],
    pickHint: ['选一科，系统自动组题','Choose a subject for a mixed round'],
    seeRecords: ['查看记录','View progress'], manageLocal: ['管理本机数据','Manage local data'],
    subjectRecords: ['各科表现','By subject'], expandHint: ['展开查看知识点','Expand for topic details'],
    reviewDetails: ['查看作答与解析','Review answer and explanation'],
    stepNo: ['第 {n} 步','Step {n}'], typeNumber: ['填数字','Number'], typeWord: ['输入答案','Your answer'],
    isolateTerm: ['移去常数项','Isolate the x term'], solveValue: ['求出 x','Solve for x'],
    equationTitle: ['解方程','Solve the equation'], practiceExtras: ['起点测试、典型题和专项练习','Placement check, examples and targeted practice'],
    whySet: ['为什么这样选题？','How are questions selected?'], detailRecord: ['查看近期表现','See recent results'],
    todaySet: ['{subject} · {topic}', '{subject} · {topic}'], goalProgress:['今日进度','Today’s progress'],
    viewPlan:['看计划','My plan'], goalLeft:['还差 {n} 题','{n} to go'], goalDone:['今日目标已完成','Goal reached'],
    chooseMore:['按自己的节奏，想练时再来。','Come back whenever you feel ready.'],
    resumeSubject:['继续学{subject}','Continue {subject}'], startTask:['开始任务','Start task'],
    practiceTime:['本轮 {n} 题，自动调整难度。','{n} questions. Difficulty adapts as you practise.'],
    ...StudyUI.copy,
    stepRetry: ['这一步需要再算', 'Recheck this step'],
    answerSound: ['作答音效', 'Answer sounds'],
    answerSoundOn: ['音效已开启', 'Answer sounds on'],
    answerSoundOff: ['音效已关闭', 'Answer sounds off'],
    home: ['学习主页', 'Overview'], practice: ['开始练习', 'Practice'], mistakes: ['错题复习', 'Mistakes'], records: ['学习记录', 'Progress'],
    skip: ['跳至主要内容', 'Skip to main content'], navigation: ['主导航', 'Main navigation'], language: ['界面语言', 'Interface language'],
    brand: [`${brandName} 学验共途`, brandName],
    metaDescription: [`${brandName} 学验共途为中学生提供英语、数学、物理、化学和生物练习，以及分步解析和间隔复习。`,
      `${brandName} offers English, mathematics, physics, chemistry and biology practice for secondary school students, with explanations and spaced review.`],
    local: ['学习记录保存在此浏览器', 'Study data stays in this browser'],
    disciplines: ['英语、数学与科学', 'English, mathematics & science'],
    welcomeSub: ['面向全球中学生的练习平台，涵盖英语、数学、物理、化学与生物。', 'English and mathematics practice for secondary school students, alongside physics, chemistry and biology.'],
    adaptivePractice: ['按答题表现自动选题', 'Adaptive practice'],
    extraPractice: ['本轮优先巩固', 'Extra practice this round'],
    adaptiveRule: ['每个知识点看最近 10 道不同题的首次作答。同篇阅读只计一次。至少做过 3 道、正确率低于 80% 时，优先多练。', 'We use first attempts on up to 10 distinct questions per skill, counting each passage once. Skills below 80% after at least 3 attempts get extra practice.'],
    point: ['细分知识点', 'Specific skill'], mixPoints: ['自动搭配', 'Automatic mix'],
    workspace: ['练习概览', 'Practice overview'], heroTitle: ['从哪一科开始？', 'Which subject would you like to try?'],
    heroText: ['选好方向和题量，先测评，再按表现调整难度。', 'Choose a track and length. Difficulty adapts after your initial check.'],
    chooseSubject: ['选择科目', 'Choose a subject'],
    resume: ['继续上次练习', 'Continue practice'], answered: ['累计作答', 'Answers submitted'], accuracy: ['作答正确率', 'Answer accuracy'],
    pending: ['待复习错题', 'Mistakes to revisit'], questionsUnit: ['题', 'questions'], noData: ['暂无数据', 'No data yet'], subjects: ['选择你的科目', 'Choose your subject'],
    available: ['{n} 个科目可练习', '{n} subjects ready to explore'], questionBank: ['{n} 道练习题', '{n} practice questions'], coverage: ['累计作答 {n} 次', '{n} answers submitted'],
    start: ['开始练习', 'Start practice'], lastWeek: ['最近 7 天', 'The last 7 days'], activity: ['每日作答', 'Daily answers'],
    setupTitle:['开始练习','Start practising'],setupSub:['选好方向和题量，系统会自动搭配知识点和题型。','Choose a track and length. We mix the skills and formats.'],
    autoCheck:['当前方向首次做混合测评。最后一题提交后点「查看结果」，下一组自动进入练习。','Start with a mixed check. Select See results after the last answer to move on to practice.'],
    autoNext:['优先练习薄弱项，穿插已熟悉的内容。','Practise weaker areas more often, with some familiar material mixed in.'],
    roundSkills:['近期各项正确率','Recent accuracy by skill'],fewAnswers:['样本少','Limited data'],moreNext:['加强练习','Extra practice'],
    sampleRule:['各项取最近 12 道不同题的首次作答。至少两题才调整比例，使用提示会影响推荐。','First attempts on up to 12 distinct items per skill. We adjust after at least two answers and account for hints.'],
    settings: ['练习设置', 'Practice settings'], subject: ['科目', 'Subject'], topic: ['知识点', 'Topic'],
    allTopics: ['所有知识点', 'All topics'], autoLevel: ['按知识点推荐', 'Recommended by topic'],
    count: ['题目数量', 'Number of questions'],
    questionCount: ['{n} 题', '{n} questions'], allQuestions: ['全部匹配题目', 'All matching questions'],
    setupInfo: ['当前匹配 {n} 道，本次练习 {count} 道。优先安排新题。', '{n} questions match. This set includes {count}, with untried questions and varied tasks first.'],

    scienceScope: ['课程范围', 'Curriculum scope'], generalScience: ['通用科学', 'General science'],
    scopePlanned: ['{course} 专项课程映射待审核。请选择通用科学使用现有题目。', '{course} curriculum mapping is awaiting review. Select General science to use the current bank.'],
    sciencePlacementInfo: ['三个核心知识点各两题，共 {n} 道。其他知识点会根据后续练习积累证据。', 'Two questions on each of three core topics, {n} in total. Other topics build evidence through practice.'],
    scienceBank: ['从题库组题', 'Build a set from the question bank'],
    scienceAi: ['AI 从已校验题库选题', 'AI selects from validated bank questions'],
    scienceAiMode: ['AI 题库选题', 'AI-selected bank questions'],
    scienceAiPreview: ['模拟 AI 题库选题', 'Simulated AI bank selection'],
    scienceAiOffline: ['按当前知识点和等级，从现有题库组题。', 'Select existing questions for this topic and level.'],
    scienceBankOnly: ['本页提供题库组题。', 'This page offers sets from the question bank.'],
    scienceAiScope: ['测试服务用模拟 AI 从现有题库选题。', 'The test service simulates AI selection from the existing bank.'],
    scienceAiOnlineScope: ['AI 按薄弱点从现有题库选题。', 'AI selects existing questions based on the requested weakness.'],
    chooseScienceTopic: ['暂无适配当前程度的专项题。', 'No targeted set is available at this level.'],
    scienceEvidence: ['科学升阶需要多道独立练习及跨日新题复测。', 'Science levels advance with several independent answers and a fresh check on a later day.'],
    scienceRetained: ['已通过 {level} 跨日复测', 'Passed a later-day check at {level}'],
    scienceUnverified: ['尚未测评掌握等级', 'Mastery level not yet assessed'],
    curriculumPlan: ['课程体系规划', 'Curriculum plans'],
    curriculumStatus: ['第一版提供通用数学练习，以下课程专项题库待开发。', 'This release offers general mathematics. Curriculum-specific question banks are planned.'],
    diagnosticMode: ['起点测试', 'Placement check'],
    mathDiagnosticInfo: ['10 道题覆盖五个领域，帮你分别找到练习起点。', 'Try 10 questions across five domains to find a starting point for each one.'],
    englishDiagnosticInfo: ['12 道词汇、语法和阅读选择题，推荐 A1–B2 的练习起点。', 'Try 12 vocabulary, grammar and reading questions for an A1–B2 practice starting point.'],
    diagnosticReadyMath: ['已有各领域的起点推荐，之后的练习会继续调整。', 'You have starting recommendations by domain. Practice helps refine them.'],
    diagnosticReadyEnglish: ['起点测试建议从 {level} 开始，后续按答题表现调整。', 'Your starting point is {level}. It adapts as you practise.'],
    startDiagnostic: ['开始起点测试', 'Start placement check'], retakeDiagnostic: ['重做起点测试', 'Retake placement check'],

    findStart: ['帮我找起点 · {n} 题', 'Find my starting level · {n} questions'],
    compareLevels: ['看典型题，比较 {first} 和 {second}', 'Compare {first} and {second} examples'],
    tryExamples: ['试做这两道题', 'Try both examples'],
    schoolSets: ['典型题组', 'Practice sets'],
    schoolCloze: ['完形填空', 'Cloze'],
    schoolRead: ['阅读理解', 'Reading comprehension'],
    schoolGrammar: ['语篇填空', 'Passage gap-fill'],
    schoolCalculate: ['材料与计算', 'Data and calculations'],
    schoolMaterial: ['查看材料', 'View the shared material'],
    schoolReviewed: ['已复核典型题', 'Reviewed school-style question'],
    starterResult: ['典型题热身', 'Level examples'],
    recommendedSet: ['按推荐练 5 题', 'Practise 5 at my suggested levels'],
    defaultTrial: ['自动 · 先试 {level}', 'Automatic · start at {level}'],
    diagnosticSubmitted: ['答案已提交。完成起点测试后可查看解析。', 'Answer submitted. You can review the explanations after the placement check.'],
    diagnosticFinished: ['起点测试完成', 'Placement check complete'],
    diagnosticComplete: ['推荐的练习起点', 'Recommended starting levels'],
    diagnosticCaution: ['结果仅用于选择练习起点。', 'These results suggest practice starting points.'],
    cefrScope: ['CEFR 等级用于标注练习难度。起点测试根据答题情况调整难度，结果仅供选择练习起点，不代表正式认证。', 'CEFR levels label practice difficulty. This is a practice recommendation, not a certified CEFR result.'],
    cefrTrack: ['通用英语（CEFR）', 'General English (CEFR)'], ieltsTrack: ['雅思备考', 'IELTS preparation'],
    ieltsTarget: ['雅思目标分数', 'IELTS target band'], noTarget: ['暂不设置', 'No target set'],
    toeflTrack: ['托福备考', 'TOEFL preparation'], cambridgeTrack: ['剑桥英语', 'Cambridge English'],
    examSets: ['包含专项题和通用英语衔接题。A1–C2 为本站练习难度。', 'Includes exam-style and general English bridge practice. A1–C2 are EachVeya practice levels.'],
    cefrSets: ['CEFR A1–C2 · 题目标注为参考难度', 'CEFR A1–C2 · Estimated text levels'],
    ieltsStatus: ['目标分数仅用于计划，练习结果不换算雅思分数。', 'Your target is for planning only. Practice results do not predict an IELTS band.'],
    recommendation: ['推荐练习', 'Suggested practice'], englishWeakness: ['近 14 天有 {n} 道待复习错题', '{n} unresolved mistakes from the last 14 days'],
    practiceTopic: ['练这个知识点', 'Practise this topic'], recordTitle: ['学习记录', 'Learning progress'],
    recordSubtitle: ['按知识点查看练习起点、作答表现和最近两周的记录。', 'See practice levels, answers and the last two weeks of activity by topic.'],
    evidenceNote: ['数学练习推荐每次最多调整一级。通常根据 5 道不同题判断。L2 代数会核对三种方程结构。', 'Maths recommendations change by at most one level. Most topics use five distinct questions. L2 algebra checks three equation structures.'],
    equationEvidence: ['已独立答对 {independent}/{total} 类方程。升到 L3 需分别解对普通两步方程、带除法的方程和带括号的方程。', 'You solved {independent}/{total} equation types without hints. To reach L3, solve a two-step equation, an equation with division, and one with brackets.'],
    readingEvidence: ['当前等级已积累 {n}/{total} 篇阅读样本。同一篇的首次作答用于推荐。', '{n}/{total} reading passages assessed at this level. Only the first answer per passage informs the recommendation.'],
    starting: ['练习起点 {level}', 'Starting level {level}'], diagnostic: ['起点测试推荐 {level}', 'Placement check suggests {level}'],
    practiceLevel: ['练习推荐 {level}', 'Practice recommendation {level}'],
    evidenceProgress: ['当前等级已积累 {n}/{total} 道有效练习题', '{n}/{total} eligible practice questions at this level'],
    batchEvidence: ['最近一组 {level} 证据中有 {correct}/{total} 题正确，其中 {independent} 题独立答对。', 'In the latest {level} sample, {correct}/{total} were correct, including {independent} without hints.'],
    recordTotals: ['累计作答 {total} 次，答对 {correct} 次', '{correct} correct out of {total} submitted'], recordEmpty: ['还没开始', 'Not started yet'],
    recentPeriod: ['最近 7 天', 'Last 7 days'], earlierPeriod: ['此前 7 天', 'Prior 7 days'],
    correctFraction: ['答对 {correct}/{total}', '{correct}/{total} correct'],
    singleEnglish: ['起点测试建议从 {level} 开始', 'The placement check suggests starting at {level}'],

    targetSummary: ['雅思自选目标 {band}', 'Selected IELTS target {band}'],
    showHint: ['查看提示', 'Show hint'], hint: ['提示', 'Hint'],
    hintUsed: ['本题用了提示', 'Hint used'],
    emptyMatch: ['这个组合暂无题目，请更换题型或知识点。', 'No matches. Try another format or topic.'],
    unfinished: ['你有一次尚未完成的练习。', 'You have an unfinished practice.'], progressLabel: ['{subject} · 已提交 {done}/{total} 题', '{subject} · {done}/{total} submitted'],
    progress: ['第 {current} / {total} 题', 'Question {current} of {total}'], reviewMode: ['错题复习', 'Mistake review'], practiceMode: ['自主练习', 'Independent practice'],
    selectHint: ['选择一个答案，然后提交。', 'Choose one answer, then submit.'], submit: ['提交答案', 'Submit answer'], next: ['下一题', 'Next question'], finish: ['查看结果', 'See results'],
    correct: ['答对了！', 'That’s correct!'], incorrect: ['这题答错了。', 'That’s incorrect.'], explanation: ['答案解析', 'Explanation'],
    rightAnswer: ['正确答案为 {answer}', 'The correct answer is {answer}'], yourAnswer: ['你的答案为 {answer}', 'Your answer was {answer}'],
    exit: ['返回主页', 'Back to overview'],
    mistakesTitle: ['把错题，变成收获。', 'Turn mistakes into progress.'], mistakesSub: ['答错的题会留在这里，再次答对后自动移出。', 'Incorrect answers stay here until you answer them correctly in another practice.'],
    allSubjects: ['全部科目', 'All subjects'], reviewSubject: ['复习{subject}错题（{n}）', 'Review {subject} ({n})'],
    emptyTitle: ['这里还没有待复习的题目。', 'No mistakes to revisit here.'], emptyText: ['完成一些练习后，答错的题会自动收集到这里。', 'Try a practice. Any incorrect answers will be collected here for you.'],
    wrongCount: ['累计答错 {n} 次', 'Answered incorrectly {n} times'], reviewOne: ['再练此题', 'Try this question'],
    result: ['作答结果', 'Results'], complete: ['练习完成！', 'Practice complete!'],
    resultEmpty: ['完成一组练习后，就能在这里查看结果。', 'Complete a practice set to see your results here.'],
    resultSub: ['本次答对 {correct}/{total} 题。', 'You answered {correct} of {total} questions correctly.'],
    roundAccuracy: ['本次正确率', 'Accuracy'], newPractice: ['再来一组', 'Another practice'], reviewWrong: ['复习本次错题', 'Revisit these mistakes'],
    answerDetails: ['回看本次作答', 'Review your answers'], clearData: ['清除学习记录', 'Clear study history'], cancel: ['取消', 'Cancel'], clear: ['清除记录', 'Clear history'],
    clearTitle: ['清除当前学习记录？', 'Clear current study history?'], clearText: ['将清除新版作答记录、错题、未完成的练习和设置。升级前的备份保留在浏览器中。', 'This deletes the new version’s answers, mistakes, unfinished practice and settings. The pre-upgrade backup stays in this browser.'],
    replaceTitle: ['开始一组新练习？', 'Start a new practice?'], replaceText: ['当前练习将结束。已经提交的答案仍计入学习记录。', 'The current practice will end. Submitted answers remain in your study history.'],
    continue: ['开始新练习', 'Start new practice'], storageUnavailable: ['浏览器无法保存记录。你仍可练习，但关闭或刷新页面后，本次记录可能丢失。请在普通浏览模式下打开。', 'This browser cannot save your progress. You can practise, but this session may be lost after closing or refreshing. Try a normal browsing window.'],
    storageDamaged: ['学习记录无法读取。浏览器里的原记录已保留，本次作答暂时无法保存。', 'Saved study data could not be read. The existing record is kept, and answers in this session cannot be saved.'],
    storagePendingCatalog: ['部分学习记录待恢复。你可以继续练习，导出会包含暂存记录。加载对应题库并刷新后可恢复。', 'Some saved records are waiting to be restored. You can keep practising, and exports include the saved records. Reload with the matching bank to restore them.'],
    archivedQuestion: ['已归档的题目 · 按原题评分', 'Archived question · Original scoring'],
    archivedAnswers: ['回看已归档题目的作答', 'Review answers to archived questions'],
    noMatch: ['当前条件没有题目，请调整设置。', 'No questions match. Please adjust the settings.'], changed: ['另一窗口已更新学习记录，页面已同步。', 'Study history changed in another window. This page is now up to date.'],
    error: ['操作未完成，请重新选择练习后再试。', 'The action could not be completed. Please choose a practice and try again.'], today: ['今天', 'Today'],
    aiTitle: ['AI 出题', 'AI practice'],
    aiScope: ['一元一次方程 L1–L3，每组 3 题。', 'Three linear equations per set at L1–L3.'],
    aiFormat: ['题型', 'Question format'],
    aiMixed: ['混合题型', 'Mixed formats'],
    aiChoice: ['选择题', 'Multiple choice'],
    aiFill: ['填空题', 'Fill in the blank'],
    aiCalculation: ['计算题', 'Two-step calculation'],
    aiSample: ['用程序模板试做 3 题', 'Try 3 template questions'],
    aiSampleMode: ['程序模板练习', 'Template practice'],
    aiSampleFailed: ['试做暂时无法开始，请稍后再试。', 'The sample could not start. Please try again later.'],
    numericHelp: ['可以填整数、小数或分数。', 'Enter a whole number, decimal or fraction, such as −3, 3.0 or 6/2.'],
    textFillHelp: ['按题目要求输入英语单词或短语。', 'Enter an English word or phrase as directed.'],
    textFillLabel: ['在此填空', 'Fill in the blank'],
    textFillInvalid: ['请在空格中填入英语单词或短语。', 'Fill in the blank with an English word or phrase.'],
    numericInvalid: ['请在每个空格填入有效数字。分数的分母不能为 0。', 'Enter a valid number in each field. A fraction must have a nonzero denominator.'],
    numericMarkCorrect: ['这一步正确', 'Correct'],
    numericMarkExpected: ['这一步应填 {value}', 'Expected {value}'],
    aiStart: ['生成 {level} 练习', 'Generate {level} practice'],
    aiGenerated: ['AI 生成 · 已验算', 'AI-generated · Answer checked'],
    aiOffline: ['AI 出题服务待启用。', 'AI generation has yet to be activated.'],
    aiOnline: ['到 EachVeya 在线版使用 AI 出题', 'Use AI practice on the EachVeya website'],
    aiSelection: ['代数出题适用于「代数」或「所有知识点」。', 'Algebra generation is available for Algebra or All topics.'],
    aiUnsupportedLevel: ['当前等级是 {level}。AI 代数出题只支持 L1–L3，你可以继续练习 {level} 题库题。', 'Your current level is {level}. AI algebra supports L1–L3. You can practise {level} questions from the bank.'],
    aiLoading: ['正在生成和验算题目…', 'Generating and checking questions…'],
    aiLimit: ['AI 出题额度已用完。你仍可做题库练习。', 'The AI allowance has been used. Bank questions are still available.'],
    aiInvalid: ['本组题未通过验算或与旧题重复。请再试一次。', 'This set failed verification or repeated a previous question. Please try again.'],
    aiFailure: ['暂时无法生成题目。请稍后重试，或开始题库练习。', 'Questions could not be generated. Try again later or practise from the question bank.'],
    account: ['账号', 'Account'], accountLogin: ['登录测试账号', 'Sign in to a test account'],
    accountSubtitle: ['本机版只使用演示账号。请在 Mac 的终端启动窗口查看测试验证码。', 'Use a demo account in this local preview. Find the test code in the Mac Terminal window that started it.'],
    accountContact: ['演示手机号或邮箱', 'Demo phone number or email'], accountInvite: ['首次登录用邀请码，已注册可留空', 'Invitation code for first sign-in. Leave blank if already registered.'],
    accountDemoPhone: ['用演示手机号', 'Use demo phone number'], accountDemoEmail: ['用演示邮箱', 'Use demo email'],
    accountDemoHelp: ['演示手机号为 {phone}，终端会显示验证码。本机版没有接入短信或邮件服务。', 'The demo number is {phone}. The code appears in Terminal. SMS and email delivery are disabled in this preview.'],
    accountDemoRequired: ['这个号码或邮箱无法在本机版使用。请点「用演示手机号」或「用演示邮箱」。', 'This phone number or email cannot be used in the local preview. Choose “Use demo phone number” or “Use demo email”.'],
    accountSend: ['获取测试验证码', 'Get test code'], accountCode: ['六位验证码', 'Six-digit code'],
    accountVerify: ['验证并登录', 'Verify and sign in'], accountRestart: ['重新获取验证码', 'Request another code'],
    accountSent: ['请在终端查看六位验证码。如果没出现，请点「重新获取验证码」，检查演示账号和邀请码。首次登录需要一张未使用的邀请码。', 'Look in Terminal for the six-digit code. If none appears, request another code and check the demo account and invitation. First sign-in requires an unused invitation.'],
    needDigits:['请只填终端里「登录验证码」旁的 6 位数字。含字母的长串是邀请码，不能填在这里。','Use only the six digits beside the login code in Terminal. Do not paste an invitation.'],
    demoBlocked:['该演示账号暂不可用，请更换账号。','This demo account is unavailable. Choose another.'],
    newCodeReady:['已重新生成，请用终端里的最新六位数字。','Use the latest six digits in Terminal.'],
    accountInvalidCode: ['验证码有误、已过期或已用过。请检查终端里的六位码，或重新获取。', 'The code is incorrect, expired, or already used. Check the six-digit code in Terminal or request another one.'],
    accountConnection: ['暂时无法连接本机测试服务。请确认终端启动窗口还开着，再重试。', 'The local test server could not be reached. Keep its Terminal window open and try again.'],
    accountFailed: ['无法完成操作。请检查测试凭证、邀请码或验证码。', 'The action could not be completed. Check the test identity, invitation or code.'],
    accountRate: ['尝试次数过多，请稍后再试。', 'Too many attempts. Try again later.'],
    draftIsolated:['暂存记录无法合并，已在此标签页单独保留。当前显示服务器记录。','A pending copy could not be merged. It is isolated in this tab. Showing server records.'],
    draftUnavailable:['本页无法暂存。同步成功前请勿刷新或关闭页面。','This tab cannot store pending practice. Keep it open until sync succeeds.'],
    sessionEnded:['登录已过期或已在其他页面切换。请重新登录原账号，恢复此标签页暂存的作答。','Session ended or switched. Sign back in to the original account to recover practice saved in this tab.'],
    accountLoadFailed: ['暂时无法恢复登录状态，可继续练习或重试。', 'Sign-in state could not be restored. You can keep practising or retry.'],
    accountSignout: ['退出账号', 'Sign out'], accountFree: ['免费版', 'Free'], accountPlus: ['升级版试用', 'Plus trial'],
    accountHelp: ['同步成功后，换设备也能继续未完成的练习。已提交答案、提示和题目位置会同步。尚未提交的输入留在当前页面。', 'After syncing, you can resume an unfinished set on another device. Submitted answers, hints and your position sync. Unsubmitted input stays on this page.'],
    accountGuestTitle: ['带入游客作答', 'Bring over guest answers'],
    accountGuestAvailable: ['当前浏览器有 {n} 次游客作答。确认后可把作答和已完成的练习复制到这个账号，游客记录仍保留。', 'This browser has {n} guest answers. Confirm to copy the answers and completed sets into this account. The guest copy stays in the browser.'],
    accountGuestEmpty: ['这个网址在当前浏览器里没有游客作答。', 'No guest answers are saved for this address in this browser.'],
    accountGuestUnavailable: ['暂时无法读取此浏览器里的游客记录。', 'Guest records in this browser could not be read.'],
    accountGuestBackup: ['记录在原网址或其他浏览器？先在那里从「学习记录」导出备份，再在这里导入。', 'Are your answers on the original site or in another browser? Export a backup from Learning Records there, then import it here.'],
    accountGuestBackupLink: ['打开备份与迁移', 'Open backup and migration'],
    accountGuestConfirm: ['把 {n} 次游客作答带入当前账号？', 'Bring {n} guest answers into this account?'],
    accountGuestConfirmInfo: ['请确认这是你自己的记录。系统会合并错题和作答，跳过重复记录，并沿用当前账号的计划和设置。', 'Confirm that these records are yours. The app merges answers and mistakes, skips duplicates, and keeps this account’s plan and settings.'],
    accountGuestAction: ['复制到当前账号', 'Copy to this account'],
    accountGuestBusy: ['正在导入游客作答…', 'Importing guest answers…'],
    accountGuestDone: ['已导入 {n} 次新作答，可以到学习记录查看。', 'Imported {n} new answers. View them in Learning Records.'],
    accountGuestAlready: ['这些作答已在当前账号中。', 'These answers are already in this account.'],
    accountGuestError: ['导入结果暂时无法确认。原游客记录仍在，可以重试。', 'The import could not be confirmed. The guest records are still available. You can retry.'],
    accountGuestConflict: ['有一组练习与账号里的记录冲突。账号和游客记录均已保留。', 'One practice set conflicts with records in this account. Both copies were kept.'],
    accountSync: ['刷新或重试同步', 'Refresh or retry sync'], accountSyncing: ['正在同步…', 'Syncing…'], accountSaved: ['已同步到本机测试后台', 'Synced to the local test server'],
    spaceProblem:['资料或背词进度未同步。请保持页面打开，在账号页重试或处理冲突。','Profile or vocabulary not synced. Keep this page open and retry or resolve conflicts under Account.'],
    accountUnsaved: ['部分改动尚未同步。请重试，或先导出备份。', 'Some changes have not synced. Retry or export a backup first.'],
    accountStale: ['其他会话已更新设置。作答已合并，请检查计划和偏好。', 'Another session changed the settings. Answers were merged. Check your plan and preferences.'],
    accountLocal: ['测试账号 · {tier}', 'Test account · {tier}'],
    accountImport: ['合并到测试账号？', 'Merge into the test account?'],
    accountImportInfo: ['这份备份的有效记录会存入本机测试后台。请只导入允许在本机试用的数据。', 'Valid records from this backup will be stored in the local test server. Import only data you may use here.'],
    accountImportDone: ['已合并 {n} 次新作答。请查看账号页的同步状态。', 'Merged {n} new answers. Check sync status on the Account page.'],
    accountSignoutUnsaved: ['同步失败，退出会丢失本页尚未保存的改动。', 'Sync failed. Signing out will discard unsaved changes on this page.'],
    accountReportSent: ['问题已发送到本机管理后台。', 'The issue was sent to the local admin portal.'],
    accountReportFailed: ['问题清单已保存在学习记录中，暂时无法发送到后台。', 'The issue is saved in your learning records. The admin portal could not be reached.'],
    aiPreview: ['本机模拟出题，每组 3 道 L1–L3 一元一次方程。题目会自动验算。', 'Local simulation for three L1–L3 linear equations, checked automatically.'],
    aiMember: ['登录测试账号即可体验模拟出题。', 'Sign in with a test account to try simulated AI practice.'],
    aiPlusOnly: ['当前账号可体验基础代数出题。科学组题与按错因出题需要升级版测试权限。', 'This account can try basic algebra generation. Science and mistake-based generation require a Plus trial.'],
    aiPreviewAllowance: ['模拟生成上限为每天 {daily} 组、每月 {monthly} 组。审核题库优先。', 'Simulation allows up to {daily} new sets per day and {monthly} per month. Reviewed questions are used first.'],
    previewVersion: ['本机验收', 'Local preview'],
    aiPreviewBank: ['验收题 · 已验算', 'Preview item · Answer checked'],
    sciencePreviewMode: ['模拟组题 · 已校验', 'Simulated set · Validated']
  };
  let storageIssue = '';
  let persistent = true;
  let state = Learning.wholeRound(loadState());
  let questions = Core.questionsForState(bank, state);
  let byId = new Map(questions.map(question => [question.id, question]));
  const aiFormats = { mixed: 'aiMixed', fill: 'aiFill', calculation: 'aiCalculation', choice: 'aiChoice' };
  let selected = null;
  let selectedQuestion = '';
  let setup = { subject: 'english', level: 'auto', topic: '', point: '', count: '5', track: 'cefr', format: 'all' };
  let forceSetup = false;
  let mistakeFilter = 'all';
  let resultId = null;
  let aiRequest = null;
  let aiNotice = '';
  let aiFailedLevel = '';
  let reportDays = 7;
  let coachDialogue = null;
  let roadmapSubject = '';
  let backupStatus = null;
  let questionClock = null;
  let displayedDay = '';
  let account = null;
  const englishExams = globalThis.EachVeyaEnglishExams.setup(main,escapeHtml,()=>state.language,()=>account?.id||'guest',storagePrefix);
  let auth = { challenge: '', status: '', busy: false };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }
  const quickDemo=accountEnabled && location.hostname==='127.0.0.1' && document.querySelector('meta[name="eachveya-local-demo"]')?.content==='quick';
  const privateEmail=accountEnabled && document.querySelector('meta[name="eachveya-email"]')?.content==='private';
  const emailCopy={
    accountLogin:['邮箱登录','Email sign-in'],accountSubtitle:['仅限已获准参加的用户。首次登录需要邀请码。','Approved learners only. An invitation is required on first use.'],
    accountContact:['邮箱','Email'],accountSend:['发送验证码','Send code'],accountDemoRequired:['请检查获准使用的邮箱地址。','Check your approved email address.'],
    accountSent:['请查看邮箱。验证码 5 分钟内有效。未收到请核对邮箱与邀请码。','Check your inbox. Codes expire in five minutes. Check your address and invitation if no message arrives.'],
    accountInvalidCode:['验证码无效或过期，请重新获取。','Invalid or expired code. Request a new one.'],
    accountConnection:['暂时无法连接，请稍后重试。','Connection unavailable. Try again.'],
    accountSaved:['已同步到账号','Synced to account'],accountLocal:['账号 · {tier}','Account · {tier}'],
    accountImport:['合并到账号？','Merge into account?'],accountImportInfo:['请确认备份属于你自己。','Only import your own backup.'],
    previewVersion:['邀请内测','Private beta']
  };
  function t(key, values = {}, language = state.language) {
    const translations=(privateEmail && emailCopy[key]) || copy[key];
    const dictionary=Array.isArray(translations)?{zh:translations[0],en:translations[1]}:translations;
    let text=Core.resolveText(dictionary,language).text;
    for (const [name, value] of Object.entries(values)) text = text.replaceAll(`{${name}}`, String(value));
    return escapeHtml(text);
  }
  const text = value => escapeHtml(Core.resolveText(value,state.language).text);
  const questionCopy = (question,value) => Core.questionCopy(question,value,state.language);
  const questionText = (question,value) => escapeHtml(questionCopy(question,value).text);
  const subjectName = id => text(subjects.find(subject => subject.id === id)?.label || { zh: id, en: id });
  const button = (label, action, style = '', extra = '') => `<button type="button" class="button ${style}" data-action="${action}" ${extra}>${label}</button>`;
  const locale = () => Core.locales[state.language].format;
  const study = StudyUI.create({ t, text, questionText, escapeHtml, button, heading, subjectName, selectField, locale, language: () => state.language });

  function readGuestState() {
    return Core.readState(localStorage, STORAGE_KEY, LEGACY_STORAGE_KEYS, bank);
  }

  function loadState() {
    try {
      const saved = readGuestState();
      storageIssue = '';
      persistent = true;
      return saved;
    } catch (error) {
      storageIssue = storageError(error);
      persistent = false;
      return Core.createState();
    }
  }
  function storageError(error) {
    return error.name === 'SecurityError' ? 'storageUnavailable' : 'storageDamaged';
  }
  function setState(next) {
    state = Learning.wholeRound(next);
    questions = Core.questionsForState(bank, state);
    byId = new Map(questions.map(question => [question.id, question]));
  }
  function commit(update) {
    if (account) {
      const previous = state;
      setState(update(state));
      if (Object.keys(state).some(key => state[key] !== previous[key])) {
        account.pending = { ...state };
        account.noDraft = !account.draft.save(account.revision, account.pending);
        void flushAccount(account);
      }
      return;
    }
    if (persistent) {
      try {
        setState(readGuestState());
      } catch (error) {
        persistent = false;
        storageIssue = storageError(error);
      }
    }
    setState(update(state));
    try {
      if (persistent) Core.saveState(localStorage, STORAGE_KEY, state);
    } catch (_) {
      persistent = false;
      storageIssue = 'storageUnavailable';
    }
    updateStorageNotice();
  }
  function updateStorageNotice() {
    const notice = document.getElementById('storage-notice');
    if (!notice) return;
    const message = (account ? (account.noDraft ? 'draftUnavailable' : account.space.issue ? 'spaceProblem' : account.error ? 'accountUnsaved' : account.isolated ? 'draftIsolated' : '') : storageIssue)
      || (state.unavailable ? 'storagePendingCatalog' : '');
    notice.hidden = !message;
    notice.innerHTML = message ? t(message) : '';
  }
  function route() {
    const value = location.hash.slice(1).split('/', 1)[0];
    if ((renderWords && value === 'words') || value === 'english-exams') return value;
    if (accountEnabled && value === 'account') return value;
    return ['home', 'practice', 'mistakes', 'result', 'records', 'coach', 'plan', 'report'].includes(value) ? value : 'home';
  }
  function go(page) {
    if (route() === page) render();
    else location.hash = page;
  }
  function heading(title, subtitle = '') {
    return `<div class="page-heading"><div><h1>${title}</h1>${subtitle ? `<p class="subtitle">${subtitle}</p>` : ''}</div><span class="date-label">${escapeHtml(new Date().toLocaleDateString(locale(), { month: 'long', day: 'numeric', weekday: 'short' }))}</span></div>`;
  }
  function render() {
    const page = route();
    main.dataset.page = page;
    displayedDay = Core.localDate(new Date());
    const chinese = state.language === 'zh';
    document.documentElement.lang = Core.languageTag(state.language);
    document.getElementById('brand').setAttribute('aria-label', t('brand'));
    document.getElementById('brand-local-name').hidden = !chinese;
    document.querySelector('meta[name="description"]').content = t('metaDescription');
    document.getElementById('language').value = state.language;
    document.getElementById('language-label').innerHTML = t('language');
    renderSoundToggle();
    document.getElementById('skip-link').innerHTML = t('skip');
    const navigation = document.getElementById('navigation');
    navigation.setAttribute('aria-label', t('navigation'));
    const count = Core.getMistakes(state, questions).length;
    const parent = ({ words: 'practice', 'english-exams': 'practice', result: 'practice', coach: 'mistakes', report: 'records' })[page] || page;
    navigation.innerHTML = ['home','practice','plan','mistakes','records'].map(id => `<a class="nav-link ${parent === id ? 'active' : ''}" href="#${id}" ${page === id ? 'aria-current="page"' : ''}><span class="nav-icon" aria-hidden="true">${Art.icon(id)}</span><span>${t(id)}</span>${id === 'mistakes' && count ? `<span class="nav-count">${count}</span>` : ''}</a>`).join('');
    document.getElementById('local-label').innerHTML = account ? t('accountLocal', { tier: copy[account.tier === 'plus' ? 'accountPlus' : 'accountFree'][chinese ? 0 : 1] }) : t('local');
    if (accountEnabled) document.querySelector('.version').innerHTML = t('previewVersion')+' · 2.71';
    const accountLink = document.getElementById('account-link');
    accountLink.hidden = !accountEnabled;
    accountLink.innerHTML = t(account ? 'account' : 'accountLogin');
    document.getElementById('footer').innerHTML = `${t('brand')} · ${t('disciplines')}`;

    document.title = `${t(page)} · ${t('brand')}`;
    if (page === 'words') renderWords(state.language);
    if (page === 'english-exams') englishExams.render();
    if (page === 'home') main.innerHTML = renderHome();
    if (page === 'practice') {
      main.innerHTML = state.active && !forceSetup ? renderQuestion() : renderSetup();
    }
    if (page === 'mistakes') main.innerHTML = renderMistakes();
    if (page === 'result') main.innerHTML = renderResult();
    if (page === 'records') {
      main.innerHTML = renderRecords();
      if (location.hash === '#records/backup') main.querySelector('.backup-panel').open = true;
    }
    if (page === 'coach') {
      const [, focus, entry] = location.hash.split('/');
      main.innerHTML = study.renderCoach(state, questions, focus, coachDialogue, entry === 'step-2' ? 1 : 0);
    }
    if (page === 'plan') {
      const subject = roadmapSubject || Coach.learningPlan(state,questions).settings.goal;
      main.innerHTML = study.renderPlan(state,questions,roadmapSubject) +
        (subject==='math'?renderAiPanel():Science.subjects.includes(subject)?renderSciencePanel():'');
    }
    if (page === 'report') main.innerHTML = study.renderReport(state, questions, reportDays);
    if (page === 'account') {main.innerHTML = renderAccount();personalStatus();}
    for (const select of main.querySelectorAll('select[data-value]')) select.value = select.dataset.value;
    syncQuestionClock();
    updateStorageNotice();
  }

  const chooseLang=(zh,en)=>state.language==='zh'?zh:en;
  const icons=['🌱','🪐','🐳','🦊','🚀'];
  function profileSky(){
    return `<svg class="orbit-sky" viewBox="0 0 480 236" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sunset248" x2=".28" y2="1"><stop stop-color="#fff6ab"/><stop offset=".53" stop-color="#ffb35d"/><stop offset="1" stop-color="#ff7081"/></linearGradient>
        <linearGradient id="ring248"><stop stop-color="#a5d9ff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fbceff"/></linearGradient>
        <clipPath id="planet248"><circle r="68"/></clipPath>
      </defs>
      <g stroke="#eff4ff" stroke-opacity=".22" transform="rotate(-20 295 110)">
        <ellipse cx="295" cy="110" rx="195" ry="76"/><ellipse cx="295" cy="110" rx="275" ry="106" stroke-dasharray="5 6"/>
        <circle cx="101" cy="103" r="6" fill="#aef5ff"/><circle cx="442" cy="180" r="4" fill="#fff"/>
      </g>
      ${[[84,39,7],[190,58,10],[427,160,8],[383,34,5],[208,202,5],[113,170,4],[38,125,4],[454,44,7]].map(([x,y,r])=>`<path d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10" transform="translate(${x} ${y}) scale(${r/9})" fill="#fff7cd"/>`).join('')}
      <g transform="translate(294 113) rotate(-21)">
        <ellipse rx="148" ry="32" stroke="url(#ring248)" stroke-width="13"/>
        <circle r="68" fill="url(#sunset248)"/>
        <g clip-path="url(#planet248)" stroke-linecap="round">
          <path d="M-78-37H10M31-37H67M-30-15H84M-70 6H30M-22 46H74" stroke="#fff4b2" stroke-opacity=".45" stroke-width="10"/>
          <path d="M-76-23H-13M17-1H68M-45 57H57" stroke="#ff9760" stroke-width="5"/>
          <path d="M31-69Q95 31-56 50L30 89 96 18Z" fill="#f95783" opacity=".29"/>
        </g>
        <path d="M-148 0a148 32 0 0 0 296 0" stroke="url(#ring248)" stroke-width="13"/>
        <path d="M-164 0a164 40 0 0 0 328 0" stroke="#fecbff" stroke-width="2"/>
      </g>
      <circle cx="135" cy="76" r="14" fill="#97dafa"/><path d="M123 82q19 2 20-17a14 14 0 0 1-20 17" fill="#63a1ff"/>
      <circle cx="392" cy="191" r="10" fill="#f6b3e8"/>
    </svg>`;
  }
  function personalPanel(guestCount,guestMessage,status,disabled){
    const {nickname,avatar,words}=account.space.value;
    const l=chooseLang, stats=Core.getStats(state,questions), days=Core.dailyStats(state);
    const recent=days.reduce((n,d)=>n+d.total,0);
    const current=state.active;
    const max=Math.max(1,...days.map(d=>d.total));
    let hasGuest=false;
    try {hasGuest=!words && !!localStorage.getItem(storagePrefix+'.words.v1');} catch {}
    const tiles=[
      ['records','records',l('累计作答','Answers'),stats.total],
      ['target','report',l('答题正确率','Accuracy'),stats.accuracy===null?'—':stats.accuracy+'%'],
      ['practice','words',l('已练单词','Words practised'),Object.keys(words?.progress||{}).length],
      ['mistakes','mistakes',l('待复习错题','To review'),stats.mistakes]
    ];
    return `<div class="profile-hub">
      <section class="profile-cover">
        ${profileSky()}
        <div class="profile-id"><div class="profile-face" aria-hidden="true">${icons[avatar]}</div>
          <div><span class="profile-tier">${Art.icon('star')}${t(account.tier==='plus'?'accountPlus':'accountFree')}</span>
          <h1 id="learner-name">${escapeHtml(nickname||l('学习者','Learner'))}</h1>
          <span class="profile-number">ID · ${escapeHtml(account.id.slice(0,6))}</span></div>
        </div>
        <div class="profile-actions">${button((current?t('resume'):t('start'))+Art.icon('arrow'),current?'resume':'setup','profile-go')}
        ${button(l('编辑资料','Edit profile'),'profile-edit','profile-edit','aria-controls="profile-form" aria-expanded="false"')}</div>
      </section>
      <form id="profile-form" hidden>
        <label>${l('昵称（请勿使用真实姓名）','Nickname (avoid your real name)')}<input name="nickname" maxlength="20" value="${escapeHtml(nickname)}" autocomplete="off"></label>
        <label>${l('头像','Avatar')}<select name="avatar">${icons.map((icon,i)=>`<option value="${i}" ${i===avatar?'selected':''}>${icon}</option>`).join('')}</select></label>
        <button class="button">${l('保存资料','Save profile')}</button><p role="alert" id="profile-error"></p>
      </form>
      <div class="profile-metrics">${tiles.map(([icon,href,label,value])=>`<a href="#${href}"><i>${Art.icon(icon)}</i><span>${label}<b>${value}</b></span>${Art.icon('next')}</a>`).join('')}</div>
      <div class="profile-columns">
        <section class="profile-box profile-week">
          <div class="profile-title"><h2>${l('近 7 天练习','Last 7 days')}</h2><a href="#report">${l('学习报告','Report')}${Art.icon('next')}</a></div>
          <p>${recent?l('共作答 '+recent+' 次，练习了 '+days.filter(d=>d.total).length+' 天',recent+' answers across '+days.filter(d=>d.total).length+' days'):l('近 7 天还没有作答，完成练习后会在这里显示。','Your activity will appear here after you practise.')}</p>
          <div class="profile-days" aria-label="${l('每日作答次数','Daily answers')}">${days.map(({date,total},i)=>`<div><b>${total||''}</b><div><i style="height:${total*100/max}%"></i></div><span>${i===6?l('今天','Today'):date.toLocaleDateString(locale(),{weekday:'short'})}</span></div>`).join('')}</div>
          <div class="profile-links"><a href="#words">${Art.icon('practice')}${t('words')}${Art.icon('next')}</a><a href="#plan">${Art.icon('plan')}${t('plan')}${Art.icon('next')}</a></div>
        </section>
        <section class="profile-box profile-settings">
          <h2>${l('账号管理','Account settings')}</h2>
          <div class="profile-sync"><span id="account-sync-status" role="status">${t(syncMessage())}</span>${button(l('刷新同步','Refresh'),'account-sync','ghost',disabled)}</div>
          <p id="space-time"></p>
          <div id="space-conflict" hidden>
            <p>${l('本页的词书或昵称未保存。请先下载副本，再加载服务器版本。','Download your unsaved changes before reloading.')}</p>
            ${button(l('下载本页副本','Download local copy'),'space-export','secondary')}
            ${button(l('加载服务器版本','Load server version'),'space-reload','secondary')}
          </div>
          <details ${status||guestCount||hasGuest?'open':''}><summary id="guest-records-title">${Art.icon('records')}${l('备份与迁移','Backup and transfer')}</summary>
            <p>${t(guestMessage,{n:guestCount})}</p>
            ${guestCount?button(t('accountGuestAction'),'account-migrate','secondary',disabled):''}
            ${hasGuest?button(l('复制本浏览器的游客词书','Copy guest vocabulary'),'copy-words','secondary'):''}
            <p id="account-migration-status" tabindex="-1" role="status">${status?t(status.key,status):''}</p>
            <p>${t('accountGuestBackup')}</p><a href="#records/backup">${t('accountGuestBackupLink')}</a>
          </details>
          <details><summary>${Art.icon('target')}${l('设备与登录','Devices and sessions')}</summary>
            <p>${t('accountHelp')}</p>${button(l('退出其他设备','Sign out other devices'),'logout-others','secondary')}
          </details>
          <p role="status" id="devices-status"></p>
          ${button(t('accountSignout'),'account-logout','ghost',disabled)}
        </section>
      </div>
    </div>`;
  }

  function personalStatus(){
    if(!account) return;
    const {changed,issue}=account.space;
    const stamp=document.getElementById('space-time');
    if(stamp) stamp.textContent=changed ? chooseLang('资料与词书最近保存于 ','Profile and vocabulary saved ')+new Date(changed).toLocaleString(locale()) : '';
    const warning=document.getElementById('space-conflict');
    if(warning) warning.hidden=!issue;
  }
  async function personalAction(action){
    const owner=account;
    if(!owner) return;
    if(action==='copy-words' && !owner.space.value.words && confirm(chooseLang('请确认游客词书及背词记录属于你。复制到当前账号后，游客原件仍保留。','Copy only your own guest word books and progress. The guest copy stays on this device.'))){
      const el=document.getElementById('devices-status');
      try {
        const words=JSON.parse(localStorage.getItem(storagePrefix+'.words.v1'));
        if(!words || owner.space.busy || account!==owner) throw Error();
        const saved=await Account.request('/api/space',{revision:owner.space.revision,value:{...owner.space.value,words}},owner.id);
        if(account===owner && saved.owner===owner.id && !owner.space.busy && owner.space.revision<saved.revision){
          owner.space=Account.space(saved,showSync);render();
        }
      }catch{el.textContent=chooseLang('无法确认复制结果。原件仍保留，请刷新同步后检查。','Copy unconfirmed. Refresh sync and check. The original remains.');}
    }
    if(action==='space-export'){
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([JSON.stringify(owner.space.value)],{type:'application/json'}));
      link.download='EachVeya-private.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    }
    if(action==='space-reload' && owner.space.issue && confirm(chooseLang('放弃本页未同步的词书与资料改动，加载服务器版本？','Discard unsynced profile and vocabulary changes and load the server copy?'))){
      try {
        const result=await Account.request('/api/space',undefined,owner.id);
        if(account===owner && result.owner===owner.id && owner.space.issue){
          owner.space=Account.space(result,showSync);render();
        }
      } catch {announce(t('accountConnection'));}
    }
    if(action==='logout-others' && confirm(chooseLang('其他设备将需要重新登录，未同步的改动可能丢失。继续？','Other devices will need to sign in again. Unsynced edits may be lost. Continue?'))){
      const el=document.getElementById('devices-status');
      try{await Account.request('/api/logout-others',{},owner.id);el.textContent=chooseLang('其他设备已退出','Other sessions signed out');}
      catch{el.textContent=t('accountFailed');}
    }
  }


  function syncMessage() {
    if(account.space.issue) return 'spaceProblem';
    if (account.error) return 'accountUnsaved';
    if (account.pending || account.flushing || account.space.busy) return 'accountSyncing';
    return account.stale ? 'accountStale' : 'accountSaved';
  }

  function showSync() {
    personalStatus();
    if (['login_required','account_changed'].includes(account?.space.issue)) {
      leaveAccount(account,true);
      return;
    }
    const element = document.getElementById('account-sync-status');
    if (account && element) element.innerHTML = t(syncMessage());
    updateStorageNotice();
  }

  function demoLogin() {
    const zh=state.language==='zh', label=chooseLang;
    const step=auth.challenge?2:1;
    const accounts=[Account.demoContacts.email,Account.demoContacts.phone,'learner2@example.test'];
    const selected=auth.contact||accounts[0];
    const detail=selected===accounts[1]?label('演示手机','Demo phone'):label('演示邮箱','Demo email');
    return `<section class="ev-login" aria-labelledby="login-heading">
      <header><img src="eachveya-192.png?v=2.37" alt="" width="52" height="52">
      <div><b>EachVeya</b><span>${label('本机体验','Local preview')}</span></div>
      <small>${step} / 2</small></header>
      <div class="login-progress"><i></i><i class="${step===2?'active':''}"></i></div>
      <h1 id="login-heading">${step===1?label('选择演示账号','Choose a demo account'):label('输入六位验证码','Enter the six-digit code')}</h1>
      <p class="login-sub">${step===1?label('首次使用会自动建立测试账号，无需邀请码。','A test account is created on first use. No invitation needed.'):label('打开刚才的终端窗口，找到最后一行「登录验证码」。','Find the latest login code in the Terminal window you opened earlier.')}</p>
      <form id="account-form" novalidate>
        ${step===1?`<div class="login-choices">
        ${accounts.map((contact,i)=>`<label><input type="radio" name="contact" value="${contact}" ${selected===contact?'checked':''}>
          <span><strong>${[label('演示邮箱 A','Demo email A'),label('演示手机','Demo phone'),label('演示邮箱 B','Demo email B')][i]}</strong><small>${contact}</small></span></label>`).join('')}
        </div>
        <button class="button" type="submit">${label('获取六位验证码','Get a six-digit code')}</button>`:
        `<div class="login-target">${detail} · ${escapeHtml(selected)}</div>
         <label class="login-otp"><span>${label('验证码','Login code')}</span><small>${label('5 分钟内有效','Valid for 5 minutes')}</small>
         <input name="code" type="text" inputmode="numeric" autocomplete="one-time-code" placeholder="······" aria-describedby="account-login-status" required></label>
         <button class="button" type="submit">${t('accountVerify')}</button>
         <div class="login-nav">${button(label('更换账号','Change account'),'account-restart','ghost')}${button(label('重新获取','Get a new code'),'demo-resend','ghost')}</div>`}
        <p id="account-login-status" role="status">${auth.status?t(auth.status):''}</p>
      </form>
      ${auth.status==='accountLoadFailed'?button(t('accountSync'),'account-sync','secondary'):''}
      <footer>${zh?'仅在这台电脑上测试，不发送短信或邮件。':'Local demo only. No text or email is sent.'}</footer>
    </section>`;
  }


  function renderAccount() {
    if (account) {
      let guestCount = null;
      try { guestCount = readGuestState().attempts.length; }
      catch (_) { /* Leave unreadable guest records in place. */ }
      const guestMessage = guestCount === null ? 'accountGuestUnavailable' : guestCount ? 'accountGuestAvailable' : 'accountGuestEmpty';
      const status = account.migrationStatus;
      const disabled = account.migrating ? 'disabled' : '';
      return personalPanel(guestCount,guestMessage,status,disabled);
    }
    if(quickDemo) return demoLogin();
    const disabled = auth.busy ? 'disabled' : '';
    const form = auth.challenge ? `<label class="field"><span>${t('accountCode')}</span>
      <input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code"
        aria-describedby="account-login-status" required></label>
      <div class="inline-actions"><button type="submit" class="button" ${disabled}>${t('accountVerify')}</button>
      ${button(t('accountRestart'), 'account-restart', 'secondary', disabled)}</div>`
      : `<div class="inline-actions" ${privateEmail?"hidden":""}>${privateEmail?"":button(t('accountDemoPhone'), 'account-demo-phone', 'secondary', disabled)}
      ${privateEmail?'':button(t('accountDemoEmail'), 'account-demo-email', 'secondary', disabled)}</div>
      <p id="account-demo-help" class="field-help">${privateEmail?'':t('accountDemoHelp', Account.demoContacts)}</p>
      <label class="field"><span>${t('accountContact')}</span>
      <input name="contact" type="${privateEmail?'email':'text'}" autocomplete="off" autocapitalize="none" maxlength="160"
        aria-describedby="account-demo-help account-login-status" required></label>
      <label class="field"><span>${t('accountInvite')}</span><input name="invite" autocomplete="off" maxlength="64"></label>
      <button type="submit" class="button" ${disabled}>${t('accountSend')}</button>`;
    return `${heading(t('accountLogin'), t('accountSubtitle'))}<form id="account-form" class="panel configuration">
      ${form}
      <p id="account-login-status" role="status">${auth.status ? t(auth.status) : ''}</p></form>
      ${auth.status === 'accountLoadFailed' ? button(t('accountSync'), 'account-sync', 'secondary') : ''}`;
  }

  // Broadcast only a signal. Never share identifiers or learning records across tabs.
  const sessionChannel = accountEnabled && typeof BroadcastChannel === 'function'
    ? new BroadcastChannel('eachveya-session-v1') : null;
  function leaveAccount(prior, expired) {
    if (account !== prior) return;
    cancelAiRequest();
    account = null;
    auth = { challenge:'', busy:false, status:expired?'sessionEnded':'' };
    selected = null;
    resultId = backupStatus = null;
    setState(loadState());
    if (expired) location.hash = 'account';
    render();
  }
  async function checkSession() {
    const prior = account;
    if (!prior || prior.leaving) return;
    try {
      const profile = await Account.request('/api/session');
      if (profile.id !== prior.id) leaveAccount(prior,true);
    } catch (e) {
      if (e.status === 401) leaveAccount(prior,true);
    }
  }

  async function flushAccount(sync) {
    if (sync.flushing) return sync.flushing;
    if (!sync.pending || account !== sync) return;
    sync.error = false;
    sync.flushing = (async () => {
      while (sync.pending && account === sync) {
        const pending = sync.pending;
        sync.pending = null;
        try {
          const saved = await Account.request('/api/history', { owner: sync.id, revision: sync.revision, activeSync: true, study: pending });
          if (account !== sync) return;
          if (saved.owner !== sync.id || !saved.study || !Number.isSafeInteger(saved.revision) || saved.revision < sync.revision) throw new Error('account_changed');
          sync.revision = saved.revision;
          if (saved.stale) {
            sync.stale = true;
            // Preserve concurrent settings unless a newer edit explicitly changed them locally.
            if (sync.pending) {
              for (const key of ['language', 'plan', 'preferences']) {
                if (sync.pending[key] === pending[key]) sync.pending[key] = saved.study[key];
              }
              if (sync.pending.active === pending.active || saved.study.active?.id !== pending.active?.id) {
                sync.pending.active = saved.study.active;
              }
            }
          }
          if (!sync.pending) {
            const synced = Core.normalizeState(saved.study, bank);
            const activeChanged = JSON.stringify(state.active) !== JSON.stringify(synced.active);
            setState(synced);
            sync.draft.clear();
            sync.noDraft = false;
            if (activeChanged && route() === 'practice') render();
          }
          if (sync.pending) sync.noDraft = !sync.draft.save(sync.revision, sync.pending);
        } catch (error) {
          sync.pending ||= pending;
          if (error.status===401 || error.message==='account_changed') leaveAccount(sync,true);
          sync.error = true;
          break;
        }
      }
    })();
    showSync();
    try { await sync.flushing; }
    finally { sync.flushing = null; if (account === sync) showSync(); }
  }

  async function openAccount(profile, prior = account) {
    const [saved,personal]=await Promise.all([
      Account.request('/api/history',undefined,profile.id),Account.request('/api/space',undefined,profile.id)
    ]);
    if(personal.owner!==profile.id || prior?.space.busy || (prior && prior.space.revision>personal.revision)) throw Error('account_changed');
    if (account !== prior || saved.owner !== profile.id) throw new Error('account_changed');
    if (prior && (prior.pending || prior.flushing || prior.migrating || prior.id !== profile.id || saved.revision < prior.revision)) throw new Error('account_changed');
    cancelAiRequest();
    const draft = Account.practiceDraft(profile.id);
    let recovery, pending, isolated = prior?.isolated;
    if (!prior) {
      try {
        recovery = draft.read();
        if (recovery) {
          if (recovery.revision > saved.revision) throw Error('unexpected_revision');
          pending = Backup.parse(JSON.stringify(recovery.study), bank);
        }
      } catch {
        draft.quarantine();
        isolated = true;
      }
    }
    account = { ...profile, draft, isolated, space:Account.space(personal,showSync), revision: saved.revision, pending: null, flushing: null, error: false, stale: false,
      migrating: false, migrationStatus: prior?.migrationStatus };
    auth = { challenge: '', status: '', busy: false };
    setState(Core.normalizeState(saved.study, bank));
    if (pending) {
      account.revision = recovery.revision;
      account.pending = pending;
      setState(pending);
      await flushAccount(account);
      if (!account || account.id !== profile.id) return;
    }
    if (!prior) { selected = null; resultId = null; backupStatus = null; }

    render();
  }

  async function refreshAccount() {
    const prior = account;
    if (prior?.migrating || prior?.leaving) return;
    try {
      if(prior?.space.busy) await prior.space.flush();
      if(prior?.space.busy) { await checkSession(); return; }
      if (prior?.pending || prior?.flushing) await flushAccount(prior);
      if (prior?.pending || account !== prior) return;
      const profile = await Account.request('/api/session');
      if (prior && profile.id !== prior.id) return leaveAccount(prior,true);
      if (account === prior) await openAccount(profile, prior);
    } catch (error) {
      if (account !== prior) return;
      if (prior && error.status===401) return leaveAccount(prior,true);
      if (prior) { prior.error = true; showSync(); }
      else if (error.status !== 401) { auth.status = 'accountLoadFailed'; if (route() === 'account') render(); }
    }
  }

  async function signOut() {
    const prior = account;
    if (!prior || prior.migrating || prior.leaving) return;
    prior.leaving=true;
    main.inert=true;
    try {
      await Promise.all([flushAccount(prior),prior.space.flush()]);
      if (account !== prior) return;
      if ((prior.pending || prior.space.busy) && !await confirmAction('accountSignout','accountSignoutUnsaved','accountSignout')) return;
      try {
        await Account.request('/api/logout', {}, prior.id);
      } catch (error) {
        if(error.status===409) return leaveAccount(prior,true);
        announce(t('accountFailed')); return;
      }
      prior.draft.clear();
      leaveAccount(prior,false);
      sessionChannel?.postMessage('changed');
    } finally {
      prior.leaving=false;
      main.inert=false;
    }
  }

  async function migrateGuestAnswers() {
    const owner = account;
    if (!owner || owner.migrating) return;
    let guest;
    try { guest = readGuestState(); }
    catch (_) { render(); return; }
    const n = guest.attempts.length;
    if (!n || !await confirmAction('accountGuestConfirm', 'accountGuestConfirmInfo', 'accountGuestAction', { n })) return;
    if (account !== owner || owner.migrating) return;
    owner.migrating = true;
    owner.migrationStatus = { key: 'accountGuestBusy' };
    render();
    let imported = false;
    try {
      const { added, owner: savedOwner } = await Account.request('/api/history/import', { study: Backup.practiceRecords(guest) }, owner.id);
      if (savedOwner !== owner.id || !Number.isSafeInteger(added) || added < 0) throw new Error('account_changed');
      owner.migrationStatus = { key: added ? 'accountGuestDone' : 'accountGuestAlready', n: added };
      imported = true;
    } catch (error) {
      owner.migrationStatus = { key: error.message === 'history_conflict' ? 'accountGuestConflict' : 'accountGuestError' };
    } finally {
      owner.migrating = false;
    }
    if (account !== owner) return;
    if (imported) await refreshAccount();
    if (route() === 'account') {
      render();
      document.getElementById('account-migration-status')?.focus();
    }
  }

  function syncQuestionClock() {
    const session = state.active;
    const question = session?.questionIds[session.index];
    const key = question && session.answers[question] === undefined ? `${session.id}/${question}` : '';
    if (questionClock?.key !== key) questionClock = key ? { key, started: null, elapsed: 0 } : null;
    if (!questionClock) return;
    const visible = route() === 'practice' && !forceSetup && !document.hidden && !document.getElementById('confirm-dialog').open;
    if (visible && questionClock.started === null) questionClock.started = performance.now();
    if (!visible && questionClock.started !== null) {
      questionClock.elapsed += performance.now() - questionClock.started;
      questionClock.started = null;
    }
  }

  function observedDuration() {
    syncQuestionClock();
    if (!questionClock) return undefined;
    const ms = Math.round(questionClock.elapsed + (questionClock.started === null ? 0 : performance.now() - questionClock.started));
    return ms >= 20 && ms <= 600_000 ? ms : undefined;
  }

  function renderSoundToggle() {
    soundButton.innerHTML = Art.icon(Sound?.enabled() ? 'sound' : 'quiet');
    soundButton.hidden = !Sound;
    if (!Sound) return;
    soundButton.setAttribute('aria-label', t('answerSound'));
    soundButton.setAttribute('aria-pressed', String(Sound.enabled()));
    soundButton.title = t(Sound.enabled() ? 'answerSoundOn' : 'answerSoundOff');
  }

  function renderSummary(stats) {
    const stat = (title, value, symbol, page) => `<a class="stat" href="#${page === "records" && route() === "records" ? "report" : page}">
      <span class="stat-icon">${Art.icon(symbol)}</span>
      <span><span class="stat-label">${t(title)}</span><strong class="stat-value">${value}</strong></span>
      ${Art.icon('next')}</a>`;
    return `<section class="stats-grid" aria-label="${t('workspace')}">
      ${stat('answered',stats.total, 'practice','records')}
      ${stat('accuracy',stats.accuracy === null ? t('noData') : stats.accuracy + '%','target','report')}
      ${stat('pending',stats.mistakes,'mistakes','mistakes')}
    </section>`;
  }

  function renderHome() {
    const stats = Core.getStats(state, questions);
    return `<div class="page-heading welcome"><div><h1>${t('brand')}</h1><p class="subtitle">${t('welcomeSub')}</p></div></div>
      <section class="hero">${study.renderToday(Coach.learningPlan(state, questions), state.active, true)}</section>
      <section class="subject-picker"><div class="section-heading"><h2>${t('chooseSubject')}</h2><span class="section-note">${t('pickHint')}</span></div>
        <div class="subject-grid">${subjects.filter(s => s.available).map(subject => {
          const total = subject.id === 'english' ? Learning.englishCoverage('cefr').reduce((sum, row) => sum + row.total, 0) : subject.id === 'math' ? Learning.mathCoverage().reduce((sum,row)=>sum+row.total,0) : subject.id === 'physics' ? Learning.physicsCoverage().reduce((sum,row)=>sum+row.total,0) : bank.filter(q => q.subject === subject.id && !q.retired && !q.diagnosticOnly && (!q.focusOnly || q.knowledge.foundation)).length;
          return `<article class="subject-card ${subject.id}">
            <button type="button" data-action="subject" data-subject="${subject.id}">
              ${Art.subject(subject.id)}<span><strong>${text(subject.label)}</strong><small>${t('questionBank',{n:total})}</small></span>
              ${Art.icon('next')}
            </button></article>`;
        }).join('')}</div></section>
      <section class="home-overview"><div class="section-heading"><h2>${t('workspace')}</h2>
        <a href="#records">${t('seeRecords')}${Art.icon('arrow')}</a></div>${renderSummary(stats)}</section>
      ${account ? '' : `<details class="reset-area"><summary>${t('manageLocal')}</summary><a href="#records/backup">${t('backups')}</a>
        <button class="text-button" data-action="clear">${t('clearData')}</button></details>`}`;
  }

  function selectField(id, label, options, selectedValue) {
    return `<div class="field">
      <label for="${id}">${label}</label>
      <select id="${id}" name="${id}" data-value="${escapeHtml(selectedValue)}">${options.map(([value, name]) =>
        `<option value="${value}">${name}</option>`).join('')}</select>
    </div>`;
  }

  const aiConfig = document.querySelector('meta[name="eachveya-ai-endpoint"]');
  const aiEndpoint = () => aiConfig?.content.trim() || '';
  const aiRunsHere = () => !aiConfig?.dataset.origin || aiConfig.dataset.origin === location.origin;
  const canUseAi = () => !accountEnabled || Boolean(account);
  const scienceAiEnabled = () => (!accountEnabled || account?.tier === 'plus') && aiRunsHere() && Boolean(aiEndpoint()) && aiConfig?.dataset.scienceAi === 'enabled';

  function scienceRequest() {
    const subject = roadmapSubject || Coach.learningPlan(state,questions).settings.goal;
    const curriculum = '';
    const profile = Learning.subjectProfile(state,subject);
    const rows = Learning.roundProfile(state,subject).rows;
    const topic = [...topicsBySubject[subject]].filter(id=>Science.candidates({subject,topic:id,level:profile[id].level}).length>=3).sort((a,b)=>
      Math.max(0,(rows.get(b)?.need??.5)-.5)-Math.max(0,(rows.get(a)?.need??.5)-.5) || profile[b].level.localeCompare(profile[a].level))[0];
    if (Science.topics[topic]?.subject !== subject || curriculum) return null;
    const level = profile[topic].level;
    const wrong = Core.getMistakes(state, questions).find(item => !item.question.retired && item.question.topic === topic && item.question.level === level);
    const candidates = new Set(Science.candidates({ subject, topic, level }).map(question => question.id));
    const avoid = [...new Set(state.attempts.map(attempt => attempt.questionId).filter(id => candidates.has(id)))].slice(-8);
    return { subject, topic, level, curriculum, weakness: wrong?.question.errorKinds?.[wrong.attempt.choice] || '', avoid };
  }

  function renderSciencePanel() {
    const request = scienceRequest();
    const enable = scienceAiEnabled() && request && Science.candidates(request).length >= 3;
    const scope = enable ? (accountEnabled ? 'scienceAiScope' : 'scienceAiOnlineScope') : 'scienceBankOnly';
    return `<section class="placement-panel ai-panel" aria-labelledby="science-bank-heading">
      <div><h3 id="science-bank-heading">${t('scienceBank')}</h3><p>${request ? t('scienceAiOffline') : t('chooseScienceTopic')}</p></div>
      ${request ? `<div class="inline-actions">${button(t('sameLevelBank', request), 'science-bank', 'secondary', aiRequest ? 'disabled' : '')}
        ${enable ? button(t(accountEnabled ? 'scienceAiPreview' : 'scienceAi'), 'science-ai', 'secondary', aiRequest ? 'disabled' : '') : ''}</div>` : ''}
      ${enable || !request ? `<p class="field-help">${t(scope)}</p>` : ''}
      ${aiRequest || aiNotice ? `<p class="ai-notice" role="status">${t(aiRequest ? 'aiLoading' : aiNotice)}</p>` : ''}
    </section>`;
  }

  function requestedAiLevel() {

    return Learning.mathProfile(state).algebra.level;
  }

  function selectedAiLevel() {
    const level = requestedAiLevel();
    return AI.LEVELS.includes(level) ? level : '';
  }

  function renderAiPanel() {
    const level = selectedAiLevel();
    const unsupported = !level && requestedAiLevel();
    const onlineOnly = aiEndpoint() && !aiRunsHere();
    const enabled = Boolean(canUseAi() && aiEndpoint() && !onlineOnly && level);
    const recent = level && Core.getMistakes(state, questions).find(({ question, attempt }) =>
      question.topic === 'algebra' && Coach.mistakeFocus(question, attempt)
        && Date.parse(attempt.at) >= Date.now() - 14 * 86400000);
    const focus = recent && Coach.mistakeFocus(recent.question, recent.attempt);
    const notice = !level ? 'aiSelection' : !canUseAi() ? 'aiMember' : !aiEndpoint() ? 'aiOffline' : aiRequest ? 'aiLoading' : aiNotice;
    const fallback = unsupported || ((onlineOnly || !aiEndpoint() || aiNotice) && !aiRequest ? aiFailedLevel || level : '');
    return `<section class="placement-panel ai-panel math-ai-panel" aria-labelledby="ai-heading">
      <div><h3 id="ai-heading">${t('aiTitle')}</h3><p>${t(accountEnabled ? 'aiPreview' : 'aiScope')}</p>
        ${account?.aiAllowance ? `<p class="field-help">${t('aiPreviewAllowance', account.aiAllowance)}</p>` : ''}</div>
      <div class="inline-actions">
        ${enabled ? button(t('aiStart', { level }), 'ai-start', '', `data-level="${level}" ${aiRequest ? 'disabled' : ''}`) : ''}
        ${level && !aiRequest ? button(t('aiSample'), 'ai-sample', 'secondary', `data-level="${level}"`) : ''}
        ${fallback ? button(t('sameLevelBank', { level: fallback }), 'ai-fallback', 'secondary', `data-level="${fallback}"`) : ''}
        ${focus ? `<a href="#coach/${focus}" class="button secondary">${t('targetedAlgebra', { skill: focusSkills[focus].label[state.language] })}</a>` : ''}
      </div>
      ${unsupported ? `<p class="ai-notice" role="status">${t('aiUnsupportedLevel', { level: unsupported })}</p>`
        : onlineOnly && level ? `<p class="field-help">${t('localAiBank')} <a href="https://xzh0524.github.io/smartstudy/#practice" data-online-practice>${t('aiOnline')}</a></p>`
        : notice ? `<p class="ai-notice" role="status">${t(notice)}</p>` : ''}
    </section>`;
  }

  const tracks = {cefr:'cefrTrack',ielts:'ieltsTrack',toefl:'toeflTrack',cambridge:'cambridgeTrack'};
  const areas = {
    bridgeFill:['衔接填空','Bridge completion'], bridgeChoice:['衔接选择题','Bridge multiple choice'],
    summary:['摘要填空','Summary completion'], judgment:['信息判断','Identifying information'],
    headings:['段落标题','Headings'], campus:['校园阅读','Campus reading'], academic:['学术阅读','Academic reading'],
    completion:['单词补全','Word completion'], collocation:['词汇搭配','Collocations'],
    openGap:['开放填空','Open cloze'], formation:['词形转换','Word formation']
  };
  function breakdown(profile) {
    const rows = [...profile.rows.values()].sort((a,b)=>b.need-a.need);
    if (!rows.length) return '';
    return `<div class="adaptive-note"><strong>${t('roundSkills')}</strong>
      <ul>${rows.map(row=>`<li>${areas[row.key]?tArea(row.key):text(topics[row.key])} · ${t('correctFraction',row)} · ${Math.round(row.correct*100/row.total)}%${row.total<2?' · '+t('fewAnswers'):row.need>.5?' · '+t('moreNext'):''}</li>`).join('')}</ul>
      <p>${t('sampleRule')}</p></div>`;
  }
  function tArea(key) { return areas[key][state.language==='zh'?0:1]; }

  function renderSetup() {
    const {subject,count,track} = setup;
    const target = Learning.examTarget(track,setup.targets?.[track]);
    const english = subject==='english';
    const mathRoute = subject === 'math' && Learning.mathRoutes.find(route => route.id === setup.mathRoute);
    const physicsGeneral=subject==='physics';
    const physicsRoute=physicsGeneral ? Learning.physicsRoutes.find(route=>route.id===setup.physicsRoute) : undefined;
    const igcsePhysics=physicsRoute?.id.startsWith('igcse-physics-');
    const bankScience=['chemistry','biology'].includes(subject);
    const bankRoutes=subject==='biology'?Learning.biologyRoutes:Learning.chemistryRoutes;
    const bankRoute=bankScience ? bankRoutes.find(route=>route.id===setup[subject+'Route']) : undefined;
    const generalScience=subject==='biology'?chooseLang('通用生物','General biology'):chooseLang('通用化学','General chemistry');
    const bankTitle=bankRoute ? text(bankRoute.label) : generalScience;
    const profile = mathRoute || physicsGeneral || bankScience ? { tested:true, rows:new Map() } : Learning.roundProfile(state,subject,track,target?.id);
    const unfinished=state.active;
    const subjectOptions=subjects.filter(s=>s.available).map(s=>[s.id,text(s.label)]);
    return `${heading(t('setupTitle'),t('setupSub'))}
    <div class="practice-layout">
      ${unfinished ? `<div class="resume-banner">
        <div><strong>${t('unfinished')}</strong><p>${t('progressLabel',{subject:subjectName(unfinished.subject),done:Object.keys(unfinished.answers).length,total:unfinished.questionIds.length})}</p></div>
        ${button(t('resume'),'resume')}</div>` : ''}
      <form id="practice-form" class="panel configuration">
        <div class="field-grid subject-field">${selectField('subject',t('subject'),subjectOptions,subject)}</div>
        ${english ? `<div class="filters study-tracks">${Object.entries(tracks).map(([id,label])=>
          `<button type="button" class="filter-button ${id===track?'active':''}" data-action="track" data-track="${id}" aria-pressed="${id===track}">${t(label)}</button>`).join('')}</div>` : ''}
        ${english ? `<div class="filters study-tracks">
          <a class="button secondary" href="#english-exams/ib-b-sl">IB English B</a>
          <a class="button secondary" href="#english-exams/cam-9093-as">Cambridge 9093</a>
          <a class="exam-level-link" href="#english-exams">${chooseLang('查看全部层级','All course levels')}</a>
        </div>` : ''}
        ${english && target ? selectField('exam-target', chooseLang('备考目标','Practice target'),
          Learning.examTargets[track].map(({id,label})=>[id,label]), target.id) : ''}
        ${subject==='math' ? selectField('math-route',chooseLang('数学方向','Math pathway'),
          [['general',chooseLang('通用数学','General maths')],...Learning.mathRoutes.map(({id,code,label})=>[id,code+' · '+text(label)])],
          mathRoute ? mathRoute.id : 'general') : ''}
        ${physicsGeneral ? selectField('physics-route',chooseLang('物理方向','Physics pathway'),
          [['general',chooseLang('通用物理','General physics')],...Learning.physicsRoutes.map(({id,label})=>[id,text(label)])],
          physicsRoute ? physicsRoute.id : 'general') : ''}
        ${bankScience ? selectField(subject+'-route',subject==='biology'?chooseLang('生物方向','Biology pathway'):chooseLang('化学方向','Chemistry pathway'),
          [['general',generalScience],...bankRoutes.map(({id,label})=>[id,text(label)])],bankRoute?.id || 'general') : ''}
        <section class="adaptive-note" aria-live="polite">
          <strong>${bankScience ? bankTitle : physicsRoute ? text(physicsRoute.label) : mathRoute ? (mathRoute.title || 'Cambridge International '+mathRoute.code) : physicsGeneral ? chooseLang('通用物理','General physics') : t(profile.tested?'adaptivePractice':'diagnosticMode')}</strong>
          <p id="setup-info">${bankScience ? (bankRoute ? chooseLang('按所选考纲练习，实验题使用模拟记录。','Practise within the selected syllabus using virtual lab records.') : chooseLang('混合练习各主题。根据多次作答自动调整难度。','Practise across topics, with difficulty adjusted after multiple answers.')) : physicsRoute ? chooseLang('按所选课程范围练习，实验题用虚拟数据。','Practise topics from the selected course using simulated practical data.') : mathRoute ? chooseLang('按所选路线均衡出题，优先练习近期较薄弱的知识点。','Practise within the selected route, with extra attention to recent weak topics.') : physicsGeneral ? chooseLang('混合练习五个领域，系统根据多次答题调整难度。','Practise across five areas. Difficulty adjusts after multiple answers.') : t(profile.tested?'autoNext':'autoCheck')}</p>
          ${mathRoute ? '<small>'+chooseLang('原创专项练习，含自动评分。','Original topic practice with automatic marking.')+'</small>' : ''}
          ${english ? '<small>'+chooseLang((profile.tested?'':'每答一题，下一题的难度会随表现调整。')+(Number(count)===5?'5 题只需作答 5 次。':'最多含 '+Math.floor(count/10)+' 篇多空题，每篇计 1 题，一起提交。'),(profile.tested?'':'Difficulty adapts after each answer. ')+(Number(count)===5?'Five items, five responses.':'Up to '+Math.floor(count/10)+' multi-gap passages. Each counts as one item.'))+'</small>':''}
          ${profile.exam?`<small>${chooseLang('按所选目标练习，包含专项题和通用衔接题。练习正确率不换算为考试成绩。','Includes exam-style and bridge practice for your selected target. Practice accuracy does not predict an exam score.')}</small>`:''}
        </section>
        ${english ? `<details class="study-details"><summary>${chooseLang('各等级题量','Questions by level')}</summary>
          <ul>${Learning.englishCoverage(track).map(({label,total,types,bridge})=>`<li>${label} · ${total} · ${chooseLang(types.choice+' 选择 / '+types.fill+' 填空 / '+types.reading+' 阅读',types.choice+' choice / '+types.fill+' fill / '+types.reading+' reading')}${track==='cefr'?'':' · '+chooseLang((total-bridge)+' 专项 / '+bridge+' 通用衔接',(total-bridge)+' specialist / '+bridge+' bridge')}</li>`).join('')}</ul>
        </details>`:''}
        ${mathRoute?.code==='IB AA' ? `<details class="study-details">
          <summary>${chooseLang('题库范围','Bank coverage')}</summary>
          <p>${chooseLang('本层级 100 题，5 个知识领域各 20 题。每个领域含 6 道选择、8 道填空和 6 道分步计算。','100 items per level, with 20 in each of five topics. Each topic has 6 choice, 8 short-answer and 6 staged calculations.')}</p>
          <p>${chooseLang('考纲专项练习','Syllabus topic practice')}</p>
        </details>` : mathRoute?.code==='0580' ? `<details class="study-details">
          <summary>${chooseLang('题库与考试范围','Bank and exam components')}</summary>
          <p>${chooseLang('本层级 100 题，30 道选择、40 道填空、30 道分步计算。覆盖 9 个知识领域。','100 items at this tier, with 30 choice, 40 short-answer and 30 staged calculation items across nine topics.')}</p>
          <p>${chooseLang('官方考试组合','Official exam components')} · Paper ${mathRoute.papers[0]} (${chooseLang('无计算器','non-calculator')}) + Paper ${mathRoute.papers[1]} (${chooseLang('可用计算器','calculator')})</p>
        </details>` : mathRoute ? `<details class="study-details"><summary>${chooseLang('各试卷题量','Questions by paper')}</summary>
          <p>${chooseLang('各卷 100 题，30 道选择、40 道填空、30 道分步计算。','Each paper has 100 items, with 30 choice, 40 short-answer and 30 staged calculation items.')}</p>
          <ul>${mathRoute.papers.map(paper=>`<li>Paper ${paper} · ${text(Learning.aLevelPaperNames[paper-1])}</li>`).join('')}</ul>
        </details>` : subject==='math' ? `<details class="study-details"><summary>${chooseLang('通用数学题库','General math bank')}</summary>
          <ul>${Learning.mathCoverage().map(({level,total,types})=>`<li>${level} · ${total} · ${chooseLang(types.choice+' 选择 / '+types.fill+' 填空计算 / '+types.context+' 情境应用',types.choice+' choice / '+types.fill+' calculation / '+types.context+' applications')}</li>`).join('')}</ul>
        </details>`:''}
        ${physicsGeneral ? `<details class="study-details"><summary>${physicsRoute ? chooseLang('题量与考试范围','Bank and exam coverage') : chooseLang('100 道通用物理题','100 general physics questions')}</summary>
          ${physicsRoute ? `<p>${chooseLang('本层级 100 题 · 30 道选择 · 40 道计算填空 · 30 道分步数据题','100 items · 30 multiple choice · 40 numerical short answer · 30 staged data questions')}</p>
            ${physicsRoute.papers ? `<p>${chooseLang('官方考试组合','Official exam components')} · ${physicsRoute.papers.map(n=>'Paper '+n).join(' + ')}${igcsePhysics?' + Paper 5 / 6':''}</p>`
              : `<p>${text(physicsRoute.examNote)}</p>`}` : ''}
          <ul>${Learning.physicsCoverage(physicsRoute?.id).map(({label,total,sound})=>`<li>${text(label)} · ${total}
            ${sound ? ' · '+chooseLang('含声音 '+sound+' 题',sound+' on sound') : ''}</li>`).join('')}</ul>
        </details>` : ''}
        ${bankScience ? `<details class="study-details"><summary>${chooseLang('题量与范围','Bank and coverage')}</summary>
          <p>${chooseLang('每组 100 题 · 30 道选择 · 40 道填空 · 30 道分步骤题','100 per group · 30 choice · 40 short answer · 30 staged questions')}</p>
          ${bankRoute ? `${bankRoute.papers ? `<p>${chooseLang('官方考试组合','Official exam components')} · ${bankRoute.papers.map(n=>'Paper '+n).join(' + ')}${bankRoute.id.startsWith('igcse-')?' + Paper 5 / 6':''}</p>` : ''}
            <ul>${Learning.scienceCourseCoverage(subject,bankRoute.id)[0].domains.map(({label,total})=>`<li>${text(label)} · ${total}</li>`).join('')}</ul>`
            : `<ul>${Learning.scienceCourseCoverage(subject).map(({id,total})=>`<li>${id} · ${total}</li>`).join('')}</ul>`}
        </details>` : ''}
        <div class="start-row">
          ${selectField('count',t('count'),['5','10','20'].map(v=>[v,t('questionCount',{n:v})]),count)}
          <button class="button" type="submit">${t(profile.tested?'start':'diagnosticMode')} · ${t('questionCount',{n:count})}</button>
        </div>
        <p class="inline-error" id="practice-error" role="alert" hidden></p>
        ${breakdown(profile)}
        ${english && renderWords ? `<a class="word-entry" href="#words">${Art.subject("english")} ${t("words")} <span>→</span></a>` : ''}
      </form>
    </div>`;
  }


  function renderRecords() {
    const rows = Learning.topicProgress(state);
    const stats = Core.getStats(state,questions);
    const days = Core.dailyStats(state);
    const max = Math.max(5,...days.map(day=>day.total));
    const tools = study.renderBackup(backupStatus,state.flags);
    if (!stats.total) return `${heading(t('recordTitle'))}<p class="records-note empty-progress">${t('recordEmpty')}</p>
      <div class="empty-links">${button(t('start'),'setup')}<a href="#report">${t('report')}</a></div>${tools}`;
    const measured = subjects.filter(s=>s.available && topicsBySubject[s.id].some(id=>rows[id].total));
    const sections = measured.map(({id:subject})=>{
      const topics = topicsBySubject[subject].filter(id=>rows[id].total);
      const profile = Learning.subjectProfile(state,subject);
      const data = Core.getStats(state,questions,subject);
      const english = subject==='english' && Learning.latestPlacement(state,subject);
      return `<details class="records-section" data-subject="${subject}" ${measured.length===1?'open':''}>
        <summary>${Art.subject(subject)}<strong>${subjectName(subject)}</strong>
          <span>${t('coverage',{n:data.total})} · ${data.accuracy}%</span></summary>
        ${english ? `<p class="records-note">${t('singleEnglish',{level:english.level})}</p>`:''}
        ${subject==='english' && state.preferences.ieltsTarget ? `<p class="records-note">${t('targetSummary',{band:state.preferences.ieltsTarget})}</p>`:''}
        <div class="records-grid">${topics.map(id=>renderTopicRecord(subject,id,rows[id],profile[id])).join('')}</div>
        ${subject==='math'||Science.subjects.includes(subject)?`<p class="records-note">${t(subject==='math'?'evidenceNote':'scienceEvidence')}</p>`:''}
      </details>`;
    }).join('');
    return `${heading(t('recordTitle'))}
      <div class="records-overview">${renderSummary(stats)}
        <div class="panel history-plot"><div class="section-heading"><h2>${t('activity')}</h2>
          <a href="#report">${t('report')}${Art.icon('arrow')}</a></div>
          <div class="week-chart">${days.map((day,index)=>`<div class="chart-column ${index===6?'today':''}">
            <span class="bar-number">${day.total}</span><span class="bar-space"><span class="bar" style="height:${day.total/max*100}%"></span></span>
            <span>${index===6?t('today'):escapeHtml(day.date.toLocaleDateString(locale(),{weekday:'short'}))}</span></div>`).join('')}</div>
        </div>
      </div>
      <div class="section-heading"><h2>${t('subjectRecords')}</h2><span class="section-note">${t('expandHint')}</span></div>
      ${sections}${renderArchivedAnswers()}${tools}`;
  }

  function renderArchivedAnswers() {
    const archived = Core.reportableAttempts(state).filter(attempt => byId.get(attempt.questionId)?.retired);
    if (!archived.length) return '';
    return `<details class="panel study-panel study-details" id="archived-answers"><summary>${t('archivedAnswers')}</summary>
      <div class="result-list">${archived.slice().reverse().map(attempt => {
        const question = byId.get(attempt.questionId);
        return `<details class="study-details"><summary>${taskText(question)}</summary>
          <p class="section-note">${escapeHtml(new Date(attempt.at).toLocaleDateString(locale()))} · ${t('archivedQuestion')} · ${t(attempt.correct ? 'correct' : 'incorrect')}</p>
          ${renderAnswerDetails(question, attempt)}
        </details>`;
      }).join('')}</div></details>`;
  }

  function renderTopicRecord(subject, topic, row, profile) {
    const status = profile && (profile.basis !== 'starting' || profile.evidence > 0)
      ? t(({ starting: 'starting', diagnostic: 'diagnostic', practice: 'practiceLevel' })[profile.basis], { level: profile.level }) : '';
    const period = (label, data) => `<div><dt>${t(label)}</dt><dd>${data.total ? t('correctFraction', data) : '—'}</dd></div>`;
    return `<article class="panel topic-record" data-topic="${topic}">
      <div class="topic-record-heading"><h3>${text(topics[topic])}</h3>${status ? `<span class="tag">${status}</span>` : ''}</div>
      <p>${t('recordTotals', row)}</p>
      ${Science.subjects.includes(subject) ? `<p class="field-help">${profile.retained ? t('scienceRetained', { level: profile.retained }) : t('scienceUnverified')}</p>` : ''}
      <details class="result-evidence"><summary>${t('detailRecord')}</summary><dl class="record-periods">${period('recentPeriod', row.recent)}${period('earlierPeriod', row.previous)}</dl>
      ${profile?.lastBatch ? `<p class="field-help">${t('batchEvidence', profile.lastBatch)}</p>` : ''}
      ${profile?.lastBatch?.pacedRecheck ? `<p class="field-help">${t('paceRecheck')}</p>` : ''}
      ${profile?.equationEvidence && profile.evidence ? `<p class="field-help">${t('equationEvidence', profile.equationEvidence)}</p>`
        : profile?.evidence ? `<p class="field-help">${t(topic === 'reading' ? 'readingEvidence' : 'evidenceProgress', { n: profile.evidence, total: Learning.EVIDENCE_COUNT })}</p>` : ''}
      </details>
      ${button(t('adaptivePractice'), 'topic-practice', 'secondary', `data-subject="${subject}" data-topic="${topic}"`)}
    </article>`;
  }

  function modeLabel(mode, question) {
    if (mode === 'pilot') return t('pilotRoute');
    if (mode === 'practice' && question?.purpose === 'starter') return t('starterResult');
    if (mode === 'spaced' && question?.purpose === 'followup') return t('lessonCheck');
    if (accountEnabled && mode === 'science-ai') return t('sciencePreviewMode');
    return t(({ practice: 'practiceMode', diagnostic: 'diagnosticMode', review: 'reviewMode', ai: 'aiTitle', 'algebra-sample': 'aiSampleMode',
      'science-ai': accountEnabled ? 'scienceAiPreview' : 'scienceAiMode' })[mode] || mode);
  }

  function taskText(q) {
    if(q.subject==='english' && q.wholeId) return 'Complete gap ('+(byId.get(q.wholeId).parts.indexOf(q.id)+1)+').';
    return questionText(q,q.prompt);
  }

  function gapFeedback(q,answer) {
    const marks=Core.evaluateAnswer(q,answer).marks;
    return `<div class="gap-results"><strong>${marks.filter(Boolean).length} / ${marks.length} ${state.language==='zh'?'空正确':'gaps correct'}</strong>
      ${q.fields.map((f,i)=>`<p><b class="${marks[i]?'score-ok':'score-error'}">(${i+1}) ${marks[i]?'✓':'✗'} ${escapeHtml(answer[i])}${marks[i]?'':' → '+escapeHtml(f.expected)}</b><br>${questionText(q,f.reason)}</p>`).join('')}</div>`;
  }

  function passageForm(q,response,graded,score) {
    const body=questionText(q,q.material.body).replace(/\((\d+)\)\s*([a-z]*)_{2,}/gi,(_,n,prefix)=>{
      const i=Number(n)-1, field=q.fields[i];
      return `<label class="gap-slot">(${n}) <input id="numeric-${i}" name="answer-${i}" class="numeric-input" data-numeric-input type="text"
        autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap ${n}" placeholder="${prefix?_.slice(_.indexOf(prefix)):'Gap '+n}" maxlength="${Core.fieldInputLimit(field)}"
        value="${escapeHtml(response[i]??'')}" ${graded?'readonly':''}>${score?(score.marks[i]?' ✓':' ✗'):''}</label>`;
    });
    return `<form id="numeric-answer-form" aria-labelledby="question-title" novalidate lang="en">
      <div class="school-material passage-answers"><strong>${questionText(q,q.material.title)}</strong><div>${body}</div></div>
      ${q.fields.map((f,i)=>f.choices?`<p>(${i+1}) ${escapeHtml(f.choices.join(' / '))}</p>`:'').join('')}
      <p id="numeric-error" class="inline-error" role="alert" hidden>Enter an English word or phrase in every gap.</p></form>`;
  }


  function renderMaterial(question, open = false) {
    const material=question.material;
    if (!material) return '';
    const body=questionCopy(question,material.body);
    const title=questionCopy(question,material.title);
    const table=material.table;
    const cell=value=>typeof value==='number' || typeof value==='string' ? escapeHtml(value) : questionText(question,value);
    return `<details class="school-material" ${open ? 'open' : ''}>
      <summary${open ? ` lang="${escapeHtml(Core.languageTag(title.language))}"` : ''}>${open ? escapeHtml(title.text) : t('schoolMaterial')}</summary>
      <div lang="${escapeHtml(Core.languageTag(body.language))}">${escapeHtml(body.text)}
        ${table?`<div class="physics-data"><table><caption class="sr-only">${escapeHtml(title.text)}</caption>
          <thead><tr>${table.head.map(value=>`<th scope="col">${cell(value)}</th>`).join('')}</tr></thead>
          <tbody>${table.rows.map(row=>`<tr>${row.map(value=>`<td>${cell(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
      </div>
    </details>`;
  }

  function answerLabel(question, response) {
    if (question.fields) {
      return question.fields.map((field, index) => field.type === 'text' ? response[index]
        : questionCopy(question,field.label).text.replace('□', () => response[index])).join(' · ');
    }
    return `${'ABCD'[response]} · ${questionCopy(question,question.options[response]).text}`;
  }

  function expectedLabel(question) {
    return answerLabel(question, question.fields ? question.fields.map(field => field.expected) : question.answer);
  }

  function renderAnswerDetails(question, attempt) {
    if(question.whole) return renderMaterial(question)+gapFeedback(question,Core.responseOf(attempt));
    return `${renderMaterial(question)}<p>${t('yourAnswer', { answer: answerLabel(question, Core.responseOf(attempt)) })}<br>
      ${t('rightAnswer', { answer: expectedLabel(question) })}<br>
      ${questionText(question,question.explanation)}${attempt.hinted ? `<br><strong>${t('hintUsed')}</strong>` : ''}</p>${study.renderEvidence(question)}`;
  }

  // Keep the bank and stored responses unchanged. A blank is the actual input, not a separate glyph.
  const pilotEquations = {
    'pilot-equation-entry': ['3x + 4 = 25','3x'],
    'pilot-equation-next': ['31 = 5x + 6','5x'],
    'pilot-equation-seven@2': ['34 − 4x = 10','−4x']
  };

  function renderNumericFields(question, response, graded, score, hideSolution = false) {
    if(question.whole) return passageForm(question,response,graded,score);
    const contentLanguage=Core.questionLanguage(question,state.language);
    const instruction=(key,values={})=>t(key,values,contentLanguage);
    const textAnswer = question.fields.some(field => field.type === 'text');
    const multi = question.fields.length > 1;
    const equation = pilotEquations[question.id];
    const fields = question.fields.map((field, index) => {
      const written = field.type === 'text';
      const raw = written ? instruction('textFillLabel') : questionText(question,field.label);
      const label = equation ? (index ? 'x' : equation[1]) + ' = □' : raw.replace(/^(第\s*\d+\s*步|Step\s*\d+)\s*[·.:：-]\s*/i,'');
      const [left, unit=''] = label.split('□');
      const purpose = equation ? t(index ? 'solveValue' : 'isolateTerm') : '';
      const step = multi ? t('stepNo',{n:index+1}) : '';
      const input = `<input id="numeric-${index}" name="answer-${index}" class="numeric-input" data-numeric-input type="text"
        ${written ? '' : 'inputmode="decimal"'} autocomplete="off" autocapitalize="off" spellcheck="false"
        placeholder="${instruction(written ? 'typeWord' : 'typeNumber')}" maxlength="${Core.fieldInputLimit(field)}"
        value="${escapeHtml(response[index] ?? '')}" ${graded ? 'readonly' : 'aria-describedby="numeric-help"'}>`;
      return `<div class="answer-step ${written?'written':''}">
        <label for="numeric-${index}">${multi ? `<span class="step-no">${step}</span>` : ''}${purpose ? `<span class="step-purpose">${purpose}</span>` : ''}<span class="step-expression"><span>${left.trim()}</span>${input}${unit.trim() ? `<span class="field-unit">${unit.trim()}</span>` : ''}</span></label>
        ${score ? `<span class="numeric-mark ${score.marks[index] ? 'score-ok' : 'score-error'}">${score.marks[index]
          ? t('numericMarkCorrect') : hideSolution ? t('stepRetry') : t('numericMarkExpected',{ value:field.expected })}</span>` : ''}
      </div>`;
    }).join('');
    return `<form id="numeric-answer-form" aria-labelledby="question-title" novalidate>
      <div class="numeric-fields ${multi ? 'multi' : ''}">${fields}</div>
      ${!graded ? `<p class="question-hint" id="numeric-help">${instruction(textAnswer ? 'textFillHelp' : 'numericHelp')}</p>` : ''}
      <p id="numeric-error" class="inline-error" role="alert" hidden>${instruction(textAnswer ? 'textFillInvalid' : 'numericInvalid')}</p>
    </form>`;
  }

  function renderQuestion() {
    const session = state.active;
    const question = byId.get(session.questionIds[session.index]);
    const pilotStage = Pilot.sessionStage(session);
    const answer = session.answers[question.id];
    const graded = answer !== undefined;

    const diagnostic = session.mode === 'diagnostic';
    const delayedFeedback = Core.hasDelayedFeedback(session.mode);
    const hasHint = !delayedFeedback && Boolean(question.hint);
    const hinted = session.hintedQuestionIds.includes(question.id);
    if (selectedQuestion !== `${session.id}/${question.id}`) {
      selected = null;
      selectedQuestion = `${session.id}/${question.id}`;
    }
    const choice = graded ? answer : selected;
    const score = graded ? Core.evaluateAnswer(question, answer) : null;
    const correct = score?.correct === true;
    const showGrade = graded && !delayedFeedback;
    const guidedMiss = showGrade && !correct && (Core.schedulesLessonCheck(question) || question.purpose === 'followup');
    const nextDay = guidedMiss ? Coach.lessonChecks(state, questions) : [];
    const done = Object.keys(session.answers).length;
    const total = session.questionIds.length;
    const options = !question.fields && question.options.map((option, index) => {
      const correctOption = showGrade && !guidedMiss && index === question.answer;
      const wrongOption = showGrade && index === answer && !correct;
      const chosen = choice === index;
      return `<button type="button" class="option ${chosen ? 'selected' : ''} ${correctOption ? 'correct' : ''} ${wrongOption ? 'incorrect' : ''}"
        role="radio" aria-checked="${chosen}" data-action="choose" data-choice="${index}" tabindex="${chosen || (choice === null && index === 0) ? '0' : '-1'}" ${graded ? 'disabled' : ''}>
        <span class="option-letter" aria-hidden="true">${'ABCD'[index]}</span><span lang="${escapeHtml(Core.languageTag(questionCopy(question,option).language))}">${questionText(question,option)}</span>
        ${correctOption || wrongOption ? `<span class="option-feedback" aria-hidden="true">${correctOption ? '✓' : '×'}</span>` : ''}
      </button>`;
    }).join('');
    const solution = question.whole && showGrade ? gapFeedback(question,answer) : `<p class="answer-line">${t('rightAnswer', { answer: expectedLabel(question) })}</p>
        <p><strong>${t('explanation')}</strong></p><p>${questionText(question,question.explanation)}</p>${study.renderEvidence(question)}`;
    const feedback = delayedFeedback
      ? `<div class="feedback diagnostic-feedback"><h3 id="feedback-title" tabindex="-1">${t(diagnostic ? 'diagnosticSubmitted' : 'focusedSubmitted')}</h3></div>`
      : `<div class="feedback ${correct ? '' : 'wrong'}">
        <h3 id="feedback-title" tabindex="-1">${t(correct ? 'correct' : 'incorrect')}</h3>
        ${!graded || correct ? '' : study.renderClue(question, score, nextDay)}
        ${guidedMiss ? `<details class="study-details"><summary>${t('explanation')}</summary>${solution}</details>` : solution}
      </div>`;
    const exit = pilotStage ? button(t('pilotGoPath'), 'pilot-path', 'ghost', `data-subject="${session.subject}"`) : button(t('exit'), 'home', 'ghost');
    return `<div class="page-heading"><div><p class="eyebrow">${pilotStage ? text(pilotStage.label) : modeLabel(session.mode, question)}</p><h1>${question.exam ? t(tracks[question.exam]) : subjectName(session.subject)}</h1></div>${exit}</div>
    <div class="practice-layout answer-layout">
      <div class="question-top"><span>${t('progress', { current: session.index + 1, total })}</span>
        <span>${t('progressLabel', { subject: subjects.find(item => item.id === session.subject).label[state.language], done, total })}</span></div>
      <div class="progress" role="progressbar" aria-label="${t('answered')}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
        <div class="progress-fill" style="width:${done / total * 100}%"></div>
      </div>
      <section class="panel question-card">
        <div class="question-tags"><span class="tag">${question.subject==="english" && !graded ? escapeHtml(question.practiceBand ? Learning.examTarget(question.exam,question.practiceBand)?.label || question.level : question.level) : text(question.knowledge.label)}</span>
          ${question.aLevelPaper ? `<span class="tag">9709 · Paper ${question.aLevelPaper}</span>` : question.igcseTier ? `<span class="tag">0580 · ${question.igcseTier==='igcse-core'?'Core':'Extended'}</span>` : question.ibTier ? `<span class="tag">IB AA · ${question.ibTier==='ib-aa-sl'?'SL':'HL'}</span>` : ''}
          ${question.physicsCourse ? `<span class="tag">${text(Learning.physicsRoutes.find(route=>route.id===question.physicsCourse).label)}</span>` : ''}
          ${question.bridgeFrom ? `<span class="tag">${chooseLang('通用英语衔接','General English bridge')}</span>` : ''}
          ${question.reviewedSchool ? `<span class="tag">${t('schoolReviewed')}</span>` : ''}
          ${question.ai ? `<span class="tag">${t(accountEnabled ? 'aiPreviewBank' : 'aiGenerated')}</span>` : ''}
          ${question.ai || question.sample || question.format === 'fill' ? `<span class="tag">${t(aiFormats[question.format || 'choice'])}</span>`
            : question.skill ? `<span class="tag">${text(skills[question.skill])}</span>` : ''}</div>
        ${question.whole?'':renderMaterial(question,true)}
        ${pilotStage?.id === 'lesson' ? renderPilotLesson(session.subject, question) : ''}
        <h2 id="question-title" class="question-title" lang="${escapeHtml(Core.languageTag(questionCopy(question,question.prompt).language))}">${pilotEquations[question.id] ? t('equationTitle') + '<span class="equation-display">' + pilotEquations[question.id][0] + '</span>' : taskText(question)}</h2>
        ${question.retired ? `<p class="field-help">${t('archivedQuestion')}</p>` : ''}
        ${question.fields ? renderNumericFields(question, choice || [], graded, showGrade ? score : null, guidedMiss)
          : `<div class="options" role="radiogroup" aria-labelledby="question-title">${options}</div>`}
        ${hasHint && !graded ? `<div class="hint-area">
          ${hinted ? `<p id="question-hint" class="hint-content" tabindex="-1"><strong>${t('hint')}</strong> ${questionText(question,question.hint)}</p>`
            : button(t('showHint'), 'hint', 'secondary', 'aria-expanded="false"')}
        </div>` : ''}
        ${graded ? feedback : ''}
        <div class="question-bottom">
          ${hinted || (!graded && !question.fields) ? `<p class="question-hint">${t(graded ? 'hintUsed' : 'selectHint')}</p>` : ''}
          ${graded ? button(t(session.index === total - 1 ? 'finish' : 'next'), 'next')
            : question.fields ? `<button type="submit" class="button" form="numeric-answer-form">${t('submit')}</button>`
              : button(t('submit'), 'grade', '', selected === null ? 'disabled' : '')}
        </div>
      </section>
    </div>`;
  }

  function renderPilotLesson(subject, question) {
    const [entry] = Pilot.progress(state, Pilot.routes[subject]);
    const attempt = entry.answers[0];
    let hint = '';
    if (attempt && !attempt.correct) {
      const source = byId.get(attempt.questionId);
      const marks = Core.evaluateAnswer(source, Core.responseOf(attempt)).marks;
      hint = text(Pilot.entryHints[subject][marks?.[0] ? 1 : 0]);
    }
    return `<div class="worked-example">
      ${hint ? `<p><strong>${t('pilotPersonalHint')}</strong></p><p>${hint}</p>` : ''}
      <details class="study-details" open><summary>${t('pilotGuided')}</summary><p>${questionText(question,question.explanation)}</p></details>
      <p>${t('pilotTryExample')}</p>
    </div>`;
  }

  function renderMistakes() {
    const mistakes = Core.getMistakes(state, questions);
    const nextDay = Coach.lessonChecks(state, questions);
    const available = subjects.filter(s => s.available && mistakes.some(m=>m.question.subject===s.id));
    if (!available.some(s=>s.id===mistakeFilter)) mistakeFilter='all';
    const filtered = mistakes.filter(item => mistakeFilter === 'all' || item.question.subject === mistakeFilter);
    const counts = new Map(available.map(s=>[s.id,filtered.filter(m=>!m.question.retired && m.question.subject===s.id).length]));
    const next = [...counts].sort((a,b)=>b[1]-a[1])[0];
    if (!mistakes.length) return `${heading(t('mistakes'))}<section class="panel empty-state">
      ${Art.icon('star')}<h2>${t('emptyTitle')}</h2><p>${t('emptyText')}</p>${button(t('start'),'setup')}</section>
      <a class="coach-link" href="#coach">${t('coach')}${Art.icon('arrow')}</a>`;
    return `${heading(t('mistakes'),t('mistakesSub'))}
      <div class="review-actions">
        ${next?.[1] ? button(t('reviewSubject',{subject:subjectName(next[0]),n:next[1]})+Art.icon('arrow'),'review','',`data-subject="${next[0]}"`) : ''}
        <a class="coach-link" href="#coach">${t('coach')}${Art.icon('arrow')}</a>
      </div>
      <div class="filters">${['all',...available.map(s=>s.id)].map(id=>{
        const n = id==='all'?mistakes.length:mistakes.filter(m=>m.question.subject===id).length;
        return `<button class="filter-button ${mistakeFilter===id?'active':''}" data-action="filter" data-filter="${id}" aria-pressed="${mistakeFilter===id}">${id==='all'?t('allSubjects'):subjectName(id)} · ${n}</button>`;
      }).join('')}</div>
      <div class="mistake-list">${filtered.map(({question,attempt,wrongCount})=>`<article class="mistake-card">
        <div class="mistake-meta"><span>${subjectName(question.subject)} · ${text(question.knowledge.label)}</span>
          <span>${t('wrongCount',{n:wrongCount})} · ${escapeHtml(new Date(attempt.at).toLocaleDateString(locale()))}</span></div>
        <h3>${taskText(question)}</h3>
        ${renderMaterial(question)}
        <div class="review-line">
          ${question.retired?`<p class="field-help">${t('archivedQuestion')}</p>`:button(t('reviewOne'),'review-one','secondary',`data-id="${question.id}"`)}
          <details class="review-explain"><summary>${t('reviewDetails')}</summary>
            ${question.whole?gapFeedback(question,Core.responseOf(attempt)):`<p class="mistake-answer">${t('yourAnswer',{answer:answerLabel(question,Core.responseOf(attempt))})}</p>
            ${question.retired?'':study.renderClue(question,attempt,nextDay)}
            <p><strong>${t('rightAnswer',{answer:expectedLabel(question)})}</strong><br>${questionText(question,question.explanation)}</p>`}
          </details>
        </div>
      </article>`).join('')}</div>`;
  }

  function renderPlacementResult(result) {
    if (!result) return '';
    return `<section class="panel placement-result" aria-labelledby="placement-result-title">
      <h2 id="placement-result-title">${t('diagnosticComplete')}</h2>
      <p>${t('diagnosticCaution')}</p>
      ${result.topics ? `<ul>${Object.entries(result.topics).map(([topic, info]) => `<li>
        <strong>${text(topics[topic])}</strong>
        <span>${t('diagnostic', { level: info.level })} · ${t('correctFraction', info)}</span>
      </li>`).join('')}</ul>` : `<p><strong>${t('singleEnglish', { level: result.level })}</strong></p><p>${t('cefrScope')}</p>`}
    </section>`;
  }

  function renderResult() {
    const session = state.sessions.find(item => item.id === resultId) || state.sessions.at(-1);
    if (!session) return `${heading(t('result'))}
      <section class="panel empty-state practice-layout"><p>${t('resultEmpty')}</p>${button(t('start'), 'setup')}</section>`;
    const attempts = state.attempts.filter(attempt => attempt.sessionId === session.id);
    const pilotStage = Pilot.sessionStage(session);
    const wrong = attempts.filter(attempt => !attempt.correct && !byId.get(attempt.questionId)?.retired);
    const placement = Learning.placementResult(state, session);
    const direction = byId.get(session.questionIds[0])?.exam || 'cefr';
    const band = byId.get(session.questionIds[0])?.practiceBand;
    const firstQuestion = byId.get(session.questionIds[0]);
    const mathCourse = firstQuestion?.aLevelPaper ? 'Cambridge International 9709'
      : firstQuestion?.igcseTier ? 'Cambridge IGCSE 0580' : firstQuestion?.ibTier ? 'IB Mathematics AA' : '';
    const physicsCourse = firstQuestion?.physicsCourse && Learning.physicsRoutes.find(route=>route.id===firstQuestion.physicsCourse);
    const scienceCourse=[...Learning.chemistryRoutes,...Learning.biologyRoutes].find(route=>route.id===(firstQuestion?.chemistryRoute || firstQuestion?.biologyRoute));
    const overview = !mathCourse && !physicsCourse && !scienceCourse && (!placement || placement.adaptive) && ['practice','diagnostic'].includes(session.mode) ? Learning.roundProfile(state,session.subject,direction,band) : null;
    const diagnostic = session.mode === 'diagnostic';
    const nextDay = Coach.lessonChecks(state, questions);
    return `<div class="page-heading"><div>
      <p class="eyebrow">${(scienceCourse && text(scienceCourse.label)) || (physicsCourse && text(physicsCourse.label)) || mathCourse || (direction==='cefr' ? subjectName(session.subject) : t(tracks[direction]))}${band ? ' · '+Learning.examTarget(direction,band)?.label : ''}${diagnostic ? '' : ` · ${modeLabel(session.mode, byId.get(session.questionIds[0]))}`}</p>
      <h1>${pilotStage ? text(pilotStage.label) : t(diagnostic ? 'diagnosticFinished' : 'complete')}</h1>
    </div></div>
    <div class="practice-layout">
      <section class="panel result-panel">
        ${pilotStage?.id === 'lesson' ? `<p>${t('pilotDone')}</p>` : `<div class="result-score">${Math.round(session.correct / session.questionIds.length * 100)}<small>%</small></div>
        <span class="section-note">${t('roundAccuracy')}</span>
        <p>${t(pilotStage?.evidence === 'independent' ? 'pilotIndependent' : 'resultSub', { correct: session.correct, total: session.questionIds.length })}</p>`}
        <div class="result-buttons">
          ${pilotStage ? `${button(t('pilotGoPath'), 'pilot-path', '', `data-subject="${session.subject}"`)}
            <a class="button secondary" href="#report">${t('report')}</a>` : `
          ${placement ? button(t('recommendedSet'), 'recommended-set', '', `data-subject="${session.subject}"`)
            : !Learning.latestPlacement(state, session.subject) && byId.get(session.questionIds[0])?.purpose === 'starter'
              ? button(t('findStart', { n: Learning.diagnosticIds(session.subject).length }), 'diagnostic', '', `data-subject="${session.subject}"`) : ''}
          ${button(t('newPractice'), 'subject', placement ? 'secondary' : '', `data-subject="${session.subject}" data-track="${direction}"${band ? ` data-band="${band}"` : ''}`)}
          ${wrong.length ? button(t('reviewWrong'), 'review-result', 'secondary', `data-session="${escapeHtml(session.id)}"`) : button(t('records'), 'records', 'secondary')}
          `}
        </div>
      </section>
      ${renderPlacementResult(placement)}${overview ? breakdown(overview) : ''}
      ${study.renderFocusResult(state, questions, session)}
      <section class="result-list"><h2>${t('answerDetails')}</h2>${session.questionIds.map(id => {
        const question = byId.get(id);
        const attempt = attempts.find(item => item.questionId === id);
        return `<div class="result-row ${attempt.correct ? '' : 'wrong'}">
          <span class="result-status" aria-hidden="true">${attempt.correct ? '✓' : '×'}</span>
          <details>
            <summary><span class="sr-only">${t(attempt.correct ? 'correct' : 'incorrect')} </span>${taskText(question)}</summary>
            ${question.retired ? `<p class="field-help">${t('archivedQuestion')}</p>` : !pilotStage && !attempt.correct && Core.schedulesLessonCheck(question) ? study.renderClue(question, attempt, nextDay) : ''}
            ${renderAnswerDetails(question, attempt)}
            ${question.retired ? '' : study.renderQuestionReport(question, state.flags.find(flag => flag.questionId === id))}
          </details>
        </div>`;
      }).join('')}</section>
    </div>`;
  }

  function confirmAction(title, description, action, values) {
    const dialog = document.getElementById('confirm-dialog');
    if (dialog.open) return Promise.resolve(false);
    document.getElementById('dialog-title').innerHTML = t(title, values);
    document.getElementById('dialog-text').innerHTML = t(description);
    document.getElementById('dialog-cancel').innerHTML = t('cancel');
    document.getElementById('dialog-confirm').innerHTML = t(action);
    dialog.returnValue = '';
    dialog.showModal();
    syncQuestionClock();
    return new Promise(resolve => dialog.addEventListener('close', () => {
      syncQuestionClock();
      resolve(dialog.returnValue === 'confirm');
    }, { once: true }));
  }
  async function begin(options) {
    if (aiRequest) { cancelAiRequest(); render(); }
    const previousId = state.active?.id;
    if (previousId && !await confirmAction('replaceTitle', 'replaceText', 'continue')) return;
    commit(current => {
      if (current.active?.id !== previousId) throw new Error('The active practice changed');
      if (options.automatic) return Core.startSession(current, questions, Learning.automaticRound(current, options));
      if (options.pilotStage) return Pilot.start(current, questions, Pilot.routes[options.subject], options.pilotStage);
      if (options.lessonCheck && !Coach.lessonChecks(current, questions).some(task =>
        task.focus === options.focus && task.ready && task.id === options.ids[0])) throw new Error('The next-day check changed');
      if (options.sample) return Core.startAlgebraSample(current, bank, options.level, options.format);
      if (options.mode==='review' && options.subject==='english' && options.ids) {
        options={...options,ids:[...new Set(options.ids.map(id=>byId.get(id)?.wholeId||id))]};
      }
      if (options.ids) return Core.startSession(current, questions, options);
      const ids = Learning.practiceIds(current, options);
      const count = options.count === 'all' ? ids.length : Number(options.count);
      return Core.startSession(current, questions, { ...options, ids, count });
    });
    showActivePractice();
  }

  function showActivePractice() {
    forceSetup = false;
    selected = null;
    go('practice');
    window.scrollTo(0, 0);
    main.focus();
  }

  function cancelAiRequest() {
    aiRequest?.abort();
    aiRequest = null;
    aiNotice = '';
    aiFailedLevel = '';
  }

  async function beginAi(level) {
    const endpoint = aiEndpoint();
    const science = typeof level === 'object';
    const format = 'mixed';
    if (!level || !canUseAi() || !endpoint || !aiRunsHere() || aiRequest
      || (science ? !scienceAiEnabled() : level !== selectedAiLevel())) return;
    const previousId = state.active?.id;
    const request = new AbortController();
    aiRequest = request;
    aiNotice = '';
    aiFailedLevel = '';
    render();
    announce(t('aiLoading'));
    let timeout;
    let started = false;
    try {
      if (previousId && !await confirmAction('replaceTitle', 'replaceText', 'continue')) return;
      if (aiRequest !== request) return;
      const payload = science ? level : { level, avoid: state.generated.filter(spec => spec.level === level && spec.source !== 'template').slice(-8).map(AI.signature) };
      timeout = setTimeout(() => request.abort(), 25000);
      const headers = { 'Content-Type': 'application/json' };
      if (accountEnabled) Object.assign(headers, { 'X-EachVeya-Request': 'web-v1', 'X-EachVeya-Account': account.id });
      const response = await fetch(science ? (accountEnabled ? '/api/ai/science' : new URL('/api/science', endpoint).href) : endpoint, {
        method: 'POST', headers, credentials: accountEnabled ? 'same-origin' : 'omit',
        signal: request.signal, body: JSON.stringify(payload)
      });
      if (aiRequest !== request) return;
      if (!response.ok) {
        aiNotice = response.status === 429 ? 'aiLimit' : response.status === 422 ? 'aiInvalid'
          : accountEnabled && response.status === 403 ? 'aiPlusOnly' : 'aiFailure';
        return;
      }
      const { questions: items, questionIds } = await response.json();
      if (aiRequest !== request || route() !== 'plan') return;
      if (science) {
        const allowed = new Set(Science.candidates(payload).filter(Science.validate).map(question => question.id));
        if (!Array.isArray(questionIds) || questionIds.length !== 3 || new Set(questionIds).size !== 3 || !questionIds.every(id => allowed.has(id))) {
          aiNotice = 'aiInvalid';
          return;
        }
      } else if (!AI.validateBatch(items, level, state.generated.filter(spec => spec.source !== 'template'))) { aiNotice = 'aiInvalid'; return; }
      commit(current => {
        if (current.active?.id !== previousId) throw new Error('The active practice changed');
        if (science) return Core.startSession(current, questions, { subject: payload.subject, ids: questionIds, count: 3, mode: 'science-ai' });
        return Core.startAiSession(current, bank, level, items, format);
      });
      started = true;
    } catch (_) {
      if (aiRequest === request) aiNotice = 'aiFailure';
    } finally {
      clearTimeout(timeout);
      if (aiRequest === request) {
        aiRequest = null;
        if (aiNotice && !science) aiFailedLevel = level;
        if (started) showActivePractice();
        else if (route() === 'plan') {
          render();
          if (aiNotice) {
            announce(t(aiNotice));
            main.querySelector(science ? '[data-action="science-bank"]' : '[data-action="ai-start"]')?.focus();
          }
        }
      }
    }
  }

  function openSetup(subject, track = 'cefr', band) {
    cancelAiRequest();
    setup = {
      ...setup, subject, topic:'', curriculum:'', track:subject==='english' && Object.hasOwn(tracks,track) ? track : 'cefr',
      level: 'auto', point: '', targets: band ? {...setup.targets,[track]:band} : setup.targets
    };
    forceSetup = true;
    go('practice');
  }
  function announce(message) {
    document.getElementById('announcement').innerHTML = message;
  }
  function reportSetupError(message) {
    const error = document.getElementById('practice-error');
    if (!error) { announce(message); return; }
    error.innerHTML = message;
    error.hidden = false;
  }

  function downloadJson(label, contents) {
    const url = URL.createObjectURL(new Blob([contents], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `EachVeya-${label}${Core.localDate(new Date())}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function importBackup(file) {
    let incoming;
    const owner = account;
    try {
      if (!file || file.size > 12 * 1024 * 1024) throw new Error('invalid_backup');
      incoming = Backup.parse(await file.text(), bank);
    } catch (_) {
      backupStatus = { key: 'backupInvalid' };
    }
    if (incoming) {
      if (owner && !await confirmAction('accountImport', 'accountImportInfo', 'backupImport')) return;
      if (owner !== account) return;
      let added = 0;
      try {
        commit(current => {
          const next = Backup.merge(current, incoming, bank);
          added = next.attempts.length - current.attempts.length;
          return next;
        });
        backupStatus = owner ? { key: 'accountImportDone', n: added } : persistent ? { key: 'backupDone', n: added } : { key: 'backupTemporary' };
        selected = null;

      } catch (error) {
        backupStatus = { key: error.message === 'active_conflict' ? 'backupActive' : 'backupConflict' };
      }
    }
    if (route() === 'records') {
      render();
      document.getElementById('backup-status')?.focus();
    }
  }
  document.getElementById('skip-link').addEventListener('click', event => {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  });
  soundButton.addEventListener('click', () => {
    if (!Sound) return;
    Sound.setEnabled(!Sound.enabled());
    renderSoundToggle();
    announce(t(Sound.enabled() ? 'answerSoundOn' : 'answerSoundOff'));
  });
  const languageSelect=document.getElementById('language');
  for(const [key,locale] of Object.entries(Core.locales)){
    languageSelect.add(new Option(locale.label,key));
  }
  languageSelect.addEventListener('change', event => {
    const language = Core.normalizeLanguage(event.target.value);
    commit(current => ({ ...current, language }));
    render();
  });
  main.addEventListener('change', event => {
    const { id, value } = event.target;

    if (id === 'subject') openSetup(value);
    else if (id === 'exam-target') {
      setup.targets={...setup.targets,[setup.track]:Learning.examTarget(setup.track,value).id};
      render();
    }
    else if (id === 'biology-route' && (value === 'general' || Learning.biologyRoutes.some(route=>route.id===value))) {
      setup.biologyRoute=value;
      render();
    }
    else if (id === 'chemistry-route' && (value === 'general' || Learning.chemistryRoutes.some(route=>route.id===value))) {
      setup.chemistryRoute=value;
      render();
    }
    else if (id === 'physics-route' && (value === 'general' || Learning.physicsRoutes.some(route=>route.id===value))) {
      setup.physicsRoute=value;
      render();
    }
    else if (id === 'math-route' && (value === 'general' || Learning.mathRoutes.some(route => route.id === value))) {
      setup.mathRoute=value;
      render();
    }
    else if (id === 'count' && ['5','10','20'].includes(value)) { setup.count=value; render(); }
    else return;
    document.getElementById(id)?.focus();
  });
  function submitAnswer(response) {
    const sessionId = state.active?.id;
    const questionId = state.active?.questionIds[state.active.index];
    const duration = observedDuration();
    let answer;
    commit(current => {
      if (current.active?.id !== sessionId || current.active?.questionIds[current.active.index] !== questionId) return current;
      const updated = Core.gradeAnswer(current, questions, response, new Date().toISOString(), duration);
      if (updated !== current && !Core.hasDelayedFeedback(current.active.mode)) answer = updated.attempts.at(-1).correct;
      return updated;
    });
    if (!testing && typeof answer === 'boolean') Sound?.play(answer);
    render();
    document.getElementById('feedback-title')?.focus();
  }

  main.addEventListener('input', event => {
    if (!event.target.matches('[data-numeric-input]')) return;
    selected = [...event.target.form.querySelectorAll('[data-numeric-input]')].map(input => input.value);
    event.target.removeAttribute('aria-invalid');
    document.getElementById('numeric-error').hidden = true;
  });

  main.addEventListener('submit', async event => {
    if (event.target.id === 'numeric-answer-form') {
      event.preventDefault();
      const fields = [...event.target.querySelectorAll('[data-numeric-input]')];
      if (fields.every(field => field.readOnly)) return;
      const question = byId.get(state.active?.questionIds[state.active.index]);
      if (!question?.fields) return;
      const invalid = fields.find((field, index) => !Core.evaluateField(question.fields[index], field.value));
      if (invalid) {
        document.getElementById('numeric-error').hidden = false;
        invalid.setAttribute('aria-invalid', 'true');
        invalid.focus();
        return;
      }
      try { submitAnswer(fields.map(field => field.value)); }
      catch (_) { render(); reportSetupError(t('error')); }
      return;
    }
    if(event.target.id==='profile-form' && account) {
      event.preventDefault();
      const form=new FormData(event.target),nickname=form.get('nickname').trim(),avatar=Number(form.get('avatar'));
      if(!/^[\p{L}\p{M}\p{N} _-]*$/u.test(nickname) || nickname.length>20) {
        document.getElementById('profile-error').textContent=chooseLang('请用不超过 20 个字符的文字或数字。','Use up to 20 letters or numbers.');
        return;
      }
      try {account.space.update({nickname,avatar});render();}
      catch(e){document.getElementById('profile-error').textContent=e.message;}
      return;
    }
    if (event.target.id === 'account-form') {
      event.preventDefault();
      if (!accountEnabled || account || auth.busy) return;
      const form = new FormData(event.target);
      const contact = form.get('contact')?.trim();
      if(quickDemo && auth.challenge){
        const code=String(form.get('code')||'').normalize('NFKC').trim();
        if(!/^\d{6}$/.test(code)){
          document.getElementById('account-login-status').textContent=t('needDigits');
          event.target.elements.namedItem('code').focus();return;
        }
        form.set('code',code);
      }
      const method = contact ? (privateEmail ? 'email' : Account.demoMethod(contact)) : null;
      if (!auth.challenge && !method) {
        auth.status = 'accountDemoRequired';
        document.getElementById('account-login-status').innerHTML = t(auth.status);
        const field = event.target.elements.namedItem('contact');
        field.setAttribute('aria-invalid', 'true');
        field.focus();
        return;
      }
      auth.busy = true;
      const submit = event.target.querySelector('button[type="submit"]');
      submit.disabled = true;
      try {
        if (auth.challenge) {
          const profile = await Account.request('/api/verify-code', { challenge: auth.challenge, code: form.get('code') });
          auth.challenge = '';
          sessionChannel?.postMessage('changed');
          try { await openAccount(profile); }
          catch (_) { auth.status = 'accountLoadFailed'; }
        } else {
          const { challenge } = await Account.request('/api/request-code', {
            method, contact, invite: quickDemo?'':form.get('invite').trim()
          });
          auth.challenge = challenge;
          auth.contact=contact; auth.status=quickDemo?'':'accountSent';
        }
      } catch (error) {
        if (error.status === 429) auth.status = 'accountRate';
        else if(error.message==='demo_unavailable') auth.status='demoBlocked';
        else if (error.message === 'test_identity_required') auth.status = 'accountDemoRequired';
        else if (error.message === 'invalid_code') auth.status = 'accountInvalidCode';
        else auth.status = 'accountConnection';
      } finally {
        auth.busy = false;
        if (route() === 'account') { render(); main.querySelector('input')?.focus(); }
      }
      return;
    }
    if (event.target.id === 'plan-form') {
      event.preventDefault();
      const plan = Core.normalizePlan({ enabled: true, goal: document.getElementById('plan-goal').value,
        topic: '', minutes: document.getElementById('plan-minutes').value,
        deadline: document.getElementById('plan-deadline').value });
      commit(current => ({ ...current, plan: Core.normalizePlan({ ...plan, deferred: current.plan?.deferred }) }));
      render();
      announce(t('planSaved'));
      main.querySelector('.today-plan button, .today-plan a')?.focus();
      return;
    }
    if (event.target.id === 'backup-form') {
      event.preventDefault();
      await importBackup(document.getElementById('backup-file').files[0]);
      return;
    }
    if (event.target.id !== 'practice-form') return;
    event.preventDefault();
    const submit = event.target.querySelector('button[type="submit"]');
    if (!submit || submit.disabled) return;
    try {
      await begin({ ...setup, band:Learning.examTarget(setup.track,setup.targets?.[setup.track])?.id, automatic:true });
    }
    catch (_) { reportSetupError(t('noMatch')); }
  });
  main.addEventListener('click', async event => {
    const target = event.target.closest('[data-action]');
    if (!target || target.disabled) return;
    const action = target.dataset.action;
    try {
      if(action==='profile-edit' && account){
        const form=document.getElementById('profile-form');
        form.hidden=!form.hidden;
        target.setAttribute('aria-expanded',String(!form.hidden));
        if(!form.hidden)form.elements.namedItem('nickname').focus();
        return;
      }
      if (action === 'account-demo-phone' || action === 'account-demo-email') {
        if (auth.busy) return;
        const contact = target.form.elements.namedItem('contact');
        contact.value = Account.demoContacts[action === 'account-demo-phone' ? 'phone' : 'email'];
        contact.removeAttribute('aria-invalid');
        auth.status = '';
        document.getElementById('account-login-status').textContent = '';
        target.form.elements.namedItem('invite').focus();
        return;
      }
      if(action==='demo-resend' && quickDemo && auth.challenge && !auth.busy){
        auth.busy=true;
        const form=target.form;
        form.querySelectorAll('button').forEach(b=>b.disabled=true);
        try {
          const contact=auth.contact;
          const result=await Account.request('/api/request-code',{contact,method:Account.demoMethod(contact),invite:''});
          auth.challenge=result.challenge;auth.status='newCodeReady';
        }catch(error){auth.status=error.status===429?'accountRate':'accountConnection';}
        finally{auth.busy=false;if(route()==='account'){render();main.querySelector('[name=code]')?.focus();}}
        return;
      }
      if (auth.busy && action==='account-restart') return;
      if (action === 'account-restart') { auth = { challenge: '', status: '', busy: false }; render(); main.querySelector('input')?.focus(); }
      if(['copy-words','space-export','space-reload','logout-others'].includes(action)) await personalAction(action);
      if (action === 'account-sync') await refreshAccount();
      if (action === 'account-logout') await signOut();
      if (action === 'account-migrate') await migrateGuestAnswers();
      if (action === 'choose') {
        selected = Number(target.dataset.choice);
        render();
        main.querySelector(`[data-choice="${selected}"]`).focus();
      }
      if (action === 'grade') submitAnswer(selected);
      if (action === 'hint') {
        const active = state.active;
        commit(current => {
          if (current.active?.id !== active?.id || current.active?.index !== active?.index) return current;
          return Core.revealHint(current, questions);
        });
        render();
        document.getElementById('question-hint')?.focus();
      }
      if (action === 'next') {
        const active = state.active;
        let advanced = false;
        commit(current => {
          if (current.active?.id !== active?.id || current.active?.index !== active?.index) return current;
          const updated = Learning.tuneNext(Core.advanceSession(current, questions));
          advanced = true;
          return !updated.active && updated.unavailable?.active.length ? Core.normalizeState(updated, bank) : updated;
        });
        if (!advanced) { render(); announce(t('changed')); return; }
        selected = null;
        if (state.active?.id === active.id) { render(); document.getElementById('question-title').setAttribute('tabindex', '-1'); document.getElementById('question-title').focus(); }
        else { resultId = state.sessions.at(-1).id; go('result'); main.focus(); }
      }
      if (action === 'home') go('home');
      if (action === 'records') go('records');
      if (action === 'plan-practice' || action === 'plan-review') {
        const plan = Coach.learningPlan(state, questions);
        const task = action === 'plan-review' ? plan.bankReview : plan.practice;
        if (task && action === 'plan-practice') openSetup(task.subject);
        else if (task) await begin(task);
        else render();
      }
      if (action === 'plan-defer' || action === 'plan-restore') {
        const defer = action === 'plan-defer';
        let changed = false;
        commit(current => {
          const updated = Coach.changeTaskDate(current, Core.questionsForState(bank, current), target.dataset.task, defer);
          changed = updated !== current;
          return updated;
        });
        render();
        if (changed) announce(t(defer ? 'planDeferSaved' : 'planRestoreSaved'));
        main.querySelector('.today-plan button, .today-plan a')?.focus();
      }
      if (['coach-pick', 'coach-continue', 'coach-reset'].includes(action)) {
        const { focus, choice } = target.dataset;
        const [, currentFocus, entry] = location.hash.split('/');
        if (route() !== 'coach' || currentFocus !== focus || !StudyUI.hasDialogue(focus)) return;
        const entryTurn = entry === 'step-2' ? 1 : 0;
        const progress = coachDialogue?.focus === focus && coachDialogue.entryTurn === entryTurn
          ? coachDialogue : { focus, entryTurn, turn: entryTurn, choice: null };
        if (action === 'coach-pick' && progress.choice === null && ['0', '1'].includes(choice)) {
          coachDialogue = { ...progress, choice: Number(choice) };
        } else if (action === 'coach-continue' && progress.turn === 0 && progress.choice !== null) {
          coachDialogue = { ...progress, turn: 1, choice: null };
        } else if (action === 'coach-reset') {
          coachDialogue = { ...progress, turn: 0, choice: null };
        } else return;
        render();
        (document.getElementById('coach-reply') || document.getElementById('coach-dialog-title'))?.focus();
      }
      if (action === 'roadmap-subject' && Object.hasOwn(topicsBySubject, target.dataset.subject)) {
        cancelAiRequest();
        roadmapSubject = target.dataset.subject;
        render();
        main.querySelector(`[data-action="roadmap-subject"][data-subject="${roadmapSubject}"]`)?.focus();
      }
      if (action === 'pilot-path' && Object.hasOwn(Pilot.routes, target.dataset.subject)) {
        roadmapSubject = target.dataset.subject;
        if (location.hash === '#plan/pilot') {
          render();
          document.getElementById('pilot-title')?.focus();
        } else go('plan/pilot');
      }
      if (action === 'pilot-start' && Object.hasOwn(Pilot.routes, target.dataset.subject)) {
        const subject = target.dataset.subject;
        const row = Pilot.progress(state, Pilot.routes[subject]).find(item => item.stage.id === target.dataset.stage);
        if (!row?.ready) { render(); return; }
        roadmapSubject = subject;
        if (Pilot.sessionStage(state.active) === row.stage) showActivePractice();
        else await begin({ subject, pilotStage: row.stage });
      }
      if (action === 'report-window' && Coach.reportWindows.includes(Number(target.dataset.days))) {
        reportDays = Number(target.dataset.days);
        render();
        main.querySelector(`[data-days="${reportDays}"]`)?.focus();
      }
      if (action === 'backup-export') downloadJson('', Backup.serialize(state));
      if (action === 'flag-export') downloadJson('issues-', JSON.stringify(state.flags, null, 2));
      if (action === 'flag-question') {
        const id = target.dataset.id;
        const reason = target.closest('.question-report').querySelector('[data-flag-reason]').value;
        commit(current => Core.flagQuestion(current, byId.get(id), reason));
        render();
        const fresh = [...main.querySelectorAll('[data-action="flag-question"]')].find(item => item.dataset.id === id);
        if (fresh) { fresh.closest('.result-row > details').open = true; fresh.focus(); }
        let message = 'flagSaved';
        const owner = account;
        if (owner) {
          try { await Account.request('/api/feedback', { reason, questionId: id }, owner.id); message = 'accountReportSent'; }
          catch (_) { message = 'accountReportFailed'; }
          if (account === owner) {
            const status = fresh?.closest('.question-report')?.querySelector('[role="status"]');
            if (status) status.innerHTML = t(message);
          }
        }
        announce(t(message));
      }
      if (action === 'resume') { cancelAiRequest(); forceSetup = false; go('practice'); }
      if (action === 'setup') { forceSetup = true; go('practice'); }

      if (action === 'recommended-set') {
        await begin({ subject: target.dataset.subject, automatic:['english','math'].includes(target.dataset.subject),track:'cefr',level: 'auto', format: 'all', count: 5 });
      }
      if (action === 'subject' || action === 'topic-practice') openSetup(target.dataset.subject, target.dataset.track, target.dataset.band);
      if (action === 'ai-start') await beginAi(target.dataset.level);
      if (action === 'ai-sample' && AI.LEVELS.includes(target.dataset.level)) {
        try { await begin({ sample: true, level: target.dataset.level, format: 'mixed' }); }
        catch (_) { reportSetupError(t('aiSampleFailed')); }
      }
      if (action === 'science-ai') await beginAi(scienceRequest());
      if (action === 'science-bank') {
        const request = scienceRequest();
        if (request) {
          const ordered = Learning.practiceIds(state, request);
          const ideas = ordered.filter(id => Object.values(byId.get(id).errorKinds).includes(request.weakness));
          const fresh = new Set(Science.candidates(request).map(question => question.id));
          const ids = [...new Set([...ideas.filter(id => fresh.has(id)), ...ordered])].slice(0, 3);
          if (ids.length) await begin({ subject: request.subject, ids, count: ids.length });
        }
      }
      if (action === 'ai-fallback' && target.dataset.level === requestedAiLevel() && levels.math.includes(target.dataset.level)) {
        await begin({ subject: 'math', topic: 'algebra', level: target.dataset.level, count: 3 });
      }
      if (action === 'lesson' && Object.hasOwn(Lessons.workshops, target.dataset.subject)) {
        const subject = target.dataset.subject;
        const ids = Lessons.roundIds(state, subject);
        await begin({ subject, ids, count: ids.length });
      }
      if (action === 'lesson-check') {
        const task = Coach.lessonChecks(state, questions).find(item => item.focus === target.dataset.focus);
        if (task?.resume) showActivePractice();
        else if (task?.ready) await begin({ subject: focusSkills[task.focus].subject,
          ids: [task.id], count: 1, focus: task.focus, mode: 'spaced', lessonCheck: true });
      }
      if (action === 'focus-practice') {
        const { focus, mode } = target.dataset;
        const profile = Coach.assessment(state, questions)[focus];
        if (profile && mode === 'spaced' && (!profile.due || profile.due > Core.localDate(new Date()))) return;
        const ids = Coach.focusIds(state, focus, mode, undefined, profile);
        if (ids.length) await begin({ subject: focusSkills[focus].subject, ids, count: ids.length, focus, mode });
      }

      if (action === 'diagnostic') {
        const subject = target.dataset.subject;
        const ids = Learning.diagnosticIds(subject);
        await begin({ subject, ids, count: ids.length, mode: 'diagnostic' });
      }
      if (action === 'track') {
        setup.track = target.dataset.track;
        render();
        main.querySelector(`[data-track="${setup.track}"]`)?.focus();
      }
      if (action === 'filter') { mistakeFilter = target.dataset.filter; render(); }
      if (action === 'review' || action === 'review-one') {
        const subject = action === 'review-one' ? byId.get(target.dataset.id).subject : target.dataset.subject;
        const ids = Core.getMistakes(state, questions).filter(item => !item.question.retired && item.question.subject === subject && (action !== 'review-one' || item.question.id === target.dataset.id)).map(item => item.question.id);
        await begin({ subject, ids, count: Math.max(1, ids.length), mode: 'review' });
      }
      if (action === 'review-result') {
        const session = state.sessions.find(session => session.id === target.dataset.session);
        const ids = state.attempts.filter(attempt => attempt.sessionId === session.id && !attempt.correct && !byId.get(attempt.questionId)?.retired).map(attempt => attempt.questionId);
        await begin({ subject: session.subject, ids, count: ids.length, mode: 'review' });
      }
      if (action === 'clear' && !account && await confirmAction('clearTitle', 'clearText', 'clear') && !account) {
        const language = state.language;
        commit(() => ({ ...Core.createState(), language }));
        selected = null;
        resultId = null;
        backupStatus = null;
        setup = { subject: 'english', level: 'auto', topic: '', count: '5', track: 'cefr', format: 'all' };
        render();
      }
    } catch (_) { render(); reportSetupError(t('error')); }
  });
  main.addEventListener('keydown', event => {
    if (!event.target.matches('[role="radio"]') || event.target.disabled) return;
    if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const count = main.querySelectorAll('[role="radio"]').length;
    let choice = Number(event.target.dataset.choice);
    if (event.key === 'Home') choice = 0;
    else if (event.key === 'End') choice = count - 1;
    else choice = (choice + (['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1) + count) % count;
    main.querySelector(`[data-choice="${choice}"]`).click();
  });
  window.addEventListener('hashchange', () => {
    coachDialogue = null;
    cancelAiRequest();
    if (route() !== 'practice') {
      forceSetup = false;
    }
    render();
    const section = { '#plan/checks': 'lesson-checks-title', '#plan/pilot': 'pilot-title' }[location.hash];
    const checks = section && document.getElementById(section);
    if (checks) { checks.focus(); return; }
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  });
  document.addEventListener('visibilitychange', () => {
    syncQuestionClock();
    if (!document.hidden && ['home', 'plan'].includes(route()) && displayedDay !== Core.localDate(new Date())) render();
  });
  window.addEventListener('storage', event => {
    if (account) return;
    if (event.key !== STORAGE_KEY && !LEGACY_STORAGE_KEYS.includes(event.key) && event.key !== null) return;
    setState(loadState());

    selected = null;
    render();
    announce(t('changed'));
  });
  render();
  if (accountEnabled) {
    if (sessionChannel) sessionChannel.onmessage = checkSession;
    window.addEventListener('focus',checkSession);
    window.addEventListener('pageshow',e=>{if(e.persisted) void checkSession();});
    // Don't accept guest edits while a signed-in session is being restored.
    const restoring = document.getElementById('storage-notice');
    restoring.textContent = chooseLang('正在恢复登录状态…','Restoring sign-in…');
    restoring.hidden = false;
    document.body.inert = true;
    main.setAttribute('aria-busy','true');
    void refreshAccount().finally(()=>{
      document.body.inert = false;
      main.removeAttribute('aria-busy');
      updateStorageNotice();
    });
    window.addEventListener('online', () => { if (account?.pending) void flushAccount(account);void account?.space.flush(); });
    window.addEventListener('beforeunload', event => {
      if (!account?.pending && !account?.flushing && !account?.space.busy) return;
      event.preventDefault();
      event.returnValue = true;
    });
  }
  if (testing) {
    const script = document.createElement('script');
    script.src = 'tests.js?v=2.71';
    document.body.appendChild(script);
  }
})();
