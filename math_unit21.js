window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';
var TC = 'border border-slate-300 dark:border-slate-600 p-2 align-top';

/* 小型拋物線繪圖輔助：y = a(x-p)^2 + q ；o = {s:每單位像素, oy:原點y像素, extra:額外SVG, dash:true 畫對稱軸} */
function PS(a, p, q, o) {
  o = o || {};
  var W = 170, H = 130, ox = 85, oy = (o.oy === undefined ? 75 : o.oy), s = (o.s || 14), pts = [];
  for (var i = -70; i <= 70; i++) {
    var x = i / 10, y = a * (x - p) * (x - p) + q;
    var X = ox + x * s, Y = oy - y * s;
    if (Y > 3 && Y < H - 3 && X > 3 && X < W - 3) pts.push(X.toFixed(1) + ',' + Y.toFixed(1));
  }
  var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="170" height="130" xmlns="http://www.w3.org/2000/svg" style="color:#64748b">';
  svg += '<line x1="4" y1="' + oy + '" x2="' + (W - 4) + '" y2="' + oy + '" stroke="currentColor" stroke-width="1"/>';
  svg += '<line x1="' + ox + '" y1="4" x2="' + ox + '" y2="' + (H - 4) + '" stroke="currentColor" stroke-width="1"/>';
  svg += '<text x="' + (W - 12) + '" y="' + (oy + 12) + '" font-size="10" fill="currentColor">x</text>';
  svg += '<text x="' + (ox + 4) + '" y="12" font-size="10" fill="currentColor">y</text>';
  svg += '<text x="' + (ox - 10) + '" y="' + (oy + 11) + '" font-size="10" fill="currentColor">O</text>';
  if (o.dash) svg += '<line x1="' + (ox + p * s) + '" y1="4" x2="' + (ox + p * s) + '" y2="' + (H - 4) + '" stroke="#f59e0b" stroke-dasharray="4 3"/>';
  svg += '<polyline fill="none" stroke="#2563eb" stroke-width="2" points="' + pts.join(' ') + '"/>';
  svg += (o.extra || '') + '</svg>';
  return svg;
}

window.MATH_DATA.math21 = {
  notes: `
<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">📌 能力指標</h3>
  <ul class="list-disc pl-5 space-y-1">
    <li>（A-4-06）能以具體情境來理解二次函數的意義。</li>
    <li>（A-4-06）能理解二次函數的樣式並繪出其圖形。</li>
    <li>（A-4-06）能利用配方法繪出二次函數的圖形。</li>
    <li>（A-4-06）能計算二次函數的最大值與最小值。</li>
    <li>（A-4-06）能應用二次函數最大值與最小值的簡單性質。</li>
    <li>（A-4-06、A-4-07）能理解二次函數的圖形與拋物線的概念。</li>
    <li>（A-4-07）能理解拋物線的線對稱性質。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力一：二次函數的圖形</h3>
  <p class="mb-2"><b>一、二次函數的圖形</b></p>
  <p class="mb-2">型如 $y=ax^2+bx+c\\ (a\\neq 0)$ 的函數稱為<span class="cloze">二次函數</span>，其函數圖形為<span class="cloze">拋物線</span>。</p>
  <p class="font-bold mt-3 mb-2">二、二次函數各種圖形變化之歸納</p>
  <p class="mb-2">標準式：$y=ax^2+bx+c\\ (a\\neq 0)$</p>

  <table class="w-full text-sm border-collapse mb-3">
    <tr><td class="${TC}" colspan="2"><b>類型一：</b>$y=ax^2\\ (b=c=0)$，頂點在<span class="cloze">原點</span>，對稱軸為<span class="cloze">y 軸</span>。</td></tr>
    <tr>
      <td class="${TC}">① 當 $a>0$ 時，拋物線<span class="cloze">開口向上</span>，$a$ 值愈大，開口愈小。<br>${PS(1, 0, 0, {dash: true})}</td>
      <td class="${TC}">② 當 $a<0$ 時，拋物線<span class="cloze">開口向下</span>，$|a|$ 值愈大，開口愈小。（原講義誤植為 $a>0$）<br>${PS(-1, 0, 0, {dash: true})}</td>
    </tr>
    <tr><td class="${TC}" colspan="2"><b>類型二：</b>$y=ax^2+c\\ (b=0)$，頂點為 $(0,c)$，對稱軸為<span class="cloze">y 軸</span>；圖形是將 $y=ax^2$ 的圖形在 y 軸上移動 $c$ 個單位（$c>0$ 向上、$c<0$ 向下）。</td></tr>
    <tr>
      <td class="${TC}">① 當 $a>0$ 時，開口向上。<br>${PS(1, 0, 2, {dash: true})}</td>
      <td class="${TC}">② 當 $a<0$ 時，開口向下。<br>${PS(-1, 0, 2, {dash: true})}</td>
    </tr>
    <tr><td class="${TC}" colspan="2"><b>類型三：</b>將 $y=ax^2+bx+c$ 利用<span class="cloze">配方法</span>化為 $y=a(x-p)^2+q$。<br>
      ① 頂點座標為 $(p,q)$；② 對稱軸為 $x-p=0$（即 $x=p$）；<br>
      ③ 圖形係將 $y=ax^2$ 的圖形：在 y 軸方向上下移動 $q$ 個單位；在 x 軸方向左右移動 $p$ 個單位（$p>0$ 向右、$p<0$ 向左）。</td></tr>
    <tr>
      <td class="${TC}">① 當 $a>0$ 時，開口向上。<br>${PS(1, 2, -1, {dash: true})}</td>
      <td class="${TC}">② 當 $a<0$ 時，開口向下。<br>${PS(-1, -2, 3, {dash: true})}</td>
    </tr>
  </table>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">【二次函數的圖形】講解一與練習一</h3>
  <p class="font-bold">講解一</p>
  <p>（1）頂點為原點，對稱軸為 y 軸，且通過點 $(1,5)$，求此二次函數。</p>
  <p class="pl-4 mb-2">設 $y=ax^2$，代入 $(1,5)$：$5=a\\times 1^2\\Rightarrow a=5$，所以 $y=<span class="cloze">5x^2</span>$。</p>
  <p>（2）已知 $A(0,-5)$、$B(1,-8)$、$C(4,-5)$ 在二次函數圖形上，求頂點座標及與 x、y 軸的交點。</p>
  <p class="pl-4">設 $y=ax^2+bx+c$，代入三點得 $c=-5$、$a+b=-3$、$4a+b=0$，故 $a=1,\\ b=-4,\\ c=-5$，$y=x^2-4x-5$。<br>
  配方：$y=(x-2)^2-9$，頂點 $(<span class="cloze">2,-9</span>)$。<br>
  與 x 軸交點：令 $y=0$，$x^2-4x-5=(x+1)(x-5)=0$，$x=5$ 或 $-1$，交點 $(5,0)$、$(-1,0)$。<br>
  與 y 軸交點：令 $x=0$，$y=-5$，交點 $(0,-5)$。</p>
  <p class="font-bold mt-3">練習一</p>
  <p>（1）二次函數圖形通過 $(0,3)$、$(1,4)$，且對稱於 y 軸，求此二次函數。</p>
  <p class="pl-4 mb-2">對稱於 y 軸 $\\Rightarrow$ 設 $y=ax^2+b$。代入：$3=b$，$4=a+b$，得 $a=1,\\ b=3$，$y=<span class="cloze">x^2+3</span>$。</p>
  <p>（2）如圖，拋物線頂點在原點、以 y 軸為對稱軸，與直線 $L$ 交於 $A(-2,3)$、$C$ 兩點，且 $L$ 交 x 軸於 $B(4,0)$，求 $C$ 點座標。</p>
  <p class="pl-4">設拋物線 $y=ax^2$，代入 $A(-2,3)$：$3=4a\\Rightarrow a=\\frac{3}{4}$，$y=\\frac{3}{4}x^2$。<br>
  設直線 $y=mx+n$，代入 $(-2,3)$、$(4,0)$：$m=-\\frac{1}{2},\\ n=2$，$y=-\\frac{1}{2}x+2$。<br>
  聯立：$\\frac{3}{4}x^2=-\\frac{1}{2}x+2\\Rightarrow 3x^2+2x-8=0\\Rightarrow(3x-4)(x+2)=0$，$x=\\frac{4}{3}$ 或 $-2$（$-2$ 為 $A$ 點，不合）。<br>
  代入得 $y=\\frac{4}{3}$，所以 $C\\left(\\frac{4}{3},\\frac{4}{3}\\right)$。（原題文字誤寫 $A(2,-3)$，依圖與解答為 $A(-2,3)$）</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">【二次函數圖形的移動】講解二與練習二</h3>
  <p class="font-bold">講解二</p>
  <p>（1）將 $y=x^2+3x$ 的圖形向右平移 2 個單位，求新函數。</p>
  <p class="pl-4 mb-2">$y=\\left(x+\\frac{3}{2}\\right)^2-\\frac{9}{4}$，頂點 $\\left(-\\frac{3}{2},-\\frac{9}{4}\\right)$，右移 2 後頂點 $\\left(\\frac{1}{2},-\\frac{9}{4}\\right)$。<br>
  新函數 $y=\\left(x-\\frac{1}{2}\\right)^2-\\frac{9}{4}=<span class="cloze">x^2-x-2</span>$。</p>
  <p>（2）將 $y=-2x^2+4x+3$ 的圖形向左平移 3 個單位，再向下平移 2 個單位，求新函數。</p>
  <p class="pl-4 mb-2">$y=-2(x-1)^2+5$，頂點 $(1,5)\\to(1-3,\\ 5-2)=(-2,3)$。<br>
  新函數 $y=-2(x+2)^2+3=<span class="cloze">-2x^2-8x-5</span>$。</p>
  <p class="font-bold mt-3">練習二</p>
  <p>（1）有一拋物線通過 $(2,-1)$、$(1,1)$，經平移後與 $y=-2x^2$ 的圖形重合，求此拋物線的二次函數。</p>
  <p class="pl-4 mb-2">平移不改變 $a$，故 $a=-2$，設 $y=-2x^2+bx+c$。代入兩點：$b+c=3$、$2b+c=7$，得 $b=4,\\ c=-1$，$y=<span class="cloze">-2x^2+4x-1</span>$。</p>
  <p>（2）將 $y=ax^2+bx+c$ 的圖形向左移 2 單位、再向上移 1 單位，得 $y=2x^2-9x+14$，求 $a,b,c$。</p>
  <p class="pl-4">平移後 $a$ 不變，$a=2$。新函數：$y-1=2(x+2)^2+b(x+2)+c=2x^2+(8+b)x+8+2b+c$。<br>
  比較係數：$8+b=-9\\Rightarrow b=-17$；$9+2b+c=14\\Rightarrow c=39$。故 $a=2,\\ b=-17,\\ c=39$。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力二：二次函數的極值</h3>
  <p class="font-bold mb-1">一、配方法及公式法</p>
  <p class="mb-2">$$y=ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2+\\frac{4ac-b^2}{4a}$$</p>
  <p class="mb-2">令 $p=<span class="cloze">\\dfrac{-b}{2a}</span>$，$q=<span class="cloze">\\dfrac{4ac-b^2}{4a}</span>$，則 $y=a(x-p)^2+q$，拋物線頂點座標 $(p,q)=\\left(\\dfrac{-b}{2a},\\dfrac{4ac-b^2}{4a}\\right)$。</p>
  <p class="font-bold mt-3 mb-1">二、二次函數極值的歸納表</p>
  <table class="w-full text-sm border-collapse">
    <tr><td class="${TC}">① 當 $a>0$，$x=p$ 時，$y$ 有<span class="cloze">最小值</span> $q$：$y=a(x-p)^2+q\\ge q$。</td>
        <td class="${TC}">② 當 $a<0$，$x=p$ 時，$y$ 有<span class="cloze">最大值</span> $q$：$y=a(x-p)^2+q\\le q$。（原講義誤植為「最小值」）</td></tr>
    <tr><td class="${TC}">若 $x=\\dfrac{-b}{2a}$ 時，$y$ 有最小值 $\\dfrac{4ac-b^2}{4a}$。</td>
        <td class="${TC}">若 $x=\\dfrac{-b}{2a}$ 時，$y$ 有最大值 $\\dfrac{4ac-b^2}{4a}$。</td></tr>
  </table>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">【二次函數的極值】講解一與練習一</h3>
  <p class="font-bold">講解一</p>
  <p>（1）$y=2x^2-12x+15$，當 $2\\le x\\le 5$ 時，求 $y$ 的最大值與最小值。</p>
  <p class="pl-4 mb-2">$y=2(x-3)^2-3$。$x=2$ 時 $y=-1$；$x=3$ 時 $y=-3$（最小值）；$x=5$ 時 $y=5$。<br>
  所以最大值為 <span class="cloze">5</span>，最小值為 <span class="cloze">-3</span>。</p>
  <p>（2）$y=-3x^2+ax+b$，當 $x=3$ 時有最大值 4，求 $a,b$。</p>
  <p class="pl-4 mb-2">$y=-3(x-3)^2+4=-3x^2+18x-23$，比較得 $a=18,\\ b=-23$。</p>
  <p class="font-bold mt-3">練習一</p>
  <p>（1）設 $0\\le x\\le 4$，$y=x^2-4x+5$ 的最大值為 $M$、最小值為 $m$，求 $M+m$。</p>
  <p class="pl-4 mb-2">$y=(x-2)^2+1$，最小值 $m=1$；$x=4$ 時最大值 $M=16-16+5=5$。$M+m=<span class="cloze">6</span>$。</p>
  <p>（2）設 $2x+y=100$，求 $x^2+y^2$ 的最小值。</p>
  <p class="pl-4">$y=100-2x$，$x^2+y^2=5x^2-400x+10000=5(x-40)^2+2000\\ge 2000$，最小值為 <span class="cloze">2000</span>。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">【二次函數極值的應用】講解二與練習二</h3>
  <p class="font-bold">講解二</p>
  <p class="mb-1">如圖，$Q$ 是以 $\\overline{AB}$ 為直徑的半圓上一點，$O$ 為圓心，$\\overline{PQ}\\perp\\overline{AB}$，$\\overline{OB}=6$，設 $\\overline{OP}=x$，求 $x$ 為多少時 $\\triangle OPQ$ 面積最大？</p>
  <svg viewBox="0 0 200 110" width="200" height="110" xmlns="http://www.w3.org/2000/svg" style="color:#64748b">
    <path d="M20 90 A80 80 0 0 1 180 90" fill="none" stroke="#2563eb" stroke-width="2"/>
    <line x1="20" y1="90" x2="180" y2="90" stroke="currentColor"/>
    <line x1="100" y1="90" x2="140" y2="28" stroke="currentColor"/>
    <line x1="140" y1="28" x2="140" y2="90" stroke="currentColor"/>
    <text x="12" y="104" font-size="11" fill="currentColor">A</text><text x="96" y="104" font-size="11" fill="currentColor">O</text>
    <text x="136" y="104" font-size="11" fill="currentColor">P</text><text x="176" y="104" font-size="11" fill="currentColor">B</text>
    <text x="142" y="24" font-size="11" fill="currentColor">Q</text>
  </svg>
  <p class="pl-4">$\\overline{OQ}=6$，$\\overline{PQ}=\\sqrt{36-x^2}$，面積 $y=\\frac{1}{2}x\\sqrt{36-x^2}$。<br>
  $y^2=\\frac{1}{4}x^2(36-x^2)=-\\frac{1}{4}(x^2-18)^2+81$。<br>
  當 $x^2=18$ 時，$y^2$ 最大為 81（$y$ 最大為 9），即 $x=<span class="cloze">3\\sqrt{2}</span>$ 時面積最大。</p>
  <p class="font-bold mt-3">練習二</p>
  <p class="mb-1">每 1 公斤豬肉成本 300 元，定價 400 元時每日可賣 600 公斤；每公斤價錢上漲（或下跌）$x$ 元，則少賣（或多賣）$2x$ 公斤。（1）定價多少時收入最大？（2）定價多少時利潤最大？</p>
  <p class="pl-4">（1）設下跌 $x$ 元，收入 $y=(400-x)(600+2x)=-2x^2+200x+240000=-2(x-50)^2+245000$。<br>
  $x=50$ 時最大，定價 $400-50=<span class="cloze">350</span>$ 元。<br>
  （2）設上漲 $x$ 元，利潤 $y=(400+x-300)(600-2x)=(100+x)(600-2x)=-2x^2+400x+60000=-2(x-100)^2+80000$。<br>
  $x=100$ 時最大，定價 $400+100=<span class="cloze">500</span>$ 元。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">📋 公式速查</h3>
  <ul class="list-disc pl-5 space-y-1">
    <li>頂點 $\\left(\\dfrac{-b}{2a},\\dfrac{4ac-b^2}{4a}\\right)$；對稱軸 $x=\\dfrac{-b}{2a}$。</li>
    <li>圖形通過原點 $\\Leftrightarrow c=0$；與 y 軸交於 $(0,c)$。</li>
    <li>判別式 $D=b^2-4ac$：$D>0$ 交 x 軸兩點；$D=0$ 相切於一點；$D<0$ 與 x 軸不相交。</li>
    <li>平移：$y=a(x-p)^2+q$ 向右 $h$、向上 $k$ 後為 $y=a(x-p-h)^2+q+k$，$a$ 不變。</li>
    <li>與 x 軸交於 $(\\alpha,0)$、$(\\beta,0)$：可設 $y=a(x-\\alpha)(x-\\beta)$。</li>
    <li>圖形上兩點縱坐標相同 $\\Rightarrow$ 兩點橫坐標的中點在對稱軸上。</li>
  </ul>
</div>
`,

  traps: `
<li class="${TP}">⚠️ 開口方向看 $a$ 的正負：$a>0$ 開口向上（有最小值）；$a<0$ 開口向下（有最大值）。開口大小看 $|a|$，$|a|$ 愈小開口愈大。</li>
<li class="${TP}">⚠️ 配方後 $y=a(x-p)^2+q$ 的頂點是 $(p,q)$，注意括號內的符號相反：$y=(x+2)^2-3$ 的頂點是 $(-2,-3)$，不是 $(2,-3)$。</li>
<li class="${TP}">⚠️ 配方前要先把 $x^2$ 的係數 $a$ 提出來：$y=2x^2-12x+15=2(x^2-6x+9)-18+15$，補進去的 9 前面要乘上 $a$ 才能抵銷。</li>
<li class="${TP}">⚠️ 對稱軸的方程式是 $x=p$（直線），不是 $y=\\dots$。例如 $y=x^2-1$ 的對稱軸為 $x=0$。</li>
<li class="${TP}">⚠️ 圖形平移時 $a$ 不變，只改變頂點。先配方求頂點、移動頂點，再寫回頂點式最不容易錯。</li>
<li class="${TP}">⚠️ 有限制範圍（如 $2\\le x\\le 5$）時，頂點不一定在範圍內；一定要比較頂點與兩端點的函數值。</li>
<li class="${TP}">⚠️ 「收入」與「利潤」不同：利潤＝（售價－成本）×銷售量，所以最佳定價可能不同（豬肉題收入最大定價 350 元，利潤最大定價 500 元）。</li>
<li class="${TP}">⚠️ 應用題要檢查變數範圍（長度、人數、棵數必須為正且合理），確認最大／最小值發生的位置在可行範圍內。</li>
<li class="${TP}">⚠️ 判斷係數正負：$a$ 看開口；$c$ 看與 y 軸交點在原點上或下；$ab$ 的正負看頂點在 y 軸左或右（$ab<0$ 頂點在右側）；$b^2-4ac$ 看與 x 軸交點個數。$b$ 的正負常無法單獨判斷。</li>
<li class="${TP}">⚠️ 圖形完全在 x 軸下方 $\\Rightarrow$ $a<0$ 且 $b^2-4ac<0$（因此 $c<0$），但 $b$ 的正負無法確定。</li>
<li class="${TP}">⚠️ 解方程式聯立求交點時，要檢查是否包含題目已知的點（如 $x=-2$ 是 $A$ 點，求另一交點 $C$ 時要捨去）。</li>
<li class="${TP}">⚠️ 講義裡有幾處筆誤：極值表「$a<0$ 有最小值」應為最大值；類型一②「$a>0$ 開口向下」應為 $a<0$；講解一(2)的「$c=5$」應為 $c=-5$；進階 5 的標準答案應為 (A) 25、25 公尺（周長固定時，正方形面積最大）。</li>
<li class="${TP}">⚠️ 已知三點求二次函數時，若有 y 軸交點，先代入得 $c$；若已知與 x 軸兩交點，用 $y=a(x-\\alpha)(x-\\beta)$ 最快。</li>
<li class="${TP}">⚠️ 小偏方：兩數和固定時，兩數相等乘積最大（如周長 100 的矩形，邊長 25、25 面積最大）。</li>
`,

  lab: `
<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">🧮 實驗一：二次函數計算機與圖形</h3>
  <p class="text-sm mb-2">輸入 $y=ax^2+bx+c$ 的係數，即時顯示頂點、對稱軸、極值、交點與圖形。</p>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <label class="text-sm">a<input id="m21-a" type="number" step="any" value="1" class="${IN}"></label>
    <label class="text-sm">b<input id="m21-b" type="number" step="any" value="-4" class="${IN}"></label>
    <label class="text-sm">c<input id="m21-c" type="number" step="any" value="-5" class="${IN}"></label>
  </div>
  <div id="m21-out" class="text-sm space-y-1 mb-2"></div>
  <div id="m21-plot"></div>
</div>
<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">🧭 實驗二：圖形平移模擬器</h3>
  <p class="text-sm mb-2">先輸入原函數 $y=ax^2+bx+c$，再設定向右 $h$、向上 $k$（負數表示向左、向下），看新函數（藍色＝原圖，紅色＝新圖）。</p>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <label class="text-sm">a<input id="m21-ta" type="number" step="any" value="-2" class="${IN}"></label>
    <label class="text-sm">b<input id="m21-tb" type="number" step="any" value="4" class="${IN}"></label>
    <label class="text-sm">c<input id="m21-tc" type="number" step="any" value="3" class="${IN}"></label>
    <label class="text-sm">向右 h<input id="m21-th" type="number" step="any" value="-3" class="${IN}"></label>
    <label class="text-sm">向上 k<input id="m21-tk" type="number" step="any" value="-2" class="${IN}"></label>
  </div>
  <div id="m21-tout" class="text-sm space-y-1 mb-2"></div>
  <div id="m21-tplot"></div>
</div>
`,

  labInit(root) {
    function $(s) { return root.querySelector(s); }
    function num(id, d) { var v = parseFloat($(id).value); return isNaN(v) ? d : v; }
    function fmt(n) { return String(parseFloat(n.toFixed(4))); }
    function poly(a, b, c) {
      var s = '';
      function term(coef, v, first) {
        if (Math.abs(coef) < 1e-12) return '';
        var sign = coef < 0 ? '-' : '+';
        var abs = Math.abs(coef);
        var body = (abs === 1 && v) ? v : fmt(abs) + v;
        if (first) return (coef < 0 ? '-' : '') + body;
        return ' ' + sign + ' ' + body;
      }
      var parts = [term(a, 'x²', true)];
      var first = parts[0] === '';
      parts.push(term(b, 'x', first));
      first = first && parts[1] === '';
      parts.push(term(c, '', first));
      s = parts.join('');
      return s === '' ? '0' : s;
    }
    function vform(a, p, q) {
      var inner = Math.abs(p) < 1e-12 ? 'x' : '(x ' + (p > 0 ? '- ' : '+ ') + fmt(Math.abs(p)) + ')';
      var sq = Math.abs(p) < 1e-12 ? 'x²' : inner + '²';
      var qs = Math.abs(q) < 1e-12 ? '' : (q > 0 ? ' + ' : ' - ') + fmt(Math.abs(q));
      return fmt(a) + sq + qs;
    }
    function plot(curves, cx, cy, R) {
      var W = 320, H = 230, s = W / (2 * R);
      var X = function (x) { return (x - (cx - R)) * s; };
      var Y = function (y) { return H / 2 - (y - cy) * s; };
      var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="w-full max-w-md" xmlns="http://www.w3.org/2000/svg" style="color:#64748b;background:rgba(148,163,184,0.08);border-radius:8px">';
      if (Y(0) >= 0 && Y(0) <= H) out += '<line x1="0" y1="' + Y(0).toFixed(1) + '" x2="' + W + '" y2="' + Y(0).toFixed(1) + '" stroke="currentColor"/>';
      if (X(0) >= 0 && X(0) <= W) out += '<line x1="' + X(0).toFixed(1) + '" y1="0" x2="' + X(0).toFixed(1) + '" y2="' + H + '" stroke="currentColor"/>';
      curves.forEach(function (c) {
        var pts = [];
        for (var i = 0; i <= 200; i++) {
          var x = cx - R + 2 * R * i / 200, y = c.a * x * x + c.b * x + c.c, yy = Y(y);
          if (yy > -300 && yy < H + 300) pts.push(X(x).toFixed(1) + ',' + yy.toFixed(1));
        }
        out += '<polyline fill="none" stroke="' + c.col + '" stroke-width="2" points="' + pts.join(' ') + '"/>';
        var vp = -c.b / (2 * c.a), vq = c.c - c.b * c.b / (4 * c.a);
        out += '<circle cx="' + X(vp).toFixed(1) + '" cy="' + Y(vq).toFixed(1) + '" r="4" fill="' + c.col + '"/>';
        if (c.dash) out += '<line x1="' + X(vp).toFixed(1) + '" y1="0" x2="' + X(vp).toFixed(1) + '" y2="' + H + '" stroke="' + c.col + '" stroke-dasharray="4 3" opacity="0.6"/>';
      });
      return out + '</svg>';
    }
    function calc1() {
      var a = num('#m21-a', 1), b = num('#m21-b', 0), c = num('#m21-c', 0), o = $('#m21-out');
      if (Math.abs(a) < 1e-12) {
        o.innerHTML = '<span class="text-red-500">a 不可為 0（否則不是二次函數）。</span>';
        $('#m21-plot').innerHTML = '';
        return;
      }
      var p = -b / (2 * a), q = c - b * b / (4 * a), D = b * b - 4 * a * c, h = [];
      h.push('函數：y = ' + poly(a, b, c));
      h.push('頂點式：y = ' + vform(a, p, q));
      h.push('開口：' + (a > 0 ? '向上（有最小值）' : '向下（有最大值）') + '；|a| = ' + fmt(Math.abs(a)));
      h.push('頂點：(' + fmt(p) + ', ' + fmt(q) + ')；對稱軸：x = ' + fmt(p));
      h.push((a > 0 ? '最小值：' : '最大值：') + fmt(q) + '（x = ' + fmt(p) + ' 時）');
      h.push('y 軸交點：(0, ' + fmt(c) + ')');
      h.push('判別式 D = b² − 4ac = ' + fmt(D));
      if (D > 1e-12) {
        var r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
        h.push('x 軸交點：(' + fmt(Math.min(r1, r2)) + ', 0)、(' + fmt(Math.max(r1, r2)) + ', 0)');
      } else if (Math.abs(D) <= 1e-12) {
        h.push('與 x 軸相切於 (' + fmt(p) + ', 0)');
      } else {
        h.push('與 x 軸不相交');
      }
      o.innerHTML = h.map(function (t) { return '<div>• ' + t + '</div>'; }).join('');
      var R = Math.max(4, Math.abs(p - 0) + 3, D > 0 ? Math.sqrt(D) / Math.abs(a) + 1.5 : 0);
      $('#m21-plot').innerHTML = plot([{ a: a, b: b, c: c, col: '#2563eb', dash: true }], p, q + (a > 0 ? 0.35 : -0.35) * R, R);
    }
    function calc2() {
      var a = num('#m21-ta', 1), b = num('#m21-tb', 0), c = num('#m21-tc', 0), h = num('#m21-th', 0), k = num('#m21-tk', 0), o = $('#m21-tout');
      if (Math.abs(a) < 1e-12) {
        o.innerHTML = '<span class="text-red-500">a 不可為 0。</span>';
        $('#m21-tplot').innerHTML = '';
        return;
      }
      var p = -b / (2 * a), q = c - b * b / (4 * a);
      var A = a, B = b - 2 * a * h, C = a * h * h - b * h + c + k;
      var p2 = p + h, q2 = q + k;
      var t = [];
      t.push('原函數：y = ' + poly(a, b, c) + ' = ' + vform(a, p, q) + '，頂點 (' + fmt(p) + ', ' + fmt(q) + ')');
      t.push('平移：' + (h >= 0 ? '向右 ' : '向左 ') + fmt(Math.abs(h)) + '，' + (k >= 0 ? '向上 ' : '向下 ') + fmt(Math.abs(k)));
      t.push('新頂點：(' + fmt(p2) + ', ' + fmt(q2) + ')');
      t.push('新函數：y = ' + vform(a, p2, q2) + ' = ' + poly(A, B, C));
      o.innerHTML = t.map(function (x) { return '<div>• ' + x + '</div>'; }).join('');
      var R = Math.max(5, Math.abs(p) + 3, Math.abs(p2) + 3);
      var cx = (p + p2) / 2, cy = (q + q2) / 2 + (a > 0 ? 0.3 : -0.3) * R;
      $('#m21-tplot').innerHTML = plot([{ a: a, b: b, c: c, col: '#2563eb' }, { a: A, b: B, c: C, col: '#dc2626' }], cx, cy, R);
    }
    ['#m21-a', '#m21-b', '#m21-c'].forEach(function (id) { $(id).addEventListener('input', calc1); });
    ['#m21-ta', '#m21-tb', '#m21-tc', '#m21-th', '#m21-tk'].forEach(function (id) { $(id).addEventListener('input', calc2); });
    calc1();
    calc2();
  },

  questions: [
    /* ===== 十分鐘即時練習（能力一） ===== */
    { id: 'math21-1', src: '十分鐘即時練習（能力一）', q: `下列哪一個函數圖形的開口最大？`, img: '',
      opts: [`$y=-\\frac{1}{3}x^2$`, `$y=-\\frac{3}{4}x^2$`, `$y=-\\frac{1}{2}x^2$`, `$y=\\frac{3}{2}x^2$`], ans: 0,
      exp: `在 $y=ax^2$ 中，$|a|$ 愈小，開口愈大。四個 $|a|$ 分別為 $\\frac{1}{3},\\frac{3}{4},\\frac{1}{2},\\frac{3}{2}$，最小者為 $\\frac{1}{3}$，所以 $y=-\\frac{1}{3}x^2$ 的開口最大。` },
    { id: 'math21-2', src: '十分鐘即時練習（能力一）', q: `坐標平面上，$(2,3)$ 這點會在下列哪一個二次函數的圖形上？`, img: '',
      opts: [`$y=\\frac{1}{2}x^2+1$`, `$y=\\frac{1}{3}x^2-1$`, `$y=(x+2)^2+3$`, `$y=2x^2+3$`], ans: 0,
      exp: `把 $x=2$ 代入各式看 $y$ 是否為 3：(A) $\\frac{1}{2}\\times 4+1=3$ ✓；(B) $\\frac{4}{3}-1=\\frac{1}{3}$ ✗；(C) $16+3=19$ ✗；(D) $8+3=11$ ✗。故選 (A)。` },
    { id: 'math21-3', src: '十分鐘即時練習（能力一）', q: `下列哪一個二次函數圖形會經過原點？`, img: '',
      opts: [`$y=-5x^2+12$`, `$y=x^2-3$`, `$y=2x^2+3x$`, `$y=-2x^2-4x-2$`], ans: 2,
      exp: `圖形通過原點 $\\Leftrightarrow$ 代入 $x=0$ 得 $y=0$ $\\Leftrightarrow$ 常數項為 0。只有 (C) $y=2x^2+3x$ 的常數項為 0。` },
    { id: 'math21-4', src: '十分鐘即時練習（能力一）', q: `二次函數 $y=x^2-1$ 的對稱軸方程式為下列何者？`, img: '',
      opts: [`$x=0$`, `$y=-1$`, `$y=0$`, `$x=-1$`], ans: 0,
      exp: `$y=x^2-1$ 的頂點為 $(0,-1)$，對稱軸為 y 軸，方程式為 $x=0$。` },
    { id: 'math21-5', src: '十分鐘即時練習（能力一）', q: `二次函數 $y=-2x^2+3$ 圖形的頂點坐標為下列何者？`, img: '',
      opts: [`$(-2,3)$`, `$(3,-2)$`, `$(0,3)$`, `$(3,0)$`], ans: 2,
      exp: `$y=ax^2+c$ 的頂點為 $(0,c)$，所以 $y=-2x^2+3$ 的頂點為 $(0,3)$。` },

    /* ===== 十分鐘即時練習（能力二） ===== */
    { id: 'math21-6', src: '十分鐘即時練習（能力二）', q: `二次函數 $y=-2(x-1)^2+3$，下列選項何者正確？`, img: '',
      opts: [`有最小值 3`, `有最小值 $-3$`, `有最大值 3`, `有最大值 $-3$`], ans: 2,
      exp: `因為 $-2(x-1)^2\\le 0$，所以 $y=-2(x-1)^2+3\\le 3$，當 $x=1$ 時 $y$ 有最大值 3。` },
    { id: 'math21-7', src: '十分鐘即時練習（能力二）', q: `二次函數 $y=(x+2)^2-3$，當 $x=a$ 時，$y$ 有最小值，則 $a=$？`, img: '',
      opts: [`3`, `$-3$`, `2`, `$-2$`], ans: 3,
      exp: `$y=(x+2)^2-3\\ge -3$，當 $x=-2$ 時 $y$ 有最小值 $-3$，所以 $a=-2$。` },
    { id: 'math21-8', src: '十分鐘即時練習（能力二）', q: `二次函數 $y=-x^2+x+3$ 的最大值等於多少？`, img: '',
      opts: [`3`, `$\\frac{13}{4}$`, `$\\frac{11}{4}$`, `$\\frac{9}{4}$`], ans: 1,
      exp: `$y=-(x^2-x+\\frac{1}{4})+\\frac{1}{4}+3=-(x-\\frac{1}{2})^2+\\frac{13}{4}\\le\\frac{13}{4}$，最大值為 $\\frac{13}{4}$。` },
    { id: 'math21-9', src: '十分鐘即時練習（能力二）', q: `若二次函數 $y=ax^2+bx+c$ 有最小值，則下列選項何者正確？`, img: '',
      opts: [`$a>0$`, `$a<0$`, `$a=0$`, `無法確定 $a$ 值的正負`], ans: 0,
      exp: `圖形開口向上才有最小值，所以 $a>0$。` },
    { id: 'math21-10', src: '十分鐘即時練習（能力二）', q: `設二次函數 $y=x^2-4x+k$ 的最小值為 5，則 $k=$？`, img: '',
      opts: [`4`, `5`, `9`, `25`], ans: 2,
      exp: `$y=(x^2-4x+4)-4+k=(x-2)^2+(k-4)\\ge k-4$，最小值為 $k-4=5$，所以 $k=9$。` },

    /* ===== 基本觀念題 ===== */
    { id: 'math21-11', src: '基本觀念題', q: `二次函數 $y=ax^2+bx+c$ 的圖形與 x 軸之交點為 $(6,0)$ 與 $(-2,0)$，且與 y 軸交於正向上，則下列選項何者正確？`,
      img: PS(-0.25, 2, 4, { oy: 90 }),
      opts: [`$a>0$`, `$a<0$`, `$c<0$`, `無法判定 $a$、$c$ 的正、負`], ans: 1,
      exp: `依題意畫出概略圖形：圖形與 y 軸交於正向，又與 x 軸交於 $-2$ 與 6 兩點，所以頂點在 x 軸上方，開口向下，$a<0$；與 y 軸交於正向，所以 $c>0$。故選 (B)。` },
    { id: 'math21-12', src: '基本觀念題', q: `二次函數 $y=ax^2+bx+c$ 的圖形交 x 軸於 $A(5,0)$、$B(1,0)$，交 y 軸於 $C(0,5)$，則其頂點在坐標平面上第幾象限？`, img: '',
      opts: [`第一象限`, `第二象限`, `第三象限`, `第四象限`], ans: 3,
      exp: `設 $y=a(x-5)(x-1)$，代入 $(0,5)$：$5=a(-5)(-1)\\Rightarrow a=1$。$y=(x-5)(x-1)=x^2-6x+5=(x-3)^2-4$，頂點 $(3,-4)$ 在第四象限。` },
    { id: 'math21-13', src: '基本觀念題', q: `若二次函數 $y=ax^2+bx+c$ 的圖形完全在 x 軸的下方，則下列何者一定正確？`,
      img: PS(-0.7, 0.5, -1.5, { oy: 45 }),
      opts: [`$a<0,\\ b^2-4ac<0,\\ c>0$`, `$a<0,\\ b^2-4ac<0,\\ c<0$`, `$a>0,\\ b^2-4ac>0,\\ c<0$`, `$a<0,\\ b^2-4ac<0$，無法判斷 $c$ 的正負`], ans: 1,
      exp: `圖形完全在 x 軸下方，開口向下，$a<0$；與 x 軸沒有交點，$b^2-4ac<0$；與 y 軸交點在 x 軸下方，$c<0$。但 $b$ 的正負無法確定。故選 (B)。` },
    { id: 'math21-14', src: '基本觀念題', q: `已知二次函數 $y=ax^2+bx+c$ 的圖形通過 $(-1,1)$、$(4,1)$、$(m,4)$、$(n,4)$，$m\\neq n$，則 $m+n=$？`,
      img: PS(0.6, 1.5, -2.75, { oy: 85 }),
      opts: [`$-1$`, `2`, `3`, `5`], ans: 2,
      exp: `$(-1,1)$ 與 $(4,1)$ 的縱坐標相同，對稱軸為 $x=\\frac{-1+4}{2}=\\frac{3}{2}$。$(m,4)$ 與 $(n,4)$ 也對稱於此軸，所以 $\\frac{m+n}{2}=\\frac{3}{2}$，$m+n=3$。` },
    { id: 'math21-15', src: '基本觀念題', q: `如圖，函數 $y=ax^2+k$ 之圖形開口向下、頂點在 y 軸負向（x 軸下方），則 $(a,k)$ 屬於第幾象限的點？`,
      img: PS(-0.6, 0, -1.5, { oy: 45 }),
      opts: [`第一象限`, `第二象限`, `第三象限`, `第四象限`], ans: 2,
      exp: `頂點 $(0,k)$ 在 y 軸下方，故 $k<0$；圖形開口向下，故 $a<0$。所以 $(a,k)$ 的兩個坐標皆為負，在第三象限。` },
    { id: 'math21-16', src: '基本觀念題', q: `二次函數 $y=(x+1)^2+2$ 的圖形為下列何者？（各選項皆開口向上，頂點位置不同）`, img: '',
      opts: [`頂點在第四象限`, `頂點在第三象限`, `頂點在第一象限`, `頂點在第二象限`], ans: 3,
      exp: `$y=(x+1)^2+2$ 的頂點為 $(-1,2)$，開口向上，頂點在第二象限，故選 (D)。` },
    { id: 'math21-17', src: '基本觀念題', q: `拋物線 $y=-x^2-x+2$ 的頂點在第幾象限？`, img: '',
      opts: [`第一象限`, `第二象限`, `第三象限`, `第四象限`], ans: 1,
      exp: `$y=-(x^2+x+\\frac{1}{4})+2+\\frac{1}{4}=-(x+\\frac{1}{2})^2+\\frac{9}{4}$，頂點 $\\left(-\\frac{1}{2},\\frac{9}{4}\\right)$ 在第二象限。` },
    { id: 'math21-18', src: '基本觀念題', q: `$y=x^2-5x+6$ 的圖形不經過第幾象限？`, img: '',
      opts: [`第一象限`, `第二象限`, `第三象限`, `第四象限`], ans: 2,
      exp: `$y=(x-\\frac{5}{2})^2-\\frac{1}{4}$，頂點 $\\left(\\frac{5}{2},-\\frac{1}{4}\\right)$ 在第四象限，開口向上；與 x 軸交於 $(2,0)$、$(3,0)$，與 y 軸交於 $(0,6)$。圖形經過第一、二、四象限，不經過第三象限。` },
    { id: 'math21-19', src: '基本觀念題', q: `假設 $y=-x^2+4x+1$，其極大值為何？`, img: '',
      opts: [`無極大值`, `7`, `5`, `3`], ans: 2,
      exp: `$y=-(x-2)^2+5$，當 $x=2$ 時，$y$ 的極大值為 5。` },
    { id: 'math21-20', src: '基本觀念題', q: `設二次函數在 $x=1$ 時有最小值 2，且 $x=0$ 時 $y=3$，則此二次函數為何？`, img: '',
      opts: [`$y=-x^2+2x+3$`, `$y=-x^2-2x+3$`, `$y=x^2+2x+3$`, `$y=x^2-2x+3$`], ans: 3,
      exp: `有最小值，設 $y=a(x-1)^2+2\\ (a>0)$。代入 $(0,3)$：$a+2=3\\Rightarrow a=1$。$y=(x-1)^2+2=x^2-2x+3$。` },

    /* ===== 溫故歷屆基測試題 ===== */
    { id: 'math21-21', src: '溫故歷屆基測試題（93 基測一）', q: `有一算式「$(50-\\square)\\times(\\square+10)$」，其中兩個 $\\square$ 內規定皆填入相同的正整數。例如：當 $\\square$ 填入 1 時，$(50-1)\\times(1+10)=539$。求此算式的最大值為何？`, img: '',
      opts: [`700`, `800`, `900`, `1000`], ans: 2,
      exp: `令 $\\square=x$，$(50-x)(x+10)=-x^2+40x+500=-(x^2-40x+400)+500+400=-(x-20)^2+900\\le 900$。當 $x=20$（正整數）時有最大值 900。` },
    { id: 'math21-22', src: '溫故歷屆基測試題（93 基測二）', q: `下列哪一個二次函數，其圖形和 $y=4x^2-8x$ 的圖形有相同的頂點？`, img: '',
      opts: [`$y=2x^2-4x$`, `$y=-2(x+1)^2$`, `$y=2(x+1)^2+4$`, `$y=-2(x-1)^2-4$`], ans: 3,
      exp: `$y=4x^2-8x=4(x^2-2x)=4(x-1)^2-4$，頂點 $(1,-4)$。(D) $y=-2(x-1)^2-4$ 的頂點也是 $(1,-4)$。其他：(A) 頂點 $(1,-2)$；(B) $(-1,0)$；(C) $(-1,4)$。` },
    { id: 'math21-23', src: '溫故歷屆基測試題（91 基測二）', q: `如圖，$A$、$B$ 分別為 $y=x^2$ 上兩點，且 $\\overline{AB}\\perp y$ 軸。若 $\\overline{AB}=6$，則直線 $AB$ 的方程式為何？`,
      img: PS(1, 0, 0, { s: 8, oy: 118, extra: '<line x1="61" y1="46" x2="109" y2="46" stroke="#dc2626" stroke-width="1.5"/><circle cx="61" cy="46" r="3" fill="#dc2626"/><circle cx="109" cy="46" r="3" fill="#dc2626"/><text x="48" y="42" font-size="10" fill="#dc2626">A</text><text x="112" y="42" font-size="10" fill="#dc2626">B</text>' }),
      opts: [`$y=3$`, `$y=6$`, `$y=9$`, `$y=36$`], ans: 2,
      exp: `$A$、$B$ 對稱於 y 軸，設 $B(a,a^2)$，則 $A(-a,a^2)$。$\\overline{AB}=a-(-a)=2a=6$，$a=3$，所以 $A(-3,9)$、$B(3,9)$，直線 $AB$ 為 $y=9$。` },
    { id: 'math21-24', src: '溫故歷屆基測試題（90 基測一）', q: `如圖，將二次函數 $y=x^2$ 的圖形向右移動兩個單位長，則下列哪一個二次函數的圖形，可為虛線所表示的圖形？`, img: PS(1, 2, 0, { dash: true }),
      opts: [`$y=x^2+2$`, `$y=x^2-2$`, `$y=(x+2)^2$`, `$y=(x-2)^2$`], ans: 3,
      exp: `圖形向右移 2 個單位：$x$ 換成 $x-2$，得 $y=(x-2)^2$。` },
    { id: 'math21-25', src: '溫故歷屆基測試題（90 基測二）', q: `如圖，小智丟垃圾的路徑是一個二次函數 $y=-\\frac{1}{3}x^2+2x+c$ 的圖形。已知小智是在此二次函數圖形的頂點（即 $B$ 點）將垃圾丟出，且從 $A(0,1)$ 點進入筒內。若 $B$ 點的坐標為 $(a,b)$，則 $b=$？`,
      img: PS(-1/3, 3, 4, { oy: 95, s: 14, extra: '<circle cx="85" cy="81" r="3" fill="#dc2626"/><circle cx="127" cy="39" r="3" fill="#dc2626"/><text x="70" y="78" font-size="10" fill="#dc2626">A</text><text x="130" y="38" font-size="10" fill="#dc2626">B</text>' }),
      opts: [`3`, `4`, `5`, `6`], ans: 1,
      exp: `$y=-\\frac{1}{3}(x^2-6x)+c=-\\frac{1}{3}(x-3)^2+c+3$，頂點 $B(3,c+3)$。代入 $A(0,1)$：$1=-\\frac{1}{3}\\times 9+c+3\\Rightarrow c=1$。所以頂點 $B(3,4)$，$b=4$。` },
    { id: 'math21-26', src: '溫故歷屆基測試題（91 基測一）', q: `已知二次函數 $y=ax^2+k$，其中 $a<0$，$k>0$，下列哪一個選項可能是此二次函數的圖形？`, img: '',
      opts: [`開口向上，頂點在 x 軸下方`, `開口向上，頂點在 x 軸上方`, `開口向下，頂點在 x 軸下方`, `開口向下，頂點在 x 軸上方（在 y 軸上）`], ans: 3,
      exp: `$a<0$，圖形開口向下；$k>0$，頂點 $(0,k)$ 在 y 軸正向（x 軸上方）。故選 (D)。` },
    { id: 'math21-27', src: '溫故歷屆基測試題（91 基測一）', q: `若用配方法將二次函數 $y=-2x^2-4x+1$ 寫成 $y=-2(x-h)^2+k$ 的形式，求 $h+k=$？`, img: '',
      opts: [`2`, `4`, `$-4$`, `$-2$`], ans: 0,
      exp: `$y=-2(x^2+2x)+1=-2(x^2+2x+1)+2+1=-2(x+1)^2+3$，所以 $h=-1,\\ k=3$，$h+k=2$。` },
    { id: 'math21-28', src: '溫故歷屆基測試題（92 基測一）', q: `下列為四個二次函數的圖形，哪一個函數在 $x=2$ 時有最大值 3？`, img: '',
      opts: [`開口向下，頂點為 $(2,3)$`, `開口向上，頂點為 $(2,3)$`, `開口向下，但 $(2,3)$ 不是頂點`, `開口向上，但 $(2,3)$ 不是頂點`], ans: 0,
      exp: `在 $x=2$ 時有最大值 3，表示頂點為 $(2,3)$ 且開口向下，故選 (A)。` },

    /* ===== 模擬學力基測試題 ===== */
    { id: 'math21-29', src: '模擬學力基測試題', q: `設二次函數 $y=-x^2+2bx+a$ 圖形的最高點座標為 $(2,5)$，則 $a+b=$？`, img: '',
      opts: [`0`, `1`, `2`, `3`], ans: 3,
      exp: `$y=-(x-b)^2+a+b^2$，最高點 $(b,\\ a+b^2)=(2,5)$，所以 $b=2$，$a+4=5\\Rightarrow a=1$，$a+b=3$。` },
    { id: 'math21-30', src: '模擬學力基測試題', q: `$y=x^2-2x+7$ 的圖形為下列何者？`, img: '',
      opts: [`與 y 軸相交於兩點的拋物線`, `與 x 軸相交之橢圓`, `與 x 軸不相交之拋物線`, `與 x 軸相切於一點的拋物線`], ans: 2,
      exp: `$y=(x-1)^2+6$，最低點 $(1,6)$ 在 x 軸上方且開口向上，所以與 x 軸無交點（$D=4-28<0$）；與 y 軸恰交於 $(0,7)$ 一點。故為與 x 軸不相交的拋物線。` },
    { id: 'math21-31', src: '模擬學力基測試題', q: `設矩形 $ABCD$ 中，$\\overline{AB}=4$，$\\overline{AD}=6$，在 $\\overline{AB}$、$\\overline{AD}$ 上各取一點 $P$、$Q$，使 $\\overline{AP}=\\overline{AQ}$，則四邊形 $PQDC$ 之最大面積為何？（平方單位）`,
      img: '<svg viewBox="0 0 150 170" width="150" height="170" xmlns="http://www.w3.org/2000/svg" style="color:#64748b"><rect x="20" y="10" width="100" height="150" fill="none" stroke="currentColor"/><polygon points="50,10 120,160 20,160 20,40" fill="rgba(37,99,235,0.25)" stroke="#2563eb"/><text x="8" y="14" font-size="11" fill="currentColor">A</text><text x="122" y="14" font-size="11" fill="currentColor">B</text><text x="8" y="168" font-size="11" fill="currentColor">D</text><text x="122" y="168" font-size="11" fill="currentColor">C</text><text x="46" y="7" font-size="11" fill="currentColor">P</text><text x="6" y="44" font-size="11" fill="currentColor">Q</text></svg>',
      opts: [`$\\frac{31}{2}$`, `$\\frac{33}{2}$`, `$\\frac{35}{2}$`, `$\\frac{37}{2}$`], ans: 1,
      exp: `設 $\\overline{AP}=\\overline{AQ}=x\\ (0\\lt x\\le 4)$。四邊形 $PQDC$ = 矩形 $ABCD$ − $\\triangle APQ$ − $\\triangle PBC$。<br>面積 $=24-\\frac{1}{2}x^2-\\frac{1}{2}\\times 6\\times(4-x)=-\\frac{1}{2}x^2+3x+12=-\\frac{1}{2}(x-3)^2+\\frac{33}{2}\\le\\frac{33}{2}$。當 $x=3$ 時有最大面積 $\\frac{33}{2}$。` },
    { id: 'math21-32', src: '模擬學力基測試題', q: `若二次函數 $y=ax^2-12x+b$，在 $x=-\\frac{3}{2}$ 時有極大值 10，則數對 $(a,b)$ 為何？`, img: '',
      opts: [`$(2,-3)$`, `$(-3,2)$`, `$(1,-4)$`, `$(-4,1)$`], ans: 3,
      exp: `對稱軸 $x=\\frac{12}{2a}=-\\frac{3}{2}\\Rightarrow a=-4$。設 $y=-4\\left(x+\\frac{3}{2}\\right)^2+10=-4x^2-12x+1$，比較得 $b=1$。所以 $(a,b)=(-4,1)$。` },
    { id: 'math21-33', src: '模擬學力基測試題', q: `如圖（開口向下、頂點在 y 軸右側、與 y 軸交於正向、與 x 軸交於兩點，且 $(1,f(1))$ 在 x 軸上方、$(-1,f(-1))$ 在 x 軸下方），$a\\neq 0$，$y=f(x)=ax^2+bx+c$，下列何者為正確？`,
      img: PS(-0.5, 1.25, 1.53, { oy: 85 }),
      opts: [`$a(a+b+c)>0$`, `$b(a-b+c)>0$`, `$c(a-b+c)>0$`, `$a(b^2-4ac)<0$`], ans: 3,
      exp: `開口向下 $a<0$；頂點在 y 軸右側 $\\Rightarrow ab<0\\Rightarrow b>0$；與 y 軸交於正向 $c>0$；與 x 軸交兩點 $b^2-4ac>0$。<br>$f(1)=a+b+c>0$，$f(-1)=a-b+c<0$。<br>(A) $a<0$ 且 $a+b+c>0$，乘積 $<0$ ✗；(B) $b>0$ 且 $a-b+c<0$，乘積 $<0$ ✗；(C) $c>0$ 且 $a-b+c<0$，乘積 $<0$ ✗；(D) $a<0$ 且 $b^2-4ac>0$，乘積 $<0$ ✓。` },
    { id: 'math21-34', src: '模擬學力基測試題', q: `拋物線方程式為 $y=(a-1)x^2+ax+a$，若使拋物線開口向上，且圖形均在 x 軸上方，則 $a$ 的範圍為何？`, img: '',
      opts: [`$a>1$`, `$a>\\frac{6}{5}$`, `$a>\\frac{4}{3}$`, `$a>\\frac{3}{2}$`], ans: 2,
      exp: `開口向上：$a-1>0\\Rightarrow a>1$。圖形均在 x 軸上方：$D<0$，$a^2-4(a-1)a<0\\Rightarrow -3a^2+4a<0\\Rightarrow a(3a-4)>0\\Rightarrow a>\\frac{4}{3}$ 或 $a<0$。取交集得 $a>\\frac{4}{3}$。` },
    { id: 'math21-35', src: '模擬學力基測試題', q: `有關於函數 $y=f(x)=ax^2+bx+c,\\ ac\\neq 0$ 之圖形的敘述，下列何者錯誤？`, img: '',
      opts: [`為一拋物線`, `與 x 軸至少有一個交點`, `當 $b^2=4ac$ 時，與 x 軸僅有一個交點`, `當 $b=0$ 時，與 x 軸的交點不可能只有一個`], ans: 1,
      exp: `當 $b^2-4ac<0$ 時，圖形與 x 軸沒有交點，所以 (B)「至少有一個交點」錯誤。(D)：$b=0$ 時 $D=-4ac$，若為 0 則 $ac=0$，與 $ac\\neq 0$ 矛盾，所以不可能只有一個交點，敘述正確。` },
    { id: 'math21-36', src: '模擬學力基測試題', q: `有關於函數 $y=f(x)=x^2-10x+24$ 的圖形，下列敘述何者正確？`, img: '',
      opts: [`圖形全部落在第一象限中`, `圖形有極小值出現在第二象限中`, `圖形不經過第三象限`, `圖形不經過第四象限`], ans: 2,
      exp: `$y=(x-5)^2-1$，$x=5$ 時有極小值 $-1$，頂點 $(5,-1)$ 在第四象限，所以 (A)(B)(D) 錯。令 $y=0$：$x=4$ 或 6，與 x 軸交於 $(4,0)$、$(6,0)$；令 $x=0$：$y=24$，與 y 軸交於 $(0,24)$。圖形不經過第三象限。` },
    { id: 'math21-37', src: '模擬學力基測試題', q: `在坐標平面上，若二次函數 $y=-3x^2+6x$ 的頂點 $A$ 到原點 $O$ 的距離為 $d$，則下列選項何者正確？`, img: '',
      opts: [`$2&lt;d<3$`, `$3&lt;d<4$`, `$4&lt;d<5$`, `$5&lt;d<6$`], ans: 1,
      exp: `$y=-3(x^2-2x+1)+3=-3(x-1)^2+3$，頂點 $A(1,3)$，$d=\\sqrt{1^2+3^2}=\\sqrt{10}$。因為 $9<10<16$，所以 $3&lt;d<4$。` },
    { id: 'math21-38', src: '模擬學力基測試題', q: `$y=(x-h)^2$ 之圖形與下列何函數之圖形對稱於 x 軸？`, img: '',
      opts: [`$y=(x+h)^2$`, `$y=x^2+h$`, `$y=x^2-h$`, `$y=-(x-h)^2$`], ans: 3,
      exp: `$y=(x-h)^2$ 頂點 $(h,0)$、開口向上。對稱於 x 軸的圖形頂點仍為 $(h,0)$，開口向下，即 $y=-(x-h)^2$（把 $y$ 換成 $-y$）。` },

    /* ===== 進階練習題 ===== */
    { id: 'math21-39', src: '進階練習題', q: `若二次函數 $y=(a+b)x^2+2cx-(a-b)$，在 $x=-\\frac{1}{2}$ 時，$y$ 有最小值 $-\\frac{a}{2}$，則 $a:b:c=$？`, img: '',
      opts: [`$1:1:1$`, `$1:2:3$`, `$2:1:3$`, `$1:3:4$`], ans: 0,
      exp: `有最小值，所以 $a+b>0$。對稱軸 $x=\\frac{-2c}{2(a+b)}=-\\frac{1}{2}\\Rightarrow a+b=2c$ ……①。<br>最小值 $-(a-b)-\\frac{c^2}{a+b}=-\\frac{a}{2}$。把 $c=\\frac{a+b}{2}$ 代入：$-(a-b)-\\frac{a+b}{4}=-\\frac{a}{2}$，兩邊乘 4：$-4a+4b-a-b=-2a$，$3b=3a$，$a=b$。代入①得 $2a=2c$，$a=c$。所以 $a:b:c=1:1:1$。` },
    { id: 'math21-40', src: '進階練習題', q: `二次函數 $y=x(36-x)$ 的最大值為何？`, img: '',
      opts: [`36`, `320`, `324`, `234`], ans: 2,
      exp: `$y=-x^2+36x=-(x^2-36x+18^2)+324=-(x-18)^2+324\\le 324$，最大值為 324。` },
    { id: 'math21-41', src: '進階練習題', q: `蘋果園裡種了 30 棵蘋果樹，平均每棵年產 400 個蘋果，若在此果園中每加種一棵蘋果樹，平均每棵年產量減少 10 個，則應種多少棵蘋果樹才能使年產量最多？`, img: '',
      opts: [`5 棵`, `15 棵`, `35 棵`, `45 棵`], ans: 2,
      exp: `設加種 $x$ 棵，年產量 $y=(30+x)(400-10x)=12000+100x-10x^2=-10(x-5)^2+12250\\le 12250$。$x=5$ 時產量最多，應種 $30+5=35$ 棵。` },
    { id: 'math21-42', src: '進階練習題', q: `下列有關二次函數 $y=-9\\left(x-\\frac{2}{3}\\right)^2+45$ 的敘述何者正確？`, img: '',
      opts: [`此函數圖形的開口向上`, `$y$ 的最小值為 45`, `$y$ 的最大值為 45`, `$y$ 的最大值為 44`], ans: 2,
      exp: `$x^2$ 項係數為 $-9<0$，圖形開口向下，有最大值，頂點 $\\left(\\frac{2}{3},45\\right)$，最大值為 45。` },
    { id: 'math21-43', src: '進階練習題', q: `俊影老師要利用 100 公尺長的繩子圍出一個矩形的花園，其邊長各為多少公尺才能使得圍成的面積最大呢？`, img: '',
      opts: [`25、25 公尺`, `20、30 公尺`, `22、28 公尺`, `18、32 公尺`], ans: 0,
      exp: `周長 100，長加寬為 50。設長為 $x$，寬為 $50-x$，面積 $=x(50-x)=-x^2+50x=-(x-25)^2+625\\le 625$。$x=25$ 時最大，邊長為 25、25 公尺。<br>（⚠️ 原講義標示答案為 (B)，但其詳解自己算出 $25\\times 25$，正確答案應為 (A)。）` },
    { id: 'math21-44', src: '進階練習題', q: `東蔘旅行社招攬香港旅遊兩天一夜的旅行團，為避免影響品質，人數以不超過 35 人為限，每人收費 5000 元。若人數不足 35 人，每減少 1 人則旅費加收 200 元，試問此旅行社最多共可收到多少旅費？`, img: '',
      opts: [`175000 元`, `180000 元`, `190000 元`, `195000 元`], ans: 1,
      exp: `設減少 $x$ 人，收入 $y=(35-x)(5000+200x)=175000+2000x-200x^2=-200(x-5)^2+180000\\le 180000$。$x=5$ 時最多收入 180000 元。` },
    { id: 'math21-45', src: '進階練習題', q: `若二次函數 $y=-x^2+2x+k-4$ 有最大值為 2，則 $k=$？`, img: '',
      opts: [`7`, `6`, `5`, `4`], ans: 2,
      exp: `$y=-(x^2-2x+1)+k-4+1=-(x-1)^2+(k-3)$，最大值 $k-3=2$，所以 $k=5$。` },
    { id: 'math21-46', src: '進階練習題', q: `北港溪整治工程中，水中汙泥深度為水深的 $\\frac{1}{3}$，則整條溪長度與水深的總和為 120 公尺，若將整條溪視為長方形，而每處理 1 平方公尺的汙泥費用為 5 萬元，則此工程費用最高多少元？`, img: '',
      opts: [`3600 萬元`, `4200 萬元`, `5400 萬元`, `6000 萬元`], ans: 3,
      exp: `設水深 $x$ 公尺，溪長 $(120-x)$ 公尺，汙泥深 $\\frac{1}{3}x$ 公尺。費用 $y=\\frac{1}{3}x(120-x)\\times 5=-\\frac{5}{3}(x^2-120x+3600)+6000=-\\frac{5}{3}(x-60)^2+6000\\le 6000$。最高為 6000 萬元。` },
    { id: 'math21-47', src: '進階練習題', q: `已知二次函數 $y=ax^2+k$，其中 $a<0$，$k>0$，則下列哪一個選項可能是此二次函數的圖形？`, img: '',
      opts: [`開口向上，頂點在 x 軸下方`, `開口向上，頂點在 x 軸上方`, `開口向下，頂點在 x 軸下方`, `開口向下，頂點在 x 軸上方（y 軸正向）`], ans: 3,
      exp: `$a<0\\to$ 拋物線開口向下；$k>0\\to$ 拋物線與 y 軸交於 y 軸上方（頂點 $(0,k)$ 在 x 軸上方）。故選 (D)。` },
    { id: 'math21-48', src: '進階練習題', q: `如圖(a)，在長度為 28 的 $\\overline{AB}$ 上取一點 $P$。用 $\\overline{AP}$ 圍成一個長方形 $PMNO$，其中 $\\overline{PM}=3\\overline{PO}$，再用 $\\overline{BP}$ 圍成一個正方形 $PVUT$，如圖(b)。已知 $\\overline{PO}=t$ 時，長方形與正方形的面積和有最小值 $s$，則 $s=$？`, img: '',
      opts: [`14`, `21`, `28`, `49`], ans: 1,
      exp: `$\\overline{PO}=t$，$\\overline{PM}=3t$，長方形周長 $=2(3t+t)=8t$，所以 $\\overline{AP}=8t$，$\\overline{BP}=28-8t$，正方形邊長 $\\frac{28-8t}{4}=7-2t$。<br>面積和 $S=3t\\cdot t+(7-2t)^2=3t^2+49-28t+4t^2=7t^2-28t+49=7(t-2)^2+21\\ge 21$。<br>當 $t=2$ 時有最小值 $s=21$。` }
  ]
};