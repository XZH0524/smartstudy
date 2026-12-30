(function () {
  'use strict';
  const { questions, topicsBySubject, levels } = globalThis.SmartStudyData;
  const Core = globalThis.SmartStudyCore;
  const { bank: generalPhysics, domains: physicsDomains } = globalThis.EachVeyaPhysicsGeneral;
  const Science = globalThis.EachVeyaScience;
  const {routes:igcsePhysicsRoutes,domains:igcsePhysicsDomains,banks:igcsePhysicsBanks}=globalThis.EachVeyaPhysicsIGCSE;
  const {routes:advancedPhysicsRoutes,banks:advancedPhysicsBanks}=globalThis.EachVeyaPhysicsCourses;
  const physicsRoutes=[...igcsePhysicsRoutes,...advancedPhysicsRoutes];
  const physicsBanks=new Map([...igcsePhysicsBanks,...advancedPhysicsBanks]);
  const courseBanks={chemistry:globalThis.EachVeyaChemistry,biology:globalThis.EachVeyaBiology};
  const chemistryRoutes=courseBanks.chemistry.routes;
  const biologyRoutes=courseBanks.biology.routes;
  const physicsArea=q=>q.physicsArea || q.topic;
  const byId = new Map(questions.map(question => [question.id, question]));
  const {balanced: englishBanks, category: englishCategory, ieltsBands, targets: examTargets, targetBanks}=globalThis.EachVeyaEnglishBanks;
  const {active:generalMath,categories:mathCategories}=globalThis.EachVeyaGeneralMath;
  const { routes: aLevelRoutes, paperNames: aLevelPaperNames, byPaper: aLevelPapers } = globalThis.EachVeyaALevel;
  const { routes: igcseRoutes, banks: igcseBanks } = globalThis.EachVeyaIGCSE;
  const { routes: ibRoutes, banks: ibBanks } = globalThis.EachVeyaIBAA;
  const tierBanks = new Map([...igcseBanks,...ibBanks]);
  const mathRoutes = [...igcseRoutes,...aLevelRoutes,...ibRoutes];
  const regularEnglishIds = new Set(englishBanks.cefr.map(q=>q.id));
  const EVIDENCE_COUNT = 5;
  const L2_EQUATION_COUNT = 3;
  const ENGLISH_PLACEMENT_LEVELS = levels.english.slice(0, 4);

  function questionIndex(state) {
    return state.generated?.length
      ? new Map(Core.questionsForState(questions, state).map(question => [question.id, question])) : byId;
  }

  function evidenceRows(state, subject) {
    const index = questionIndex(state);
    return Core.reportableAttempts(state).flatMap(attempt => {
      const question = index.get(attempt.questionId);
      if (question?.subject !== subject || typeof attempt.hinted !== 'boolean' || question.diagnosticOnly || question.retired) return [];
      // Repeated review, sample sets and placement do not establish a fresh practice result.
      const practice = (['practice','diagnostic'].includes(attempt.mode) && (!question.focusOnly || question.mathGeneral || question.physicsGeneral || question.physicsCourse || question.chemistryGroup || question.biologyGroup || question.balancedOnly || (question.whole && !question.exam) || question.knowledge.foundation))
        || (attempt.mode === 'ai' && question.ai === true)
        || (attempt.mode === 'science-ai' && question.role === 'practice');
      return [{ attempt, question, practice }];
    });
  }

  function diagnosticIds(subject) {
    const items = questions.filter(question => question.subject === subject && question.diagnosticOnly && !question.retired);
    return [...items].sort((a, b) => levels[subject].indexOf(a.level) - levels[subject].indexOf(b.level)
      || topicsBySubject[subject].indexOf(a.topic) - topicsBySubject[subject].indexOf(b.topic)).map(question => question.id);
  }

  function placementResult(state, session) {
    if (!session || session.mode !== 'diagnostic') return null;
    if(adaptiveCheck(session)) return estimate(state,session);
    const expected = diagnosticIds(session.subject).map(id => byId.get(id).originalId || id);
    const actual = new Set(session.questionIds.map(id => byId.get(id)?.originalId || id));
    if (!expected.length || expected.length !== session.questionIds.length || expected.some(id => !actual.has(id))) return null;
    const answers = new Map(state.attempts.filter(attempt => attempt.sessionId === session.id).map(attempt => [attempt.questionId, attempt]));
    if (session.questionIds.some(id => !answers.has(id))) return null;
    const items = session.questionIds.map(id => ({ ...byId.get(id), correct: answers.get(id).correct }));
    items.sort((a, b) => levels[session.subject].indexOf(a.level) - levels[session.subject].indexOf(b.level));
    const completedAt = session.completedAt;
    if (session.subject === 'math' || Science.subjects.includes(session.subject)) {
      const topics = {};
      for (const topic of topicsBySubject[session.subject]) {
        const [foundation, challenge] = items.filter(item => item.topic === topic);
        if (!foundation || !challenge) continue;
        let recommendation = 'L1';
        if (foundation.correct && challenge.correct) recommendation = session.subject === 'math' ? 'L4' : 'L3';
        else if (foundation.correct || (session.subject === 'math' && challenge.correct)) recommendation = 'L2';
        topics[topic] = { level: recommendation, correct: Number(foundation.correct) + Number(challenge.correct), total: 2 };
      }
      return { completedAt, topics };
    }

    let recommendation = ENGLISH_PLACEMENT_LEVELS[0];
    for (const level of ENGLISH_PLACEMENT_LEVELS) {
      recommendation = level;
      const itemsAtLevel = items.filter(item => item.level === level);
      if (itemsAtLevel.filter(item => item.correct).length < 2) break;
    }
    return { completedAt, level: recommendation };
  }

  function latestPlacement(state, subject) {
    const session = state.sessions.filter(item => item.subject === subject && item.mode === 'diagnostic' && (adaptiveCheck(item)||item.questionIds.every(id=>byId.get(id)?.diagnosticOnly))).at(-1);
    return placementResult(state, session);
  }

  function mathProfile(state, placement = latestPlacement(state, 'math')) {
    return adaptiveProfile(state, 'math', placement);
  }

  function englishProfile(state, placement = latestPlacement(state, 'english')) {
    return adaptiveProfile(state, 'english', placement);
  }

  function subjectProfile(state, subject, placement = latestPlacement(state, subject)) {
    if (Science.subjects.includes(subject)) return scienceProfile(state, subject, placement);
    return adaptiveProfile(state, subject, placement);
  }

  function scienceProfile(state, subject, placement) {
    const rows = Object.fromEntries(topicsBySubject[subject].map(topic => {
      const diagnostic = placement?.topics[topic];
      return [topic, { level: diagnostic?.level || 'L1', basis: diagnostic ? 'diagnostic' : 'starting',
        cutoff: diagnostic ? Date.parse(placement.completedAt) : -Infinity,
        samples: [], evidence: 0, lastBatch: null, retained: null, transfer: null, seen: new Set() }];
    }));
    const reviewed = new Map(state.sessions.filter(session => session.mode === 'spaced').map(session => [session.id, session]));
    for (const { attempt, question, practice } of evidenceRows(state, subject)) {
      const row = rows[question.topic];
      if (Date.parse(attempt.at) < row.cutoff || question.level !== row.level || row.seen.has(question.id)) continue;
      if (practice && question.role === 'practice') {
        row.seen.add(question.id);
        row.samples.push({ ...attempt, error: attempt.correct ? '' : question.errorKinds?.[attempt.choice] });
        row.evidence = row.samples.length;
      } else if (question.role === 'transfer' && attempt.mode === 'spaced' && attempt.hinted === false && reviewed.has(attempt.sessionId)) {
        const anchor = row.samples[0]?.at;
        const completion = reviewed.get(attempt.sessionId).completedAt;
        if (!anchor || Core.localDate(new Date(completion)) <= Core.localDate(new Date(anchor))) continue;
        row.seen.add(question.id);
        row.transfer = attempt.correct;
        if (!attempt.correct) row.retained = null;
      } else continue;
      if (row.samples.length < EVIDENCE_COUNT) continue;
      const batch = row.samples.slice(-EVIDENCE_COUNT);
      const correct = batch.filter(item => item.correct).length;
      const independent = batch.filter(item => item.correct && !item.hinted).length;
      const errors = batch.flatMap(item => item.error ? [item.error] : []);
      const repeated = errors.some((error, index) => errors.indexOf(error) !== index);
      const direction = independent >= 4 && row.transfer === true ? 1 : correct <= 2 && (repeated || row.transfer === false) ? -1 : 0;
      row.basis = 'practice';
      row.lastBatch = { level: row.level, correct, independent, total: EVIDENCE_COUNT };
      if (direction === 0) continue;
      if (direction > 0) row.retained = row.level;
      else row.retained = null;
      const index = levels[subject].indexOf(row.level);
      const level = levels[subject][Math.max(0, Math.min(4, index + direction))];
      row.level = level;
      row.samples = [];
      row.evidence = 0;
      row.transfer = null;
    }
    return Object.fromEntries(Object.entries(rows).map(([topic, { level, basis, evidence, lastBatch, retained }]) =>
      [topic, { level, basis, evidence, lastBatch, retained }]));
  }

  function adaptiveProfile(state, subject, placement) {
    const tiers = levels[subject];
    const adjustments = Object.fromEntries(topicsBySubject[subject].map(topic => [topic, {
      level: placement?.topics?.[topic]?.level ?? placement?.level ?? (subject === 'math' ? 'L2' : 'A1'),
      basis: placement ? 'diagnostic' : 'starting',
      seen: new Set(), samples: [], equations: new Map(), lastBatch: null
    }]));
    const cutoff = placement ? Date.parse(placement.completedAt) : -Infinity;
    const seenPassages = new Set();

    for (const { attempt, question, practice } of evidenceRows(state, subject)) {
      if (!practice || (placement?.adaptive && attempt.sessionId===placement.sessionId) || question.knowledge?.foundation || Date.parse(attempt.at) < cutoff) continue;
      const profile = adjustments[question.topic];
      if (question.level !== profile.level || profile.seen.has(question.id)) continue;
      const byStructure = subject === 'math' && question.topic === 'algebra' && question.level === 'L2';
      if (byStructure && !question.equationFamily) continue;
      const passage = Core.readingPassage(question);
      if (passage && seenPassages.has(passage)) continue;

      profile.seen.add(question.id);
      if (passage) seenPassages.add(passage);
      if (byStructure) profile.equations.set(question.equationFamily, attempt);
      else profile.samples.push(question.whole ? {...attempt,credit:credit(question,attempt)} : attempt);
      const batch = byStructure ? [...profile.equations.values()] : profile.samples;
      const total = byStructure ? L2_EQUATION_COUNT : EVIDENCE_COUNT;
      if (batch.length < total) continue;

      const correct = batch.reduce((n,a)=>n+(a.credit??Number(a.correct)),0);
      const independent = batch.reduce((n,a)=>n+(a.hinted===false ? a.credit??Number(a.correct) : 0),0);
      // Several very fast incorrect answers need more evidence before lowering a level.
      const lowAccuracy = correct <= (byStructure ? 0 : 2);
      const pacedRecheck = lowAccuracy && batch.filter(sample => !sample.correct && sample.durationMs >= 20 && sample.durationMs < 2000).length >= 2;
      const direction = independent >= (byStructure ? total : 4) ? 1 : lowAccuracy && !pacedRecheck ? -1 : 0;
      const index = tiers.indexOf(profile.level);
      profile.lastBatch = { level: profile.level, correct, independent, total };
      if (pacedRecheck) profile.lastBatch.pacedRecheck = true;
      profile.level = tiers[Math.max(0, Math.min(tiers.length - 1, index + direction))];
      profile.basis = 'practice';
      profile.samples = [];
      if (direction !== 0) profile.equations.clear();
    }

    return Object.fromEntries(Object.entries(adjustments).map(([topic, profile]) => {
      const byStructure = subject === 'math' && topic === 'algebra' && profile.level === 'L2';
      const evidence = byStructure ? profile.equations.size : profile.samples.length;
      const equationEvidence = byStructure ? {
        independent: [...profile.equations.values()].filter(sample => sample.correct && sample.hinted === false).length,
        total: L2_EQUATION_COUNT
      } : null;
      return [topic, { level: profile.level, basis: profile.basis, evidence, lastBatch: profile.lastBatch,
        ...(equationEvidence ? { equationEvidence } : {}) }];
    }));
  }

  function englishRecommendations(state, now = new Date()) {
    const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 13);
    const counts = new Map();
    for (const { question, attempt } of Core.getMistakes(state, questions)) {
      if (question.subject === 'english' && !question.exam && !question.retired && Date.parse(attempt.at) >= cutoff && Date.parse(attempt.at) <= now.getTime()) {
        counts.set(question.topic, (counts.get(question.topic) || 0) + 1);
      }
    }
    return topicsBySubject.english.filter(topic => counts.has(topic)).map(topic => ({ topic, count: counts.get(topic) }))
      .sort((a, b) => b.count - a.count);
  }

  // Derived from history, never stored as a second, potentially stale score.
  function pointStats(state, subject, placement = latestPlacement(state, subject)) {
    const cutoff = placement ? Date.parse(placement.completedAt) : -Infinity;
    const seen = new Set();
    const rows = new Map();
    for (const { question: q, attempt, practice } of evidenceRows(state, subject)) {
      if (!practice || Date.parse(attempt.at) < cutoff) continue;
      const key = Core.readingPassage(q) || Core.equationKey(q) || q.originalId || q.id;
      if (seen.has(key)) continue;
      seen.add(key);
      const { id, label, difficulty, stage } = q.knowledge;
      if (!rows.has(id)) rows.set(id, { id, label, topic: q.topic, samples: [] });
      const samples = rows.get(id).samples;
      samples.push({ correct: attempt.correct, independent: attempt.correct && !attempt.hinted,
        fastMiss: !attempt.correct && attempt.durationMs >= 20 && attempt.durationMs < 2000, difficulty, stage });
      if (samples.length > 10) samples.shift();
    }
    for (const row of rows.values()) {
      row.total = row.samples.length;
      row.correct = row.samples.filter(x => x.correct).length;
      row.independent = row.samples.filter(x => x.independent).length;
      row.accuracy = row.correct / row.total;
      row.weak = row.total >= 3 && row.accuracy < 0.8;
    }
    return rows;
  }

  function difficultyFor(q, profile, stats) {
    const tiers = levels[q.subject];
    const base = tiers.indexOf(profile.level) + 1;
    // Retain stricter cross-day science and equation-structure requirements.
    if (Science.subjects.includes(q.subject) || (q.topic === 'algebra' && base === 2)) return base;
    // Do not revert an adjustment when just one answer arrives at the new level.
    const samples = stats?.samples || [];
    for (let end = samples.length; end >= EVIDENCE_COUNT; end--) {
      const batch = samples.slice(end - EVIDENCE_COUNT, end);
      const tier = batch[0].difficulty;
      if (!batch.every(x => x.difficulty === tier)) continue;
      if (tier !== base) return base;
      if (batch.filter(x => x.independent).length >= 4) return Math.min(tiers.length, base + 1);
      if (batch.filter(x => x.correct).length <= 2 && batch.filter(x => x.fastMiss).length < 2) return Math.max(1, base - 1);
      return base;
    }
    return base;
  }

  function practicePool(state, { subject, topic, point, level = 'auto', curriculum = '', format = 'choice', balancedEnglish = false, balancedMath = false }, stats) {
    const auto = level === 'auto';
    const profiles = auto && subjectProfile(state, subject);
    if (auto) stats ||= pointStats(state, subject);
    const available = questions.filter(q => q.subject === subject && !q.retired && !q.diagnosticOnly
      && (!balancedEnglish || regularEnglishIds.has(q.id))
      && (!balancedMath || mathCategories.has(q.id))
      && !(auto && q.subject==='english' && q.fields?.length===1 && q.prompt.en.endsWith('('+q.fields[0].expected+')'))
      && !q.wholeId && (!q.focusOnly || (balancedMath && q.mathGeneral) || (q.physicsGeneral && !q.physicsGeneralArchive) || (topic && q.physicsCourse && !q.physicsCourseArchive) || (q.chemistryGroup && (topic || q.chemistryRoute==='general')) || (q.biologyGroup && (topic || q.biologyRoute==='general')) || q.balancedOnly || (q.whole && !q.exam) || (auto && q.knowledge.foundation))
      && (!curriculum || q.curriculumRefs?.some(ref => ref.curriculum === curriculum))

      && (!topic || q.topic === topic) && (!point || q.knowledge.id === point));
    const matchesFormat = q => format === 'all' || format === (q.fields ? 'fill' : 'choice');
    if (!auto) return available.filter(q => q.level === level && matchesFormat(q));

    const groups = new Map();
    for (const q of available) {
      const key = q.knowledge.id;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(q);
    }
    const result = [];
    for (const [id, group] of groups) {
      const sample = group[0];
      const row = stats.get(id);
      const profile = profiles[sample.topic];
      const target = difficultyFor(sample, profile, row);
      const foundation = group.some(q => q.knowledge.foundation);
      const basics = row?.samples.filter(x => x.stage === 'basic').slice(-5) || [];
      const ready = basics.length >= 3 && basics.filter(x => x.independent).length / basics.length >= 0.8;
      // Short foundation sets span two steps even when the general bank has a single level.
      if (foundation && (profile.basis === 'starting' || row?.weak || basics.length)) {
        const challenges = group.filter(q => q.knowledge.stage === 'challenge');
        const initial = group.filter(q => q.knowledge.stage === 'basic' || (!q.knowledge.stage && q.knowledge.difficulty <= target));
        const setbacks = row?.samples.slice(-3).filter(x => x.stage === 'challenge' && !x.correct).length || 0;
        if (ready && challenges.length && setbacks < 2) result.push(...challenges);
        else if (initial.length) result.push(...initial);
        else result.push(...group.filter(q => q.knowledge.difficulty === target));
        continue;
      }
      const matching = group.filter(q => q.knowledge.difficulty === target);
      if (matching.length) result.push(...matching);
      else if (row?.weak || point || target !== levels[subject].indexOf(profile.level) + 1) {
        // A sparse topic may have no easier item. Never jump to a harder tier to fill a quota.
        const next = Math.max(0, ...group.map(q => q.knowledge.difficulty).filter(n => n <= target));
        result.push(...group.filter(q => q.knowledge.difficulty === next));
      }
    }
    return result.filter(matchesFormat);
  }

  function prioritizePoints(ids, stats) {
    const weak = [...stats.values()].filter(row => row.weak).sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);
    if (!weak.length) return ids;
    const queues = new Map(weak.map(row => [row.id, []]));
    const other = [];
    for (const id of ids) (queues.get(byId.get(id).knowledge.id) || other).push(id);
    const targeted = [];
    const lists = [...queues.values()];
    while (lists.some(list => list.length)) {
      for (const list of lists) if (list.length) targeted.push(list.shift());
    }
    // Reserve three in five positions for weak points. Retain mixed practice and untried-first order.
    const result = [];
    while (targeted.length || other.length) {
      result.push((!other.length || ([0, 2, 4].includes(result.length % 5) && targeted.length) ? targeted : other).shift());
    }
    return result;
  }

  function practiceFamily(question) {
    const scienceModel=question.chemistryModel || question.biologyModel;
    if (scienceModel) return question.subject + ':' + scienceModel;
    if (question.schoolSet) return 'set:' + question.schoolSet;
    if (question.passageId) return 'reading:' + question.passageId;
    if (question.equationFamily) return 'equation:' + question.equationFamily;
    const stem = question.prompt.en.normalize('NFKC').toLowerCase().replace(/\s+/gu, ' ').trim();
    const pattern = stem.replace(/[−+\-]?\d+(?:\.\d+)?/gu, '#');
    return question.topic + ':' + pattern;
  }

  function practiceIds(state, options, random = Math.random) {
    const stats = (!options.level || options.level === 'auto') && pointStats(state, options.subject);
    const pool = practicePool(state, options, stats);
    const topics = topicsBySubject[options.subject];
    const ranked = options.subject === 'english' ? englishRecommendations(state).map(item => item.topic)
      : Science.subjects.includes(options.subject) ? Core.getMistakes(state, pool).map(item => item.question.topic) : [];
    const orderedTopics = [...new Set([...ranked, ...topics])];
    const attempted = new Set(state.attempts.map(attempt => attempt.questionId));
    const families = new Map(pool.map(q => [q.id, practiceFamily(q)]));
    const familyPractice = new Map();
    for (const id of attempted) {
      const question = byId.get(id);
      if (question?.subject !== options.subject) continue;
      const family = practiceFamily(question);
      familyPractice.set(family, (familyPractice.get(family) || 0) + 1);
    }
    const timesPractised = question => familyPractice.get(families.get(question.id)) || 0;
    const ids = [];

    // Finish untried questions in the matching pool before repeating any.
    for (const repeat of [false, true]) {
      const firstIndex = ids.length;
      const queues = orderedTopics.map(topic => {
        const queue = Core.shuffled(pool.filter(question => question.topic === topic && attempted.has(question.id) === repeat), random);
        queue.sort((a, b) => timesPractised(a) - timesPractised(b)
          || Number(Boolean(b.reviewedSchool)) - Number(Boolean(a.reviewedSchool)));
        const represented = new Set();
        const first = [], later = [];
        for (const item of queue) {
          const family = families.get(item.id);
          (represented.has(family) ? later : first).push(item);
          represented.add(family);
        }
        return { first, later };
      });
      for (const phase of ['first', 'later']) {
        const longest = Math.max(0, ...queues.map(queue => queue[phase].length));
        for (let index = 0; index < longest; index++) {
          for (const queue of queues) {
            if (queue[phase][index]) ids.push(queue[phase][index].id);
          }
        }
        if (phase === 'first' && options.format === 'all' && ids.length > firstIndex + 2) {
          const fields = Boolean(byId.get(ids[firstIndex]).fields);
          const other = ids.findIndex((id, index) => index > firstIndex && Boolean(byId.get(id).fields) !== fields);
          if (other > firstIndex + 1) ids.splice(firstIndex + 1, 0, ids.splice(other, 1)[0]);
        }
      }
      if (stats) ids.push(...prioritizePoints(ids.splice(firstIndex), stats));
    }
    return ids;
  }

  function topicProgress(state, now = new Date()) {
    const recentStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
    const previousStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 13);
    const rows = Object.fromEntries(Object.values(topicsBySubject).flat().map(topic => [topic, {
      total: 0, correct: 0, recent: { total: 0, correct: 0 }, previous: { total: 0, correct: 0 }
    }]));
    const questionById = questionIndex(state);

    for (const attempt of Core.reportableAttempts(state)) {
      const question = questionById.get(attempt.questionId);
      if (!question) continue;
      const row = rows[question.topic];
      const at = Date.parse(attempt.at);
      if (at > now.getTime()) continue;
      row.total++;
      row.correct += Number(attempt.correct);
      const period = at >= recentStart ? row.recent : at >= previousStart ? row.previous : null;
      if (period) {
        period.total++;
        period.correct += Number(attempt.correct);
      }
    }
    return rows;
  }

  // Practice and assessment share the same immutable question IDs.
  function area(q) {
    if (q.examArea) return q.examArea;
    if (q.bridgeFrom) return q.fields ? 'bridgeFill' : 'bridgeChoice';
    if (q.exam === 'ielts') return q.fields ? 'summary' : q.judgment ? 'judgment' : 'headings';
    if (q.exam === 'toefl') return q.fields ? 'completion' :
      ['toefl-email','toefl-studio','toefl-fieldtrip','toefl-cafe'].includes(q.schoolSet) ? 'campus' : 'academic';
    if (q.exam === 'cambridge') return !q.fields || q.schoolSet==='cambridge-cloze' ? 'collocation' : q.topic === 'grammar' && q.schoolSet !== 'cambridge-forms' ? 'openGap' : 'formation';
    return q.topic;
  }

  // Keep past single-gap attempts intact. Collapse only the unanswered tail.
  function wholeRound(state) {
    const s=state.active;
    if (s?.subject!=='english' || !['practice','diagnostic','review'].includes(s.mode)) return state;
    const ids=s.questionIds.map((id,i)=>i<s.index || s.answers[id]!==undefined ? id : byId.get(id)?.wholeId || id);
    // An unstarted repeat check can give immediate feedback. Never reclassify
    // submitted answers, dedicated diagnostics or a different exam track.
    const repeat=s.mode==='diagnostic' && !s.index && !Object.keys(s.answers).length &&
      ids.every(id=>byId.get(id) && !byId.get(id).diagnosticOnly && !byId.get(id).exam) &&
      roundProfile(state,'english','cefr').tested;
    if(repeat) return {...state,active:{...s,mode:'practice',questionIds:[...new Set(ids)]}};
    if(ids.every((id,i)=>id===s.questionIds[i])) return state;
    return {...state,active:{...s,questionIds:[...new Set(ids)]}};
  }

  const rank=q=>levels.english.indexOf(q.level);
  const defaultTargets = {ielts:'6.0',toefl:'4.0',cambridge:'first'};
  function examTarget(track,value) {
    const options = examTargets[track];
    return options?.find(option=>option.id===value) || options?.find(option=>option.id===defaultTargets[track]);
  }
  function checkPool(exam, band) {
    const target = examTarget(exam,band);
    return target ? targetBanks[exam].get(target.id) : englishBanks.cefr;
  }
  function englishCoverage(track) {
    const entries = examTargets[track] || levels.english.map(level=>({id:level,label:level}));
    return entries.map(({id:level,label}) => {
      const items = examTargets[track] ? checkPool(track,level) : checkPool('').filter(q => q.level === level);
      const types = {choice:0, fill:0, reading:0};
      for (const item of items) types[englishCategory(item)]++;
      return { level, label, total: items.length, types, bridge: items.filter(q => q.bridgeFrom).length };
    });
  }

  const originalQuestionId = q => q.mathSource || q.bandSource || q.bridgeFrom || q.id;

  function adaptiveCheck(s) {
    const first=byId.get(s?.questionIds[0]);
    return s?.subject==='english' && s.mode==='diagnostic' && [5,10,20].includes(s.questionIds.length)
      && first && !first.diagnosticOnly && !first.exam && first.level==='B1';
  }
  function credit(q,a) {
    if(!q.whole) return Number(a.correct);
    const marks=Core.evaluateAnswer(q,Core.responseOf(a))?.marks;
    return marks ? marks.filter(Boolean).length/marks.length : 0;
  }
  function checkRows(state,s) {
    return state.attempts.filter(a=>a.sessionId===s.id).map(a=>{
      const q=byId.get(a.questionId);
      return {rank:rank(q), pass:!a.hinted && credit(q,a)>=.75};
    });
  }
  function estimate(state,s) {
    const rows=checkRows(state,s);
    if(rows.length!==s.questionIds.length) return null;
    let level='A1';
    levels.english.forEach((name,i)=>{
      const probes=rows.filter(r=>r.rank>=i);
      if(probes.filter(r=>r.pass).length>=Math.max(2,probes.length*.6)) level=name;
    });
    return {level,completedAt:s.completedAt,sessionId:s.id,adaptive:true};
  }
  // A five-item check takes five responses. Longer sets may include one intact passage per ten items.
  function passageLimit(n) { return Math.floor(n/10); }
  function tuneNext(state, random=Math.random) {
    const s=state.active;
    if(s?.subject!=='english'||s.mode!=='diagnostic'||![5,10,20].includes(s.questionIds.length)||!s.index) return state;
    const ids=s.questionIds.slice(), i=s.index, first=byId.get(ids[0]);
    if(!first?.exam && !adaptiveCheck(s)) return state;
    const rows=checkRows(state,s), last=rows.at(-1);
    if(!last || rows.length!==i || s.answers[ids[i]]!==undefined) return state;
    const target=i===1 ? last.rank-(last.pass?1:2) :
      i===2 ? [0,2,3][rows.filter(r=>r.pass).length] :
      last.rank+(last.pass ? (i%5===0?-1:1) : -1);
    const prior=ids.slice(0,i).map(id=>byId.get(id)), seen=new Set(state.attempts.map(a=>byId.get(a.questionId)).filter(Boolean).map(originalQuestionId));
    let best=Infinity, next=ids[i];
    for(const q of Core.shuffled(first.exam && !first.practiceBand ? englishBanks[first.exam] : checkPool(first.exam||'',first.practiceBand),random)){
      if(q.whole && ids.filter((id,j)=>j!==i && id!==q.id && byId.get(id)?.whole).length>=passageLimit(ids.length)) continue;
      if(prior.includes(q)||!!q.fields!==!!byId.get(ids[i]).fields) continue;
      const passage=q.schoolSet||Core.readingPassage(q);
      const cost=100*Math.abs(rank(q)-target)+(seen.has(originalQuestionId(q))?20:0)
        +(passage && prior.some(p=>(p.schoolSet||Core.readingPassage(p))===passage)?10:0)
        +prior.filter(p=>area(p)===area(q)).length+(q.whole && prior.some(p=>p.whole)?8:0);
      if(cost<best){next=q.id;best=cost;}
    }
    const at=ids.indexOf(next);
    if(at>i) ids[at]=ids[i];
    ids[i]=next;
    return {...state,active:{...s,questionIds:ids}};
  }


  function roundProfile(state, subject, track = 'cefr', band) {
    const exam = subject === 'english' && track !== 'cefr' ? track : '';
    const match = q => q?.subject === subject && (q.exam || '') === exam &&
      (!exam || (q.practiceBand ? q.practiceBand === examTarget(exam,band)?.id : !band));
    // Completion survives changes to starting level and round size. Only
    // placementResult decides whether a numeric recommendation is warranted.
    const completed = state.sessions.some(s => s.mode === 'diagnostic' && s.subject === subject &&
      s.questionIds.length && s.questionIds.every(id => match(byId.get(id))));
    const practiceSessions = new Set(state.sessions.filter(s=>s.subject===subject && s.mode==='practice').map(s=>s.id));
    const practiced = new Set();
    const rows = new Map(), seen = new Set();
    for (const a of Core.reportableAttempts(state)) {
      const q = byId.get(a.questionId);
      if (!match(q) || q.retired || !['practice','diagnostic'].includes(a.mode) ||
          (!exam && q.focusOnly && !q.balancedOnly && !q.physicsGeneral && !q.whole && !q.knowledge.foundation && !q.diagnosticOnly) || seen.has(q.id)) continue;
      if(a.mode==='practice' && practiceSessions.has(a.sessionId) && !q.diagnosticOnly) practiced.add(q.wholeId||q.id);
      seen.add(q.id);
      const key = area(q);
      if (!rows.has(key)) rows.set(key, { key, samples: [] });
      const samples = rows.get(key).samples;
      samples.push({...a,credit:credit(q,a)});
      if (samples.length > 12) samples.shift();
    }
    for (const row of rows.values()) {
      row.total = row.samples.length;
      row.correct = row.samples.filter(a => a.correct).length;
      // A single answer never changes the weight. Smooth short runs towards neutral.
      const independent = row.samples.reduce((n,a)=>n+(a.hinted?0:a.credit),0);
      row.need = row.total < 2 ? .5 : (row.total - independent + 1) / (row.total + 2);
    }
    const tested = completed || (subject==='english' && !exam && practiced.size>=5);
    return { exam, tested, rows };
  }

  function mathCoverage() {
    return levels.math.map(level=>{
      const items=generalMath.filter(q=>q.level===level);
      const types={choice:0,fill:0,context:0};
      for(const item of items) types[mathCategories.get(item.id)]++;
      return {level,total:items.length,types};
    });
  }

  function mathCourseRound(state, route, count, random) {
    const bank = tierBanks.get(route.id) || route.papers.flatMap(paper => aLevelPapers[paper-1]);
    const ids = new Set(bank.map(q=>q.id));
    const pool = Core.shuffled(bank, random);
    const evidence = new Map();
    const seen = new Set();
    for (const attempt of Core.reportableAttempts(state)) {
      const q = byId.get(attempt.questionId);
      if (!ids.has(attempt.questionId) || seen.has(q.id) || attempt.mode !== 'practice') continue;
      seen.add(q.id);
      const row = evidence.get(q.knowledge.id) || [];
      row.push(attempt.hinted ? 0 : credit(q, attempt));
      evidence.set(q.knowledge.id, row.slice(-8));
    }
    const need = q => {
      const row = evidence.get(q.knowledge.id) || [];
      return row.length >= 2 ? (row.length + 1 - row.reduce((sum, value) => sum + value, 0))/(row.length+2) : .5;
    };
    const formats = count === 5 ? ['choice','fill'] : ['choice','fill','steps'];
    const selected = new Set(), papers = new Map(), points = new Map();
    for (let i=0; i<count; i++) {
      const format = formats[i%formats.length];
      let best, lowest = Infinity;
      for (const q of pool) {
        if (selected.has(q) || (q.aLevelFormat || q.igcseFormat || q.ibFormat) !== format) continue;
        const score = 1000*(papers.get(q.aLevelPaper) || 0) + (seen.has(q.id) ? 100 : 0)
          + 2*(points.get(q.knowledge.id) || 0) - need(q);
        if (score < lowest) { lowest = score; best = q; }
      }
      if (!best) throw new Error('Not enough questions for the selected math course');
      selected.add(best);
      if(best.aLevelPaper) papers.set(best.aLevelPaper, (papers.get(best.aLevelPaper) || 0)+1);
      points.set(best.knowledge.id, (points.get(best.knowledge.id) || 0)+1);
    }
    return {subject:'math',count,ids:[...selected].map(q=>q.id),mode:'practice'};
  }

  function physicsCoverage(routeId) {
    const bank=physicsBanks.get(routeId);
    const course=physicsRoutes.find(route=>route.id===routeId);
    const domains=course?.areas || (bank?igcsePhysicsDomains:physicsDomains);
    return domains.map(domain=>{
      const items=(bank||generalPhysics).filter(q=>physicsArea(q)===domain.id);
      return {...domain,total:items.length,sound:items.filter(q=>q.physicsSound).length};
    });
  }

  function physicsRound(state,count,random,routeId) {
    const bank=physicsBanks.get(routeId);
    const course=physicsRoutes.find(route=>route.id===routeId);
    const domains=course?.areas || (bank?igcsePhysicsDomains:physicsDomains);
    const pool=Core.shuffled(bank||generalPhysics,random);
    const history=new Map(),seen=new Set();
    for(const attempt of Core.reportableAttempts(state)){
      const q=byId.get(attempt.questionId);
      const matches=bank?q?.physicsCourse===routeId:q?.physicsGeneral;
      if(!matches || attempt.mode!=='practice' || seen.has(q.id)) continue;
      seen.add(q.id);
      const area=physicsArea(q);
      const samples=history.get(area)||[];
      samples.push({rank:q.knowledge.difficulty,passed:attempt.correct&&!attempt.hinted});
      history.set(area,samples.slice(-5));
    }
    const initialRank=course?.rank || (routeId==='igcse-physics-extended'?4:bank?3:2);
    const targets=new Map(domains.map(({id})=>{
      const samples=history.get(id)||[];
      if(samples.length<3) return [id,initialRank];
      const passed=samples.filter(s=>s.passed).length;
      const anchor=Math.round(samples.reduce((sum,s)=>sum+s.rank,0)/samples.length);
      return [id,Math.min(5,Math.max(1,anchor+(passed/samples.length>=.8?1:passed/samples.length<.5?-1:0)))];
    }));
    const selected=new Set(),topics=new Map(),cases=new Map();
    let soundCount=0;
    const pattern=count===5?['choice','fill','data','choice','fill']
      : ['choice','fill','data','fill','choice','data','fill','choice','data','fill'];
    for(let i=0;i<count;i++){
      const format=pattern[i%pattern.length];
      let best,lowest=Infinity;
      for(const q of pool){
        const fitsFormat=bank?q.physicsFormat===format:Boolean(q.fields)===(i%2===0);
        if(selected.has(q) || !fitsFormat) continue;
        const area=physicsArea(q);
        const samples=history.get(area)||[];
        const need=samples.length<3?0:samples.filter(s=>!s.passed).length/samples.length;
        const topicCount=topics.get(area)||0;
        const waveBalance=igcsePhysicsBanks.has(routeId) && q.topic==='waves-light' ? 25*(q.physicsSound?soundCount:topicCount-soundCount+.5):0;
        const score=10000*topicCount+1000*Number(seen.has(q.id))
          +100*(cases.get(bank?q.knowledge.id:q.schoolSet)||0)+5*Math.abs(q.knowledge.difficulty-targets.get(area))+waveBalance-need;
        if(score<lowest){best=q;lowest=score;}
      }
      if(!best) throw new Error('Incomplete general physics bank');
      selected.add(best);
      const area=physicsArea(best);
      topics.set(area,(topics.get(area)||0)+1);
      if(best.physicsSound) soundCount++;
      const family=bank?best.knowledge.id:best.schoolSet;
      cases.set(family,(cases.get(family)||0)+1);
    }
    return {subject:'physics',mode:'practice',count,ids:[...selected].map(q=>q.id)};
  }

  const courseArea=q=>q.chemistryArea || q.biologyArea || q.topic;
  const courseId=q=>q.chemistryRoute || q.biologyRoute;

  function scienceCourseCoverage(subject,route='general') {
    const {routes,domains:defaultDomains,groupsById}=courseBanks[subject];
    const groups=[...groupsById].filter(([,items])=>courseId(items[0])===route);
    const domains=routes.find(course=>course.id===route)?.areas || defaultDomains;
    return groups.map(([id,items])=>({id,total:items.length,domains:domains.map(domain=>({
      ...domain,total:items.filter(q=>courseArea(q)===domain.id).length
    }))}));
  }

  const chemistryCoverage=route=>scienceCourseCoverage('chemistry',route);

  function scienceCourseRound(state,subject,count,random,requestedRoute) {
    const {routes,domains:defaultDomains,groupsById,bank}=courseBanks[subject];
    const course=routes.find(route=>route.id===requestedRoute);
    const route=course?.id || 'general';
    const domains=course?.areas || defaultDomains;
    const pool=Core.shuffled(groupsById.get(route) || bank.filter(q=>courseId(q)==='general'),random);
    const history=new Map(), seen=new Set();
    for(const attempt of Core.reportableAttempts(state).slice().reverse()){
      const q=byId.get(attempt.questionId);
      if((q?.subject!==subject || courseId(q)!==route) || attempt.mode!=='practice' || seen.has(q.id)) continue;
      seen.add(q.id);
      const samples=history.get(courseArea(q))||[];
      if(samples.length<6) samples.push({rank:q.knowledge.difficulty,
        passed:attempt.correct && !attempt.hinted,model:q.chemistryModel || q.biologyModel});
      history.set(courseArea(q),samples);
    }
    const targets=new Map(domains.map(({id})=>{
      const samples=history.get(id)||[];
      const need=samples.length ? samples.filter(sample=>!sample.passed).length/samples.length : .5;
      const models=new Set(samples.map(sample=>sample.model));
      const confirmed=samples.length>=3 && models.size>=2;
      const probe=samples.length>=2 && models.size===1;
      const anchor=confirmed || probe?Math.round(samples.reduce((sum,sample)=>sum+sample.rank,0)/samples.length):3;
      const shift=confirmed || probe ? (need<=.2?1:need>=.6?-1:0) : 0;
      return [id,{need:confirmed?need:.5,rank:Math.max(1,Math.min(5,anchor+shift)),probeModel:probe?samples[0].model:null}];
    }));
    const selected=new Set(), totals=new Map(), families=new Map();
    const pattern=['choice','fill','data','fill','choice','data','fill','choice','data','fill'];
    for(let index=0;index<count;index++){
      let best,lowest=Infinity;
      for(const q of pool){
        if((q.chemistryFormat || q.biologyFormat)!==pattern[index%pattern.length] || selected.has(q)) continue;
        const {need,rank,probeModel}=targets.get(courseArea(q));
        const distance=course?0:Math.abs(rank-q.knowledge.difficulty);
        const model=q.chemistryModel || q.biologyModel;
        const score=1000*(totals.get(courseArea(q))||0)+30*Number(seen.has(q.id))+
          40*Number(model===probeModel)+20*(families.get(model)||0)+9*distance-need;
        if(score<lowest){best=q;lowest=score;}
      }
      if(!best) throw new Error('Incomplete '+subject+' bank');
      selected.add(best);
      totals.set(courseArea(best),(totals.get(courseArea(best))||0)+1);
      const family=best.chemistryModel || best.biologyModel;
      families.set(family,(families.get(family)||0)+1);
    }
    return {subject,mode:'practice',count,ids:[...selected].map(q=>q.id)};
  }

  function automaticRound(state, { subject, track, count, band, mathRoute, physicsRoute, chemistryRoute, biologyRoute }, random = Math.random) {
    const n = Number(count);
    if (![5,10,20].includes(n)) throw new Error('Unsupported round size');
    if(subject==='physics') return physicsRound(state,n,random,physicsRoute);
    if(courseBanks[subject]) return scienceCourseRound(state,subject,n,random,subject==='chemistry'?chemistryRoute:biologyRoute);
    const route = subject === 'math' && mathRoutes.find(item => item.id === mathRoute);
    if (route) return mathCourseRound(state, route, n, random);
    const { exam, tested, rows } = roundProfile(state, subject, track, band);
    const probe=subject==='english' && !tested;
    const seen = new Map(state.attempts.map((a,i) => {
      const question = byId.get(a.questionId);
      return [question ? originalQuestionId(question) : a.questionId,i+1];
    }));
    const pool = exam || probe ? Core.shuffled(checkPool(exam, band), random)
      : practiceIds(state, {subject, level:'auto', format:'all', balancedEnglish:subject==='english', balancedMath:subject==='math'}, random).map(id => byId.get(id));
    const need = q => tested ? rows.get(area(q))?.need ?? .5 : .5;
    // Measure format performance from actual attempts. A new skill label
    // should not dilute evidence from multiple answers of the same format.
    const samples = [...rows.values()].flatMap(row=>row.samples);
    const formatNeed = fill => {
      const matching = samples.filter(attempt=>Boolean(byId.get(attempt.questionId)?.fields)===fill);
      if (matching.length < 2) return .5;
      const independent = matching.reduce((sum,attempt)=>sum+(attempt.hinted?0:attempt.credit),0);
      return (matching.length - independent + 1) / (matching.length + 2);
    };
    const delta = formatNeed(true) - formatNeed(false);
    const fillCount = Math.max(Math.ceil(.2*n),Math.min(Math.floor(.8*n),Math.round(n*(.5+.65*delta))));
    const selected = [], counts = new Map(), materials = new Map();
    const stats = exam ? new Map() : pointStats(state,subject);
    const used = new Set();
    for (let i=0; i<n; i++) {
      const fill = Math.floor((i+1)*fillCount/n) > Math.floor(i*fillCount/n);
      let best, score = Infinity;
      const needsContext=subject==='math' && Boolean(fill) && !selected.some(q=>mathCategories.get(q.id)==='context');
      for (const q of pool) {
        if (used.has(q.id) || (q.whole && selected.filter(p=>p.whole).length>=passageLimit(n))) continue;
        const skill = area(q);
        const material = q.schoolSet || Core.readingPassage(q);
        const taken = material ? materials.get(material) || 0 : 0;
        const weakPoint = stats.get(q.knowledge.id)?.weak;
        const weight = .25 + 2*need(q);
        const cost = (seen.has(originalQuestionId(q)) ? 10000 + seen.get(originalQuestionId(q))/(state.attempts.length+1) : 0)
          + (Boolean(q.fields) !== fill ? 200000 : 0)
          + (needsContext && mathCategories.get(q.id)!=='context' ? 20000 : 0)
          + (probe ? 15000*Math.abs(rank(q)-[2,1,3,4,5][i%5]) : 0)
          + (probe && !exam && !i && q.topic!=='reading'?5:0)
          + (q.whole && selected.some(v=>v.whole)?10:0)
          + ((counts.get(skill)||0)+.8)/weight
          + (weakPoint ? -1.5 : 0) + (!exam && (counts.get(skill)||0) >= Math.ceil(n*.6) ? 15 : 0)
          + (exam ? (taken >= 2 ? 1 : taken ? -.35 : 0) : taken * 2);
        if (cost < score) { best=q; score=cost; }
      }
      if (!best) break;
      selected.push(best);
      used.add(best.id);
      counts.set(area(best),(counts.get(area(best))||0)+1);
      const key=best.schoolSet || Core.readingPassage(best);
      if(key) materials.set(key,(materials.get(key)||0)+1);
    }
    // Keep related questions together without reordering saved rounds.
    const order = new Map();
    for (const q of selected) if (!order.has(q.schoolSet || q.id)) order.set(q.schoolSet || q.id,order.size);
    if(!probe) selected.sort((a,b)=>order.get(a.schoolSet||a.id)-order.get(b.schoolSet||b.id));
    if (selected.length !== n) throw new Error('Not enough questions');
    return { subject, count:n, ids:selected.map(q=>q.id), mode:tested?'practice':'diagnostic' };
  }


  globalThis.SmartStudyLearning = {
    roundProfile, automaticRound, tuneNext, wholeRound, mathCoverage, scienceCourseCoverage, biologyRoutes, chemistryCoverage, chemistryRoutes, physicsCoverage, physicsRoutes, mathRoutes, aLevelPaperNames, englishCoverage, examTargets, examTarget,
    EVIDENCE_COUNT, diagnosticIds, placementResult, latestPlacement, mathProfile,
    englishRecommendations, englishProfile, subjectProfile, pointStats, practicePool, practiceIds, practiceFamily, topicProgress
  };
})();
