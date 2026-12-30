(function () {
  'use strict';
  const { questions, levels, bilingual } = globalThis.SmartStudyData;
  const { parseNumber } = globalThis.EachVeyaAi;
  const answerLabel=bilingual('答案 □','Answer □');
  const contexts = `
museum-lockers|博物馆储物柜|博物馆有 4 排储物柜，每排 6 个。今天有 5 个停用。|安装了多少个储物柜？=4×6＝24 个。|今天有多少个储物柜可用？=24−5＝19 个。|可用的柜子已有 14 个放了包，还有几个空着？=19−14＝5 个。
bus-timetable|公交时刻|公交车 09:40 出发，25 分钟后到图书馆，再过 15 分钟到公园。|从出发到公园一共多少分钟？=25＋15＝40 分钟。|车到图书馆时，已经过了 10:00 几分钟？=09:40 到 10:00 有 20 分钟，25−20＝5 分钟。|有人 10:12 到公园站，要等几分钟？=车在 10:20 到，等待 8 分钟。
label-rule|托盘标签|打包站用 y＝x＋7 将托盘编号 x 转为标签编号 y。|9 号托盘的标签编号是多少？=9＋7＝16。|标签编号是 25，对应几号托盘？=25−7＝18。|托盘乙的编号比甲大 4，标签编号相差多少？=两者都加 7，差仍为 4。
tokens|游戏代币|一名游客有 18 枚代币。玩 x 局后，剩下 18−2x 枚。|玩 4 局还剩多少枚？=18−2×4＝10。|还剩 12 枚时，一共玩了几局？=用了 6 枚，每局 2 枚，共 3 局。|最多能玩几局？=18÷2＝9 局。
rectangle-gate|花园围栏|长方形围地长 9 米、宽 4 米，其中一段 2 米长的边界安装了门。|面积是多少平方米？=9×4＝36 平方米。|包含门在内的边界总长是多少米？=2×(9＋4)＝26 米。|不算门，需要多少米围栏？=26−2＝24 米。
triangular-flags|三角小旗|甲旗底边两端的角为 90° 和 35°。乙旗底边两端的角都是 60°。|甲旗第三个角是多少度？=180−90−35＝55°。|乙旗第三个角是多少度？=180−60−60＝60°。|两面旗的六个角中，恰好是 60° 的有几个？=乙旗的三个角都是 60°，甲旗没有。
bike-sets|自行车与车轮|自行车数量：1、2、3、4 辆。对应车轮数量：2、4、6、8 个。每辆车规格相同。|3 辆自行车对应几个车轮？=查表可得 6 个。|车轮数为 8 对应几辆自行车？=查表可得 4 辆。|按同一规律，6 辆自行车有几个车轮？=每辆有 2 个，6×2＝12 个。
pool-table|游泳计圈|第 5、10、15 分钟时，累计分别游了 4、8、12 圈。泳速保持不变。|到第 10 分钟时游了几圈？=查表可得 8 圈。|第 5 分钟到第 15 分钟之间游了几圈？=12−4＝8 圈。|到第 20 分钟时累计游了几圈？=每 5 分钟游 4 圈，再加 4 圈得 16 圈。
library-visits|图书馆访客|图书馆连续五天的访客数分别为 12、20、8、16、14 人。|五天访客数的中位数是多少？=排序为 8、12、14、16、20，中间是 14。|五天访客数的极差是多少？=20−8＝12。|五天共有多少人次到访？=12＋20＋8＋16＋14＝70。
caps-in-box|抽瓶盖|袋里有 5 个蓝色、3 个绿色和 2 个红色瓶盖。随机取出一个。|袋里一共有几个瓶盖？=5＋3＋2＝10 个。|绿色瓶盖占全部的几分之几？=10 个中有 3 个绿色，占 3/10。|抽到的不是红色的概率是多少？用分数表示。=10 个中有 8 个不是红色，概率是 4/5。
recipe-ratio|按人数调配用料|做 6 份需要 240 克面粉和 90 克糖。用料与份数成正比。|做 9 份需要多少克面粉？=240×9/6＝360 克。|做 4 份需要多少克糖？=90×4/6＝60 克。|用 400 克面粉，按相同比例最多能做多少整份？=每份用 40 克，400÷40＝10 份。
bike-distance|骑行分段|路线全长 48 千米。第一段占全程的 3/8，第二段占全程的 1/4，剩下的是第三段。|第一段有多长？单位为千米。=48×3/8＝18 千米。|第三段有多长？单位为千米。=前两段共 18＋12＝30 千米，剩下 18 千米。|骑完第二段时，已经骑完全程的几分之几？=3/8＋1/4＝5/8。
parcel-weight|箱子和包裹|空箱重 4 千克，装入 3 个质量相同的包裹后，箱和包裹共重 25 千克。|3 个包裹共重多少千克？=25−4＝21 千克。|每个包裹重多少千克？=21÷3＝7 千克。|同一个箱子装 5 个这样的包裹，共重多少千克？=4＋5×7＝39 千克。
siblings|游戏得分|小森的积分是小美的两倍，小凯比小美多 5 分，三人共 49 分。|小美有多少分？=设小美有 x 分，x＋2x＋(x＋5)＝49，得 x＝11。|小森有多少分？=2×11＝22 分。|小美和小凯一共有多少分？=11＋(11＋5)＝27 分。
courtyard-scale|庭院比例图|图上 1 厘米代表实际 3 米。长方形庭院在图上长 5 厘米、宽 4 厘米。|庭院实际长多少米？=5×3＝15 米。|庭院实际周长是多少米？=实际长宽为 15 米和 12 米，周长为 54 米。|庭院实际面积是多少平方米？=15×12＝180 平方米。
paver-split|步道铺砖|长方形步道长 12 米、宽 5 米。其中一端长 3 米、宽 5 米的区域铺红砖，其余铺灰砖。|红砖区域面积是多少平方米？=3×5＝15 平方米。|灰砖区域面积是多少平方米？=12×5−15＝45 平方米。|灰砖区域占整个步道的几分之几？=45/60＝3/4。
shared-hire|器材租借|租借器材要付固定费用和每小时费用。2 小时总费用 14 积分，5 小时总费用 26 积分。|每多借一小时要增加多少积分？=(26−14)÷(5−2)＝4 积分。|固定费用是多少积分？=14−2×4＝6 积分。|租 8 小时一共要付多少积分？=6＋8×4＝38 积分。
degrees-reading|室温变化|08:00、10:00、12:00 的室温分别为 16°C、20°C、24°C。假设温度以恒定速率上升。|室温每小时上升多少摄氏度？=每两小时升高 4°C，每小时升高 2°C。|11:00 的室温是多少摄氏度？=20＋2＝22°C。|按该速率，08:00 过后几小时达到 25°C？=(25−16)÷2＝9/2 小时。
mystery-spinner|随机抽数字卡|箱中六张卡片分别写着 1、2、2、3、4、6。随机抽一张。|抽中偶数的概率是多少？=6 张中有 4 张是偶数，4/6＝2/3。|抽中大于 2 的数的概率是多少？=6 张中有 3 张符合，概率是 1/2。|六个数的平均数是多少？=总和是 18，18÷6＝3。
missing-reading|水量观测|五次观测读数的平均数是 18，其中四次为 12、16、20、22。|五次读数总和是多少？=18×5＝90。|缺失的读数是多少？=90−(12＋16＋20＋22)＝20。|去掉最小读数，其余四个的平均数是多少？=(90−12)÷4＝39/2。
changing-budget|工作坊预算|预算总计 840 积分。先拿出预算的 25% 买工具，再拿出剩余款项的 20% 买安全用品，其余买材料。|工具花了多少积分？=840×25%＝210。|安全用品花了多少积分？=(840−210)×20%＝126。|材料费用占原始预算的百分之多少？=(840−210−126)÷840＝60%。
tiered-shipping|两种运费方案|甲方案前 4 千克收 12 积分，超出部分每千克收 3 积分。乙方案每千克收 2 积分，另收固定费 8 积分。只看不少于 4 千克的整数质量。|9 千克按甲方案要花多少积分？=12＋(9−4)×3＝27。|包裹重多少千克时，两种方案费用相等？=设质量 m，甲费用为 3m，乙为 2m＋8，解得 m＝8。|寄 14 千克时，较便宜的方案能省多少积分？=两种方案分别是 42 和 36 积分，相差 6。
cafe-orders|咖啡馆点单|2 份汤和 1 份三明治共 13 积分。1 份汤和 3 份三明治共 19 积分。|一份三明治多少积分？=第二笔费用翻倍后减第一笔，剩 5 份三明治共 25 积分，单价是 5。|一份汤多少积分？=13−5＝8 积分是两份汤，单价是 4。|4 份汤和 2 份三明治多少积分？=恰好是第一笔订单的两倍，费用为 26。
rope-pieces|剪绳子|一根绳子剪成三段。中段比最短段长 8 厘米，最长段是最短段的两倍。总长 104 厘米。|最短段长多少厘米？=设最短段长 x，x＋(x＋8)＋2x＝104，得 x＝24。|中段长多少厘米？=24＋8＝32 厘米。|最长段比中段长多少厘米？=最长段长 48 厘米，48−32＝16 厘米。
park-diagonal|广场小路|长方形广场长 12 米、宽 9 米。一条小路走对角线，另一条小路沿一条长边和一条宽边走。|对角线小路长多少米？=由勾股定理，长度为 √(9²＋12²)＝15 米。|沿边的小路比对角线长多少米？=12＋9−15＝6 米。|若图上 1 厘米代表 3 米，对角线在图上长多少厘米？=15÷3＝5 厘米。
matching-shadows|测量塔高|在水平地面上，一根 1.5 米长的竖杆的影长为 2 米。同一时刻，塔的影长为 16 米。|塔高多少米？=影长是竖杆影长的 8 倍，塔高为 1.5×8＝12 米。|塔高与塔影长之比是多少？用分数表示。=12/16＝3/4。|此时一根 3 米长的竖杆影长多少米？=杆长是原来的两倍，影长也加倍为 4 米。
solar-output|两只水箱|开始时甲箱有 12 升水，每分钟增加 6 升；乙箱是空的，每分钟增加 9 升。两箱持续进水 20 分钟。|经过多少分钟，两箱水量相同？=6t＋12＝9t，得 t＝4。|第 9 分钟时，乙箱比甲箱多多少升水？=9×9−(6×9＋12)＝15 升。|甲箱达到 90 升时，经过了多少分钟？=(90−12)÷6＝13 分钟。
transfer-window|车站停车费|前 2 小时每小时收 3 积分，超出部分每小时收 5 积分。不足一小时按比例计费。|停 4 小时需多少积分？=2×3＋2×5＝16。|停 90 分钟需多少积分？=90 分钟为 1.5 小时，1.5×3＝9/2。|恰好付 21 积分能停车几小时？=前两小时付 6 积分，余 15 积分还能停 3 小时，共 5 小时。
quiz-average|合并两组成绩|甲组有 12 人，平均分为 15。乙组有 8 人，平均分为 20。两组没有重复成员。|乙组总分是多少？=8×20＝160。|两组的总平均分是多少？=(12×15＋8×20)÷20＝17。|甲组一名得 17 分的学生退出，剩下成员的平均分是多少？=退出的分数等于原平均值，剩余平均分仍为 17。
marble-pair|不放回抽球|袋中有 3 个红球和 2 个蓝球。随机抽两次，每次只抽一个，抽出后不放回。|两次都抽到红球的概率是多少？=(3/5)×(2/4)＝3/10。|先红后蓝的概率是多少？=(3/5)×(2/4)＝3/10。|一红一蓝、不计顺序的概率是多少？=两种顺序的概率各为 3/10，合计 3/5。
reverse-pricing|折扣与服务费|桌游先打八折，再在折后价上加收 10% 服务费。最终付了 132 积分。|最终付款是原价的几分之几？=0.8×1.1＝0.88，即 22/25。|桌游原价是多少积分？=132÷(22/25)＝150。|实际付款比原价少多少积分？=150−132＝18。
tank-share|两台水泵注水|甲泵单独注满水箱要 6 小时，乙泵单独注满要 3 小时。两泵一起工作 1 小时后，只留甲泵继续。|第一个小时注满了全箱的几分之几？=1/6＋1/3＝1/2。|甲泵还需要几小时注满？=(1/2)÷(1/6)＝3 小时。|如果两泵始终同时工作，会比实际方案少用几小时？=同时工作需 2 小时，实际用了 4 小时，少用 2 小时。
garden-width|长方形花园|花园面积为 84 平方米，长比宽多 5 米。|宽是多少米？=设宽为 w，方程 w(w＋5)＝84，取正根 w＝7。|长是多少米？=7＋5＝12 米。|花园的边界总长是多少米？=2×(7＋12)＝38 米。
odd-numbers|连续正奇数|两个连续的正奇数乘积是 195，设较小的奇数为 n。|较小的奇数是多少？=n(n＋2)＝195，符合条件的正因数是 13 和 15。|两个数的和是多少？=13＋15＝28。|较大数的平方比较小数的平方大多少？=15²−13²＝(15−13)(15＋13)＝56。
poster-border|海报留白|海报长 32 厘米、宽 24 厘米。居中的图像四周各留出 2 厘米宽的边。|图像面积是多少平方厘米？=图像长 28 厘米、宽 20 厘米，面积 560 平方厘米。|边框面积是多少平方厘米？=32×24−560＝208 平方厘米。|边框占整张海报面积的几分之几？=208/768＝13/48。
similar-model|相似容器|两个封闭容器形状相似。小容器高 12 厘米、外表面积 160 平方厘米、体积 256 立方厘米。大容器高 18 厘米。|从小容器到大容器的长度比例是多少？=18/12＝3/2。|大容器的外表面积是多少平方厘米？=160×(3/2)²＝360。|大容器的体积是多少立方厘米？=256×(3/2)³＝864。
lighting-curve|舞台灯光|舞台灯亮度用 B(t)＝36−(t−6)² 表示，t 为秒数，且 0 ≤ t ≤ 12。|亮度在第几秒达到最大？=当 t＝6 时，减去的平方项为 0，亮度最大。|亮度等于 20 的两个时刻中，较早的是第几秒？=(t−6)²＝16，解为 2 和 10，较早的是 2。|亮度至少为 20 的时间一共持续多少秒？=从第 2 秒到第 10 秒，共 8 秒。
calibration-chain|设备校准|传感器先用 f(x)＝3x−2 处理输入，控制器再对传感器输出 y 应用 g(y)＝2y＋5。|当 x＝4 时，最终输出是多少？=先算 f(4)＝10，再算 g(10)＝25。|最终输出为 37 时，x 是多少？=复合结果为 6x＋1，所以 x＝6。|保持输入不变，若交换两次处理的顺序，输出增加多少？=交换后得到 6x＋13，因此增加 12。
club-survey|课外活动调查|60 名学生中有 34 人参加体育、27 人参加音乐，两者都参加的有 12 人。|两种活动都没参加的有几人？=至少参加一项的有 34＋27−12＝49 人，还剩 11 人。|参加音乐的学生中，同时参加体育的占几分之几？=27 人中有 12 人，占 12/27＝4/9。|随机选一名学生，他恰好参加一项的概率是多少？=只参加体育 22 人，只参加音乐 15 人，概率为 37/60。
test-gates|零件质检|甲线生产了全厂 60% 的零件，剩下由乙线生产。抽检中，甲线的不合格率为 5%，乙线为 10%。以这些比例作为概率模型。|来自甲线且不合格的零件占全部的百分之多少？=60%×5%＝3%。|不合格零件占全部的百分之多少？=甲线贡献 3%，乙线贡献 40%×10%＝4%，合计 7%。|随机抽到一个不合格零件，它来自乙线的概率是多少？=总不合格占 7%，其中乙线贡献 4%，条件概率为 4/7。
bus-cycles|两班公交的共同发车|甲车 08:06 发第一班，此后每 18 分钟一班；乙车 08:00 发第一班，此后每 24 分钟一班。时刻表执行到 12:00，含 12:00。|第一次同时发车是 08:00 之后几分钟？=甲车下一班在第 24 分钟，也是乙车第二班。|相邻两次同时发车间隔多少分钟？=18 和 24 的最小公倍数为 72。|截至 12:00，两路车共有几次同时发车？=共同发车在第 24、96、168、240 分钟，共 4 次。
combined-stock|分装材料包|学校有 144 个蓝色零件和 96 个绿色零件。要全部用完，每包蓝色数量相同、绿色数量也相同。每包至少装 10 个零件。|最多能装成多少包？=份数必须同时整除 144 和 96，且不能大于 240÷10＝24。24 符合。|按这个最大份数分装，每包有几个蓝色零件？=144÷24＝6。|如果每包改为至少 15 个零件，最多能分成多少包？=最多 240÷15＝16 包，且 16 能同时整除 144 和 96。
two-subscriptions|服务计费比较|使用 x 个单位时，甲方案费用为 5x＋10 积分，乙方案为 3x＋24 积分。乙还可以用一张减 4 积分的券。|不用优惠券，两种方案在使用多少单位时同价？=解 5x＋10＝3x＋24，得 x＝7。|用券后，使乙严格比甲便宜的最小正整数用量是多少？=用券后的乙为 3x＋20，需满足 2x＞10，所以最小整数是 6。|用券后，使甲严格比乙便宜的正整数用量有几个？=解 5x＋10＜3x＋20，得 x＜5，正整数有 1、2、3、4。
packing-window|木材切割|短木条长 3 单位，长木条长 5 单位。要恰好用完 40 单位的木材，两种长度都至少切一根。忽略切割损耗。|最多能切多少根木条？=设短木条 s 根、长木条 l 根。3s＋5l＝40 的最小正 l 为 2，对应 s＝10，共 12 根。|最少能切几根短木条？=两组正整数解为 (10,2) 和 (5,5)，所以最少是 5 根。|符合条件的长短木条数量搭配有几种？=长木条只能为 2 或 5 根。取 8 根会没有短木条，因此共两种。
shared-fence|带隔栏的围地|用直隔栏把一个长方形围地分成两个长方形。隔栏平行于围地的一边。外圈与隔栏共用 72 米围栏。设隔栏长 w，外圈另一边长 l。|总面积最大时，隔栏长 w 是多少米？=由 3w＋2l＝72 得面积 A＝w(72−3w)/2，顶点在 w＝12。|总面积最大时，l 是多少米？=将 w＝12 代回 3w＋2l＝72，得 l＝18。|最大总面积是多少平方米？=12×18＝216 平方米。
spotlight-position|舞台灯到轨道的距离|坐标图上，直线轨道经过 (0,0) 和 (8,4)。舞台灯位于 (2,6)。长度单位为米。|轨道上离舞台灯最近的点，其横坐标是多少？=轨道 y＝x/2，过灯的垂线 y＝10−2x，联立解得 x＝4。|该最近点的纵坐标是多少？=把 x＝4 代入 y＝x/2，得 y＝2。|最短距离的平方是多少？=两点的坐标差为 (2,−4)，所以距离平方为 2²＋(−4)²＝20。
ticket-revenue|门票定价|某场馆的门票收入模型为 R(p)＝p(80−4p)，单位为积分。票价 p 取 0 至 20 积分。|票价为多少整积分时收入最大？=配方得 R(p)＝400−4(p−10)²，最大值在 p＝10 取得。|有多少个正整数票价能使收入不少于 384 积分？=由 (p−10)² ≤ 4，得票价 8、9、10、11、12 共 5 种。|扣掉固定系统费 55 积分，最多剩多少积分？=最大收入为 400，扣除 55 后剩 345。
compound-threshold|仪器输入范围|甲设备用 C(x)＝(x−4)²−9，限制输入 x ≥ 4。乙设备用同一公式，输入不限。|甲设备要输出 16，输入应是多少？=由 (x−4)²＝25 得 x＝9 或 −1，仅 9 满足限制。|乙设备输出 16 时，较小的输入是多少？=x＝4±5，其中较小的是 −1。|如果甲设备只能输入 4 到 12 的整数，有几个输入能让输出小于 16？=甲设备须满足 4 ≤ x＜9，整数有 4、5、6、7、8，共 5 个。
inspection-selection|从两个箱子里取零件|随机选箱：选甲的概率是 2/3，选乙是 1/3。甲箱有 4 个合格件和 1 个不合格件。乙箱有 2 个合格件和 3 个不合格件。选箱后等概率抽一个零件。|抽到不合格件的概率是多少？=(2/3)(1/5)＋(1/3)(3/5)＝1/3。|已知抽到不合格件，来自乙箱的概率是多少？=抽到乙箱不合格件的联合概率为 1/5，除以 1/3 得 3/5。|已知抽到合格件，来自甲箱的概率是多少？=抽到甲箱合格件的联合概率为 8/15，除以合格概率 2/3 得 4/5。
committee-draw|随机选搭档|8 人中有 3 名老成员、5 名新成员。等概率随机选 2 人，不分顺序，不放回。|一共有多少种人员搭配？=8×7÷2＝28 种。|至少选到一名老成员的概率是多少？=两名都是新成员的搭配有 10 种，所求为 (28−10)/28＝9/14。|已知至少选到一名老成员，两名都是老成员的概率是多少？=18 种符合条件的搭配中，有 3 种两人都是老成员，概率为 1/6。
  `;
  // Keep the specifications (level, domain, stable ID and expected values)
  // together. Translations share the same IDs, values and scoring rules.
  const cases = `
L1|arithmetic|museum-lockers|24|19|5
L1|arithmetic|bus-timetable|40|5|8
L1|algebra|label-rule|16|18|4
L1|algebra|tokens|10|3|9
L1|geometry|rectangle-gate|36|26|24
L1|geometry|triangular-flags|55|60|3
L1|functions|bike-sets|6|4|12
L1|functions|pool-table|8|8|16
L1|statistics|library-visits|14|12|70
L1|statistics|caps-in-box|10|3/10|4/5
L2|arithmetic|recipe-ratio|360|60|10
L2|arithmetic|bike-distance|18|18|5/8
L2|algebra|parcel-weight|21|7|39
L2|algebra|siblings|11|22|27
L2|geometry|courtyard-scale|15|54|180
L2|geometry|paver-split|15|45|3/4
L2|functions|shared-hire|4|6|38
L2|functions|degrees-reading|2|22|9/2
L2|statistics|mystery-spinner|2/3|1/2|3
L2|statistics|missing-reading|90|20|39/2
L3|arithmetic|changing-budget|210|126|60
L3|arithmetic|tiered-shipping|27|8|6
L3|algebra|cafe-orders|5|4|26
L3|algebra|rope-pieces|24|32|16
L3|geometry|park-diagonal|15|6|5
L3|geometry|matching-shadows|12|3/4|4
L3|functions|solar-output|4|15|13
L3|functions|transfer-window|16|9/2|5
L3|statistics|quiz-average|160|17|17
L3|statistics|marble-pair|3/10|3/10|3/5
L4|arithmetic|reverse-pricing|22/25|150|18
L4|arithmetic|tank-share|1/2|3|2
L4|algebra|garden-width|7|12|38
L4|algebra|odd-numbers|13|28|56
L4|geometry|poster-border|560|208|13/48
L4|geometry|similar-model|3/2|360|864
L4|functions|lighting-curve|6|2|8
L4|functions|calibration-chain|25|6|12
L4|statistics|club-survey|11|4/9|37/60
L4|statistics|test-gates|3|7|4/7
L5|arithmetic|bus-cycles|24|72|4
L5|arithmetic|combined-stock|24|6|16
L5|algebra|two-subscriptions|7|6|4
L5|algebra|packing-window|12|5|2
L5|geometry|shared-fence|12|18|216
L5|geometry|spotlight-position|4|2|20
L5|functions|ticket-revenue|10|5|345
L5|functions|compound-threshold|9|−1|5
L5|statistics|inspection-selection|1/3|3/5|4/5
L5|statistics|committee-draw|28|9/14|1/6
  `;
  const independent = `
L1|arithmetic|计算 9＋6×4。|33|先算 6×4＝24，再加 9。
L1|arithmetic|把 0.35 写成百分数。答案只填百分号前的数字。|35|0.35×100＝35，所以是 35%。
L1|algebra|已知 x−9＝16，求 x。|25|等式两边都加 9。
L1|algebra|若 x＝−5，求 4−2x 的值。|14|代入得 4−2×(−5)＝14。
L1|geometry|正方形周长为 28 厘米，面积是多少平方厘米？|49|边长 28÷4＝7，面积 7×7＝49。
L1|geometry|一个角为 128°，它的补角是多少度？|52|两角相加为 180°，所以是 180−128。
L1|functions|规则为 y＝2x＋1。当 x＝7 时，y 等于多少？|15|代入 2×7＋1。
L1|functions|对应关系为 0→10、1→8、2→6、3→4。输出 6 对应哪个输入？|2|从对应表中找到 2→6。
L1|statistics|4、7、4、9、5 的众数是多少？|4|4 出现两次，其余各出现一次。
L1|statistics|已知最大观测值为 27，极差为 14，最小观测值是多少？|13|最小值等于最大值减极差。
L2|arithmetic|计算 5/6−3/8，答案用分数表示。|11/24|通分为 20/24−9/24。
L2|arithmetic|84 按 3∶4 分成两份，较大的那份是多少？|48|一份是 84÷7＝12，较大的有四份。
L2|algebra|解方程 (x−5)/3＝8。|29|两边乘 3 得 x−5＝24，再加 5。
L2|algebra|解方程 5x−7＝3x＋9。|8|将未知数移到一边，得 2x＝16。
L2|geometry|正八边形的一个外角是多少度？|45|外角和是 360°，等分为八个角。
L2|geometry|梯形上底为 7 厘米，下底为 13 厘米，高为 6 厘米。面积是多少平方厘米？|60|用 (7＋13)×6÷2。
L2|functions|直线通过 (2,7) 和 (6,19)，斜率是多少？|3|纵坐标差除以横坐标差，即 12/4。
L2|functions|一次函数 y＝4x−9 的零点横坐标是多少？|9/4|令 y＝0，解 4x＝9。
L2|statistics|从 1 到 12 的整数中等概率选一个，选到 4 的倍数的概率是多少？|1/4|符合条件的是 4、8、12，共 3 个，概率 3/12。
L2|statistics|四个数的平均值为 13，其中三个数为 9、12、17。第四个数是多少？|14|总和 52，减去三个已知数的和 38。
L3|arithmetic|求 6、14 和 21 的最小公倍数。|42|取各质因数最高次幂，得到 2×3×7。
L3|arithmetic|一个数先增加 25%，再减少 20%，得 63。原数是多少？|63|连续变化的倍率是 1.25×0.8＝1。
L3|algebra|已知 x＋y＝13，2x−y＝8，求 x。|7|相加消去 y，得 3x＝21。
L3|algebra|在 3x−4≤20 中，x 可以取的最大整数是多少？|8|两边加 4 后除以正数 3，得 x≤8。
L3|geometry|求两点 (−2,1) 和 (4,9) 之间的距离。|10|两坐标差为 6 和 8，勾股定理得 10。
L3|geometry|半径为 6 厘米的圆面积写为 kπ 平方厘米，求 k。|36|圆面积为 πr²＝36π。
L3|functions|设 f(x)＝3x−4，g(x)＝x＋5。令 f(x)＝g(x)，求 x。|9/2|3x−4＝x＋5，得 2x＝9。
L3|functions|f(x) 在 x＜0 时等于 2−x，在 x≥0 时等于 x²＋2。求 f(−3)＋f(2)。|11|两次代入不同分段，得 5＋6。
L3|statistics|频数分布：0 分有 2 人，1 分有 3 人，2 分有 4 人，3 分有 1 人。求平均分。|7/5|总分为 14，总人数为 10。
L3|statistics|两枚公平的六面骰子各掷一次，点数和为 8 的概率是多少？|5/36|36 个等可能有序结果中，和为 8 的有 5 个。
L4|arithmetic|某整数的 15% 与同一个整数的 2/5 相差 24。该正整数是多少？|96|40%−15%＝25%，24÷0.25＝96。
L4|arithmetic|甲单独完成一项任务需 4 小时，乙需 12 小时。两人同做共需多少小时？|3|总速率为 1/4＋1/12＝1/3。
L4|algebra|方程 x²−13x＋40＝0 有两个正根，较大的根是多少？|8|把二次式分解为 (x−5)(x−8)。
L4|algebra|方程 (x−3)²＝49 有两个解，较小的解是多少？|−4|由 x−3＝±7 得 x＝−4 或 10。
L4|geometry|两个相似立体的表面积之比为 25∶9。求大立体与小立体的体积之比，用分数表示。|125/27|线段比为 5/3，体积比为 (5/3)³。
L4|geometry|直角三角形斜边长 25 厘米，一条直角边长 7 厘米。面积是多少平方厘米？|84|另一条直角边为 √(25²−7²)＝24，面积 7×24÷2。
L4|functions|f(x)＝2x−5，g(x)＝x²。已知 g(f(x))＝49 且 x＞3，求 x。|6|2x−5＝±7，x＞3 只保留 6。
L4|functions|求 y＝−2(x−5)²＋17 的最大值。|17|平方项最小为 0，所以最大值为 17。
L4|statistics|一批读数的平均数为 18。所有读数都先乘 3 再减去 7，新的平均数是多少？|47|平均数随着相同的线性变换得到 3×18−7。
L4|statistics|40 人中有 16 人带伞，这 16 人中有 6 人骑车。从带伞的人中随机抽一个，骑车的概率是多少？|3/8|条件已经限制在带伞者内，6÷16＝3/8。
L5|arithmetic|求被 5 除余 1、被 7 除余 3 的最小正整数。|31|依次检查 1、6、11、16、21、26、31，31 首先符合第二个条件。
L5|arithmetic|有 180 和 252 两个正整数。求它们的最小公倍数与最大公因数的比值。|35|最大公因数为 36；两数除以 36 后为互质的 5 和 7，所以比值为 35。
L5|algebra|设 x、y 为正整数，满足 4x＋7y＝57。有多少组有序解？|2|模 4 可得 y≡3，正数范围内为 3 和 7，分别得到 x＝9 和 x＝2。
L5|algebra|求满足 ∣x−4∣＋∣x＋2∣＜10 的整数 x 的个数。|9|分段化简得 −4＜x＜6，共有 −3 到 5 这 9 个整数。
L5|geometry|将点 (5,1) 分别投影到直线 y＝x 与 y＝−x 上，两投影点之间距离的平方是多少？|26|两投影为 (3,3) 与 (2,−2)，距离平方为 1²＋5²。
L5|geometry|面积为 72 平方厘米的长方形，边长是整数且长比宽多至少 3 厘米。满足条件的最小周长是多少厘米？|36|枚举因数对，8 与 9 的差不足 3；最接近且满足条件的是 6 与 12，周长 36。
L5|functions|设 f(x)＝x²−6x＋10，定义域为 x ≤ 3。求满足 f(x)＝17 的 x。|−1|配方得到 (x−3)²＝16，两个根为 −1 和 7，定义域只保留 −1。
L5|functions|求让函数 y＝−2(x−3.5)²＋20 取得最大值的整数 x 的个数。|2|离 3.5 最近的两个整数都是最优点，分别为 3 和 4。
L5|statistics|5 个红球、4 个蓝球中不放回随机取 3 个。取到恰好两个红球的概率是多少？|10/21|符合的组合数为 C(5,2)×4＝40，所有组合数 C(9,3)＝84，约分得 10/21。
L5|statistics|两枚公平的六面骰子各掷一次。已知点数和为 9，至少有一枚为 6 的条件概率是多少？|1/2|满足和为 9 的四个有序结果中，两种含 6。
L3|geometry|点 A 的坐标为 (1,−2)，点 B 的坐标为 (7,6)。求线段 AB 中点的纵坐标。|2|中点纵坐标是两端的平均值：(−2＋6)÷2＝2。
L4|algebra|已知二次方程 x²−9x＋14＝0，求较小的根。|2|分解成 (x−2)(x−7)，较小的根是 2。
L4|algebra|解方程 (2x−1)²＝81，求其中的正根。|5|2x−1＝±9，解得 x＝5 或 −4。
  `;
  const englishContexts = `
museum-lockers|Museum lockers|A museum puts 6 lockers in each of 4 rows. Five lockers are out of use today.|How many lockers are installed?|Multiply 6 lockers by 4 rows.|How many lockers can visitors use today?|Subtract the 5 closed lockers from the total of 24.|If 14 usable lockers already have bags inside, how many usable lockers are empty?|Subtract 14 from the 19 usable lockers.
bus-timetable|Bus timetable|A bus leaves at 09:40. It takes 25 minutes to reach the library and another 15 minutes to reach the park.|How many minutes elapse before the bus reaches the park?|Add the two travel times: 25 + 15.|How many minutes after 10:00 does it reach the library?|From 09:40 to 10:00 is 20 minutes; the journey to the library takes 25.|A visitor arrives at the park stop at 10:12. How many minutes will they wait for the bus?|The bus arrives at 10:20, which is 8 minutes after 10:12.
label-rule|Box labels|A packing station prints a label number y from a tray number x by using y = x + 7.|What label number is printed for tray 9?|Substitute 9 for x: 9 + 7 = 16.|A label shows 25. What is the tray number?|Undo adding 7 by subtracting 7 from 25.|Tray B is numbered 4 more than tray A. By how much do their labels differ?|Adding the same 7 to both numbers leaves their difference unchanged.
tokens|Games tokens|A visitor starts with 18 tokens. After playing x games, the number of tokens left is 18 − 2x.|How many tokens are left after 4 games?|Calculate 18 − 2 × 4.|How many games have been played when 12 tokens are left?|The visitor has used 6 tokens, at 2 per game.|How many games use all 18 tokens?|Divide 18 by the cost of 2 tokens per game.
rectangle-gate|Garden gate|A rectangular enclosure is 9 metres long and 4 metres wide. A gate occupies 2 metres of the boundary.|What is the area of the enclosure in square metres?|Multiply 9 by 4.|What is the length of the full boundary in metres, including the gate?|Add both lengths and both widths: 2 × (9 + 4).|How many metres of fencing are needed outside the gate?|Subtract the 2-metre gate from the 26-metre boundary.
triangular-flags|Triangular flags|Flag A has angles of 90° and 35° at the base corners. Flag B has angles of 60° and 60° at its base corners.|What is the third angle of Flag A in degrees?|Subtract 90 + 35 from 180.|What is the third angle of Flag B in degrees?|Subtract 60 + 60 from 180.|How many of the six angles across these flags are exactly 60°?|All three angles in Flag B are 60°; none in Flag A is.
bike-sets|Bicycle rack|A table gives the number of wheels on identical bicycles. Bicycles: 1, 2, 3, 4. Wheels: 2, 4, 6, 8.|How many wheels correspond to three bicycles?|Read the output paired with input 3.|Which input gives eight wheels?|Find the input paired with output 8.|If the pattern continues, how many wheels correspond to six bicycles?|There are 2 wheels per bicycle, so calculate 2 × 6.
pool-table|Swimming session|A table shows lap totals at three checkpoints. Minutes: 5, 10, 15. Completed laps: 4, 8, 12. The swimmer keeps the same rate.|How many laps are completed by minute 10?|Read the output under minute 10.|How many laps are completed between minutes 5 and 15?|Subtract the minute-5 total of 4 from the minute-15 total of 12.|At this rate, what is the total at minute 20?|Add another block of 4 laps to the minute-15 total.
library-visits|Library visit counts|The daily visit counts across five days are 12, 20, 8, 16 and 14.|What is the median daily count?|Sort to get 8, 12, 14, 16, 20; use the middle value.|What is the range of the counts?|Subtract 8 from 20.|What is the total across all five days?|Add 12, 20, 8, 16 and 14.
caps-in-box|Coloured caps|A bag contains 5 blue, 3 green and 2 red caps. One cap is picked at random.|How many caps are in the bag?|Add 5, 3 and 2.|What fraction of the caps is green?|Three of the ten caps are green.|What is the probability that the cap is not red? Give a fraction.|Eight of ten are blue or green, so the probability is 8/10 = 4/5.
recipe-ratio|Kitchen portions|A recipe for 6 portions uses 240 g of flour and 90 g of sugar. Ingredients scale in direct proportion to the number of portions.|How many grams of flour are needed for 9 portions?|Multiply 240 by 9/6.|How many grams of sugar are needed for 4 portions?|Multiply 90 by 4/6.|Using 400 g of flour, how many whole portions can be made at the same ratio?|Each portion needs 40 g of flour, so 400 g makes 10.
bike-distance|Cycle route|A cyclist has a 48 km route. The first section is 3/8 of the route, and the second is 1/4 of the route. The last section makes up the remainder.|How many kilometres are in the first section?|Multiply 48 by 3/8.|How many kilometres are in the last section?|The first two sections cover 18 + 12 = 30 km. Subtract from 48.|What fraction of the route has been completed at the end of the second section?|Add 3/8 and 1/4 = 2/8.
parcel-weight|Identical parcels|An empty crate weighs 4 kg. The crate and three identical parcels together weigh 25 kg.|What is the combined weight of the three parcels in kilograms?|Subtract the crate's 4 kg from 25 kg.|What is the weight of one parcel in kilograms?|Divide the remaining 21 kg by three.|What would the crate and five of these parcels weigh in kilograms?|Add 4 kg to 5 × 7 kg.
siblings|Game points|Sam has twice as many points as Maya. Kai has 5 more points than Maya. Together they have 49 points.|How many points does Maya have?|Let Maya have x. Then x + 2x + x + 5 = 49, so x = 11.|How many points does Sam have?|Maya has 11 points, and twice 11 is 22.|How many points do Maya and Kai have together?|Kai has 16 points, so together they have 11 + 16.
courtyard-scale|A scale drawing|A drawing uses 1 cm for every 3 metres. A rectangular courtyard measures 5 cm by 4 cm on the drawing.|What is the actual longer side in metres?|Multiply 5 cm by 3 metres per centimetre.|What is the actual perimeter in metres?|The actual sides are 15 m and 12 m; double their sum.|What is the actual area in square metres?|Multiply 15 m by 12 m.
paver-split|Walkway paving|A rectangular path measures 12 m by 5 m. At one end, a 3 m by 5 m section is paved in red; the rest is grey.|What is the area paved in red, in square metres?|Multiply 3 m by 5 m.|What is the area paved in grey, in square metres?|Subtract 15 from the full area of 60.|What fraction of the path is grey?|The grey section covers 45/60, which simplifies to 3/4.
shared-hire|Equipment hire|A hire shop charges a joining fee and then the same price per hour. Two hours cost 14 credits in total. Five hours cost 26 credits in total.|How many credits does one additional hour cost?|The 12-credit increase over three hours gives 4 credits per hour.|What is the joining fee in credits?|Subtract 2 × 4 credits from the 14-credit total.|What is the total cost for eight hours in credits?|Add the 6-credit fee to 8 × 4 credits.
degrees-reading|Room temperature|At 08:00 a room is 16°C, at 10:00 it is 20°C, and at 12:00 it is 24°C. Assume its temperature changes at a constant rate.|By how many degrees Celsius does the temperature rise per hour?|It rises by 4°C in each two-hour interval.|What is the temperature at 11:00 in degrees Celsius?|Add one hour of warming to the 10:00 reading.|How many hours after 08:00 does it reach 25°C at that rate?|A 9-degree rise at 2 degrees per hour takes 9/2 hours.
mystery-spinner|Number cards|A box has six cards showing 1, 2, 2, 3, 4 and 6. One card is drawn at random.|What is the probability of drawing an even number?|Four of the six cards are even, giving 4/6 = 2/3.|What is the probability of drawing a number greater than 2?|Three cards show numbers greater than 2.|What is the mean of the six numbers?|The sum is 18, and 18/6 = 3.
missing-reading|Water readings|The mean of five readings is 18. Four of the readings are 12, 16, 20 and 22.|What is the sum of all five readings?|Multiply the mean by five.|What is the missing reading?|Subtract 12 + 16 + 20 + 22 = 70 from 90.|If the smallest reading is removed, what is the mean of the remaining readings?|The remaining total is 78 and four readings remain, giving 78/4 = 39/2.
changing-budget|Workshop budget|The workshop has a budget of 840 credits. It spends 25% of the budget on tools and 20% of what remains on safety supplies. The rest goes to materials.|How many credits are spent on tools?|One quarter of 840 is 210.|How many credits are spent on safety supplies?|The remaining 630 credits are the base for the 20% calculation.|What percentage of the original budget goes to materials?|The materials get 840 − 210 − 126 = 504 credits, or 60% of 840.
tiered-shipping|Two delivery plans|Plan A costs 12 credits for the first 4 kg and 3 credits for each additional whole kilogram. Plan B costs 2 credits per kg plus a fixed fee of 8 credits. Consider only whole-number masses of at least 4 kg.|What does Plan A charge for 9 kg in credits?|The five kilograms above the threshold cost 15, plus 12.|At what mass in kilograms do the plans cost the same?|Above the threshold, Plan A charges 3m and Plan B charges 2m + 8.|For a parcel of 14 kg, how many credits cheaper is the cheaper option?|The quotes are 42 and 36 credits for 14 kg.
cafe-orders|Two orders|A café sells soup and sandwiches at fixed prices. Two soups and one sandwich cost 13 credits. One soup and three sandwiches cost 19 credits.|How much does a sandwich cost in credits?|Double the second equation and subtract the first to find that five sandwiches cost 25.|How much does a soup cost in credits?|Substitute the sandwich price of 5 into 2s + 5 = 13.|How much do four soups and two sandwiches cost in credits?|This is twice the first order, so it costs 2 × 13.
rope-pieces|Rope pieces|A rope is cut into three pieces. The medium piece is 8 cm longer than the short piece. The long piece is twice the short piece. Their total length is 104 cm.|How long is the short piece in centimetres?|Set up x + (x + 8) + 2x = 104 and solve.|How long is the medium piece in centimetres?|Add 8 to the short length of 24.|How many centimetres longer is the long piece than the medium piece?|Subtract 32 from the long length of 48.
park-diagonal|Paths across a plaza|A rectangular plaza measures 9 m by 12 m. A straight path joins opposite corners. A second route along the edges follows one long side and one short side.|What is the straight path length in metres?|Use Pythagoras: the positive square root of 9² + 12² is 15.|How many metres longer is the edge route?|The edge route is 21 m and the diagonal is 15 m.|A scale plan uses 1 cm for every 3 m. How long is the diagonal on the plan in centimetres?|Divide the actual 15 m length by 3 metres per centimetre.
matching-shadows|Measuring a tower|A 1.5 m pole casts a 2 m shadow. At the same time a tower casts a 16 m shadow on level ground. The sun angle is the same for both objects.|What is the tower's height in metres?|The shadow scales by 16/2 = 8. Multiply the pole height by 8.|What is the ratio of tower height to its shadow length? Give a fraction.|The ratio is 12/16 = 3/4.|What shadow length, in metres, would a 3 m pole cast at this time?|Doubling the original pole height doubles its shadow.
solar-output|Water pumped by two units|Tank A already contains 12 litres when it starts filling at 6 litres per minute. Tank B starts empty and fills at 9 litres per minute. Read t as elapsed minutes. The formulas apply up to 20 minutes.|After how many minutes are the modelled totals equal?|Solve 6t + 12 = 9t.|At 9 minutes, how many more litres does Tank B contain than Tank A?|Subtract 6 × 9 + 12 from 9 × 9.|After how many minutes does Tank A contain 90 litres?|Solve 6t + 12 = 90.
transfer-window|Station parking|A station charges 3 credits per hour for the first two hours and then 5 credits for each additional hour. Charges are proportional for parts of an hour.|What is the charge for four hours in credits?|The first two hours cost 6 and the next two cost 10.|What is the charge for 90 minutes in credits?|Ninety minutes is 1.5 hours, all at 3 credits per hour.|How many hours of parking can be bought for exactly 21 credits?|After the first two hours, 15 credits buy another three hours.
quiz-average|Combining class results|Group A has 12 students with a mean score of 15. Group B has 8 students with a mean score of 20. No student belongs to both groups.|What is the sum of Group B's scores?|Multiply 8 students by their mean score of 20.|What is the combined mean score?|The total is 12 × 15 + 8 × 20 = 340 for 20 students.|One student from Group A who scored 17 leaves. What is the new overall mean?|The removed score equals the original mean, so the mean stays unchanged.
marble-pair|Two draws|A bag contains 3 red and 2 blue balls. Two balls are drawn in order without replacement.|What is the probability that both are red?|Multiply 3/5 by 2/4.|What is the probability of red first and blue second?|Multiply 3/5 by 2/4.|What is the probability of drawing one ball of each colour in any order?|Add the two orders: 3/10 + 3/10.
reverse-pricing|Discount and service charge|A board game is reduced by 20%. A service charge equal to 10% of the reduced price is then added. The final payment is 132 credits.|What fraction of the original price is paid after both adjustments?|Multiply 4/5 by 11/10, giving 22/25.|What was the original price in credits?|Divide 132 by 22/25.|What is the difference between the final payment and the original price in credits?|The original price exceeds the final payment by 150 − 132.
tank-share|Tank filling|Pump A alone fills a tank in 6 hours. Pump B alone fills it in 3 hours. They run together for 1 hour, then only Pump A continues.|What fraction of the tank is filled in the first hour?|The hourly rates add to 1/6 + 1/3 = 1/2.|How many more hours does Pump A need to finish?|Filling the remaining half at 1/6 per hour takes 3 hours.|If both pumps had stayed on, how many fewer hours would the job have taken?|Together they finish in 2 hours. The actual job took 4 hours.
garden-width|Rectangular garden|A rectangle has an area of 84 square metres. Its length is 5 metres greater than its width.|What is its width in metres?|Solve w(w + 5) = 84. The positive root is 7.|What is the longer side in metres?|The length is 7 + 5.|How many metres of boundary does the garden have?|Use 2 × (7 + 12).
odd-numbers|Two consecutive odd integers|Two consecutive positive odd integers have product 195. Let the smaller integer be n.|What is the smaller integer?|Solve n(n + 2) = 195 or find the consecutive factors 13 and 15.|What is their sum?|Add 13 and 15.|What is the difference between their squares?|Compute 15² − 13² = (15 − 13)(15 + 13).
poster-border|Printing a border|A rectangular poster is 32 cm by 24 cm. The image covers a centred rectangle, with a 2 cm border left on each side.|What is the image area in square centimetres?|The image dimensions are 28 cm by 20 cm.|What is the border area in square centimetres?|Subtract 560 from 32 × 24 = 768.|What fraction of the poster is border?|Simplify 208/768 to 13/48.
similar-model|Scaling a container|Two closed containers are geometrically similar. The smaller container has height 12 cm, outer surface area 160 square centimetres, and volume 256 cubic centimetres. The larger container has height 18 cm.|What is the linear scale factor from small to large?|The ratio of corresponding heights is 18/12.|What is the surface area of the larger container in square centimetres?|Scale areas by (3/2)², then multiply 160 by 9/4.|What is the volume of the larger container in cubic centimetres?|Scale volume by (3/2)³, then multiply 256 by 27/8.
lighting-curve|Stage light model|The brightness setting of a light is modelled by B(t) = 36 − (t − 6)², where t is time in seconds and 0 ≤ t ≤ 12.|At what time in seconds does the maximum occur?|The subtracted square is smallest at zero, when t = 6.|At what earlier time in seconds is B(t) equal to 20?|Solve (t − 6)² = 16 and use the earlier root, 2.|How many seconds does the brightness remain at or above 20?|The brightness reaches 20 at t = 2 and t = 10; subtract the endpoints.
calibration-chain|Two calibration stages|A sensor applies f(x) = 3x − 2, then a controller applies g(y) = 2y + 5 to the sensor output.|What is the final output when x = 4?|First f(4) = 10. Then g(10) = 25.|What value of x gives a final output of 37?|The composed function is 6x + 1. Solving 6x + 1 = 37 gives 6.|When the order is reversed, by how much does the output increase for the same input?|The reverse composition is 6x + 13, which is 12 more.
club-survey|After-school survey|Of 60 students, 34 joined sports, 27 joined music and 12 joined both. Each student is counted once in the total.|How many students joined neither activity?|The union contains 34 + 27 − 12 = 49 students, leaving 11.|What fraction of music members also joined sports?|Twelve of 27 music members also joined sports.|What is the probability that a randomly chosen student joined exactly one activity?|Exactly one consists of 22 sports-only and 15 music-only students.
test-gates|Equipment inspections|Production line A makes 60% of a factory's parts, and line B makes the rest. In a representative batch, 5% of A's parts and 10% of B's parts fail inspection.|What percentage of all parts comes from line A and fails?|Multiply 60% by 5%, giving 3% of the full batch.|What percentage of all parts fails?|Line A contributes 3% of the batch and line B contributes 4%.|Given that a randomly chosen part failed, what is the probability it came from line B?|Of the 7% that fail, 4% of the full batch came from line B.
bus-cycles|Coordinating two routes|Bus A leaves at 08:06 and then every 18 minutes. Bus B leaves at 08:00 and then every 24 minutes. Both keep this schedule until 12:00.|At how many minutes after 08:00 is their first simultaneous departure?|At minute 24, A has run one 18-minute interval after minute 6, and B one 24-minute interval.|How many minutes separate consecutive simultaneous departures?|The repeat interval is the least common multiple of 18 and 24, which is 72.|How many departures are simultaneous from 08:00 through 12:00, including an event exactly at noon?|The simultaneous departures are at minutes 24, 96, 168 and 240.
combined-stock|Dividing kits for a fair|A school has 144 blue pieces and 96 green pieces. All pieces must be used. Each identical kit has the same number of blue pieces and the same number of green pieces. Each kit must contain at least 10 pieces in total.|What is the greatest number of complete kits that meet all the rules?|The kit count must divide 144 and 96 and be at most 240 ÷ 10 = 24. The greatest such divisor is 24.|In that maximum number of kits, how many blue pieces are in each kit?|Divide 144 blue pieces by 24.|If every kit must instead contain at least 15 pieces, what is the new maximum number of kits?|The kit count is at most 16. Since 16 divides both inventories, it is achievable.
two-subscriptions|Comparing service plans|For x whole units, Plan A costs 5x + 10 credits. Plan B costs 3x + 24 credits. A credit voucher gives 4 credits off only Plan B. The voucher can be used once per purchase.|At what number of units do the plans cost the same before the voucher?|Solve 5x + 10 = 3x + 24.|What is the smallest positive integer x for which B with the voucher is strictly cheaper than A?|After the discount, B costs 3x + 20. It is cheaper when 2x > 10, so x ≥ 6.|For how many positive integer values of x is A strictly cheaper than B with the voucher?|A is cheaper when 5x + 10 < 3x + 20, so x = 1, 2, 3, 4.
packing-window|Cutting boards|A workshop cuts short and long pieces from stock. A short piece needs 3 units of material and a long piece needs 5. Exactly 40 units must be used. At least one piece of each size is required.|What is the greatest possible number of pieces cut?|A long piece count compatible with 3s + 5l = 40 starts at 2, giving 10 short pieces and 12 total.|What is the smallest positive number of short pieces possible?|The only positive solutions are (s,l) = (10,2) and (5,5).|How many different pairs of positive whole-number piece counts are possible?|The admissible long counts are 2 and 5; the next is 8 and would give no short pieces.
shared-fence|Fenced plots|A gardener splits a rectangle into two smaller rectangles using a straight fence parallel to one side. The outer boundary and the dividing fence use exactly 72 metres altogether. Let w be the length of the dividing fence and l the length of the other side of the outer rectangle.|When the total area is greatest, what is w in metres?|Use 3w + 2l = 72. The area w(72 − 3w)/2 is maximised at its vertex w = 12.|When the total area is greatest, what is l in metres?|Substitute w = 12 in 3w + 2l = 72.|What is the maximum total area in square metres?|Multiply the optimum lengths, 12 and 18.
spotlight-position|Track and spotlight|On a coordinate plan, a straight track lies on the line through (0,0) and (8,4). A spotlight is at (2,6). All units are metres.|What is the x-coordinate of the point on the track closest to the spotlight?|Intersect y = x/2 with the perpendicular through (2,6), namely y = 10 − 2x.|What is the y-coordinate of that closest point?|Substitute x = 4 into y = x/2.|What is the square of the shortest distance from the spotlight to the track?|The displacement from (2,6) to (4,2) is (2,−4). The squared distance is 4 + 16.
ticket-revenue|Ticket pricing model|A venue models revenue in credits by R(p) = p(80 − 4p), where p is the price in credits and 0 ≤ p ≤ 20.|What integer price in credits maximises the modelled revenue?|Complete the square: R(p) = 400 − 4(p − 10)².|For how many positive whole-number prices is revenue at least 384 credits?|The requirement gives (p − 10)² ≤ 4, so prices 8 through 12 qualify.|If a fixed booking-system charge of 55 credits is subtracted from revenue, what is the maximum remaining amount?|The maximum revenue is 400. Subtracting a constant gives 400 − 55.
compound-threshold|Temperature calibration|A controller uses C(x) = (x − 4)² − 9, with input restricted to x ≥ 4. A second device uses the unrestricted version of the same formula.|What input does the restricted controller require to produce an output of 16?|Solve (x − 4)² = 25, then use the root 9 allowed by x ≥ 4.|On the unrestricted device, what is the smaller input that produces an output of 16?|The two roots are 4 ± 5, so the smaller is −1.|Because the restricted controller's input is an integer from 4 to 12 inclusive, how many inputs produce an output below 16?|The inequality requires x < 9 on the restricted domain, so five integers 4–8 qualify.
inspection-selection|Choosing a part|Box A is chosen with probability 2/3 and contains 4 good parts and 1 faulty part. Box B is chosen with probability 1/3 and contains 2 good parts and 3 faulty parts. One part is drawn uniformly from the chosen box.|What is the probability of drawing a faulty part?|Add the two paths: (2/3)(1/5) + (1/3)(3/5) = 1/3.|Given a faulty part was drawn, what is the probability that the part came from Box B?|The joint probability of B and faulty is 1/5. Divide by the overall probability 1/3.|Given a good part was drawn, what is the probability that the part came from Box A?|The joint probability of A and good is 8/15. Divide by the good-part probability 2/3.
committee-draw|Electing a pair|A group of 8 people includes 3 experienced members and 5 new members. A pair is chosen uniformly at random without replacement.|How many unordered pairs are possible?|Choose two from eight: 8 × 7 ÷ 2 = 28.|What is the probability that at least one chosen member is experienced?|There are 10 all-new pairs, so 18 of the 28 pairs include experience.|Given that at least one is experienced, what is the probability that both are experienced?|There are 3 all-experienced pairs out of the 18 qualifying pairs.
  `;
  const englishIndependent = `
Calculate 9 + 6 × 4.|Multiply first: 6 × 4 = 24. Then add 9.
Write 0.35 as a percentage. Enter the number before the percent sign.|Multiply by 100 to get 35%.
Solve x − 9 = 16.|Add 9 to both sides.
If x = −5, find 4 − 2x.|Substitute −5: 4 − 2 × (−5) = 14.
A square has a perimeter of 28 cm. What is its area in square centimetres?|Its side is 28 ÷ 4 = 7 cm, so the area is 7 × 7 = 49.
What is the supplementary angle to 128°, in degrees?|Supplementary angles sum to 180°, so subtract 128 from 180.
The rule is y = 2x + 1. What is y when x = 7?|Substitute x = 7 to get 2 × 7 + 1 = 15.
The input–output pairs are 0 → 10, 1 → 8, 2 → 6 and 3 → 4. Which input gives 6?|The pair 2 → 6 identifies the input.
What is the mode of 4, 7, 4, 9 and 5?|Four occurs twice. Each other value occurs once.
The maximum observation is 27 and the range is 14. What is the minimum observation?|Subtract the range from the maximum: 27 − 14 = 13.
Calculate 5/6 − 3/8. Give a fraction.|Use the common denominator 24: 20/24 − 9/24 = 11/24.
Divide 84 in the ratio 3:4. What is the larger share?|A ratio unit is 84 ÷ 7 = 12; the larger share is 4 × 12 = 48.
Solve (x − 5)/3 = 8.|Multiply both sides by 3, then add 5 to get x = 29.
Solve 5x − 7 = 3x + 9.|Subtract 3x and add 7 to get 2x = 16.
What is one exterior angle of a regular octagon, in degrees?|The exterior angles sum to 360°. Divide by 8.
A trapezium has parallel sides of 7 cm and 13 cm and a perpendicular height of 6 cm. Find its area in square centimetres.|The area is (7 + 13) × 6 ÷ 2 = 60.
A line passes through (2, 7) and (6, 19). What is its gradient?|Divide the change in y by the change in x: 12/4 = 3.
What is the x-intercept of y = 4x − 9?|Set y to zero. Then 4x = 9, giving 9/4.
Choose an integer uniformly at random from 1 to 12 inclusive. What is the probability it is a multiple of 4?|The three favourable outcomes are 4, 8 and 12, so the probability is 3/12.
Four numbers have a mean of 13. Three are 9, 12 and 17. What is the fourth?|The total is 52. Subtract the known sum of 38.
Find the least common multiple of 6, 14 and 21.|Take the highest required prime powers: 2 × 3 × 7.
A number is increased by 25% and then decreased by 20%. The result is 63. What was the original number?|The two multipliers give 1.25 × 0.8 = 1.
Given x + y = 13 and 2x − y = 8, find x.|Add the equations to eliminate y. Then 3x = 21.
What is the greatest integer x satisfying 3x − 4 ≤ 20?|Add 4 and divide by the positive number 3 to get x ≤ 8.
Find the distance from (−2, 1) to (4, 9).|The coordinate differences are 6 and 8. By Pythagoras, the distance is 10.
A circle has radius 6 cm. Its area is kπ square centimetres. Find k.|The area is πr² = 36π.
Let f(x) = 3x − 4 and g(x) = x + 5. Solve f(x) = g(x).|Equate the expressions to obtain 2x = 9.
Let f(x) = 2 − x for x < 0 and f(x) = x² + 2 for x ≥ 0. Find f(−3) + f(2).|Use the first rule for −3 and the second for 2. The sum is 5 + 6 = 11.
Scores 0, 1, 2 and 3 are obtained by 2, 3, 4 and 1 students respectively. What is the mean score?|The total score is 14 for 10 students, giving 7/5.
Two fair six-sided dice are rolled. What is the probability the sum is 8?|Five of the 36 equally likely ordered outcomes have sum 8.
The difference between 15% and two fifths of the same positive integer is 24. What is the integer?|Two fifths is 40%. The difference is 25% of the integer, so divide 24 by 0.25.
One person can complete a job in 4 hours and another in 12 hours. How long will they take working together, at their stated rates?|The combined rate is 1/4 + 1/12 = 1/3 job per hour.
What is the larger root of x² − 13x + 40 = 0?|Factor as (x − 5)(x − 8). The larger root is 8.
What is the smaller solution to (x − 3)² = 49?|Taking square roots gives x − 3 = ±7, so the smaller root is −4.
Two similar solids have surface areas in the ratio 25:9. Give the ratio of larger to smaller volume as a fraction.|The linear ratio is 5/3, so the volume ratio is (5/3)³.
A right triangle has hypotenuse 25 cm and one shorter side 7 cm. What is its area in square centimetres?|The other shorter side is 24 cm by Pythagoras. The area is 7 × 24 ÷ 2.
Let f(x) = 2x − 5 and g(x) = x². Given g(f(x)) = 49 and x > 3, find x.|Solve 2x − 5 = ±7. The restriction retains x = 6.
Find the maximum value of y = −2(x − 5)² + 17.|The square is non-negative and is zero at x = 5, so the maximum is 17.
A set of readings has mean 18. Multiply each reading by 3 and subtract 7. What is the new mean?|Apply the same linear transformation to the mean: 3 × 18 − 7 = 47.
Of 40 people, 16 carry an umbrella, and 6 of those cycle. A person is selected uniformly from the umbrella carriers. What is the probability they cycle?|The group is restricted to 16 umbrella carriers. Six cycle, so the probability is 6/16 = 3/8.
Find the smallest positive integer with remainder 1 on division by 5 and remainder 3 on division by 7.|Check 1, 6, 11, 16, 21, 26 and 31. The first that leaves remainder 3 on division by 7 is 31.
Find the ratio of the least common multiple of 180 and 252 to their greatest common divisor.|The greatest common divisor is 36. Dividing gives coprime factors 5 and 7, and the required ratio is 5 × 7 = 35.
How many ordered pairs of positive integers (x, y) satisfy 4x + 7y = 57?|Reduction modulo 4 gives y ≡ 3. Positivity permits y = 3 or 7, giving x = 9 or 2.
How many integers x satisfy ∣x − 4∣ + ∣x + 2∣ < 10?|Splitting at −2 and 4 gives −4 < x < 6. The integers −3 through 5 give nine solutions.
Project (5, 1) orthogonally onto y = x and y = −x. What is the squared distance between the two projections?|The projections are (3, 3) and (2, −2). The squared distance is 1² + 5² = 26.
An integer-sided rectangle has area 72 square centimetres, and its length is at least 3 cm greater than its width. What is the least possible perimeter in centimetres?|The factor pair 8 and 9 fails the difference condition. The closest eligible pair is 6 and 12, giving perimeter 36.
Let f(x) = x² − 6x + 10 with domain x ≤ 3. Solve f(x) = 17.|Complete the square to get (x − 3)² = 16. The domain retains −1 from the roots −1 and 7.
How many integer x values maximise y = −2(x − 3.5)² + 20?|Both 3 and 4 are exactly 0.5 away from 3.5 and maximise the expression over integers.
Choose three balls without replacement from five red and four blue balls, uniformly over unordered triples. What is the probability of exactly two red balls?|There are C(5, 2) × 4 = 40 favourable triples out of C(9, 3) = 84, giving 10/21.
Two fair six-sided dice are rolled. Given that their sum is 9, what is the probability that at least one die shows 6?|Two of the four ordered pairs that sum to 9 contain a 6.
What is the y-coordinate of the midpoint of A(1, −2) and B(7, 6)?|Average the endpoint y-coordinates: (−2 + 6)/2 = 2.
What is the smaller root of x² − 9x + 14 = 0?|The factors are (x − 2)(x − 7), so the smaller root is 2.
Solve (2x − 1)² = 81 and give the positive solution.|From 2x − 1 = ±9 the roots are 5 and −4. Only 5 is positive.
  `;
  const translated = new Map(contexts.trim().split('\n').map(line=>{
    const [id,...text] = line.trim().split('|');
    return [id,text];
  }));
  const contextInEnglish=new Map(englishContexts.trim().split('\n').map(line=>{
    const [id,...copy]=line.trim().split('|');
    if(copy.length!==8) throw new Error('Invalid English material: '+id);
    return [id,copy];
  }));
  const independentInEnglish=englishIndependent.trim().split('\n').map(line=>line.trim().split('|'));
  const points = {
    'museum-lockers':'multiply', 'bus-timetable':'elapsed-time',
    'changing-budget':'percent', 'tiered-shipping':'shopping', 'reverse-pricing':'percent', 'tank-share':'rates',
    'recipe-ratio':'ratio', 'bike-distance':'fractions', 'bus-cycles':'divisibility','combined-stock':'divisibility',
    'label-rule':'expression','tokens':'expression','parcel-weight':'model','siblings':'model',
    'cafe-orders':'systems','rope-pieces':'model','garden-width':'quadratic','odd-numbers':'quadratic',
    'two-subscriptions':'inequality','packing-window':'systems',
    'rectangle-gate':'perimeter','triangular-flags':'angles','courtyard-scale':'similarity','paver-split':'perimeter',
    'park-diagonal':'right-triangle','matching-shadows':'similarity','poster-border':'perimeter','similar-model':'similarity',
    'shared-fence':'perimeter','spotlight-position':'right-triangle',
    'bike-sets':'values','pool-table':'linear','shared-hire':'linear','degrees-reading':'linear',
    'solar-output':'linear','transfer-window':'piecewise','lighting-curve':'parabola','calibration-chain':'composite',
    'ticket-revenue':'parabola','compound-threshold':'parabola',
    'library-visits':['centre','range','average'],'caps-in-box':'probability',
    'mystery-spinner':['probability','probability','average'],'missing-reading':'average',
    'quiz-average':'average','marble-pair':'probability','club-survey':'conditional','test-gates':'conditional',
    'inspection-selection':'conditional','committee-draw':['counting','probability','conditional']
  };
  const independentPoints = {
    L1:['order','percent','equations','expression','perimeter','angles','values','values','centre','range'],
    L2:['fractions','ratio','equations','equations','angles','perimeter','linear','linear','probability','average'],
    L3:['divisibility','percent','systems','inequality','right-triangle','circle','linear','piecewise','average','probability','midpoint'],
    L4:['percent','rates','quadratic','quadratic','similarity','right-triangle','composite','parabola','average','conditional','quadratic','quadratic'],
    L5:['divisibility','divisibility','systems','inequality','right-triangle','perimeter','parabola','parabola','probability','conditional']
  };
  const newLabels = {
    'elapsed-time':bilingual('时刻与经过时间','Time intervals'),
    midpoint:bilingual('中点坐标','Midpoint coordinates'),
    rates:bilingual('工作效率与速率','Work and rates'),
    systems:bilingual('联立方程与整数解','Systems and integer solutions'),
    range:bilingual('极差','Range'),
    conditional:bilingual('条件概率','Conditional probability'),
    counting:bilingual('排列组合','Combinatorics')
  };
  const domains = ['arithmetic','algebra','geometry','functions','statistics'];
  const limits = {choice:6,fill:8,context:6};
  function numeric(id,level,topic,prompt,expected,explanation,extra={}){
    if (!parseNumber(expected)) throw new Error('Invalid math answer: '+id);
    const item = { id, subject:'math', level,topic,format:'fill',skill:'application',
      curriculumRefs:[],focusOnly:true,mathGeneral:true,prompt,explanation,
      fields:[{label:answerLabel,expected}], ...extra };
    questions.push(item);
    return item;
  }
  const authored = [];
  for (const line of cases.trim().split('\n')){
    const [level,topic,slug,...answers] = line.trim().split('|');
    const [title,body,...items] = translated.get(slug);
    const [enTitle,enBody,...enItems]=contextInEnglish.get(slug);
    const material = { title:bilingual(title,enTitle),body:bilingual(body,enBody) };
    if (items.length!==3 || answers.length!==3) throw new Error('Invalid context: '+slug);
    items.forEach((row,i)=>{
      const [prompt,explanation]=row.split('=');
      // The separator is the first ASCII equals sign. Equations in the copy
      // use full-width notation so they cannot become field separators.
      if (!prompt || !explanation) throw new Error('Missing context copy: '+slug);
      const key=Array.isArray(points[slug])?points[slug][i]:points[slug];
      authored.push(numeric('general-math-context-'+slug+'-'+(i+1),level,topic,bilingual(prompt,enItems[i*2]),answers[i],bilingual(explanation,enItems[i*2+1]),
        { material,schoolSet:'general-math-'+slug,mathPoint:key,mathType:'context' }));
    });
  }
  const perLevel = new Map();
  for (const [index,line] of independent.trim().split('\n').entries()){
    const [level,topic,prompt,expected,explanation]=line.trim().split('|');
    const i=perLevel.get(level)||0;
    perLevel.set(level,i+1);
    const [enPrompt,enExplanation]=independentInEnglish[index];
    if(!enPrompt || !enExplanation) throw new Error('Missing English fill-in '+(index+1));
    authored.push(numeric('general-math-independent-'+level.toLowerCase()+'-'+(i+1),level,topic,
      bilingual(prompt,enPrompt),expected,bilingual(explanation,enExplanation),{mathPoint:independentPoints[level][i],mathType:'fill'}));
  }

  const existing = questions.filter(q=>q.subject==='math'&&!q.retired&&!q.diagnosticOnly&&!q.focusOnly&&!q.material);
  const categories = new Map();
  const active = [];
  const uniqueFamilies = items => {
    const families = new Set(), early = [], later = [];
    for (const q of items){
      const family = q.id.replace(/-\d+(?:@\d+)?$/,'');
      (families.has(family)?later:early).push(q);
      families.add(family);
    }
    return [...early,...later];
  };
  function convertible(question) {
    if (!question.options || /下列|哪一|哪个|选择|相当于/.test(question.prompt.zh)) return false;
    const options=question.options.map(option=>numberAndUnit(option.zh));
    return options.every(Boolean) && options.every(option=>option.unit===options[0].unit);
  }
  function numberAndUnit(text) {
    const match=text.trim().match(/^([+−-]?(?:\d+(?:\.\d+)?|\.\d+)(?:\/\d+)?)\s*(°|%|cm[²³]?|m[²³]?|L)?$/);
    if (!match || !parseNumber(match[1])) return null;
    return {value:match[1],unit:match[2]||''};
  }
  for (const level of levels.math)for (const topic of domains){
    const available = existing.filter(q=>q.level===level&&q.topic===topic);
    const additions = authored.filter(q=>q.level===level&&q.topic===topic);
    const contexts = additions.filter(q=>q.material);
    const fills = [...additions.filter(q=>!q.material), ...uniqueFamilies(available.filter(q=>q.fields?.length===1))]
      .slice(0,limits.fill);
    const choices = uniqueFamilies(available.filter(q=>q.options));
    const converted = choices.filter(convertible).slice(-Math.max(0,limits.fill-fills.length));
    for (const q of converted.slice(0,Math.max(0,limits.fill-fills.length))){
      // A converted item keeps its source ID for practice history, but does
      // not inherit multiple-choice distractor scoring or count as a fresh retest.
      const {options,answer,variant,errors,...source} = q;
      const {value,unit}=numberAndUnit(options[answer].zh);
      fills.push({...source,id:'general-math-number-'+q.id,originalId:q.originalId||q.id,
        mathSource:q.id, mathGeneral:true,focusOnly:true,format:'fill',
        fields:[{label:bilingual(answerLabel.zh+(unit?' '+unit:''),answerLabel.en+(unit?' '+unit:'')),expected:value}]});
      questions.push(fills.at(-1));
    }
    const reused = new Set(fills.map(q=>q.mathSource));
    const chosen = choices.filter(q=>!reused.has(q.id)).slice(0,limits.choice);
    if(chosen.length!==limits.choice || fills.length!==limits.fill || contexts.length!==limits.context)
      throw new Error('Incomplete general math '+level+' '+topic+' '+[chosen.length,fills.length,contexts.length].join('/'));
    for(const [type,items] of Object.entries({choice:chosen,fill:fills,context:contexts})){
      for(const item of items){categories.set(item.id,type);active.push(item);}
    }
  }

  globalThis.EachVeyaGeneralMath = {active,categories,newLabels};
})();
