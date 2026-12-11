/* Unit 9 二次方根與商高定理・外掛補充包（math_sup9.js）
 * 來源對照：參考書《KO基測數學總複習》第 10 單元〈平方根與勾股定理〉
 * 處理說明：已轉換為新版 window.MATH_SUP.math9 = { tips, questions } 標準外掛格式，並保留全部表格與 SVG 圖形。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const tips = [
    '<b>必背完全平方數表（$10^2 \\sim 25^2$）：</b><div class="overflow-x-auto my-2"><table class="w-full text-xs border-collapse text-center"><tr><th class="border border-slate-300 dark:border-slate-600 p-1">$n$</th><td class="border border-slate-300 dark:border-slate-600 p-1">10</td><td class="border border-slate-300 dark:border-slate-600 p-1">11</td><td class="border border-slate-300 dark:border-slate-600 p-1">12</td><td class="border border-slate-300 dark:border-slate-600 p-1">13</td><td class="border border-slate-300 dark:border-slate-600 p-1">14</td><td class="border border-slate-300 dark:border-slate-600 p-1">15</td><td class="border border-slate-300 dark:border-slate-600 p-1">16</td><td class="border border-slate-300 dark:border-slate-600 p-1">17</td><td class="border border-slate-300 dark:border-slate-600 p-1">18</td><td class="border border-slate-300 dark:border-slate-600 p-1">19</td><td class="border border-slate-300 dark:border-slate-600 p-1">20</td><td class="border border-slate-300 dark:border-slate-600 p-1">21</td><td class="border border-slate-300 dark:border-slate-600 p-1">22</td><td class="border border-slate-300 dark:border-slate-600 p-1">23</td><td class="border border-slate-300 dark:border-slate-600 p-1">24</td><td class="border border-slate-300 dark:border-slate-600 p-1">25</td></tr><tr><th class="border border-slate-300 dark:border-slate-600 p-1">$n^2$</th><td class="border border-slate-300 dark:border-slate-600 p-1">100</td><td class="border border-slate-300 dark:border-slate-600 p-1">121</td><td class="border border-slate-300 dark:border-slate-600 p-1">144</td><td class="border border-slate-300 dark:border-slate-600 p-1">169</td><td class="border border-slate-300 dark:border-slate-600 p-1">196</td><td class="border border-slate-300 dark:border-slate-600 p-1">225</td><td class="border border-slate-300 dark:border-slate-600 p-1">256</td><td class="border border-slate-300 dark:border-slate-600 p-1">289</td><td class="border border-slate-300 dark:border-slate-600 p-1">324</td><td class="border border-slate-300 dark:border-slate-600 p-1">361</td><td class="border border-slate-300 dark:border-slate-600 p-1">400</td><td class="border border-slate-300 dark:border-slate-600 p-1">441</td><td class="border border-slate-300 dark:border-slate-600 p-1">484</td><td class="border border-slate-300 dark:border-slate-600 p-1">529</td><td class="border border-slate-300 dark:border-slate-600 p-1">576</td><td class="border border-slate-300 dark:border-slate-600 p-1">625</td></tr></table></div>',
    '<b>最簡根式的四個檢查條件（缺一不可）：</b><br>① 根號內的整數因數<b>不再含有大於 $1$ 的完全平方數</b>（如 $\\sqrt{32}=4\\sqrt{2}$）。<br>② 根號內<b>不可以有分數</b>（如 $\\sqrt{\\dfrac{2}{5}}=\\dfrac{\\sqrt{10}}{5}$）。<br>③ 根號內<b>不可以有小數</b>（如 $\\sqrt{3.8}=\\sqrt{\\dfrac{19}{5}}=\\dfrac{\\sqrt{95}}{5}$）。<br>④ <b>分母不可以有根號</b>，必須有理化（如 $\\dfrac{1}{\\sqrt{7}}=\\dfrac{\\sqrt{7}}{7}$）。',
    '<b>雙項根式分母有理化（共軛根式口訣）：</b><br>① 欲化簡 $\\dfrac{\\sqrt{c}}{\\sqrt{a}+\\sqrt{b}}$ $\\Rightarrow$ 分子、分母同乘 $(\\sqrt{a}-\\sqrt{b})$，利用平方差 $(a-b)$ 消去分母根號。<br>② 欲化簡 $\\dfrac{\\sqrt{c}}{\\sqrt{a}-\\sqrt{b}}$ $\\Rightarrow$ 分子、分母同乘 $(\\sqrt{a}+\\sqrt{b})$。',
    '<b>同類方根與加減運算：</b>將各根式化為<b>最簡根式</b>後，若根號內的被開方數完全相同（如 $\\sqrt{32}=4\\sqrt{2}$ 與 $\\sqrt{50}=5\\sqrt{2}$），即可合併係數；注意 $\\sqrt{a}+\\sqrt{b}\\neq\\sqrt{a+b}$，但乘除法可合併（$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$）。',
    '<b>特殊直角三角形三邊長比例（必背）：</b><br>① <b>$30^\\circ-60^\\circ-90^\\circ$ 直角三角形：</b>三邊長比 $= 1 : \\sqrt{3} : 2$（短股：長股：斜邊，<b>斜邊對應 $2$，不是 $\\sqrt{3}$</b>）。<br>② <b>$45^\\circ-45^\\circ-90^\\circ$ 等腰直角三角形：</b>三邊長比 $= 1 : 1 : \\sqrt{2}$（股：股：斜邊）。<br>③ <b>$15^\\circ-75^\\circ-90^\\circ$ 直角三角形（參考）：</b>三邊長比 $= 1 : (2+\\sqrt{3}) : (\\sqrt{2}+\\sqrt{6})$。',
    '<b>坐標平面上的等腰／正三角形求頂點技巧：</b>底邊在水平線（如 $x$ 軸）上時，頂點在底邊的中垂線上 $\\Rightarrow$ 頂點 $x$ 坐標為底邊兩端點的<b>中點 $x$ 坐標</b>，再利用畢氏定理求出高即為 $y$ 坐標的絕對值。',
    '<b>根式開方正負號與帶分數陷阱：</b><br>① 化簡 $\\sqrt{a^2b^4}$ 時要注意正負號：$\\sqrt{a^2b^4}=|a|\\cdot b^2$（$b^2\\ge 0$ 不用加絕對值，但 $a$ 若為負數則 $|a|=-a$）。<br>② 帶分數開根號切勿拆開整數與分數（如 $\\sqrt{9\\dfrac{4}{25}}\\neq 3\\dfrac{2}{5}$），必須先化為假分數 $\\sqrt{\\dfrac{229}{25}}=\\dfrac{\\sqrt{229}}{5}$。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup9-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '下列哪一個數與 $3\\sqrt{2}$ <b>不是</b>同類方根？',
      ['$\\sqrt{32}$', '$\\dfrac{1}{\\sqrt{2}}$', '$\\sqrt{12}$', '$\\sqrt{50}$'],
      2,
      '先各自化為最簡根式：(A) $\\sqrt{32}=4\\sqrt{2}$；(B) $\\dfrac{1}{\\sqrt{2}}=\\dfrac{1}{2}\\sqrt{2}$；(C) $\\sqrt{12}=2\\sqrt{3}$；(D) $\\sqrt{50}=5\\sqrt{2}$。只有 (C) 根號內為 $3$，與 $3\\sqrt{2}$ 不是同類方根。'
    ),
    Q(
      '下列何者正確？',
      ['$\\sqrt{2}+\\sqrt{6}=\\sqrt{8}$', '$4\\sqrt{3}-\\sqrt{3}=4$', '$\\sqrt{24}\\div 2=\\sqrt{6}$', '$\\sqrt{\\dfrac{3}{5}}\\times 10=\\sqrt{6}$'],
      2,
      '(A) 不同類方根不可相加；(B) $4\\sqrt{3}-\\sqrt{3}=3\\sqrt{3}$；(C) $\\sqrt{24}\\div 2=\\dfrac{2\\sqrt{6}}{2}=\\sqrt{6}$，正確；(D) $\\sqrt{\\dfrac{3}{5}}\\times 10=\\dfrac{\\sqrt{15}}{5}\\times 10=2\\sqrt{15}$。'
    ),
    Q(
      '下列何者大於 $1$？',
      ['$\\dfrac{\\sqrt{5}}{\\sqrt{3}}$', '$\\dfrac{\\sqrt{3}}{\\sqrt{5}}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{\\sqrt{3}}{3}$'],
      0,
      '正數分式中，分子大於分母則其值大於 $1$。(A) 因為 $\\sqrt{5}>\\sqrt{3}$，所以 $\\dfrac{\\sqrt{5}}{\\sqrt{3}}>1$；(B) 分子小於分母；(C) $\\dfrac{\\sqrt{2}}{\\sqrt{4}}<1$；(D) $\\dfrac{\\sqrt{3}}{\\sqrt{9}}<1$。'
    ),
    Q(
      '下列哪一個數是負數？',
      ['$3-\\sqrt{3}$', '$\\sqrt{\\dfrac{1}{2}}-\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{3}-\\sqrt{2}}{\\sqrt{3}+\\sqrt{2}}$', '$2\\sqrt{6}-4\\sqrt{2}$'],
      3,
      '(A) $\\sqrt{9}-\\sqrt{3}>0$；(B) $\\sqrt{\\dfrac{1}{2}}-\\sqrt{\\dfrac{1}{4}}>0$；(C) 分子分母皆正；(D) $2\\sqrt{6}-4\\sqrt{2}=\\sqrt{24}-\\sqrt{32}<0$，為負數。'
    ),
    Q(
      '計算 $(\\sqrt{13}-\\sqrt{3})^2(\\sqrt{3}+\\sqrt{13})^2-10^2=?$',
      ['$-3$', '$0$', '$3$', '$13$'],
      1,
      '原式 $=[(\\sqrt{13}-\\sqrt{3})(\\sqrt{13}+\\sqrt{3})]^2-10^2=(13-3)^2-10^2=10^2-10^2=0$。'
    ),
    Q(
      '假設 $x=\\sqrt{12},\\ y=\\sqrt{13}$，則 $(x+y)^2-2xy$ 之值為何？',
      ['$5$', '$5-4\\sqrt{39}$', '$25-4\\sqrt{39}$', '$25$'],
      3,
      '$(x+y)^2-2xy=(x^2+2xy+y^2)-2xy=x^2+y^2=(\\sqrt{12})^2+(\\sqrt{13})^2=12+13=25$。'
    ),
    Q(
      '比較 $\\dfrac{7}{5},\\ \\sqrt{\\dfrac{7}{5}},\\ \\dfrac{7}{\\sqrt{5}},\\ \\dfrac{\\sqrt{7}}{5}$ 四個數值，何者最小？',
      ['$\\dfrac{7}{5}$', '$\\sqrt{\\dfrac{7}{5}}$', '$\\dfrac{7}{\\sqrt{5}}$', '$\\dfrac{\\sqrt{7}}{5}$'],
      3,
      '四數皆為正數，比較平方後的大小：$\\left(\\dfrac{7}{5}\\right)^2=\\dfrac{49}{25}$， $\\left(\\sqrt{\\dfrac{7}{5}}\\right)^2=\\dfrac{7}{5}=\\dfrac{35}{25}$， $\\left(\\dfrac{7}{\\sqrt{5}}\\right)^2=\\dfrac{49}{5}=\\dfrac{245}{25}$， $\\left(\\dfrac{\\sqrt{7}}{5}\\right)^2=\\dfrac{7}{25}$。因為 $\\dfrac{7}{25}$ 最小，故 $\\dfrac{\\sqrt{7}}{5}$ 最小。'
    ),
    Q(
      '請問：$\\dfrac{225}{256}$ 的平方根是下列哪一個選項？',
      ['$\\dfrac{15}{16}$', '$\\pm\\dfrac{15}{16}$', '$\\dfrac{\\sqrt{15}}{4}$', '$\\pm\\dfrac{\\sqrt{15}}{4}$'],
      1,
      '$\\dfrac{225}{256}=\\left(\\dfrac{15}{16}\\right)^2$，正數有兩個平方根，故為 $\\pm\\sqrt{\\dfrac{225}{256}}=\\pm\\dfrac{15}{16}$。'
    ),
    Q(
      '若 $3&lt;x<9$，且 $\\sqrt{(x-9)^2}+\\sqrt{(2x-6)^2}=?$',
      ['$x-3$', '$-3$', '$x+3$', '$3$'],
      2,
      '因為 $3&lt;x<9$，所以 $x-9<0$ 且 $2x-6>0$。原式 $=|x-9|+|2x-6|=(9-x)+(2x-6)=x+3$。'
    ),
    Q(
      '若 $a>0,\\ b<0$，則 $\\sqrt{a^2}+\\sqrt{b^2}-\\sqrt{a^2b^4}=?$',
      ['$a+b+ab^2$', '$a-b+ab^2$', '$a+b-ab^2$', '$a-b-ab^2$'],
      3,
      '因為 $a>0,\\ b<0$，所以 $|a|=a,\\ |b|=-b,\\ |ab^2|=ab^2$。原式 $=|a|+|b|-|ab^2|=a+(-b)-ab^2=a-b-ab^2$。'
    ),
    Q(
      '滿足 $11\\le\\sqrt{n}<13$ 的整數 $n$ 有多少個？',
      ['$47$', '$48$', '$49$', '$50$'],
      1,
      '三邊同時平方得 $11^2\\le n<13^2\\Rightarrow 121\\le n<169$，整數 $n$ 共有 $169-121=48$ 個。'
    ),
    Q(
      '一個直角三角形的斜邊長為 $13$，周長為 $30$，則此三角形的面積為何？',
      ['$30$', '$25$', '$35$', '$20$'],
      0,
      '設兩股為 $a,b$，則 $\\begin{cases}a+b=30-13=17\\\\a^2+b^2=13^2=169\\end{cases}$。利用乘法公式 $2ab=(a+b)^2-(a^2+b^2)=17^2-169=289-169=120$，故面積 $=\\dfrac{1}{2}ab=\\dfrac{120}{4}=30$（或直接認出商高數 $5$、$12$、$13$，面積 $\\dfrac{5\\times 12}{2}=30$）。'
    ),
    Q(
      '如圖，四邊形 $ABCD$ 與 $AEFG$ 均為正方形（$B$ 點在 $\\overline{FG}$ 上），若 $ABCD$ 的面積為 $78$ 平方公分，$AEFG$ 的面積為 $94$ 平方公分，則 $\\overline{BG}=?$',
      ['$2$', '$3$', '$4$', '$5$'],
      2,
      '正方形 $ABCD$ 邊長 $\\overline{AB}=\\sqrt{78}$，正方形 $AEFG$ 邊長 $\\overline{AG}=\\sqrt{94}$。在直角 $\\triangle ABG$ 中（$\\angle B=90^\\circ$），$\\overline{BG}=\\sqrt{\\overline{AG}^2-\\overline{AB}^2}=\\sqrt{94-78}=\\sqrt{16}=4$。',
      "<svg viewBox='0 0 210 150' width='210' height='150' xmlns='http://www.w3.org/2000/svg'><rect x='85' y='30' width='75' height='75' fill='none' stroke='currentColor' stroke-width='1.5'/><polygon points='85,30 135,105 60,155 10,80' transform='scale(0.8) translate(25,5)' fill='rgba(59,130,246,0.12)' stroke='#2563eb' stroke-width='1.5'/><text x='78' y='24' font-size='11' fill='currentColor'>A</text><text x='163' y='28' font-size='11' fill='currentColor'>D</text><text x='74' y='115' font-size='11' fill='currentColor'>B</text><text x='163' y='115' font-size='11' fill='currentColor'>C</text><text x='115' y='117' font-size='11' fill='currentColor'>G</text><text x='22' y='72' font-size='11' fill='currentColor'>E</text><text x='63' y='142' font-size='11' fill='currentColor'>F</text></svg>"
    ),
    Q(
      '如圖的數線上有 $A(3.5),\\ B(4.5),\\ C(5.5),\\ D(6.5)$ 四點，其中哪一點所表示的數最接近 $\\sqrt{13.1}$？（98 基測二）',
      ['$A$', '$B$', '$C$', '$D$'],
      0,
      '因為 $3^2=9,\\ 4^2=16$，且 $9<13.1<16$，所以 $3<\\sqrt{13.1}<4$，數線上介於 $3$ 與 $4$ 之間的只有 $A$ 點。',
      "<svg viewBox='0 0 280 65' width='280' height='65' xmlns='http://www.w3.org/2000/svg'><line x1='15' y1='40' x2='265' y2='40' stroke='currentColor' stroke-width='1.5'/><polygon points='265,40 258,36 258,44' fill='currentColor'/><text x='268' y='44' font-size='12' fill='currentColor'>x</text><line x1='30' y1='35' x2='30' y2='45' stroke='currentColor'/><text x='26' y='58' font-size='11' fill='currentColor'>3</text><line x1='57' y1='35' x2='57' y2='45' stroke='#2563eb' stroke-width='2'/><text x='52' y='26' font-size='11' font-weight='bold' fill='#2563eb'>A</text><line x1='85' y1='35' x2='85' y2='45' stroke='currentColor'/><text x='81' y='58' font-size='11' fill='currentColor'>4</text><line x1='112' y1='35' x2='112' y2='45' stroke='#2563eb' stroke-width='2'/><text x='107' y='26' font-size='11' font-weight='bold' fill='#2563eb'>B</text><line x1='140' y1='35' x2='140' y2='45' stroke='currentColor'/><text x='136' y='58' font-size='11' fill='currentColor'>5</text><line x1='167' y1='35' x2='167' y2='45' stroke='#2563eb' stroke-width='2'/><text x='162' y='26' font-size='11' font-weight='bold' fill='#2563eb'>C</text><line x1='195' y1='35' x2='195' y2='45' stroke='currentColor'/><text x='191' y='58' font-size='11' fill='currentColor'>6</text><line x1='222' y1='35' x2='222' y2='45' stroke='#2563eb' stroke-width='2'/><text x='217' y='26' font-size='11' font-weight='bold' fill='#2563eb'>D</text><line x1='250' y1='35' x2='250' y2='45' stroke='currentColor'/><text x='246' y='58' font-size='11' fill='currentColor'>7</text></svg>",
      '歷屆基測題'
    ),
    Q(
      '對於 $\\sqrt{5678}$ 的值，下列關係式何者正確？（98 基測一）',
      ['$55<\\sqrt{5678}<60$', '$65<\\sqrt{5678}<70$', '$75<\\sqrt{5678}<80$', '$85<\\sqrt{5678}<90$'],
      2,
      '計算完全平方數夾擠：$75^2=5625$，$80^2=6400$。因為 $5625<5678<6400$，所以 $75<\\sqrt{5678}<80$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '若 $a$ 是 $200.4$ 的正平方根，則下列關係式何者正確？（97 基測二）',
      ['$14&lt;a<15$', '$20.0&lt;a<20.1$', '$200&lt;a<201$', '$40000&lt;a<40401$'],
      0,
      '$a=\\sqrt{200.4}$，即 $a^2=200.4$。因為 $14^2=196<200.4<225=15^2$，所以 $14&lt;a<15$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '$\\sqrt{19}$ 的值介於下列哪兩數之間？（97 基測一）',
      ['$4.2,\\ 4.3$', '$4.3,\\ 4.4$', '$4.4,\\ 4.5$', '$4.5,\\ 4.6$'],
      1,
      '計算一位小數的平方：$(4.3)^2=18.49$，$(4.4)^2=19.36$。因為 $18.49<19<19.36$，所以 $4.3<\\sqrt{19}<4.4$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '以下是甲、乙、丙三人看地圖時對四個地標的描述：<br>甲：從學校向北直走 $500$ 公尺，再向東直走 $100$ 公尺可到圖書館。<br>乙：從學校向西直走 $300$ 公尺，再向北直走 $200$ 公尺可到郵局。<br>丙：郵局在火車站西方 $200$ 公尺處。<br>根據三人的描述，若從圖書館出發，判斷下列哪一種走法，其終點是火車站？（97 基測一）',
      [
        '向南直走 $300$ 公尺，再向西直走 $200$ 公尺',
        '向南直走 $300$ 公尺，再向西直走 $600$ 公尺',
        '向南直走 $700$ 公尺，再向西直走 $200$ 公尺',
        '向南直走 $700$ 公尺，再向西直走 $600$ 公尺'
      ],
      0,
      '以學校為原點 $(0,0)$（向東為 $+x$、向北為 $+y$）：圖書館 $(100,500)$，郵局 $(-300,200)$；郵局在火車站西方 $200$ 公尺，故火車站為 $(-300+200,200)=(-100,200)$。從圖書館 $(100,500)$ 到火車站 $(-100,200)$：$y$ 減少 $300$（向南 $300$ 公尺），$x$ 減少 $200$（向西 $200$ 公尺）。',
      "<svg viewBox='0 0 220 175' width='220' height='175' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='150' x2='200' y2='150' stroke='currentColor' stroke-width='1.2'/><line x1='110' y1='165' x2='110' y2='15' stroke='currentColor' stroke-width='1.2'/><text x='106' y='12' font-size='10' fill='currentColor'>北</text><text x='203' y='153' font-size='10' fill='currentColor'>東</text><circle cx='110' cy='150' r='3' fill='currentColor'/><text x='115' y='162' font-size='10' fill='currentColor'>學校(0,0)</text><circle cx='135' cy='30' r='3.5' fill='#2563eb'/><text x='140' y='34' font-size='10' fill='#2563eb'>圖書館(100,500)</text><circle cx='35' cy='102' r='3.5' fill='#16a34a'/><text x='5' y='94' font-size='10' fill='#16a34a'>郵局(-300,200)</text><circle cx='85' cy='102' r='3.5' fill='#dc2626'/><text x='55' y='118' font-size='10' fill='#dc2626'>火車站(-100,200)</text><line x1='35' y1='102' x2='85' y2='102' stroke='#dc2626' stroke-dasharray='3,2'/></svg>",
      '歷屆基測題'
    ),
    Q(
      '若 $x+y$ 的負平方根是 $-3$，且 $x-y$ 的正平方根是 $5$，求 $x+2y=?$',
      ['$8$', '$1$', '$2$', '$-8$'],
      1,
      '由題意得 $\\begin{cases}x+y=(-3)^2=9\\\\x-y=5^2=25\\end{cases}$，兩式相加 $2x=34\\Rightarrow x=17$，代回得 $y=-8$。所求 $x+2y=17+2\\times(-8)=1$。'
    ),
    Q(
      '在坐標平面上有一正三角形 $ABC$，已知底邊兩端點為 $A(-3,0)$、$B(21,0)$，且 $C$ 點在第一象限，試求 $C$ 點坐標為何？',
      ['$(9,\\ 12)$', '$(9,\\ 12\\sqrt{3})$', '$(12,\\ 9\\sqrt{3})$', '$(12,\\ 12\\sqrt{3})$'],
      1,
      '$\\overline{AB}$ 中點 $D$ 的 $x$ 坐標為 $\\dfrac{-3+21}{2}=9$，正三角形邊長 $\\overline{AB}=21-(-3)=24$，半邊長 $\\overline{AD}=12$。高 $\\overline{CD}=\\sqrt{24^2-12^2}=\\sqrt{432}=12\\sqrt{3}$，故 $C$ 點坐標為 $(9,\\ 12\\sqrt{3})$。',
      "<svg viewBox='0 0 210 145' width='210' height='145' xmlns='http://www.w3.org/2000/svg'><line x1='15' y1='120' x2='195' y2='120' stroke='currentColor' stroke-width='1.3'/><line x1='55' y1='135' x2='55' y2='15' stroke='currentColor' stroke-width='1.3'/><polygon points='35,120 175,120 105,22' fill='rgba(37,99,235,0.1)' stroke='#2563eb' stroke-width='1.6'/><line x1='105' y1='22' x2='105' y2='120' stroke='#2563eb' stroke-dasharray='3,2'/><text x='18' y='134' font-size='10' fill='currentColor'>A(-3,0)</text><text x='158' y='134' font-size='10' fill='currentColor'>B(21,0)</text><text x='101' y='134' font-size='10' fill='currentColor'>D</text><text x='110' y='24' font-size='11' font-weight='bold' fill='#2563eb'>C</text></svg>"
    )
  ];

  window.MATH_SUP.math9 = { tips, questions };
})();
