/*
 * Unit 18 三角形的幾何推理（能力指標 S-4-01、S-4-09）
 *
 * 轉換時對原講義所做的校訂（請老師覆核）：
 *  1. 進階練習第 3 題：題目數據互相矛盾（邊長 6、5、4 的面積約 9.92，不是 15）。
 *     題目與答案照原文保留，詳解中已加註。
 *  2. 即時練習（能力二）第 2 題：依已知邊長，正確對應應為 △ABC ≅ △QRP。詳解中已加註。
 *  3. 能力二練習二的「BC = CE」更正為「BC = ED」。
 *  4. 能力二練習三的「CEOF」更正為「CEDF」；講解三的全等性質由 AAS 更正為 ASA。
 *  5. 錯字：享用→想用、起圖形→圖形、可始可→可、後度→厚度、和事→和為。
 */
window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

/* SVG 產生器：shapes 為圖形元素字串；labels 為 [x, y, 文字] 陣列 */
var m18Svg = function (w, h, shapes, labels) {
  var t = (labels || []).map(function (l) {
    return '<text x="' + l[0] + '" y="' + l[1] + '">' + l[2] + '</text>';
  }).join('');
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="w-full max-w-xs mx-auto my-2" role="img" aria-label="幾何圖形">' +
    '<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">' + shapes + '</g>' +
    '<g fill="currentColor" font-size="12" text-anchor="middle">' + t + '</g></svg>';
};
var m18P = function (d) { return '<path d="' + d + '"/>'; };
var m18D = function (d) { return '<path d="' + d + '" stroke-dasharray="4 3"/>'; };
var m18C = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; };
var m18Dot = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="2.5" fill="currentColor"/>'; };

/* 重複使用的圖形 */
var m18FigQuad = m18Svg(200, 150,
  m18P('M20 130H180L121 29H38Z M20 130L121 29 M121 29L113 91 M121 29L59 54') + m18Dot(113, 91) + m18Dot(59, 54),
  [[12, 142, 'C'], [188, 142, 'B'], [128, 24, 'A'], [30, 24, 'D'], [113, 106, 'P'], [48, 58, 'Q']]);
var m18FigDH = m18Svg(170, 170,
  m18P('M56 21L30 150H140Z M56 21L85 150 M30 150L107 100 M85 150L107 100'),
  [[54, 15, 'A'], [20, 160, 'B'], [150, 160, 'C'], [85, 164, 'D'], [118, 99, 'H']]);

/* 能力一、能力二的重點圖形 */
var m18FigIn = m18Svg(200, 160,
  m18P('M100 15L20 140H180Z') + m18D('M100 15L100 140 M20 140L138 74 M180 140L62 74') + m18C(100, 94, 45),
  [[100, 11, 'A'], [12, 152, 'B'], [188, 152, 'C'], [111, 92, 'I'], [100, 155, 'D'], [150, 72, 'E'], [50, 72, 'F']]);
var m18FigOut = m18Svg(200, 190,
  m18P('M120 21L32 135H168Z M100 95L120 21 M100 95L32 135 M100 95L168 135') + m18C(100, 95, 77),
  [[125, 15, 'A'], [22, 146, 'B'], [178, 146, 'C'], [92, 92, 'O']]);
var m18FigG = m18Svg(200, 160,
  m18P('M100 15L20 140H180Z M100 15V140 M20 140L140 77 M180 140L60 77') + m18Dot(100, 98),
  [[100, 11, 'A'], [12, 152, 'B'], [188, 152, 'C'], [100, 155, 'D'], [151, 76, 'E'], [49, 76, 'F'], [108, 94, 'G']]);

window.MATH_DATA.math18 = {

notes: `
<div class="${BC}">
  <h2 class="text-xl font-bold mb-2">Unit 18　三角形的幾何推理</h2>
  <p class="mb-1"><b>能力指標</b></p>
  <ul class="list-disc pl-5">
    <li>S-4-01：能根據給定的性質作局部推理。</li>
    <li>S-4-09：能根據直尺、圓規操作過程的敘述，完成尺規作圖。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力一：三角形的內心、外心、重心</h3>
  <div class="overflow-x-auto">
  <table class="w-full text-sm border-collapse text-center">
    <thead><tr>
      <th class="border p-2"></th><th class="border p-2">內心 $I$</th><th class="border p-2">外心 $O$</th><th class="border p-2">重心 $G$</th>
    </tr></thead>
    <tbody>
      <tr><th class="border p-2">定義</th>
        <td class="border p-2">三<span class="cloze">內角平分線</span>的交點（內切圓圓心）</td>
        <td class="border p-2">三邊<span class="cloze">垂直平分線</span>的交點（外接圓圓心）</td>
        <td class="border p-2">三<span class="cloze">中線</span>的交點</td></tr>
      <tr><th class="border p-2">位置</th>
        <td class="border p-2">恆在三角形<span class="cloze">內部</span></td>
        <td class="border p-2">銳角：內部<br>直角：<span class="cloze">斜邊中點</span><br>鈍角：<span class="cloze">外部</span></td>
        <td class="border p-2">恆在三角形<span class="cloze">內部</span></td></tr>
      <tr><th class="border p-2">性質</th>
        <td class="border p-2">到<span class="cloze">三邊</span>等距離</td>
        <td class="border p-2">到<span class="cloze">三頂點</span>等距離</td>
        <td class="border p-2">較靠近邊（距邊中點為 <span class="cloze">$\\frac{1}{3}$</span> 中線長）</td></tr>
    </tbody>
  </table>
  </div>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">內心公式</h3>
  ${m18FigIn}
  <ol class="list-decimal pl-5 space-y-1">
    <li>$\\overline{ID}=\\overline{IE}=\\overline{IF}=r$（內切圓半徑）</li>
    <li>$\\triangle ABI:\\triangle BCI:\\triangle ACI=$ <span class="cloze">$\\overline{AB}:\\overline{BC}:\\overline{AC}$</span></li>
    <li>$\\angle BIC=$ <span class="cloze">$90^\\circ+\\frac{1}{2}\\angle BAC$</span></li>
    <li>$\\triangle ABC$ 面積 $=$ <span class="cloze">$r\\times s$</span>，其中 $s=\\frac{1}{2}\\times$ 周長</li>
    <li>直角三角形內切圓半徑 $=$ <span class="cloze">$\\frac{1}{2}$（兩股和 $-$ 斜邊）</span></li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">外心公式</h3>
  ${m18FigOut}
  <ol class="list-decimal pl-5 space-y-1">
    <li>$\\overline{OA}=\\overline{OB}=\\overline{OC}=R$（外接圓半徑）</li>
    <li>當 $\\angle A\\lt 90^\\circ$：$\\angle BOC=$ <span class="cloze">$2\\angle A$</span><br>
        當 $\\angle A\\gt 90^\\circ$：$\\angle BOC=$ <span class="cloze">$360^\\circ-2\\angle A$</span></li>
    <li>正三角形邊長 $a$：外心到頂點距離 <span class="cloze">$\\frac{\\sqrt{3}}{3}a$</span>，外心到邊距離 <span class="cloze">$\\frac{\\sqrt{3}}{6}a$</span></li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">重心公式</h3>
  ${m18FigG}
  <ol class="list-decimal pl-5 space-y-1">
    <li>$\\overline{AG}=$ <span class="cloze">$\\frac{2}{3}\\overline{AD}$</span>，$\\overline{DG}=$ <span class="cloze">$\\frac{1}{3}\\overline{AD}$</span>（另兩條中線比例相同）</li>
    <li>$\\triangle ABG=\\triangle BCG=\\triangle ACG=$ <span class="cloze">$\\frac{1}{3}$</span> $\\triangle ABC$</li>
    <li>$\\triangle AFG=\\triangle BFG=\\triangle AEG=\\triangle CEG=\\triangle BDG=\\triangle CDG=$ <span class="cloze">$\\frac{1}{6}$</span> $\\triangle ABC$</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【內心】講解一（94 基測一）</h3>
  <p>四邊形 $ABCD$ 中，$\\angle B=60^\\circ$、$\\angle DCB=80^\\circ$、$\\angle D=100^\\circ$。若 $P$、$Q$ 分別為 $\\triangle ABC$ 與 $\\triangle ACD$ 的內心，求 $\\angle PAQ$。</p>
  ${m18FigQuad}
  <p>$\\angle DAB=360^\\circ-60^\\circ-80^\\circ-100^\\circ=120^\\circ$</p>
  <p>內心在角平分線上，所以 $\\angle PAQ=\\frac{1}{2}\\angle CAB+\\frac{1}{2}\\angle DAC=\\frac{1}{2}\\angle DAB=$ <span class="cloze">$60^\\circ$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【內心】練習一</h3>
  <p>$O$ 為 $\\triangle ABC$ 的內心，$\\overline{CD}$ 為 $\\angle ACE$ 的角平分線（$B$、$O$、$D$ 共線）。若 $\\angle D=35^\\circ$，求 $\\angle A$。</p>
  ${m18Svg(220, 140, m18P('M85 42L20 120H200 M85 42L130 120 M20 120L170 50 M170 50L130 120 M81 92L130 120'),
    [[85, 36, 'A'], [12, 132, 'B'], [132, 134, 'C'], [178, 48, 'D'], [206, 132, 'E'], [78, 86, 'O'], [154, 66, '35°']])}
  <p>$\\angle ACE=\\angle A+\\angle ABC$，$\\angle DCE=35^\\circ+\\frac{1}{2}\\angle ABC$（外角定理）</p>
  <p>又 $\\angle DCE=\\frac{1}{2}\\angle ACE$，故 $\\frac{1}{2}\\angle A=35^\\circ$，$\\angle A=$ <span class="cloze">$70^\\circ$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【外心】講解二（94 基測二）</h3>
  <p>$\\overline{AD}$ 是 $\\triangle ABC$ 的中線，$H$ 在 $\\overline{AC}$ 上且 $\\overline{BH}\\perp\\overline{AC}$。若 $\\overline{AB}=12$、$\\overline{BC}=10$、$\\overline{AC}=14$，求 $\\overline{DH}$。</p>
  ${m18FigDH}
  <p>$\\triangle BCH$ 為直角三角形，斜邊中點 $D$ 就是它的<span class="cloze">外心</span>。</p>
  <p>$\\overline{DH}=\\overline{BD}=\\overline{CD}=\\frac{1}{2}\\overline{BC}=$ <span class="cloze">$5$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【外心】練習二</h3>
  <p>鈍角 $\\triangle ABC$ 中，$\\overline{AB}=\\overline{AC}=8$，$O$ 為外心，$\\angle BOC=120^\\circ$。求 $\\angle A$ 與外接圓面積。</p>
  ${m18Svg(200, 190, m18C(100, 100, 80) + m18P('M100 20L31 60H169Z') + m18D('M31 60L100 100L100 20 M100 100L169 60'),
    [[100, 15, 'A'], [20, 60, 'B'], [180, 60, 'C'], [100, 115, 'O']])}
  <p>鈍角在頂角 $A$：$120^\\circ=360^\\circ-2\\angle A$，得 $\\angle A=$ <span class="cloze">$120^\\circ$</span></p>
  <p>$\\angle C=30^\\circ$，$\\angle AOB=2\\angle C=60^\\circ$，故 $\\triangle AOB$ 為正三角形，$R=\\overline{AB}=8$。</p>
  <p>外接圓面積 $=\\pi\\times 8^2=$ <span class="cloze">$64\\pi$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【重心】講解三</h3>
  <p>$A(0,3)$、$B(2,0)$、$C(-2,0)$，求 $\\triangle ABC$ 的重心座標。</p>
  ${m18Svg(200, 150, m18D('M10 120H190 M100 10V140') + m18P('M100 30L160 120H40Z') + m18Dot(100, 90),
    [[118, 30, 'A(0,3)'], [168, 135, 'B(2,0)'], [34, 135, 'C(-2,0)'], [122, 92, 'G(0,1)'], [110, 134, 'O']])}
  <p>$\\overline{BC}$ 中點為 $O(0,0)$，$\\overline{AG}=\\frac{2}{3}\\overline{AO}=2$，故 $G$ 為 <span class="cloze">$(0,1)$</span></p>
  <p>小技巧：重心座標 $=\\left(\\frac{x_1+x_2+x_3}{3},\\ \\frac{y_1+y_2+y_3}{3}\\right)$</p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【重心】練習三</h3>
  <p>正 $\\triangle ABC$ 邊長 $12$ 公分，三中線 $\\overline{AD}$、$\\overline{BE}$、$\\overline{CF}$ 交於 $G$，求 $\\triangle AFG$ 與 $\\triangle DFG$ 的面積。</p>
  ${m18Svg(200, 160, m18P('M100 15L28 140H172Z M100 15V140 M28 140L136 77 M172 140L64 77 M64 77L100 140'),
    [[100, 11, 'A'], [18, 152, 'B'], [182, 152, 'C'], [100, 155, 'D'], [147, 76, 'E'], [52, 76, 'F'], [110, 92, 'G']])}
  <p>$\\triangle AFG=\\frac{1}{6}\\times\\frac{\\sqrt{3}}{4}\\times 12^2=$ <span class="cloze">$6\\sqrt{3}$</span> 平方公分</p>
  <p>$\\frac{\\triangle DFG}{\\triangle AFG}=\\frac{\\overline{DG}}{\\overline{AG}}=\\frac{1}{2}$，故 $\\triangle DFG=$ <span class="cloze">$3\\sqrt{3}$</span> 平方公分</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力二：三角形的全等性質</h3>
  <p>若 $\\triangle ABC$ 與 $\\triangle DEF$ 疊合後，$\\angle A$ 與 $\\angle D$、$\\angle B$ 與 $\\angle E$、$\\angle C$ 與 $\\angle F$ 可以完全重合，稱兩三角形全等，記為 $\\triangle ABC\\cong\\triangle DEF$。</p>
  ${m18Svg(240, 100, m18P('M60 15L15 80H105Z M180 15L135 80H225Z'),
    [[60, 11, 'A'], [12, 94, 'B'], [108, 94, 'C'], [180, 11, 'D'], [132, 94, 'E'], [228, 94, 'F']])}
  <ol class="list-decimal pl-5">
    <li>各<span class="cloze">對應角</span>相等：$\\angle A=\\angle D$、$\\angle B=\\angle E$、$\\angle C=\\angle F$</li>
    <li>各<span class="cloze">對應邊</span>相等：$\\overline{AB}=\\overline{DE}$、$\\overline{BC}=\\overline{EF}$、$\\overline{AC}=\\overline{DF}$</li>
    <li><span class="cloze">面積</span>相等</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">全等性質一覽表</h3>
  <div class="overflow-x-auto">
  <table class="w-full text-sm border-collapse text-center">
    <thead><tr><th class="border p-2">簡稱</th><th class="border p-2">條件</th><th class="border p-2">判斷</th></tr></thead>
    <tbody>
      <tr><td class="border p-2"><span class="cloze">SSS</span></td><td class="border p-2">$\\overline{AB}=\\overline{DE}$、$\\overline{AC}=\\overline{DF}$、$\\overline{BC}=\\overline{EF}$</td><td class="border p-2">全等</td></tr>
      <tr><td class="border p-2"><span class="cloze">SAS</span></td><td class="border p-2">$\\overline{AB}=\\overline{DE}$、$\\angle A=\\angle D$、$\\overline{AC}=\\overline{DF}$</td><td class="border p-2">全等</td></tr>
      <tr><td class="border p-2"><span class="cloze">ASA</span></td><td class="border p-2">$\\angle A=\\angle D$、$\\overline{AB}=\\overline{DE}$、$\\angle B=\\angle E$</td><td class="border p-2">全等</td></tr>
      <tr><td class="border p-2"><span class="cloze">AAS</span></td><td class="border p-2">$\\angle A=\\angle D$、$\\angle B=\\angle E$、$\\overline{BC}=\\overline{EF}$</td><td class="border p-2">全等</td></tr>
      <tr><td class="border p-2"><span class="cloze">RHS</span></td><td class="border p-2">$\\angle B=\\angle E=90^\\circ$，斜邊 $\\overline{AC}=\\overline{DF}$，一股 $\\overline{BC}=\\overline{EF}$（或 $\\overline{AB}=\\overline{DE}$）</td><td class="border p-2">全等（僅適用直角三角形）</td></tr>
      <tr><td class="border p-2">SSA</td><td class="border p-2">$\\overline{AB}=\\overline{DE}$、$\\angle B=\\angle E$、$\\overline{AC}=\\overline{DF}=\\overline{DG}$</td><td class="border p-2"><span class="cloze">不一定全等</span></td></tr>
    </tbody>
  </table>
  </div>
  <p class="mt-2">SSA 反例：$\\triangle DEF$ 與 $\\triangle DEG$ 符合相同的 SSA 條件，形狀卻不同。</p>
  ${m18Svg(200, 120, m18P('M80 20L20 100H180L80 20 M80 20L65 100 M80 20L95 100') + m18D('M65 100H95'),
    [[80, 15, 'D'], [12, 112, 'E'], [65, 114, 'F'], [95, 114, 'G']])}
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【全等判別】講解一</h3>
  <p>$\\triangle ABC$ 中，$\\overline{BC}=6$、$\\overline{CA}=7$、$\\angle C=35^\\circ$、$\\angle A=45^\\circ$，下列何者與它全等？</p>
  ${m18Svg(220, 130, m18P('M20 105H190L119 34Z'),
    [[12, 118, 'C'], [200, 118, 'A'], [119, 28, 'B'], [105, 120, '7'], [60, 65, '6'], [52, 101, '35°'], [158, 101, '45°']])}
  <p>(A) 三邊 $6,5,7$　(B) 兩邊 $5,7$ 與一角 $45^\\circ$　(C) 三角 $45^\\circ,100^\\circ,35^\\circ$　(D) 兩角 $45^\\circ,100^\\circ$，$100^\\circ$ 的對邊為 $7$</p>
  <p>答：<span class="cloze">(D)</span>，根據 <span class="cloze">AAS</span> 性質。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【全等判別】練習一</h3>
  <p>$\\triangle ABC$ 中，$\\angle B=15^\\circ$、$\\angle C=75^\\circ$、$\\overline{AC}=5$，下列何者與它全等？</p>
  ${m18Svg(220, 90, m18P('M20 70L190 24L202 70Z'),
    [[190, 18, 'A'], [12, 74, 'B'], [207, 83, 'C'], [208, 46, '5'], [60, 67, '15°'], [180, 65, '75°']])}
  <p>(A) 直角三角形，一銳角 $75^\\circ$，斜邊 $5$<br>(B) 直角三角形，一銳角 $15^\\circ$，其鄰股為 $5$<br>(C) 直角三角形 $MNP$（$\\angle N=90^\\circ$），$\\angle M=15^\\circ$，$\\overline{NP}=5$<br>(D) 直角三角形，一銳角 $75^\\circ$，其對股為 $5$</p>
  <p>$\\angle A=90^\\circ$，$\\overline{AC}=5$ 是 $15^\\circ$ 的對邊，故 <span class="cloze">(C)</span>：$\\triangle ABC\\cong\\triangle NMP$（AAS 或 ASA）。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【全等證明】講解二（90 基測一）</h3>
  <p>$ABCD$ 是正方形，$A$ 在直線 $L$ 上，$\\overline{DE}\\perp L$、$\\overline{BF}\\perp L$（$\\overline{AE}\\ne\\overline{AF}$）。求證 $\\triangle ADE\\cong\\triangle BAF$。</p>
  ${m18Svg(220, 160, m18P('M10 130H210 M100 130L169 90L129 21L60 61Z M60 61V130 M169 90V130'),
    [[129, 15, 'C'], [50, 60, 'D'], [179, 90, 'B'], [60, 144, 'E'], [100, 144, 'A'], [169, 144, 'F'], [215, 128, 'L'], [66, 78, '1'], [80, 126, '2'], [122, 126, '3'], [163, 106, '4'], [68, 124, '5'], [161, 124, '6'], [101, 115, '7']])}
  <ol class="list-decimal pl-5">
    <li>$ABCD$ 為正方形，故 $\\overline{AB}=\\overline{AD}$，$\\angle 7=90^\\circ$。</li>
    <li>$\\overline{DE}\\perp L$、$\\overline{BF}\\perp L$，故 $\\angle 5=\\angle 6=90^\\circ$。</li>
    <li><span class="cloze">$\\because\\angle 7=\\angle 5=90^\\circ$，$\\therefore\\angle 1+\\angle 2=\\angle 2+\\angle 3$，$\\therefore\\angle 1=\\angle 3$</span></li>
    <li>$\\therefore\\triangle ADE\\cong\\triangle BAF$（<span class="cloze">AAS</span>）</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【全等證明】練習二</h3>
  <p>正五邊形 $ABCDE$ 的對角線 $\\overline{AC}$、$\\overline{AD}$ 分別交 $\\overline{BE}$ 於 $P$、$Q$，試證 $\\overline{BP}=\\overline{QE}$。</p>
  ${m18Svg(200, 180, m18P('M100 15L176 70L147 160H53L24 70Z M24 70H176 M100 15L53 160 M100 15L147 160'),
    [[100, 11, 'A'], [14, 72, 'B'], [45, 174, 'C'], [155, 174, 'D'], [186, 72, 'E'], [74, 84, 'P'], [127, 84, 'Q'], [48, 66, '1'], [152, 66, '2']])}
  <ol class="list-decimal pl-5">
    <li>$\\overline{AB}=\\overline{AE}$、$\\overline{BC}=\\overline{ED}$、$\\angle ABC=\\angle AED$</li>
    <li>$\\triangle ABC\\cong\\triangle AED$（<span class="cloze">SAS</span>），故 $\\angle BAC=\\angle EAD$</li>
    <li>$\\overline{AB}=\\overline{AE}$，故 $\\angle 1=\\angle 2$</li>
    <li>$\\triangle BAP\\cong\\triangle EAQ$（<span class="cloze">ASA</span>），故 $\\overline{BP}=\\overline{QE}$</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【全等應用】講解三</h3>
  <p>$ABCD$ 與 $PQRS$ 是邊長 $10$ 公分的兩正方形，$P$ 為 $ABCD$ 的中心，$\\overline{BX}=4$ 公分，求四邊形 $PXCY$ 的面積。</p>
  ${m18Svg(210, 185, m18P('M20 20H120V120H20Z M70 70L168 50L188 148L90 168Z') + m18D('M70 70H120 M70 70V120'),
    [[12, 18, 'A'], [128, 18, 'B'], [128, 133, 'C'], [12, 133, 'D'], [62, 68, 'P'], [128, 58, 'X'], [72, 134, 'Y'], [178, 48, 'Q'], [196, 158, 'R'], [90, 181, 'S'], [127, 82, 'M'], [64, 133, 'N']])}
  <p>作 $\\overline{PM}\\perp\\overline{BC}$、$\\overline{PN}\\perp\\overline{CD}$。因 $\\overline{PM}=\\overline{PN}$、$\\angle XPM=\\angle YPN$、$\\angle PMX=\\angle PNY=90^\\circ$，所以 $\\triangle PXM\\cong\\triangle PYN$（<span class="cloze">ASA</span>）。</p>
  <p>$PXCY$ 面積 $=PMCN$ 面積 $=5^2=$ <span class="cloze">$25$</span> 平方公分（與 $\\overline{BX}$ 的長度無關）</p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【全等應用】練習三</h3>
  <p>$\\triangle ABC\\cong\\triangle EDB$，$\\overline{AB}=9$、$\\overline{BC}=12$、$\\overline{AC}=15$（公分），$\\angle ABC=90^\\circ$，$\\overline{AC}$ 與 $\\overline{BD}$ 交於 $F$。求 (1) $\\overline{FD}$　(2) 四邊形 $CEDF$ 面積。</p>
  ${m18Svg(200, 150, m18P('M20 130V40L140 130Z M20 130H170L116 58L20 130'),
    [[20, 34, 'A'], [12, 142, 'B'], [140, 144, 'C'], [118, 52, 'D'], [178, 142, 'E'], [80, 78, 'F']])}
  <p>(1) 由全等得 $\\angle FBC=\\angle FCB$、$\\angle FAB=\\angle FBA$，故 $\\overline{AF}=\\overline{BF}=\\overline{CF}=\\frac{15}{2}$。<br>$\\overline{FD}=\\overline{BD}-\\overline{BF}=12-\\frac{15}{2}=$ <span class="cloze">$\\frac{9}{2}$</span> 公分</p>
  <p>(2) $CEDF=\\triangle BDE-\\triangle BCF=\\frac{1}{2}\\times 9\\times 12-\\frac{1}{2}\\times\\left(\\frac{1}{2}\\times 9\\times 12\\right)=$ <span class="cloze">$27$</span> 平方公分</p>
</div>
`,

traps: `
<ul class="space-y-2">
  <li class="${TP}">⚠️ 只有<b>內心、重心</b>一定在三角形內部；外心在直角三角形的斜邊中點，鈍角三角形則跑到外部。</li>
  <li class="${TP}">⚠️ 內心到<b>三邊</b>等距離，外心到<b>三頂點</b>等距離，不要背反。</li>
  <li class="${TP}">⚠️ 均勻三角板要平衡，支撐點或懸掛點是<b>重心</b>（三中線交點）。</li>
  <li class="${TP}">⚠️ 重心分中線為 頂點端：邊端 $=2:1$。問「距中點多遠」時要用 $\\frac{1}{3}$，不是 $\\frac{2}{3}$。</li>
  <li class="${TP}">⚠️ $\\angle A$ 為鈍角時 $\\angle BOC=360^\\circ-2\\angle A$，不能直接用 $2\\angle A$。</li>
  <li class="${TP}">⚠️ $\\angle BIC=90^\\circ+\\frac{1}{2}\\angle A$（內心）與 $\\angle BOC=2\\angle A$（銳角時的外心）要分清楚。</li>
  <li class="${TP}">⚠️ <b>SSA 不是</b>全等性質；<b>AAA</b>（或兩直角三角形只有兩銳角相等）也只能保證形狀相同。</li>
  <li class="${TP}">⚠️ RHS 只能用在直角三角形。兩邊夾<b>鈍角或直角</b>時，仍然是 SAS。</li>
  <li class="${TP}">⚠️ 寫全等記號時，字母順序就是對應順序，先配好相等的邊再下結論。</li>
  <li class="${TP}">⚠️ 小偏方：看到直角三角形的斜邊中點，馬上想到它是外心，到三頂點都是斜邊的一半。</li>
  <li class="${TP}">⚠️ 小偏方：摺紙題的摺線，就是重合兩點連線的<b>垂直平分線</b>。</li>
  <li class="${TP}">⚠️ 小偏方：正三角形內任一點到三邊距離和等於<b>高</b>（用面積分割證明）。</li>
  <li class="${TP}">⚠️ 小偏方：正三角形的內心、外心、重心是同一點。</li>
</ul>
`,

lab: `
<div class="${BC}">
  <h3 class="font-bold mb-2">三心觀測站</h3>
  <p class="text-sm mb-2">輸入三頂點座標，或直接拖曳圖上的 A、B、C。</p>
  <div class="grid grid-cols-2 gap-2 text-sm mb-2">
    <label>A 的 x<input id="m18-ax" type="number" step="0.5" value="1" class="${IN}"></label>
    <label>A 的 y<input id="m18-ay" type="number" step="0.5" value="6" class="${IN}"></label>
    <label>B 的 x<input id="m18-bx" type="number" step="0.5" value="-4" class="${IN}"></label>
    <label>B 的 y<input id="m18-by" type="number" step="0.5" value="0" class="${IN}"></label>
    <label>C 的 x<input id="m18-cx" type="number" step="0.5" value="5" class="${IN}"></label>
    <label>C 的 y<input id="m18-cy" type="number" step="0.5" value="0" class="${IN}"></label>
  </div>
  <div class="flex flex-wrap gap-3 text-sm mb-2">
    <label><input id="m18-showI" type="checkbox" checked> <span style="color:#e11d48">● 內心 I 與內切圓</span></label>
    <label><input id="m18-showO" type="checkbox" checked> <span style="color:#2563eb">● 外心 O 與外接圓</span></label>
    <label><input id="m18-showG" type="checkbox" checked> <span style="color:#16a34a">● 重心 G 與中線</span></label>
  </div>
  <svg id="m18-svg" class="w-full max-w-md mx-auto" style="touch-action:none; aspect-ratio:1/1"></svg>
  <div id="m18-out" class="text-sm mt-2 space-y-1" aria-live="polite"></div>
</div>
<div class="${BC}">
  <h3 class="font-bold mb-2">SSA 實驗室：能畫出幾個三角形？</h3>
  <div class="grid grid-cols-3 gap-2 text-sm mb-2">
    <label>AB 長<input id="m18-sc" type="number" min="0.1" step="0.1" value="8" class="${IN}"></label>
    <label>∠B（度）<input id="m18-sB" type="number" min="1" max="179" step="1" value="30" class="${IN}"></label>
    <label>AC 長<input id="m18-sb" type="number" min="0.1" step="0.1" value="5" class="${IN}"></label>
  </div>
  <svg id="m18-ssa" class="w-full max-w-md mx-auto" viewBox="0 0 320 200"></svg>
  <div id="m18-sout" class="text-sm mt-2" aria-live="polite"></div>
</div>
`,

labInit(root) {
  var q = function (s) { return root.querySelector(s); };
  var ids = ['ax', 'ay', 'bx', 'by', 'cx', 'cy'];
  var inputs = ids.map(function (k) { return q('#m18-' + k); });
  var svg = q('#m18-svg');
  var view = { minX: -10, maxY: 10, size: 20 };
  var dragging = -1;
  var f = function (n) { return String(Math.round(n * 100) / 100); };
  var dist = function (p, r) { return Math.hypot(p[0] - r[0], p[1] - r[1]); };

  function draw() {
    var v = inputs.map(function (el) { return parseFloat(el.value); });
    var out = q('#m18-out');
    if (v.some(function (n) { return !isFinite(n); })) { svg.innerHTML = ''; out.textContent = '請輸入完整的座標。'; return; }
    var P = [[v[0], v[1]], [v[2], v[3]], [v[4], v[5]]];
    var A = P[0], B = P[1], C = P[2];
    var a = dist(B, C), b = dist(A, C), c = dist(A, B);
    var d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
    var area = Math.abs(d) / 4;
    if (area < 1e-6) { svg.innerHTML = ''; out.textContent = '三點共線（或重合），無法形成三角形。'; return; }
    var s = (a + b + c) / 2, r = area / s;
    var I = [(a * A[0] + b * B[0] + c * C[0]) / (2 * s), (a * A[1] + b * B[1] + c * C[1]) / (2 * s)];
    var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    var sq = P.map(function (p) { return p[0] * p[0] + p[1] * p[1]; });
    var O = [
      (sq[0] * (B[1] - C[1]) + sq[1] * (C[1] - A[1]) + sq[2] * (A[1] - B[1])) / d,
      (sq[0] * (C[0] - B[0]) + sq[1] * (A[0] - C[0]) + sq[2] * (B[0] - A[0])) / d
    ];
    var R = dist(O, A);
    var ang = function (opp, x, y) { return Math.acos(Math.max(-1, Math.min(1, (x * x + y * y - opp * opp) / (2 * x * y)))) * 180 / Math.PI; };
    var angA = ang(a, b, c), angB = ang(b, a, c), angC = ang(c, a, b);
    var big = Math.max(angA, angB, angC);
    var type = Math.abs(big - 90) < 0.05 ? '直角三角形（外心在斜邊中點）' : (big > 90 ? '鈍角三角形（外心在外部）' : '銳角三角形（外心在內部）');

    if (dragging < 0) {
      var xs = [A[0], B[0], C[0]], ys = [A[1], B[1], C[1]];
      if (q('#m18-showO').checked && R < 3 * Math.max(a, b, c)) { xs.push(O[0] - R, O[0] + R); ys.push(O[1] - R, O[1] + R); }
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
      var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var size = Math.max(x1 - x0, y1 - y0) * 1.2 || 10;
      view = { minX: (x0 + x1) / 2 - size / 2, maxY: (y0 + y1) / 2 + size / 2, size: size };
    }
    var u = view.size / 100;
    svg.setAttribute('viewBox', view.minX + ' ' + (-view.maxY) + ' ' + view.size + ' ' + view.size);
    var line = function (p, r2, color) {
      return '<line x1="' + p[0] + '" y1="' + (-p[1]) + '" x2="' + r2[0] + '" y2="' + (-r2[1]) + '" stroke="' + color + '" stroke-width="' + (0.4 * u) + '"/>';
    };
    var circle = function (p, rad, color) {
      return '<circle cx="' + p[0] + '" cy="' + (-p[1]) + '" r="' + rad + '" fill="none" stroke="' + color + '" stroke-width="' + (0.4 * u) + '"/>';
    };
    var point = function (p, name, color, rad) {
      return '<circle cx="' + p[0] + '" cy="' + (-p[1]) + '" r="' + (rad * u) + '" fill="' + color + '"/>' +
        '<text x="' + (p[0] + 2 * u) + '" y="' + (-p[1] - 2 * u) + '" fill="' + color + '" font-size="' + (4.5 * u) + '">' + name + '</text>';
    };
    var html = line(A, B, 'currentColor') + line(B, C, 'currentColor') + line(C, A, 'currentColor');
    if (q('#m18-showG').checked) {
      P.forEach(function (p, i) {
        var m = P[(i + 1) % 3], n = P[(i + 2) % 3];
        html += line(p, [(m[0] + n[0]) / 2, (m[1] + n[1]) / 2], '#16a34a');
      });
      html += point(G, 'G', '#16a34a', 1.2);
    }
    if (q('#m18-showI').checked) html += circle(I, r, '#e11d48') + point(I, 'I', '#e11d48', 1.2);
    if (q('#m18-showO').checked) html += circle(O, R, '#2563eb') + point(O, 'O', '#2563eb', 1.2);
    html += point(A, 'A', 'currentColor', 2) + point(B, 'B', 'currentColor', 2) + point(C, 'C', 'currentColor', 2);
    svg.innerHTML = html;

    out.innerHTML =
      '<p><b>' + type + '</b></p>' +
      '<p>邊長 a=' + f(a) + '、b=' + f(b) + '、c=' + f(c) + '；面積 ' + f(area) + '</p>' +
      '<p>∠A=' + f(angA) + '°、∠B=' + f(angB) + '°、∠C=' + f(angC) + '°</p>' +
      '<p style="color:#e11d48">I(' + f(I[0]) + ', ' + f(I[1]) + ')，r=' + f(r) + '，∠BIC=' + f(90 + angA / 2) + '°</p>' +
      '<p style="color:#2563eb">O(' + f(O[0]) + ', ' + f(O[1]) + ')，R=' + f(R) + '，∠BOC=' + f(angA <= 90 ? 2 * angA : 360 - 2 * angA) + '°</p>' +
      '<p style="color:#16a34a">G(' + f(G[0]) + ', ' + f(G[1]) + ')</p>';
  }

  function toMath(e) {
    var pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    var p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return [p.x, -p.y];
  }
  svg.addEventListener('pointerdown', function (e) {
    var m = toMath(e), best = view.size * 0.08;
    for (var i = 0; i < 3; i++) {
      var d = dist(m, [parseFloat(inputs[2 * i].value), parseFloat(inputs[2 * i + 1].value)]);
      if (d < best) { best = d; dragging = i; }
    }
    if (dragging >= 0) svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', function (e) {
    if (dragging < 0) return;
    var m = toMath(e);
    inputs[2 * dragging].value = Math.round(m[0] * 2) / 2;
    inputs[2 * dragging + 1].value = Math.round(m[1] * 2) / 2;
    draw();
  });
  var stop = function () { if (dragging >= 0) { dragging = -1; draw(); } };
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);
  inputs.forEach(function (el) { el.addEventListener('input', draw); });
  ['I', 'O', 'G'].forEach(function (k) { q('#m18-show' + k).addEventListener('change', draw); });

  function ssa() {
    var c = parseFloat(q('#m18-sc').value), B = parseFloat(q('#m18-sB').value), b = parseFloat(q('#m18-sb').value);
    var g = q('#m18-ssa'), out = q('#m18-sout');
    if (!(c > 0 && b > 0 && B > 0 && B < 180)) { g.innerHTML = ''; out.textContent = '請輸入正的邊長，以及 0 到 180 之間的角度。'; return; }
    var rad = B * Math.PI / 180;
    var h = c * Math.sin(rad);
    var base = c * Math.cos(rad);
    var disc = b * b - h * h;
    var roots = [];
    if (Math.abs(disc) < 1e-9 * Math.max(1, b * b)) roots = [base];
    else if (disc > 0) roots = [base - Math.sqrt(disc), base + Math.sqrt(disc)];
    roots = roots.filter(function (x) { return x > 1e-9; });

    var A = [base, h];
    var far = Math.max(c, base + b, 1);
    var left = Math.min(0, base - b);
    var k = Math.min(280 / (far - left), 150 / Math.max(h, b * 0.4, 1e-9));
    var X = function (x) { return 20 + (x - left) * k; };
    var Y = function (y) { return 175 - y * k; };
    var seg = function (p, r2, color, dash) {
      return '<line x1="' + X(p[0]) + '" y1="' + Y(p[1]) + '" x2="' + X(r2[0]) + '" y2="' + Y(r2[1]) + '" stroke="' + color + '" stroke-width="2"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>';
    };
    var text = function (x, y, t) { return '<text x="' + x + '" y="' + y + '" fill="currentColor" font-size="13">' + t + '</text>'; };
    var html = seg([left, 0], [far, 0], 'currentColor', true) + seg([0, 0], A, 'currentColor') +
      text(X(0) - 12, Y(0) + 16, 'B') + text(X(A[0]), Y(A[1]) - 6, 'A');
    var colors = ['#e11d48', '#2563eb'];
    roots.forEach(function (x, i) {
      html += seg(A, [x, 0], colors[i]) + text(X(x) - 5, Y(0) + 16 + i * 4, 'C' + (roots.length > 1 ? i + 1 : ''));
    });
    g.innerHTML = html;

    var msg = ['畫不出三角形：AC 太短，碰不到另一條邊。', '恰好 1 個三角形：這組條件可以決定唯一的形狀。', '可以畫出 2 個不全等的三角形，所以 SSA 不是全等性質！'][roots.length];
    out.innerHTML = '<p><b>' + msg + '</b></p><p>A 到另一邊的距離 = ' + f(h) + (roots.length ? '；BC = ' + roots.map(f).join(' 或 ') : '') + '</p>';
  }
  ['sc', 'sB', 'sb'].forEach(function (k) { q('#m18-' + k).addEventListener('input', ssa); });

  draw();
  ssa();
},

questions: [
/* ===== 十分鐘即時練習（能力一） ===== */
{ id: 'math18-1', src: '十分鐘即時練習（能力一）',
  q: `學校工友想利用三角形各種心的性質，在三角形花圃內部找一個位置插上花圃說明牌，下列哪兩點一定都可以滿足她的願望？`,
  img: '', opts: [`垂心和重心`, `垂心和外心`, `重心和內心`, `內心和外心`], ans: 2,
  exp: `題目要求該點<b>一定</b>在三角形內部。<br>重心與內心恆在內部；外心與垂心在直角或鈍角三角形中會落在邊上、頂點或外部。<br>故選 (C)。` },

{ id: 'math18-2', src: '十分鐘即時練習（能力一）',
  q: `若 $\\triangle ABC$ 的三頂點座標為 $A(2,1)$、$B(4,1)$、$C(4,9)$，則此三角形的外心座標為何？`,
  img: m18Svg(200, 160, m18P('M50 135H110V15Z M100 135V125H110'), [[40, 148, 'A(2,1)'], [120, 148, 'B(4,1)'], [135, 18, 'C(4,9)']]),
  opts: [`$(3,1)$`, `$(4,5)$`, `$(3,4)$`, `$(3,5)$`], ans: 3,
  exp: `$\\overline{AB}$ 為水平線、$\\overline{BC}$ 為鉛垂線，所以 $\\angle B=90^\\circ$。<br>直角三角形的外心是斜邊 $\\overline{AC}$ 的中點：$\\left(\\frac{2+4}{2},\\frac{1+9}{2}\\right)=(3,5)$。` },

{ id: 'math18-3', src: '十分鐘即時練習（能力一）',
  q: `有一質地均勻的三角形鐵片，中線 $\\overline{AD}$ 長 $24$ 公分。若阿龍想用食指撐住此鐵片，支撐點應設在 $\\overline{AD}$ 上的何處最恰當？【91 基測一】`,
  img: m18Svg(220, 125, m18P('M150 15L30 100H200Z M150 15L115 100'), [[150, 11, 'A'], [115, 115, 'D'], [118, 55, '24 公分']]),
  opts: [`距離 $D$ 點 $6$ 公分處`, `距離 $D$ 點 $8$ 公分處`, `距離 $D$ 點 $12$ 公分處`, `距離 $D$ 點 $16$ 公分處`], ans: 1,
  exp: `支撐點應為<b>重心</b> $G$。<br>$\\overline{GD}=\\frac{1}{3}\\overline{AD}=\\frac{1}{3}\\times 24=8$（公分）。` },

{ id: 'math18-4', src: '十分鐘即時練習（能力一）',
  q: `如圖，$\\overline{AB}=\\overline{DC}$，$\\overline{AC}=\\overline{BD}$，下列敘述何者<b>錯誤</b>？`,
  img: m18Svg(200, 125, m18P('M30 20L10 110L170 20L190 110Z'), [[24, 15, 'A'], [176, 15, 'D'], [8, 123, 'B'], [192, 123, 'C'], [100, 76, 'E']]),
  opts: [`$\\angle AED=\\angle BAE+\\angle ECD$`, `$\\triangle DCE$ 與 $\\triangle ABE$ 面積相等`, `$\\angle AEB=\\angle DEC$`, `$\\angle CDE\\gt\\angle BAE$`], ans: 3,
  exp: `$\\overline{AB}=\\overline{DC}$、$\\overline{AC}=\\overline{DB}$、$\\overline{BC}$ 共用，故 $\\triangle ABC\\cong\\triangle DCB$（SSS）。<br>因此 $\\angle BAE=\\angle CDE$，所以 (D) 錯誤。<br>再由 AAS 得 $\\triangle ABE\\cong\\triangle DCE$，(B) 正確；(C) 為對頂角；(A) 由外角定理 $\\angle AED=\\angle BAE+\\angle ABE$，而 $\\angle ABE=\\angle ECD$，正確。` },

{ id: 'math18-5', src: '十分鐘即時練習（能力一）',
  q: `設 $G$ 為正 $\\triangle ABC$ 的重心，$\\overline{AB}=20$，則 $\\overline{AG}=$？`,
  img: '', opts: [`$\\frac{20\\sqrt{3}}{3}$`, `$\\frac{18\\sqrt{3}}{3}$`, `$\\frac{16\\sqrt{3}}{3}$`, `$\\frac{14\\sqrt{3}}{3}$`], ans: 0,
  exp: `中線（高）長 $=\\frac{\\sqrt{3}}{2}\\times 20=10\\sqrt{3}$。<br>$\\overline{AG}=\\frac{2}{3}\\times 10\\sqrt{3}=\\frac{20\\sqrt{3}}{3}$。` },

/* ===== 十分鐘即時練習（能力二） ===== */
{ id: 'math18-6', src: '十分鐘即時練習（能力二）',
  q: `兩直角三角形在下列何種情況時<b>不一定</b>全等？`,
  img: '', opts: [`斜邊及一股對應相等`, `斜邊及一銳角對應相等`, `二銳角對應相等`, `二股對應相等`], ans: 2,
  exp: `(A) RHS；(B) AAS；(D) SAS，皆全等。<br>(C) 只有角相等（AAA），形狀相同但大小可以不同，不一定全等。` },

{ id: 'math18-7', src: '十分鐘即時練習（能力二）',
  q: `在 $\\triangle ABC$ 與 $\\triangle PQR$ 中，已知 $\\overline{AB}=\\overline{QR}$、$\\overline{AC}=\\overline{PQ}$，再加上下列何種條件即可判定兩三角形全等？<br>甲：$\\angle B=\\angle R$　乙：$\\angle C=\\angle P$　丙：$\\angle A=\\angle Q$　丁：$\\overline{BC}=\\overline{PR}$`,
  img: '', opts: [`甲或乙`, `丙或丁`, `甲或丁`, `乙或丙`], ans: 1,
  exp: `對應關係為 $A\\leftrightarrow Q$、$B\\leftrightarrow R$、$C\\leftrightarrow P$。<br>丙：$\\angle A=\\angle Q$ 是兩邊的夾角，SAS 全等。<br>丁：$\\overline{BC}=\\overline{RP}$，SSS 全等。<br>甲、乙都是 SSA，不能判定。<br>（註：原題寫作 $\\triangle ABC\\cong\\triangle PQR$，依邊長對應應寫成 $\\triangle ABC\\cong\\triangle QRP$。）` },

{ id: 'math18-8', src: '十分鐘即時練習（能力二）',
  q: `如圖，$\\overline{AD}=\\overline{CD}$，$\\overline{AB}=\\overline{BC}$，且 $E$ 為 $\\overline{BD}$ 上任一點（不含端點），圖形中有幾組全等三角形？`,
  img: m18Svg(200, 125, m18P('M15 60L125 10L185 60L125 110Z M15 60H185 M125 10L90 60L125 110'), [[125, 8, 'A'], [7, 64, 'B'], [125, 123, 'C'], [193, 64, 'D'], [86, 74, 'E']]),
  opts: [`3`, `4`, `5`, `6`], ans: 0,
  exp: `(1) $\\triangle ABD\\cong\\triangle CBD$（SSS）。<br>(2) $\\triangle ABE\\cong\\triangle CBE$（SAS，因 $\\angle ABE=\\angle CBE$）。<br>(3) $\\triangle ADE\\cong\\triangle CDE$（SAS，因 $\\angle ADE=\\angle CDE$）。<br>共 3 組。` },

{ id: 'math18-9', src: '十分鐘即時練習（能力二）',
  q: `如圖，正三角形 $ABC$ 中，$\\overline{AR}=\\overline{CP}$，$\\overline{AP}$ 與 $\\overline{BR}$ 交於 $Q$。若 $\\angle CAP=25^\\circ$，則 $\\angle BQP=$？`,
  img: m18Svg(200, 135, m18P('M100 12L40 114H160Z M100 12L109 114 M40 114L126 54'), [[100, 9, 'A'], [32, 127, 'B'], [168, 127, 'C'], [109, 128, 'P'], [135, 52, 'R'], [97, 68, 'Q']]),
  opts: [`$45^\\circ$`, `$60^\\circ$`, `$75^\\circ$`, `$80^\\circ$`], ans: 1,
  exp: `$\\overline{AB}=\\overline{CA}$、$\\angle BAR=\\angle ACP=60^\\circ$、$\\overline{AR}=\\overline{CP}$，故 $\\triangle ABR\\cong\\triangle CAP$（SAS）。<br>$\\angle ABR=\\angle CAP=25^\\circ$。<br>$\\angle BQP$ 是 $\\triangle ABQ$ 的外角：$\\angle BQP=\\angle ABQ+\\angle BAQ=25^\\circ+(60^\\circ-25^\\circ)=60^\\circ$。` },

{ id: 'math18-10', src: '十分鐘即時練習（能力二）',
  q: `如圖，$A$、$B$、$C$、$D$ 共線，$\\overline{AB}=\\overline{CD}$，$\\overline{PB}=\\overline{BC}$，$\\angle A=\\angle D$，$\\angle 1=\\angle 2$。若 $\\angle A=45^\\circ$，則 $\\angle E=$？`,
  img: m18Svg(200, 140, m18P('M10 120H190 M10 120L86 44L130 120 M190 120L114 44L70 120'), [[8, 134, 'A'], [70, 134, 'B'], [130, 134, 'C'], [192, 134, 'D'], [80, 40, 'F'], [120, 40, 'E'], [100, 63, 'P'], [83, 115, '2'], [117, 115, '1']]),
  opts: [`$60^\\circ$`, `$65^\\circ$`, `$70^\\circ$`, `$75^\\circ$`], ans: 3,
  exp: `$\\angle 1=\\angle 2$ 得 $\\overline{PB}=\\overline{PC}$，又 $\\overline{PB}=\\overline{BC}$，故 $\\triangle PBC$ 為正三角形，$\\angle 2=60^\\circ$。<br>$\\overline{AC}=\\overline{DB}$，故 $\\triangle AFC\\cong\\triangle DEB$（ASA）。<br>$\\angle E=180^\\circ-\\angle D-\\angle 2=180^\\circ-45^\\circ-60^\\circ=75^\\circ$。` },

/* ===== 基本觀念題 ===== */
{ id: 'math18-11', src: '基本觀念題',
  q: `等腰三角形一腰上的高與底邊的夾角為 $20^\\circ$，則其頂角為多少度？`,
  img: '', opts: [`$20^\\circ$`, `$40^\\circ$`, `$30^\\circ$`, `$90^\\circ$`], ans: 1,
  exp: `高、底邊與另一腰的一段圍成直角三角形，所以底角 $=90^\\circ-20^\\circ=70^\\circ$。<br>頂角 $=180^\\circ-2\\times 70^\\circ=40^\\circ$。` },

{ id: 'math18-12', src: '基本觀念題',
  q: `如圖，$\\angle 1=\\angle 2$，$\\overline{CD}=\\overline{BE}$，$\\angle D=\\angle E$，則 $\\triangle ACD\\cong\\triangle ABE$。下列敘述何者<b>錯誤</b>？`,
  img: m18Svg(200, 140, m18P('M20 20L100 40L180 20L140 120H60Z M60 120L100 40L140 120'), [[12, 18, 'E'], [100, 34, 'A'], [189, 18, 'D'], [52, 133, 'B'], [148, 133, 'C'], [64, 106, '2'], [137, 106, '1']]),
  opts: [`$\\overline{AB}=\\overline{AC}$`, `$\\angle ABC=\\angle ACB$`, `$\\overline{AC}=\\overline{AE}$`, `$\\triangle ABC$ 是等腰三角形`], ans: 2,
  exp: `由全等（ASA）知對應邊 $\\overline{AC}=\\overline{AB}$、$\\overline{AD}=\\overline{AE}$。<br>因此 $\\triangle ABC$ 是等腰三角形，$\\angle ABC=\\angle ACB$。<br>但 $\\overline{AC}$ 與 $\\overline{AE}$ 不是對應邊，不一定相等，故 (C) 錯誤。` },

{ id: 'math18-13', src: '基本觀念題',
  q: `在 $\\triangle ABC$ 與 $\\triangle DEF$ 中，$\\overline{AB}=\\overline{EF}$，$\\overline{BC}=\\overline{DF}$，$\\overline{AC}=\\overline{DE}$，則下列何者正確？`,
  img: '', opts: [`$\\angle A=\\angle D$`, `$\\angle C=\\angle F$`, `$\\angle B=\\angle F$`, `$\\angle B=\\angle E$`], ans: 2,
  exp: `由邊長配對得 $A\\leftrightarrow E$、$B\\leftrightarrow F$、$C\\leftrightarrow D$，即 $\\triangle ABC\\cong\\triangle EFD$（SSS）。<br>所以 $\\angle B=\\angle F$。` },

{ id: 'math18-14', src: '基本觀念題',
  q: `如圖，$\\overline{BD}$ 平分 $\\angle ABC$，$\\overline{BC}\\gt\\overline{AB}$，$\\overline{AD}=\\overline{CD}$，$\\angle A=120^\\circ$，$\\angle BDC=90^\\circ$，則 $\\angle C=$？`,
  img: m18Svg(210, 130, m18P('M15 110H195L150 32H60Z M15 110L150 32'), [[58, 27, 'A'], [10, 124, 'B'], [201, 124, 'C'], [153, 27, 'D']]),
  opts: [`$70^\\circ$`, `$60^\\circ$`, `$50^\\circ$`, `$40^\\circ$`], ans: 1,
  exp: `在 $\\overline{BC}$ 上取 $E$ 使 $\\overline{BE}=\\overline{BA}$。<br>$\\triangle ABD\\cong\\triangle EBD$（SAS），得 $\\overline{DE}=\\overline{DA}=\\overline{DC}$、$\\angle BED=\\angle A=120^\\circ$。<br>$\\angle DEC=60^\\circ$，又 $\\overline{DE}=\\overline{DC}$，故 $\\angle C=\\angle DEC=60^\\circ$。` },

{ id: 'math18-15', src: '基本觀念題',
  q: `$\\triangle ABC$、$\\triangle DEF$ 中，若 $\\overline{AB}=\\overline{DE}$，$\\overline{AC}=\\overline{DF}$，且 $\\angle A=\\angle D=100^\\circ$，則此兩三角形是否全等？`,
  img: '', opts: [`全等`, `不全等`, `不一定全等`, `以上皆非`], ans: 0,
  exp: `$\\angle A$ 是 $\\overline{AB}$ 與 $\\overline{AC}$ 的夾角，符合 SAS，所以全等。` },

{ id: 'math18-16', src: '基本觀念題',
  q: `兩個等腰三角形中，若底邊及一底角對應相等，則這兩個等腰三角形有何種關係？`,
  img: '', opts: [`一定全等`, `一定不全等`, `不一定全等`, `以上皆非`], ans: 0,
  exp: `等腰三角形兩底角相等，所以一底角相等代表兩底角都相等。<br>兩角及其夾邊（底邊）相等，由 ASA 一定全等。` },

{ id: 'math18-17', src: '基本觀念題',
  q: `兩個等腰三角形中，若底邊及一底角對應相等，則這兩個等腰三角形符合下列何種性質？`,
  img: '', opts: [`一定全等`, `一定不全等`, `不一定全等`, `以上皆非`], ans: 0,
  exp: `兩個底角分別相等，且夾邊（底邊）相等，符合 ASA 全等性質，故一定全等。` },

{ id: 'math18-18', src: '基本觀念題',
  q: `若 $\\triangle ABC\\cong\\triangle DEF$，且 $\\overline{AB}=12$，$\\overline{EF}=13$，$\\overline{AC}=5$，則 $\\triangle DEF$ 的周長為何？`,
  img: '', opts: [`25`, `27`, `28`, `30`], ans: 3,
  exp: `$\\overline{BC}=\\overline{EF}=13$。<br>全等三角形周長相等：$12+13+5=30$。` },

{ id: 'math18-19', src: '基本觀念題',
  q: `下列敘述何者<b>錯誤</b>？`,
  img: '', opts: [`兩個三角形中，若有兩角及一對應邊相等，則必全等`, `兩個直角三角形的一邊與一銳角對應相等，則必全等`, `兩個三角形中，若有兩邊及一對應角相等，則必全等`, `等腰三角形中，必有兩角相等`], ans: 2,
  exp: `(C) 若該角不是兩邊的夾角（SSA），不一定全等。<br>(A) 為 ASA 或 AAS；(B) 加上直角即為 ASA 或 AAS；(D) 兩底角相等。` },

{ id: 'math18-20', src: '基本觀念題',
  q: `史努比在美術課用一條線將一片厚度相同、材料均勻的三角形紙板懸掛在空中，想讓紙板與水平面平行，懸掛點應放在哪裡？`,
  img: '', opts: [`三高的交點`, `三角平分線的交點`, `三中線的交點`, `三邊中垂線的交點`], ans: 2,
  exp: `均勻紙板的平衡點是<b>重心</b>，即三中線的交點。` },

/* ===== 溫故歷屆基測試題 ===== */
{ id: 'math18-21', src: '溫故歷屆基測試題',
  q: `若使用兩塊全等的三角形紙板可緊密拼出一個大三角形，則原來的小紙板必須是何種圖形？【95 基測一】`,
  img: '', opts: [`等腰三角形`, `鈍角三角形`, `銳角三角形`, `直角三角形`], ans: 3,
  exp: `拼成大三角形時，接合處的兩個角必須合成一個平角（$180^\\circ$），大圖形才只有三個邊。<br>兩塊全等紙板要做到這點，這兩個角都是 $90^\\circ$，因此原紙板是直角三角形。` },

{ id: 'math18-22', src: '溫故歷屆基測試題',
  q: `如圖，$\\overline{AB}=\\overline{BC}$，$\\overline{BC}\\gt\\overline{AC}$，$P$、$Q$ 在中線 $\\overline{AM}$ 上，$\\overline{AP}=\\overline{PQ}$，且 $Q$ 為 $\\triangle ABC$ 的重心。直線 $BP$、$BQ$ 與 $\\overline{AC}$ 分別交於 $S$、$R$，下列何者正確？【95 基測一】`,
  img: m18Svg(215, 135, m18P('M161 9L15 115H195Z M161 9L105 115') + m18D('M15 115L168 30 M15 115L178 62 M124 80L195 115'), [[161, 8, 'A'], [8, 128, 'B'], [201, 128, 'C'], [105, 130, 'M'], [136, 43, 'P'], [118, 74, 'Q'], [177, 30, 'S'], [187, 63, 'R']]),
  opts: [`$\\overline{AS}=\\overline{SR}$`, `$\\overline{AR}=\\overline{RC}$`, `$\\overline{QB}=\\overline{QC}$`, `$\\overline{QR}=2\\overline{PS}$`], ans: 1,
  exp: `$Q$ 是重心，所以直線 $BQ$ 是 $\\overline{AC}$ 邊上的中線所在直線，$R$ 為 $\\overline{AC}$ 中點，$\\overline{AR}=\\overline{RC}$。` },

{ id: 'math18-23', src: '溫故歷屆基測試題',
  q: `$\\overline{AM}$ 為 $\\triangle ABC$ 的中線，$\\angle C\\gt\\angle B$。將 $A$ 點摺向 $M$ 使兩點重疊，出現摺線 $\\overline{DE}$。展開後，下列敘述何者正確？【95 基測二】`,
  img: m18Svg(200, 130, m18P('M110 10L20 110H180Z M110 10L100 110') + m18D('M68 56L148 64'), [[110, 8, 'A'], [13, 123, 'B'], [188, 123, 'C'], [100, 125, 'M'], [58, 55, 'D'], [158, 64, 'E']]),
  opts: [`$\\overline{DE}\\parallel\\overline{BC}$`, `$\\overline{DE}\\perp\\overline{AM}$`, `$\\overline{DE}$ 平分 $\\overline{AB}$`, `$\\overline{DE}$ 平分 $\\overline{AC}$`], ans: 1,
  exp: `$A$ 與 $M$ 對摺重合，摺線就是 $\\overline{AM}$ 的<b>垂直平分線</b>，所以 $\\overline{DE}\\perp\\overline{AM}$。<br>因 $\\angle C\\gt\\angle B$，$\\overline{AM}$ 不垂直 $\\overline{BC}$，故其他敘述不成立。` },

{ id: 'math18-24', src: '溫故歷屆基測試題',
  q: `如圖，$\\overline{AD}$ 是 $\\triangle ABC$ 的中線，$H$ 在 $\\overline{AC}$ 上且 $\\overline{BH}\\perp\\overline{AC}$。若 $\\overline{AB}=12$，$\\overline{BC}=10$，$\\overline{AC}=14$，則 $\\overline{DH}=$？【94 基測二】`,
  img: m18FigDH, opts: [`4`, `5`, `6`, `7`], ans: 1,
  exp: `$\\triangle BHC$ 中 $\\angle BHC=90^\\circ$，$D$ 為斜邊 $\\overline{BC}$ 中點，即其外心。<br>$\\overline{DH}=\\frac{1}{2}\\overline{BC}=5$。` },

{ id: 'math18-25', src: '溫故歷屆基測試題',
  q: `如圖，$\\overline{AQ}$ 為 $\\angle BAC$ 的角平分線，$P$ 在 $\\overline{AQ}$ 上，$\\overline{PB}\\perp\\overline{AB}$、$\\overline{QC}\\perp\\overline{AC}$。若 $\\overline{PB}=3$、$\\overline{QC}=9$、$\\overline{AP}=5$，則 $\\overline{PQ}=$？【94 基測一】`,
  img: m18Svg(190, 175, m18P('M87 21L15 75L127 159 M15 75H180 M47 51L65 75 M165 75L111 147'), [[7, 79, 'A'], [43, 45, 'B'], [105, 161, 'C'], [66, 90, 'P'], [172, 69, 'Q']]),
  opts: [`7`, `10`, `12`, `15`], ans: 1,
  exp: `$\\angle BAP=\\angle CAQ$，且 $\\angle B=\\angle C=90^\\circ$，故 $\\triangle ABP\\sim\\triangle ACQ$（AA）。<br>$\\frac{\\overline{AP}}{\\overline{AQ}}=\\frac{\\overline{PB}}{\\overline{QC}}$，即 $\\frac{5}{\\overline{AQ}}=\\frac{3}{9}$，$\\overline{AQ}=15$。<br>$\\overline{PQ}=15-5=10$。` },

{ id: 'math18-26', src: '溫故歷屆基測試題',
  q: `如圖，四邊形 $ABCD$ 中，$\\angle B=60^\\circ$、$\\angle DCB=80^\\circ$、$\\angle D=100^\\circ$。若 $P$、$Q$ 分別為 $\\triangle ABC$ 及 $\\triangle ACD$ 的內心，則 $\\angle PAQ=$？【94 基測一】`,
  img: m18FigQuad, opts: [`$60^\\circ$`, `$70^\\circ$`, `$80^\\circ$`, `$90^\\circ$`], ans: 0,
  exp: `$\\angle DAB=360^\\circ-60^\\circ-80^\\circ-100^\\circ=120^\\circ$。<br>內心在角平分線上，$\\angle PAQ=\\frac{1}{2}(\\angle CAB+\\angle DAC)=\\frac{1}{2}\\times 120^\\circ=60^\\circ$。` },

{ id: 'math18-27', src: '溫故歷屆基測試題',
  q: `如圖，$\\triangle ABC$ 中，$D$ 在 $\\overline{BC}$ 上，$F$ 在直線 $AB$ 上，$\\overline{DF}$ 交 $\\overline{AC}$ 於 $E$。若 $\\angle B=40^\\circ$，$\\angle C=55^\\circ$，$\\angle DEC=43^\\circ$，則 $\\angle F=$？【93 基測二】`,
  img: m18Svg(210, 150, m18P('M15 130H195L128 35Z M128 35L157 11L140 130'), [[8, 142, 'B'], [201, 142, 'C'], [119, 31, 'A'], [140, 145, 'D'], [162, 66, 'E'], [165, 10, 'F']]),
  opts: [`$40^\\circ$`, `$42^\\circ$`, `$43^\\circ$`, `$55^\\circ$`], ans: 1,
  exp: `$\\triangle DEC$ 中 $\\angle EDC=180^\\circ-55^\\circ-43^\\circ=82^\\circ$。<br>$\\angle EDC$ 是 $\\triangle FBD$ 的外角：$82^\\circ=40^\\circ+\\angle F$，故 $\\angle F=42^\\circ$。` },

{ id: 'math18-28', src: '溫故歷屆基測試題',
  q: `甲、乙、丙、丁四人分別依下列條件作一個與圖中 $\\triangle ABC$ 全等的三角形：<br>甲：$\\overline{AB}=\\sqrt{3}$，$\\overline{AC}=1$，$\\angle B=30^\\circ$<br>乙：$\\overline{AB}=\\sqrt{3}$，$\\overline{BC}=2$，$\\angle B=30^\\circ$<br>丙：$\\overline{AB}=\\sqrt{3}$，$\\overline{AC}=1$，$\\overline{BC}=2$<br>丁：$\\overline{AB}=\\sqrt{3}$，$\\overline{BC}=2$，$\\angle A=90^\\circ$<br>（單位：公分）若其中一人作出的三角形沒有與 $\\triangle ABC$ 全等，此人是誰？【93 基測一】`,
  img: m18Svg(200, 135, m18P('M20 110H180L140 41Z'), [[10, 115, 'B'], [190, 115, 'C'], [140, 35, 'A'], [100, 127, '2'], [72, 70, '√3'], [168, 74, '1'], [53, 106, '30°'], [158, 106, '60°']]),
  opts: [`甲`, `乙`, `丙`, `丁`], ans: 0,
  exp: `乙為 SAS、丙為 SSS、丁為 RHS，都能唯一決定三角形。<br>甲為 SSA：$A$ 到另一邊的距離是 $\\frac{\\sqrt{3}}{2}$，而 $\\frac{\\sqrt{3}}{2}\\lt 1\\lt\\sqrt{3}$，可作出兩種三角形（$\\overline{BC}=1$ 或 $2$），因此可能不全等。` },

{ id: 'math18-29', src: '溫故歷屆基測試題',
  q: `如圖，$\\triangle OAB$ 中，$\\angle AOB\\gt 90^\\circ$，$\\angle B\\gt\\angle A$。$M$、$H$ 在 $\\overline{AB}$ 上，$M$ 為 $\\overline{AB}$ 中點，$\\overline{OH}\\perp\\overline{AB}$。下列何者的長為 $O$ 點與 $\\overline{AB}$ 的距離？【93 基測一】`,
  img: m18Svg(220, 120, m18P('M15 100H205L150 30Z M150 30L110 100 M150 30V100 M142 100V92H150'), [[8, 114, 'A'], [212, 114, 'B'], [150, 24, 'O'], [110, 114, 'M'], [150, 114, 'H']]),
  opts: [`$\\overline{OA}$`, `$\\overline{OM}$`, `$\\overline{OH}$`, `$\\overline{OB}$`], ans: 2,
  exp: `點到線段（直線）的距離是<b>垂線段</b>的長，即 $\\overline{OH}$。` },

{ id: 'math18-30', src: '溫故歷屆基測試題',
  q: `如圖，$\\triangle ASH$ 中 $\\angle A=90^\\circ$，$L$ 為 $\\overline{SH}$ 的中垂線，交 $\\overline{AH}$ 於 $R$。若 $\\overline{AS}=3$，$\\overline{SH}=5$，則 $\\overline{RH}=$？【92 基測二】`,
  img: m18Svg(180, 150, m18P('M30 40V130L150 40Z M39 18L124 131 M30 48H38V40'), [[20, 40, 'A'], [22, 142, 'S'], [160, 40, 'H'], [62, 34, 'R'], [132, 142, 'L'], [20, 89, '3'], [102, 94, '5']]),
  opts: [`$1.5$`, `$2$`, `$\\frac{25}{8}$`, `$2.5$`], ans: 2,
  exp: `$\\overline{AH}=\\sqrt{5^2-3^2}=4$。連接 $\\overline{SR}$，中垂線上的點到兩端等距，故 $\\overline{RS}=\\overline{RH}=x$。<br>$\\triangle ASR$ 中：$3^2+(4-x)^2=x^2$，$25-8x=0$，$x=\\frac{25}{8}$。` },

/* ===== 模擬學力基測試題 ===== */
{ id: 'math18-31', src: '模擬學力基測試題',
  q: `圓 $O$ 的半徑為 $r$，與直線 $L$ 相切於 $A$ 點。$L$ 上另有兩點 $B$、$C$，$C$ 在 $A$、$B$ 之間，$\\overline{OB}=20\\sqrt{3}$，$\\overline{BC}=\\overline{OC}=20$。此圓面積為何（平方單位）？`,
  img: m18Svg(225, 150, m18C(150, 69, 61) + m18P('M10 130H215 M45 130L150 69V130 M115 130L150 69'), [[45, 144, 'B'], [115, 144, 'C'], [150, 144, 'A'], [158, 66, 'O'], [80, 144, '20']]),
  opts: [`$900\\pi$`, `$600\\pi$`, `$300\\pi$`, `$100\\pi$`], ans: 2,
  exp: `$\\overline{OA}\\perp L$。設 $\\overline{CA}=x$：<br>$$\\begin{cases}x^2+r^2=20^2\\\\(20+x)^2+r^2=(20\\sqrt{3})^2\\end{cases}$$<br>下式減上式：$400+40x=800$，$x=10$。<br>$r^2=400-100=300$，面積 $=300\\pi$。` },

{ id: 'math18-32', src: '模擬學力基測試題',
  q: `$\\triangle ABC$ 的三邊長為 $3$、$4$、$5$，其外接圓與內切圓面積的比值為何？`,
  img: '', opts: [`$\\frac{25}{4}$`, `$\\frac{9}{4}$`, `$\\frac{4}{9}$`, `$\\frac{25}{9}$`], ans: 0,
  exp: `直角三角形：$R=\\frac{5}{2}$，$r=\\frac{3+4-5}{2}=1$。<br>面積比 $=\\frac{\\pi\\times\\left(\\frac{5}{2}\\right)^2}{\\pi\\times 1^2}=\\frac{25}{4}$。` },

{ id: 'math18-33', src: '模擬學力基測試題',
  q: `一圓面積為 $2\\pi$ 平方公分，其內接等腰直角三角形的面積為 $a$ 平方公分，下列何者正確？`,
  img: '', opts: [`$0\\lt a\\le 1$`, `$1\\lt a\\le 2$`, `$2\\lt a\\le 3$`, `$a\\gt 3$`], ans: 1,
  exp: `$\\pi r^2=2\\pi$，$r=\\sqrt{2}$。<br>內接直角三角形的斜邊是直徑 $2\\sqrt{2}$，兩股長皆為 $2$。<br>$a=\\frac{1}{2}\\times 2\\times 2=2$，故 $1\\lt a\\le 2$。` },

{ id: 'math18-34', src: '模擬學力基測試題',
  q: `$\\triangle ABC$ 中，$\\overline{AB}=\\overline{AC}$，$\\angle A=40^\\circ$。$O$ 在三角形內部，且 $\\angle OBC=\\angle OCA$，則 $\\angle BOC=$？`,
  img: m18Svg(200, 160, m18P('M100 10L53 140H147Z M53 140L100 107L147 140'), [[100, 8, 'A'], [45, 153, 'B'], [155, 153, 'C'], [100, 101, 'O']]),
  opts: [`$90^\\circ$`, `$100^\\circ$`, `$110^\\circ$`, `$120^\\circ$`], ans: 2,
  exp: `$\\angle ABC=\\angle ACB=\\frac{180^\\circ-40^\\circ}{2}=70^\\circ$。<br>$\\angle OBC+\\angle OCB=\\angle OCA+\\angle OCB=70^\\circ$。<br>$\\angle BOC=180^\\circ-70^\\circ=110^\\circ$。` },

{ id: 'math18-35', src: '模擬學力基測試題',
  q: `$P$ 為正 $\\triangle ABC$ 內部一點，到 $\\overline{AB}$、$\\overline{BC}$、$\\overline{AC}$ 的距離分別為 $\\overline{PD}$、$\\overline{PE}$、$\\overline{PF}$，$\\overline{AH}$ 為高。下列關係何者正確？`,
  img: m18Svg(200, 150, m18P('M100 10L30 131H170Z M100 10V131 M65 71L90 85L130 62 M90 85V131'), [[100, 8, 'A'], [22, 144, 'B'], [178, 144, 'C'], [55, 70, 'D'], [90, 145, 'E'], [105, 145, 'H'], [140, 60, 'F'], [85, 80, 'P']]),
  opts: [`$\\overline{PD}-\\overline{PE}-\\overline{PF}=\\overline{AH}$`, `$\\overline{PD}+\\overline{PE}-\\overline{PF}=\\overline{AH}$`, `$\\overline{PD}-\\overline{PE}+\\overline{PF}=\\overline{AH}$`, `$\\overline{PD}+\\overline{PE}+\\overline{PF}=\\overline{AH}$`], ans: 3,
  exp: `連接 $\\overline{PA}$、$\\overline{PB}$、$\\overline{PC}$，設邊長為 $a$。<br>$\\triangle ABP+\\triangle BCP+\\triangle ACP=\\triangle ABC$<br>$\\frac{1}{2}a(\\overline{PD}+\\overline{PE}+\\overline{PF})=\\frac{1}{2}a\\times\\overline{AH}$<br>故 $\\overline{PD}+\\overline{PE}+\\overline{PF}=\\overline{AH}$。` },

/* ===== 進階練習題 ===== */
{ id: 'math18-36', src: '進階練習題',
  q: `直角 $\\triangle ABC$ 中，$\\angle C=90^\\circ$，中線 $\\overline{AD}=7$，中線 $\\overline{BE}=4$，則 $\\overline{AB}=$？`,
  img: m18Svg(190, 155, m18P('M30 15V135H165Z M30 15L98 135 M30 75L165 135 M30 125H40V135'), [[30, 11, 'A'], [173, 148, 'B'], [20, 148, 'C'], [98, 150, 'D'], [19, 78, 'E']]),
  opts: [`$3\\sqrt{5}$`, `$5\\sqrt{3}$`, `$2\\sqrt{13}$`, `$13\\sqrt{2}$`], ans: 2,
  exp: `設 $\\overline{BC}=a$、$\\overline{AC}=b$。<br>$b^2+\\left(\\frac{a}{2}\\right)^2=49$，$a^2+\\left(\\frac{b}{2}\\right)^2=16$<br>兩式相加：$\\frac{5}{4}(a^2+b^2)=65$，$a^2+b^2=52$。<br>$\\overline{AB}=\\sqrt{52}=2\\sqrt{13}$。` },

{ id: 'math18-37', src: '進階練習題',
  q: `正 $\\triangle ABC$ 的邊長為 $10$ 公分，$Q$ 為其內心。由 $Q$ 向三邊作垂線，若三條垂線段長的和為 $a$ 公分，則 $a$ 的範圍為何？`,
  img: '', opts: [`$0\\lt a\\le 5$`, `$5\\lt a\\le 10$`, `$10\\lt a\\le 15$`, `$15\\lt a\\le 20$`], ans: 1,
  exp: `正三角形中，內部任一點到三邊距離和等於高。<br>$a=\\frac{\\sqrt{3}}{2}\\times 10=5\\sqrt{3}\\approx 8.66$，故 $5\\lt a\\le 10$。<br>（另解：$Q$ 也是重心，每段垂線長為高的 $\\frac{1}{3}$。）` },

{ id: 'math18-38', src: '進階練習題',
  q: `若 $\\triangle ABC$ 的面積為 $15$ 平方公分，內切圓半徑為 $2$ 公分，且 $\\overline{AB}=6$ 公分，$\\overline{BC}=5$ 公分，則 $\\overline{AC}=$？（公分）`,
  img: '', opts: [`4`, `5`, `6`, `7`], ans: 0,
  exp: `依公式「面積 $=r\\times s$」，設 $\\overline{AC}=x$：<br>$\\frac{1}{2}(6+5+x)\\times 2=15$，$x=4$。<br>⚠️ 校訂註記：本題數據互相矛盾。邊長 $6$、$5$、$4$ 的三角形面積實際為 $\\frac{15\\sqrt{7}}{4}\\approx 9.92$，並非 $15$。本題僅用來練習公式的代入。` },

{ id: 'math18-39', src: '進階練習題',
  q: `如圖，$ABCD$ 和 $CEFG$ 都是正方形，若 $\\angle 2=\\angle DCG=30^\\circ$，$\\angle CED=25^\\circ$，則 $\\angle GBC=$？`,
  img: m18Svg(200, 200, m18P('M15 80H75V140H15Z M75 140L116 70L186 110L146 181Z M15 140L116 70 M75 80L146 181'), [[12, 75, 'A'], [75, 75, 'D'], [8, 152, 'B'], [70, 154, 'C'], [121, 63, 'G'], [196, 113, 'F'], [147, 195, 'E'], [66, 130, '1'], [83, 118, '2'], [95, 136, '3']]),
  opts: [`$25^\\circ$`, `$35^\\circ$`, `$45^\\circ$`, `$55^\\circ$`], ans: 1,
  exp: `$\\overline{BC}=\\overline{DC}$、$\\overline{CG}=\\overline{CE}$、$\\angle BCG=\\angle DCE=90^\\circ+30^\\circ=120^\\circ$，故 $\\triangle BCG\\cong\\triangle DCE$（SAS）。<br>$\\angle GBC=\\angle EDC=180^\\circ-120^\\circ-25^\\circ=35^\\circ$。` },

{ id: 'math18-40', src: '進階練習題',
  q: `如圖，$\\overline{AB}=\\overline{BC}=\\overline{CD}$，$\\overline{AD}=\\overline{AE}$，$\\overline{DE}=\\overline{BE}$，則 $\\angle C=$？`,
  img: m18Svg(195, 145, m18P('M15 130H135L172 16Z M135 130L112 60L149 87'), [[8, 142, 'C'], [140, 144, 'B'], [180, 14, 'A'], [104, 54, 'D'], [159, 92, 'E']]),
  opts: [`$62^\\circ$`, `$26^\\circ$`, `$36^\\circ$`, `$63^\\circ$`], ans: 2,
  exp: `$\\overline{BC}=\\overline{CD}$，設 $\\angle CDB=\\angle CBD=x$，則 $\\angle C=180^\\circ-2x$。<br>$\\overline{AB}=\\overline{BC}$，得 $\\angle A=\\angle C=180^\\circ-2x$。<br>$\\overline{AD}=\\overline{AE}$，得 $\\angle ADE=\\angle AED=x$。<br>$\\overline{DE}=\\overline{BE}$，由外角定理得 $\\angle EDB=\\angle EBD=\\frac{x}{2}$。<br>在直線 $AC$ 上：$x+\\frac{x}{2}+x=180^\\circ$，$x=72^\\circ$。<br>$\\angle C=180^\\circ-144^\\circ=36^\\circ$。` }
]
};
