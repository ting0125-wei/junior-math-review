/*
 * Unit 5 一元一次不等式（math5）
 * 勘誤紀錄（原講義有誤、本檔已修正，請老師覆核）：
 *  1. 性質：「封閉區間為有限解」不正確；遞移性(3)結論應為 a=b。
 *  2. 解題步驟：單純移項不變號，只有同乘除負數才變向。
 *  3. 「以上／以下」：講義主張不含本數，與一般課本及法規慣例（含本數）不同，已加註。
 *  4. 練習一代入值、講解五③題式、練習五最小整數值（-14）、講解六圖示端點。
 *  5. 練習七①、講解八①、練習八①、練習九∠D、講解十最少帳篷數（8）、練習十（17%）。
 *  6. 即時練習一(3)(4) 原題條件有誤，已改題；十分鐘練習三(2) 答案應為 17。
 *  7. 基測第1題改問原子筆（原選項無鉛筆正解 6）；進階第9題重複選項已替換。
 *  8. 基本觀念第7題選項誤植、第8題詳解算式已修正。
 */
window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

(function () {
  /* 數線：marks=[[x座標, 標籤, 是否實心(null=僅刻度)]]，segs=[[起,迄]] */
  function NL(marks, segs) {
    var s = '<svg viewBox="0 0 260 46" width="260" style="max-width:100%" fill="currentColor">' +
      '<line x1="8" y1="18" x2="248" y2="18" stroke="currentColor"/><path d="M256 18l-10-5v10z"/>';
    (segs || []).forEach(function (g) {
      s += '<line x1="' + g[0] + '" y1="18" x2="' + g[1] + '" y2="18" stroke="currentColor" stroke-width="4"/>';
    });
    marks.forEach(function (m) {
      s += '<line x1="' + m[0] + '" y1="12" x2="' + m[0] + '" y2="24" stroke="currentColor"/>';
      if (m[2] === true) s += '<circle cx="' + m[0] + '" cy="18" r="5"/>';
      if (m[2] === false) s += '<circle cx="' + m[0] + '" cy="18" r="5" class="fill-white dark:fill-slate-800" stroke="currentColor" stroke-width="2"/>';
      s += '<text x="' + m[0] + '" y="40" font-size="12" text-anchor="middle">' + m[1] + '</text>';
    });
    return s + '</svg>';
  }

  /* 天平：down 為 'L' 表示左盤較重，'E' 表示平衡 */
  function BAL(left, right, down, title) {
    var ly = down === 'L' ? 58 : 44, ry = down === 'L' ? 30 : 44;
    return '<svg viewBox="0 0 300 90" width="300" style="max-width:100%" fill="currentColor">' +
      '<text x="4" y="12" font-size="11">' + title + '</text>' +
      '<line x1="60" y1="' + ly + '" x2="240" y2="' + ry + '" stroke="currentColor" stroke-width="3"/>' +
      '<path d="M150 ' + ((ly + ry) / 2) + 'l-12 28h24z"/>' +
      '<text x="60" y="' + (ly - 8) + '" font-size="12" text-anchor="middle">' + left + '</text>' +
      '<text x="240" y="' + (ry - 8) + '" font-size="12" text-anchor="middle">' + right + '</text>' +
      '<text x="60" y="' + (ly + 16) + '" font-size="12" text-anchor="middle">甲(左)</text>' +
      '<text x="240" y="' + (ry + 16) + '" font-size="12" text-anchor="middle">乙(右)</text></svg>';
  }

  var graphChoices =
    '<div>(A)' + NL([[60, '0', null], [130, '1', false]], [[135, 245]]) + '</div>' +
    '<div>(B)' + NL([[60, '0', null], [180, '5', false]], [[185, 245]]) + '</div>' +
    '<div>(C)' + NL([[40, '0', null], [90, '1', false], [190, '5', false]], [[95, 185]]) + '</div>' +
    '<div>(D)' + NL([[40, '0', null], [90, '1', false], [190, '5', false]], [[8, 85], [195, 245]]) + '</div>';

  var rectSvg =
    '<svg viewBox="0 0 270 150" width="270" style="max-width:100%" fill="currentColor">' +
    '<rect x="30" y="20" width="200" height="100" fill="none" stroke="currentColor"/>' +
    '<polygon points="30,20 120,120 230,45" fill="currentColor" fill-opacity="0.25" stroke="currentColor"/>' +
    '<g font-size="13"><text x="16" y="18">A</text><text x="16" y="134">B</text><text x="234" y="134">C</text><text x="234" y="18">D</text>' +
    '<text x="116" y="134">E</text><text x="216" y="50">F</text><text x="70" y="146">x</text><text x="162" y="146">x+1</text>' +
    '<text x="240" y="36">1</text><text x="240" y="88">3</text></g></svg>';

  var cupSvg = (function () {
    var s = '<svg viewBox="0 0 300 110" width="300" style="max-width:100%" fill="currentColor">';
    [['步驟一', 0, 55], ['步驟二', 3, 35], ['步驟三', 5, 20]].forEach(function (c, i) {
      var x = 20 + i * 100;
      s += '<text x="' + (x + 30) + '" y="12" font-size="12" text-anchor="middle">' + c[0] + '</text>' +
        '<path d="M' + x + ' 20L' + (x + 12) + ' 95H' + (x + 48) + 'L' + (x + 60) + ' 20" fill="none" stroke="currentColor"/>' +
        '<line x1="' + (x + 7) + '" y1="' + c[2] + '" x2="' + (x + 53) + '" y2="' + c[2] + '" stroke="currentColor" stroke-dasharray="4"/>';
      for (var k = 0; k < c[1]; k++) s += '<circle cx="' + (x + 20 + (k % 3) * 11) + '" cy="' + (k < 3 ? 89 : 79) + '" r="5"/>';
    });
    return s + '<text x="250" y="108" font-size="11">溢出</text></svg>';
  })();

  window.MATH_DATA.math5 = {

    notes: `
<div class="${BC}">
  <h2 class="text-xl font-bold mb-2">Unit 5 一元一次不等式</h2>
  <h3 class="font-bold">能力指標</h3>
  <p>◎（A-4-3）能檢驗、判斷不等式的解並描述其意義。</p>
  <p>◎（A-4-4）能利用一次式解決生活情境中的問題。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力一：不等式的列式</h3>
  <p>數學式中出現 $\\gt$、$\\lt$、$\\ge$、$\\le$、$\\ne$ 等<span class="cloze">不等號</span>的式子，稱為不等式。</p>
  <div class="overflow-x-auto"><table class="w-full text-center border-collapse my-2" border="1">
    <tr><th>符號</th><th>$\\gt$</th><th>$\\lt$</th><th>$\\ge$</th><th>$\\le$</th><th>$\\ne$</th></tr>
    <tr><td rowspan="3">語意</td><td>大於</td><td>小於</td><td>大於等於</td><td>小於等於</td><td>不等於</td></tr>
    <tr><td><span class="cloze">超過</span></td><td><span class="cloze">未滿</span></td><td><span class="cloze">不小於</span></td><td><span class="cloze">不大於</span></td><td></td></tr>
    <tr><td>高於</td><td>低於</td><td>以上（含）</td><td>以下（含）</td><td></td></tr>
  </table></div>
  <p>題目語意需像數學符號一樣精確；語意不明確時應提出疑問。</p>
  <p>例：姚明身高在 210 公分（含）以上 $\\Rightarrow$ 身高 <span class="cloze">$\\ge 210$</span>。</p>
  <p>講義另將「210 公分以上」（未註記含）視為身高 $\\gt 210$。<b>注意：</b>一般國中課本與法規慣例中，「以上、以下」<span class="cloze">包含本數</span>，作答請依課本與授課老師的規定。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">一元一次不等式</h3>
  <ol class="list-decimal pl-5">
    <li>只含<span class="cloze">一個未知數</span>，且未知數最高次方為<span class="cloze">一次</span>，如 $ax+b\\lt 0$（$a\\ne 0$）。</li>
    <li>解通常是一個範圍。未限定解的種類時，範圍內的實數有<span class="cloze">無限多個</span>；若限定為整數等，解才可能是有限個。</li>
    <li>列式方法與一元一次方程式相似，要注意大小關係與題目<span class="cloze">未明說的條件</span>。</li>
  </ol>
  <p class="mt-2">例：鈍角等腰三角形的底角範圍？設底角 $x^\\circ$，頂角 $180^\\circ-2x^\\circ\\gt 90^\\circ$，得 $x\\lt 45$。別忘了角度為正，故 <span class="cloze">$0^\\circ\\lt x^\\circ\\lt 45^\\circ$</span>。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">滿足不等式的值</h3>
  <p><b>講解一：</b>$-1,0,1,2,\\frac{5}{2}$ 中，哪些滿足 $5x-7\\gt 2$？</p>
  <p>解：代入左式依序得 $-12,-7,-2,3,\\frac{11}{2}$，大於 2 的是 <span class="cloze">$2,\\ \\frac{5}{2}$</span>。</p>
  <p class="mt-2"><b>練習一：</b>$-8,0,8$ 中，哪些滿足 $2(x-3)+3\\gt (x-1)+3$？</p>
  <p>解：$x=-8$：$-19\\lt -6$（不成立）；$x=0$：$-3\\lt 2$（不成立）；$x=8$：$13\\gt 10$（成立）。答：<span class="cloze">8</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">依題意列出不等式</h3>
  <p><b>講解二：</b>宇宙明星高中入學標準：</p>
  <table class="w-full text-center my-2" border="1">
    <tr><th>學測分數</th><td>未滿 275</td><td>275（含）以上，未滿 285</td><td>285（含）以上</td></tr>
    <tr><th>錄取情形</th><td>未錄取</td><td>普通班</td><td>資優班</td></tr>
  </table>
  <p>① 芸婷錄取普通班，分數 $x$：<span class="cloze">$275\\le x\\lt 285$</span></p>
  <p>② 吟青分數 $y$ 未滿 275：<span class="cloze">$y\\lt 275$</span>（未錄取）</p>
  <p>③ 珮羚分數 $z$ 不小於 285：<span class="cloze">$z\\ge 285$</span>（資優班）</p>
  <p class="mt-2"><b>練習二：</b>NIKE 球鞋定價 $x$ 元打七折，可省 320～360 元；adidas 球鞋打八折（20% OFF）後促銷價 $y$ 元，可省 300～320 元。列出不等式。</p>
  <p>解：① <span class="cloze">$320\\le x-0.7x\\le 360$</span>　② 定價為 $1.25y$，故 <span class="cloze">$300\\le 1.25y-y\\le 320$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">不等式應用</h3>
  <p><b>講解三：</b>小華老師開車全程 105 公里，速限 50～70 公里/時（含），在速限內走完全程，花費時間最多相差幾分鐘？</p>
  <p>解：<span class="cloze">$t=\\frac{s}{v}$</span>。最短 $\\frac{105}{70}=1.5$ 時，最長 $\\frac{105}{50}=2.1$ 時，相差 $0.6$ 時 $=$ <span class="cloze">36 分鐘</span>。</p>
  <p class="mt-2"><b>練習三：</b>銳跑運動飲料每 1 公克含鈉 $2\\pm 0.5$ 毫克，一罐 150 公克，鈉含量 $x$ 公克的範圍？</p>
  <p>解：$150\\times 1.5=225$ 毫克，$150\\times 2.5=375$ 毫克，故 <span class="cloze">$0.225\\le x\\le 0.375$</span>。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力二：不等式的性質</h3>
  <h4 class="font-bold">遞移性（a、b、c 為實數）</h4>
  <ol class="list-decimal pl-5">
    <li>$a\\gt b$ 且 $b\\gt c$，則 <span class="cloze">$a\\gt c$</span></li>
    <li>$a\\ge b$ 且 $b\\ge c$，則 <span class="cloze">$a\\ge c$</span></li>
    <li>$a\\ge b$ 且 $b\\ge a$，則 <span class="cloze">$a=b$</span></li>
    <li>$a\\gt b$ 且 $b\\gt a$ 互相<span class="cloze">矛盾</span></li>
  </ol>
  <h4 class="font-bold mt-3">運算性質（設 $a\\gt b$）</h4>
  <ol class="list-decimal pl-5">
    <li>$a+c\\gt b+c$</li>
    <li>$a-c\\gt b-c$</li>
    <li>$c\\gt 0$：<span class="cloze">$ac\\gt bc,\\ \\frac{a}{c}\\gt\\frac{b}{c}$</span></li>
    <li>$c\\lt 0$：<span class="cloze">$ac\\lt bc,\\ \\frac{a}{c}\\lt\\frac{b}{c}$</span>（乘除負數，不等號<b>變向</b>）</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">不等式的數線圖示（空心不含、實心含）</h3>
  <p>$x\\gt k$</p>${NL([[120, 'k', false]], [[125, 245]])}
  <p>$x\\ge k$</p>${NL([[120, 'k', true]], [[120, 245]])}
  <p>$x\\lt k$</p>${NL([[120, 'k', false]], [[8, 115]])}
  <p>$x\\le k$</p>${NL([[120, 'k', true]], [[8, 120]])}
  <p>$|x|\\ge k$（$k\\ge 0$）$\\Leftrightarrow$ <span class="cloze">$x\\ge k$ 或 $x\\le -k$</span></p>${NL([[80, '-k', true], [180, 'k', true]], [[8, 80], [180, 245]])}
  <p>$|x|\\le k$（$k\\ge 0$）$\\Leftrightarrow$ <span class="cloze">$-k\\le x\\le k$</span></p>${NL([[80, '-k', true], [180, 'k', true]], [[80, 180]])}
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">遞移性與範圍運算</h3>
  <p><b>講解四：</b>a、b、c 為正整數，x、y、z 為負整數，$b\\gt a$、$c\\le a$、$x\\lt y$、$y\\le z$，比較 b、c 與 x、z。</p>
  <p>解：<span class="cloze">$b\\gt c$</span>；<span class="cloze">$x\\lt z$</span>。</p>
  <p class="mt-2"><b>練習四：</b>正數 a、b、c 滿足 $a=\\frac{1}{3}b$、$b=\\frac{1}{2}c$，比較大小。</p>
  <p>解：$a\\lt b$ 且 $b\\lt c$，故 <span class="cloze">$a\\lt b\\lt c$</span>。</p>
  <p class="mt-2"><b>講解五：</b>$-3\\lt a\\lt 5$，求範圍。</p>
  <p>① $-3a$：<span class="cloze">$-15\\lt -3a\\lt 9$</span></p>
  <p>② $4a-4$：<span class="cloze">$-16\\lt 4a-4\\lt 16$</span></p>
  <p>③ $7a-2$：<span class="cloze">$-23\\lt 7a-2\\lt 33$</span>（原講義解的是 $7-2a$：$-3\\lt 7-2a\\lt 13$）</p>
  <p class="mt-2"><b>練習五：</b>$1\\le a\\le 4$，求 $-3a-2$ 的最大、最小整數值。</p>
  <p>解：$-14\\le -3a-2\\le -5$，最大 <span class="cloze">$-5$</span>，最小 <span class="cloze">$-14$</span>。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">整數解與圖示</h3>
  <p><b>講解六：</b>滿足 $-1\\le x\\le k$ 的整數有 6 個，整數 $k$ 為何？</p>
  <p>解：整數解 $-1,0,1,2,3,4$，故 <span class="cloze">$k=4$</span>。</p>
  ${NL([[60, '-1', true], [90, '0', null], [210, '4', true]], [[60, 210]])}
  <p class="mt-2"><b>練習六：</b>$a\\lt x\\le b$（a、b 為整數）的整數解為 $-12,-11,-10,\\dots,0,1,2$，寫出不等式。</p>
  <p>解：<span class="cloze">$-13\\lt x\\le 2$</span></p>
  ${NL([[40, '-13', false], [180, '0', null], [210, '2', true]], [[45, 210]])}
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力三：一元一次不等式與應用</h3>
  <ol class="list-decimal pl-5">
    <li>認明題型：有兩個不等號時，拆成<span class="cloze">聯立不等式</span>；只有一個時，做法類似解方程式。</li>
    <li>有分數：全式乘以分母的<span class="cloze">最小公倍數</span>。</li>
    <li>有小數：全式乘以 <span class="cloze">$10^n$</span>。</li>
    <li>用分配律或去括號法則化簡。</li>
    <li>移項合併。單純移項不改變不等號方向；<span class="cloze">同乘或同除負數</span>時才要變向。</li>
    <li>最後檢查不等號方向（可代入一個數驗證）。</li>
  </ol>
  <h4 class="font-bold mt-3">$ax\\ge b$ 的解</h4>
  <table class="w-full text-center" border="1">
    <tr><th>條件</th><th>解</th></tr>
    <tr><td>$a\\gt 0$</td><td><span class="cloze">$x\\ge\\frac{b}{a}$</span></td></tr>
    <tr><td>$a\\lt 0$</td><td><span class="cloze">$x\\le\\frac{b}{a}$</span></td></tr>
    <tr><td>$a=0,\\ b\\le 0$</td><td><span class="cloze">任意實數</span></td></tr>
    <tr><td>$a=0,\\ b\\gt 0$</td><td><span class="cloze">無解</span></td></tr>
  </table>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">解一元一次不等式</h3>
  <p><b>講解七：</b></p>
  <p>① $8(x-1)\\le 3(2x-3)+4$：$8x-8\\le 6x-5$，<span class="cloze">$x\\le\\frac{3}{2}$</span></p>
  <p>② $3-(2x-1)\\ge\\frac{1}{2}(22x-\\frac{2}{3})$：$4-2x\\ge 11x-\\frac{1}{3}$，$\\frac{13}{3}\\ge 13x$，<span class="cloze">$x\\le\\frac{1}{3}$</span></p>
  <p class="mt-2"><b>練習七：</b></p>
  <p>① $\\frac{2}{3}x-1\\gt\\frac{6}{7}x-2$：$-\\frac{4}{21}x\\gt -1$，<span class="cloze">$x\\lt\\frac{21}{4}$</span></p>
  <p>② $2(x-3)\\lt 3(x+2)$：<span class="cloze">$x\\gt -12$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">解聯立不等式</h3>
  <p><b>講解八：</b></p>
  <p>① $7-x\\lt 14+2x\\le 4x+22$：由左段 $x\\gt -\\frac{7}{3}$，右段 $x\\ge -4$，取交集 <span class="cloze">$x\\gt -\\frac{7}{3}$</span></p>
  <p>② $2\\lt\\frac{2x-3}{5}\\le 8$：$10\\lt 2x-3\\le 40$，<span class="cloze">$\\frac{13}{2}\\lt x\\le\\frac{43}{2}$</span></p>
  <p class="mt-2"><b>練習八：</b></p>
  <p>① $7x-10\\le 3(-x-2)\\lt 10$：左段 $x\\le\\frac{2}{5}$，右段 $x\\gt -\\frac{16}{3}$，故 <span class="cloze">$-\\frac{16}{3}\\lt x\\le\\frac{2}{5}$</span></p>
  <p>② $-20\\lt -4x+6\\lt 20$：$-26\\lt -4x\\lt 14$，<span class="cloze">$-\\frac{7}{2}\\lt x\\lt\\frac{13}{2}$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">應用問題</h3>
  <p><b>講解九：</b>銳角 $\\triangle ABC$ 中 $\\angle A=\\angle C\\lt\\angle B$，求 $\\angle A$ 範圍。</p>
  <p>解：$\\angle B=180^\\circ-2\\angle A$。由 $\\angle B\\lt 90^\\circ$ 得 $\\angle A\\gt 45^\\circ$；由 $\\angle B\\gt\\angle A$ 得 $\\angle A\\lt 60^\\circ$。故 <span class="cloze">$45^\\circ\\lt\\angle A\\lt 60^\\circ$</span></p>
  <p class="mt-2"><b>練習九：</b>銳角 $\\triangle ABC$：$\\angle A\\lt\\angle B\\lt\\angle C$；鈍角 $\\triangle DEF$：$\\angle D\\lt\\angle E\\lt\\angle F$。求 A、C、D、F 的範圍。</p>
  <p>解：<span class="cloze">$0^\\circ\\lt\\angle A\\lt 60^\\circ$</span>、<span class="cloze">$60^\\circ\\lt\\angle C\\lt 90^\\circ$</span>、<span class="cloze">$90^\\circ\\lt\\angle F\\lt 180^\\circ$</span>。又 $\\angle D+\\angle E\\lt 90^\\circ$ 且 $\\angle D\\lt\\angle E$，故 <span class="cloze">$0^\\circ\\lt\\angle D\\lt 45^\\circ$</span></p>
  <p class="mt-2"><b>講解十：</b>露營時每頂帳篷睡 5 人，有 7 人沒得睡；每頂睡 6 人，有 1 頂沒睡滿（但有人睡）。帳篷最多、最少幾頂？</p>
  <p>解：設 $x$ 頂，人數 $5x+7$。$1\\le (5x+7)-6(x-1)\\lt 6$，得 $7\\lt x\\le 12$。最多 <span class="cloze">12</span> 頂，最少 <span class="cloze">8</span> 頂。</p>
  <p class="mt-2"><b>練習十：</b>1000 毫升、濃度 17% 的柳橙汁加水 $x$ 毫升後濃度降為 10%，求 $x$。</p>
  <p>解：$1000\\times 17\\%=10\\%\\times(1000+x)$，<span class="cloze">$x=700$</span>。若題目改為「濃度低於 10%」，則 $x\\gt 700$。</p>
</div>
`,

    traps: `
<li class="${TP}">⚠️ 不等式兩邊同乘或同除<b>負數</b>，不等號一定要變向；單純移項不用變向。</li>
<li class="${TP}">⚠️ 「超過、未滿」不含等號；「不小於、不大於、至少、至多」含等號。</li>
<li class="${TP}">⚠️ 「以上、以下」一般課本與法規慣例含本數；原講義主張未註記（含）則不含，考試前請向老師確認。</li>
<li class="${TP}">⚠️ 別漏掉隱藏條件：邊長與角度為正、人數與件數為整數、分數成績不超過滿分。</li>
<li class="${TP}">⚠️ 三角形邊長：兩邊差 $\\lt$ 第三邊 $\\lt$ 兩邊和。</li>
<li class="${TP}">⚠️ 範圍相減不可直接上下相減：先求 $-b$ 的範圍，再相加。</li>
<li class="${TP}">⚠️ 乘以分母公倍數時，<b>每一項</b>（含常數項與連不等式的每一段）都要乘。</li>
<li class="${TP}">⚠️ 連不等式若中間與兩端都有未知數，要拆成兩個不等式再取<b>交集</b>。</li>
<li class="${TP}">⚠️ 「有一間沒住滿」要寫成最後一間人數大於 0 且小於容量。</li>
<li class="${TP}">⚠️ 數線上空心圓表示不含端點，實心圓表示包含端點。</li>
<li class="${TP}">⚠️ 小偏方：解完後代一個範圍內、一個範圍外的數回原式檢查。</li>
<li class="${TP}">⚠️ 小偏方：$n$ 人選 $k$ 名，得票超過 $\\frac{\\text{總票數}}{k+1}$ 即篤定當選。</li>
`,

    lab: `
<div class="${BC}">
  <h3 class="font-bold mb-2">聯立不等式求解與數線</h3>
  <p class="text-sm mb-2">每列代表 $ax+b$ 與 $cx+d$ 的比較。只解一個時，取消勾選第二式。</p>
  <div data-row="1" class="grid grid-cols-5 gap-2 mb-2">
    <label>a<input type="number" step="any" data-k="a" value="2" class="${IN}"></label>
    <label>b<input type="number" step="any" data-k="b" value="-3" class="${IN}"></label>
    <label>符號<select data-k="op" class="${IN}"><option value="gt" selected>&gt;</option><option value="ge">≥</option><option value="lt">&lt;</option><option value="le">≤</option></select></label>
    <label>c<input type="number" step="any" data-k="c" value="0" class="${IN}"></label>
    <label>d<input type="number" step="any" data-k="d" value="1" class="${IN}"></label>
  </div>
  <label class="block mb-1"><input type="checkbox" data-use2 checked> 加入第二式</label>
  <div data-row="2" class="grid grid-cols-5 gap-2 mb-2">
    <label>a<input type="number" step="any" data-k="a" value="-1" class="${IN}"></label>
    <label>b<input type="number" step="any" data-k="b" value="8" class="${IN}"></label>
    <label>符號<select data-k="op" class="${IN}"><option value="gt">&gt;</option><option value="ge" selected>≥</option><option value="lt">&lt;</option><option value="le">≤</option></select></label>
    <label>c<input type="number" step="any" data-k="c" value="0" class="${IN}"></label>
    <label>d<input type="number" step="any" data-k="d" value="2" class="${IN}"></label>
  </div>
  <div data-out="solve" class="font-bold my-2" aria-live="polite"></div>
  <div data-out="line"></div>
</div>
<div class="${BC}">
  <h3 class="font-bold mb-2">範圍運算器：由 x 的範圍求 px + q</h3>
  <div class="grid grid-cols-2 gap-2">
    <label>x 下限<input type="number" step="any" data-r="lo" value="-3" class="${IN}"></label>
    <label>x 上限<input type="number" step="any" data-r="hi" value="5" class="${IN}"></label>
    <label><input type="checkbox" data-r="loInc"> 含下限</label>
    <label><input type="checkbox" data-r="hiInc"> 含上限</label>
    <label>p<input type="number" step="any" data-r="p" value="-3" class="${IN}"></label>
    <label>q<input type="number" step="any" data-r="q" value="0" class="${IN}"></label>
  </div>
  <div data-out="range" class="font-bold mt-2" aria-live="polite"></div>
</div>
`,

    labInit(root) {
      var $ = function (s) { return root.querySelector(s); };
      var fmt = function (v) { return String(Math.round(v * 10000) / 10000); };
      var num = function (el) { return el.value.trim() === '' ? NaN : Number(el.value); };
      var EPS = 1e-9;

      function one(row) {
        var g = function (k) { return $('[data-row="' + row + '"] [data-k="' + k + '"]'); };
        var A = num(g('a')) - num(g('c')), B = num(g('d')) - num(g('b')), op = g('op').value;
        if (!isFinite(A) || !isFinite(B)) return null;
        var r = { lo: -Infinity, hi: Infinity, loInc: false, hiInc: false, empty: false };
        if (A === 0) {
          var ok = op === 'gt' ? 0 > B : op === 'ge' ? 0 >= B : op === 'lt' ? 0 < B : 0 <= B;
          r.empty = !ok;
          return r;
        }
        var greater = op.charAt(0) === 'g', inc = op.charAt(1) === 'e';
        if (A < 0) greater = !greater;
        if (greater) { r.lo = B / A; r.loInc = inc; } else { r.hi = B / A; r.hiInc = inc; }
        return r;
      }

      function meet(s, t) {
        var r = { lo: s.lo, loInc: s.loInc, hi: s.hi, hiInc: s.hiInc };
        if (t.lo > r.lo) { r.lo = t.lo; r.loInc = t.loInc; } else if (t.lo === r.lo) r.loInc = r.loInc && t.loInc;
        if (t.hi < r.hi) { r.hi = t.hi; r.hiInc = t.hiInc; } else if (t.hi === r.hi) r.hiInc = r.hiInc && t.hiInc;
        r.empty = s.empty || t.empty || r.lo > r.hi || (r.lo === r.hi && !(r.loInc && r.hiInc));
        return r;
      }

      function text(r, v) {
        if (r.empty) return '無解';
        var L = isFinite(r.lo), H = isFinite(r.hi);
        if (!L && !H) return v + ' 為任意實數';
        if (L && H && r.lo === r.hi) return v + ' = ' + fmt(r.lo);
        if (L && H) return fmt(r.lo) + (r.loInc ? ' ≤ ' : ' < ') + v + (r.hiInc ? ' ≤ ' : ' < ') + fmt(r.hi);
        return L ? v + (r.loInc ? ' ≥ ' : ' > ') + fmt(r.lo) : v + (r.hiInc ? ' ≤ ' : ' < ') + fmt(r.hi);
      }

      function draw(r) {
        if (r.empty) return NL([], []);
        var L = isFinite(r.lo), H = isFinite(r.hi), marks = [];
        var same = L && H && r.lo === r.hi;
        var x1 = L ? (H && !same ? 70 : 130) : 8;
        var x2 = H ? (L && !same ? 190 : 130) : 245;
        if (L) marks.push([x1, fmt(r.lo), r.loInc]);
        if (H && !same) marks.push([x2, fmt(r.hi), r.hiInc]);
        return NL(marks, [[x1, x2]]);
      }

      function solve() {
        var use2 = $('[data-use2]').checked;
        $('[data-row="2"]').style.opacity = use2 ? '1' : '0.4';
        var s = one(1), t = use2 ? one(2) : { lo: -Infinity, hi: Infinity, loInc: false, hiInc: false, empty: false };
        if (!s || !t) {
          $('[data-out="solve"]').textContent = '請填入所有係數';
          $('[data-out="line"]').innerHTML = '';
          return;
        }
        var r = meet(s, t);
        $('[data-out="solve"]').textContent = '解：' + text(r, 'x');
        $('[data-out="line"]').innerHTML = draw(r);
      }

      function range() {
        var g = function (k) { return $('[data-r="' + k + '"]'); };
        var lo = num(g('lo')), hi = num(g('hi')), p = num(g('p')), q = num(g('q'));
        var li = g('loInc').checked, hI = g('hiInc').checked, out = $('[data-out="range"]');
        if (![lo, hi, p, q].every(isFinite)) { out.textContent = '請填入所有數值'; return; }
        if (lo > hi || (lo === hi && !(li && hI))) { out.textContent = '此 x 範圍內沒有任何數，請檢查上下限'; return; }
        if (p === 0) { out.textContent = 'px + q 恆等於 ' + fmt(q); return; }
        var r = p > 0
          ? { lo: p * lo + q, hi: p * hi + q, loInc: li, hiInc: hI }
          : { lo: p * hi + q, hi: p * lo + q, loInc: hI, hiInc: li };
        var min = r.loInc ? Math.ceil(r.lo - EPS) : Math.floor(r.lo + EPS) + 1;
        var max = r.hiInc ? Math.floor(r.hi + EPS) : Math.ceil(r.hi - EPS) - 1;
        out.textContent = text(r, 'px+q') + (p < 0 ? '（乘負數，上下限對調）' : '') +
          (min <= max ? '；整數值 ' + (max - min + 1) + ' 個，最小 ' + min + '，最大 ' + max : '；範圍內沒有整數');
      }

      function update() { solve(); range(); }
      root.querySelectorAll('input,select').forEach(function (el) {
        el.addEventListener('input', update);
        el.addEventListener('change', update);
      });
      update();
    },

    questions: [
      /* ── 十分鐘即時練習（一）── */
      { id: 'math5-1', src: '十分鐘即時練習（一）', q: `育杰的父親今年 $x$ 歲，五年後還不到退休年齡 65 歲，$x$ 的不等式為何？`, img: '', opts: [`$x+5\\le 65$`, `$x+5\\lt 65$`, `$x-5\\lt 65$`, `$x+5\\gt 65$`], ans: 1, exp: `五年後 $x+5$ 歲，「還不到」表示小於且不含等於：$x+5\\lt 65$。` },
      { id: 'math5-2', src: '十分鐘即時練習（一）', q: `洋芋片包裝標示重量為 $30\\pm 2$ 克，實際重量 $x$ 克的範圍為何？`, img: '', opts: [`$28\\lt x\\lt 32$`, `$x\\le 32$`, `$28\\le x\\le 32$`, `$30\\le x\\le 32$`], ans: 2, exp: `$30-2\\le x\\le 30+2$，即 $28\\le x\\le 32$。` },
      { id: 'math5-3', src: '十分鐘即時練習（一）', q: `已知 $a+3\\lt 0$，$b-3\\gt 0$，下列何者一定為正數？`, img: '', opts: [`$a+1$`, `$a+4$`, `$-b+2$`, `$b+5$`], ans: 3, exp: `$a\\lt -3$，$b\\gt 3$，所以 $b+5\\gt 8\\gt 0$。$a+1\\lt -2$；$a+4$ 不一定為正；$-b+2\\lt -1$。【勘誤】原題條件為 $b-3\\lt 0$，四個選項都不一定為正，已修正條件與第三選項。` },
      { id: 'math5-4', src: '十分鐘即時練習（一）', q: `$x$ 為整數。若滿足 $0\\le x\\le b$ 的解與滿足 $0\\le x\\lt a$ 的解個數一樣多（$a\\gt 0$，$b\\ge 0$），求 $a-b$ 的最大值。`, img: '', opts: [`$1$`, `$0$`, `$2$`, `$-1$`], ans: 0, exp: `設整數 $n\\le b\\lt n+1$，則 $0\\le x\\le b$ 有 $n+1$ 個整數解。$0\\le x\\lt a$ 也要有 $n+1$ 個，所以 $n\\lt a\\le n+1$。取 $a=n+1$、$b=n$，得 $a-b$ 最大值為 1。【勘誤】原題第二式為 $0\\le x\\le a$，此時 $a-b$ 沒有最大值 1，已改為 $0\\le x\\lt a$。` },
      { id: 'math5-5', src: '十分鐘即時練習（一）', q: `滿足 $x\\ge -3$ 且 $x\\lt -2$ 的整數 $x$ 有幾個？`, img: '', opts: [`0 個`, `1 個`, `2 個`, `無限多個`], ans: 1, exp: `$-3\\le x\\lt -2$，整數只有 $x=-3$，共 1 個。` },

      /* ── 十分鐘即時練習（二）── */
      { id: 'math5-6', src: '十分鐘即時練習（二）', q: `2、8、$x$ 為三角形三邊長，$x$ 為正整數，則 $x$ 可為何？`, img: '', opts: [`6、7、8、9、10`, `7、8、9`, `6、7、8`, `8、9、10`], ans: 1, exp: `$8-2\\lt x\\lt 8+2$，即 $6\\lt x\\lt 10$，故 $x=7,8,9$。` },
      { id: 'math5-7', src: '十分鐘即時練習（二）', q: `$3\\lt a\\lt 8$，$5\\lt b\\lt 10$。依序求 $a+b$、$a-b$、$3a+2b$、$b-a$ 的範圍（以下用（下限, 上限）表示，皆不含端點）。`, img: '', opts: [`(8,18)、(-2,-2)、(19,44)、(2,2)`, `(8,18)、(-7,3)、(19,44)、(-3,7)`, `(8,18)、(-3,7)、(19,44)、(-7,3)`, `(8,18)、(-7,3)、(15,48)、(-3,7)`], ans: 1, exp: `① $8\\lt a+b\\lt 18$。② $-10\\lt -b\\lt -5$，故 $-7\\lt a-b\\lt 3$。③ $9\\lt 3a\\lt 24$、$10\\lt 2b\\lt 20$，故 $19\\lt 3a+2b\\lt 44$。④ $-8\\lt -a\\lt -3$，故 $-3\\lt b-a\\lt 7$。` },
      { id: 'math5-8', src: '十分鐘即時練習（二）', q: `若 $-1\\lt a\\lt 0$，則 $a$、$-a$、$\\frac{1}{a}$ 中何者最大？`, img: '', opts: [`$a$`, `$\\frac{1}{a}$`, `$-a$`, `無法比較`], ans: 2, exp: `$-a\\gt 0\\gt a\\gt -1\\gt\\frac{1}{a}$，故 $-a$ 最大。` },
      { id: 'math5-9', src: '十分鐘即時練習（二）', q: `$-2\\lt a\\lt 1$，$P=1-2a$，求 $P$ 的範圍。`, img: '', opts: [`$-1\\lt P\\lt 5$`, `$-5\\lt P\\lt 1$`, `$-3\\lt P\\lt 3$`, `$-1\\le P\\le 5$`], ans: 0, exp: `同乘 $-2$：$-2\\lt -2a\\lt 4$；同加 1：$-1\\lt 1-2a\\lt 5$。` },
      { id: 'math5-10', src: '十分鐘即時練習（二）', q: `$-9\\le x\\le 5$，則 $|x|$ 的最大值為何？`, img: '', opts: [`5`, `4`, `14`, `9`], ans: 3, exp: `$|x|$ 是到原點的距離，$|-9|=9\\gt |5|=5$，最大值為 9。` },

      /* ── 十分鐘練習題（三）── */
      { id: 'math5-11', src: '十分鐘練習題（三）', q: `加油每滿 600 元贈面紙一盒。花 $x$ 元獲得 5 盒，$x$ 的範圍為何？`, img: '', opts: [`$3000\\lt x\\le 3600$`, `$3000\\le x\\lt 3600$`, `$3000\\le x\\le 3600$`, `$2400\\le x\\lt 3000$`], ans: 1, exp: `$600\\times 5\\le x\\lt 600\\times 6$，即 $3000\\le x\\lt 3600$。` },
      { id: 'math5-12', src: '十分鐘練習題（三）', q: `滿足 $-2\\lt\\frac{1}{3}(x+3)-1\\lt 6$ 的最大整數 $x$ 為何？`, img: '', opts: [`15`, `16`, `17`, `18`], ans: 2, exp: `$\\frac{1}{3}(x+3)-1=\\frac{x}{3}$，故 $-2\\lt\\frac{x}{3}\\lt 6$，$-6\\lt x\\lt 18$，最大整數為 17。【勘誤】原解答 15 是漏將 $-1$ 乘以 3。` },
      { id: 'math5-13', src: '十分鐘練習題（三）', q: `雅姿前 3 次週考為 65、76、83 分，想讓 4 次平均達 80 分（含）以上。滿分 100，第 4 次成績 $x$ 的範圍？`, img: '', opts: [`$96\\le x\\le 100$`, `$x\\ge 80$`, `$96\\lt x\\le 100$`, `$90\\le x\\le 100$`], ans: 0, exp: `$\\frac{65+76+83+x}{4}\\ge 80$，$224+x\\ge 320$，$x\\ge 96$。又 $x\\le 100$，故 $96\\le x\\le 100$。` },
      { id: 'math5-14', src: '十分鐘練習題（三）', q: `若 $a+5$、$a$、$a-5$ 為三角形三邊長，求 $a$ 的範圍。`, img: '', opts: [`$a\\gt 5$`, `$a\\gt 0$`, `$a\\gt 10$`, `$5\\lt a\\lt 10$`], ans: 2, exp: `邊長為正：$a\\gt 5$。兩短邊和大於最長邊：$a+(a-5)\\gt a+5$，$a\\gt 10$。取交集得 $a\\gt 10$。` },
      { id: 'math5-15', src: '十分鐘練習題（三）', q: `$a$ 為正整數且 $\\frac{1}{3}\\lt\\frac{6}{a}\\lt\\frac{3}{4}$，$a$ 有幾個？`, img: '', opts: [`8 個`, `9 個`, `10 個`, `11 個`], ans: 1, exp: `化成同分子：$\\frac{6}{18}\\lt\\frac{6}{a}\\lt\\frac{6}{8}$，故 $8\\lt a\\lt 18$，$a=9\\sim 17$，共 9 個。` },

      /* ── 基本觀念題 ── */
      { id: 'math5-16', src: '基本觀念題', q: `$2x-3\\gt 7\\gt 13-6x$ 的解，其圖示為下列何者？`, img: graphChoices, opts: ['圖 (A)', '圖 (B)', '圖 (C)', '圖 (D)'], ans: 1, exp: `左段 $2x\\gt 10$，$x\\gt 5$；右段 $6x\\gt 6$，$x\\gt 1$。交集為 $x\\gt 5$，選 (B)。` },
      { id: 'math5-17', src: '基本觀念題', q: `洗衣機最大洗衣量 30 公斤。媽媽要洗 $x$ 件被單（每件 2 公斤）和 13 公斤衣服，可列出何式？`, img: '', opts: [`$13x+2\\lt 30$`, `$13x+2\\le 30$`, `$2x+13\\lt 30$`, `$2x+13\\le 30$`], ans: 3, exp: `總重 $2x+13$，最大量可剛好 30 公斤，故 $2x+13\\le 30$。` },
      { id: 'math5-18', src: '基本觀念題', q: `承上題（$2x+13\\le 30$），下列何者<b>不可能</b>是這次洗的被單件數？`, img: '', opts: ['9 件', '8 件', '7 件', '6 件'], ans: 0, exp: `$2x\\le 17$，$x\\le 8.5$，故不可能是 9 件。` },
      { id: 'math5-19', src: '基本觀念題', q: `亭昀解 $-(x-3)\\gt 5x+1$，步驟如下，從哪一步開始出錯？<br>(一) $-x+3\\gt 5x+1$<br>(二) $-6x\\gt -2$<br>(三) $-6x\\div(-6)\\gt(-2)\\div(-6)$<br>(四) $x\\gt\\frac{1}{3}$`, img: '', opts: ['(一)', '(二)', '(三)', '沒有錯誤'], ans: 2, exp: `步驟(三)兩邊同除以 $-6$，不等號應變向。正確答案為 $x\\lt\\frac{1}{3}$。` },
      { id: 'math5-20', src: '基本觀念題', q: `三位同學體重為 66、62、$x$ 公斤，平均不超過 61 公斤，可列出何式？`, img: '', opts: [`$(66+62+x)\\div 2\\le 61$`, `$(x+62+66)\\cdot\\frac{1}{3}\\le 61$`, `$\\frac{x+62+66}{3}\\ge 61$`, `$\\frac{3(66+62+x)}{3}\\ge 61$`], ans: 1, exp: `平均為總和乘 $\\frac{1}{3}$；「不超過」即 $\\le$。` },
      { id: 'math5-21', src: '基本觀念題', q: `承上題（66、62、$x$ 公斤，平均不超過 61 公斤），仲寬的體重 $x$ 可能是？`, img: '', opts: ['58 公斤', '57 公斤', '56 公斤', '55 公斤'], ans: 3, exp: `$66+62+x\\le 183$，$x\\le 55$，只有 55 公斤符合。` },
      { id: 'math5-22', src: '基本觀念題', q: `$-2\\lt a\\lt 7$，$-7\\lt b\\lt 4$，求 $2a-3b$ 的範圍。`, img: '', opts: [`$-16\\lt 2a-3b\\lt 35$`, `$8\\lt 2a-3b\\lt -7$`, `$-16\\gt 2a-3b\\gt 35$`, `$8\\gt 2a-3b\\gt -7$`], ans: 0, exp: `$-4\\lt 2a\\lt 14$；$-12\\lt -3b\\lt 21$。相加得 $-16\\lt 2a-3b\\lt 35$。` },
      { id: 'math5-23', src: '基本觀念題', q: `下列哪一組 $(x,y)$ 是 $5x-y-3\\le 3x+y-2$ 的解？`, img: '', opts: [`$(1,1)$`, `$(2,1)$`, `$(-1,-2)$`, `$(1,0)$`], ans: 0, exp: `化簡得 $2x-2y\\le 1$，即 $2(x-y)\\le 1$。(A) $0\\le 1$ 成立；(B)(C)(D) 左式皆為 2，不成立。` },
      { id: 'math5-24', src: '基本觀念題', q: `解不等式 $1\\lt\\frac{3x-1}{2}\\le 2$。`, img: '', opts: [`$1\\lt x\\le\\frac{5}{2}$`, `$1\\lt x\\le\\frac{5}{3}$`, `$1\\lt x\\le\\frac{2}{5}$`, `$1\\lt x\\le\\frac{3}{5}$`], ans: 1, exp: `同乘 2：$2\\lt 3x-1\\le 4$；同加 1：$3\\lt 3x\\le 5$；故 $1\\lt x\\le\\frac{5}{3}$。` },
      { id: 'math5-25', src: '基本觀念題', q: `$2x-\\frac{5}{3}\\gt x+4$ 的最小整數解為何？`, img: '', opts: ['4', '5', '6', '7'], ans: 2, exp: `同乘 3：$6x-5\\gt 3x+12$，$x\\gt\\frac{17}{3}=5\\frac{2}{3}$，最小整數解為 6。` },
      { id: 'math5-26', src: '基本觀念題', q: `若 $4a-3b\\le -5$，比較 $b-\\frac{4}{3}a$ 與 $1\\frac{1}{2}$ 的大小。`, img: '', opts: [`$b-\\frac{4}{3}a\\gt 1\\frac{1}{2}$`, `$b-\\frac{4}{3}a\\ge 1\\frac{1}{2}$（可能相等）`, `$b-\\frac{4}{3}a\\lt 1\\frac{1}{2}$`, `$b-\\frac{4}{3}a\\le 1\\frac{1}{2}$`], ans: 0, exp: `同乘 $-\\frac{1}{3}$（變向）：$b-\\frac{4}{3}a\\ge\\frac{5}{3}$。因 $\\frac{5}{3}\\gt\\frac{3}{2}$，故 $b-\\frac{4}{3}a\\gt 1\\frac{1}{2}$。` },
      { id: 'math5-27', src: '基本觀念題', q: `$9\\le 3x\\le x-4$ 的解為何？`, img: '', opts: [`$x\\ge 3$ 或 $x\\le -2$`, `$x\\ge -2$`, `$x\\le 3$`, '無解'], ans: 3, exp: `$9\\le 3x$ 得 $x\\ge 3$；$3x\\le x-4$ 得 $x\\le -2$。兩者沒有交集，無解。` },

      /* ── 溫故歷屆基測試題 ── */
      { id: 'math5-28', src: '歷屆基測（95 基測一）', q: `小君帶 200 元買每枝 17 元的鉛筆和每枝 30 元的原子筆。鉛筆比原子筆多 3 枝，最多可買幾枝<b>原子筆</b>？`, img: '', opts: ['2', '3', '4', '5'], ans: 1, exp: `設原子筆 $x$ 枝：$30x+17(x+3)\\le 200$，$47x\\le 149$，$x\\le 3\\frac{8}{47}$，最多 3 枝（此時鉛筆 6 枝）。【勘誤】講義問「鉛筆」，但正解 6 不在選項中，故改問原子筆。` },
      { id: 'math5-29', src: '歷屆基測（95 基測一）', q: `$x=-3$ 可為下列哪一個不等式的解？`, img: '', opts: [`$5\\le 4-2x$`, `$3x+5\\ge -1$`, `$-2x-3\\ge 4$`, `$-3\\le -x-8$`], ans: 0, exp: `代入 $x=-3$：(A) $5\\le 10$ 成立；(B) $-4\\ge -1$ 不成立；(C) $3\\ge 4$ 不成立；(D) $-3\\le -5$ 不成立。` },
      { id: 'math5-30', src: '歷屆基測（95 基測二）', q: `甲箱重 47 公斤，比乙箱的 3 倍重，比乙箱的 4 倍輕。乙箱重 $x$ 公斤，可得何關係式？`, img: '', opts: [`$x\\gt\\frac{47}{3}$`, `$x\\lt\\frac{47}{4}$`, `$\\frac{47}{4}\\lt x\\lt\\frac{47}{3}$`, `$\\frac{47}{3}\\lt x\\lt 47$`], ans: 2, exp: `$3x\\lt 47\\lt 4x$，故 $\\frac{47}{4}\\lt x\\lt\\frac{47}{3}$。` },
      { id: 'math5-31', src: '歷屆基測（95 基測二）', q: `如圖(一)天平平衡，甲盤放方塊（每個重 $x$），乙盤放砝碼（每個重 $y$），$x\\lt y$。哪個操作可使天平呈圖(二)（甲盤下沉）？`, img: BAL('□□…□□', '砝碼…砝碼', 'E', '圖(一)') + BAL('？', '？', 'L', '圖(二)'), opts: ['甲加 6 個方塊，乙加 6 個砝碼', '甲加 4 個方塊，乙加 5 個砝碼', '甲取出 3 個方塊，乙取出 3 個砝碼', '甲取出 3 個方塊，乙加 4 個砝碼'], ans: 2, exp: `原本甲＝乙。因 $x\\lt y$，所以 $3x\\lt 3y$。兩邊分別取走後，甲剩「原重 $-3x$」大於乙剩「原重 $-3y$」，甲盤下沉。其他選項都使乙盤較重。` },
      { id: 'math5-32', src: '歷屆基測（94 基測一）', q: `① 450 mL 的杯子裝 300 mL 水。② 放入三顆相同玻璃珠，水沒有滿。③ 再加兩顆，水滿溢出。一顆玻璃珠體積在哪個範圍？（1 mL＝1 $\\text{cm}^3$）`, img: cupSvg, opts: [`30 $\\text{cm}^3$ 以上，50 $\\text{cm}^3$ 以下`, `50 $\\text{cm}^3$ 以上，70 $\\text{cm}^3$ 以下`, `70 $\\text{cm}^3$ 以上，90 $\\text{cm}^3$ 以下`, `90 $\\text{cm}^3$ 以上，110 $\\text{cm}^3$ 以下`], ans: 0, exp: `設一顆 $x$。三顆未滿：$3x\\lt 150$，$x\\lt 50$；五顆溢出：$5x\\gt 150$，$x\\gt 30$。故 $30\\lt x\\lt 50$。` },
      { id: 'math5-33', src: '歷屆基測（94 基測二）', q: `下列何者為 $\\frac{1}{2}x-\\frac{1}{3}y\\gt 0$ 的解？`, img: '', opts: [`$x=3,\\ y=2$`, `$x=2,\\ y=3$`, `$x=-3,\\ y=-2$`, `$x=-2,\\ y=-3$`], ans: 0, exp: `(A) $\\frac{3}{2}-\\frac{2}{3}=\\frac{5}{6}\\gt 0$ 成立。(B) 值為 0；(C) 值為 $-\\frac{5}{6}$；(D) 值為 0，皆不成立。` },
      { id: 'math5-34', src: '歷屆基測（94 基測一）', q: `天平三種情形如圖（左盤皆下沉）。球形、方形、錐形積木重量為 $x,y,z$，其大小關係為何？`, img: BAL('■■▲', '■▲▲', 'L', '情形一（●=x ■=y ▲=z）') + BAL('■■■▲', '■■▲●', 'L', '情形二') + BAL('■▲▲●', '■▲●●', 'L', '情形三'), opts: [`$x\\gt y\\gt z$`, `$y\\gt z\\gt x$`, `$y\\gt x\\gt z$`, `$z\\gt y\\gt x$`], ans: 1, exp: `情形一：$2y+z\\gt y+2z$，得 $y\\gt z$。情形二：$3y+z\\gt x+2y+z$，得 $y\\gt x$。情形三：$x+y+2z\\gt 2x+y+z$，得 $z\\gt x$。故 $y\\gt z\\gt x$。` },

      /* ── 模擬學力基測試題 ── */
      { id: 'math5-35', src: '模擬學力基測', q: `哪一個數是 $x+\\frac{120}{119}+\\frac{1000}{999}\\le 0$ 的解？`, img: '', opts: [`$0$`, `$-1$`, `$-2$`, `$-3$`], ans: 3, exp: `$x\\le -(2+\\frac{1}{119}+\\frac{1}{999})$，右式略小於 $-2$，只有 $-3$ 符合。` },
      { id: 'math5-36', src: '模擬學力基測', q: `下列哪一個不等式的範圍<b>完全不在</b>圖①、②的圖示範圍中？`, img: '<div>①' + NL([[70, '2', true], [190, '10', false]], [[70, 185]]) + '</div><div>②' + NL([[70, '-3', false]], [[75, 245]]) + '</div>', opts: [`$2\\le x\\lt 10$`, `$x\\le -3$`, `$-3\\lt x$`, `$-3\\lt x\\le 3$`], ans: 1, exp: `① 表示 $2\\le x\\lt 10$，② 表示 $x\\gt -3$。$x\\le -3$ 與兩圖皆無重疊。` },
      { id: 'math5-37', src: '模擬學力基測', q: `令 $k=1\\frac{999}{1000}$，比較 $k^5$ 和 $k^4$。`, img: '', opts: [`$k^5\\gt k^4$`, `$k^5\\lt k^4$`, `$k^5\\le k^4$`, `$k^5=k^4$`], ans: 0, exp: `$k\\gt 1$，$k^4\\gt 0$，兩邊同乘 $k^4$ 得 $k^5\\gt k^4$。` },
      { id: 'math5-38', src: '模擬學力基測', q: `同時滿足 $2x-\\frac{3}{2}\\gt -x+\\frac{1}{2}$ 及 $x-\\frac{2}{3}\\lt -\\frac{x}{3}+1$ 的解為何？`, img: '', opts: [`$\\frac{5}{4}\\lt x\\lt\\frac{2}{3}$`, `$\\frac{2}{3}\\lt x\\lt\\frac{5}{4}$`, `$-\\frac{2}{3}\\lt x\\lt -\\frac{5}{4}$`, `$-\\frac{2}{3}\\lt x\\lt\\frac{5}{4}$`], ans: 1, exp: `第一式 $3x\\gt 2$，$x\\gt\\frac{2}{3}$。第二式 $\\frac{4}{3}x\\lt\\frac{5}{3}$，$x\\lt\\frac{5}{4}$。故 $\\frac{2}{3}\\lt x\\lt\\frac{5}{4}$。` },
      { id: 'math5-39', src: '模擬學力基測', q: `若 $-3$ 為不等式 $mx-9\\ge x-2$ 的一個解，則？`, img: '', opts: [`$m\\ge -\\frac{4}{3}$`, `$m\\le -\\frac{4}{3}$`, `$m\\ge -\\frac{3}{4}$`, `$m\\le -\\frac{3}{4}$`], ans: 1, exp: `代入 $x=-3$：$-3m-9\\ge -5$，$-3m\\ge 4$，$m\\le -\\frac{4}{3}$。` },
      { id: 'math5-40', src: '模擬學力基測', q: `三角形三邊長為 $a-3$、$26-a$、$2a-7$，$a$ 為整數，則 $a$ 有幾個？`, img: '', opts: ['2 個', '3 個', '4 個', '5 個'], ans: 3, exp: `$(a-3)+(2a-7)\\gt 26-a$ 得 $a\\gt 9$；$(a-3)+(26-a)\\gt 2a-7$ 得 $a\\lt 15$；$(26-a)+(2a-7)\\gt a-3$ 恆成立。邊長皆為正。故 $a=10,11,12,13,14$，共 5 個。` },
      { id: 'math5-41', src: '模擬學力基測', q: `便當裝箱，若每箱 14 個餘 36 個；若每箱 18 個，最後一箱裝不滿（但有裝）。箱數至多 $a$、至少 $b$，則 $a-b=$？`, img: '', opts: ['3', '4', '5', '6'], ans: 0, exp: `設 $x$ 箱：$18(x-1)\\lt 14x+36\\lt 18x$。得 $9\\lt x\\lt 13\\frac{1}{2}$，$a=13$、$b=10$，$a-b=3$。` },
      { id: 'math5-42', src: '模擬學力基測', q: `商品照成本加 25% 定價。MP4 照定價便宜 500 元售出，仍可賺成本的 5%（含）以上，成本最少多少元？`, img: '', opts: ['1999 元', '2000 元', '2500 元', '3000 元'], ans: 2, exp: `設成本 $x$：$(1.25x-500)-x\\ge 0.05x$，$0.2x\\ge 500$，$x\\ge 2500$。` },
      { id: 'math5-43', src: '模擬學力基測', q: `三角形底長 10 公分，高 $(2x-7)$ 公分，面積不大於 $(5x+20)$ 平方公分，求 $x$ 的範圍。`, img: '', opts: [`$\\frac{7}{2}\\le x\\le 11$`, `$\\frac{7}{2}\\lt x\\le 11$`, `$\\frac{7}{3}\\le x\\le 11$`, `$\\frac{7}{3}\\lt x\\le 11$`], ans: 1, exp: `高為正：$x\\gt\\frac{7}{2}$。面積：$\\frac{1}{2}\\times 10\\times(2x-7)\\le 5x+20$，$x\\le 11$。故 $\\frac{7}{2}\\lt x\\le 11$。` },
      { id: 'math5-44', src: '模擬學力基測', q: `入場券 50 人（含）以上打八折，100 人（含）以上打七折。兩班人數在 50 到 100 之間，最少幾人時買 100 張反而便宜？`, img: '', opts: ['66', '77', '88', '99'], ans: 2, exp: `設 $x$ 人，原價相同：$0.8x\\gt 100\\times 0.7$，$x\\gt 87.5$，最少 88 人。` },

      /* ── 進階練習題 ── */
      { id: 'math5-45', src: '進階練習題', q: `甲、乙、丙皆小於 0，且甲＞乙。正確的有哪些？<br>① 甲＋丙＞乙＋丙　② 甲×丙＞乙×丙　③ 甲÷丙＞乙÷丙<br>④（甲－乙）÷丙＞0　⑤（甲－乙）×丙＜0　⑥ 甲÷乙＞0`, img: '', opts: ['①③④', '②③⑤', '③④⑥', '①⑤⑥'], ans: 3, exp: `① 同加丙，成立。②③ 丙為負數應變向，錯。甲－乙＞0 且丙＜0，故④錯、⑤對。⑥ 負數除以負數為正，對。` },
      { id: 'math5-46', src: '進階練習題', q: `4% 食鹽水 300 公克與多少公克（含）以上的 9% 食鹽水混合，濃度可達 6%（含）以上？`, img: '', opts: ['100', '153', '200', '253'], ans: 2, exp: `$300\\times 0.04+0.09x\\ge 0.06(300+x)$，$0.03x\\ge 6$，$x\\ge 200$。` },
      { id: 'math5-47', src: '進階練習題', q: `某選區有 12000 張選票，10 位候選人選 3 位。花媽至少要得幾票才能篤定當選？`, img: '', opts: ['2998', '2999', '3000', '3001'], ans: 3, exp: `設得 $x$ 票。要讓另外 3 人不可能都不低於她：$(3+1)x\\gt 12000$，$x\\gt 3000$，最少 3001 票。` },
      { id: 'math5-48', src: '進階練習題', q: `解 $\\begin{cases}3x+71\\lt 25x+5\\\\8x+5\\gt 12x-15\\end{cases}$`, img: '', opts: [`$3\\lt x\\lt 5$`, `$3\\gt x\\gt 5$`, `$3\\lt x\\lt 7$`, `$7\\gt x\\gt 5$`], ans: 0, exp: `第一式 $66\\lt 22x$，$x\\gt 3$；第二式 $20\\gt 4x$，$x\\lt 5$。故 $3\\lt x\\lt 5$。` },
      { id: 'math5-49', src: '進階練習題', q: `如圖，長方形 ABCD 中，$BE=x$、$EC=x+1$、$DF=1$、$FC=3$。若長方形周長小於 50，斜線 $\\triangle AEF$ 面積不小於 16，求 $x$ 的範圍。`, img: rectSvg, opts: [`$2\\le x\\lt 8$`, `$4\\le x\\lt 10$`, `$6\\le x\\lt 12$`, `$8\\le x\\lt 14$`], ans: 1, exp: `斜線面積 $=4(2x+1)-\\frac{4x}{2}-\\frac{3(x+1)}{2}-\\frac{2x+1}{2}=\\frac{7}{2}x+2$。周長 $2(2x+5)\\lt 50$ 得 $x\\lt 10$；$\\frac{7}{2}x+2\\ge 16$ 得 $x\\ge 4$。故 $4\\le x\\lt 10$。` },
      { id: 'math5-50', src: '進階練習題', q: `學生住宿舍，每間住 4 人餘 19 人；每間住 6 人，則有一間有人住但沒住滿。宿舍可能有幾間（寫出所有答案）？`, img: '', opts: ['8、9、10 間', '9、10、11 間', '10、11、12 間', '11、12、13 間'], ans: 2, exp: `設 $x$ 間：$6(x-1)\\lt 4x+19\\lt 6x$，得 $9.5\\lt x\\lt 12.5$，故 $x=10,11,12$。` },
      { id: 'math5-51', src: '進階練習題', q: `鉛筆分給學生，每人 3 枝，最後一人分得 1 枝（含）以上但不到 3 枝；每人 4 枝，恰有 4 人沒分到。學生人數 $x$？`, img: '', opts: [`$9\\le x\\le 10$`, `$10\\le x\\le 11$`, `$12\\le x\\le 13$`, `$14\\le x\\le 15$`], ans: 3, exp: `鉛筆共 $4(x-4)$ 枝：$3(x-1)+1\\le 4(x-4)\\le 3(x-1)+2$。得 $14\\le x\\le 15$，學生 14 或 15 人。` },
      { id: 'math5-52', src: '進階練習題', q: `鄧校長上班，前 6 公里時速 30 公里，之後時速 50 公里，到校時間不超過 30 分鐘。家離學校最遠幾公里？`, img: '', opts: ['21', '22', '23', '24'], ans: 0, exp: `設 6 公里後路程 $x$：$\\frac{6}{30}+\\frac{x}{50}\\le\\frac{1}{2}$，$10+x\\le 25$，$x\\le 15$。最遠 $6+15=21$ 公里。` },
      { id: 'math5-53', src: '進階練習題', q: `$-1\\lt x\\lt 3$ 且 $P=\\frac{1}{2}(6-3x)+\\frac{1}{2}$，求 $P$ 的範圍。`, img: '', opts: [`$5\\lt P\\lt 7$`, `$-5\\lt P\\lt 1$`, `$-1\\lt P\\lt 5$`, `$5\\lt P\\lt 9$`], ans: 2, exp: `$-9\\lt -3x\\lt 3$，$-3\\lt 6-3x\\lt 9$，$-\\frac{3}{2}\\lt\\frac{1}{2}(6-3x)\\lt\\frac{9}{2}$，加 $\\frac{1}{2}$ 得 $-1\\lt P\\lt 5$。【勘誤】原講義兩個選項內容相同，已替換其中一個。` },
      { id: 'math5-54', src: '進階練習題', q: `山路長 $x$ 公里，上山時速 3 公里，原路下山時速 5 公里，來回不超過 6 小時。可列出何式？`, img: '', opts: [`$3x+5x\\lt 6$`, `$3x+5x\\le 6$`, `$\\frac{x}{3}+\\frac{x}{5}\\lt 6$`, `$\\frac{x}{3}+\\frac{x}{5}\\le 6$`], ans: 3, exp: `時間＝距離÷速率。上山 $\\frac{x}{3}$ 小時，下山 $\\frac{x}{5}$ 小時；「不超過」表示 $\\le$，故 $\\frac{x}{3}+\\frac{x}{5}\\le 6$（解得 $x\\le\\frac{45}{4}$）。` }
    ]
  };
})();
