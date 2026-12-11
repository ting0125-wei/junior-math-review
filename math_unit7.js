window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

window.MATH_DATA.math7 = (function () {

  /* ---------- SVG 輔助函式 ---------- */
  function SV(inner, w, h) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg" style="max-width:100%">' + inner + '</svg>';
  }
  function MINI(lines, ox, oy, extra) {
    ox = (ox == null) ? 55 : ox; oy = (oy == null) ? 55 : oy;
    var s = '<g stroke="currentColor" fill="currentColor"><line x1="5" y1="' + oy + '" x2="105" y2="' + oy + '"/><line x1="' + ox + '" y1="105" x2="' + ox + '" y2="5"/></g><g font-size="10" fill="currentColor"><text x="104" y="' + (oy + 11) + '">x</text><text x="' + (ox + 4) + '" y="12">y</text></g>';
    (lines || []).forEach(function (l) {
      s += '<line x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '" stroke="#2563eb" stroke-width="2"/>';
    });
    return s + (extra || '');
  }
  function FOUR(items) {
    var s = '';
    items.forEach(function (it, i) {
      s += '<g transform="translate(' + (i * 120 + 5) + ',20)">' + it + '<text x="45" y="-6" font-size="12" fill="currentColor">(' + 'ABCD'.charAt(i) + ')</text></g>';
    });
    return SV(s, 490, 140);
  }
  function ONE(lines, ox, oy, extra) {
    return SV('<g transform="translate(5,5)">' + MINI(lines, ox, oy, extra) + '</g>', 120, 120);
  }
  var T = function (x, y, t, fs) { return '<text x="' + x + '" y="' + y + '" font-size="' + (fs || 12) + '" fill="currentColor">' + t + '</text>'; };

  /* ---------- 題目用圖 ---------- */
  var gridP = (function () {
    var s = '', i, j;
    for (i = 0; i <= 14; i++) s += '<line x1="' + (i * 14) + '" y1="0" x2="' + (i * 14) + '" y2="182" stroke="#cbd5e1"/>';
    for (j = 0; j <= 13; j++) s += '<line x1="0" y1="' + (j * 14) + '" x2="196" y2="' + (j * 14) + '" stroke="#cbd5e1"/>';
    s += '<line x1="0" y1="42" x2="196" y2="42" stroke="currentColor" stroke-width="2"/><line x1="42" y1="0" x2="42" y2="182" stroke="currentColor" stroke-width="2"/><circle cx="98" cy="140" r="4" fill="#dc2626"/>' + T(104, 150, 'P') + T(30, 38, 'O') + T(185, 38, 'x') + T(46, 12, 'y');
    return SV(s, 196, 182);
  })();

  var circleCap = '<circle cx="60" cy="55" r="28" fill="none" stroke="#2563eb" stroke-width="2"/>';
  var zig = '<polyline points="95,30 40,55 90,75 45,100" fill="none" stroke="#2563eb" stroke-width="2"/>';
  var imgFuncGraph = FOUR([MINI([[10, 95, 100, 25]]), MINI([], 20, 95, circleCap), MINI([[60, 10, 60, 100]], 20, 95), MINI([], 20, 95, zig)]);

  var imgMxy = FOUR([MINI([[10, 25, 100, 85]]), MINI([[10, 10, 100, 60]]), MINI([[10, 100, 100, 35]]), MINI([[10, 60, 100, 15]])]);
  var imgIII = ONE([[10, 100, 100, 20]]);
  var imgM2x8 = FOUR([MINI([[10, 50, 100, 100]]), MINI([[10, 70, 100, 15]]), MINI([[40, 10, 80, 100]]), MINI([[30, 100, 90, 10]])]);
  var imgLinear = FOUR([MINI([[75, 10, 75, 100]]), MINI([[10, 70, 100, 70]]), MINI([[10, 100, 100, 20]]), MINI([[10, 20, 100, 100]])]);
  var imgAge = FOUR([MINI([[15, 25, 85, 100]], 15, 100), MINI([[15, 98, 65, 15]], 15, 100), MINI([[15, 63, 85, 25]], 15, 100), MINI([], 15, 100, '<polyline points="15,25 30,60 50,85 85,100" fill="none" stroke="#2563eb" stroke-width="2"/>')]);

  var imgCircle = SV('<circle cx="110" cy="90" r="60" fill="none" stroke="currentColor"/><line x1="110" y1="30" x2="110" y2="150" stroke="#2563eb" stroke-width="2"/><circle cx="110" cy="90" r="3" fill="#dc2626"/>' + T(116, 94, 'O(−4, 2)') + T(104, 24, 'A') + T(104, 166, 'B') + T(20, 94, '直徑 AB ⟂ x 軸，半徑 10') + '<line x1="10" y1="60" x2="210" y2="60" stroke="currentColor" stroke-dasharray="3"/>' + T(212, 64, 'x'), 230, 175);
  var imgSquare = SV('<rect x="30" y="20" width="100" height="100" fill="none" stroke="currentColor"/><line x1="30" y1="20" x2="130" y2="120" stroke="#64748b"/><line x1="130" y1="20" x2="30" y2="120" stroke="#64748b"/><circle cx="80" cy="70" r="3" fill="#dc2626"/>' + T(14, 16, 'P') + T(134, 16, 'Q') + T(134, 132, 'R') + T(14, 132, 'S') + T(84, 66, 'O(−4,−8)'), 190, 145);
  var imgTri = SV('<line x1="10" y1="110" x2="250" y2="110" stroke="currentColor"/><line x1="130" y1="140" x2="130" y2="10" stroke="currentColor"/><polygon points="80,110 230,110 155,35" fill="#cbd5e1" fill-opacity="0.6" stroke="#2563eb" stroke-width="2"/>' + T(66, 126, 'R') + T(232, 126, 'Q') + T(158, 32, 'P') + T(160, 70, 'x+y=4') + T(40, 70, 'x−y=−2') + T(252, 114, 'x') + T(134, 14, 'y'), 280, 150);
  var imgLine2 = SV('<line x1="10" y1="140" x2="250" y2="140" stroke="currentColor"/><line x1="60" y1="150" x2="60" y2="10" stroke="currentColor"/><line x1="20" y1="140" x2="120" y2="20" stroke="#2563eb" stroke-width="1.5"/><circle cx="20" cy="140" r="3" fill="#dc2626"/><circle cx="120" cy="140" r="3" fill="#dc2626"/><circle cx="60" cy="92" r="3" fill="#dc2626"/><circle cx="120" cy="20" r="3" fill="#dc2626"/>' + T(4, 156, '乙(−2,0)') + T(112, 156, '丙(3,0)') + T(64, 88, '丁(0,6)') + T(124, 24, '戊(3,m)') + T(254, 144, 'x'), 290, 165);
  var imgStairs = SV('<line x1="10" y1="40" x2="170" y2="40" stroke="currentColor"/><line x1="60" y1="100" x2="60" y2="5" stroke="currentColor"/><polyline points="60,90 72,90 72,75 84,75 84,60 96,60 96,45" fill="none" stroke="#2563eb" stroke-width="2"/>' + T(30, 94, 'A(0,−8)') + T(64, 82, 'A₁', 11) + T(76, 68, 'A₂', 11) + T(88, 54, 'A₃', 11) + T(172, 44, 'x') + T(64, 12, 'y'), 190, 110);
  var imgSq2 = SV('<rect x="50" y="20" width="80" height="80" fill="none" stroke="currentColor"/><line x1="10" y1="60" x2="170" y2="60" stroke="#94a3b8"/><line x1="90" y1="10" x2="90" y2="110" stroke="#94a3b8"/>' + T(132, 18, 'A(1,1) 甲↶ 乙↷') + T(30, 18, 'B') + T(30, 114, 'C(−1,−1)') + T(134, 114, 'D') + T(172, 64, 'x') + T(94, 10, 'y'), 230, 125);
  var imgMap = SV('<line x1="20" y1="125" x2="200" y2="0" stroke="#dc2626"/><line x1="70" y1="0" x2="160" y2="125" stroke="#dc2626"/><circle cx="108" cy="62" r="3" fill="currentColor"/>' + T(112, 58, '學校 (原點)') + T(28, 118, 'x(+) 游泳池') + T(30, 20, '新生大樓 (y 負向)') + T(150, 120, 'y(+)') + '<circle cx="110" cy="108" r="3" fill="#2563eb"/>' + T(116, 112, '圖書館'), 260, 135);
  var imgL3 = SV('<line x1="10" y1="90" x2="220" y2="90" stroke="currentColor"/><line x1="110" y1="115" x2="110" y2="5" stroke="currentColor"/><line x1="30" y1="110" x2="140" y2="0" stroke="#2563eb" stroke-width="2"/><line x1="70" y1="10" x2="190" y2="130" stroke="#16a34a" stroke-width="2"/><line x1="20" y1="65" x2="200" y2="65" stroke="#dc2626" stroke-width="2"/>' + T(140, 12, 'L₁: y=x+a') + T(165, 112, 'L₂: y=−x+b') + T(150, 61, 'L₃: y=c') + T(222, 94, 'x') + T(114, 12, 'y'), 250, 130);

  /* ---------- notes ---------- */
  var notes = `
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">📘 Unit 7　直角座標與二元一次方程式圖形</h3>
  <p class="font-semibold mb-1">能力指標</p>
  <ul class="list-disc pl-5 text-sm space-y-1">
    <li>（A-3-11 &amp; 12）能運用直角座標系來標定位置。</li>
    <li>（A-3-07）能認識變數與函數。</li>
    <li>（A-3-07 &amp; 11）能舉出例子，說明一次函數是一種特殊的比例對應關係。</li>
    <li>（A-3-11）能在直角座標平面上描繪一次函數的圖形。</li>
    <li>（A-3-11）能在直角座標平面上描繪二元一次方程式的圖形。</li>
    <li>（A-3-13 &amp; 14）能由具體情境中列出二元一次聯立方程式，並能理解其解的意義。</li>
    <li>（A-3-11 &amp; 13）能在直角座標平面上認識二元一次聯立方程式的解。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力一：直角座標</h3>
  <h4 class="font-semibold mt-2">一、直角座標</h4>
  <p>平面上兩條互相垂直的數線，分別以交點為 <span class="cloze">原點</span>，所構成的平面稱為 <span class="cloze">座標平面</span>；兩條數軸上各有刻度，故稱為直角座標，也稱 <span class="cloze">二維座標</span> 或 <span class="cloze">笛卡兒座標</span>。</p>
  <table class="w-full text-sm border-collapse my-2">
    <tr><th class="border px-2 py-1">數線</th><th class="border px-2 py-1">名稱</th><th class="border px-2 py-1">正方向</th></tr>
    <tr><td class="border px-2 py-1">水平的數線</td><td class="border px-2 py-1">橫軸　<span class="cloze">x 軸</span>（x-axis）</td><td class="border px-2 py-1">往右為正</td></tr>
    <tr><td class="border px-2 py-1">垂直的數線</td><td class="border px-2 py-1">縱軸　<span class="cloze">y 軸</span>（y-axis）</td><td class="border px-2 py-1">往上為正</td></tr>
  </table>

  <h4 class="font-semibold mt-3">二、點座標</h4>
  <p>過座標平面上任一點 p，分別作垂直於 x 軸與 y 軸的直線，分別交於 m$(a,0)$ 與 n$(0,b)$，則 p 點可用數對 <span class="cloze">$(a,b)$</span> 表示，稱為 p 點之座標。</p>
  <div class="text-center">
    <svg viewBox="0 0 240 180" width="240" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor"><line x1="20" y1="140" x2="225" y2="140"/><line x1="60" y1="170" x2="60" y2="10"/></g><g stroke="#64748b" stroke-dasharray="4"><line x1="60" y1="50" x2="170" y2="50"/><line x1="170" y1="50" x2="170" y2="140"/></g><circle cx="170" cy="50" r="3" fill="#dc2626"/><g font-size="12" fill="currentColor"><text x="176" y="46">p(a,b)</text><text x="8" y="54">n(0,b)</text><text x="148" y="158">m(a,0)</text><text x="228" y="144">x</text><text x="64" y="14">y</text></g></svg>
  </div>

  <h4 class="font-semibold mt-3">三、象限</h4>
  <p>兩條座標軸把平面分成四部分，每一部分稱為 <span class="cloze">象限</span>。依序命名為第一、第二、第三、第四象限，或用羅馬數字 I、II、III、IV，<b>不可以用阿拉伯數字</b>（會與座標值搞混）。</p>
  <div class="text-center">
    <svg viewBox="0 0 260 210" width="260" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="currentColor"><line x1="20" y1="105" x2="245" y2="105"/><line x1="130" y1="200" x2="130" y2="10"/><text x="248" y="109" stroke="none" font-size="12">x</text><text x="134" y="14" stroke="none" font-size="12">y</text></g><g font-size="12" fill="currentColor"><text x="165" y="60">第一象限 (+,+)</text><text x="25" y="60">第二象限 (−,+)</text><text x="25" y="160">第三象限 (−,−)</text><text x="165" y="160">第四象限 (+,−)</text></g></svg>
  </div>
  <div class="${TP} mt-2">◎ 座標軸不屬於任何一象限。當 x 或 y 座標為 0 時，該點不屬於任一象限，如 $(5,0)$、$(0,13)$。</div>

  <h4 class="font-semibold mt-3">四、座標上兩點距離與中點座標</h4>
  <p>設 $A(x_1,y_1)$、$B(x_2,y_2)$ 為平面上相異兩點：</p>
  <ol class="list-decimal pl-5 space-y-1">
    <li>A 點到 x 軸距離 <span class="cloze">$|y_1|$</span></li>
    <li>A 點到 y 軸距離 <span class="cloze">$|x_1|$</span></li>
    <li>A 點到原點 O$(0,0)$ 的距離 $\\overline{OA}=$ <span class="cloze">$\\sqrt{x_1^2+y_1^2}$</span></li>
    <li>$\\overline{AB}=$ <span class="cloze">$\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$</span></li>
    <li>$\\overline{AB}$ 中點座標 $=$ <span class="cloze">$\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2}\\right)$</span></li>
  </ol>
  <div class="text-center">
    <svg viewBox="0 0 240 150" width="240" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor"><line x1="10" y1="130" x2="230" y2="130"/><line x1="40" y1="145" x2="40" y2="5"/></g><line x1="80" y1="100" x2="200" y2="40" stroke="#2563eb" stroke-width="2"/><line x1="80" y1="100" x2="200" y2="100" stroke="#64748b" stroke-dasharray="4"/><line x1="200" y1="100" x2="200" y2="40" stroke="#64748b" stroke-dasharray="4"/><circle cx="80" cy="100" r="3" fill="#dc2626"/><circle cx="200" cy="40" r="3" fill="#dc2626"/><g font-size="12" fill="currentColor"><text x="50" y="96">A(x₁,y₁)</text><text x="170" y="34">B(x₂,y₂)</text><text x="120" y="116">x₂−x₁</text><text x="204" y="74">y₂−y₁</text></g></svg>
  </div>

  <h4 class="font-semibold mt-3">五、平行四邊形座標關係</h4>
  <p>平行四邊形 ABCD 的對角線互相平分（中點相同），故若 $A(x_1,y_1)$、$B(x_2,y_2)$、$C(x_3,y_3)$、$D(x_4,y_4)$，則</p>
  <p class="text-center"><span class="cloze">$x_1+x_3=x_2+x_4$</span>，　<span class="cloze">$y_1+y_3=y_2+y_4$</span></p>
  <div class="text-center">
    <svg viewBox="0 0 240 200" width="240" xmlns="http://www.w3.org/2000/svg"><polygon points="60,30 210,60 170,170 20,140" fill="none" stroke="currentColor"/><line x1="60" y1="30" x2="170" y2="170" stroke="#64748b" stroke-dasharray="4"/><line x1="210" y1="60" x2="20" y2="140" stroke="#64748b" stroke-dasharray="4"/><circle cx="115" cy="100" r="3" fill="#dc2626"/><g font-size="12" fill="currentColor"><text x="40" y="26">A</text><text x="214" y="58">B</text><text x="174" y="184">C</text><text x="4" y="146">D</text><text x="120" y="96">M</text></g></svg>
  </div>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力一：講解與練習</h3>

  <p class="font-semibold">【講解一】座標與象限的關係</p>
  <p>已知 A$(3,a)$ 在 x 軸上，B$(d-2,-7)$ 在 y 軸上，且點 $(b+c,\\ c+2)$ 是原點。(1) 求 a、b、c、d；(2) 點 $(a+b,\\ c+d)$ 在第幾象限？</p>
  <p>Sol) (1) A 在 x 軸上 ⇒ $a=0$；B 在 y 軸上 ⇒ $d-2=0$，$d=2$；原點 ⇒ $b+c=0$，$c+2=0$，故 $c=-2$，$b=2$。<br>
  (2) $a+b=2$，$c+d=0$ ⇒ 點 $(2,0)$ 在 x 軸上，<b>不在任何象限</b>。</p>

  <p class="font-semibold mt-3">【練習一】設 $a>0,\\ b<0$，點 A$(a,b)$、B$(-a,b)$、C$(a,-b)$ 各在第幾象限？</p>
  <p>Sol) A$(+,-)$ 第四象限；B$(-,-)$ 第三象限；C$(+,+)$ 第一象限。</p>

  <p class="font-semibold mt-3">【講解二】平行四邊形</p>
  <p>ABCD 為平行四邊形，B$(-2,-4)$、C$(4,-2)$、D$(1,5)$，求 A 點座標與所在象限。</p>
  <p>Sol) 設 A$(x,y)$，A、C 的中點＝B、D 的中點：$\\dfrac{x+4}{2}=\\dfrac{-2+1}{2}$ ⇒ $x=-5$；$\\dfrac{y-2}{2}=\\dfrac{-4+5}{2}$ ⇒ $y=3$。A$(-5,3)$ 在第二象限。</p>

  <p class="font-semibold mt-3">【練習二】</p>
  <p>平行四邊形 ABCD，A$(-1,8)$、B$(0.5,5)$、C$(-1,-6)$。求 D 點座標、所在象限與面積。</p>
  <p>Sol) (1) $(-1)+(-1)=0.5+x$ ⇒ $x=-2.5$；$8+(-6)=5+y$ ⇒ $y=-3$。D$(-2.5,-3)$，在第三象限。<br>
  <span class="text-xs">（講義印刷為 $(-2.5,3)$、第二象限，應為筆誤；由 $y=-3$ 得第三象限。）</span><br>
  (2) $\\overline{AC}=|8-(-6)|=14$（鉛直線段），B 到直線 $x=-1$ 的距離 $h=|0.5-(-1)|=1.5$，面積 $=\\left(14\\times1.5\\times\\dfrac12\\right)\\times2=21$ 平方單位。</p>

  <p class="font-semibold mt-3">【講解三】兩點距離與中點座標</p>
  <p>(1) A$(3,-5)$、B$(-2,-6)$，求 $\\overline{AB}$。(2) A$(2,3)$、B$(x,y)$ 的中點為 $(-1,2)$，求 $x+y$。</p>
  <p>Sol) (1) $\\overline{AB}=\\sqrt{[3-(-2)]^2+[-5-(-6)]^2}=\\sqrt{5^2+1^2}=\\sqrt{26}$。<br>
  (2) $\\dfrac{2+x}{2}=-1$ ⇒ $x=-4$；$\\dfrac{3+y}{2}=2$ ⇒ $y=1$；$x+y=-3$。</p>

  <p class="font-semibold mt-3">【練習三】</p>
  <p>(1) 三角形花園三點 A$(-5,-2)$、B$(7,-3)$、C$(-3,6)$，求周長。(2) A$(2,-3)$、B$(-4,-5)$，求 $\\overline{AB}$ 中點。</p>
  <p>Sol) (1) 講義以 A$(-5,2)$ 計算：$\\overline{AB}=\\sqrt{12^2+5^2}=13$，$\\overline{BC}=\\sqrt{10^2+9^2}=\\sqrt{181}$，$\\overline{AC}=\\sqrt{2^2+4^2}=2\\sqrt5$，周長 $=13+\\sqrt{181}+2\\sqrt5$ 單位。<br>
  <span class="text-xs">（若 A 真為 $(-5,-2)$，則 $\\overline{AB}=\\sqrt{145}$、$\\overline{AC}=2\\sqrt{17}$，周長 $=\\sqrt{145}+\\sqrt{181}+2\\sqrt{17}$；請對照原題。）</span><br>
  (2) 中點 $=\\left(\\dfrac{2+(-4)}{2},\\dfrac{-3+(-5)}{2}\\right)=(-1,-4)$。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力二：函數與圖形</h3>
  <h4 class="font-semibold">一、函數（一般定義）</h4>
  <p>當一個量 y 隨著另一個量 x 的給定而改變，x 稱為 <span class="cloze">自變數</span>，y 稱為 <span class="cloze">依(應)變數</span>，稱 y 為 x 的函數，記為 <span class="cloze">$y=f(x)$</span>。</p>
  <h4 class="font-semibold mt-2">二、函數（集合定義）</h4>
  <p>A、B 皆非空集合，對 A 中<b>所有</b>元素 a，在 B 中<b>唯一存在</b>一個元素 b 與之對應，即 $f(a)=b$ 恆成立，記為 <span class="cloze">$f:A\\to B$</span>。</p>
  <h4 class="font-semibold mt-2">三、函數對應的種類（國中三種）</h4>
  <table class="w-full text-sm border-collapse my-2">
    <tr><th class="border px-2 py-1">一對一函數</th><th class="border px-2 py-1">多對一函數</th><th class="border px-2 py-1">合成函數</th></tr>
    <tr><td class="border px-2 py-1">A 中不同元素對應到 B 中不同元素</td><td class="border px-2 py-1">A 中不同元素可對應到 B 中同一元素</td><td class="border px-2 py-1">$A\\xrightarrow{f}B\\xrightarrow{g}C$，$g\\circ f(x)=g(f(x))$</td></tr>
  </table>
  <h4 class="font-semibold mt-2">四、函數圖形的判別法（垂直線檢驗）</h4>
  <p>作一條 <span class="cloze">x 軸的垂直線</span>：若與圖形的交點 $>1$ 個，則<b>不是</b>函數圖形；若僅有 <span class="cloze">一個交點</span>，則為函數圖形。</p>
  <div class="flex flex-wrap gap-4 justify-center">
    <div class="text-center text-sm">是函數圖形（僅一交點）<br><svg viewBox="0 0 160 100" width="160" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor"><line x1="10" y1="85" x2="150" y2="85"/><line x1="30" y1="95" x2="30" y2="5"/></g><polyline points="40,80 80,30 130,70" fill="none" stroke="#2563eb" stroke-width="2"/><line x1="95" y1="5" x2="95" y2="95" stroke="#dc2626"/></svg></div>
    <div class="text-center text-sm">非函數圖形（交點 &gt;1）<br><svg viewBox="0 0 160 100" width="160" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor"><line x1="10" y1="85" x2="150" y2="85"/><line x1="30" y1="95" x2="30" y2="5"/></g><ellipse cx="85" cy="48" rx="45" ry="25" fill="none" stroke="#2563eb" stroke-width="2"/><line x1="85" y1="5" x2="85" y2="95" stroke="#dc2626"/></svg></div>
  </div>
  <h4 class="font-semibold mt-3">五、正變（正比）與反變（反比）</h4>
  <ul class="list-disc pl-5 space-y-1">
    <li>正變：$y=kx$ 或 $\\dfrac{y}{x}=k$（k 為固定數），稱 <span class="cloze">y 隨 x 正變（成正比）</span>。</li>
    <li>反變：$xy=k$ 或 $y=\\dfrac{k}{x}$（k 為固定數），稱 <span class="cloze">y 隨 x 反變（成反比）</span>。</li>
    <li>例：速度公式 $s=v\\times t$：(1) s 為定值，v 與 t 成<span class="cloze">反比</span>；(2) v 為定值，s 與 t 成<span class="cloze">正比</span>；(3) t 為定值，s 與 v 成<span class="cloze">正比</span>。</li>
  </ul>
  <div class="${TP} mt-2">小祕技：判斷 y 是否為 x 的函數 ⇒ (1) 先把式子化為 $y=\\dots$ 的形式；(2) 檢查每一個 x 是否都有<b>唯一</b>對應的 y 值。</div>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力二：講解與練習</h3>

  <p class="font-semibold">【講解一】函數的意義</p>
  <table class="text-sm border-collapse my-1"><tr><td class="border px-2">x</td><td class="border px-2">1</td><td class="border px-2">2</td><td class="border px-2">3</td><td class="border px-2">4</td><td class="border px-2">5</td><td class="border px-2">10</td></tr><tr><td class="border px-2">y</td><td class="border px-2">8</td><td class="border px-2">11</td><td class="border px-2">14</td><td class="border px-2">17</td><td class="border px-2">20</td><td class="border px-2">a</td></tr></table>
  <p>Sol) x 每增加 1，y 增加 3，故 $y=3x+5$。x 由 5 增至 10，y 增加 $5\\times3=15$，$a=20+15=35$。</p>

  <p class="font-semibold mt-3">【練習一】</p>
  <p>育偉原有存款 5000 元，4 月 1 日起每天存 50 元，開始存款 x 天後共有 y 元。(1) x 與 y 的關係式？(2) 到 7 月 1 日（含）共有多少元？(3) y 是否為 x 的函數？</p>
  <p>Sol) (1) $y=5000+50x$。(2) 4/1～7/1 共 $30+31+30+1=92$ 日，$y=5000+50\\times92=9600$ 元。(3) 每個 x 值僅有一個 y 值對應，所以 y 是 x 的函數。</p>

  <p class="font-semibold mt-3">【講解二】函數的判別</p>
  <p>(1) $2x+3y=5$　(2) $xy=3,\\ x\\ne0$　(3) $x^2=y+5$　(4) $y^2+3x-2=0$</p>
  <p>Sol) (1) $y=-\\frac23x+\\frac53$ 是函數；(2) $y=\\frac3x$ 是函數；(3) $y=x^2-5$ 是函數；(4) $y=\\pm\\sqrt{-3x+2}$，每個 x 有兩個 y 值，<b>不是</b>函數。</p>

  <p class="font-semibold mt-3">【練習二】何者可將 y 表示為 x 的函數？</p>
  <p>(1) $3|x|+y=2$　(2) $x^2+y^2=2$　(3) $y^2=5x$　(4) $x^2=3y$</p>
  <p>Sol) (1) $y=-3|x|+2$ 是；(2) $y=\\pm\\sqrt{2-x^2}$ 不是；(3) $y=\\pm\\sqrt{5x}$ 不是；(4) $y=\\frac13x^2$ 是。</p>

  <p class="font-semibold mt-3">【講解三】正變與反變</p>
  <p>設 x、y 為相異兩組量，若 x 隨 y 正變，下列何者錯誤？(A) $\\frac1x$ 隨 $\\frac1y$ 正變　(B) x 隨 $\\frac1y$ 反變　(C) $\\frac1x$ 隨 $\\frac1y$ 反變　(D) $(x+y)$ 隨 $(x-y)$ 正變</p>
  <p>Sol) 由 $x=ky$：(A) $\\frac1x=\\frac1k\\cdot\\frac1y$ ✓；(B) $x\\cdot\\frac1y=k$ ✓；(C) 與 (A) 矛盾，<b>錯誤</b>；(D) $\\frac{x+y}{x-y}=\\frac{k+1}{k-1}$（定值）✓。答 (C)。</p>

  <p class="font-semibold mt-3">【練習三】</p>
  <p>(1) 昭弘騎車經過地下道，下坡每分鐘 30 公尺，上坡每分鐘 15 公尺，經過地下道的時間為 60 秒，求斜坡長。(2) 球飛行距離與時間的平方成正變，0.4 秒內飛 18.5 公尺，求 0.26 秒時飛行幾公尺。</p>
  <p>Sol) (1) 上下坡所費時間與速度成反比，時間比 $\\frac1{30}:\\frac1{15}=1:2$。設斜坡長 L，依題面「每分鐘」：$\\frac{L}{30}+\\frac{L}{15}=1$ ⇒ $L=10$ 公尺。講義答案 600 公尺，相當於速率為「每秒 30、15 公尺」時 $\\frac{L}{30}+\\frac{L}{15}=60$ ⇒ $L=600$（單位不一致，請對照原題）。<br>
  (2) 設 $y=kx^2$，$18.5=k\\times0.4^2$ ⇒ $k=115.625$，$y=115.625\\times0.26^2\\approx7.8$ 公尺。<span class="text-xs">（講義以 18.6 與 0.2 代入得 4.65，數字與題目不符。）</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力三：二元一次方程式的圖形</h3>
  <p>二元一次方程式的圖形是一條 <span class="cloze">直線</span>，故又稱 <span class="cloze">直線方程式</span>，可用來做線性規劃，為工作流程或工程尋求最佳解。</p>

  <h4 class="font-semibold mt-3">一、重點整理（以 $ax+by=c$ 為標準式）</h4>
  <table class="w-full text-sm border-collapse my-2">
    <tr><th class="border px-2 py-1">與 x 軸交點</th><th class="border px-2 py-1">與 y 軸交點</th><th class="border px-2 py-1">x 軸方程式</th><th class="border px-2 py-1">y 軸方程式</th></tr>
    <tr><td class="border px-2 py-1"><span class="cloze">$\\left(\\frac ca,0\\right)$</span></td><td class="border px-2 py-1"><span class="cloze">$\\left(0,\\frac cb\\right)$</span></td><td class="border px-2 py-1"><span class="cloze">$y=0$</span></td><td class="border px-2 py-1"><span class="cloze">$x=0$</span></td></tr>
    <tr><th class="border px-2 py-1">圖形垂直 y 軸（水平線）</th><th class="border px-2 py-1">圖形垂直 x 軸（鉛直線）</th><th class="border px-2 py-1" colspan="2">圖形通過原點</th></tr>
    <tr><td class="border px-2 py-1"><span class="cloze">$y=b\\ (b\\ne0)$</span></td><td class="border px-2 py-1"><span class="cloze">$x=b\\ (b\\ne0)$</span></td><td class="border px-2 py-1" colspan="2"><span class="cloze">$ax+by=0$</span></td></tr>
  </table>
  <p class="text-sm">斜截式 $y=ax+b$：a 為斜率，b 為 y 截距。鉛直線 $x=k$ 不是函數圖形。</p>

  <h4 class="font-semibold mt-3">二、直線方程式的求法</h4>
  <table class="w-full text-sm border-collapse my-2">
    <tr><th class="border px-2 py-1">兩點式</th><th class="border px-2 py-1">截距式</th><th class="border px-2 py-1">點斜式</th></tr>
    <tr><td class="border px-2 py-1"><span class="cloze">$\\dfrac{y-y_1}{x-x_1}=\\dfrac{y_2-y_1}{x_2-x_1}$</span></td><td class="border px-2 py-1"><span class="cloze">$\\dfrac xa+\\dfrac yb=1$</span></td><td class="border px-2 py-1"><span class="cloze">$y-y_0=m(x-x_0)$</span></td></tr>
    <tr><td class="border px-2 py-1">過 $A(x_1,y_1)$、$B(x_2,y_2)$</td><td class="border px-2 py-1">x 截距 a、y 截距 b</td><td class="border px-2 py-1">過 $A(x_0,y_0)$，斜率 m</td></tr>
  </table>

  <h4 class="font-semibold mt-3">三、點與兩平行線及其間距離</h4>
  <ol class="list-decimal pl-5 space-y-2">
    <li>過點 $P(x_1,y_1)$ 且平行 $ax+by=k_1$ 的直線：<span class="cloze">$ax+by=k_2$</span>（$k_1\\ne k_2$），其中 $k_2=ax_1+by_1$。</li>
    <li>平行線 $L_1:ax+by+c_1=0$、$L_2:ax+by+c_2=0$ 之間距離 $d_{(L_1,L_2)}=$ <span class="cloze">$\\dfrac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$</span>。</li>
    <li>點 $P(x_0,y_0)$ 到直線 $L:ax+by+c=0$ 的距離 $d_{(P,L)}=$ <span class="cloze">$\\dfrac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$</span>。</li>
  </ol>

  <h4 class="font-semibold mt-3">四、聯立方程式圖形與解的關係</h4>
  <table class="w-full text-sm border-collapse my-2">
    <tr><th class="border px-2 py-1">$\\dfrac{a_1}{a_2}$ 與 $\\dfrac{b_1}{b_2}$、$\\dfrac{c_1}{c_2}$</th><th class="border px-2 py-1">兩直線關係</th><th class="border px-2 py-1">解</th></tr>
    <tr><td class="border px-2 py-1">$\\dfrac{a_1}{a_2}\\ne\\dfrac{b_1}{b_2}$</td><td class="border px-2 py-1">相交於一點</td><td class="border px-2 py-1"><span class="cloze">恰一組解</span>（交點座標）</td></tr>
    <tr><td class="border px-2 py-1">$\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}\\ne\\dfrac{c_1}{c_2}$</td><td class="border px-2 py-1">平行</td><td class="border px-2 py-1"><span class="cloze">無解</span></td></tr>
    <tr><td class="border px-2 py-1">$\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}=\\dfrac{c_1}{c_2}$</td><td class="border px-2 py-1">重合（共線）</td><td class="border px-2 py-1"><span class="cloze">無限多組解</span></td></tr>
  </table>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力三：講解與練習</h3>

  <p class="font-semibold">【講解一】畫出聯立方程式圖形，判斷解，並求二直線距離</p>
  <p>(1) $\\begin{cases}4x-3y=5\\\\8x-6y=0\\end{cases}$　(2) $\\begin{cases}3x+4y=12\\\\6x+8y=24\\end{cases}$</p>
  <p>Sol) (1) $4x-3y=5$ 取 $(5,5),(-1,-3)$；$8x-6y=0$（即 $4x-3y=0$）取 $(0,0),(3,4)$。兩線平行，<b>無解</b>；距離 $d=\\dfrac{|5-0|}{\\sqrt{4^2+(-3)^2}}=1$。<br>
  (2) 第二式同除 2 得 $3x+4y=12$，兩直線重合，<b>無限多解</b>，距離為 0。</p>

  <p class="font-semibold mt-3">【練習一】</p>
  <p>(1) 一直線平行 $L:3x-4y+6=0$ 且通過 P$(-1,2)$，求方程式。(2) 直線 L 與 $M:x+y+3=0$ 垂直且通過 P$(2,4)$，求 L。</p>
  <p>Sol) (1) 設 $3x-4y+k=0$，代入 $(-1,2)$：$-3-8+k=0$，$k=11$，故 $3x-4y+11=0$。<span class="text-xs">（講義寫 $3x+4y+2=0$，與平行條件不符，已修正。）</span><br>
  (2) 設 $x-y+k=0$，代入 $(2,4)$：$2-4+k=0$，$k=2$，故 $x-y+2=0$。</p>

  <p class="font-semibold mt-3">【講解二】直線方程式的應用</p>
  <p>一直線通過原點與兩直線 $3x+2y=-1$、$x-y=3$ 之交點，求此直線方程式。</p>
  <p>Sol) 解聯立得 $x=1,\\ y=-2$，交點 $(1,-2)$。過 $(0,0)$、$(1,-2)$：$\\dfrac{y-0}{x-0}=\\dfrac{-2-0}{1-0}$ ⇒ $y=-2x$。</p>

  <p class="font-semibold mt-3">【練習二】說明兩直線關係</p>
  <p>Sol)<br>
  (A) $\\begin{cases}\\frac x3-\\frac y2=1\\\\3x+2y=5\\end{cases}$ ⇒ $2x-3y=6$ 與 $3x+2y=5$，斜率 $\\frac23\\times\\left(-\\frac32\\right)=-1$，<b>互相垂直</b>（亦相交於一點）。<br>
  (B) $\\begin{cases}2x+3y=2\\\\4x+6y=1\\end{cases}$：$\\frac24=\\frac36\\ne\\frac21$，<b>互相平行</b>。<br>
  (C) $\\begin{cases}x-y=8\\\\2x+3y=6\\end{cases}$：$\\frac12\\ne\\frac{-1}{3}$，<b>相交於一點</b>。<br>
  (C′) $\\begin{cases}\\frac x4-\\frac y3=1\\\\3x-4y=12\\end{cases}$ ⇒ 兩式皆為 $3x-4y=12$，<b>重合</b>。</p>
</div>
`;

  /* ---------- traps ---------- */
  var traps = `<ul class="space-y-2">
<li class="${TP}">⚠️ 象限命名用羅馬數字 I、II、III、IV 或「第一…第四象限」，<b>不可用阿拉伯數字</b>，以免與座標值混淆。象限順序為 <b>逆時針</b>（I 在右上、II 左上、III 左下、IV 右下）；講義文字寫「順時針」，但圖示為逆時針。</li>
<li class="${TP}">⚠️ <b>座標軸上的點不屬於任何象限</b>：x 或 y 座標為 0（如 $(5,0)$、$(0,13)$、$(2,0)$）都不在象限內。</li>
<li class="${TP}">⚠️ 點在 x 軸上 ⇒ $y=0$；點在 y 軸上 ⇒ $x=0$；是原點 ⇒ $x=0$ 且 $y=0$。到 x 軸距離是 $|y|$，到 y 軸距離是 $|x|$。</li>
<li class="${TP}">⚠️ 絕對值和為 0（如 $|x+2y-3|+|2x-y-1|=0$）⇒ 每一項都為 0，再解聯立方程式。</li>
<li class="${TP}">⚠️ 平行四邊形：<b>對角</b>頂點座標和相等（$x_1+x_3=x_2+x_4$），不要把相鄰頂點配成一對；求出頂點後要再檢查象限與符號（如練習二的 D 點 $y=-3$）。</li>
<li class="${TP}">⚠️ 判斷「y 是否為 x 的函數」：先化成 $y=\\dots$，若出現 $y=\\pm\\sqrt{\\ }$（每個 x 兩個 y 值）就不是函數；圖形用「垂直線檢驗」，鉛直線 $x=k$ 與圓、橢圓都不是函數圖形。</li>
<li class="${TP}">⚠️ 表格資料判斷函數：同一個 x（如身高 152）若對應到不同的 y（體重 49、48），y 就不是 x 的函數。</li>
<li class="${TP}">⚠️ 正比 $y=kx$（比值固定）與反比 $xy=k$（乘積固定）不要混淆；速度公式 $s=vt$ 中，哪個量固定決定了正比或反比。分母不可為 0，如 $y=\\frac{500}{x+5}$ 在 $x=-5$ 時無對應點。</li>
<li class="${TP}">⚠️ 求平行線：係數 $(a,b)$ 不變，只改常數項；求垂直線：把 $ax+by+c=0$ 改為 $bx-ay+k=0$（斜率乘積 $=-1$）。代入點後要檢查符號（如 $3x-4y+k=0$ 代 $(-1,2)$ 得 $k=11$）。</li>
<li class="${TP}">⚠️ 兩平行線距離公式要求 <b>x、y 係數相同</b>：先把 $8x-6y=0$ 化成 $4x-3y=0$ 再套用 $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$；點到直線距離分子要取絕對值，分母是 $\\sqrt{a^2+b^2}$。</li>
<li class="${TP}">⚠️ 聯立方程式圖形：斜率不同 ⇒ 一解；斜率相同、截距不同 ⇒ 無解（平行）；全部成比例 ⇒ 無限多解（重合）。兩直線重合時，對應係數比相等，可用來解未知數（如 $\\frac{m-3}{4}=\\frac{-3}{n-1}=\\frac12$）。</li>
<li class="${TP}">⚠️ 由圖形判斷係數符號：$y=ax+b$ 中 a 看斜率（右上為正）、b 看 y 截距；通過一、三、四象限 ⇒ $a>0,\\ b<0$。通過二、三、四象限 ⇒ 斜率與截距皆為負。</li>
<li class="${TP}">⚠️ 本講義有若干排版或計算筆誤，詳解已修正：練習二 D 點為 $(-2.5,-3)$（第三象限）、練習三(1) 的 A 點座標、地下道題的單位、伸卡球題的數字、能力三練習一(1) 的 k、模擬題 9 的中點為 $(2,-1)$、基本觀念題 6 的點座標、能力三十分鐘題 2 的圖形與解析。</li>
</ul>`;

  /* ---------- lab ---------- */
  var lab = `
<div class="${BC}">
  <h3 class="font-bold mb-2">📐 實驗室 1：兩點計算機（距離、中點、直線、象限）</h3>
  <div class="grid grid-cols-2 gap-2 mb-2 text-sm">
    <label>x₁<input id="m7x1" type="number" value="3" class="${IN}"></label>
    <label>y₁<input id="m7y1" type="number" value="-5" class="${IN}"></label>
    <label>x₂<input id="m7x2" type="number" value="-2" class="${IN}"></label>
    <label>y₂<input id="m7y2" type="number" value="-6" class="${IN}"></label>
  </div>
  <div id="m7out1" class="text-sm space-y-1 leading-relaxed"></div>
</div>
<div class="${BC}">
  <h3 class="font-bold mb-2">📈 實驗室 2：二元一次聯立方程式圖形模擬器</h3>
  <p class="text-sm mb-2">輸入 $a_1x+b_1y=c_1$、$a_2x+b_2y=c_2$ 的係數，觀察兩直線的關係與解。</p>
  <div class="grid grid-cols-3 gap-2 mb-2 text-sm">
    <label>a₁<input id="m7a1" type="number" value="4" class="${IN}"></label>
    <label>b₁<input id="m7b1" type="number" value="-3" class="${IN}"></label>
    <label>c₁<input id="m7c1" type="number" value="5" class="${IN}"></label>
    <label>a₂<input id="m7a2" type="number" value="8" class="${IN}"></label>
    <label>b₂<input id="m7b2" type="number" value="-6" class="${IN}"></label>
    <label>c₂<input id="m7c2" type="number" value="0" class="${IN}"></label>
  </div>
  <div id="m7svg" class="flex justify-center"></div>
  <div id="m7out2" class="text-sm space-y-1 leading-relaxed mt-2"></div>
</div>`;

  function labInit(root) {
    function $(id) { return root.querySelector('#' + id); }
    function num(id) { var v = parseFloat($(id).value); return isNaN(v) ? 0 : v; }
    function r(v) { return Math.round(v * 1000) / 1000; }
    function quad(x, y) {
      if (x === 0 && y === 0) return '原點';
      if (x === 0 || y === 0) return '在座標軸上（不屬於任何象限）';
      return x > 0 ? (y > 0 ? '第一象限' : '第四象限') : (y > 0 ? '第二象限' : '第三象限');
    }
    function eq(a, b, c) {
      var parts = [];
      if (a !== 0) parts.push((a < 0 ? '-' : '') + (Math.abs(a) === 1 ? '' : r(Math.abs(a))) + 'x');
      if (b !== 0) {
        var t = (Math.abs(b) === 1 ? '' : r(Math.abs(b))) + 'y';
        parts.push(parts.length ? ((b < 0 ? '- ' : '+ ') + t) : ((b < 0 ? '-' : '') + t));
      }
      if (!parts.length) return '0 = ' + r(c);
      return parts.join(' ') + ' = ' + r(c);
    }
    function calc1() {
      var x1 = num('m7x1'), y1 = num('m7y1'), x2 = num('m7x2'), y2 = num('m7y2');
      var d = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
      var h = [];
      h.push('A(' + x1 + ', ' + y1 + ')：' + quad(x1, y1) + '；到 x 軸距離 ' + Math.abs(y1) + '，到 y 軸距離 ' + Math.abs(x1) + '，到原點 ' + r(Math.sqrt(x1 * x1 + y1 * y1)));
      h.push('B(' + x2 + ', ' + y2 + ')：' + quad(x2, y2) + '；到 x 軸距離 ' + Math.abs(y2) + '，到 y 軸距離 ' + Math.abs(x2) + '，到原點 ' + r(Math.sqrt(x2 * x2 + y2 * y2)));
      h.push('AB 距離 = ' + r(d) + '（平方 = ' + r(d * d) + '）');
      h.push('AB 中點 = (' + r((x1 + x2) / 2) + ', ' + r((y1 + y2) / 2) + ')');
      if (x1 === x2 && y1 === y2) {
        h.push('兩點重合，無法決定直線。');
      } else {
        var a = y2 - y1, b = x1 - x2, c = a * x1 + b * y1;
        h.push('斜率 = ' + (x1 === x2 ? '不存在（鉛直線）' : r((y2 - y1) / (x2 - x1))));
        h.push('直線方程式：' + eq(a, b, c));
        h.push('x 截距：' + (a !== 0 ? r(c / a) : '無（水平線）') + '；y 截距：' + (b !== 0 ? r(c / b) : '無（鉛直線）'));
      }
      $('m7out1').innerHTML = h.map(function (t) { return '<div>• ' + t + '</div>'; }).join('');
    }
    ['m7x1', 'm7y1', 'm7x2', 'm7y2'].forEach(function (id) { $(id).addEventListener('input', calc1); });
    calc1();

    function X(x) { return 150 + 15 * x; }
    function Y(y) { return 150 - 15 * y; }
    function lineSvg(a, b, c, col) {
      if (a === 0 && b === 0) return '';
      var p1, p2;
      if (b !== 0) { p1 = [-12, (c - a * -12) / b]; p2 = [12, (c - a * 12) / b]; }
      else { p1 = [c / a, -12]; p2 = [c / a, 12]; }
      return '<line x1="' + X(p1[0]) + '" y1="' + Y(p1[1]) + '" x2="' + X(p2[0]) + '" y2="' + Y(p2[1]) + '" stroke="' + col + '" stroke-width="2"/>';
    }
    function calc2() {
      var a1 = num('m7a1'), b1 = num('m7b1'), c1 = num('m7c1'), a2 = num('m7a2'), b2 = num('m7b2'), c2 = num('m7c2');
      var s = '<svg viewBox="0 0 300 300" width="300" height="300" style="max-width:100%;border:1px solid #cbd5e1">';
      for (var i = -10; i <= 10; i++) {
        s += '<line x1="' + X(i) + '" y1="0" x2="' + X(i) + '" y2="300" stroke="#e2e8f0"/><line x1="0" y1="' + Y(i) + '" x2="300" y2="' + Y(i) + '" stroke="#e2e8f0"/>';
      }
      s += '<line x1="0" y1="150" x2="300" y2="150" stroke="currentColor"/><line x1="150" y1="0" x2="150" y2="300" stroke="currentColor"/>';
      s += lineSvg(a1, b1, c1, '#2563eb') + lineSvg(a2, b2, c2, '#dc2626');
      var D = a1 * b2 - a2 * b1, msg = [];
      var eps = 1e-9;
      msg.push('<span style="color:#2563eb">L₁：' + eq(a1, b1, c1) + '</span>');
      msg.push('<span style="color:#dc2626">L₂：' + eq(a2, b2, c2) + '</span>');
      if ((a1 === 0 && b1 === 0) || (a2 === 0 && b2 === 0)) {
        msg.push('有一式的 x、y 係數皆為 0，不是二元一次方程式。');
      } else if (Math.abs(D) > eps) {
        var x = (c1 * b2 - c2 * b1) / D, y = (a1 * c2 - a2 * c1) / D;
        s += '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="4" fill="#16a34a"/>';
        msg.push('兩直線<b>相交於一點</b>：唯一解 (x, y) = (' + r(x) + ', ' + r(y) + ')（' + quad(r(x), r(y)) + '）');
        var dot = a1 * a2 + b1 * b2;
        if (Math.abs(dot) < eps) msg.push('兩直線互相垂直。');
      } else if (Math.abs(a1 * c2 - a2 * c1) < eps && Math.abs(b1 * c2 - b2 * c1) < eps) {
        msg.push('兩直線<b>重合</b>：無限多組解，距離 0。');
      } else {
        var k = (a1 !== 0) ? a2 / a1 : b2 / b1;
        var d = Math.abs(c1 - c2 / k) / Math.sqrt(a1 * a1 + b1 * b1);
        msg.push('兩直線<b>平行</b>：無解；兩平行線距離 = ' + r(d));
      }
      s += '</svg>';
      $('m7svg').innerHTML = s;
      $('m7out2').innerHTML = msg.map(function (t) { return '<div>• ' + t + '</div>'; }).join('');
    }
    ['m7a1', 'm7b1', 'm7c1', 'm7a2', 'm7b2', 'm7c2'].forEach(function (id) { $(id).addEventListener('input', calc2); });
    calc2();
  }

  /* ---------- questions ---------- */
  var S1 = '十分鐘即時練習・能力一：直角座標';
  var S2 = '十分鐘即時練習・能力二：函數與圖形';
  var S3 = '十分鐘即時練習・能力三：二元一次方程式圖形';
  var S4 = '基本觀念題';
  var S5 = '溫故歷屆基測試題';
  var S6 = '模擬學力基測試題';
  var S7 = '進階練習題';
  var quadOpts = ['第一象限', '第二象限', '第三象限', '第四象限'];
  var sqStem = '如圖，坐標平面有一正方形 ABCD，A、C 的坐標分別為 $(1,1)$、$(-1,-1)$。已知甲、乙兩人在 A 點第 1 次相遇後，甲自 A 點以每秒 a 公尺的速率沿正方形的邊以逆時針方向等速行走；乙自 A 點以每秒 b 公尺的速率沿正方形的邊以順時針方向等速行走。';

  var questions = [
    /* ===== 能力一 ===== */
    { id: 'math7-1', src: S1, q: `設 $r>s$ 且 $|r|=|s|$，則點 $(r+s,\\ r-s)$ 在？`, img: '',
      opts: ['第一象限', '第四象限', 'x 軸上', 'y 軸上'], ans: 3,
      exp: `$|r|=|s|$ 且 $r>s$ ⇒ $r=-s$，故 $r+s=0$（x 座標為 0），而 $r-s=2r>0$。<br>點的 x 座標為 0 ⇒ 在 <b>y 軸上</b>。答 (D)。` },
    { id: 'math7-2', src: S1, q: `如圖的坐標平面中，若 O 為原點，且每個方格的邊長為 0.5 個單位長，則 P 點的坐標該如何表示？`, img: gridP,
      opts: [`$(1,-1.75)$`, `$(2,-3.5)$`, `$(2,3.5)$`, `$(1,1.75)$`], ans: 0,
      exp: `依講義解答：P 在原點右方 4 格、下方 7 格，換算 $x=\\dfrac44=1$，$y=-\\dfrac74=-1.75$，得 $(1,-1.75)$。P 在原點右下方 ⇒ 座標為 $(+,-)$，故排除 (C)(D)。答 (A)。<br><span class="text-xs">（題目敘述「每格 0.5」與講義的格數換算不一致，圖形為依講義示意重繪，請對照原圖。）</span>` },
    { id: 'math7-3', src: S1, q: `設 $r+s=0$ 且 $rs\\ne0$，則 $(r,s)$ 在第幾象限？`, img: '',
      opts: ['一、三象限', '二、四象限', 'x 軸', 'y 軸'], ans: 1,
      exp: `$r+s=0$ ⇒ r、s 互為相反數；$rs\\ne0$ ⇒ 兩者皆非 0。故 $(r,s)=(+,-)$ 或 $(-,+)$，在<b>第四或第二象限</b>。答 (B)。` },
    { id: 'math7-4', src: S1, q: `設 P$(r,s)$ 在第二象限，且 Q$(s-t,\\ s-2t)$ 在第四象限，則 $|r-s|+|s-t|+|t-r|=$ ？`, img: '',
      opts: [`$2s-2r$`, `$2s-2t$`, `$2r-2t$`, `$0$`], ans: 0,
      exp: `P 在第二象限：$r<0,\\ s>0$。Q 在第四象限：$s-t>0,\\ s-2t<0$ ⇒ $t&lt;s<2t$ ⇒ $t>0$。<br>於是 $r-s<0$、$s-t>0$、$t-r>0$，<br>原式 $=-(r-s)+(s-t)+(t-r)=-r+s+s-t+t-r=2s-2r$。答 (A)。` },
    { id: 'math7-5', src: S1, q: `滿足 $|x+2y-3|+|2x-y-1|=0$ 之 $(x,y)$ 在第幾象限？`, img: '',
      opts: quadOpts, ans: 0,
      exp: `絕對值和為 0 ⇒ 兩項皆為 0：$\\begin{cases}x+2y=3 &(1)\\\\2x-y=1 &(2)\\end{cases}$<br>(2)×2 − (1)：$3x\\ ?$ 改用 (2)×2+(1)：$5x=5$，$x=1$，代入 (1)：$1+2y=3$，$y=1$。<br>$(1,1)$ 在<b>第一象限</b>。答 (A)。` },
    { id: 'math7-6', src: S1, q: `若 $a-b=1$，且 $ab<0$，則點 $(a,b)$ 在坐標平面上第幾象限？`, img: '',
      opts: ['一', '二', '三', '四'], ans: 3,
      exp: `$ab<0$ ⇒ a、b 異號。又 $a-b=1>0$ ⇒ $a>b$，故 $a>0,\\ b<0$。點 $(+,-)$ 在<b>第四象限</b>。答 (D)。` },

    /* ===== 能力二 ===== */
    { id: 'math7-7', src: S2, q: `筱文的母親早上某時開車從家中到外婆家，若時速為 70 公里，則下午 4 點可到外婆家；若時速 60 公里，則下午 5 點才到外婆家。請問筱文的母親是早上幾點出發的？`, img: '',
      opts: ['8 點', '9 點', '10 點', '11 點'], ans: 2,
      exp: `路程固定 ⇒ 時間與速度成反比。速度比 $70:60=7:6$，時間比 $=6:7$。<br>兩者到達時間差 1 小時，故時速 70 用 6 小時、時速 60 用 7 小時。<br>下午 4 點 = 16 點，出發時間 $16-6=10$ 點。<br>（驗算：$17-7=10$ ✓）答 (C)。` },
    { id: 'math7-8', src: S2, q: `請問下列各圖中，何者為函數圖形？`, img: imgFuncGraph,
      opts: ['(A) 斜直線', '(B) 圓', '(C) 鉛直線', '(D) 曲折線'], ans: 0,
      exp: `用垂直線檢驗：任作 x 軸的垂直線，與圖形恰交於一點才是函數圖形。(B) 圓、(D) 曲折線會交於兩點以上，(C) 鉛直線與垂直線重合（交無限多點）；只有 (A) 斜直線恰交一點。答 (A)。` },
    { id: 'math7-9', src: S2, q: `下列哪一個式子<b>不可</b>用來表示函數？`, img: '',
      opts: [`$y=5$`, `$2x-3=y$`, `$\\dfrac{x^2}{3}+\\dfrac{y^2}{4}=1$`, `$y=3x^2-1$`], ans: 2,
      exp: `(C) 化成 $y^2=-\\dfrac43x^2+4$（原式 $\\dfrac{x^2}{3}+\\dfrac{y^2}{4}=1$ ⇒ $y^2=4-\\dfrac43x^2$），即 $y=\\pm\\sqrt{4-\\frac43x^2}$，一個 x 對應兩個 y，不是函數（橢圓）。(A)(B)(D) 皆可寫成 $y=f(x)$。答 (C)。` },
    { id: 'math7-10', src: S2, q: `下列何者 y 非 x 的函數？`, img: '',
      opts: [`$y^3=x$`, `$y=100-9.8x^2$`, `$y=100-1.6y^2$`, `$y=\\pi x^2$`], ans: 2,
      exp: `(A) $y=\\sqrt[3]{x}$，每個 x 恰一個 y ✓；(B)(D) 已是 $y=f(x)$ ✓。<br>(C) $1.6y^2+y-100=0$ 沒有 x，對任何 x 皆有兩個 y 值同時成立，故 y 非 x 的函數。答 (C)。` },
    { id: 'math7-11', src: S2, q: `如表是一年 18 班部分同學身高和體重的資料表，下列何者敘述<b>錯誤</b>？<table class="text-sm border-collapse my-2"><tr><td class="border px-2">座號</td><td class="border px-2">15</td><td class="border px-2">16</td><td class="border px-2">17</td><td class="border px-2">18</td><td class="border px-2">19</td><td class="border px-2">20</td><td class="border px-2">21</td></tr><tr><td class="border px-2">體重(kg)</td><td class="border px-2">51</td><td class="border px-2">49</td><td class="border px-2">54</td><td class="border px-2">51</td><td class="border px-2">48</td><td class="border px-2">48</td><td class="border px-2">54</td></tr><tr><td class="border px-2">身高(cm)</td><td class="border px-2">149</td><td class="border px-2">152</td><td class="border px-2">160</td><td class="border px-2">153</td><td class="border px-2">160</td><td class="border px-2">152</td><td class="border px-2">156</td></tr></table>`, img: '',
      opts: ['體重是身高的函數', '體重是學號的函數', '身高是學號的函數', '體重身高不成正比亦不成反比'], ans: 0,
      exp: `身高 152 cm 對應到體重 49 與 48 kg（座號 16、20），身高 160 cm 對應到 54 與 48 kg（座號 17、19），同一個身高有兩個體重，所以<b>體重不是身高的函數</b>，(A) 敘述錯誤。<br>每個座號都有唯一體重與身高，(B)(C) 正確；(D) 也正確。答 (A)。` },

    /* ===== 能力三 ===== */
    { id: 'math7-12', src: S3, q: `坐標平面上，通過點 $(-1,1)$ 的直線方程式為何？`, img: '',
      opts: [`$3x-y+5=0$`, `$-x-4y+5=0$`, `$x-y+2=0$`, `$x+y-2=0$`], ans: 2,
      exp: `把 $(-1,1)$ 代入各式：<br>(A) $-3-1+5=1\\ne0$；(B) $1-4+5=2\\ne0$；(C) $-1-1+2=0$ ✓；(D) $-1+1-2=-2\\ne0$。答 (C)。` },
    { id: 'math7-13', src: S3, q: `$mx+y=n$ 且 $n<0,\\ m>0$，則下列哪一個選項可能是正確的圖形？`, img: imgMxy,
      opts: ['(A) 右下斜線過原點附近', '(B) 右下斜線，y 截距為正', '(C) 右上斜線，y 截距為負', '(D) 右上斜線，y 截距為正'], ans: 2,
      exp: `依講義解法：把式子整理為 $y=mx+n$，$m>0$ ⇒ 斜率為正（右上斜），$n<0$ ⇒ y 截距為負，故選 (C)。<br><span class="text-xs">註：若嚴格照 $mx+y=n$ 化為 $y=-mx+n$，斜率為 $-m$；講義解析是以 $mx-y=n$ 處理，圖形為依講義示意重繪，請對照原題。</span>` },
    { id: 'math7-14', src: S3, q: `如圖，直線 $y=ax+b$ 通過第一、三、四象限，則下列何者正確？`, img: imgIII,
      opts: [`$b-2a>0$`, `$a-b>0$`, `$b>0,\\ a<0$`, `$b<0,\\ a<0$`], ans: 1,
      exp: `直線右上斜 ⇒ $a>0$；與 y 軸交於負側 ⇒ $b<0$（x 截距 $-\\frac ba>0$）。<br>(A) $b-2a<0$ ✗；(B) $a-b>0$ ✓；(C)(D) ✗。答 (B)。` },
    { id: 'math7-15', src: S3, q: `圖中甲、乙、丙、丁四條直線，哪一個是 $x+y+1=0$ 的圖形？<br>（四條直線的圖形請參照原講義附圖）`, img: '',
      opts: ['甲', '乙', '丙', '丁'], ans: 2,
      exp: `$x+y+1=0$ ⇒ $y=-x-1$：斜率 $-1$（右下斜），x 截距 $-1$、y 截距 $-1$，圖形通過<b>第二、三、四象限</b>，且過 $(-1,0)$、$(0,-1)$。依講義答案為「丙」。答 (C)。` },
    { id: 'math7-16', src: S3, q: `公園的位置在坐標平面上的 $(2,11)$，大賣場的坐標位置在 $(4,7)$，小熏騎腳踏車走下列哪一條路線可同時經過公園和大賣場？`, img: '',
      opts: [`$y=2x+3$`, `$y=2x-3$`, `$y=-2x+15$`, `$y=-2x-15$`], ans: 2,
      exp: `設 $y=ax+b$，代入兩點：$\\begin{cases}11=2a+b\\\\7=4a+b\\end{cases}$，相減得 $-4=2a$，$a=-2$，$b=15$。<br>直線為 $y=-2x+15$。答 (C)。` },

    /* ===== 基本觀念題 ===== */
    { id: 'math7-17', src: S4, q: `如圖，圓心 O$(-4,2)$，且直徑 $\\overline{AB}$ 垂直 x 軸，半徑 10，則 B 點坐標 $=$ ？`, img: imgCircle,
      opts: [`$(-4,12)$`, `$(-4,-12)$`, `$(-4,8)$`, `$(-4,-8)$`], ans: 3,
      exp: `AB 垂直 x 軸，故 A、B 的 x 座標都是 $-4$。B 在圓心下方 10 單位：$y=2-10=-8$。B$(-4,-8)$。答 (D)。` },
    { id: 'math7-18', src: S4, q: `圓周上有 P、Q 二點，連接 $\\overline{PQ}$ 通過圓心 O 點，A$(7,4)$、B$(-5,-12)$，則 O 點坐標 $=$ ？`, img: '',
      opts: [`$(2,-4)$`, `$(1,-4)$`, `$(2,4)$`, `$(1,4)$`], ans: 1,
      exp: `依講義解法，A、B 為通過圓心的直徑兩端點，O 為其中點：<br>$O=\\left(\\dfrac{-5+7}{2},\\dfrac{-12+4}{2}\\right)=(1,-4)$。答 (B)。` },
    { id: 'math7-19', src: S4, q: `$|m+8|+|n-4|=0$，則 $(-n,\\ m)$ 必在第幾象限？`, img: '',
      opts: quadOpts.map(function (t) { return t.replace('第', '').replace('象限', ''); }), ans: 2,
      exp: `絕對值和為 0 ⇒ $m+8=0$ 且 $n-4=0$ ⇒ $m=-8,\\ n=4$。<br>$(-n,m)=(-4,-8)$，兩座標皆負，在<b>第三象限</b>。答 (C)。<br><span class="text-xs">（講義解答中的數字 m+4、n−8 為筆誤，已依題目改正。）</span>` },
    { id: 'math7-20', src: S4, q: `如圖，程立在坐標平面上畫一個正方形 PQRS，對角線 $\\overline{PR}$、$\\overline{SQ}$ 交於 O 點，且 O$(-4,-8)$，$\\overline{PQ}=14$，則 P 點坐標為何？`, img: imgSquare,
      opts: [`$(-11,-1)$`, `$(11,-1)$`, `$(-3,-1)$`, `$(3,1)$`], ans: 0,
      exp: `正方形邊長 14，中心到各邊的水平／鉛直距離為 7。P 在左上角：$x=-4-7=-11$，$y=-8+7=-1$。P$(-11,-1)$。答 (A)。` },
    { id: 'math7-21', src: S4, q: `如圖，直線 $x+y=4$、$x-y=-2$ 與 x 軸圍成三角形 PQR，請問 P、Q、R 三點的坐標為何？`, img: imgTri,
      opts: [`P$(3,1)$、Q$(0,4)$、R$(-2,0)$`, `P$(1,3)$、Q$(-4,0)$、R$(2,0)$`, `P$(-1,3)$、Q$(4,0)$、R$(2,0)$`, `P$(1,3)$、Q$(4,0)$、R$(-2,0)$`], ans: 3,
      exp: `Q 在 x 軸上且在 $x+y=4$ 上：$y=0$ ⇒ $x=4$，Q$(4,0)$。<br>R 在 x 軸上且在 $x-y=-2$ 上：$y=0$ ⇒ $x=-2$，R$(-2,0)$。<br>P 為兩直線交點：$\\begin{cases}x+y=4\\\\x-y=-2\\end{cases}$ ⇒ $x=1,\\ y=3$，P$(1,3)$。答 (D)。` },
    { id: 'math7-22', src: S4, q: `在坐標平面上，直線 $L:y=ax+b$ 通過 $(-1,-5)$、$(2,1)$ 兩點，則 L 與 x 軸的交點坐標是下列哪一個選項？`, img: '',
      opts: [`$\\left(\\dfrac23,0\\right)$`, `$\\left(0,\\dfrac23\\right)$`, `$\\left(\\dfrac32,0\\right)$`, `$\\left(0,1\\dfrac12\\right)$`], ans: 2,
      exp: `$\\begin{cases}-5=-a+b\\\\1=2a+b\\end{cases}$ ⇒ $3a=6$，$a=2$，$b=-3$，$L:y=2x-3$。<br>令 $y=0$ ⇒ $x=\\dfrac32$，交點 $\\left(\\dfrac32,0\\right)$。答 (C)。<br><span class="text-xs">（講義題目印為 $(2,3)$，但依其解答與選項，第二點應為 $(2,1)$；若用 $(2,3)$，x 截距為 $\\frac78$，不在選項中。）</span>` },
    { id: 'math7-23', src: S4, q: `設兩直線 $L:y=3x-24$，$M:ax=y+4$ 的圖形交點在 x 軸上，則 $a=$ ？`, img: '',
      opts: [`$-\\dfrac23$`, `$\\dfrac12$`, `$\\dfrac23$`, `$4$`], ans: 1,
      exp: `交點在 x 軸上 ⇒ $y=0$。由 L：$0=3x-24$，$x=8$，交點 $(8,0)$。代入 M：$8a=0+4$，$a=\\dfrac12$。答 (B)。` },
    { id: 'math7-24', src: S4, q: `$16x+8y=56$ 與兩軸所圍成的三角形面積是多少？`, img: '',
      opts: [`$\\dfrac{49}{2}$`, `$\\dfrac{2}{49}$`, `$\\dfrac{49}{4}$`, `$\\dfrac{4}{49}$`], ans: 2,
      exp: `令 $y=0$：$x=\\dfrac72$；令 $x=0$：$y=7$。<br>面積 $=\\dfrac12\\times\\dfrac72\\times7=\\dfrac{49}{4}$。答 (C)。` },
    { id: 'math7-25', src: S4, q: `華氏溫度以 y 表示，攝氏溫度以 x 表示，且 $y=\\dfrac95x+32$，則？`, img: '',
      opts: ['y 與 x 成正比', 'y 與 x 成反比', 'y 為 x 的函數', '華氏與攝氏 0 度時溫度相等'], ans: 2,
      exp: `每個 x 恰有一個 y ⇒ y 是 x 的函數。$y-32=\\dfrac95x$，是 $y-32$ 與 x 成正比，並非 y 與 x 成正比（$y/x$ 不為定值）。攝氏 0 度時華氏為 32 度，不相等。答 (C)。` },
    { id: 'math7-26', src: S4, q: `一個空水槽可裝水 200 公升，小華用一水管注水，已知 1 分鐘可注入水槽的水是 x 公升，注滿水槽需要 y 分鐘，則以 x 的函數來表示 y 可以是？`, img: '',
      opts: [`$y=200x,\\ x>0$`, `$y=\\dfrac{200}{x},\\ x\\ge0$`, `$y=\\dfrac{200}{x},\\ x>0$`, `$y=\\dfrac{200}{y},\\ y>0$`], ans: 2,
      exp: `總水量 $=$ 每分鐘水量 $\\times$ 時間：$xy=200$ ⇒ $y=\\dfrac{200}{x}$。分母不可為 0，且水量須為正，故 $x>0$。答 (C)。` },

    /* ===== 歷屆基測 ===== */
    { id: 'math7-27', src: S5 + '（95 基測一）', q: `在坐標平面上，直線 L 的方程式為 $y=-3x+a$。若 $a>0$，則 L 不通過第幾象限？`, img: '',
      opts: ['一', '二', '三', '四'], ans: 2,
      exp: `x 截距 $\\dfrac a3>0$、y 截距 $a>0$，斜率 $-3<0$（右下斜）。直線過正 x 軸與正 y 軸，因此通過第一、二、四象限，<b>不通過第三象限</b>。答 (C)。` },
    { id: 'math7-28', src: S5 + '（95 基測一）', q: `甲、乙、丙、丁、戊五人各站在不同的位置。已知乙在甲的正西方 2 公尺處，丙在甲的正東方 3 公尺處，丁在甲的正北方 6 公尺處。若戊在丙的正北方 m 公尺處，使得乙、丁、戊的位置恰在一直線上，則 $m=$ ？`, img: imgLine2,
      opts: ['9', '12', '15', '18'], ans: 2,
      exp: `以甲為原點：乙$(-2,0)$、丙$(3,0)$、丁$(0,6)$、戊$(3,m)$。<br>乙丁斜率 $\\dfrac{6-0}{0-(-2)}=3$；乙戊斜率 $\\dfrac{m-0}{3-(-2)}=\\dfrac m5$。<br>三點共線 ⇒ $\\dfrac m5=3$，$m=15$。答 (C)。` },
    { id: 'math7-29', src: S5 + '（95 基測二）', q: `如圖，在坐標平面上，小明從 A$(0,-8)$ 出發，每天皆向右走 1 單位、向上走 3 單位。第一天由 A 點走到 A₁ 點，第二天由 A₁ 走到 A₂ …。求小明第九天會到達下列哪一點？`, img: imgStairs,
      opts: [`$(8,16)$`, `$(8,19)$`, `$(9,16)$`, `$(9,19)$`], ans: 3,
      exp: `第九天後共走 9 次：$x=0+1\\times9=9$，$y=-8+3\\times9=19$。到達 $(9,19)$。答 (D)。` },
    { id: 'math7-30', src: S5 + '（95 基測二）', q: sqStem + `<br>若 $a=7b$，則甲、乙第 2 次相遇在何處？`, img: imgSq2,
      opts: [`$(1,0)$`, `$(1,1)$`, `$(0,1)$`, `$(-1,1)$`], ans: 0,
      exp: `正方形邊長 2，周長 8。兩人反向而行，相遇時合走一圈 8。$a=7b$：乙走 $\\dfrac{1}{8}\\times8=1$，甲走 7。<br>乙順時針從 A$(1,1)$ 往下走 1 單位到 $(1,0)$；甲逆時針走 7：A→B→C→D 共 6，再往上 1 到 $(1,0)$ ✓。<br>第 2 次相遇在 $\\overline{AD}$ 與 x 軸的交點 $(1,0)$。答 (A)。` },
    { id: 'math7-31', src: S5 + '（95 基測二）', q: sqStem + `<br>若 $a\\ne7b$，且甲、乙第 2 次相遇在 D 點，則此兩人第 91 次相遇在何處？`, img: imgSq2,
      opts: ['A 點', 'B 點', 'C 點', 'D 點'], ans: 2,
      exp: `乙順時針 A→D 走 2，甲逆時針 A→B→C→D 走 6，所以 $a=3b$：每次相遇乙走 $\\dfrac14\\times8=2$ 單位。<br>相遇位置依序為 A、D、C、B、A、D、C、B…（每 4 次一循環）。<br>第 91 次：$91\\div4=22\\ldots3$，餘 3 對應 C（餘 1→A，餘 2→D，餘 3→C，餘 0→B）。答 (C)。` },
    { id: 'math7-32', src: S5 + '（94 基測一）', q: `將兩兄妹的年齡分別以 y、x 表示。若在 2004 年時，兄妹兩人的年齡分別為 16 歲、8 歲，則下列哪一個圖形為兩人年齡的關係圖？`, img: imgAge,
      opts: ['(A) 右下斜、過 (0,16) 與 (8,0)', '(B) 很陡的右上斜、從原點出發', '(C) 右上斜、斜率 1，從 (0,8) 到 (8,16)', '(D) 右下彎曲'], ans: 2,
      exp: `兩人年齡差固定：$16-8=8$ ⇒ $y-x=8$，即 $y=x+8$。<br>當 $x=0$，$y=8$；當 $x=8$，$y=16$。圖形是通過 $(0,8)$、$(8,16)$ 的右上斜直線（斜率 1）。答 (C)。` },
    { id: 'math7-33', src: S5 + '（94 基測二）', q: `哥哥與弟弟各有數張紀念卡。已知弟弟給哥哥 10 張後，哥哥的張數就是弟弟的 2 倍；若哥哥給弟弟 10 張，兩人的張數就一樣多。設哥哥的張數為 x 張，弟弟的張數為 y 張，依題意下列列式何者正確？`, img: '',
      opts: [`$\\begin{cases}2(y-10)=x\\\\y=x-10\\end{cases}$`, `$\\begin{cases}y-10=2x\\\\y=x-10\\end{cases}$`, `$\\begin{cases}y-10=2x\\\\x-10=y+10\\end{cases}$`, `$\\begin{cases}2(y-10)=x+10\\\\x-10=y+10\\end{cases}$`], ans: 3,
      exp: `弟弟給哥哥 10 張：哥哥 $x+10$、弟弟 $y-10$，且 $x+10=2(y-10)$。<br>哥哥給弟弟 10 張：哥哥 $x-10$、弟弟 $y+10$，且 $x-10=y+10$。<br>與 (D) 相符。答 (D)。` },
    { id: 'math7-34', src: S5 + '（94 基測二）', q: `若 $\\dfrac{3x-2y}{6}+\\dfrac{2x-4y}{3}-\\dfrac{x-2y}{2}=10^5$，則 $x-y=$ ？`, img: '',
      opts: [`$0$`, `$1$`, `$10^5$`, `$1.5\\times10^5$`], ans: 3,
      exp: `各項同乘 6：$(3x-2y)+2(2x-4y)-3(x-2y)=6\\times10^5$。<br>左式 $=3x-2y+4x-8y-3x+6y=4x-4y=4(x-y)$。<br>$4(x-y)=6\\times10^5$ ⇒ $x-y=1.5\\times10^5$。答 (D)。` },
    { id: 'math7-35', src: S5 + '（93 基測一）', q: `如圖為一平面圖。若以學校為原點作一坐標平面，其中學校到游泳池的方向為 x 軸的正向，學校到新生大樓的方向為 y 軸的負向，則圖書館在此平面的第幾象限？`, img: imgMap,
      opts: ['一', '二', '三', '四'], ans: 0,
      exp: `x 軸正向朝游泳池；y 軸負向朝新生大樓，所以 y 軸正向與新生大樓相反。圖書館位在學校的游泳池一側（x 為正），且在新生大樓的相反側（y 為正）⇒ 座標 $(+,+)$，在<b>第一象限</b>。答 (A)。<br><span class="text-xs">（圖形為依講義示意重繪。）</span>` },
    { id: 'math7-36', src: S5 + '（93 基測二）', q: `如圖，直線 $L_1$、$L_2$、$L_3$ 分別為方程式 $y=x+a$、$y=-x+b$、$y=c$ 的圖形，下列有關 a、b、c 大小關係的敘述何者正確？`, img: imgL3,
      opts: [`$a>b>c$`, `$b>a>c$`, `$b>c>a$`, `$a>c>b$`], ans: 0,
      exp: `$L_1$ 與 $L_2$ 的交點 $(x_1,y_1)$ 在第二象限，$x_1<0$；由 $x+a=-x+b$ 得 $x_1=\\dfrac{b-a}{2}<0$ ⇒ $a>b$。<br>$L_2$ 與 $L_3$ 的交點 $(x_2,y_2)$ 在第一象限，$x_2>0$；由 $-x+b=c$ 得 $x_2=b-c>0$ ⇒ $b>c$。<br>故 $a>b>c$。答 (A)。` },
    { id: 'math7-37', src: S5 + '（92 基測二）', q: `在坐標平面上，$y=2x^2-8$ 的圖形經由下列哪一種方式移動後，可得到 $y=2(x-5)^2+12$ 的圖形？`, img: '',
      opts: ['先向左移 5 單位，再向上移 20 單位', '先向右移 5 單位，再向上移 20 單位', '先向下移 5 單位，再向右移 20 單位', '先向上移 5 單位，再向左移 20 單位'], ans: 1,
      exp: `$y=2x^2-8$ 以 $x-5$ 取代 x ⇒ 向右平移 5 單位：$y=2(x-5)^2-8$；再把 $-8$ 變成 $+12$ ⇒ 向上平移 $12-(-8)=20$ 單位。答 (B)。` },

    /* ===== 模擬學力基測 ===== */
    { id: 'math7-38', src: S6, q: `坐標平面上畫出函數 $y=\\dfrac{500}{x+5}$ 的圖形，則 x 為何值時沒有對應的點？`, img: '',
      opts: ['0', '−4', '−5', '5'], ans: 2,
      exp: `分母不可為 0：$x+5=0$ ⇒ $x=-5$ 時無對應的 y 值。答 (C)。` },
    { id: 'math7-39', src: S6, q: `已知臺南、臺中兩地相距 180 公里，一華由臺南開車到臺中時速 x 公里，回程時速 y 公里，且來回的平均時速為 96 公里，請以 x 的函數來表示 y，$y=$ ？`, img: '',
      opts: [`$y=\\dfrac{24x}{x+24}$`, `$y=\\dfrac{24x}{x-24},\\ x\\ne24$`, `$y=\\dfrac{48x}{x+48}$`, `$y=\\dfrac{48x}{x-48},\\ x\\ne48$`], ans: 3,
      exp: `平均速率 $=\\dfrac{\\text{總路程}}{\\text{總時間}}$：$\\dfrac{180+180}{\\frac{180}{x}+\\frac{180}{y}}=96$ ⇒ $360=96\\left(\\dfrac{180}{x}+\\dfrac{180}{y}\\right)$。<br>化簡 $2=96\\left(\\dfrac1x+\\dfrac1y\\right)$ ⇒ $\\dfrac1x+\\dfrac1y=\\dfrac1{48}$。<br>$\\dfrac1y=\\dfrac1{48}-\\dfrac1x=\\dfrac{x-48}{48x}$ ⇒ $y=\\dfrac{48x}{x-48}$，$x\\ne48$。答 (D)。` },
    { id: 'math7-40', src: S6, q: `甲：$y=\\dfrac{500}{x}$，乙：$3x-9y=0$，丙：$y=x$，丁：$y=2x^2$，戊：$y=3x+1$。上述五個函數中，函數圖形通過原點的有幾個？`, img: '',
      opts: ['1', '2', '3', '4'], ans: 2,
      exp: `代入 $(0,0)$：甲 $x=0$ 無定義 ✗；乙 $0-0=0$ ✓；丙 $0=0$ ✓；丁 $0=0$ ✓；戊 $0\\ne1$ ✗。共 3 個（乙、丙、丁）。答 (C)。` },
    { id: 'math7-41', src: S6, q: `何者是 $y=-2x+8$ 的圖形？`, img: imgM2x8,
      opts: ['(A) 右下斜，y 截距為負', '(B) 右上斜，y 截距為正', '(C) 右下斜且較陡，y 截距為正', '(D) 右上斜，過原點附近'], ans: 2,
      exp: `列表：$x=0$ 時 $y=8$；$y=0$ 時 $x=4$。直線過 $(0,8)$、$(4,0)$：斜率 $-2<0$（右下斜且較陡），y 截距為正、x 截距為正。答 (C)。<br><span class="text-xs">（選項圖形為依講義示意重繪。）</span>` },
    { id: 'math7-42', src: S6, q: `根據自然課本所提到的溫度變化，由地面算起，每升高 100 公尺，氣溫下降 0.6℃，若目前地面上的溫度是 26℃，海拔 x 公尺的高山上是 y℃。請根據題意寫出 y 與 x 的關係並求出在海拔 3000 公尺的高山上氣溫多少℃？`, img: '',
      opts: [`$y=26+0.006x$，18℃`, `$y=26-0.006x$，8℃`, `$y=26+0.06x$，18℃`, `$y=26-0.06x$，8℃`], ans: 1,
      exp: `每公尺下降 $\\dfrac{0.6}{100}=0.006$℃，所以 $y=26-0.006x$。<br>$x=3000$：$y=26-0.006\\times3000=26-18=8$℃。答 (B)。` },
    { id: 'math7-43', src: S6, q: `請問下列哪一個是 $y=-2x+4$ 與 $y=5x-15$ 兩函數圖形的交點，並請問其位於第幾象限？`, img: '',
      opts: [`$\\left(\\dfrac{19}{7},\\dfrac{10}{7}\\right)$，第一象限`, `$\\left(-\\dfrac{19}{7},\\dfrac{10}{7}\\right)$，第二象限`, `$\\left(-\\dfrac{19}{7},-\\dfrac{10}{7}\\right)$，第三象限`, `$\\left(\\dfrac{19}{7},-\\dfrac{10}{7}\\right)$，第四象限`], ans: 3,
      exp: `令 $-2x+4=5x-15$ ⇒ $7x=19$，$x=\\dfrac{19}{7}$。<br>$y=5\\times\\dfrac{19}{7}-15=\\dfrac{95-105}{7}=-\\dfrac{10}{7}$。<br>交點 $\\left(\\dfrac{19}{7},-\\dfrac{10}{7}\\right)$，$(+,-)$ 在第四象限。答 (D)。` },
    { id: 'math7-44', src: S6, q: `直角座標平面上有三條直線 $L_1:y=2x-4$，$L_2:x=3$，$L_3:ax+2y=16$ 有共同的交點，則 $a=$ ？`, img: '',
      opts: ['2', '−2', '4', '−4'], ans: 2,
      exp: `$L_1$、$L_2$ 交點：$x=3$，$y=2\\times3-4=2$，交點 $(3,2)$。<br>$L_3$ 也通過 $(3,2)$：$3a+2\\times2=16$ ⇒ $3a=12$，$a=4$。答 (C)。` },
    { id: 'math7-45', src: S6, q: `假設 $\\begin{cases}(m-3)x-3y=8\\\\4x+(n-1)y=16\\end{cases}$ 兩直線方程式圖形重合，請問 $m-n=$ ？`, img: '',
      opts: ['10', '−10', '5', '−5'], ans: 0,
      exp: `兩直線重合 ⇒ 對應係數成比例：$\\dfrac{m-3}{4}=\\dfrac{-3}{n-1}=\\dfrac{8}{16}=\\dfrac12$。<br>$\\dfrac{m-3}{4}=\\dfrac12$ ⇒ $m=5$；$\\dfrac{-3}{n-1}=\\dfrac12$ ⇒ $n-1=-6$，$n=-5$。<br>$m-n=5-(-5)=10$。答 (A)。` },
    { id: 'math7-46', src: S6, q: `有兩點 P$(1,-6)$、Q$(3,4)$，請問 $\\overline{PQ}$ 的垂直平分線之方程式為何？`, img: '',
      opts: [`$3x+y-9=0$`, `$4x-y+8=0$`, `$3x+2y-7=0$`, `$x+5y+3=0$`], ans: 3,
      exp: `中點 $M=\\left(\\dfrac{1+3}{2},\\dfrac{-6+4}{2}\\right)=(2,-1)$。<br>$\\overline{PQ}$ 斜率 $=\\dfrac{4-(-6)}{3-1}=5$，垂直線斜率 $-\\dfrac15$。<br>垂直平分線：$y+1=-\\dfrac15(x-2)$ ⇒ $5y+5=-x+2$ ⇒ $x+5y+3=0$。答 (D)。<br><span class="text-xs">（講義把中點 y 座標誤寫為 1，後續式子實際用 $-1$，已修正。）</span>` },
    { id: 'math7-47', src: S6, q: `有一點 P$(2,1)$ 到直線 $4x-3y+5=0$ 的距離為多少？`, img: '',
      opts: ['1', '2', '3', '4'], ans: 1,
      exp: `$d=\\dfrac{|4\\times2-3\\times1+5|}{\\sqrt{4^2+3^2}}=\\dfrac{|10|}{5}=2$。答 (B)。` },

    /* ===== 進階練習題 ===== */
    { id: 'math7-48', src: S7, q: `已知一平行四邊形之三頂點座標為 $(2,4)$、$(-2,3)$、$(4,5)$，請問其第四點座標<b>不為</b>下列何者？`, img: '',
      opts: [`$(-4,2)$`, `$(0,4)$`, `$(8,6)$`, `$(6,8)$`], ans: 3,
      exp: `第四點 $(a,b)$ 有三種配對（對角頂點的座標和相等）：<br>(1) 與 $(4,5)$ 為對角：$2+(-2)=4+a$、$4+3=5+b$ ⇒ $(a,b)=(-4,2)$。<br>(2) 與 $(2,4)$ 為對角：$-2+4=2+a$、$3+5=4+b$ ⇒ $(0,4)$。<br>(3) 與 $(-2,3)$ 為對角：$2+4=-2+a$、$4+5=3+b$ ⇒ $(8,6)$。<br>$(6,8)$ 不在其中。答 (D)。` },
    { id: 'math7-49', src: S7, q: `喜樂國中第二次段考數學成績低落，史老師利用線型函數 $y=ax+b$ 來提高全班的數學成績，方法是原本考 x 分調整後分數為 y 分。小樂原本考 85 分，提高後變成 100 分；大宏原本考 51 分，提高後成為 64 分。請問詩涵提高後分數是 46 分，詩涵原本考幾分？`, img: '',
      opts: ['32', '33', '34', '35'], ans: 2,
      exp: `$\\begin{cases}85a+b=100\\\\51a+b=64\\end{cases}$，相減：$34a=36$，$a=\\dfrac{18}{17}$，代入得 $90+b=100$，$b=10$。<br>$y=\\dfrac{18}{17}x+10$。令 $y=46$：$\\dfrac{18}{17}x=36$ ⇒ $x=36\\times\\dfrac{17}{18}=34$ 分。答 (C)。` },
    { id: 'math7-50', src: S7, q: `下列何者<b>非</b>線型函數的圖形？`, img: imgLinear,
      opts: ['(A) 鉛直線', '(B) 水平線', '(C) 右上斜線', '(D) 右下斜線'], ans: 0,
      exp: `鉛直線 $x=k$ 與垂直線重合，一個 x 對應無限多個 y，不是函數圖形。水平線 $y=c$、斜直線 $y=ax+b$ 都是線型函數。答 (A)。` },
    { id: 'math7-51', src: S7, q: `在同一坐標平面上，有兩函數 $y=-6x+8$ 與 $y=-6x+4$，請問此兩直線方程式有何關係？`, img: '',
      opts: ['平行', '垂直', '相交於一點', '相交於二點'], ans: 0,
      exp: `兩直線斜率同為 $-6$，y 截距分別為 8 與 4（不同），所以<b>平行</b>（無交點）。答 (A)。` },
    { id: 'math7-52', src: S7, q: `函數 $y=nx+m$ 的圖形通過第二、三、四象限，則？`, img: '',
      opts: [`$m>0,\\ n>0$`, `$m>0,\\ n<0$`, `$m<0,\\ n>0$`, `$m<0,\\ n<0$`], ans: 3,
      exp: `y 截距 $m$：圖形過第三、四象限，與 y 軸交於負側 ⇒ $m<0$。<br>x 截距 $-\\dfrac mn$：圖形過第二、三、四象限，x 截距在負側 ⇒ $-\\dfrac mn<0$，由 $m<0$ 得 $n<0$（亦即右下斜）。答 (D)。` },
    { id: 'math7-53', src: S7, q: `函數 $y=-2x-4$，$y=-3x+2$ 交於 P$(a,b)$，試求兩函數圖形與 x 軸所圍成封閉區域的面積為何？（平方單位）`, img: '',
      opts: [`$\\dfrac{32}{3}$`, `$\\dfrac{64}{3}$`, `$\\dfrac{32}{5}$`, `$\\dfrac{64}{5}$`], ans: 1,
      exp: `交點：$-2x-4=-3x+2$ ⇒ $x=6$，$y=-2\\times6-4=-16$，P$(6,-16)$。<br>$y=-2x-4$ 的 x 截距為 $-2$；$y=-3x+2$ 的 x 截距為 $\\dfrac23$。<br>三角形底 $=\\dfrac23-(-2)=\\dfrac83$，高 $=|-16|=16$。<br>面積 $=\\dfrac12\\times\\dfrac83\\times16=\\dfrac{64}{3}$。答 (B)。` },
    { id: 'math7-54', src: S7, q: `$y=\\dfrac{8}{x^2+5}$，$x^2+5$ 與何者成反比，函數圖形是否通過 $\\left(5,\\dfrac{4}{15}\\right)$？`, img: '',
      opts: ['8，是', '8，不是', 'y，是', 'y，不是'], ans: 2,
      exp: `$y(x^2+5)=8$（定值）⇒ $y$ 與 $x^2+5$ 成反比（$x^2+5$ 與 y 成反比）。<br>代入 $x=5$：$y=\\dfrac{8}{25+5}=\\dfrac{8}{30}=\\dfrac4{15}$ ✓，圖形通過該點。答 (C)。` },
    { id: 'math7-55', src: S7, q: `在直角座標平面上與原點相距 $\\sqrt{13}$ 單位，且其座標為整數的點共有多少個？`, img: '',
      opts: ['6', '8', '10', '無限多個點'], ans: 1,
      exp: `距離原點 $\\sqrt{13}$ ⇒ $x^2+y^2=13$。整數解：$13=2^2+3^2=3^2+2^2$。<br>$(\\pm2,\\pm3)$ 有 4 個，$(\\pm3,\\pm2)$ 有 4 個，共 $4+4=8$ 個。答 (B)。` },
    { id: 'math7-56', src: S7, q: `從原點作直線 $2x-y+1=0$ 的垂直線，則兩直線之交點座標為何？`, img: '',
      opts: [`$\\left(\\dfrac12,2\\right)$`, `$(1,-1)$`, `$\\left(-\\dfrac25,\\dfrac15\\right)$`, `$\\left(-\\dfrac23,\\dfrac13\\right)$`], ans: 2,
      exp: `垂直線設為 $x+2y+k=0$，過原點得 $k=0$，即 $x+2y=0$。<br>與 $y=2x+1$ 聯立：$x+2(2x+1)=0$ ⇒ $5x=-2$，$x=-\\dfrac25$，$y=2\\times\\left(-\\dfrac25\\right)+1=\\dfrac15$。<br>交點 $\\left(-\\dfrac25,\\dfrac15\\right)$。答 (C)。` },
    { id: 'math7-57', src: S7, q: `假設 A$(a,\\ a+18)$、B$(-2,6)$、C$(7,5)$ 三點共線，請問 a 值為何？`, img: '',
      opts: ['9', '−9', '11', '−11'], ans: 3,
      exp: `三點共線 ⇒ 任兩點間斜率相同：$\\dfrac{6-5}{-2-7}=\\dfrac{(a+18)-5}{a-7}$。<br>$-\\dfrac19=\\dfrac{a+13}{a-7}$ ⇒ $-(a-7)=9(a+13)$ ⇒ $-a+7=9a+117$ ⇒ $10a=-110$，$a=-11$。<br>驗算：A$(-11,7)$，AC 斜率 $\\dfrac{5-7}{7+11}=-\\dfrac19$ ✓。答 (D)。` }
  ];

  return { notes: notes, traps: traps, lab: lab, labInit: labInit, questions: questions };
})();