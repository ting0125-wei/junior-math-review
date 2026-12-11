/*
 * Unit 17 四邊形的幾何推理
 * 與原講義不同之處（請老師複核）：
 *  1. 能力一 講解一：面積應為 20√3（原講義誤植 20√2）。
 *  2. 基本觀念題 5：原圖與條件不足以判讀（寫 ∠E=40°），改以 ∠BCD=40° 重述，答案仍為 220°。
 *  3. 模擬題 7：題文「AC=6」依圖更正為 BC=6。
 *  4. 模擬題 9：題文「平行四邊形」依圖更正為矩形（否則條件不足）。
 *  5. 進階題 1：補上必要假設；依該假設正確值為 36+√3/4，選項 A 已更正（原為 36+√3/2）。
 *  6. 歷屆題 10：原講義缺選項，沿用歷屆題 7 的選項。
 */
window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

(function () {
  // ---------- SVG 小工具 ----------
  var SV = function (vb, body, w) {
    return `<svg viewBox="${vb}" class="mx-auto my-2 w-full" style="max-width:${w || 240}px" fill="none" stroke="currentColor" stroke-width="1.5">${body}</svg>`;
  };
  var PG = function (p, fill) {
    return `<polygon points="${p}"${fill ? ' fill="#f59e0b" fill-opacity="0.3"' : ''}/>`;
  };
  var LN = function (p, dash) {
    return `<polyline points="${p}"${dash ? ' stroke-dasharray="4 3"' : ''}/>`;
  };
  // 文字格式："x,y,字;x,y,字"
  var TX = function (s) {
    return s.split(';').map(function (t) {
      var a = t.split(',');
      return `<text x="${a[0]}" y="${a[1]}" font-size="12" fill="currentColor" stroke="none" text-anchor="middle">${a.slice(2).join(',')}</text>`;
    }).join('');
  };
  var H3 = 'text-lg font-bold mb-2';
  var TB = 'w-full text-sm text-center border-collapse';
  var TD = 'border border-slate-300 dark:border-slate-600 px-2 py-1';
  var EX = function (title, q, fig, sol) {
    return `<div class="${BC}"><h4 class="font-bold mb-1">${title}</h4><p>${q}</p>${fig}<details class="mt-2"><summary class="cursor-pointer font-semibold">看詳解</summary><div class="mt-2 space-y-1">${sol}</div></details></div>`;
  };

  // ---------- 重點筆記 ----------
  var notes = `
<div class="${BC}">
<h3 class="${H3}">🎯 能力指標</h3>
<ul class="list-disc pl-5">
<li>S-4-01：能根據給定的性質作局部推理。</li>
<li>S-4-04：能根據性質瞭解某些圖形間的包含關係。</li>
<li>S-3-01：能使用形體的性質描述某一類形體。</li>
<li>S-3-02：能指出合於所予性質的形體。</li>
<li>S-3-05：能利用形體解決幾何問題。</li>
</ul>
</div>

<h2 class="text-xl font-bold mb-3">能力一：四邊形的性質</h2>

<div class="${BC}">
<h3 class="${H3}">平行四邊形</h3>
<p><b>定義</b>：兩雙對邊分別<span class="cloze">平行</span>的四邊形。</p>
${SV('0 0 220 120', PG('60,20 200,20 160,100 20,100') + LN('60,20 160,100') + LN('200,20 20,100') + TX('55,16,A;206,16,D;14,114,B;166,114,C;110,52,O'))}
<p><b>性質</b></p>
<ol class="list-decimal pl-5">
<li>任一對角線將它分為兩個<span class="cloze">全等</span>的三角形。</li>
<li>兩組對邊<span class="cloze">相等</span>。</li>
<li>兩組對角<span class="cloze">相等</span>。</li>
<li>兩對角線<span class="cloze">互相平分</span>。</li>
</ol>
<p class="mt-2"><b>判別</b>（符合任一項即為平行四邊形）</p>
<ol class="list-decimal pl-5">
<li>兩雙對邊互相平行。</li>
<li>兩雙對邊相等。</li>
<li>兩雙對角相等。</li>
<li>對角線互相平分。</li>
<li>一組對邊<span class="cloze">平行且相等</span>。</li>
</ol>
<p class="mt-2">面積 $=$ <span class="cloze">底 $\\times$ 高</span></p>
<p class="mt-2"><b>平行四邊形個數</b>：一組平行線 $m$ 條、另一組 $n$ 條，可決定
<span class="cloze">$\\dfrac{m(m-1)}{2}\\times\\dfrac{n(n-1)}{2}$</span> 個。</p>
<p>例：4 條與 3 條，共 $\\dfrac{4\\times3}{2}\\times\\dfrac{3\\times2}{2}=18$ 個。</p>
${SV('0 0 200 90', LN('10,20 180,20') + LN('10,40 180,40') + LN('10,60 180,60') + LN('10,80 180,80') + LN('30,88 90,8') + LN('70,88 130,8') + LN('110,88 170,8'), 200)}
</div>

<div class="${BC}">
<h3 class="${H3}">菱形</h3>
<p><b>定義</b>：<span class="cloze">四邊相等</span>的四邊形。</p>
${SV('0 0 160 170', PG('80,15 135,85 80,155 25,85') + LN('80,15 80,155') + LN('25,85 135,85') + TX('80,11,A;14,89,B;80,168,C;146,89,D'), 150)}
<p><b>性質</b>：(1) 對角線<span class="cloze">平分頂角</span>。(2) 對角線<span class="cloze">互相垂直平分</span>。(3) 四邊相等。</p>
<p><b>判別</b>：菱形與正方形的差別在於正方形四個角皆為<span class="cloze">直角</span>。</p>
<p>設兩對角線長為 $a,b$：</p>
<p>面積 $=$ <span class="cloze">$\\dfrac{1}{2}ab$</span>，周長 $=$ <span class="cloze">$2\\sqrt{a^2+b^2}$</span></p>
</div>

<div class="${BC}">
<h3 class="${H3}">鳶（箏）形</h3>
<p><b>定義</b>：<span class="cloze">兩雙鄰邊相等</span>的四邊形。</p>
${SV('0 0 140 180', PG('70,15 115,65 70,165 25,65') + LN('70,15 70,165') + LN('25,65 115,65') + TX('70,11,A;15,69,B;70,178,C;125,69,D'), 130)}
<p><b>性質</b>：兩對角線<span class="cloze">互相垂直</span>，其中一條被另一條<span class="cloze">平分</span>。</p>
<p><b>判別</b>：本講義中，鳶形指兩對角線不互相平分、且四邊不全等長者（與菱形區分）。</p>
<p>面積 $=$ <span class="cloze">$\\dfrac{1}{2}\\times$ 對角線乘積</span></p>
</div>

<div class="${BC}">
<h3 class="${H3}">梯形</h3>
<p><b>定義</b>：一組對邊<span class="cloze">平行</span>，另一組對邊<span class="cloze">不平行</span>的四邊形。</p>
${SV('0 0 200 120', PG('60,20 140,20 180,100 20,100') + TX('54,16,A;146,16,D;14,114,B;186,114,C'), 200)}
<p><b>等腰梯形性質</b>：(1) 兩底角<span class="cloze">相等</span>。(2) 兩腰相等。(3) 兩對角線<span class="cloze">相等</span>。</p>
<p><b>重要線段</b></p>
<ol class="list-decimal pl-5">
<li>中線平行兩底，長等於<span class="cloze">兩底和的一半</span>。</li>
<li>兩對角線中點的連線平行兩底，長等於<span class="cloze">兩底差絕對值的一半</span>。</li>
</ol>
<p>面積 $=$ <span class="cloze">$\\dfrac{1}{2}\\times($上底 $+$ 下底$)\\times$ 高</span></p>
</div>

<div class="${BC}">
<h3 class="${H3}">四邊形家譜（文氏圖）</h3>
${SV('0 0 320 200', '<rect x="5" y="5" width="310" height="190"/><ellipse cx="120" cy="108" rx="105" ry="80"/><circle cx="92" cy="112" r="48"/><circle cx="148" cy="112" r="48"/><circle cx="268" cy="65" r="33"/><circle cx="268" cy="145" r="33"/>' + TX('35,20,四邊形;120,45,平行四邊形;72,116,長方形;120,105,正;120,119,方;120,133,形;170,116,菱形;268,69,鳶形;268,149,梯形'), 340)}
<p>正方形 $=$ <span class="cloze">長方形 $\\cap$ 菱形</span></p>
</div>

<h3 class="${H3}">📐 平行四邊形的角度、周長與面積</h3>
${EX('講解一', '平行四邊形 ABCD 的對角線交於 O。$\\angle BAD$ 的兩倍比 $\\angle ABC$ 的三倍多 $85^\\circ$，$\\overline{AC}=8$ cm，$\\overline{BD}=10$ cm，$\\angle AOB=60^\\circ$。求 (1) $\\angle BCD-\\angle ADC$ (2) 面積。',
  SV('0 0 220 130', PG('60,20 200,20 160,105 20,105') + LN('60,20 160,105') + LN('200,20 20,105') + LN('60,20 82,79', true) + TX('55,16,A;206,16,D;14,120,B;166,120,C;110,53,O;86,93,H')),
  `<p>(1) $2\\angle BAD=3\\angle ABC+85^\\circ$ 且 $\\angle ABC+\\angle BAD=180^\\circ$，得 $\\angle ABC=55^\\circ$、$\\angle BAD=125^\\circ$。</p><p>$\\angle BCD-\\angle ADC=125^\\circ-55^\\circ=$ <span class="cloze">$70^\\circ$</span></p><p>(2) 作 $\\overline{AH}\\perp\\overline{BD}$，$\\overline{AO}=4$，$\\angle AOH=60^\\circ$，故 $\\overline{AH}=2\\sqrt{3}$。</p><p>面積 $=2\\times\\triangle ABD=2\\times\\dfrac{1}{2}\\times10\\times2\\sqrt{3}=$ <span class="cloze">$20\\sqrt{3}$</span> cm²</p>`)}
${EX('練習一', '平行四邊形 ABCD 中，$\\overline{AE}\\perp\\overline{BC}$，$\\overline{AE}=12$ cm，$\\overline{CD}=13$ cm，$\\triangle AOD$ 面積為 51 cm²，求周長。',
  SV('0 0 220 130', PG('60,20 200,20 130,66', true) + PG('60,20 200,20 160,105 20,105') + LN('60,20 160,105') + LN('200,20 20,105') + LN('60,20 60,105') + TX('55,16,A;206,16,D;14,120,B;166,120,C;60,120,E;112,70,O')),
  `<p>面積 $=4\\times\\triangle AOD=204$。</p><p>$\\overline{BC}=204\\div12=17$，周長 $=2\\times(17+13)=$ <span class="cloze">60</span> cm</p>`)}

<h3 class="${H3}">💎 菱形的周長與面積</h3>
${EX('講解二', '菱形周長 60 公分，兩對角線長為 18 公分與 $x$ 公分，求 $x$。',
  SV('0 0 160 170', PG('80,15 125,75 80,135 35,75') + LN('80,15 80,135') + LN('35,75 125,75') + TX('48,40,15;58,89,9;92,50,x/2'), 150),
  `<p>邊長 $=60\\div4=15$。由商高定理 $9^2+\\left(\\dfrac{x}{2}\\right)^2=15^2$，$x^2=576$，$x=$ <span class="cloze">24</span>（負不合）。</p>`)}
${EX('練習二', '菱形 ABCD 中，E 為 $\\overline{BC}$ 中點，$\\overline{AE}$ 交 $\\overline{BD}$ 於 F，$\\overline{OF}=5$ 公分，菱形面積 1080 平方公分，求周長。',
  SV('0 0 160 180', PG('80,15 135,90 80,165 25,90') + LN('80,15 80,165') + LN('25,90 135,90') + LN('80,15 52.5,127.5') + TX('80,11,A;14,94,B;80,178,C;146,94,D;44,140,E;56,86,F;90,104,O'), 150),
  `<p>$\\overline{BO}$ 與 $\\overline{AE}$ 皆為 $\\triangle ABC$ 的中線，F 為重心，$\\overline{BO}=3\\overline{OF}=15$，$\\overline{BD}=30$。</p><p>$\\overline{AC}=1080\\times2\\div30=72$。</p><p>周長 $=2\\sqrt{30^2+72^2}=$ <span class="cloze">156</span> 公分</p>`)}

<h3 class="${H3}">🪁 梯形與鳶形</h3>
${EX('講解三', '鳶形 ABCD 中，$\\overline{AB}=\\overline{AD}=12$，$\\overline{BC}=\\overline{CD}=10$，$\\angle BAD=60^\\circ$，求面積。',
  SV('0 0 140 180', PG('70,15 120,100 70,166 20,100') + LN('70,15 70,166') + LN('20,100 120,100') + TX('70,11,A;10,104,B;70,178,C;130,104,D;38,56,12;38,142,10;80,114,O'), 130),
  `<p>$\\triangle ABD$ 為正三角形，$\\overline{BD}=12$，$\\overline{AO}=6\\sqrt{3}$。</p><p>$\\overline{CO}=\\sqrt{10^2-6^2}=8$，$\\overline{AC}=6\\sqrt{3}+8$。</p><p>面積 $=\\dfrac{1}{2}\\times12\\times(6\\sqrt{3}+8)=$ <span class="cloze">$36\\sqrt{3}+48$</span></p>`)}
${EX('練習三', '梯形 ABCD 中，$\\overline{AB}\\parallel\\overline{CD}$，$\\overline{AC}\\perp\\overline{BC}$，$\\overline{AD}=\\overline{BC}=15$ cm，$\\overline{AB}=25$ cm，求面積。',
  SV('0 0 240 130', PG('20,105 220,105 148,9 92,9') + LN('92,9 220,105') + LN('92,9 92,105', true) + LN('148,9 148,105', true) + TX('12,118,B;228,118,A;82,14,C;158,14,D;92,120,H;148,120,E;45,56,15;195,56,15')),
  `<p>$\\overline{AC}=\\sqrt{25^2-15^2}=20$，高 $\\overline{CH}=\\dfrac{15\\times20}{25}=12$。</p><p>$\\overline{BH}=\\sqrt{15^2-12^2}=9$，$\\overline{CD}=25-9\\times2=7$。</p><p>面積 $=\\dfrac{1}{2}(7+25)\\times12=$ <span class="cloze">192</span> cm²</p>`)}

<h2 class="text-xl font-bold mb-3">能力二：中點連線的性質</h2>

<div class="${BC}">
<h3 class="${H3}">三角形中點連線</h3>
${SV('0 0 180 130', PG('100,15 20,115 160,115') + LN('60,65 130,65') + TX('100,11,A;12,126,B;168,126,C;48,68,D;142,68,E'), 180)}
<p>D、E 為 $\\overline{AB}$、$\\overline{AC}$ 中點：</p>
<p>(1) $\\overline{DE}\\parallel$ <span class="cloze">$\\overline{BC}$</span>　(2) $\\overline{DE}=$ <span class="cloze">$\\dfrac{1}{2}\\overline{BC}$</span>　(3) $\\triangle ADE=$ <span class="cloze">$\\dfrac{1}{4}$</span> $\\triangle ABC$</p>
</div>

<div class="${BC}">
<h3 class="${H3}">梯形中點連線</h3>
${SV('0 0 200 120', PG('70,15 130,15 180,100 20,100') + LN('45,57.5 155,57.5') + TX('64,12,A;136,12,D;12,112,B;188,112,C;32,61,E;167,61,F'), 190)}
<p>$\\overline{AD}\\parallel\\overline{BC}$，E、F 為兩腰中點：</p>
<p>(1) $\\overline{AD}\\parallel\\overline{EF}\\parallel\\overline{BC}$　(2) $\\overline{EF}=$ <span class="cloze">$\\dfrac{1}{2}(\\overline{AD}+\\overline{BC})$</span></p>
</div>

<div class="${BC}">
<h3 class="${H3}">任意四邊形中點連線</h3>
${SV('0 0 220 140', PG('50,15 180,30 200,115 20,125') + PG('115,22.5 190,72.5 110,120 35,70', true) + LN('50,15 200,115', true) + LN('180,30 20,125', true) + TX('45,12,A;190,26,D;12,136,B;210,126,C;116,17,P;24,70,Q;110,135,R;202,74,S'))}
<p>(1) PQRS 必為<span class="cloze">平行四邊形</span></p>
<p>(2) PQRS 周長 $=$ <span class="cloze">$\\overline{AC}+\\overline{BD}$</span></p>
<p>(3) PQRS 面積 $=$ <span class="cloze">$\\dfrac{1}{2}$</span> $\\times$ ABCD 面積</p>
</div>

<div class="${BC}">
<h3 class="${H3}">四邊形綜合性質歸納</h3>
<table class="${TB}">
<tr><th class="${TD}">原四邊形</th><th class="${TD}">連接各邊中點</th><th class="${TD}">內角平分線圍成</th></tr>
<tr><td class="${TD}">平行四邊形</td><td class="${TD}"><span class="cloze">平行四邊形</span></td><td class="${TD}"><span class="cloze">矩形</span></td></tr>
<tr><td class="${TD}">正方形</td><td class="${TD}"><span class="cloze">正方形</span></td><td class="${TD}">無</td></tr>
<tr><td class="${TD}">矩形</td><td class="${TD}"><span class="cloze">菱形</span></td><td class="${TD}"><span class="cloze">正方形</span></td></tr>
<tr><td class="${TD}">菱形</td><td class="${TD}"><span class="cloze">矩形</span></td><td class="${TD}">無</td></tr>
<tr><td class="${TD}">鳶形</td><td class="${TD}"><span class="cloze">矩形</span></td><td class="${TD}">無</td></tr>
<tr><td class="${TD}">等腰梯形</td><td class="${TD}"><span class="cloze">菱形</span></td><td class="${TD}"><span class="cloze">鳶形</span></td></tr>
</table>
</div>

<h3 class="${H3}">🔺 三角形中點連線應用</h3>
${EX('講解一', '$\\triangle ABC$ 中，D、E 三等分 $\\overline{AB}$，$\\overline{DP}\\parallel\\overline{EQ}\\parallel\\overline{BC}$，由上而下三塊為甲、乙、丙，求面積比。',
  SV('0 0 160 150', PG('90,15 20,135 140,135') + LN('66.7,55 106.7,55') + LN('43.3,95 123.3,95') + TX('90,11,A;56,55,D;118,55,P;32,95,E;134,95,Q;12,146,B;148,146,C;88,45,甲;85,80,乙;82,120,丙'), 160),
  `<p>$\\triangle ADP:\\triangle AEQ:\\triangle ABC=1^2:2^2:3^2=1:4:9$。</p><p>甲：乙：丙 $=1:(4-1):(9-4)=$ <span class="cloze">$1:3:5$</span></p>`)}
${EX('練習一', '$\\overline{BD}=\\overline{DE}=\\overline{EF}=\\overline{FC}$，$\\overline{LD}\\parallel\\overline{KE}\\parallel\\overline{JF}\\parallel\\overline{AC}$，$\\overline{GF}\\parallel\\overline{HE}\\parallel\\overline{ID}\\parallel\\overline{AB}$，$\\overline{AB}=9$、$\\overline{BC}=8$、$\\overline{AC}=7$，求所有斜線三角形的周長總和。',
  SV('0 0 220 170', PG('150,15 20,150 190,150') + PG('117.5,48.8 160,48.8 138,82.5', true) + PG('85,82.5 127.5,82.5 105,116', true) + PG('127.5,82.5 170,82.5 148,116', true) + PG('52.5,116 95,116 62.5,150', true) + PG('95,116 137.5,116 105,150', true) + PG('137.5,116 180,116 147.5,150', true) + LN('52.5,116 180,116') + LN('85,82.5 170,82.5') + LN('117.5,48.8 160,48.8') + LN('52.5,116 62.5,150 127.5,82.5 160,48.8') + LN('85,82.5 147.5,150') + LN('117.5,48.8 190,150') + TX('150,11,A;12,162,B;198,162,C;62,164,D;105,164,E;147,164,F')),
  `<p>6 個斜線小三角形的三邊分別為大三角形各邊的 $\\dfrac{1}{4}$。</p><p>總和 $=6\\times\\dfrac{9+8+7}{4}=$ <span class="cloze">36</span></p>`)}

<h3 class="${H3}">🔷 四邊形中點連線應用</h3>
${EX('講解二', '平行四邊形 ABCD 中，E、F、G、H 分別為 $\\overline{OA},\\overline{OB},\\overline{OC},\\overline{OD}$ 中點，$\\overline{AB}=6$，$\\overline{AD}=10$。求 (1) EFGH 周長 (2) EFGH 與 ABCD 的面積比值。',
  SV('0 0 220 130', PG('60,20 200,20 160,105 20,105') + PG('85,41 155,41 135,84 65,84', true) + LN('60,20 160,105') + LN('200,20 20,105') + TX('55,16,A;206,16,D;14,120,B;166,120,C;78,38,E;55,86,F;146,90,G;164,40,H;130,14,10;30,60,6')),
  `<p>(1) $\\overline{EF}=3$，$\\overline{EH}=5$，周長 $=2(3+5)=$ <span class="cloze">16</span></p><p>(2) 邊長比 $1:2$，面積比 $1:4$，比值 <span class="cloze">$\\dfrac{1}{4}$</span></p>`)}
${EX('練習二', '菱形 ABCD 周長 32 公分，$\\angle A=120^\\circ$，P、Q、R、S 為四邊中點，求 PQRS 的周長與面積。',
  SV('0 0 220 130', PG('110,15 197,65 110,115 23,65') + PG('66.5,40 153.5,40 153.5,90 66.5,90', true) + LN('23,65 197,65') + LN('110,15 110,115') + TX('110,11,A;12,69,B;110,128,C;208,69,D;58,36,P;58,102,Q;162,102,R;162,36,S')),
  `<p>邊長 8，$\\overline{AC}=8$，$\\overline{BD}=8\\sqrt{3}$。</p><p>周長 $=\\overline{AC}+\\overline{BD}=$ <span class="cloze">$8+8\\sqrt{3}$</span> cm</p><p>面積 $=\\dfrac{1}{2}\\times\\dfrac{1}{2}\\times8\\times8\\sqrt{3}=$ <span class="cloze">$16\\sqrt{3}$</span> cm²</p>`)}
`;

  // ---------- 叮嚀與易錯 ----------
  var traps = [
    `<b>「一組對邊平行、另一組對邊相等」不一定是平行四邊形</b>，也可能是等腰梯形。必須是<u>同一組</u>對邊平行且相等。`,
    `平行四邊形的對角線只<b>互相平分</b>，不一定相等（矩形才相等），也不一定垂直（菱形才垂直）。`,
    `菱形面積是對角線乘積的<b>一半</b>，別忘了 $\\dfrac{1}{2}$；鳶形也相同。`,
    `本講義文氏圖把鳶形與菱形分開；許多課本則把菱形視為特殊的鳶（箏）形，作答時以授課教材的定義為準。`,
    `性質的傳承方向是「大類 → 小類」：平行四邊形有的性質，矩形、菱形、正方形都有，反過來不一定成立。`,
    `相似圖形的面積比是<b>邊長比的平方</b>。三等分平行線切出的三塊面積比是 $1:3:5$，不是 $1:4:9$。`,
    `小偏方：看到對角線有 $60^\\circ$、菱形有 $120^\\circ$，先找 $1:\\sqrt{3}:2$ 的直角三角形。`,
    `小偏方：梯形求高，可<b>平移一腰</b>拼出三角形，或從上底兩端作垂線。`,
    `小偏方：過平行四邊形<b>對角線交點</b>的任意直線，都能平分其面積。`,
    `小偏方：中點四邊形只看原圖對角線。對角線相等 → 菱形；垂直 → 矩形；又相等又垂直 → 正方形。`,
    `小偏方：平行四邊形內任一點 P，$\\triangle PAB+\\triangle PCD=\\triangle PAD+\\triangle PBC$。`
  ].map(function (t) { return `<li class="${TP}">⚠️ ${t}</li>`; }).join('');

  // ---------- 互動實驗室 ----------
  var field = function (cls, label, val, extra) {
    return `<label class="block text-sm">${label}<input type="number" class="${cls} ${IN}" value="${val}" min="${extra || 0}" step="any"></label>`;
  };
  var slider = function (cls, label, val, min, max) {
    return `<label class="block text-sm">${label}：<b class="${cls}-v">${val}</b><input type="range" class="${cls} ${IN}" value="${val}" min="${min}" max="${max}" step="1"></label>`;
  };
  var lab = `
<div class="${BC}">
<h3 class="${H3}">🧮 四邊形計算機</h3>
<label class="block text-sm mb-2">圖形
<select class="qc-type ${IN}">
<option value="rhombus">菱形（兩對角線）</option>
<option value="kite">鳶形（兩對角線）</option>
<option value="trap">梯形（上底、下底、高）</option>
<option value="count">平行線組成的平行四邊形個數</option>
</select></label>
<div class="grid grid-cols-3 gap-2">
${field('qc-a', '<span class="qc-la">對角線 a</span>', 10)}
${field('qc-b', '<span class="qc-lb">對角線 b</span>', 24)}
<div class="qc-wc">${field('qc-c', '高 h', 6)}</div>
</div>
<div class="qc-out mt-3 font-semibold"></div>
</div>
<div class="${BC}">
<h3 class="${H3}">🔷 中點四邊形模擬器</h3>
<p class="text-sm mb-2">拖動交點到四頂點的距離與對角線夾角，觀察原圖形與中點四邊形的變化。</p>
<div class="grid grid-cols-2 gap-2">
${slider('mq-oa', 'OA', 60, 10, 90)}
${slider('mq-oc', 'OC', 60, 10, 90)}
${slider('mq-ob', 'OB', 90, 10, 120)}
${slider('mq-od', 'OD', 90, 10, 120)}
</div>
${slider('mq-t', '對角線夾角（度）', 70, 20, 160)}
<svg class="mq-svg mx-auto my-2 w-full" viewBox="-140 -110 280 220" style="max-width:360px" fill="none" stroke="currentColor" stroke-width="1.5"></svg>
<div class="mq-out font-semibold"></div>
</div>`;

  function labInit(root) {
    var q = function (s) { return root.querySelector(s); };
    var fmt = function (x) { return Number(x.toFixed(3)).toString(); };

    function calc() {
      var type = q('.qc-type').value;
      var a = parseFloat(q('.qc-a').value), b = parseFloat(q('.qc-b').value), c = parseFloat(q('.qc-c').value);
      var names = { rhombus: ['對角線 a', '對角線 b'], kite: ['對角線 a', '對角線 b'], trap: ['上底', '下底'], count: ['第一組條數 m', '第二組條數 n'] };
      q('.qc-la').textContent = names[type][0];
      q('.qc-lb').textContent = names[type][1];
      q('.qc-wc').style.display = type === 'trap' ? '' : 'none';
      var out = q('.qc-out');
      if (!(a > 0 && b > 0) || (type === 'trap' && !(c > 0))) { out.textContent = '請輸入正數'; return; }
      if (type === 'rhombus') {
        out.innerHTML = `面積 = ${fmt(a * b / 2)}<br>邊長 = ${fmt(Math.hypot(a, b) / 2)}<br>周長 = ${fmt(2 * Math.hypot(a, b))}`;
      } else if (type === 'kite') {
        out.innerHTML = `面積 = ${fmt(a * b / 2)}<br>中點四邊形（矩形）面積 = ${fmt(a * b / 4)}`;
      } else if (type === 'trap') {
        out.innerHTML = `中線長 = ${fmt((a + b) / 2)}<br>對角線中點連線長 = ${fmt(Math.abs(b - a) / 2)}<br>面積 = ${fmt((a + b) * c / 2)}`;
      } else if (Number.isInteger(a) && Number.isInteger(b)) {
        out.textContent = `平行四邊形個數 = ${(a * (a - 1) / 2) * (b * (b - 1) / 2)}`;
      } else {
        out.textContent = '條數請輸入正整數';
      }
    }

    function sim() {
      var v = {};
      ['oa', 'oc', 'ob', 'od', 't'].forEach(function (k) {
        v[k] = parseFloat(q('.mq-' + k).value);
        q('.mq-' + k + '-v').textContent = v[k];
      });
      var r = v.t * Math.PI / 180;
      // AC 為鉛直線，BD 與其夾角 t
      var dx = Math.sin(r), dy = -Math.cos(r);
      var A = [0, -v.oa], C = [0, v.oc], B = [-v.ob * dx, -v.ob * dy], D = [v.od * dx, v.od * dy];
      var mid = function (p, s) { return [(p[0] + s[0]) / 2, (p[1] + s[1]) / 2]; };
      var M = [mid(A, B), mid(B, C), mid(C, D), mid(D, A)];
      var pts = function (arr) { return arr.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); };
      var lab4 = [['A', A], ['B', B], ['C', C], ['D', D]].map(function (e) {
        return `<text x="${e[1][0] * 1.08}" y="${e[1][1] * 1.08 + 4}" font-size="11" fill="currentColor" stroke="none" text-anchor="middle">${e[0]}</text>`;
      }).join('');
      q('.mq-svg').innerHTML = `<polygon points="${pts([A, B, C, D])}"/><polygon points="${pts(M)}" fill="#f59e0b" fill-opacity="0.35"/><polyline points="${pts([A, C])}" stroke-dasharray="4 3"/><polyline points="${pts([B, D])}" stroke-dasharray="4 3"/>${lab4}`;

      var AC = v.oa + v.oc, BD = v.ob + v.od, perp = v.t === 90, eq = AC === BD;
      var para = v.oa === v.oc && v.ob === v.od;
      var name = '一般四邊形';
      if (para) {
        name = perp && eq ? '正方形' : perp ? '菱形' : eq ? '矩形' : '平行四邊形';
      } else if ((v.oa === v.ob && v.oc === v.od) || (v.oa === v.od && v.oc === v.ob)) {
        name = '等腰梯形';
      } else if (Math.abs(v.oa * v.od - v.oc * v.ob) < 1e-9 || Math.abs(v.oa * v.ob - v.oc * v.od) < 1e-9) {
        name = '梯形';
      } else if (perp && (v.ob === v.od || v.oa === v.oc)) {
        name = '鳶形';
      }
      var inner = perp && eq ? '正方形' : perp ? '矩形' : eq ? '菱形' : '平行四邊形';
      var area = AC * BD * Math.sin(r) / 2;
      q('.mq-out').innerHTML = `原圖形：${name}<br>中點四邊形：${inner}<br>AC = ${AC}，BD = ${BD}<br>中點四邊形周長 = AC + BD = ${AC + BD}<br>原面積 = ${fmt(area)}，中點四邊形面積 = ${fmt(area / 2)}`;
    }

    root.querySelectorAll('.qc-type,.qc-a,.qc-b,.qc-c').forEach(function (el) {
      el.addEventListener('input', calc);
      el.addEventListener('change', calc);
    });
    root.querySelectorAll('[class*="mq-"]').forEach(function (el) {
      if (el.tagName === 'INPUT') el.addEventListener('input', sim);
    });
    calc();
    sim();
  }

  // ---------- 題庫 ----------
  var S1 = '十分鐘即時練習（能力一）', S2 = '十分鐘即時練習（能力二）', S3 = '基本觀念題',
      S4 = '溫故歷屆基測試題', S5 = '模擬學力基測試題', S6 = '進階練習題';
  var questions = [];
  var Q = function (src, q, img, opts, ans, exp) {
    questions.push({ id: 'math17-' + (questions.length + 1), src: src, q: q, img: img, opts: opts, ans: ans, exp: exp });
  };
  var ABCD = ['正方形', '菱形', '矩形', '等腰梯形'];
  var RATIO = [`$1:1$`, `$1:\\sqrt{2}$`, `$1:\\sqrt{3}$`, `$1:2$`];
  var rectFig = SV('0 0 240 150', PG('40,70 54,24 200,70', true) + PG('200,70 214,75 200,120', true) + PG('40,70 200,70 200,120 40,120') + LN('40,70 200,120') + LN('5,9 240,82.5') + LN('40,70 54,24') + LN('200,120 214,75') + TX('32,68,A;32,134,B;206,134,C;203,62,D;56,17,E;222,68,F;234,96,L'));

  // ----- 十分鐘即時練習（一） -----
  Q(S1, `一等腰梯形腰長 13 公分，高 12 公分，上底長 8 公分，面積為多少平方公分？`, '',
    ['165', '156', '184', '148'], 1,
    `腰在下底的投影長 $\\sqrt{13^2-12^2}=5$，下底 $=8+5\\times2=18$。<br>面積 $=\\dfrac{1}{2}(8+18)\\times12=156$。`);

  Q(S1, `等腰梯形 ABCD 中，$\\overline{AD}\\parallel\\overline{BC}$，$\\overline{AB}=\\overline{CE}=\\overline{CD}$，$\\overline{BE}=\\overline{CF}$，$\\angle ADC=110^\\circ$，$\\angle DAE=60^\\circ$，求 $\\angle DFE$。`,
    SV('0 0 200 120', PG('70,20 135,20 185,100 20,100') + LN('70,20 100,100 150,44') + TX('68,15,A;138,15,D;12,114,B;193,114,C;100,114,E;160,42,F')),
    [`$100^\\circ$`, `$110^\\circ$`, `$120^\\circ$`, `$130^\\circ$`], 2,
    `$\\angle B=\\angle C=70^\\circ$。$\\triangle ABE\\cong\\triangle ECF$（SAS）。<br>$\\angle BAE=110^\\circ-60^\\circ=50^\\circ$，$\\angle AEB=180^\\circ-70^\\circ-50^\\circ=60^\\circ=\\angle EFC$。<br>$\\angle DFE=180^\\circ-60^\\circ=120^\\circ$。`);

  Q(S1, `若「四邊等長的四邊形稱為菱形」，下列哪一個四邊形<b>不一定</b>是菱形？`,
    SV('0 0 360 100',
      PG('15,25 70,25 70,80 15,80') + TX('42,19,8;8,56,8;42,93,8;42,56,兩直角;15,98,(A)') +
      PG('120,30 175,30 148,78 93,78') + TX('148,24,8;98,52,8;126,42,120°;163,42,60°;106,74,60°;95,96,(B)') +
      PG('220,15 258,52 222,88 192,52') + LN('192,52 258,52') + LN('222,15 222,88') + TX('198,30,5;240,49,4;214,72,3;195,96,(C)') +
      PG('318,25 358,52 318,79 278,52') + LN('278,52 358,52') + LN('318,25 318,79') + TX('298,50,30°;337,64,30°;324,42,3;324,70,3;280,96,(D)'), 380),
    ['圖 (A)', '圖 (B)', '圖 (C)', '圖 (D)'], 2,
    `(A) 兩直角且三邊為 8，為正方形。<br>(B) 由角度知為平行四邊形且鄰邊相等，為菱形。<br>(C) 只知部分線段長，其餘兩段未知，四邊不一定相等。<br>(D) 兩對角線垂直，上下半段皆 3，左右半段皆 $3\\sqrt{3}$，四邊皆為 6。`);

  Q(S1, `平行四邊形 ABCD 中，$\\overline{AB}=x+y$，$\\overline{BC}=x-2y+40$，$\\overline{CD}=2x-18$，$\\overline{AD}=x+3y$，求周長。`, '',
    ['168', '186', '164', '146'], 0,
    `$x+y=2x-18$，$x-2y+40=x+3y$，得 $y=8$，$x=26$。<br>$\\overline{AB}=34$，$\\overline{BC}=50$，周長 $=2(34+50)=168$。`);

  Q(S1, `平行四邊形 ABCD 中，在 $\\overline{BC}$、$\\overline{CD}$ 上取 P、Q，使 $\\angle APC$ 與 $\\angle AQC$ 互補，若 $\\angle PAQ=48^\\circ$，求 $\\angle ABC$。`,
    SV('0 0 220 125', PG('60,20 200,20 160,100 20,100') + LN('60,20 110,100') + LN('60,20 175,70') + TX('55,15,A;206,15,D;14,114,B;166,114,C;110,114,P;186,76,Q')),
    [`$42^\\circ$`, `$44^\\circ$`, `$46^\\circ$`, `$48^\\circ$`], 3,
    `四邊形 APCQ 中 $\\angle APC+\\angle AQC=180^\\circ$，故 $\\angle C=180^\\circ-48^\\circ=132^\\circ$。<br>$\\angle ABC=180^\\circ-132^\\circ=48^\\circ$。`);

  // ----- 十分鐘即時練習（二） -----
  Q(S2, `依序連接一等腰梯形四邊中點，所圍成的四邊形為何？`, '', ABCD, 1,
    `中點四邊形的邊長分別為兩對角線長的一半。等腰梯形兩對角線相等，故四邊相等，為菱形。`);

  Q(S2, `$\\triangle ABC$ 中，$\\overline{AD}=\\overline{DF}=\\overline{FP}=\\overline{BP}$，$\\overline{AE}=\\overline{EQ}=\\overline{QR}=\\overline{CR}$，若 $\\overline{BC}=12$，則 $\\overline{DE}+\\overline{FQ}+\\overline{PR}=$？`,
    SV('0 0 170 140', PG('110,15 20,125 155,125') + LN('87.5,42.5 121,42.5') + LN('65,70 132.5,70') + LN('42.5,97.5 144,97.5') + TX('110,11,A;78,44,D;130,44,E;55,72,F;143,72,Q;32,99,P;154,99,R;12,137,B;163,137,C'), 170),
    ['18', '20', '22', '24'], 0,
    `三線段依序為 $\\overline{BC}$ 的 $\\dfrac14,\\dfrac24,\\dfrac34$，即 $3+6+9=18$。`);

  Q(S2, `梯形 ABCD 中，$\\overline{AB}\\parallel\\overline{CD}$，E、F 為兩腰 $\\overline{AD}$、$\\overline{BC}$ 中點，$\\overline{GH}$ 為高，下列何者可表示梯形面積？`,
    SV('0 0 200 130', PG('60,20 140,20 180,105 20,105') + LN('40,62.5 160,62.5') + LN('85,20 85,105') + TX('52,16,A;148,16,B;12,118,D;188,118,C;28,66,E;172,66,F;85,15,G;85,119,H'), 200),
    [`$\\overline{AB}\\times\\overline{GH}$`, `$\\overline{EF}\\times\\overline{GH}$`, `$(\\overline{AB}+\\overline{CD})\\times\\overline{GH}$`, `$(\\overline{AD}+\\overline{BC})\\times\\overline{GH}$`], 1,
    `$\\overline{EF}=\\dfrac12(\\overline{AB}+\\overline{CD})$，故面積 $=\\overline{EF}\\times\\overline{GH}$。`);

  Q(S2, `四邊形 ABCD 中，$\\overline{AC}\\perp\\overline{BD}$ 於 P，E、F、G、H 為 $\\overline{AB},\\overline{BC},\\overline{CD},\\overline{DA}$ 中點，$\\overline{AC}=8$，$\\overline{BD}=6$，求四邊形 EFGH 面積。`,
    SV('0 0 160 170', PG('90,15 150,100 90,155 20,100') + PG('55,57.5 55,127.5 120,127.5 120,57.5', true) + LN('90,15 90,155') + LN('20,100 150,100') + TX('90,11,A;10,104,B;90,168,C;157,104,D;45,56,E;46,138,F;128,138,G;130,56,H;100,114,P'), 160),
    ['41', '14', '21', '12'], 3,
    `EFGH 為矩形，兩邊長 $\\dfrac{8}{2}=4$、$\\dfrac{6}{2}=3$，面積 $=12$。`);

  Q(S2, `平行四邊形 ABCD 中，作四個內角的平分線交於 P、Q、R、S，四邊形 PQRS 一定是下列何種圖形？（ABCD 非菱形）`,
    SV('0 0 220 120', PG('60,15 205,15 160,100 15,100') + PG('86,58 121,36 134,58 99,79', true) + LN('60,15 111,100') + LN('15,100 156,15') + LN('160,100 109,15') + LN('205,15 64,100') + TX('55,12,A;210,12,D;9,113,B;166,113,C;74,60,P;99,93,Q;146,61,R;118,30,S')),
    ABCD, 2,
    `$\\angle A+\\angle B=180^\\circ$，兩角平分線所成的 $\\angle APB=180^\\circ-90^\\circ=90^\\circ$。同理四角皆為直角，PQRS 為矩形。`);

  // ----- 基本觀念題 -----
  Q(S3, `四邊形 ABCD 滿足下列何種條件時，能確定為平行四邊形？`, '',
    [`$\\angle A=\\angle C$ 且 $\\overline{AB}\\parallel\\overline{CD}$`, `$\\angle A=\\angle B$ 且 $\\angle C=\\angle D$`, `$\\overline{AB}=\\overline{CD}$ 且 $\\overline{AD}\\parallel\\overline{BC}$`, `$\\angle A+\\angle B=\\angle C+\\angle D=180^\\circ$`], 0,
    `(A) 由 $\\overline{AB}\\parallel\\overline{CD}$ 得 $\\angle A+\\angle D=180^\\circ=\\angle B+\\angle C$，又 $\\angle A=\\angle C$，故 $\\angle B=\\angle D$，兩雙對角相等。<br>(B)(C) 可能是等腰梯形。(D) 只保證 $\\overline{AD}\\parallel\\overline{BC}$。`);

  Q(S3, `平行四邊形 ABCD 中，$\\angle BCD$ 為鈍角，$\\overline{AC}$ 與 $\\overline{BD}$ 交於 O，下列何者不正確？`,
    SV('0 0 150 170', PG('50,20 135,20 100,145 15,145') + LN('50,20 100,145') + LN('135,20 15,145') + TX('45,15,A;141,15,D;10,159,B;106,159,C;88,87,O'), 140),
    [`$\\triangle ABC\\cong\\triangle CDA$`, `$\\angle BAD=\\angle DCB$`, `$\\overline{AB}=\\overline{CD}$`, `$\\overline{AC}=\\overline{BD}$`], 3,
    `平行四邊形的對角線互相平分，但不一定等長。$\\angle BCD$ 為鈍角時不是矩形，故 $\\overline{AC}\\neq\\overline{BD}$。`);

  Q(S3, `三個梯形的對應高比為 $1:2:3$，對應中線比為 $2:3:5$，面積比為何？`, '',
    [`$1:2:3$`, `$1:4:9$`, `$2:6:15$`, `$4:9:25$`], 2,
    `梯形面積 $=$ 中線 $\\times$ 高，故面積比 $=(1\\times2):(2\\times3):(3\\times5)=2:6:15$。`);

  Q(S3, `下列作圖法何者無法將平行四邊形 ABCD 分成面積相等的兩部分？`, '',
    [`作對角線 $\\overline{BD}$ 的垂直平分線交一組對邊於兩點`, `過對角線交點 O 作直線交一組對邊於兩點`, `作 $\\angle A$ 的平分線`, `連接對角線 $\\overline{AC}$`], 2,
    `通過對角線交點的直線可平分面積；(A)(B)(D) 皆通過 O。$\\angle A$ 的平分線一般不通過 O。`);

  Q(S3, `平行四邊形 ABCD 中，對角線 $\\overline{BD}$ 平分 $\\angle ABC$（$\\angle1=\\angle2$），$\\angle BCD=40^\\circ$。E 在 $\\overline{BD}$ 往 D 的延長線上，$\\angle3=\\angle CDE$，$\\angle4=\\angle ADB$。求 $\\angle3+\\angle4+\\angle C$。`,
    SV('0 0 260 120', PG('237,36 160,100 60,100 137,36') + LN('160,100 137,36 129,14', true) + TX('245,34,A;165,114,B;52,114,C;148,32,D;122,14,E'), 260),
    [`$210^\\circ$`, `$220^\\circ$`, `$230^\\circ$`, `$240^\\circ$`], 1,
    `$\\angle1=\\angle2$ 且 $\\angle1=\\angle CDB$，故 $\\overline{BC}=\\overline{CD}$，ABCD 為菱形，$\\angle4=\\angle ADB=\\angle CDB$。<br>$\\angle3+\\angle4=(180^\\circ-\\angle CDB)+\\angle CDB=180^\\circ$。<br>總和 $=180^\\circ+40^\\circ=220^\\circ$。`);

  Q(S3, `兩個平行四邊形滑鼠墊 ABCD 與 EFGH 部分重疊得四邊形 PBQH。$\\angle1=\\angle EPB=50^\\circ$，$\\angle2=\\angle FEH=120^\\circ$，$\\angle3=\\angle BQG=65^\\circ$，求 $\\angle B$。`,
    SV('-10 0 240 164', PG('135,15 215,15 175,95 95,95') + PG('30,65 140,65 105,145 5,145') + TX('130,12,A;222,12,D;92,108,B;180,108,C;23,60,E;0,158,F;108,158,G;148,62,H;103,62,P;140,108,Q;98,77,1;42,79,2;124,109,3'), 230),
    [`$55^\\circ$`, `$60^\\circ$`, `$65^\\circ$`, `$70^\\circ$`], 0,
    `四邊形 PBQH 中：$\\angle P=180^\\circ-50^\\circ=130^\\circ$，$\\angle H=180^\\circ-120^\\circ=60^\\circ$，$\\angle Q=180^\\circ-65^\\circ=115^\\circ$。<br>$\\angle B=360^\\circ-130^\\circ-60^\\circ-115^\\circ=55^\\circ$。`);

  Q(S3, `菱形 ABCD 中，$\\overline{AC}$ 為對角線，$\\angle1=\\angle BAC=55^\\circ$，$\\angle2=\\angle CAD$，$\\angle3=\\angle ACB$，求 $\\angle B+\\angle3-\\angle2$。`,
    SV('0 0 180 150', PG('90,15 165,72 90,130 15,72') + LN('90,15 90,130') + TX('90,11,A;7,76,B;90,144,C;173,76,D;80,38,1;100,38,2;80,112,3'), 170),
    [`$55^\\circ$`, `$60^\\circ$`, `$65^\\circ$`, `$70^\\circ$`], 3,
    `$\\angle2=\\angle3=55^\\circ$，$\\angle B=180^\\circ-110^\\circ=70^\\circ$。<br>$\\angle B+\\angle3-\\angle2=70^\\circ$。`);

  Q(S3, `梯形 ABCD 中，上底 $\\overline{AD}=2$，下底 $\\overline{BC}=7$，兩腰 $\\overline{AB}=3$、$\\overline{CD}=4$，求高。`,
    SV('0 0 220 140', PG('56,40 112,40 210,115 20,115') + LN('56,40 56,115') + LN('112,40 112,115', true) + TX('54,35,A;116,35,D;12,128,B;214,128,C;56,129,H;112,129,G;28,76,3;170,74,4'), 220),
    [`$\\dfrac{13}{5}$`, `$\\dfrac{12}{5}$`, `$\\dfrac{13}{4}$`, `$\\dfrac{7}{4}$`], 1,
    `平移一腰得三邊為 $3,4,7-2=5$ 的直角三角形。高 $=\\dfrac{3\\times4}{5}=\\dfrac{12}{5}$。`);

  Q(S3, `四邊形 ABCD 中，$\\angle A=55^\\circ$，$\\angle B=130^\\circ$，$\\angle D=125^\\circ$，下列敘述何者不正確？`,
    SV('0 0 150 190', PG('80,15 130,90 80,175 30,95') + TX('80,11,A;18,99,B;80,188,C;140,94,D;81,40,55°;50,98,130°;110,94,125°'), 130),
    [`$\\overline{AB}$ 和 $\\overline{CD}$ 不平行`, `$\\overline{AD}$ 和 $\\overline{BC}$ 不平行`, `ABCD 不是平行四邊形`, `ABCD 為梯形`], 0,
    `$\\angle C=360^\\circ-55^\\circ-130^\\circ-125^\\circ=50^\\circ$。<br>$\\angle B+\\angle C=180^\\circ$，故 $\\overline{AB}\\parallel\\overline{CD}$；$\\angle A+\\angle B\\neq180^\\circ$，故 $\\overline{AD}$ 不平行 $\\overline{BC}$。所以 (A) 錯。`);

  Q(S3, `等腰梯形的四個內角平分線，可能圍成何種圖形？`, '',
    ['正方形', '矩形', '鳶形', '菱形'], 2,
    `等腰梯形左右對稱，角平分線圍成的四邊形也對稱於同一軸，兩組鄰邊相等，為鳶形（其中兩個對角為直角）。`);

  // ----- 歷屆基測 -----
  Q(S4, `漏斗剖面的管子內寬 4 公分。水滿時，水面到漏斗頸高 6 公分、水面寬 12 公分。水位下降 3 公分後，水面寬幾公分？【94 基測(1)】`,
    SV('0 0 200 150', PG('20,20 180,20 120,100 80,100') + LN('80,100 80,140') + LN('120,100 120,140') + LN('50,60 150,60', true) + TX('100,15,12;100,138,4;100,56,?;12,24,A;188,24,B;40,64,P;160,64,Q;70,106,D;130,106,C'), 180),
    ['6', '7', '8', '9'], 2,
    `下降 3 公分恰為高的一半，水面為梯形中線：$\\dfrac12(4+12)=8$ 公分。`);

  Q(S4, `正六邊形 ABCDEF 中，P、Q 分別為 $\\overline{AF}$、$\\overline{BC}$ 中點。四邊形 APQB 占正六邊形面積的幾分之幾？【94 基測(2)】`,
    SV('0 0 200 170', PG('60,15 140,15 160,50 40,50', true) + PG('60,15 140,15 180,85 140,155 60,155 20,85') + LN('20,85 180,85', true) + TX('56,12,A;146,12,B;192,89,C;146,167,D;54,167,E;8,89,F;28,52,P;172,52,Q'), 170),
    [`$\\dfrac{5}{24}$`, `$\\dfrac{6}{24}$`, `$\\dfrac{7}{24}$`, `$\\dfrac{11}{48}$`], 0,
    `令邊長 $a$，$\\overline{FC}=2a$，$\\overline{PQ}=\\dfrac{3a}{2}$。<br>上下兩梯形等高，面積比 $(a+\\dfrac{3a}{2}):(\\dfrac{3a}{2}+2a)=5:7$。<br>APQB 占半個六邊形的 $\\dfrac{5}{12}$，占全部 $\\dfrac{5}{24}$。`);

  Q(S4, `平行四邊形 ABCD 中，E 在 $\\overline{AD}$ 上，F 在 $\\overline{BE}$ 上，G 在 $\\overline{CD}$ 上，$\\overline{ED}\\parallel\\overline{FG}$，$\\angle D=75^\\circ$，$\\angle ABE=25^\\circ$，求 $\\angle GFB+\\angle GCB$。【93 基測(1)】`,
    SV('0 0 200 160', PG('55,20 180,20 145,140 20,140') + LN('20,140 140,20') + LN('83,77 163.4,77') + TX('52,15,A;186,15,D;140,15,E;76,76,F;175,80,G;12,153,B;150,153,C;38,110,25°;165,36,75°'), 190),
    [`$155^\\circ$`, `$210^\\circ$`, `$235^\\circ$`, `$270^\\circ$`], 2,
    `$\\angle FBC=75^\\circ-25^\\circ=50^\\circ$，$\\angle FGC=\\angle D=75^\\circ$。<br>四邊形 FBCG 中 $\\angle GFB+\\angle GCB=360^\\circ-50^\\circ-75^\\circ=235^\\circ$。`);

  Q(S4, `正方形 ABCD 中，E、F、G、H 為四邊中點，M 為 $\\overline{EH}$ 中點，$\\overline{MF}=4$，求 $\\triangle MFG$ 面積。【93 基測(2)】`,
    SV('0 0 160 160', PG('52.5,47.5 80,135 140,75', true) + PG('20,15 140,15 140,135 20,135') + PG('80,15 140,75 80,135 20,75') + TX('13,14,A;13,148,B;148,148,C;148,14,D;10,79,E;80,149,F;150,79,G;80,11,H;46,44,M'), 160),
    [`$2\\sqrt{3}$`, `$4\\sqrt{3}$`, `$\\dfrac{32}{5}$`, `$\\dfrac{32}{9}$`], 2,
    `設正方形 EFGH 邊長 $x$，$x^2+\\left(\\dfrac{x}{2}\\right)^2=4^2$，$x^2=\\dfrac{64}{5}$。<br>$\\triangle MFG=\\dfrac12 x^2=\\dfrac{32}{5}$。`);

  Q(S4, `A、D、P、R 在直線 $L_1$ 上，B、C、Q 在直線 $L_2$ 上，$L_1\\parallel L_2$。ABCD、ABQP 均為等腰梯形，$\\triangle PQR$ 為等腰三角形（$\\overline{QP}=\\overline{QR}=3$），$\\overline{PR}=2$，$\\overline{BC}=6$。求梯形 ABCD 面積。【93 基測(2)】`,
    SV('0 0 250 120', LN('5,25 245,25') + LN('5,95 245,95') + PG('45,25 20,95 170,95 145,25') + LN('45,25 20,95 200,95 175,25') + LN('175,25 200,95 225,25') + TX('45,18,A;145,18,D;175,18,P;227,18,R;18,110,B;170,110,C;202,110,Q;200,18,2;222,65,3;95,110,6;242,18,L₁;242,110,L₂'), 260),
    [`$4\\sqrt{8}$`, `$5\\sqrt{8}$`, `15`, `18`], 1,
    `兩線距離 $=\\sqrt{3^2-1^2}=\\sqrt{8}$。<br>各梯形腰長皆為 3，故 $\\overline{AD}=\\overline{BC}-\\overline{PR}=4$。<br>面積 $=\\dfrac12(4+6)\\sqrt{8}=5\\sqrt{8}$。`);

  Q(S4, `梯形 ABCD 中，$\\overline{AD}\\parallel\\overline{BC}$，$\\overline{CD}\\perp\\overline{BC}$，$\\overline{AD}=1$、$\\overline{BC}=4$、$\\overline{CD}=8$。N 在 $\\overline{CD}$ 上，$\\overline{BN}$ 將梯形分成面積相等的兩塊，求 $\\overline{DN}$。【93 基測(2)】`,
    SV('0 0 130 170', PG('80,15 100,15 100,145 20,145') + LN('20,145 100,63', true) + TX('76,12,A;108,12,D;12,158,B;108,158,C;112,66,N;90,11,1;110,105,8;60,160,4'), 130),
    ['1', '3', '4', '5'], 1,
    `梯形面積 $=\\dfrac12(1+4)\\times8=20$。$\\triangle BCN=\\dfrac12\\times4\\times\\overline{CN}=10$，$\\overline{CN}=5$，$\\overline{DN}=3$。`);

  Q(S4, `ABCD 為矩形，過 D 作直線 L 平行 $\\overline{AC}$，自 A、C 作 L 的垂線，垂足為 E、F。兩灰色三角形面積和為 $a$，$\\triangle ABC$ 面積為 $b$，求 $a:b$。【91 基測(1)】`,
    rectFig, RATIO, 0,
    `ACFE 為矩形。灰色面積 $=$ ACFE $-\\triangle ACD=\\triangle ACD$（因 $\\triangle ACD$ 為 ACFE 面積之半）$=\\triangle ABC$，故 $a:b=1:1$。`);

  Q(S4, `梯形 ABCD 中，$\\overline{AD}\\parallel\\overline{BC}$，$\\overline{AB}\\neq\\overline{DC}$。下列哪一種作圖法可將梯形分成面積相等的兩部分？【91 基測(2)】`,
    SV('0 0 180 120', PG('45,20 120,20 160,100 20,100') + TX('40,15,A;126,15,D;12,112,B;168,112,C'), 170),
    [`連接 $\\overline{AC}$`, `作 $\\overline{BC}$ 的中垂線`, `連接 $\\overline{AB}$、$\\overline{CD}$ 的中點`, `連接 $\\overline{AD}$、$\\overline{BC}$ 的中點`], 3,
    `連接兩底中點後，兩個小梯形的上底相等、下底相等、高相同，故面積相等。`);

  Q(S4, `直徑為 $a$ 的圓上依逆時針方向取 A、B、C、D，$\\overline{AB}\\parallel\\overline{DC}$，$\\overline{AB}\\neq\\overline{DC}$，$\\overline{AC}$ 與 $\\overline{BD}$ 交於 P，下列何者正確？【91 基測(2)】`,
    SV('0 0 180 180', '<circle cx="90" cy="90" r="70"/>' + PG('140,41 40,41 24,120 156,120') + LN('140,41 24,120') + LN('40,41 156,120') + TX('148,36,A;32,36,B;13,128,C;167,128,D;90,66,P'), 170),
    [`$\\overline{AC}=\\overline{BD}$`, `$\\overline{AP}=\\overline{CP}$`, `$\\overline{AC}=a$`, `$\\dfrac12(\\overline{AB}+\\overline{CD})=a$`], 0,
    `平行弦所夾的弧相等，故 $\\overline{AD}=\\overline{BC}$，ABCD 為等腰梯形，兩對角線相等。`);

  Q(S4, `ABCD 為矩形，過 D 作直線 L 平行 $\\overline{AC}$ 後，自 A、C 作 L 的垂線，垂足為 E、F。兩灰色部分面積和為 $a$，$\\triangle ABC$ 面積為 $b$，求 $a:b$。`,
    rectFig, RATIO, 0,
    `灰色面積 $=\\dfrac12$ ACFE $=\\triangle ACD=\\dfrac12$ ABCD $=\\triangle ABC$，故 $a:b=1:1$。`);

  // ----- 模擬學力基測 -----
  Q(S5, `P 為平行四邊形 ABCD 內部一點，$\\triangle PAB,\\triangle PBC,\\triangle PAD$ 面積分別為 7、6、5，求 $\\triangle PCD$ 面積。`,
    SV('0 0 200 130', PG('50,20 185,20 150,105 15,105') + LN('15,105 105,55 185,20') + LN('50,20 105,55 150,105') + TX('44,16,D;191,16,C;8,118,A;156,118,B;105,43,P;56,64,5;148,64,6;90,92,7'), 190),
    ['2', '3', '4', '5'], 2,
    `相對兩三角形面積和皆為平行四邊形的一半：$7+\\triangle PCD=6+5$，$\\triangle PCD=4$。`);

  Q(S5, `平行四邊形 ABCD 中，E、G 分別為 $\\overline{AD}$、$\\overline{BC}$ 中點。$\\overline{AG}$ 與 $\\overline{BE}$ 交於 H，$\\overline{CE}$ 與 $\\overline{DG}$ 交於 F。ABCD 面積 120 平方公分，求四邊形 EHGF 面積。`,
    SV('0 0 220 125', PG('125,20 72.5,60 95,100 147.5,60', true) + PG('50,20 200,20 170,100 20,100') + LN('50,20 95,100 200,20') + LN('20,100 125,20 170,100') + TX('45,15,A;206,15,D;14,113,B;176,113,C;125,14,E;95,114,G;61,64,H;159,64,F')),
    ['20', '30', '40', '50'], 1,
    `連接 $\\overline{EG}$ 得兩個小平行四邊形，各 60。$\\triangle EHG$、$\\triangle EFG$ 各占其 $\\dfrac14$，即 15。總和 $=30$。`);

  Q(S5, `梯形 ABCD 中，$\\overline{BC}\\parallel\\overline{AD}$，$\\overline{AD}\\perp x$ 軸，$\\overline{CD}\\perp y$ 軸，$\\overline{AD}=8$，$\\overline{BC}=6$，面積 63，$A(-3,-7)$。B 點座標 $(a,b)$ 具有何種關係？`,
    SV('0 0 180 160', PG('50,40 140,40 140,100 50,120', true) + LN('5,50 170,50') + LN('80,150 80,8') + TX('42,36,D;148,36,C;150,104,B;38,134,A(−3,−7);173,64,x;90,14,y;72,63,O'), 170),
    [`$a+b\\lt0$`, `$ab\\gt0$`, `$a\\lt b$`, `$2a-b$ 是質數`], 3,
    `水平寬 $h$：$\\dfrac12(8+6)h=63$，$h=9$。$D(-3,1)$、$C(6,1)$、$B(6,-5)$。<br>$2a-b=17$ 是質數。`);

  Q(S5, `$L_1\\parallel L_2$，A、B、C 在 $L_1$，D、E 在 $L_2$，$\\overline{AE}$ 交 $\\overline{CD}$ 於 F。$\\triangle ADF,\\triangle BDE,\\triangle DEF,\\triangle CFE$ 面積為 $a,b,c,d$，下列何者錯誤？`,
    SV('0 0 220 140', LN('5,25 215,25') + LN('5,115 215,115') + LN('30,25 150,115 185,25 80,115 30,25') + LN('80,115 135,25 150,115') + TX('30,18,A;135,18,B;185,18,C;78,130,D;152,130,E;127,91,F;209,19,L₁;209,130,L₂'), 220),
    [`$a=b$`, `$a=d$`, `$b=a+c$`, `$b=c+d$`], 0,
    `同底 $\\overline{DE}$、等高：$\\triangle ADE=\\triangle BDE=\\triangle CDE$，即 $a+c=b=c+d$，故 $a=d$。而 $b=a+c\\gt a$，所以 $a=b$ 錯誤。`);

  Q(S5, `菱形兩對角線長為 24 及 10，連接四邊中點所成四邊形的兩對角線長的和為何？`, '',
    ['18', '22', '26', '30'], 2,
    `中點四邊形為矩形，邊長 12、5，每條對角線 13，和為 26。`);

  Q(S5, `梯形 ABCD 中，E、M、G 四等分 $\\overline{AB}$，$\\overline{AD}\\parallel\\overline{EF}\\parallel\\overline{MN}\\parallel\\overline{GH}\\parallel\\overline{BC}$，$\\overline{AD}=4$，$\\overline{BC}=8$，求 $\\overline{EF}+\\overline{MN}+\\overline{GH}$。`,
    SV('0 0 200 130', PG('60,15 140,15 180,111 20,111') + LN('50,39 150,39') + LN('40,63 160,63') + LN('30,87 170,87') + TX('54,12,A;146,12,D;40,42,E;160,42,F;30,66,M;170,66,N;20,90,G;180,90,H;12,124,B;188,124,C'), 190),
    ['18', '22', '26', '30'], 0,
    `$\\overline{MN}=\\dfrac12(4+8)=6$，$\\overline{EF}+\\overline{GH}=2\\overline{MN}=12$，總和 18。`);

  Q(S5, `$\\angle ABC=90^\\circ$，以 $\\overline{AC}$ 為邊作正方形 ACDE，O 為對角線交點，$\\overline{AB}=8$，$\\overline{BC}=6$，求 $\\triangle AOC$ 面積。`,
    SV('0 0 220 180', PG('40,60 100,140 110,70', true) + PG('40,60 40,140 100,140') + PG('40,60 100,140 180,80 120,0') + LN('40,60 180,80') + LN('100,140 120,0') + TX('30,60,A;30,150,B;103,155,C;192,84,D;130,11,E;110,63,O;30,104,8;70,154,6'), 200),
    ['22', '23', '24', '25'], 3,
    `$\\overline{AC}=\\sqrt{8^2+6^2}=10$，正方形面積 100，$\\triangle AOC=\\dfrac14\\times100=25$。`);

  Q(S5, `下列敘述何者錯誤？`, '',
    ['若平行四邊形具有性質 A，則菱形也具有性質 A', '若長方形具有性質 B，則平行四邊形也具有性質 B', '若長方形具有性質 C，則正方形也具有性質 C', '若菱形具有性質 D，則正方形也具有性質 D'], 1,
    `性質由大類傳給小類。長方形是特殊的平行四邊形，其性質（例如對角線等長）不一定屬於所有平行四邊形。`);

  Q(S5, `矩形 ABCD 中，$\\overline{AB}=10$，$\\overline{BC}=6$，P、Q、R、S 在 $\\overline{AB},\\overline{BC},\\overline{CD},\\overline{DA}$ 上，$\\overline{AP}=7$，$\\overline{BQ}=4$，$\\overline{CR}=2.5$，$\\overline{SD}=3$，求斜線部分（PQRS）面積。`,
    SV('0 0 240 160', PG('160,20 220,100 170,140 20,80', true) + PG('20,20 220,20 220,140 20,140') + TX('14,16,A;226,16,B;226,154,C;14,154,D;160,15,P;231,103,Q;170,154,R;10,84,S'), 220),
    ['20', '22', '24', '以上皆非'], 3,
    `四角三角形：$\\dfrac12(7\\times3+3\\times4+2\\times2.5+7.5\\times3)=30.25$。<br>斜線面積 $=60-30.25=29.75$，故以上皆非。`);

  Q(S5, `梯形 ABCD 中，$\\overline{AD}\\parallel\\overline{BC}$，兩腰中點連線 $\\overline{EF}=14$，交兩對角線於 G、H，$\\overline{AD}:\\overline{BC}=2:5$，求 $\\overline{GH}$。`,
    SV('0 0 220 140', PG('70,20 130,20 190,120 20,120') + LN('45,70 160,70') + LN('70,20 190,120') + LN('130,20 20,120') + TX('65,15,A;137,15,D;12,133,B;198,133,C;34,74,E;172,74,F;75,84,G;135,84,H'), 210),
    ['5', '6', '7', '8'], 1,
    `$\\overline{AD}+\\overline{BC}=28$，故 $\\overline{AD}=8$、$\\overline{BC}=20$。<br>$\\overline{GH}=\\dfrac12(20-8)=6$。`);

  // ----- 進階練習 -----
  Q(S6, `三個全等正方形的中心為 P、Q、R，邊長 $\\overline{ST}=4$。三者的共同重疊區為邊長 $\\overline{AC}=1$ 的正三角形 ABC，且任兩個正方形的重疊面積皆為正方形的 $\\dfrac14$。求三個正方形覆蓋的總面積。`, '',
    [`$36+\\dfrac{\\sqrt{3}}{4}$`, `$34+\\dfrac{\\sqrt{3}}{2}$`, `$32+\\dfrac{\\sqrt{3}}{2}$`, `$30+\\dfrac{\\sqrt{3}}{2}$`], 0,
    `兩兩重疊面積 $=\\dfrac14\\times16=4$（已包含三者共同部分），共同部分 $=\\dfrac{\\sqrt{3}}{4}$。<br>由排容原理：$3\\times16-3\\times4+\\dfrac{\\sqrt{3}}{4}=36+\\dfrac{\\sqrt{3}}{4}$。`);

  var para = function (ox, oy) {
    return PG([[ox + 30, oy], [ox + 120, oy], [ox + 100, oy + 55], [ox + 10, oy + 55]].join(' '));
  };
  Q(S6, `下列哪一條直線 L 不一定可以平分平行四邊形 ABCD 的面積？`,
    SV('0 0 300 190',
      para(10, 15) + LN('40,15 125,81') + TX('15,16,(A);132,88,L') +
      para(160, 15) + LN('157,28 295,60') + TX('165,16,(B);292,74,L;225,84,AE＝CF;168,40,E;276,52,F') +
      para(10, 120) + LN('40,120 110,175') + LN('130,120 20,175') + LN('65,100 85,188') + TX('15,121,(C);56,103,L') +
      para(160, 120) + LN('215,100 215,188') + TX('165,121,(D);225,103,L;250,188,BC 的中垂線'), 330),
    ['圖 (A)：L 為直線 AC', '圖 (B)：L 交兩對邊於 E、F，且 AE＝CF', '圖 (C)：L 通過兩對角線交點 O', '圖 (D)：L 為 BC 的中垂線'], 3,
    `(A)(B)(C) 的直線皆通過對角線交點。(D) 的中垂線一般不通過該交點（矩形時才通過）。`);

  Q(S6, `ABCD 為正方形，BDEF 為長方形，BDGH 為平行四邊形，A 在 $\\overline{EF}$ 上，H 在 $\\overline{CG}$ 上。三者面積依序為 $a,b,c$，大小關係為何？`,
    SV('0 0 230 150', PG('60,60 130,60 130,130 60,130') + PG('60,130 130,60 95,25 25,95') + PG('60,130 130,60 210,50 140,120') + LN('130,130 210,50', true) + TX('52,60,A;54,143,B;136,143,C;130,54,D;95,19,E;15,99,F;218,48,G;150,126,H'), 220),
    [`$a\\gt b\\gt c$`, `$a=b=c$`, `$a\\lt b\\lt c$`, `$a\\lt b=c$`], 1,
    `$b=2\\triangle ABD=a$。又 $\\overline{CG}\\parallel\\overline{BD}$，$c=2\\triangle BDH=2\\triangle BDC=a$。故 $a=b=c$。`);

  Q(S6, `鳶形 ABCD 面積 18，$\\overline{AB}=\\overline{AD}$，$\\overline{AE}=\\overline{ED}$，$\\overline{BE}$ 交 $\\overline{AC}$ 於 F，O 為對角線交點，$\\overline{OF}=1$，$\\overline{OB}=2$，求周長。`,
    SV('0 0 140 200', PG('70,15 110,75 70,185 30,75') + LN('70,15 70,185') + LN('30,75 110,75') + LN('30,75 90,45') + TX('70,11,A;20,79,B;70,198,C;120,79,D;100,45,E;80,54,F;80,90,O'), 130),
    [`$2\\sqrt{13}+3\\sqrt{5}$`, `$3\\sqrt{13}+4\\sqrt{10}$`, `$2\\sqrt{17}+4\\sqrt{15}$`, `$2\\sqrt{13}+4\\sqrt{10}$`], 3,
    `F 為 $\\triangle ABD$ 重心，$\\overline{AO}=3$，$\\overline{BD}=4$。<br>$\\dfrac12\\times4\\times\\overline{AC}=18$，$\\overline{AC}=9$，$\\overline{OC}=6$。<br>$\\overline{AB}=\\sqrt{13}$，$\\overline{BC}=\\sqrt{40}=2\\sqrt{10}$，周長 $=2\\sqrt{13}+4\\sqrt{10}$。`);

  Q(S6, `平行四邊形 ABCD 面積為 1，在各邊依序取三等分點 E、F、G、H 連成四邊形（各角落三角形的兩邊分別為鄰邊的 $\\dfrac13$ 與 $\\dfrac23$），求 EFGH 面積。`,
    SV('0 0 220 130', PG('60,20 200,20 160,110 20,110') + PG('106.7,20 186.7,50 113.3,110 33.3,80', true) + TX('55,15,A;206,15,D;14,123,B;166,123,C')),
    [`$\\dfrac23$`, `$\\dfrac49$`, `$\\dfrac59$`, `$\\dfrac79$`], 2,
    `每個角落三角形面積 $=\\dfrac12\\times\\dfrac13\\times\\dfrac23=\\dfrac19$。<br>EFGH $=1-4\\times\\dfrac19=\\dfrac59$。`);

  window.MATH_DATA.math17 = {
    notes: notes,
    traps: traps,
    lab: lab,
    labInit: labInit,
    questions: questions
  };
})();
