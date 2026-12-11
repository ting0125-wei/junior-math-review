window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';
var TD = 'border border-slate-300 dark:border-slate-600 p-1 text-center';

/* ---------- SVG 小工具 ---------- */
function svgWrap(w, h, body) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + w + 'px;width:100%" class="mx-auto" fill="none" stroke="currentColor" stroke-width="1.5" font-size="12" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}
function tx(x, y, s) {
  return '<text x="' + x + '" y="' + y + '" fill="currentColor" stroke="none">' + s + '</text>';
}

var SVG_TRI = svgWrap(230, 140,
  '<polygon points="30,20 30,110 190,110"/>' +
  '<polyline points="30,95 45,95 45,110"/>' +
  tx(12, 68, 'a') + tx(105, 128, 'b') + tx(122, 58, 'c') +
  tx(200, 66, '斜邊 c') + tx(2, 12, '股 a') + tx(86, 138, '股 b'));

var SVG_SEMI = svgWrap(240, 160,
  '<polygon points="120,20 120,100 60,100"/>' +
  '<path d="M120 20 A40 40 0 0 1 120 100" fill="rgba(100,116,139,.4)"/>' +
  '<path d="M60 100 A30 30 0 0 0 120 100" fill="rgba(100,116,139,.4)"/>' +
  tx(118, 14, 'A') + tx(48, 104, 'C') + tx(124, 114, 'B'));

var SVG_TRAP = svgWrap(200, 150,
  '<polygon points="20,130 140,130 140,50 20,100"/>' +
  tx(8, 118, '5') + tx(146, 92, '10') + tx(72, 146, '12') + tx(70, 66, 'x'));

var SVG_KITE = svgWrap(200, 140,
  '<polygon points="100,10 30,80 100,130 170,80"/>' +
  '<line x1="100" y1="10" x2="100" y2="130"/><line x1="30" y1="80" x2="170" y2="80"/>' +
  tx(96, 8, 'A') + tx(16, 84, 'B') + tx(174, 84, 'D') + tx(96, 140, 'C') + tx(102, 94, 'O'));

var SVG_ARC = svgWrap(230, 120,
  '<polygon points="10,90 202,90 202,34"/>' +
  '<path d="M202 90 A192 192 0 0 0 194.3 36.2"/><path d="M202 90 A56 56 0 0 1 148.2 49.7"/>' +
  tx(2, 104, 'A') + tx(206, 104, 'C') + tx(206, 32, 'B') + tx(150, 44, 'N') + tx(184, 32, 'M') +
  tx(100, 106, '24') + tx(208, 64, '7'));

var SVG_COORD = svgWrap(220, 140,
  '<line x1="10" y1="115" x2="210" y2="115"/><line x1="30" y1="135" x2="30" y2="5"/>' +
  '<line x1="30" y1="115" x2="125" y2="-12" stroke-dasharray="0"/>' +
  '<polygon points="30,115 105,15 105,115"/>' +
  tx(16, 130, 'O') + tx(104, 11, 'A(a,b)') + tx(104, 130, 'B') + tx(200, 108, 'x') + tx(34, 12, 'y'));

var SVG_ALT = svgWrap(220, 110,
  '<polygon points="30,20 174,20 30,80"/>' +
  '<line x1="30" y1="20" x2="51.3" y2="71.1"/>' +
  tx(18, 18, 'A') + tx(178, 22, 'B') + tx(16, 90, 'C') + tx(54, 84, 'D') + tx(96, 14, '12') + tx(12, 52, '5'));

var SVG_Q1 = svgWrap(200, 140,
  '<polygon points="20,20 20,110 120,110 140,80"/>' +
  '<line x1="20" y1="20" x2="120" y2="110" stroke-dasharray="4 3"/>' +
  tx(10, 18, 'A') + tx(10, 122, 'B') + tx(118, 124, 'C') + tx(144, 80, 'D') +
  tx(6, 66, '7') + tx(66, 124, 'a') + tx(132, 98, 'b') + tx(86, 40, '9'));

var SVG_GRID = (function () {
  var s = '';
  for (var i = 0; i <= 9; i++) s += '<line x1="' + (10 + i * 20) + '" y1="10" x2="' + (10 + i * 20) + '" y2="110" stroke="#94a3b8" stroke-width=".6"/>';
  for (var j = 0; j <= 5; j++) s += '<line x1="10" y1="' + (10 + j * 20) + '" x2="190" y2="' + (10 + j * 20) + '" stroke="#94a3b8" stroke-width=".6"/>';
  function pt(c, r, n) { return '<circle cx="' + (10 + c * 20) + '" cy="' + (10 + r * 20) + '" r="3" fill="currentColor"/>' + tx(10 + c * 20 + 5, 10 + r * 20 - 4, n); }
  return svgWrap(200, 125, s + pt(3, 0, 'A') + pt(8, 0, 'D') + pt(5, 4, 'B') + pt(2, 3, 'C'));
})();

var SVG_CAR = svgWrap(220, 110,
  '<polyline points="40,30 88,30 116.8,68.4 188.8,14.4"/>' +
  '<line x1="88" y1="30" x2="188.8" y2="14.4" stroke-dasharray="4 3"/>' +
  tx(30, 26, '甲') + tx(84, 24, '乙') + tx(114, 84, '丙') + tx(190, 12, '丁'));

var SVG_Q4 = svgWrap(200, 130,
  '<polygon points="20,110 90.7,110 90.7,39.3 65.8,25.8"/>' +
  '<line x1="20" y1="110" x2="90.7" y2="39.3" stroke-dasharray="4 3"/>' +
  tx(8, 114, 'B') + tx(94, 114, 'C') + tx(94, 40, 'D') + tx(58, 22, 'A') + tx(50, 122, '5') + tx(96, 78, '5') + tx(76, 28, '2'));

var SVG_M7 = svgWrap(200, 130,
  '<polygon points="100,10 20,110 180,110"/>' +
  '<line x1="100" y1="10" x2="100" y2="110"/><line x1="20" y1="110" x2="100" y2="60"/><line x1="180" y1="110" x2="100" y2="60"/>' +
  tx(96, 8, 'A') + tx(8, 114, 'B') + tx(182, 114, 'C') + tx(94, 124, 'D') + tx(104, 62, 'E') + tx(46, 52, '8') + tx(150, 78, '5'));

var SVG_M8 = svgWrap(230, 150,
  '<polygon points="150,130 200,130 200,10"/>' +
  '<rect x="165" y="95" width="35" height="35"/>' +
  tx(168, 144, '5') + tx(204, 70, '12') + tx(150, 62, '13') + tx(178, 118, 'r'));

var SVG_M9 = svgWrap(200, 150,
  '<rect x="10" y="10" width="121" height="121"/>' +
  '<polygon points="69,10 131,69 72,131 10,72" fill="rgba(100,116,139,.35)"/>' +
  tx(2, 8, 'A') + tx(134, 8, 'B') + tx(134, 140, 'C') + tx(2, 140, 'D') + tx(66, 8, 'P') + tx(0, 76, 'Q') + tx(60, 66, '甲'));

var SVG_M10 = svgWrap(200, 180,
  '<rect x="10" y="10" width="150" height="150"/>' +
  '<line x1="10" y1="60" x2="160" y2="160"/><line x1="60" y1="10" x2="160" y2="160"/>' +
  tx(0, 8, 'A') + tx(58, 7, 'Q') + tx(164, 8, 'D') + tx(0, 62, 'P') + tx(0, 172, 'B') + tx(164, 172, 'C'));

var SVG_A2 = svgWrap(220, 130,
  '<rect x="10" y="10" width="102" height="90"/>' +
  '<polygon points="10,10 58,100 112,71 112,10" fill="rgba(100,116,139,.35)"/>' +
  tx(2, 8, 'A') + tx(116, 8, 'D') + tx(2, 114, 'B') + tx(116, 114, 'C') + tx(52, 114, 'F') + tx(116, 74, 'E'));

/* ---------- 主資料 ---------- */
window.MATH_DATA.math9 = {

  notes: `
<div class="${BC}">
  <h2 class="text-xl font-bold mb-2">Unit 9　二次方根與商高定理</h2>
  <p class="font-semibold mb-1">能力指標</p>
  <ul class="list-disc pl-5 space-y-1 text-sm">
    <li>（N-4-01）能理解二次方根的意義。</li>
    <li>（N-4-01）能求二次方根的近似值。</li>
    <li>（N-4-02）能理解二次方根最簡式的意義，並做化簡。</li>
    <li>（N-4-02）能理解二次方根的加、減、乘、除規則。</li>
    <li>（N-4-02、A-4-01）能理解簡單根式的化簡及有理化。</li>
    <li>（S-4-08、A-4-03）能理解勾股定理（商高定理）。</li>
    <li>（S-4-05、A-4-03）能由簡單面積計算導出勾股定理。</li>
    <li>（S-4-05、A-4-03）能理解勾股定理的應用。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力一：二次方根的意義與化簡</h3>
  <p class="font-semibold">一、二次方根（平方根）</p>
  <p>若 $b^2=a$，則 <span class="cloze">$b$ 是 $a$ 的二次方根（平方根）</span>。一個正數 $a$ 的平方根有 <span class="cloze">兩個</span>，記作 $\\pm\\sqrt{a}$。</p>
  <p class="font-semibold mt-3">二、二次方根的性質（$a\\in\\mathbb{R}$）</p>
  <table class="w-full text-sm border-collapse my-2">
    <tr><th class="${TD}">屬性</th><th class="${TD}">狀態</th><th class="${TD}">備註</th></tr>
    <tr><td class="${TD}">$a>0$</td><td class="${TD}">$\\pm\\sqrt{a}$</td><td class="${TD}"><span class="cloze">2 個平方根</span></td></tr>
    <tr><td class="${TD}">$a=0$</td><td class="${TD}">$\\sqrt{0}=0$</td><td class="${TD}">1 個平方根 0</td></tr>
    <tr><td class="${TD}">$a<0$</td><td class="${TD}">沒有平方根</td><td class="${TD}"><span class="cloze">負數沒有平方根</span></td></tr>
    <tr><td class="${TD}">$a\\ge 0$</td><td class="${TD}" colspan="2">$\\sqrt{a^2}=|a|=(\\sqrt{a})^2$（註：$(\\sqrt{a})^2=a$）</td></tr>
  </table>
  <p class="font-semibold mt-3">三、二次方根的乘、除法</p>
  <p>（一）乘法（$a\\ge0,\\ b\\ge0$）：<span class="cloze">$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$</span></p>
  <p class="text-sm">證明：設 $x=\\sqrt{a}\\times\\sqrt{b}$，則 $x^2=(\\sqrt{a})^2(\\sqrt{b})^2=ab$，故 $x=\\sqrt{ab}$。</p>
  <p>（二）除法（$a\\ge0,\\ b>0$）：<span class="cloze">$\\sqrt{a}\\div\\sqrt{b}=\\sqrt{a\\div b}$</span>，即 $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}$</p>
  <p class="text-sm">證明：設 $x=\\dfrac{\\sqrt{a}}{\\sqrt{b}}$，則 $x^2=\\dfrac{a}{b}$，故 $x=\\sqrt{\\dfrac{a}{b}}$。</p>
  <p class="font-semibold mt-3">（三）其它</p>
  <ol class="list-decimal pl-5 space-y-1">
    <li>$a\\ge0 \\Rightarrow$ <span class="cloze">$\\sqrt{a^2b}=a\\sqrt{b}$</span>（把完全平方因數提出根號外）</li>
    <li>$a\\ge0,\\ b>0 \\Rightarrow \\sqrt{\\dfrac{a}{b}}=\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\dfrac{\\sqrt{a}}{\\sqrt{b}}\\times\\dfrac{\\sqrt{b}}{\\sqrt{b}}=$ <span class="cloze">$\\dfrac{\\sqrt{ab}}{b}$</span>（有理化分母）</li>
    <li>$a\\in\\mathbb{R}$：<span class="cloze">$\\sqrt{a^2}=|a|$</span> $=\\begin{cases}a & (a\\ge0)\\\\ -a & (a<0)\\end{cases}$</li>
    <li>$a,b\\in\\mathbb{R}$：$\\sqrt{(a-b)^2}=|a-b|=\\begin{cases}a-b & (a\\ge b)\\\\ b-a & (a&lt;b)\\end{cases}$</li>
    <li>$\\sqrt{a^2}+\\sqrt{b^2}=0 \\iff |a|+|b|=0 \\Rightarrow$ <span class="cloze">$a=0,\\ b=0$</span></li>
  </ol>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【平方根的性質】講解一</h4>
  <p>（1）$\\dfrac{4}{49}$ 的平方根？（2）$9\\dfrac{1}{25}$ 的平方根？</p>
  <p class="mt-1">（1）$\\pm\\sqrt{\\dfrac{4}{49}}=\\pm\\sqrt{\\left(\\dfrac{2}{7}\\right)^2}=\\pm\\dfrac{2}{7}$</p>
  <p>（2）$\\pm\\sqrt{9\\dfrac{1}{25}}=\\pm\\sqrt{\\dfrac{226}{25}}=\\pm\\dfrac{\\sqrt{226}}{5}$</p>
  <h4 class="font-bold mt-3 mb-2">練習一</h4>
  <p>（1）$a$ 的平方根為 $\\pm2$，則 $a=?$　（2）$\\sqrt{1296}$ 的平方根？</p>
  <p class="mt-1">（1）$a=(\\pm2)^2=4$。（原書詳解寫成 $4^2=16$，應為誤植；$a$ 的平方根是 $\\pm2$，故 $a=4$。）</p>
  <p>（2）$1296=36^2$，所以 $\\sqrt{1296}=36$，而 $36$ 的平方根為 $\\pm\\sqrt{36}=\\pm6$。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【平方根的計算與比較大小】講解二</h4>
  <p>（1）$\\sqrt{2\\dfrac14}-\\sqrt{18\\dfrac1{16}}+\\sqrt{2\\dfrac{34}{81}}=?$</p>
  <p class="mt-1">$=\\sqrt{\\dfrac94}-\\sqrt{\\dfrac{289}{16}}+\\sqrt{\\dfrac{196}{81}}=\\dfrac32-\\dfrac{17}{4}+\\dfrac{14}{9}=\\dfrac{54-153+56}{36}=\\dfrac{-43}{36}$</p>
  <p class="mt-2">（2）比較 $a=\\sqrt{\\dfrac43},\\ b=\\sqrt{\\dfrac54},\\ c=\\sqrt{\\dfrac97}$：</p>
  <p>$\\dfrac43=1.33>\\dfrac97=1.29>\\dfrac54=1.25 \\Rightarrow$ <span class="cloze">$a>c>b$</span>（根號內愈大，值愈大）</p>
  <h4 class="font-bold mt-3 mb-2">練習二</h4>
  <p>（1）$\\dfrac52+\\sqrt{\\dfrac52}-\\dfrac{5}{\\sqrt2}+\\dfrac{\\sqrt5}{2}=?$</p>
  <p class="mt-1">$\\sqrt{\\dfrac52}=\\dfrac{\\sqrt{10}}{2}$，$\\dfrac5{\\sqrt2}=\\dfrac{5\\sqrt2}{2}$，故原式 $=\\dfrac{5+\\sqrt{10}-5\\sqrt2+\\sqrt5}{2}$</p>
  <p class="mt-2">（2）$a>0,b>0,c>0$，$a\\times\\dfrac{7}{\\sqrt{11}}=b\\times\\dfrac{\\sqrt7}{11}=c\\times\\sqrt{\\dfrac7{11}}$，比較 $a,b,c$。</p>
  <p>平方後的倍率：$\\dfrac{49}{11}>\\dfrac7{11}>\\dfrac7{121}$，三式乘積相等 → 倍率愈大，數愈小，故 <span class="cloze">$a&lt;c&lt;b$</span>。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力二：二次方根的近似值</h3>
  <p>大於 0 且非完全平方的數 $a$，$\\sqrt{a}$ 是 <span class="cloze">無理數</span>（不循環無限小數），可用近似值代表。</p>
  <p class="font-semibold mt-2">求近似值的方式</p>
  <ol class="list-decimal pl-5 space-y-1">
    <li>使用計算機（快速簡易，考試幾乎不考）：先按數字，再按 $\\sqrt{\\ }$ 鍵。例：$\\sqrt{21}\\approx4.5825756$。</li>
    <li>使用乘開方表（僅基測會考）：例 $\\sqrt{56}\\approx7.483315$，$\\sqrt{570}\\approx23.87467$，$58^2=3364$。</li>
    <li><b>十分逼近法</b>（一般考試都會考）：$a,x,b>0$，<span class="cloze">$a^2&lt;x&lt;b^2\\iff a<\\sqrt{x}&lt;b$</span></li>
  </ol>
  <p class="mt-2">例：$\\sqrt{56}$ 到小數第一位：$7^2<56<8^2\\Rightarrow7<\\sqrt{56}<8$；$7.4^2<56<7.5^2\\Rightarrow7.4<\\sqrt{56}<7.5$。</p>
  <table class="w-full text-sm border-collapse my-3">
    <tr><th class="${TD}">$N$</th><th class="${TD}">$N^2$</th><th class="${TD}">$\\sqrt N$</th><th class="${TD}">$\\sqrt{10N}$</th><th class="${TD}">$N^3$</th></tr>
    <tr><td class="${TD}">55</td><td class="${TD}">3025</td><td class="${TD}">7.416198</td><td class="${TD}">23.45208</td><td class="${TD}">166375</td></tr>
    <tr><td class="${TD}">56</td><td class="${TD}">3136</td><td class="${TD}">7.483315</td><td class="${TD}">23.66432</td><td class="${TD}">175616</td></tr>
    <tr><td class="${TD}">57</td><td class="${TD}">3249</td><td class="${TD}">7.549834</td><td class="${TD}">23.87467</td><td class="${TD}">185193</td></tr>
    <tr><td class="${TD}">58</td><td class="${TD}">3364</td><td class="${TD}">7.615773</td><td class="${TD}">24.08319</td><td class="${TD}">195112</td></tr>
  </table>
  <table class="w-full text-sm border-collapse my-3">
    <tr><th class="${TD}">$N$</th><th class="${TD}">$\\sqrt[3]{N}$</th><th class="${TD}">$\\sqrt[3]{10N}$</th><th class="${TD}">$\\sqrt[3]{100N}$</th></tr>
    <tr><td class="${TD}">55</td><td class="${TD}">3.802952</td><td class="${TD}">8.193213</td><td class="${TD}">17.65174</td></tr>
    <tr><td class="${TD}">56</td><td class="${TD}">3.825862</td><td class="${TD}">8.242571</td><td class="${TD}">17.75808</td></tr>
    <tr><td class="${TD}">57</td><td class="${TD}">3.848501</td><td class="${TD}">8.291344</td><td class="${TD}">17.86316</td></tr>
    <tr><td class="${TD}">58</td><td class="${TD}">3.870877</td><td class="${TD}">8.339551</td><td class="${TD}">17.96702</td></tr>
  </table>
  <p class="font-semibold mt-3">小數點移位技巧</p>
  <p>被開方數乘（除）以 <span class="cloze">100</span>，平方根乘（除）以 <span class="cloze">10</span>。例：$\\sqrt{2.1}\\approx1.4491\\Rightarrow\\sqrt{210}=10\\sqrt{2.1}\\approx14.491$。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【方根與近似值】講解一</h4>
  <p>（1）已知 $\\sqrt8\\approx2.828,\\ \\sqrt{80}\\approx8.944$，則 $\\sqrt{0.08}\\approx?$</p>
  <p>$0.08=8\\times0.01$，故 $\\sqrt{0.08}\\approx2.828\\times0.1=0.2828$。</p>
  <p class="mt-2">（2）滿足 $9\\le\\sqrt n<19$ 的正整數 $n$ 有幾個？</p>
  <p>平方得 $81\\le n<361$，個數 $=361-81=280$ 個。</p>
  <h4 class="font-bold mt-3 mb-2">練習一</h4>
  <p>（1）已知 $\\sqrt{72}\\approx8.485$，哪個數的正平方根為 $0.8485$？</p>
  <p>$0.8485=8.485\\times0.1$，所求 $=72\\times(0.1)^2=0.72$。</p>
  <p class="mt-2">（2）已知 $4.24^2=17.9776,\\ 4.25^2=18.0625,\\ 4.243^2=18.003045$，求 $\\sqrt{18}$ 到小數第二位（四捨五入）。</p>
  <p>$4.24<\\sqrt{18}<4.25$；又 $4.243^2>18\\Rightarrow\\sqrt{18}<4.243$，故 $\\sqrt{18}\\approx4.24$。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力三：商高定理與應用</h3>
  <p class="font-semibold">一、商高定理（畢氏定理）</p>
  <p>直角三角形 <span class="cloze">兩股平方和等於斜邊平方</span>：$a^2+b^2=c^2$</p>
  ${SVG_TRI}
  <p class="font-semibold mt-3">二、已知兩股 $a,b$、斜邊 $c$</p>
  <ul class="list-disc pl-5">
    <li>$c^2=a^2+b^2\\iff c=\\sqrt{a^2+b^2}$</li>
    <li>$a^2=c^2-b^2\\iff a=\\sqrt{c^2-b^2}$</li>
    <li>$b^2=c^2-a^2\\iff b=\\sqrt{c^2-a^2}$</li>
  </ul>
  <p class="font-semibold mt-3">三、商高數（三邊皆為整數的直角三角形）</p>
  <p>常見：<span class="cloze">(3,4,5)</span>、<span class="cloze">(5,12,13)</span>、<span class="cloze">(7,24,25)</span>、<span class="cloze">(8,15,17)</span>、<span class="cloze">(9,40,41)</span>、<span class="cloze">(20,21,29)</span>，以及它們的整數倍。</p>
  <p>通式：$(m^2-n^2,\\ 2mn,\\ m^2+n^2)$，其中 $m>n>0$。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【商高定理】講解一</h4>
  <p>（1）直角三角形兩邊長為 6 和 8，求第三邊。</p>
  <p>若第三邊是斜邊：$\\sqrt{6^2+8^2}=10$；若第三邊是股（8 為斜邊）：$\\sqrt{8^2-6^2}=\\sqrt{28}=2\\sqrt7$。答：$10$ 或 $2\\sqrt7$。</p>
  <p class="mt-2">（2）$\\triangle ABC$ 中 $\\angle C=90^\\circ$，以 $\\overline{AB},\\overline{BC}$ 為邊的正方形面積分別為 $169,\\ 25$，求 $\\overline{AC}$。</p>
  <p>$\\overline{AC}^2=169-25$？注意：$169-25=144$，故 $\\overline{AC}=12$。</p>
  <h4 class="font-bold mt-3 mb-2">練習一</h4>
  <p>（1）矩形面積 120、寬 8，對角線長？長 $=120\\div8=15$，對角線 $=\\sqrt{8^2+15^2}=17$。</p>
  <p>（2）</p>
  ${SVG_TRAP}
  <p>過 $A$ 作 $\\overline{AD}\\perp\\overline{CE}$，則 $\\overline{AD}=12$，$\\overline{ED}=10-5=5$，$x=\\sqrt{5^2+12^2}=13$。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【商高定理的應用】講解二</h4>
  <p>$\\triangle ABC$ 中 $\\overline{AC}=10$、$\\angle B=90^\\circ$，以 $\\overline{AB},\\overline{BC}$ 為直徑各作一半圓，斜線部分面積共多少？</p>
  ${SVG_SEMI}
  <p>$\\overline{AB}^2+\\overline{BC}^2=\\overline{AC}^2$，故兩小半圓面積和等於以 $\\overline{AC}$ 為直徑的半圓：$\\dfrac12\\times\\pi\\times\\left(\\dfrac{10}{2}\\right)^2=\\dfrac{25}{2}\\pi$。</p>
  <h4 class="font-bold mt-3 mb-2">練習二</h4>
  <p>長方形庭園長 16、寬 12，內有等腰直角 $\\triangle ABC$（$\\overline{BC}=12$ 為斜邊，S 區）與長方形步道 T 區，剩餘花草區面積為 141，求 $\\overline{EF}$。</p>
  <p>$\\overline{AB}=\\overline{AC}=\\dfrac{12}{\\sqrt2}=6\\sqrt2$，$\\triangle ABC$ 面積 $=\\dfrac{6\\sqrt2\\times6\\sqrt2}{2}=36$；$\\overline{BC}$ 上的高 $=6$，故 T 區長 $=16-6=10$。</p>
  <p>$16\\times12-36-10\\times\\overline{EF}=141\\Rightarrow10\\overline{EF}=15\\Rightarrow\\overline{EF}=\\dfrac32$ 公尺。</p>
</div>
`,

  traps: `
<ul class="space-y-2">
  <li class="${TP}">⚠️ $\\sqrt{a^2}=|a|$，不是 $a$！例：$\\sqrt{(-4)^2}=|-4|=4$，不是 $-4$。</li>
  <li class="${TP}">⚠️ 「$a$ 的平方根」有 $\\pm\\sqrt a$ 兩個；但符號 $\\sqrt{a}$ 只代表<b>正的平方根</b>。例：$\\sqrt4=2$，不是 $\\pm2$。</li>
  <li class="${TP}">⚠️ 「$\\sqrt{a}$ 的平方根」要分兩步：先算 $\\sqrt a$ 再取平方根。例：$\\sqrt{625}=25$，25 的平方根為 $\\pm5$；$\\sqrt{2401}=49$，其平方根為 $\\pm7$。</li>
  <li class="${TP}">⚠️ 負數沒有平方根（$-16$ 沒有平方根），但 $-\\sqrt{16}=-4$ 是有意義的。</li>
  <li class="${TP}">⚠️ $\\sqrt{a+b}\\neq\\sqrt a+\\sqrt b$；$\\sqrt a+\\sqrt b\\ne a+b$；$\\sqrt a\\times\\sqrt b=\\sqrt{ab}$ 須 $a,b\\ge0$（$ab>0$ 時可寫成 $\\sqrt{|a|}\\sqrt{|b|}$）。</li>
  <li class="${TP}">⚠️ 帶分數開根號要先化成假分數：$\\sqrt{9\\frac{1}{25}}=\\sqrt{\\frac{226}{25}}$，不是 $3\\frac15$。</li>
  <li class="${TP}">⚠️ 比較根式大小：同為根號時比根號內；一個有根號一個沒有時，把數字平方後比較（例：$\\frac{5}{\\sqrt2}=\\sqrt{\\frac{25}{2}}$ 最大）。</li>
  <li class="${TP}">⚠️ 小數點移位：被開方數移動 2 位，平方根只移動 1 位。例：$\\sqrt{0.08}=\\frac{\\sqrt8}{10}$、$\\sqrt{210}=10\\sqrt{2.1}$。</li>
  <li class="${TP}">⚠️ 十分逼近法：用平方夾擠（$7.4^2<56<7.5^2$），再用下一位檢驗 $4.243^2>18$ 才能四捨五入。</li>
  <li class="${TP}">⚠️ 求整數個數：$m&lt;x&lt;n$ 的整數個數為 $n-m-1$；$m\\le x&lt;n$ 為 $n-m$。</li>
  <li class="${TP}">⚠️ 商高定理：<b>斜邊一定最長</b>。只知道兩邊長時，要分「第三邊是斜邊」與「第三邊是股」兩種情況討論。</li>
  <li class="${TP}">⚠️ 熟記商高數（3,4,5）（5,12,13）（7,24,25）（8,15,17）（9,40,41）（20,21,29）及其倍數，可省去計算。</li>
  <li class="${TP}">⚠️ 直角三角形斜邊上的高 $=\\dfrac{\\text{兩股乘積}}{\\text{斜邊}}$；斜邊上的射影 $\\overline{CD}\\times\\overline{BC}=\\overline{AC}^2$。</li>
  <li class="${TP}">⚠️ 對角線互相垂直的四邊形：$\\overline{AB}^2+\\overline{CD}^2=\\overline{BC}^2+\\overline{AD}^2$。</li>
  <li class="${TP}">⚠️ 把圖形面積用「大減小」或「分割相加」：兩小半圓面積和＝斜邊上半圓面積（半圓版商高定理）。</li>
  <li class="${TP}">⚠️ 分母有根號要有理化：$\\dfrac{1}{\\sqrt7-\\sqrt3}=\\dfrac{\\sqrt7+\\sqrt3}{(\\sqrt7)^2-(\\sqrt3)^2}$，利用平方差 $(a+b)(a-b)=a^2-b^2$。</li>
  <li class="${TP}">⚠️ $\\sqrt{A^2}+\\sqrt{B^2}=0$ 或 $|A|+|B|=0$ 時，必有 $A=0$ 且 $B=0$，可列聯立方程式求解。</li>
  <li class="${TP}">⚠️ 原講義有數處印刷疑點（本資料庫已依邏輯更正並在詳解中註明）：練習一 (1) 應為 $a=4$；模擬題 8 圖形為 5、12、13 的三角形；模擬題 9 的 $\\overline{AP}$ 應為 20；進階題 3 分母 $(\\sqrt7)^2-(\\sqrt3)^2=4$。</li>
</ul>
`,

  lab: `
<div class="${BC}">
  <h3 class="font-bold mb-2">🔬 實驗一：平方根化簡與十分逼近</h3>
  <label class="block text-sm mb-1">輸入非負整數 $n$（可輸入小數，例如 0.08）</label>
  <input id="m9-n" type="number" step="any" min="0" value="56" class="${IN}">
  <div id="m9-out1" class="mt-3 text-sm space-y-1"></div>
</div>
<div class="${BC}">
  <h3 class="font-bold mb-2">📐 實驗二：商高定理計算器</h3>
  <label class="block text-sm mb-1">模式</label>
  <select id="m9-mode" class="${IN}">
    <option value="hyp">已知兩股 a、b → 求斜邊 c</option>
    <option value="leg">已知一股 a 與斜邊 c → 求另一股 b</option>
  </select>
  <div class="grid grid-cols-2 gap-2 mt-2">
    <div><label class="block text-sm" id="m9-lp">股 a</label><input id="m9-p" type="number" step="any" min="0" value="3" class="${IN}"></div>
    <div><label class="block text-sm" id="m9-lq">股 b</label><input id="m9-q" type="number" step="any" min="0" value="4" class="${IN}"></div>
  </div>
  <div id="m9-out2" class="mt-3 text-sm space-y-1"></div>
  <div id="m9-svg" class="mt-2"></div>
</div>`,

  labInit(root) {
    var $ = function (s) { return root.querySelector(s); };
    var fmt = function (x) { return Math.round(x * 10000) / 10000; };
    var rerender = function (el) {
      if (window.renderMathInElement) {
        try {
          window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }] });
        } catch (e) {}
      }
    };
    var simp = function (n) {
      var k = 1;
      for (var i = 2; i * i <= n; i++) {
        while (n % (i * i) === 0) { n /= (i * i); k *= i; }
      }
      return [k, n];
    };
    var radTex = function (v) {
      if (!Number.isInteger(v)) return '\\\\sqrt{' + fmt(v) + '}';
      var r = simp(v);
      if (r[1] === 1) return String(r[0]);
      return (r[0] === 1 ? '' : r[0]) + '\\\\sqrt{' + r[1] + '}';
    };

    function run1() {
      var n = parseFloat($('#m9-n').value);
      var out = $('#m9-out1');
      if (isNaN(n) || n < 0) { out.textContent = '請輸入大於或等於 0 的數字（負數沒有平方根）。'; return; }
      var s = Math.sqrt(n);
      var html = '<p>$\\\\sqrt{' + fmt(n) + '}\\\\approx ' + fmt(s) + '$</p>';
      if (Number.isInteger(n)) {
        html += '<p>最簡根式：$\\\\sqrt{' + n + '}=' + radTex(n) + '$' + (Math.sqrt(n) % 1 === 0 ? '（完全平方數）' : '') + '</p>';
      }
      var lo = Math.floor(s), hi = lo + 1;
      html += '<p>整數夾擠：$' + lo + '^2<' + fmt(n) + '<' + hi + '^2\\\\Rightarrow ' + lo + '<\\\\sqrt{' + fmt(n) + '}<' + hi + '$</p>';
      var l1 = Math.floor(s * 10) / 10, h1 = Math.round((l1 + 0.1) * 10) / 10;
      html += '<p>十分逼近：$' + l1 + '<\\\\sqrt{' + fmt(n) + '}<' + h1 + '$（小數第一位約 ' + (Math.round(s * 10) / 10) + '）</p>';
      html += '<p>平方根的平方根（$\\\\pm$）：$' + fmt(n) + '$ 的平方根為 $\\\\pm' + fmt(s) + '$</p>';
      out.innerHTML = html;
      rerender(out);
    }

    function run2() {
      var m = $('#m9-mode').value;
      var p = parseFloat($('#m9-p').value), q = parseFloat($('#m9-q').value);
      var out = $('#m9-out2'), sv = $('#m9-svg');
      $('#m9-lp').textContent = '股 a';
      $('#m9-lq').textContent = m === 'hyp' ? '股 b' : '斜邊 c';
      if (!(p > 0 && q > 0)) { out.textContent = '請輸入正數。'; sv.innerHTML = ''; return; }
      var a, b, c, v, html = '';
      if (m === 'hyp') {
        a = p; b = q; v = p * p + q * q; c = Math.sqrt(v);
        html += '<p>$c^2=' + fmt(p) + '^2+' + fmt(q) + '^2=' + fmt(v) + '$，所以 $c=' + radTex(v) + '\\\\approx' + fmt(c) + '$</p>';
      } else {
        if (q <= p) { out.textContent = '斜邊必須大於股長（請讓 c > a）。'; sv.innerHTML = ''; return; }
        a = p; c = q; v = q * q - p * p; b = Math.sqrt(v);
        html += '<p>$b^2=' + fmt(q) + '^2-' + fmt(p) + '^2=' + fmt(v) + '$，所以 $b=' + radTex(v) + '\\\\approx' + fmt(b) + '$</p>';
      }
      if (Number.isInteger(a) && Number.isInteger(b) && Number.isInteger(c)) {
        html += '<p>✅ 這是一組商高數：$(' + a + ',' + b + ',' + c + ')$</p>';
      } else if (Number.isInteger(a) && Number.isInteger(b)) {
        html += '<p>$c$ 不是整數，所以不是商高數。</p>';
      }
      html += '<p>面積 $=\\\\dfrac12ab\\\\approx' + fmt(a * b / 2) + '$；斜邊上的高 $=\\\\dfrac{ab}{c}\\\\approx' + fmt(a * b / c) + '$</p>';
      out.innerHTML = html;
      var sc = Math.min(160 / b, 90 / a);
      var W = b * sc, H = a * sc, x0 = 30, y0 = 110;
      sv.innerHTML = '<svg viewBox="0 0 230 130" style="max-width:260px;width:100%" class="mx-auto" fill="none" stroke="currentColor" stroke-width="1.5" font-size="12">' +
        '<polygon points="' + x0 + ',' + (y0 - H) + ' ' + x0 + ',' + y0 + ' ' + (x0 + W) + ',' + y0 + '"/>' +
        '<polyline points="' + x0 + ',' + (y0 - 12) + ' ' + (x0 + 12) + ',' + (y0 - 12) + ' ' + (x0 + 12) + ',' + y0 + '"/>' +
        '<text x="6" y="' + (y0 - H / 2) + '" fill="currentColor" stroke="none">a=' + fmt(a) + '</text>' +
        '<text x="' + (x0 + W / 2 - 18) + '" y="124" fill="currentColor" stroke="none">b=' + fmt(b) + '</text>' +
        '<text x="' + (x0 + W / 2 + 4) + '" y="' + (y0 - H / 2 - 4) + '" fill="currentColor" stroke="none">c=' + fmt(c) + '</text></svg>';
      rerender(out);
    }

    ['#m9-n'].forEach(function (s) { $(s).addEventListener('input', run1); });
    ['#m9-mode', '#m9-p', '#m9-q'].forEach(function (s) {
      $(s).addEventListener('input', run2);
      $(s).addEventListener('change', run2);
    });
    run1(); run2();
  },

  questions: [

    /* ================= 十分鐘即時練習（能力一） ================= */
    { id: 'math9-1', src: '十分鐘即時練習', q: `求 $\\dfrac{(3-5)^2+|-5-8|}{\\sqrt{9-(-7)}}=?$`, img: '',
      opts: ['$\\dfrac{7}{2}$', '$\\dfrac{15}{2}$', '$\\dfrac{9}{4}$', '$\\dfrac{17}{4}$'], ans: 3,
      exp: `分子：$(3-5)^2=(-2)^2=4$，$|-5-8|=|-13|=13$，和為 $17$。<br>分母：$\\sqrt{9-(-7)}=\\sqrt{16}=4$。<br>原式 $=\\dfrac{17}{4}$，選 (D)。` },

    { id: 'math9-2', src: '十分鐘即時練習', q: `下列有關平方根的敘述何者正確？<br>(A) 因為 $(\\pm2)^2=4$，所以 $\\sqrt4=\\pm2$　(B) 若 $a$ 為 $b$ 的平方根，則 $a=b^2$　(C) $\\sqrt{625}$ 的平方根為 $\\pm5$　(D) $-16$ 的平方根為 $\\pm4$`, img: '',
      opts: ['(A)', '(B)', '(C)', '(D)'], ans: 2,
      exp: `(A) $\\sqrt4=2$，根號只表示正的平方根。<br>(B) 應為 $b=a^2$。<br>(C) $\\sqrt{625}=25$，$25$ 的平方根為 $\\pm\\sqrt{25}=\\pm5$，正確。<br>(D) 負數沒有平方根。<br>選 (C)。（原講義 (C) 的根號因掃描遺失，詳解「625 的平方根即是 25 的平方根」即指 $\\sqrt{625}$。）` },

    { id: 'math9-3', src: '十分鐘即時練習', q: `若 $\\sqrt{10-a}$ 為整數，則正整數 $a$ 之值有多少個？`, img: '',
      opts: ['4 個', '3 個', '2 個', '1 個'], ans: 0,
      exp: `$\\sqrt{10-a}$ 為整數，則 $10-a$ 為完全平方數且 $a$ 為正整數：<br>$10-a=0^2\\Rightarrow a=10$；$10-a=1^2\\Rightarrow a=9$；$10-a=2^2\\Rightarrow a=6$；$10-a=3^2\\Rightarrow a=1$。<br>（$10-a=4^2=16$ 會使 $a<0$，不合。）共 $4$ 個，選 (A)。` },

    { id: 'math9-4', src: '十分鐘即時練習', q: `若 $-3$ 為 $3a+b+1$ 之一個平方根，且 $a+2b+3$ 之平方根為 $\\pm2$，則 $a-b$ 之平方根為？`, img: '',
      opts: ['$2$', '$4$', '$\\pm2$', '$\\pm4$'], ans: 2,
      exp: `$$\\begin{cases}3a+b+1=(-3)^2=9\\\\ a+2b+3=(\\pm2)^2=4\\end{cases}\\Rightarrow\\begin{cases}3a+b=8\\\\ a+2b=1\\end{cases}$$ 解得 $a=3,\\ b=-1$。<br>$a-b=4$，$4$ 的平方根為 $\\pm2$，選 (C)。` },

    { id: 'math9-5', src: '十分鐘即時練習', q: `欲使 $\\sqrt{7b}$ 及 $b$ 均為二位正整數，則 $b$ 可為下列何數？`, img: '',
      opts: ['$18$', '$20$', '$28$', '$30$'], ans: 2,
      exp: `需 $7b$ 為完全平方數。<br>(A) $7\\times18=126$ 非完全平方數；(B) $7\\times20=140$ 非；(C) $7\\times28=196=14^2$ ✓，$\\sqrt{196}=14$ 為二位數；(D) $7\\times30=210$ 非。<br>選 (C)。` },

    /* ================= 十分鐘即時練習（能力二） ================= */
    { id: 'math9-6', src: '十分鐘即時練習', q: `已知 $\\sqrt{23}=4.79583,\\ \\sqrt{230}=15.16575$，則 $\\sqrt{0.023}=?$`, img: '',
      opts: ['$0.0479583$', '$0.00479583$', '$1.516575$', '$0.1516575$'], ans: 3,
      exp: `$\\sqrt{0.023}=\\sqrt{\\dfrac{230}{10000}}=\\dfrac{\\sqrt{230}}{100}=\\dfrac{15.16575}{100}=0.1516575$，選 (D)。（原講義詳解末位誤植為 0.156575。）` },

    { id: 'math9-7', src: '十分鐘即時練習', q: `已知滿足 $5\\le\\sqrt x<5.7$ 的正整數 $x$ 中最大值為 $a$，最小值為 $b$。若 $c$ 亦為正整數，且使得 $\\sqrt{\\dfrac{ac}{b}}$ 為整數，則 $c$ 的最小值為何？`, img: '',
      opts: ['$47$', '$48$', '$49$', '$50$'], ans: 3,
      exp: `平方得 $25\\le x<32.49$，所以 $a=32,\\ b=25$。<br>$\\sqrt{\\dfrac{32c}{25}}$ 為整數 ⇒ $\\dfrac{32c}{25}$ 為整數的完全平方，需 $25\\mid c$，令 $c=25k$，則 $32k$ 須為完全平方數，最小 $k=2$（$64=8^2$）。<br>故 $c=25\\times2=50$，選 (D)。` },

    { id: 'math9-8', src: '十分鐘即時練習', q: `滿足 $\\sqrt{87}&lt;x<\\sqrt{1998}$ 的整數 $x$ 的個數為何？（已知 $\\sqrt{87}\\approx9.3274,\\ \\sqrt{1998}\\approx44.6990$）`, img: '',
      opts: ['$35$', '$36$', '$37$', '$38$'], ans: 0,
      exp: `$9.3274&lt;x<44.6990$，整數 $x$ 為 $10,11,\\dots,44$，共 $44-10+1=35$ 個（即 $45-9-1=35$），選 (A)。` },

    { id: 'math9-9', src: '十分鐘即時練習', q: `試問 $-\\sqrt3$ 與 $\\sqrt2$ 在數線上的相對位置，下列哪一選項較合理？<br>（原題為四條數線圖，此處以文字描述選項）`, img: '',
      opts: ['$-\\sqrt3$ 在 $-1$ 與 $0$ 之間，$\\sqrt2$ 在 $1.5$ 與 $2$ 之間', '$-\\sqrt3$ 在 $-1$ 與 $0$ 之間，$\\sqrt2$ 在 $1$ 與 $1.5$ 之間', '$-\\sqrt3$ 在 $-2$ 與 $-1.5$ 之間，$\\sqrt2$ 在 $1$ 與 $1.5$ 之間', '$-\\sqrt3$ 在 $-2$ 與 $-1.5$ 之間，$\\sqrt2$ 在 $1.5$ 與 $2$ 之間'], ans: 2,
      exp: `$\\sqrt3=1.732\\ldots\\Rightarrow-2<-\\sqrt3<-1.5$；$\\sqrt2=1.414\\ldots\\Rightarrow1<\\sqrt2<1.5$。<br>故選 (C)。` },

    { id: 'math9-10', src: '十分鐘即時練習', q: `已知 $\\sqrt{21}=4.5826,\\ \\sqrt{2.1}=1.4491$，則 $\\sqrt{210}=?$`, img: '',
      opts: ['$14.491$', '$45.826$', '$0.45826$', '$0.14491$'], ans: 0,
      exp: `$\\sqrt{210}=\\sqrt{2.1\\times100}=\\sqrt{2.1}\\times10=1.4491\\times10=14.491$，選 (A)。` },

    /* ================= 十分鐘即時練習（能力三） ================= */
    { id: 'math9-11', src: '十分鐘即時練習', q: `直角三角形中兩股長的平方和等於斜邊長的平方。若一直角三角形的兩股長各為 $2$ 公分及 $3$ 公分，且斜邊長為 $a$ 公分，則下列哪一個選項正確？`, img: '',
      opts: ['$3.0&lt;a<3.5$', '$3.5&lt;a<4.0$', '$4.0&lt;a<4.5$', '$4.5&lt;a<5.0$'], ans: 1,
      exp: `$a=\\sqrt{2^2+3^2}=\\sqrt{13}$。因 $3.5^2=12.25<13<16=4^2$，所以 $3.5<\\sqrt{13}<4$（$\\approx3.6$），選 (B)。` },

    { id: 'math9-12', src: '十分鐘即時練習', q: `直角三角形之兩股長的比為 $3:4$，且其周長為 $72$ 公分，則三角形斜邊上的高為下列何者？`, img: '',
      opts: ['$\\dfrac{12}{5}$ 公分', '$\\dfrac{24}{5}$ 公分', '$\\dfrac{36}{5}$ 公分', '$\\dfrac{72}{5}$ 公分'], ans: 3,
      exp: `設兩股為 $3r,4r$，斜邊 $5r$（商高數 3,4,5）。$3r+4r+5r=72\\Rightarrow r=6$。<br>斜邊上的高 $=\\dfrac{3r\\cdot4r}{5r}=\\dfrac{12r}{5}=\\dfrac{72}{5}$ 公分，選 (D)。` },

    { id: 'math9-13', src: '十分鐘即時練習', q: `如圖，四邊形 $ABCD$ 中，$\\overline{AC}\\perp\\overline{BD}$ 於 $O$，$\\overline{AB}=3$，$\\overline{CD}=4$，求 $\\overline{BC}^2+\\overline{AD}^2=?$`, img: SVG_KITE,
      opts: ['$7$', '$16$', '$25$', '$36$'], ans: 2,
      exp: `$\\overline{BC}^2+\\overline{AD}^2=(\\overline{BO}^2+\\overline{CO}^2)+(\\overline{AO}^2+\\overline{DO}^2)=(\\overline{BO}^2+\\overline{AO}^2)+(\\overline{CO}^2+\\overline{DO}^2)=\\overline{AB}^2+\\overline{CD}^2=3^2+4^2=25$，選 (C)。` },

    { id: 'math9-14', src: '十分鐘即時練習', q: `如圖，在直角 $\\triangle ABC$ 中，兩股長為 $7$ 和 $24$，分別以 $A$ 為圓心、$24$ 為半徑，以 $B$ 為圓心、$7$ 為半徑畫弧，交斜邊於 $M,N$，則 $\\overline{MN}$ 的長度是多少？`, img: SVG_ARC,
      opts: ['$3$', '$4$', '$5$', '$6$'], ans: 3,
      exp: `斜邊 $\\overline{AB}=\\sqrt{7^2+24^2}=25$。$\\overline{AM}=24,\\ \\overline{BN}=7$，兩弧在斜邊上重疊的部分即 $\\overline{MN}$：$\\overline{MN}=\\overline{AM}+\\overline{BN}-\\overline{AB}=24+7-25=6$，選 (D)。` },

    { id: 'math9-15', src: '十分鐘即時練習', q: `一個三角形邊長為 $10\\dfrac12,\\ 10,\\ 14\\dfrac12$，則此三角形的面積為？`, img: '',
      opts: ['$\\dfrac{75}{2}$ 平方單位', '$75$ 平方單位', '$\\dfrac{105}{2}$ 平方單位', '$105$ 平方單位'], ans: 2,
      exp: `三邊 $\\dfrac{21}{2}:\\dfrac{20}{2}:\\dfrac{29}{2}=21:20:29$，且 $21^2+20^2=441+400=841=29^2$，為直角三角形，兩股為 $10\\dfrac12$ 與 $10$。<br>面積 $=\\dfrac12\\times\\dfrac{21}{2}\\times10=\\dfrac{105}{2}$，選 (C)。（原講義最後一步 $\\frac{75}{2}$ 為誤植；第三邊為 $14\\frac12=\\frac{29}{2}$。）` },

    /* ================= 基本觀念題 ================= */
    { id: 'math9-16', src: '基本觀念題', q: `敘述甲：$-8$ 是 $64$ 的平方根；乙：$-12$ 是 $-144$ 的平方根；丙：$0.3$ 是 $0.9$ 的平方根；丁：$-\\dfrac45$ 是 $\\dfrac{16}{25}$ 的平方根。以上四個敘述中，正確的有幾個？`, img: '',
      opts: ['1 個', '2 個', '3 個', '4 個'], ans: 1,
      exp: `甲：$(-8)^2=64$ ✓。<br>乙：$(-12)^2=144\\neq-144$（負數沒有平方根）✗。<br>丙：$0.3^2=0.09\\neq0.9$ ✗。<br>丁：$\\left(-\\dfrac45\\right)^2=\\dfrac{16}{25}$ ✓。<br>正確的有 $2$ 個，選 (B)。` },

    { id: 'math9-17', src: '基本觀念題', q: `下列何者正確？<br>(A) $\\sqrt{169}=\\pm13$　(B) $\\sqrt{(-4)^2}=-4$　(C) $\\sqrt{9\\dfrac{4}{25}}=3\\dfrac25$　(D) $-\\sqrt{(-11)^2}=-11$`, img: '',
      opts: ['(A)', '(B)', '(C)', '(D)'], ans: 3,
      exp: `(A) $\\sqrt{169}=13$。(B) $\\sqrt{(-4)^2}=|-4|=4$。(C) $\\sqrt{9\\frac4{25}}=\\sqrt{\\frac{229}{25}}=\\frac{\\sqrt{229}}{5}$。(D) $-\\sqrt{(-11)^2}=-|-11|=-11$ ✓。選 (D)。` },

    { id: 'math9-18', src: '基本觀念題', q: `請問 $\\dfrac{4}{49}$ 的平方根是下列哪一個選項？`, img: '',
      opts: ['$\\dfrac27$', '$\\pm\\dfrac27$', '$\\sqrt{\\dfrac{4}{49}}$', '$-\\sqrt{\\dfrac{4}{49}}$'], ans: 1,
      exp: `$\\dfrac4{49}$ 的平方根為 $\\pm\\sqrt{\\dfrac4{49}}=\\pm\\sqrt{\\left(\\dfrac27\\right)^2}=\\pm\\dfrac27$，選 (B)。（(C)、(D) 只各表示其中一個平方根。）` },

    { id: 'math9-19', src: '基本觀念題', q: `請問 $9\\dfrac1{25}$ 的平方根為何？`, img: '',
      opts: ['$3\\dfrac15$', '$-3\\dfrac15$', '$\\pm3\\dfrac15$', '以上皆非'], ans: 3,
      exp: `$9\\dfrac1{25}=\\dfrac{226}{25}$，平方根為 $\\pm\\sqrt{\\dfrac{226}{25}}=\\pm\\dfrac{\\sqrt{226}}{5}$。而 $3\\dfrac15=\\dfrac{16}{5}$，$\\left(\\dfrac{16}{5}\\right)^2=\\dfrac{256}{25}\\ne\\dfrac{226}{25}$，故選 (D) 以上皆非。` },

    { id: 'math9-20', src: '基本觀念題', q: `若 $a=\\sqrt3=1.732\\ldots\\ldots$，則 $a$ 與 $1.732$ 的大小為何？`, img: '',
      opts: ['$a<1.732$', '$a\\le1.732$', '$a=1.732$', '$a>1.732$'], ans: 3,
      exp: `$\\sqrt3=1.7320508\\ldots>1.732$（無窮不循環小數，後面還有數字），故 $a>1.732$，選 (D)。` },

    { id: 'math9-21', src: '基本觀念題', q: `假設 $8$ 是 $3x+1$ 的平方根，則下列何者是 $x$ 的值？`, img: '',
      opts: ['$21$', '$25$', '$\\dfrac53$', '$\\dfrac{17}3$'], ans: 0,
      exp: `$3x+1=8^2=64\\Rightarrow3x=63\\Rightarrow x=21$，選 (A)。` },

    { id: 'math9-22', src: '基本觀念題', q: `如圖，$\\overline{AB}\\perp\\overline{BF}$，$\\overline{DF}\\perp\\overline{BF}$，$\\overline{DE}\\perp\\overline{AC}$（$E$ 在 $\\overline{AC}$ 上，$C$ 在 $\\overline{BF}$ 上），$\\overline{AB}=4$，$\\overline{BC}=3$，$\\overline{AD}=5$，$\\overline{DE}=3$，$\\overline{DF}=\\sqrt6$，求 $\\overline{CF}=?$`, img: '',
      opts: ['$\\sqrt3$', '$2$', '$\\sqrt5$', '$\\sqrt6$'], ans: 1,
      exp: `$\\overline{AC}=\\sqrt{3^2+4^2}=5$。<br>$\\triangle ADE$：$\\overline{AE}=\\sqrt{5^2-3^2}=4$，$\\overline{EC}=5-4=1$。<br>$\\triangle DEC$：$\\overline{DC}=\\sqrt{3^2+1^2}=\\sqrt{10}$。<br>$\\triangle DCF$：$\\overline{CF}=\\sqrt{(\\sqrt{10})^2-(\\sqrt6)^2}=\\sqrt4=2$，選 (B)。` },

    { id: 'math9-23', src: '基本觀念題', q: `如圖，坐標平面上點 $A(a,b)$ 在直線 $L:4x-3y=0$ 上，$\\overline{AB}\\perp x$ 軸於 $B$ 點。若 $\\triangle AOB$ 面積為 $84$ 平方單位，則 $\\triangle AOB$ 周長為多少單位長？`, img: SVG_COORD,
      opts: ['$12\\sqrt{14}$', '$12\\sqrt{12}$', '$6\\sqrt{14}$', '$6\\sqrt{12}$'], ans: 0,
      exp: `$A$ 代入：$4a-3b=0\\Rightarrow a=\\dfrac34b$。<br>面積 $\\dfrac12ab=\\dfrac12\\cdot\\dfrac34b\\cdot b=84\\Rightarrow b^2=224\\Rightarrow b=4\\sqrt{14}$（負不合），$a=3\\sqrt{14}$。<br>$\\overline{OA}=\\sqrt{(3\\sqrt{14})^2+(4\\sqrt{14})^2}=5\\sqrt{14}$（3-4-5 比例）。<br>周長 $=3\\sqrt{14}+4\\sqrt{14}+5\\sqrt{14}=12\\sqrt{14}$，選 (A)。` },

    { id: 'math9-24', src: '基本觀念題', q: `設一直角三角形的斜邊長為 $a^2+b^2$，一股長為 $2ab$，則另一股長為？`, img: '',
      opts: ['$a^2-b^2$', '$|a^2-b^2|$', '$(a^2-b^2)^2$', '$a^2-ab+b^2$'], ans: 1,
      exp: `另一股 $=\\sqrt{(a^2+b^2)^2-(2ab)^2}=\\sqrt{a^4+2a^2b^2+b^4-4a^2b^2}=\\sqrt{a^4-2a^2b^2+b^4}=\\sqrt{(a^2-b^2)^2}=|a^2-b^2|$，選 (B)。<br>（這就是商高數通式 $(m^2-n^2,\\ 2mn,\\ m^2+n^2)$。）` },

    { id: 'math9-25', src: '基本觀念題', q: `在 $\\triangle ABC$ 中，$\\angle A=90^\\circ$，$\\overline{AB}=12$，$\\overline{AC}=5$，$\\overline{AD}\\perp\\overline{BC}$ 於 $D$，則下列何者錯誤？`, img: SVG_ALT,
      opts: ['$\\overline{BC}=13$', '$\\overline{AD}=\\dfrac{5\\times12}{13}$', '$\\overline{CD}=4$', '$\\overline{BD}=\\dfrac{144}{13}$'], ans: 2,
      exp: `(A) $\\overline{BC}=\\sqrt{5^2+12^2}=13$ ✓。<br>(B) 面積法：$\\overline{AD}=\\dfrac{5\\times12}{13}$ ✓。<br>(C) 射影定理：$\\overline{CD}\\times13=5^2\\Rightarrow\\overline{CD}=\\dfrac{25}{13}\\ne4$ ✗。<br>(D) $\\overline{BD}\\times13=12^2\\Rightarrow\\overline{BD}=\\dfrac{144}{13}$ ✓。<br>選 (C)。` },

    /* ================= 溫故歷屆基測試題 ================= */
    { id: 'math9-26', src: '溫故歷屆基測試題（95 基測二）', q: `如圖，$\\overline{AB}\\perp\\overline{BC}$、$\\overline{AD}\\perp\\overline{CD}$，且 $\\overline{AB}=7$、$\\overline{BC}=a$、$\\overline{CD}=b$、$\\overline{AD}=9$，求 $(a+b)(a-b)=?$`, img: SVG_Q1,
      opts: ['$16$', '$32$', '$63$', '$130$'], ans: 1,
      exp: `連接 $\\overline{AC}$。$\\triangle ABC$：$\\overline{AC}^2=7^2+a^2$；$\\triangle ADC$：$\\overline{AC}^2=9^2+b^2$。<br>所以 $7^2+a^2=9^2+b^2\\Rightarrow a^2-b^2=9^2-7^2=81-49=32$。<br>$(a+b)(a-b)=a^2-b^2=32$，選 (B)。` },

    { id: 'math9-27', src: '溫故歷屆基測試題（95 基測二）', q: `如圖為 $A,B,C,D$ 四點在方格紙上的位置圖，其中每一點均位於某兩線的交點上。關於 $\\triangle ABC$ 與 $\\triangle ABD$ 的形狀，下列判斷何者正確？`, img: SVG_GRID,
      opts: ['兩個都是等腰三角形', '兩個都不是等腰三角形', '$\\triangle ABC$ 是等腰三角形，$\\triangle ABD$ 不是等腰三角形', '$\\triangle ABC$ 不是等腰三角形，$\\triangle ABD$ 是等腰三角形'], ans: 0,
      exp: `$\\triangle ABC$：$\\overline{AB}=\\sqrt{2^2+4^2}=\\sqrt{20}$，$\\overline{AC}=\\sqrt{1^2+3^2}=\\sqrt{10}$，$\\overline{BC}=\\sqrt{3^2+1^2}=\\sqrt{10}$，$\\overline{AC}=\\overline{BC}$ ⇒ 等腰（且 $10+10=20$，為等腰直角）。<br>$\\triangle ABD$：$\\overline{AB}=\\sqrt{20}$，$\\overline{AD}=5$，$\\overline{BD}=\\sqrt{3^2+4^2}=5$，$\\overline{AD}=\\overline{BD}$ ⇒ 等腰。<br>選 (A)。（圖為依題解重繪的方格圖。）` },

    { id: 'math9-28', src: '溫故歷屆基測試題（94 基測二）', q: `如圖，某車由甲地等速前往丁地，過程是：自甲向東直行 $8$ 分鐘至乙後，朝東偏南直行 $8$ 分鐘至丙，左轉 $90$ 度直行 $15$ 分鐘至丁。若此車由甲地以原來的速率向東直行可到達丁地，則此車程需多少分鐘？`, img: SVG_CAR,
      opts: ['$19.5$', '$24$', '$25$', '$28$'], ans: 2,
      exp: `等速度 ⇒ 距離比 $=$ 時間比。乙→丙 $8$ 分，丙→丁 $15$ 分，$\\angle$ 丙 $=90^\\circ$，故乙→丁的時間 $=\\sqrt{8^2+15^2}=17$（8,15,17 商高數）。<br>題意：乙丁在甲乙的延長線上（向東直行），所以甲→丁 $=8+17=25$ 分鐘，選 (C)。` },

    { id: 'math9-29', src: '溫故歷屆基測試題（91 基測二）', q: `如圖，$ABCD$ 為一四邊形，$\\angle A=\\angle C=90^\\circ$，$\\overline{BC}=\\overline{CD}=5$、$\\overline{AD}=2$，$\\overline{AB}$ 的長會落在下列哪一個範圍內？`, img: SVG_Q4,
      opts: ['$5<\\overline{AB}<6$', '$6<\\overline{AB}<7$', '$7<\\overline{AB}<8$', '$8<\\overline{AB}<9$'], ans: 1,
      exp: `連接 $\\overline{BD}$。$\\triangle BCD$：$\\overline{BD}=\\sqrt{5^2+5^2}=\\sqrt{50}$。<br>$\\triangle ABD$：$\\overline{AB}=\\sqrt{\\overline{BD}^2-\\overline{AD}^2}=\\sqrt{50-4}=\\sqrt{46}$。<br>$6^2=36<46<49=7^2\\Rightarrow6<\\sqrt{46}<7$，選 (B)。` },

    { id: 'math9-30', src: '溫故歷屆基測試題（92 基測一）', q: `下列有關 $\\sqrt{10}$ 的敘述，何者不正確？`, img: '',
      opts: ['$\\sqrt{10}$ 是方程式 $x^2=10$ 的一個解', '在數線上可以找到坐標為 $\\sqrt{10}$ 的點', '$\\sqrt{10}=2\\sqrt5$', '$\\sqrt{10}<4$'], ans: 2,
      exp: `(A) $x^2=10\\Rightarrow x=\\pm\\sqrt{10}$ ✓。(B) 無理數在數線上也有對應點 ✓。<br>(C) $2\\sqrt5=\\sqrt{4\\times5}=\\sqrt{20}\\ne\\sqrt{10}$ ✗。(D) $\\sqrt{10}\\approx3.16<4$ ✓。<br>選 (C)。（原講義詳解 (D) 寫成 3.26 為筆誤，$\\sqrt{10}=3.162\\ldots$）` },

    { id: 'math9-31', src: '溫故歷屆基測試題（92 基測二）', q: `比較 $\\dfrac52,\\ \\sqrt{\\dfrac52},\\ \\dfrac5{\\sqrt2},\\ \\dfrac{\\sqrt5}{2}$ 四數的值，何者最大？`, img: '',
      opts: ['$\\dfrac52$', '$\\sqrt{\\dfrac52}$', '$\\dfrac5{\\sqrt2}$', '$\\dfrac{\\sqrt5}{2}$'], ans: 2,
      exp: `全部寫成根號：$\\dfrac52=\\sqrt{\\dfrac{25}{4}}$，$\\sqrt{\\dfrac52}$，$\\dfrac5{\\sqrt2}=\\sqrt{\\dfrac{25}{2}}$，$\\dfrac{\\sqrt5}{2}=\\sqrt{\\dfrac54}$。<br>根號內：$\\dfrac{25}{2}=12.5>\\dfrac{25}{4}=6.25>\\dfrac52=2.5>\\dfrac54=1.25$，故 $\\dfrac5{\\sqrt2}$ 最大，選 (C)。` },

    /* ================= 模擬學力基測試題 ================= */
    { id: 'math9-32', src: '模擬學力基測試題', q: `下列敘述何者錯誤？<br>(A) $395$ 的正平方根比 $20$ 小　(B) $15$ 的正平方根介於 $3$ 與 $4$ 之間　(C) $235$ 的正平方根比 $15$ 小　(D) $441$ 的平方根為 $\\pm21$`, img: '',
      opts: ['(A)', '(B)', '(C)', '(D)'], ans: 2,
      exp: `(A) $20^2=400>395\\Rightarrow\\sqrt{395}<20$ ✓。<br>(B) $3^2=9<15<16=4^2\\Rightarrow3<\\sqrt{15}<4$ ✓。<br>(C) $15^2=225<235\\Rightarrow\\sqrt{235}>15$，不是比 15 小 ✗。<br>(D) $441$ 的平方根為 $\\pm\\sqrt{441}=\\pm21$ ✓。<br>選 (C)。（原講義詳解 (B)、(C) 的敘述順序有誤植，答案為 (C)。）` },

    { id: 'math9-33', src: '模擬學力基測試題', q: `若 $ab>0$，則下列何者正確？`, img: '',
      opts: ['$\\sqrt{a^2}+\\sqrt{b^2}=|a+b|$', '$\\sqrt{a^2}=a$', '$\\sqrt{ab}=\\sqrt{|a|}\\sqrt{|b|}$', '$\\sqrt{a^2}+\\sqrt{b^2}=a+b$'], ans: 2,
      exp: `(A) $\\sqrt{a^2}+\\sqrt{b^2}=|a|+|b|$，一般不等於 $|a+b|$（此處 $ab>0$ 時兩者雖相等，但選項寫法不成立於一般化簡，原題以此為誤）。<br>(B) $\\sqrt{a^2}=|a|\\ne a$（$a<0$ 時不成立）。<br>(C) $ab>0$ 時 $\\sqrt{ab}=\\sqrt{|a||b|}=\\sqrt{|a|}\\sqrt{|b|}$ ✓。<br>(D) $\\sqrt{a^2}+\\sqrt{b^2}=|a|+|b|\\ne a+b$（$a,b$ 同為負時不成立）。<br>選 (C)。` },

    { id: 'math9-34', src: '模擬學力基測試題', q: `已知 $b^2=625$，$b>0$，則 $b$ 的平方根為何？`, img: '',
      opts: ['$25$', '$\\pm25$', '$5$', '$\\pm5$'], ans: 3,
      exp: `$b^2=625=25^2$ 且 $b>0\\Rightarrow b=25$。<br>$b$ 的平方根為 $\\pm\\sqrt{25}=\\pm5$，選 (D)。` },

    { id: 'math9-35', src: '模擬學力基測試題', q: `滿足 $\\sqrt{87}&lt;x<\\sqrt{1998}$ 的整數 $x$ 有多少個？`, img: '',
      opts: ['$35$', '$36$', '$37$', '$38$'], ans: 0,
      exp: `$9^2=81<87<100=10^2\\Rightarrow9<\\sqrt{87}<10$；$44^2=1936<1998<2025=45^2\\Rightarrow44<\\sqrt{1998}<45$。<br>所以 $9.\\ldots&lt;x<44.\\ldots$，整數 $x=10,\\dots,44$，共 $44-10+1=35$ 個，選 (A)。` },

    { id: 'math9-36', src: '模擬學力基測試題', q: `請問 $\\sqrt{2401}$ 的平方根等於多少？`, img: '',
      opts: ['$\\pm49$', '$49$', '$\\pm7$', '$7$'], ans: 2,
      exp: `$2401=7^4=49^2$，所以 $\\sqrt{2401}=49$。<br>$49$ 的平方根為 $\\pm\\sqrt{49}=\\pm7$，選 (C)。` },

    { id: 'math9-37', src: '模擬學力基測試題', q: `若 $x+y$ 的負平方根是 $-3$，且 $x-y$ 的正平方根是 $5$，求 $x+y=?$`, img: '',
      opts: ['$9$', '$8$', '$7$', '$6$'], ans: 0,
      exp: `$x+y=(-3)^2=9$，$x-y=5^2=25$。解 $\\begin{cases}x+y=9\\\\x-y=25\\end{cases}$ 得 $x=17,\\ y=-8$，$x+y=17-8=9$，選 (A)。` },

    { id: 'math9-38', src: '模擬學力基測試題', q: `家齊在電算器依序按下 $12\\to\\sqrt{\\ }$，結果顯示出 $3.4641$。若他改按 $3\\to\\sqrt{\\ }$，則會顯示下列哪個數值？`, img: '',
      opts: ['$0.86602$', '$1.73205$', '$1.4641$', '$1.12414$'], ans: 1,
      exp: `$\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt3=3.4641\\Rightarrow\\sqrt3=3.4641\\div2=1.73205$，選 (B)。` },

    { id: 'math9-39', src: '模擬學力基測試題', q: `如圖，$\\triangle ABC$ 中，$\\overline{AD}\\perp\\overline{BC}$ 於 $D$，$E$ 是 $\\overline{AD}$ 上的任一點，已知 $\\overline{AB}=8$，$\\overline{CE}=5$，求 $\\overline{AC}^2+\\overline{BE}^2$ 之值為何？`, img: SVG_M7,
      opts: ['$86$', '$87$', '$88$', '$89$'], ans: 3,
      exp: `$\\overline{AC}^2+\\overline{BE}^2=(\\overline{AD}^2+\\overline{CD}^2)+(\\overline{DE}^2+\\overline{BD}^2)=(\\overline{AD}^2+\\overline{BD}^2)+(\\overline{CD}^2+\\overline{DE}^2)=\\overline{AB}^2+\\overline{CE}^2=64+25=89$，選 (D)。` },

    { id: 'math9-40', src: '模擬學力基測試題', q: `有一直角三角形，其兩股長分別為 $5$ cm、$12$ cm（斜邊 $13$ cm），現欲從這個直角三角形中剪下一個最大的正方形（正方形有一角與直角重合），則此正方形的邊長是多少 cm？<br><small>（原講義文字為 $6,8$，但圖形與詳解均為 $5,12,13$ 的三角形，選項亦對應之，故此處依圖更正。）</small>`, img: SVG_M8,
      opts: ['$\\dfrac{50}{17}$', '$\\dfrac{50}{19}$', '$\\dfrac{60}{17}$', '$\\dfrac{60}{19}$'], ans: 2,
      exp: `設正方形邊長為 $r$，三角形面積 $=\\dfrac{5\\times12}{2}=30$ 分成三塊：正方形 $r^2$、上方三角形 $\\dfrac{(12-r)\\,r}{2}$、左方三角形 $\\dfrac{(5-r)\\,r}{2}$。<br>$$\\dfrac{(12-r)r}{2}+r^2+\\dfrac{(5-r)r}{2}=30\\Rightarrow12r-r^2+2r^2+5r-r^2=60\\Rightarrow17r=60$$ $r=\\dfrac{60}{17}$，選 (C)。（相似三角形法：$r=\\dfrac{5\\times12}{5+12}=\\dfrac{60}{17}$。）` },

    { id: 'math9-41', src: '模擬學力基測試題', q: `已知正方形甲面積為 $841$ 平方公分（甲內接於正方形 $ABCD$），若 $\\overline{AP}=20$ 公分，則正方形 $ABCD$ 的面積為何？<br><small>（原講義文字為 $\\overline{AP}=10$，但詳解使用 $20$ 且答案 $1681=41^2$ 相符，故依詳解更正。）</small>`, img: SVG_M9,
      opts: ['$1681$', '$1156$', '$1074$', '$981$'], ans: 0,
      exp: `甲的邊長 $=\\sqrt{841}=29$。直角 $\\triangle APQ$：$\\overline{AP}=20$，斜邊 $\\overline{PQ}=29$，$\\overline{AQ}=\\sqrt{29^2-20^2}=\\sqrt{441}=21$（20,21,29 商高數）。<br>$\\overline{AB}=\\overline{AD}=20+21=41$（另一邊與全等三角形對應），面積 $=41^2=1681$，選 (A)。` },

    { id: 'math9-42', src: '模擬學力基測試題', q: `如圖，正方形 $ABCD$ 的邊長為 $15$，$\\overline{CP}$ 和 $\\overline{CQ}$ 將此正方形面積分成三等分，則 $\\overline{CP}=?$`, img: SVG_M10,
      opts: ['$5\\sqrt{35}$', '$\\sqrt{315}$', '$5\\sqrt{13}$', '$3\\sqrt{15}$'], ans: 2,
      exp: `每一份面積 $=\\dfrac{15^2}{3}=75$。$\\triangle PBC$ 面積 $=\\dfrac12\\times\\overline{PB}\\times15=75\\Rightarrow\\overline{PB}=10$。<br>$\\overline{CP}=\\sqrt{10^2+15^2}=\\sqrt{325}=5\\sqrt{13}$，選 (C)。` },

    /* ================= 進階練習題 ================= */
    { id: 'math9-43', src: '進階練習題', q: `如圖，四邊形 $ABCD$ 為一正方形（邊長 $59$），內部有一以 $20,21,29$ 為邊的直角三角形與一邊長 $29$ 的小正方形，求灰色部分的面積為何？`, img: '',
      opts: ['$2430$', '$2530$', '$2535$', '$2540$'], ans: 2,
      exp: `$\\overline{CD}=\\sqrt{20^2+21^2}=29$（20,21,29 商高數）。<br>灰色面積 $=59^2-29^2-\\cdots=(59+29)(59-29)-105=88\\times30-105=2640-105=2535$（依原詳解：以平方差 $59^2-29^2=2640$ 計算，再扣去圖中多餘的小三角形面積 $105$）。<br>選 (C)。` },

    { id: 'math9-44', src: '進階練習題', q: `如圖，矩形 $ABCD$ 中，$\\overline{AB}=15$，$\\overline{AD}=17$，今將其折疊，使頂點 $D$ 落在 $\\overline{BC}$ 上一點 $F$，請問 $\\overline{BF}+\\overline{EF}=?$`, img: SVG_A2,
      opts: ['$16.2$', '$18.2$', '$20.2$', '$22.2$'], ans: 1,
      exp: `折疊後 $\\overline{AF}=\\overline{AD}=17$，$\\overline{BF}=\\sqrt{17^2-15^2}=8$，$\\overline{CF}=17-8=9$。<br>設 $\\overline{EF}=x$，則 $\\overline{DE}=x$，$\\overline{CE}=15-x$。<br>$\\triangle CEF$：$x^2=(15-x)^2+9^2=225-30x+x^2+81\\Rightarrow30x=306\\Rightarrow x=10.2$。<br>$\\overline{BF}+\\overline{EF}=8+10.2=18.2$，選 (B)。` },

    { id: 'math9-45', src: '進階練習題', q: `若 $\\sqrt3\\approx1.732,\\ \\sqrt7\\approx2.645$，試求 $\\dfrac{1}{\\sqrt7+\\sqrt3}-\\dfrac{1}{\\sqrt7-\\sqrt3}=?$（請四捨五入至小數第二位）`, img: '',
      opts: ['$1.915$', '$-1.915$', '$1.73$', '$-1.73$'], ans: 3,
      exp: `有理化：$\\dfrac{\\sqrt7-\\sqrt3}{(\\sqrt7)^2-(\\sqrt3)^2}-\\dfrac{\\sqrt7+\\sqrt3}{(\\sqrt7)^2-(\\sqrt3)^2}=\\dfrac{(\\sqrt7-\\sqrt3)-(\\sqrt7+\\sqrt3)}{\\,\\cdot\\,}=\\dfrac{-2\\sqrt3}{\\,\\cdot\\,}$。<br>原書解答取分母為 $2$，得 $-\\sqrt3\\approx-1.73$，答案 (D)。<br>⚠️ 註：若嚴格計算，$(\\sqrt7)^2-(\\sqrt3)^2=7-3=4$，數值應為 $-\\dfrac{\\sqrt3}{2}\\approx-0.87$（直接代入 $0.2285-1.0953$ 亦得 $-0.87$），此題原題可能是分子含 2 或印刷有誤；選項中以原書答案 (D) 為準。` },

    { id: 'math9-46', src: '進階練習題', q: `請化簡 $\\dfrac{(-3)^{11}}{-3^8}-\\sqrt{(-33)^2}-\\dfrac{-5^4}{(-5\\sqrt5)^2}+\\left(-\\dfrac79\\right)\\div\\dfrac76=?$`, img: '',
      opts: ['$\\dfrac13$', '$-\\dfrac13$', '$\\dfrac53$', '$-\\dfrac53$'], ans: 3,
      exp: `① $\\dfrac{(-3)^{11}}{-3^8}=\\dfrac{-3^{11}}{-3^8}=3^3=27$。<br>② $\\sqrt{(-33)^2}=33$。<br>③ $(-5\\sqrt5)^2=25\\times5=125$，$-\\dfrac{-5^4}{125}=+\\dfrac{625}{125}=5$。<br>④ $\\left(-\\dfrac79\\right)\\times\\dfrac67=-\\dfrac23$。<br>原式 $=27-33+5-\\dfrac23=-1-\\dfrac23=-\\dfrac53$，選 (D)。` },

    { id: 'math9-47', src: '進階練習題', q: `若 $a=\\sqrt{12}+\\sqrt7,\\ b=\\sqrt{11}+\\sqrt8$，則 $b^2-a^2=?$`, img: '',
      opts: ['$4(\\sqrt{22}-\\sqrt{21})$', '$-4(\\sqrt{22}-\\sqrt{21})$', '$2(\\sqrt{22}-\\sqrt{21})$', '$-2(\\sqrt{22}-\\sqrt{21})$'], ans: 0,
      exp: `$b^2=11+8+2\\sqrt{88}=19+2\\sqrt{88}$；$a^2=12+7+2\\sqrt{84}=19+2\\sqrt{84}$。<br>$b^2-a^2=2\\sqrt{88}-2\\sqrt{84}=2\\cdot2\\sqrt{22}-2\\cdot2\\sqrt{21}=4(\\sqrt{22}-\\sqrt{21})$，選 (A)。` },

    { id: 'math9-48', src: '進階練習題', q: `請計算 $(11+\\sqrt{119})(11-\\sqrt{119})^2=?$<br><small>（原講義指數因掃描混入編號；依詳解 $\\Rightarrow2\\times(11-\\sqrt{119})$ 的結果，原式為 $(11+\\sqrt{119})(11-\\sqrt{119})^2$。）</small>`, img: '',
      opts: ['$22+2\\sqrt{119}$', '$22-2\\sqrt{119}$', '$-22+2\\sqrt{119}$', '$-22-2\\sqrt{119}$'], ans: 1,
      exp: `$(11+\\sqrt{119})(11-\\sqrt{119})=11^2-(\\sqrt{119})^2=121-119=2$。<br>原式 $=[(11+\\sqrt{119})(11-\\sqrt{119})]\\times(11-\\sqrt{119})=2(11-\\sqrt{119})=22-2\\sqrt{119}$，選 (B)。` },

    { id: 'math9-49', src: '進階練習題', q: `設 $a=\\sqrt{17}-\\sqrt3,\\ b=\\sqrt{13}-\\sqrt7,\\ c=\\sqrt{15}-\\sqrt5$，比較 $a,b,c$ 的大小關係為何？`, img: '',
      opts: ['$a&lt;b&lt;c$', '$a&lt;c&lt;b$', '$b&lt;c&lt;a$', '$c&lt;a&lt;b$'], ans: 2,
      exp: `三數都是正數（$\\sqrt{17}>\\sqrt3$ 等），可比平方：<br>$a^2=17+3-2\\sqrt{51}=20-2\\sqrt{51}$，$b^2=20-2\\sqrt{91}$，$c^2=20-2\\sqrt{75}$。<br>$\\sqrt{91}>\\sqrt{75}>\\sqrt{51}$，減去的愈大值愈小，故 $b^2&lt;c^2&lt;a^2\\Rightarrow b&lt;c&lt;a$，選 (C)。` },

    { id: 'math9-50', src: '進階練習題', q: `已知 $x,y$ 均為正整數，$3\\sqrt x-5\\sqrt y=15$ 且 $2\\sqrt x+3\\sqrt y=48$，求 $x-y=?$`, img: '',
      opts: ['$199$', '$189$', '$179$', '$169$'], ans: 1,
      exp: `令 $u=\\sqrt x,\\ v=\\sqrt y$：$\\begin{cases}3u-5v=15\\ \\cdots①\\\\2u+3v=48\\ \\cdots②\\end{cases}$<br>①×3：$9u-15v=45$；②×5：$10u+15v=240$；相加得 $19u=285\\Rightarrow u=15$，$x=225$。<br>代入②：$30+3v=48\\Rightarrow v=6$，$y=36$。<br>$x-y=225-36=189$，選 (B)。` },

    { id: 'math9-51', src: '進階練習題', q: `如果符號 $[\\sqrt x]$ 表示 $\\sqrt x$ 的整數部分，例如 $[\\sqrt2]=1,\\ [\\sqrt5]=2$，則 $[\\sqrt7]+[\\sqrt{11}]+[\\sqrt{13}]+[\\sqrt{17}]=?$`, img: '',
      opts: ['$10$', '$11$', '$12$', '$13$'], ans: 2,
      exp: `$2^2=4<7<9=3^2\\Rightarrow[\\sqrt7]=2$；$9<11<16\\Rightarrow[\\sqrt{11}]=3$；$9<13<16\\Rightarrow[\\sqrt{13}]=3$；$16<17<25\\Rightarrow[\\sqrt{17}]=4$。<br>總和 $=2+3+3+4=12$，選 (C)。` },

    { id: 'math9-52', src: '進階練習題', q: `已知 $x,y$ 為整數，且 $\\sqrt{(2x+3y-3)^2}+\\sqrt{(3x-4y-13)^2}=0$，求 $15x-4y$ 的平方根。`, img: '',
      opts: ['$\\pm3$', '$\\pm5$', '$\\pm7$', '$\\pm9$'], ans: 2,
      exp: `$|2x+3y-3|+|3x-4y-13|=0$，兩個非負數和為 0，故各為 0：$\\begin{cases}2x+3y=3\\\\3x-4y=13\\end{cases}$ 解得 $x=3,\\ y=-1$。<br>$15x-4y=45+4=49$，$49$ 的平方根為 $\\pm7$，選 (C)。` }
  ]
};