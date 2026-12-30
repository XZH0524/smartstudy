(function () {
  'use strict';
  const { questions, bilingual, topics, levels } = globalThis.SmartStudyData;
  const units = new Map();
  const labels = new Map();
  for (const unit of globalThis.EachVeyaMathUnits) {
    labels.set(unit.key, unit.label);
    for (const stage of ['basic', 'challenge']) {
      for (const id of unit[stage]) units.set(id, { key: unit.key, stage });
    }
  }

  // Stable authoring families, independent of the display language and revision suffix.
  const rules = {};
  function point(topic, key, zh, en, pattern) {
    labels.set(key, bilingual(zh, en));
    (rules[topic] ||= []).push({ key, pattern });
  }
  point('arithmetic','fractions','分数加法','Adding fractions',/common-denominator|arithmetic-L2|ma-n01/);
  point('arithmetic','multiply','表内乘法','Multiplication facts',/arithmetic-L1/);
  point('arithmetic','percent','百分数与折扣','Percentages and discounts',/arithmetic-L[34]|markdown|before-tax|ma-n0[25]/);
  point('arithmetic','order','混合运算','Order of operations',/-order-|ma-n0[38]/);
  point('arithmetic','shopping','购物与单价','Prices and quantities',/per-item|remainder-budget|return-change/);
  point('arithmetic','divisibility','整除与倍数','Divisibility and multiples',/arithmetic-L5|repeated-schedule/);
  point('algebra','quadratic','一元二次方程','Quadratic equations',/algebra-L4|ma-a05/);
  point('algebra','inequality','不等式','Inequalities',/algebra-L5|ma-a04|absolute-integers/);
  point('algebra','model','列方程解决问题','Modelling with equations',/two-prices|longer-side|ticket|plans-meet|crossover|ma-a06/);
  point('algebra','sequence','数列规律','Sequences',/ma-a07/);
  point('algebra','expression','代数式与求值','Algebraic expressions',/negative-input|ma-a0[23]/);
  point('algebra','equations','一元一次方程','Linear equations',/.*/);
  point('geometry','volume','长方体体积','Cuboid volume',/ma-g08/);
  point('geometry','angles','角度计算','Angles',/geometry-L2|angle-|triangle-angles|ma-g0[26]/);
  point('geometry','circle','圆与圆环面积','Circle and annulus area',/geometry-L3|ma-g04/);
  point('geometry','similarity','相似与缩放','Similarity and scaling',/geometry-L4|scale|ma-g05/);
  point('geometry','right-triangle','直角三角形与距离','Right triangles and distances',/geometry-L5|grid-distance|ma-g03/);
  point('geometry','perimeter','周长与面积','Perimeter and area',/geometry-L1|fence|parallelogram|ma-g0[17]/);
  point('statistics','average','平均数','Mean',/statistics-L3|mean|ma-n07/);
  point('statistics','centre','中位数与众数','Median and mode',/statistics-L1|median/);
  point('statistics','probability','概率计算','Probability',/.*/);
  point('functions','linear','一次函数与斜率','Linear functions and slope',/slope|functions-L3|ma-a08/);
  point('functions','composite','复合函数','Composition of functions',/composite|functions-L4/);
  point('functions','parabola','二次函数','Quadratic functions',/functions-L5|optimal-integer|left-branch|fountain/);
  point('functions','piecewise','分段函数','Piecewise functions',/piecewise/);
  point('functions','values','函数值与对应关系','Function values and mappings',/.*/);
  point('grammar','comparison','形容词比较级','Comparatives',/comparison|en-g05/);
  point('grammar','preposition','介词搭配','Prepositions',/calendar-prep|garden-3|journals-4/);
  point('grammar','verb-form','非谓语动词','Non-finite verbs',/verb-pattern|participle-subject|garden-4|journals-1/);
  point('grammar','adverb','副词用法','Adverbs',/adverb-place|journals-3/);
  point('grammar','register','正式语体与改写','Formal register and rewriting',/register-rewrites|nominalisation|en-pr-c2-g/);
  point('grammar','agreement','主谓一致与一般现在时','Agreement and present simple',/agreement|present-simple|g-be-|g-routine|do-support|en-g0[18]|en-dx-a1-g|garden-2/);
  point('grammar','passive','被动语态','Passive voice',/passive|en-g07|journals-2/);
  point('grammar','conditional','条件句与虚拟语气','Conditionals and irrealis',/condition|counterfactual|irrealis|en-g04|en-dx-b[12]-g|en-pr-b2-g1|en-pr-c1-g2|demands/);
  point('grammar','tense','时态与体','Tense and aspect',/past-simple|finished|perfect|since-for|aspect|future-plan|en-g0[36]|en-dx-a2-g|garden-1/);
  point('grammar','clause','从句与衔接','Clauses and cohesion',/relative|connective|concession|contrast|reported|en-pr-b2-g2/);
  point('grammar','inversion','倒装与强调','Inversion and emphasis',/inversion|cleft|immediate-order|en-pr-c1-g1/);
  point('grammar','modal','情态动词','Modal verbs',/can-base|requests|deduction|modal/);
  point('grammar','determiner','限定词与数量表达','Determiners and quantity',/article|demonstrative|amount|possessive|en-g02|free-choice/);
  point('vocabulary','opposites','反义词','Antonyms',/opposites/);
  point('vocabulary','formation','词形变化','Word formation',/word-form|cambridge-(volunteer|festival|repairclub|walking|reviewers|theatre)/);
  point('vocabulary','context','语境选词','Vocabulary in context',/.*/);
  point('reading','judgment','判断与原文是否相符','Identifying claims',/^school-ielts-(?!ferry-|roofs-).*-[1-4]\b/);
  point('reading','headings','段落主旨匹配','Matching headings',/^school-ielts-ferry-/);
  point('reading','summary','摘要与信息填空','Summary completion',/^(school|passage)-ielts-/);
  point('reading','detail','阅读细节定位','Locating details',/reading-details|\b(detail|person|place|time)$/);
  point('reading','evidence','阅读理解与文本依据','Reading and textual evidence',/.*/);

  function tag(q) {
    if (q.aLevelPaper || q.igcseTier || q.ibTier || q.physicsGeneral || q.physicsCourse || q.chemistryGroup || q.biologyGroup) return q;
    if (q.mathPoint) {
      const label=globalThis.EachVeyaGeneralMath.newLabels[q.mathPoint] || labels.get(q.mathPoint);
      if (!label) throw new Error('Unknown math point '+q.mathPoint);
      q.knowledge={id:q.subject+'/'+q.topic+'/'+q.mathPoint,label,
        difficulty:levels[q.subject].indexOf(q.level)+1,stage:'',foundation:false};
      return q;
    }
    const id = q.originalId || q.id;
    const unit = units.get(id);
    const match = rules[q.topic]?.find(rule => rule.pattern.test(id + ' ' + (q.evidenceType || '')));
    const key = q.topic === 'statistics' ? match.key : unit?.key || match?.key || q.topic;
    const rank = levels[q.subject].indexOf(q.level) + 1;
    // Additional two-step items in the original foundation sets were all labelled L1.
    const difficulty = unit?.stage === 'challenge' ? Math.max(2, rank) : rank;
    q.knowledge = { id: q.subject + '/' + q.topic + '/' + key, label: labels.get(key) || topics[q.topic],
      difficulty, stage: unit?.stage || '', foundation: !!unit && !!q.focusOnly };
    return q;
  }
  questions.forEach(tag);
  globalThis.EachVeyaKnowledge = { tag };
})();
