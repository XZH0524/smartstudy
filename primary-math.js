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

  // Grade scope and within-unit difficulty are independent of the general L1–L5 scale.
  const units = [];
  function extra(key, zh, en, answer, hintZh, hintEn, why, topic = 'arithmetic') {
    const id = 'grade-math-' + key;
    questions.push({
      id, subject: 'math', topic, level: 'L1', skill: 'application', focusOnly: true,
      curriculumRefs: [], format: 'fill', fields: [{label: bi('填数 □', 'Number □'), expected: answer}],
      prompt: bi(zh, en), hint: bi(hintZh, hintEn),
      explanation: bi(hintZh + ' ' + why, hintEn + ' ' + why)
    });
    return id;
  }
  function extend(key, challenge) {
    const unit = sets.find(item => item.key === key);
    units.push({ grade: String(unit.grade), key, label: unit.label, basic: unit.ids, challenge });
  }
  extend('count', [
    extra('missing-ten','盒里有 1 捆小棒和 7 根散棒，共 17 根。一捆有几根？','One bundle and 7 loose sticks make 17 sticks. How many sticks are in the bundle?',10,'去掉散棒。','Take away the loose sticks.','17 − 7 = 10'),
    extra('between','一个数比 12 大，比 16 小，个位是 4。这个数是几？','A number between 12 and 16 ends in 4. What is it?',14,'列出中间的数，再看个位。','List the numbers between them and check the ones digit.','13, 14, 15 → 14')
  ]);
  extend('add-subtract', [
    extra('birds','树上有 8 只鸟，飞来 6 只，又飞走 5 只。还剩几只？','Eight birds are in a tree. Six arrive and five leave. How many remain?',9,'先加上飞来的，再减去飞走的。','Add the arrivals, then subtract those leaving.','8 + 6 − 5 = 9'),
    extra('marbles','送给同学 4 颗弹珠后，还剩 9 颗。原来有几颗？','You gave away 4 marbles and have 9 left. How many did you start with?',13,'把送出的放回去想一想。','Add back the ones given away.','9 + 4 = 13')
  ]);
  extend('multiply', [
    extra('chairs','6 排座位，每排 7 个，空了 4 个。坐了几人？','There are 6 rows of 7 seats. Four seats are empty. How many are occupied?',38,'从座位总数中减去空位。','Subtract empty seats from all the seats.','6 × 7 − 4 = 38'),
    extra('packs','买 5 袋糖，每袋 8 颗，另送 3 颗。共有几颗？','You buy 5 bags of 8 sweets and get 3 extra. How many in total?',43,'先求袋里的总数，再加上赠送的。','Multiply first, then add the extras.','5 × 8 + 3 = 43')
  ]);
  extend('share', [
    extra('pairs','有 32 张卡片，送出 8 张，剩下的平均分给 4 人。每人几张？','Give away 8 of 32 cards and share the rest equally among 4 people. How many each?',6,'先算还剩几张，再平均分。','Subtract before sharing.','(32 − 8) ÷ 4 = 6'),
    extra('crayons','36 支笔，每盒装 6 支。已经装好 2 盒，还要装几盒？','Pack 36 pens in boxes of 6. Two boxes are full. How many more boxes must you fill?',4,'从总盒数中减去装好的盒数。','Find the total boxes and subtract the two filled.','36 ÷ 6 − 2 = 4')
  ]);
  extend('perimeter', [
    extra('fence','长方形花坛长 9 米、宽 4 米。围一圈留 2 米宽的入口，需要几米围栏？','A 9 m by 4 m garden needs a fence with a 2 m opening. How many metres of fence are needed?',24,'从周长里减去入口宽度。','Subtract the opening from the perimeter.','(9 + 4) × 2 − 2 = 24','geometry'),
    extra('tiles','长 8 米、宽 5 米的地面已铺了 12 平方米。还要铺多少平方米？','A floor is 8 m by 5 m. You tiled 12 square metres. How many square metres remain?',28,'从总面积里减去已经铺好的面积。','Subtract the tiled area from the total area.','8 × 5 − 12 = 28','geometry')
  ]);
  extend('change', [
    extra('notebooks','用 50 元买 3 本单价 8 元的本子和 1 支 6 元的笔，找回几元？','You pay 50 yuan for 3 notebooks at 8 yuan each and a 6-yuan pen. How much change in yuan?',20,'从付款中减去两种商品的总价。','Subtract both purchases from the payment.','50 − (3 × 8 + 6) = 20'),
    extra('books','买 4 本同价书，付了 100 元，找回 12 元。每本几元？','You pay 100 yuan for 4 identical books and get 12 yuan back. How much is each book in yuan?',22,'先求实际花费，再平均分。','Find the amount spent, then divide equally.','(100 − 12) ÷ 4 = 22')
  ]);
  extend('angles', [
    extra('isosceles','等腰三角形的顶角为 46°，每个底角是多少度？','The vertex angle of an isosceles triangle is 46°. How many degrees is each base angle?',67,'两底角相等，先求它们的和。','The base angles are equal. Find their sum first.','(180 − 46) ÷ 2 = 67','geometry'),
    extra('angle-double','三角形的一个角为 35°，另一个角是它的 2 倍。第三个角是多少度？','One angle of a triangle is 35° and another is twice as large. Find the third angle in degrees.',75,'从内角和中减去两个角。','Subtract both known angles from the angle sum.','180 − 35 − 35 × 2 = 75','geometry')
  ]);
  extend('order', [
    extra('mean','三次跳绳的平均成绩为 80 次，前两次分别跳了 76 次和 85 次。第三次跳了几次？','The mean of three skipping counts is 80. The first two counts are 76 and 85. Find the third.',79,'用平均数求总数，再减去已知的两次。','Recover the total from the mean and subtract both known counts.','80 × 3 − 76 − 85 = 79','statistics'),
    extra('brackets','计算 96 ÷ (14 − 6) + 7 × 3。','Calculate 96 ÷ (14 − 6) + 7 × 3.',33,'先算括号，再算乘除。','Do the brackets, then multiplication and division.','96 ÷ 8 + 21 = 33')
  ]);
  extend('fractions', [
    extra('sum','上午走了全程的 1/3，下午走了全程的 1/4。全天走了全程的几分之几？','You walk 1/3 of a route in the morning and 1/4 in the afternoon. What fraction did you walk in total?','7/12','通分后相加。','Use a common denominator and add.','4/12 + 3/12 = 7/12'),
    extra('ribbon','两段丝带分别长 3/5 米和 1/4 米。合起来多少米？','Two ribbons measure 3/5 m and 1/4 m. Find the total in metres.','17/20','用 20 作公分母。','Use 20 as the common denominator.','12/20 + 5/20 = 17/20')
  ]);
  extend('equations', pick('ma-pr-algebra-L2',1,2,3,4));
  function sixth(key, zh, en, basic, challenge) {
    units.push({grade: '6', key, label: bi(zh, en), basic, challenge});
  }
  sixth('percent','百分数与折扣','Percentages and discounts',[
    'ma-n02',
    extra('sale','定价 120 元的书包打八折，现价多少元？','A 120-yuan bag is sold at 80% of its original price. What is the price in yuan?',96,'八折就是付原价的 80%。','Pay 80% of the original price.','120 × 0.8 = 96'),
    extra('percent','40 名同学中有 12 人骑车上学。骑车人数占百分之几？只填百分号前的数。','12 of 40 students cycle to school. What percent is that? Enter the number before the percent sign.',30,'用骑车人数除以总人数。','Divide the number of cyclists by the total.','12 ÷ 40 = 0.3 = 30%')
  ],pick('ma-pr-arithmetic-L3',1,3,5,7));
  sixth('ratio','比与按比分配','Ratios and sharing',[
    'ma-n04',
    extra('ratio-one','红球与蓝球的个数比是 3∶4，红球有 12 个，蓝球有几个？','Red and blue balls are in the ratio 3:4. There are 12 red balls. How many blue balls are there?',16,'红球占 3 份，先求每份有几个。','Red balls make 3 parts. Find one part.','12 ÷ 3 × 4 = 16'),
    extra('ratio-two','把 42 本书按 2∶5 分给甲、乙两组。乙组分到几本？','Share 42 books between A and B in the ratio 2:5. How many does B receive?',30,'乙组占总份数中的 5 份。','B gets 5 parts out of the total.','42 ÷ (2 + 5) × 5 = 30')
  ],[
    extra('ratio-diff','两条绳子的长度比是 3∶5，长绳比短绳长 14 米。长绳长多少米？','The lengths of two ropes are in the ratio 3:5. The longer rope is 14 m longer. Find its length in metres.',35,'长度差对应两条绳子的份数差。','Match the difference in length to the difference in parts.','14 ÷ (5 − 3) × 5 = 35'),
    extra('ratio-rest','甲乙丙三人按 2∶3∶4 分卡片，甲得 12 张。乙和丙共得多少张？','A, B and C share cards in the ratio 2:3:4. A gets 12 cards. How many do B and C get together?',42,'从甲的 2 份算出每份，再合并乙和丙的份数。','Use A’s share to find one part, then combine B and C.','12 ÷ 2 × (3 + 4) = 42'),
    extra('ratio-change','甲、乙原有的钱数比为 5∶3。甲给乙 6 元后，两人钱数相等。甲原有几元？','A and B have money in the ratio 5:3. After A gives B 6 yuan, they have equal amounts. How many yuan did A start with?',30,'甲少了 6 元，乙多了 6 元，原来的差是 12 元。','A loses 6 and B gains 6, so the original difference was 12.','12 ÷ (5 − 3) × 5 = 30')
  ]);
  sixth('circle','圆的面积','Area of circles',[
    'ma-g04',
    extra('circle-radius','圆的半径为 10 厘米，取 π = 3.14。面积是多少平方厘米？','A circle has radius 10 cm. Use π = 3.14. Find its area in square centimetres.',314,'用圆周率乘半径的平方。','Multiply π by the square of the radius.','3.14 × 10 × 10 = 314','geometry'),
    extra('circle-diameter','圆的直径为 20 米，取 π = 3。估算面积是多少平方米？','A circle has diameter 20 m. Estimate its area in square metres using π = 3.',300,'直径的一半是半径。','Halve the diameter for the radius.','20 ÷ 2 = 10, 3 × 10² = 300','geometry')
  ],pick('ma-pr-geometry-L3',1,3,5));
  globalThis.EachVeyaGradeMath = units;
  globalThis.EachVeyaPrimaryMath = sets;
})();
