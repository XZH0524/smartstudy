(function () {
  'use strict';
  const { questions, bilingual: bi } = globalThis.SmartStudyData;
  const sets = [];
  function unit(grade, key, zh, en, ids) {
    sets.push({ grade, key, label: bi(zh, en), ids });
  }
  function pick(family, ...numbers) {
    return numbers.map(number => family + '-' + number);
  }
  function fill(key, zh, en, answer, hintZh, hintEn, whyZh, whyEn) {
    const id = 'primary-math-' + key;
    questions.push({ id, subject: 'math', topic: 'arithmetic', level: 'L1', skill: 'application',
      curriculumRefs: [], focusOnly: true, format: 'fill', fields: [{ label: bi('填数 □', 'Number □'), expected: answer }],
      prompt: bi(zh, en), hint: bi(hintZh, hintEn), explanation: bi(whyZh, whyEn) });
    return id;
  }
  unit(1, 'count', '数的顺序和组成', 'Counting and place value', [
    fill('before-16','16 前面的一个数是几？','Which number comes just before 16?',15,'从 16 往回数一个。','Count back one from 16.','顺着数是 15、16、17。','The sequence is 15, 16, 17.'),
    fill('ten-and-four','1 捆有 10 根小棒，旁边还有 4 根。一共有几根？','A bundle holds 10 sticks. There are 4 loose sticks. How many sticks are there?',14,'先数一整捆，再数散的小棒。','Start with the bundle, then count the loose sticks.','10 加 4 得 14。','10 plus 4 is 14.'),
    fill('middle','从小到大数，18、□、20。中间填几？','Count up: 18, □, 20. What is missing?',19,'从 18 往后数一个。','Count one more than 18.','18 后面是 19，再往后是 20。','19 comes after 18 and before 20.')
  ]);
  unit(1, 'add-subtract', '20 以内的加减法', 'Addition and subtraction within 20', [
    fill('bus','车上有 8 人，又上来 5 人。现在有几人？','There are 8 people on a bus and 5 more get on. How many are on the bus now?',13,'可以先给 8 凑成 10。','Make 10 from 8 first.','把 5 分成 2 和 3，8 加 2 加 3 得 13。','Split 5 into 2 and 3. Then 8 + 2 + 3 = 13.'),
    fill('pencils','盒里有 12 支铅笔，取走 4 支，还剩几支？','A box has 12 pencils. You take out 4. How many remain?',8,'可以先拿走 2 支。','Try taking 2 away first.','先拿走 2 支，还剩 10 支；再拿走 2 支，剩 8 支。','Take away 2 to get 10, then 2 more to get 8.'),
    fill('more','小林有 9 张贴纸，小青有 6 张。小林比小青多几张？','Lin has 9 stickers and Qing has 6. How many more does Lin have?',3,'把两人的贴纸一张对一张地配对。','Match the stickers in pairs.','配成 6 对后，小林还剩 3 张。','After making 6 pairs, Lin has 3 stickers left.')
  ]);
  unit(2, 'multiply', '表内乘法', 'Multiplication facts', pick('ma-pr-arithmetic-L1',1,2,3,5,6,7));
  unit(2, 'share', '平均分与除法', 'Sharing and grouping', [
    fill('share-18','18 颗棋子平均放进 3 个盒子。每盒几颗？','Share 18 counters equally among 3 boxes. How many go in each?',6,'想一想，3 个几合起来是 18？','Three equal groups make 18. How big is each group?','18 ÷ 3 = 6，每盒 6 颗。','18 ÷ 3 = 6 counters per box.'),
    fill('groups-24','24 人做游戏，每 4 人一组。能分成几组？','24 people play a game in groups of 4. How many groups can they make?',6,'试着每次圈出 4 人。','Circle 4 people at a time.','4 × 6 = 24，能分成 6 组。','4 × 6 = 24, so there are 6 groups.'),
    fill('trays','有 5 个盘子，每个放 3 个梨。把这些梨平均分给 3 人，每人分几个？','Five plates hold 3 pears each. Share all the pears equally among 3 people. How many does each get?',5,'先算一共有几个梨。','First find the total number of pears.','共有 15 个梨，15 ÷ 3 = 5。','There are 15 pears and 15 ÷ 3 = 5.')
  ]);
  unit(3, 'perimeter','周长与面积','Perimeter and area',['ma-g01','ma-g07',...pick('ma-pr-geometry-L1',1,3,5)]);
  unit(3, 'change','乘法与购物找零','Shopping and change',pick('fill-math-return-change',1,3,5,7,9));
  unit(4, 'angles','三角形内角','Triangle angles',['ma-g02',...pick('fill-math-triangle-angles',1,4,7,10)]);
  unit(4, 'order','混合运算与平均数','Order of operations and averages',['ma-n07',...pick('b400-math-arithmetic-order',1,2,3)]);
  unit(5, 'fractions','分数加法','Adding fractions',['ma-n01',...pick('ma-pr-arithmetic-L2',1,3,5,7)]);
  unit(5, 'equations','简易方程','Simple equations',pick('ma-pr-algebra-L1',1,3,5,7,9));
  unit(6, 'percent','百分数与折扣','Percentages and discounts',['ma-n02',...pick('ma-pr-arithmetic-L3',1,3,5,7)]);
  unit(6, 'ratio','按比分配与圆的面积','Sharing in a ratio and circle area',['ma-n04','ma-g04',...pick('ma-pr-geometry-L3',1,3,5)]);
  globalThis.EachVeyaPrimaryMath = sets;
})();
