window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

window.MATH_DATA.math14 = {
  title: 'Unit 14 平面圖形的基本性質',

  /* ===================== 筆記 ===================== */
  notes: `
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">📌 能力指標</h3>
  <ul class="list-disc pl-5 space-y-1">
    <li>S-3-05 能利用幾何圖形的性質解決幾何問題。</li>
    <li>S-3-10 能透過實測辨識三角形、四邊形、圓的性質。</li>
    <li>S-4-01 能根據給定的性質作局部的推理。</li>
    <li>S-4-03 能以最少性質辨認刻畫一個圖形並了解定義的意義。</li>
    <li>S-4-04 能根據性質了解某些圖形間的包含關係。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力一：三角形的性質</h3>
  <p><b>定義：</b>三角形（triangle）係由<span class="cloze">三條直線交於三個頂點</span>而構成的一個封閉平面圖形。</p>
  <h4 class="font-bold mt-3">(一) 兩邊和、差關係</h4>
  <p>若 $a,b$ 為△ABC 兩邊長，第三邊為 $c$，則 <span class="cloze">$a-b&lt;c&lt;a+b$</span>（兩邊差 &lt; 第三邊 &lt; 兩邊和）。</p>
  <h4 class="font-bold mt-3">(二) 內角與外角</h4>
  <ul class="list-disc pl-5">
    <li>三內角和 $=$ <span class="cloze">$180^\\circ$</span>；三外角和 $=$ <span class="cloze">$360^\\circ$</span>。</li>
    <li>三角形的一個外角 $=$ <span class="cloze">兩個內對角的和</span>。</li>
  </ul>
  <h4 class="font-bold mt-3">(三) 邊角關係（樞紐性質）</h4>
  <p>△ABC 與△DEF 中，$\\overline{AB}=\\overline{DE}$、$\\overline{AC}=\\overline{DF}$：</p>
  <ul class="list-disc pl-5">
    <li>若 $\\angle A<\\angle D$，則 $\\overline{BC}<\\overline{EF}$；反之亦然。</li>
    <li>同一個三角形中：<span class="cloze">大邊對大角，小邊對小角</span>。</li>
  </ul>
  <h4 class="font-bold mt-3">(四) 中點連線性質</h4>
  <p>D、E 為 $\\overline{AB}$、$\\overline{AC}$ 中點，則 <span class="cloze">$\\overline{DE}\\parallel\\overline{BC}$ 且 $\\overline{DE}=\\frac{1}{2}\\overline{BC}$</span>。</p>
  <svg viewBox="0 0 220 130" class="w-56 my-2" xmlns="http://www.w3.org/2000/svg">
    <polygon points="110,10 20,115 200,115" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="65" y1="62" x2="155" y2="62" stroke="#e11d48" stroke-width="2"/>
    <text x="106" y="8" font-size="12" fill="currentColor">A</text>
    <text x="48" y="64" font-size="12" fill="currentColor">D</text>
    <text x="158" y="64" font-size="12" fill="currentColor">E</text>
    <text x="8" y="125" font-size="12" fill="currentColor">B</text>
    <text x="203" y="125" font-size="12" fill="currentColor">C</text>
  </svg>
  <h4 class="font-bold mt-3">(五) 三角形的種類</h4>
  <table class="w-full text-sm border-collapse">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">種類</th><th class="border p-1">性質</th></tr>
    <tr><td class="border p-1">正三角形</td><td class="border p-1">三邊等長，各內角均為 <span class="cloze">$60^\\circ$</span></td></tr>
    <tr><td class="border p-1">等腰三角形</td><td class="border p-1">兩腰等長，<span class="cloze">兩底角相等</span></td></tr>
    <tr><td class="border p-1">銳角三角形</td><td class="border p-1">三內角均 $<90^\\circ$</td></tr>
    <tr><td class="border p-1">直角三角形</td><td class="border p-1">有一內角 $=90^\\circ$（兩股、一斜邊）</td></tr>
    <tr><td class="border p-1">鈍角三角形</td><td class="border p-1">有一內角 $>90^\\circ$</td></tr>
  </table>
  <h4 class="font-bold mt-3">(六) 內、外角平分線性質</h4>
  <ul class="list-disc pl-5 space-y-1">
    <li>型一（兩內角平分線交於 I）：$\\angle BIC=$ <span class="cloze">$90^\\circ+\\frac{1}{2}\\angle A$</span></li>
    <li>型二（兩外角平分線交於 P）：$\\angle BPC=$ <span class="cloze">$90^\\circ-\\frac{1}{2}\\angle A$</span></li>
    <li>型三（一內角、一外角平分線交於 O）：$\\angle BOC=$ <span class="cloze">$\\frac{1}{2}\\angle A$</span></li>
  </ul>
  <h4 class="font-bold mt-3">(七) 補充</h4>
  <ul class="list-disc pl-5">
    <li>兩個相同的正三角形可合併成<span class="cloze">菱形</span>。</li>
    <li>等腰三角形：頂角 $=180^\\circ-2\\times$ 底角。</li>
    <li>直角三角形除直角外，另兩角和為 $90^\\circ$。</li>
    <li>若 $\\angle A>90^\\circ$，則 $\\angle B+\\angle C<90^\\circ$（且 $\\angle B+\\angle C<\\angle A$）。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力一：講解與練習</h3>
  <p><b>講解一（三邊關係）</b>：圓 A 半徑 3、$\\overline{AB}=5$，C 在圓上，則 $(5-3)<\\overline{BC}<(5+3)$，即 <span class="cloze">$2<\\overline{BC}<8$</span>。</p>
  <p><b>練習一</b>：四邊形 ABCD，$AB=10,BC=11,CD=6,AD=6$。△ABD：$4&lt;BD<16$；△BCD：$5&lt;BD<17$；取交集 <span class="cloze">$5&lt;BD<16$</span>。</p>
  <p class="mt-2"><b>講解二（邊角關係）</b>：$AB=7,\\ BC=8,\\ CA=\\sqrt{78}$。因 $9>\\sqrt{78}>8$，三邊由大到小為 $CA>BC>AB$，故 <span class="cloze">$\\angle B>\\angle A>\\angle C$</span>。（$CA$ 對 $\\angle B$、$BC$ 對 $\\angle A$、$AB$ 對 $\\angle C$）</p>
  <p class="mt-2"><b>練習二</b>：△ABD：$\\angle DBA=180^\\circ-60^\\circ-70^\\circ=50^\\circ$，$70^\\circ>60^\\circ>50^\\circ\\Rightarrow BD>b>a$；△BDC：$\\angle DCB=55^\\circ$，$65^\\circ>60^\\circ>55^\\circ\\Rightarrow d>c>BD$。故 <span class="cloze">$d>c>b>a$</span>。</p>
  <p class="mt-2"><b>講解三（中點連線）</b>：D、E、F 為三邊中點，$AB=6,BC=AC=8$：$DE=3,EF=4,DF=4$，△DEF 周長 $=$ <span class="cloze">11 cm</span>。</p>
  <p><b>練習三</b>：$DE=\\frac12BC=5$，$PQ=\\frac12DE=$ <span class="cloze">$\\frac52$</span>。</p>
  <p class="mt-2"><b>講解四（角度）</b>：直角△ABC，$AD\\perp BC$，BE 平分 ∠B，$\\angle C=50^\\circ$。$\\angle AEF=\\angle 3=\\angle AFE$，$\\angle CAD=40^\\circ$，△AEF 為等腰，$\\angle AEF=(180^\\circ-40^\\circ)\\div2=$ <span class="cloze">$70^\\circ$</span>。</p>
  <p><b>練習四（摺疊）</b>：$\\angle A=50^\\circ$，折向 $A'$ 後 $\\angle1+\\angle2+\\angle B+\\angle C=360^\\circ-(180^\\circ-\\angle A)=$ <span class="cloze">$230^\\circ$</span>。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力二：四邊形的基本性質</h3>
  <p><b>定義：</b>四邊形（quadrilateral）是由<span class="cloze">四條線段</span>圍成、每條邊連接兩頂點且不在頂點之間相交的多邊形。（四角形 quadrangle 與其定義不同。）</p>
  <h4 class="font-bold mt-3">種類與性質</h4>
  <table class="w-full text-sm border-collapse">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">圖形</th><th class="border p-1">定義／性質</th></tr>
    <tr><td class="border p-1">正方形</td><td class="border p-1">四邊等長且四個內角都是直角的平行四邊形</td></tr>
    <tr><td class="border p-1">長方形（矩形）</td><td class="border p-1">四個內角都是直角的平行四邊形</td></tr>
    <tr><td class="border p-1">菱形</td><td class="border p-1">四邊等長的平行四邊形</td></tr>
    <tr><td class="border p-1">平行四邊形</td><td class="border p-1">兩雙對邊平行且等長、對角線互相平分</td></tr>
    <tr><td class="border p-1">筝形（鳶形）</td><td class="border p-1">兩組鄰邊等長</td></tr>
    <tr><td class="border p-1">梯形</td><td class="border p-1">一雙對邊平行、另一雙不平行（不平行者稱腰）</td></tr>
    <tr><td class="border p-1">等腰梯形</td><td class="border p-1">兩腰等長的梯形</td></tr>
  </table>
  <p class="mt-2">分類：平行四邊形類＝正方形、長方形、菱形、平行四邊形；特殊四邊形＝筝形、梯形、等腰梯形、任意四邊形。</p>
  <h4 class="font-bold mt-3">對角線性質</h4>
  <table class="w-full text-sm border-collapse text-center">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1"></th><th class="border p-1">正方形</th><th class="border p-1">長方形</th><th class="border p-1">菱形</th><th class="border p-1">平行四邊形</th><th class="border p-1">鳶形</th><th class="border p-1">等腰梯形</th><th class="border p-1">梯形</th></tr>
    <tr><td class="border p-1">等長</td><td class="border">★</td><td class="border">★</td><td class="border"></td><td class="border"></td><td class="border"></td><td class="border">★</td><td class="border"></td></tr>
    <tr><td class="border p-1">互相平分</td><td class="border">★</td><td class="border">★</td><td class="border">★</td><td class="border">★</td><td class="border"></td><td class="border"></td><td class="border"></td></tr>
    <tr><td class="border p-1">互相垂直</td><td class="border">★</td><td class="border"></td><td class="border">★</td><td class="border"></td><td class="border">★</td><td class="border"></td><td class="border"></td></tr>
  </table>
  <p class="mt-2"><b>口訣：</b>等長：<span class="cloze">等梯、矩、正</span>；互相平分：<span class="cloze">平、菱、矩、正</span>；互相垂直：<span class="cloze">鳶、菱、正</span>。</p>
  <h4 class="font-bold mt-3">相關性質</h4>
  <ul class="list-disc pl-5">
    <li>菱形兩條對角線都平分頂角；鳶形只有一條平分頂角。</li>
    <li>對角線互相垂直的四邊形：面積 $=$ <span class="cloze">對角線乘積 $\\times\\frac12$</span>（鳶形、菱形、正方形皆可）。</li>
    <li>n 邊形內角和 $=(n-2)\\times180^\\circ$；外角和 $=360^\\circ$；對角線條數 $=\\frac{n(n-3)}{2}$。</li>
    <li>正 n 邊形每一內角 $=\\frac{(n-2)\\times180^\\circ}{n}$；每一外角 $=\\frac{360^\\circ}{n}$。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力二：講解與練習</h3>
  <p><b>講解一</b>：兩個相同正△合成四邊形，正△ABC 周長 24，邊長 8，四邊等長 ⇒ <span class="cloze">菱形</span>，周長 $8\\times4=32$，$\\angle ACD=60^\\circ\\times2=120^\\circ$。</p>
  <p><b>練習一</b>：$AB=AD$，$\\angle A=\\angle BDC=90^\\circ$，$BD=12>CD=5$。$\\angle1=45^\\circ$；因 $BD>CD$ 得 $\\angle3>\\angle2$，且 $\\angle2+\\angle3=90^\\circ$，故 <span class="cloze">$\\angle3>\\angle1>\\angle2$</span>。</p>
  <p class="mt-2"><b>講解二</b>：長方形對角線「等長且互相平分」，同時符合者：<span class="cloze">矩形、正方形</span>。</p>
  <p><b>練習二</b>：由左至右：<span class="cloze">等腰梯形、平行四邊形、菱形、正方形</span>。</p>
  <p class="mt-2"><b>講解三</b>：菱形周長 60 ⇒ 邊長 15，半對角線 9 與 $\\frac x2$：$9^2+\\left(\\frac x2\\right)^2=15^2\\Rightarrow x=$ <span class="cloze">24</span>。</p>
  <p><b>練習三</b>：等腰梯形 $AD=6,BC=12,AB=5$，中點連成菱形 EFGH：$EG=\\sqrt{5^2-3^2}=4$，$FH=\\frac{12+6}{2}=9$，面積 $=\\frac12\\times4\\times9=$ <span class="cloze">18</span>。</p>
  <p class="mt-2"><b>講解四</b>：$\\angle3=180^\\circ-120^\\circ=60^\\circ$，$\\angle4=360^\\circ-(100^\\circ+110^\\circ+60^\\circ)=$ <span class="cloze">$90^\\circ$</span>。</p>
  <p><b>練習四</b>：$\\angle B+\\angle C=2(180^\\circ-100^\\circ)=160^\\circ$，$\\angle AFD=180^\\circ-\\frac{360^\\circ-160^\\circ}{2}=$ <span class="cloze">$80^\\circ$</span>。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力三：圓的基本性質</h3>
  <p><b>定義：</b>圓是平面上到<span class="cloze">一個定點等距離</span>的所有點所成的集合。</p>
  <table class="w-full text-sm border-collapse mt-2">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">名詞</th><th class="border p-1">說明</th></tr>
    <tr><td class="border p-1">弧</td><td class="border p-1">圓上兩點間的圓周片段；較小者為劣弧，較長者為優弧</td></tr>
    <tr><td class="border p-1">弦</td><td class="border p-1">連接圓上相異兩點的線段（直徑是最長的弦）</td></tr>
    <tr><td class="border p-1">弦心距</td><td class="border p-1">圓心到弦的距離</td></tr>
    <tr><td class="border p-1">圓心角</td><td class="border p-1">頂點在圓心的角</td></tr>
    <tr><td class="border p-1">圓周角</td><td class="border p-1">頂點在圓上、兩邊為弦的角</td></tr>
    <tr><td class="border p-1">弦切角</td><td class="border p-1">一弦與切線所夾的角</td></tr>
    <tr><td class="border p-1">切線</td><td class="border p-1">與圓只交於一點的直線，且<span class="cloze">垂直切點半徑</span></td></tr>
  </table>
  <h4 class="font-bold mt-3">角度關係</h4>
  <ul class="list-disc pl-5 space-y-1">
    <li>圓心角：$\\overset{\\frown}{AB}=n^\\circ\\Rightarrow\\angle AOB=$ <span class="cloze">$n^\\circ$</span></li>
    <li>圓周角：$\\overset{\\frown}{AC}=n^\\circ\\Rightarrow\\angle ABC=$ <span class="cloze">$\\frac12n^\\circ$</span></li>
    <li>弦切角：$\\overset{\\frown}{BC}=n^\\circ\\Rightarrow\\angle ABC=$ <span class="cloze">$\\frac12n^\\circ$</span></li>
    <li>圓內角（兩弦相交於圓內）：$\\angle APB=\\frac12(n^\\circ+m^\\circ)$（兩對弧之和的一半）</li>
    <li>圓外角（兩割線交於圓外）：$\\angle APB=\\frac12(n^\\circ-m^\\circ)$（遠弧減近弧的一半）</li>
  </ul>
  <svg viewBox="0 0 200 120" class="w-52 my-2" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="60" cy="60" r="2" fill="currentColor"/>
    <line x1="60" y1="60" x2="95" y2="30" stroke="#e11d48" stroke-width="2"/>
    <line x1="60" y1="60" x2="95" y2="90" stroke="#e11d48" stroke-width="2"/>
    <text x="100" y="28" font-size="11" fill="currentColor">A</text>
    <text x="100" y="98" font-size="11" fill="currentColor">B</text>
    <text x="48" y="58" font-size="11" fill="currentColor">O</text>
    <text x="115" y="64" font-size="11" fill="currentColor">圓心角 = 所對弧度</text>
  </svg>
  <h4 class="font-bold mt-3">圓與四邊形</h4>
  <ul class="list-disc pl-5">
    <li>圓內接四邊形：<span class="cloze">對角互補</span>，外角 $=$ 內對角。圓內接平行四邊形為<span class="cloze">矩形</span>；圓內接菱形為<span class="cloze">正方形</span>；圓內接梯形為<span class="cloze">等腰梯形</span>。</li>
    <li>圓外切四邊形：$\\overline{AB}+\\overline{CD}=\\overline{AD}+\\overline{BC}$（對邊和相等）。</li>
  </ul>
  <h4 class="font-bold mt-3">扇形（圓心角 $x^\\circ$，半徑 $r$）</h4>
  <ul class="list-disc pl-5">
    <li>弧長 $=\\frac{x^\\circ}{360^\\circ}\\times2\\pi r$</li>
    <li>扇形面積 $=\\frac{x^\\circ}{360^\\circ}\\times\\pi r^2$</li>
    <li>扇形周長 $=\\overline{OA}+\\overline{OB}+\\overset{\\frown}{AB}$</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力三：講解與練習</h3>
  <p><b>講解一</b>：AB 為直徑，$\\overset{\\frown}{AC}=60^\\circ$：$\\angle ABC=\\frac12\\times60^\\circ=30^\\circ$；$\\angle ADB=\\frac12\\times180^\\circ=$ <span class="cloze">$90^\\circ$</span>（直徑所對圓周角為直角）。</p>
  <p><b>練習一</b>：$\\angle1=\\angle B=60^\\circ$，$\\angle2=\\angle A=50^\\circ$，$\\angle3=\\angle1+\\angle A=$ <span class="cloze">$110^\\circ$</span>。</p>
  <p class="mt-2"><b>講解二</b>：扇形 AOB 面積 $=\\frac{30}{360}\\pi\\cdot6^2=3\\pi$；圓 O₁ 面積 $16\\pi$，$\\angle CO_1D=\\frac{3\\pi}{16\\pi}\\times360^\\circ=$ <span class="cloze">$67.5^\\circ$</span>。</p>
  <p><b>練習二</b>：$OA=OB=AB=12$ ⇒ 正三角形，$\\angle AOB=60^\\circ$，弧 AB $=\\frac16\\times2\\pi\\times12=$ <span class="cloze">$4\\pi$</span>。</p>
  <p class="mt-2"><b>講解三</b>：圓 Q 半徑 1，三圓與□ABCD 相切 ⇒ 寬 $=2$，長 $=4$，面積 $=$ <span class="cloze">8</span>。</p>
  <p><b>練習三</b>：矩形 OABC 對角線 $AC=OB=$ 半徑 $=9$ 公分。</p>
</div>
`,

  /* ===================== 易錯／叮嚀 ===================== */
  traps: `
<li class="${TP}">⚠️ 三角形三邊關係是「兩短邊之和 <b>大於</b> 第三邊」，等於不行！例如 5、9、14 不能構成三角形（5+9=14）。</li>
<li class="${TP}">⚠️ 求「某一邊的範圍」時，要對<b>每個三角形</b>分別列不等式再取交集（如四邊形 ABCD 中的對角線 BD）。</li>
<li class="${TP}">⚠️ 「大邊對大角」只在<b>同一個三角形</b>內成立；跨三角形比較要用樞紐性質或先轉換成同一三角形。</li>
<li class="${TP}">⚠️ 比較含根號的邊長，先平方再比大小（例：$\\sqrt{78}$ 介於 $\\sqrt{64}$ 與 $\\sqrt{81}$ 之間，即 8～9 之間）。</li>
<li class="${TP}">⚠️ 中點連線是「平行且等於第三邊的<b>一半</b>」，連續取兩次中點要連乘 $\\frac12$（如 $PQ=\\frac12\\cdot\\frac12BC$）。</li>
<li class="${TP}">⚠️ 外角和永遠是 $360^\\circ$（與邊數無關）；內角和才是 $(n-2)\\times180^\\circ$。</li>
<li class="${TP}">⚠️ 內角平分線型 $\\angle BIC=90^\\circ+\\frac12\\angle A$、外角平分線型 $\\angle BPC=90^\\circ-\\frac12\\angle A$，不要記反。</li>
<li class="${TP}">⚠️ 四角形 (quadrangle) ≠ 四邊形 (quadrilateral)，定義不同。</li>
<li class="${TP}">⚠️ 對角線「互相垂直」且要求面積：$\\frac12\\times$ 兩對角線乘積；一般平行四邊形的對角線<b>不</b>垂直，不能套用。</li>
<li class="${TP}">⚠️ 判斷平行四邊形：「一雙對邊平行 ＋ 兩對角線等長」<b>不夠</b>，也可能是等腰梯形！</li>
<li class="${TP}">⚠️ 依次連接<b>等腰梯形</b>四邊中點 → 菱形；連接<b>矩形</b>四邊中點 → 菱形；連接<b>菱形</b>四邊中點 → 矩形。</li>
<li class="${TP}">⚠️ 圓周角、弦切角都是所對弧的<b>一半</b>；圓心角才等於所對弧。直徑所對的圓周角 $=90^\\circ$。</li>
<li class="${TP}">⚠️ 圓外角是「<b>遠弧減近弧</b>」的一半，圓內角是「兩弧<b>相加</b>」的一半。</li>
<li class="${TP}">⚠️ 圓內接四邊形<b>對角互補</b>；圓外切四邊形<b>對邊和相等</b>。</li>
<li class="${TP}">⚠️ 扇形必須是「<b>兩條半徑與一段弧</b>」圍成；含直徑＋弦（弓形）或不過圓心的兩線段都不是扇形。</li>
<li class="${TP}">⚠️ 半徑只有一端在圓上，<b>不是弦</b>；直徑才是最長的弦。</li>
<li class="${TP}">⚠️ 求不規則斜線面積：常用「扇形（或半圓）面積 ± 三角形（或四邊形）面積」；周長則逐段累加弧長。</li>
<li class="${TP}">⚠️ 解方程得 $x=\\pm24$ 時，長度為正，需捨去負值。</li>
`,

  /* ===================== 互動實驗室 ===================== */
  lab: `
<div class="${BC}">
  <h3 class="font-bold mb-2">🔺 三角形三邊檢驗器</h3>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <label>邊 a<input id="t-a" type="number" step="any" value="3" class="${IN}"></label>
    <label>邊 b<input id="t-b" type="number" step="any" value="4" class="${IN}"></label>
    <label>邊 c<input id="t-c" type="number" step="any" value="5" class="${IN}"></label>
  </div>
  <div id="t-out" class="text-sm space-y-1"></div>
  <hr class="my-3">
  <h4 class="font-bold mb-1">中點連線</h4>
  <label>第三邊 BC 長<input id="m-bc" type="number" step="any" value="10" class="${IN}"></label>
  <div id="m-out" class="text-sm mt-1"></div>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">⭕ 多邊形與扇形計算機</h3>
  <h4 class="font-bold mb-1">n 邊形</h4>
  <label>邊數 n<input id="p-n" type="number" min="3" step="1" value="6" class="${IN}"></label>
  <div id="p-out" class="text-sm mt-1 mb-3"></div>
  <h4 class="font-bold mb-1">扇形</h4>
  <div class="grid grid-cols-2 gap-2">
    <label>半徑 r<input id="s-r" type="number" step="any" value="6" class="${IN}"></label>
    <label>圓心角 x（度）<input id="s-x" type="number" step="any" value="30" class="${IN}"></label>
  </div>
  <div id="s-out" class="text-sm mt-1"></div>
</div>
`,

  labInit: function (root) {
    function num(id) { var el = root.querySelector('#' + id); return el ? parseFloat(el.value) : NaN; }
    function setHTML(id, html) { var el = root.querySelector('#' + id); if (el) el.innerHTML = html; }
    function f(v) { return (Math.round(v * 1000) / 1000).toString(); }

    function tri() {
      var a = num('t-a'), b = num('t-b'), c = num('t-c');
      if ([a, b, c].some(function (v) { return isNaN(v) || v <= 0; })) { setHTML('t-out', '請輸入大於 0 的三個邊長'); return; }
      var s = [a, b, c].sort(function (x, y) { return x - y; });
      var ok = s[0] + s[1] > s[2];
      var html = '<div>範圍檢查：兩短邊和 ' + f(s[0] + s[1]) + (ok ? ' &gt; ' : ' ≤ ') + '最長邊 ' + f(s[2]) + ' → <b>' + (ok ? '✅ 可構成三角形' : '❌ 不能構成三角形') + '</b></div>';
      if (ok) {
        var sq = s[0] * s[0] + s[1] * s[1], l2 = s[2] * s[2];
        var kind = Math.abs(sq - l2) < 1e-9 ? '直角三角形' : (sq > l2 ? '銳角三角形' : '鈍角三角形');
        var type = (Math.abs(a - b) < 1e-9 && Math.abs(b - c) < 1e-9) ? '正三角形' : ((Math.abs(a - b) < 1e-9 || Math.abs(b - c) < 1e-9 || Math.abs(a - c) < 1e-9) ? '等腰三角形' : '一般三角形');
        function ang(x, y, z) { return Math.acos((y * y + z * z - x * x) / (2 * y * z)) * 180 / Math.PI; }
        html += '<div>分類：' + kind + '、' + type + '</div>';
        html += '<div>∠A（對 a）≈ ' + f(ang(a, b, c)) + '°，∠B（對 b）≈ ' + f(ang(b, a, c)) + '°，∠C（對 c）≈ ' + f(ang(c, a, b)) + '°（大邊對大角）</div>';
      }
      html += '<div>若已知兩邊 ' + f(s[0]) + '、' + f(s[1]) + '，第三邊範圍：' + f(Math.abs(s[1] - s[0])) + ' &lt; 第三邊 &lt; ' + f(s[0] + s[1]) + '</div>';
      setHTML('t-out', html);
    }
    function mid() {
      var bc = num('m-bc');
      if (isNaN(bc) || bc <= 0) { setHTML('m-out', '請輸入正數'); return; }
      setHTML('m-out', 'DE = BC ÷ 2 = <b>' + f(bc / 2) + '</b>；再取一次中點連線 PQ = <b>' + f(bc / 4) + '</b>');
    }
    function poly() {
      var n = Math.floor(num('p-n'));
      if (isNaN(n) || n < 3) { setHTML('p-out', 'n 須為 ≥ 3 的整數'); return; }
      setHTML('p-out', '內角和 = ' + (n - 2) * 180 + '°；外角和 = 360°；對角線 = ' + (n * (n - 3) / 2) + ' 條<br>正 n 邊形：每一內角 = ' + f((n - 2) * 180 / n) + '°，每一外角 = ' + f(360 / n) + '°');
    }
    function sec() {
      var r = num('s-r'), x = num('s-x');
      if (isNaN(r) || isNaN(x) || r <= 0 || x <= 0 || x > 360) { setHTML('s-out', '請輸入 r &gt; 0 且 0 &lt; x ≤ 360'); return; }
      var arc = x / 360 * 2 * Math.PI * r, area = x / 360 * Math.PI * r * r;
      setHTML('s-out', '弧長 = ' + f(arc) + '（= ' + f(x / 180 * r) + 'π）<br>扇形面積 = ' + f(area) + '（= ' + f(x / 360 * r * r) + 'π）<br>扇形周長 = 2r + 弧長 = ' + f(2 * r + arc));
    }
    ['t-a', 't-b', 't-c'].forEach(function (id) { var e = root.querySelector('#' + id); if (e) e.addEventListener('input', tri); });
    var e1 = root.querySelector('#m-bc'); if (e1) e1.addEventListener('input', mid);
    var e2 = root.querySelector('#p-n'); if (e2) e2.addEventListener('input', poly);
    ['s-r', 's-x'].forEach(function (id) { var e = root.querySelector('#' + id); if (e) e.addEventListener('input', sec); });
    tri(); mid(); poly(); sec();
  },

  /* ===================== 題庫 ===================== */
  questions: [
    /* ---------- 能力一 十分鐘即時練習 ---------- */
    { id: 'math14-1', src: '十分鐘即時練習（能力一）', q: `已知三角形兩邊長為 2、7，若第三邊長是奇數，則這三角形的周長是多少？`, img: '',
      opts: ['16', '17', '18', '19'], ans: 0,
      exp: `由三邊關係：$7-2<\\text{第三邊}<7+2$，即 $5&lt;x<9$。<br>第三邊為奇數 ⇒ $x=7$。<br>周長 $=2+7+7=16$。答案 (A)。` },
    { id: 'math14-2', src: '十分鐘即時練習（能力一）', q: `等腰三角形的三邊長都是整數，周長為 15，則此種等腰三角形共有幾個？`, img: '',
      opts: ['2', '3', '4', '5'], ans: 2,
      exp: `設兩腰各為 $a$、底為 $15-2a$。需 $2a>15-2a$（兩腰和 $>$ 底）⇒ $a>3.75$，且底 $>0$ ⇒ $a\\le7$。<br>$a=4,5,6,7$ 分別得 (4,4,7)、(5,5,5)、(6,6,3)、(7,7,1)，共 4 組。答案 (C)。` },
    { id: 'math14-3', src: '十分鐘即時練習（能力一）', q: `如圖一，△ABC 中，D、E、F 分別是各邊的中點，若 $AB=10$，$BC=8$，$AC=7$，請問四邊形 DBEF 的周長為何？`, img: '',
      opts: ['17', '18', '19', '20'], ans: 1,
      exp: `D 在 AB 中點、E 在 BC 中點、F 在 AC 中點，DBEF 為平行四邊形。<br>$DB=\\frac12AB=5$，$BE=\\frac12BC=4$（或 $DF=\\frac12BC=4$，$EF=\\frac12AB=5$）。<br>周長 $=(4+5)\\times2=18$。答案 (B)。` },
    { id: 'math14-4', src: '十分鐘即時練習（能力一）', q: `若△ABC 為等腰三角形，$AB=AC$，$\\angle A$ 比 $\\angle B$ 的 2 倍少 $4^\\circ$，求 $\\angle A,\\angle B,\\angle C$ 的度數為何？`, img: '',
      opts: ['$86^\\circ,47^\\circ,47^\\circ$', '$84^\\circ,48^\\circ,48^\\circ$', '$82^\\circ,49^\\circ,49^\\circ$', '$88^\\circ,46^\\circ,46^\\circ$'], ans: 3,
      exp: `$AB=AC\\Rightarrow\\angle B=\\angle C=x^\\circ$，則 $\\angle A=(2x-4)^\\circ$。<br>$(2x-4)+2x=180\\Rightarrow x=46$，$\\angle A=2\\times46-4=88^\\circ$。答案 (D)。` },
    { id: 'math14-5', src: '十分鐘即時練習（能力一）', q: `如圖二，已知 $\\angle1=\\angle2=70^\\circ$，$\\overline{BD}\\perp\\overline{AB}$，則 $\\angle D$ 的度數為何？（圖：△ABD 中 C 在 AD 上，$\\angle1=\\angle ABC$，$\\angle2=\\angle ACB$）`, img: '',
      opts: ['$45^\\circ$', '$50^\\circ$', '$55^\\circ$', '$60^\\circ$'], ans: 1,
      exp: `$\\angle ABC=\\angle ACB=70^\\circ\\Rightarrow\\angle A=180^\\circ-70^\\circ-70^\\circ=40^\\circ$。<br>$\\overline{BD}\\perp\\overline{AB}$，故 △ABD 中 $\\angle ABD=90^\\circ$，$\\angle D=180^\\circ-90^\\circ-40^\\circ=50^\\circ$。<br>（註：原講義標示答案為 (C)，但依圖形與條件計算結果為 $50^\\circ$，建議以計算為準。）` },

    /* ---------- 能力二 十分鐘即時練習 ---------- */
    { id: 'math14-6', src: '十分鐘即時練習（能力二）', q: `如圖，為人行步道上地磚的局部圖形，在六邊形 ABCDEF 中，$\\angle B=\\angle E=90^\\circ$，$\\angle A=\\angle C=\\angle D=\\angle F$，請問 $\\angle A$ 等於多少度？`, img: '',
      opts: ['$133^\\circ$', '$134^\\circ$', '$135^\\circ$', '$136^\\circ$'], ans: 2,
      exp: `六邊形內角和 $=(6-2)\\times180^\\circ=720^\\circ$。<br>$4\\angle A+90^\\circ+90^\\circ=720^\\circ\\Rightarrow4\\angle A=540^\\circ\\Rightarrow\\angle A=135^\\circ$。答案 (C)。` },
    { id: 'math14-7', src: '十分鐘即時練習（能力二）', q: `一個四邊形最多有幾個內角是鈍角？`, img: '',
      opts: ['1', '2', '3', '4'], ans: 2,
      exp: `四邊形內角和 $360^\\circ$。若 4 個角都 $>90^\\circ$，和 $>360^\\circ$，矛盾；<br>3 個鈍角可行，例如 $100^\\circ,100^\\circ,100^\\circ,60^\\circ$。故最多 3 個。答案 (C)。` },
    { id: 'math14-8', src: '十分鐘即時練習（能力二）', q: `在△ABC 中，$\\overline{AB}>\\overline{AC}$，$\\angle C=60^\\circ$，則下列敘述何者正確？`, img: '',
      opts: ['$\\angle A$ 為最小角', '$\\angle B$ 為最大角', '$\\overline{AB}$ 為最大邊', '$\\overline{BC}$ 為最大邊'], ans: 3,
      exp: `$AB>AC\\Rightarrow\\angle C>\\angle B$，所以 $\\angle B<60^\\circ$。<br>$\\angle A=180^\\circ-60^\\circ-\\angle B>60^\\circ$，故 $\\angle A$ 為最大角。<br>最大角 $\\angle A$ 的對邊 $\\overline{BC}$ 為最大邊。答案 (D)。` },
    { id: 'math14-9', src: '十分鐘即時練習（能力二）', q: `如圖，□ABCD 為一正方形，□EFGH 也是正方形，G、H 在 $\\overline{BD}$ 上，E、F 兩點分別在 $\\overline{AD}$、$\\overline{AB}$ 上，且 $\\overline{HD}=4$，則 $\\overline{BD}+\\overline{EH}=$？`, img: '',
      opts: ['12', '14', '16', '18'], ans: 2,
      exp: `$\\angle EDH=45^\\circ$，△EHD 為等腰直角三角形，故 $EH=HD=4$。<br>同理 $BG=GF=4$，且 $HG=EH=4$。<br>$BD=DH+HG+GB=4+4+4=12$。<br>$BD+EH=12+4=16$。答案 (C)。` },
    { id: 'math14-10', src: '十分鐘即時練習（能力二）', q: `平行四邊形 ABCD 中，$\\angle A=\\angle B+\\angle D$，則 $\\angle C=$？`, img: '',
      opts: ['$110^\\circ$', '$120^\\circ$', '$130^\\circ$', '$140^\\circ$'], ans: 1,
      exp: `令 $\\angle B=\\angle D=x^\\circ$，則 $\\angle A=2x^\\circ$。<br>鄰角互補：$2x+x=180\\Rightarrow x=60$。<br>$\\angle C=\\angle A=2\\times60^\\circ=120^\\circ$。答案 (B)。` },

    /* ---------- 能力三 十分鐘即時練習 ---------- */
    { id: 'math14-11', src: '十分鐘即時練習（能力三）', q: `有一圓如圖的摺疊方法所示（將圓沿弦 AB 摺疊使圓弧通過圓心 O），展開後請問 $\\angle AOC=$？`, img: '',
      opts: ['$15^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$'], ans: 1,
      exp: `作 $\\overline{OM}\\perp\\overline{AB}$ 於 H，因摺疊後圓弧過圓心，$MH=OH=1$（設 $OM=OA=2$）。<br>△OAH 中 $OH=\\frac12OA$，故 $\\angle OAH=30^\\circ$，$\\angle AOM=60^\\circ$。<br>$\\angle AOC=90^\\circ-60^\\circ=30^\\circ$。答案 (B)。` },
    { id: 'math14-12', src: '十分鐘即時練習（能力三）', q: `如圖所示，$\\overline{AC}=\\overline{CD}=6$，求斜線部份的周長為何？`, img: '',
      opts: ['$6\\pi$', '$12\\pi$', '$18\\pi$', '$24\\pi$'], ans: 1,
      exp: `周長由三段半圓弧組成：<br>大半圓（直徑 $AD=12$）弧長 $\\frac12\\times12\\pi=6\\pi$；<br>兩個小半圓（直徑各為 6）弧長各 $\\frac12\\times6\\pi=3\\pi$。<br>合計 $6\\pi+3\\pi+3\\pi=12\\pi$。答案 (B)。` },
    { id: 'math14-13', src: '十分鐘即時練習（能力三）', q: `如圖所示，已知 P 為圓外一點，$\\overset{\\frown}{AB}=\\overset{\\frown}{BC}=\\overset{\\frown}{CD}$，若 $\\angle P=40^\\circ$，則 $\\angle AOB=$？`, img: '',
      opts: ['$95^\\circ$', '$100^\\circ$', '$105^\\circ$', '$110^\\circ$'], ans: 3,
      exp: `設每段弧為 $x^\\circ$，則近弧 $\\overset{\\frown}{AD}=360^\\circ-3x$，遠弧 $\\overset{\\frown}{BC}=x$。<br>圓外角：$\\angle P=\\frac12[x-(360-3x)]=\\frac12(4x-360)=40\\Rightarrow x=110$。<br>$\\angle AOB=\\overset{\\frown}{AB}=110^\\circ$。答案 (D)。` },
    { id: 'math14-14', src: '十分鐘即時練習（能力三）', q: `如圖，A、B、C 為圓 O 上三點，D 點為圓 O 內一點，且 $\\overline{BD}$ 交圓 O 於 E 點，請問下列敘述何者正確？`, img: '',
      opts: ['$\\angle CAB+\\angle CEB=180^\\circ$', '$\\angle CAB+\\angle CDB=180^\\circ$', '$\\angle CAB+\\angle CEB<180^\\circ$', '$\\angle CAB+\\angle CDB<180^\\circ$'], ans: 0,
      exp: `A、B、C、E 四點在圓上，四邊形 CABE 為圓內接四邊形，$\\angle CAB$ 與 $\\angle CEB$ 為對角，故互補：$\\angle CAB+\\angle CEB=180^\\circ$。<br>D 在圓內，$\\angle CDB$ 不是圓周角，不適用。答案 (A)。` },
    { id: 'math14-15', src: '十分鐘即時練習（能力三）', q: `如圖所示，$\\overline{AB}$ 為直徑，$\\overline{AH}=\\overline{BH}$，若圓 O 的面積為 $4\\pi$，試求 $\\overset{\\frown}{AH}$ 的長度為何？`, img: '',
      opts: ['$1$', '$\\pi$', '$2\\pi$', '$3\\pi$'], ans: 1,
      exp: `面積 $\\pi r^2=4\\pi\\Rightarrow r=2$。<br>$\\angle AHB=90^\\circ$（直徑所對圓周角），且 $AH=BH\\Rightarrow\\angle AOH=90^\\circ$。<br>弧 AH 為四分之一圓周：$\\frac14\\times2\\pi\\times2=\\pi$。答案 (B)。` },

    /* ---------- 基本觀念題 ---------- */
    { id: 'math14-16', src: '基本觀念題', q: `已知三角形的三個外角度數比是 $3:4:5$，則此三角形的最大內角是多少？`, img: '',
      opts: ['$90^\\circ$', '$100^\\circ$', '$110^\\circ$', '$120^\\circ$'], ans: 0,
      exp: `外角和 $360^\\circ$，三外角為 $90^\\circ,120^\\circ,150^\\circ$。<br>對應內角為 $90^\\circ,60^\\circ,30^\\circ$（外角 + 內角 $=180^\\circ$）。<br>最大內角 $=90^\\circ$（對應最小外角）。答案 (A)。` },
    { id: 'math14-17', src: '基本觀念題', q: `已知△ABC 中，$\\angle A=50^\\circ$，$\\angle C$ 的外角為 $110^\\circ$，則△ABC 為何種三角形？`, img: '',
      opts: ['直角三角形', '鈍角三角形', '銳角三角形', '任意三角形'], ans: 2,
      exp: `$\\angle C=180^\\circ-110^\\circ=70^\\circ$，$\\angle B=180^\\circ-50^\\circ-70^\\circ=60^\\circ$。<br>三內角 $50^\\circ,60^\\circ,70^\\circ$ 皆小於 $90^\\circ$ ⇒ 銳角三角形。答案 (C)。` },
    { id: 'math14-18', src: '基本觀念題', q: `設△ABC 中，$2\\angle A:3\\angle B=8:9$，$2\\angle B:\\angle C=6:5$，則 $\\angle A+\\angle B=$？`, img: '',
      opts: ['$100^\\circ$', '$105^\\circ$', '$110^\\circ$', '$115^\\circ$'], ans: 1,
      exp: `由 $2\\angle A:3\\angle B=8:9$ 得 $\\angle A=\\frac43\\angle B$；由 $2\\angle B:\\angle C=6:5$ 得 $\\angle C=\\frac53\\angle B$。<br>$\\frac43\\angle B+\\angle B+\\frac53\\angle B=4\\angle B=180^\\circ\\Rightarrow\\angle B=45^\\circ$，$\\angle A=60^\\circ$。<br>$\\angle A+\\angle B=105^\\circ$。答案 (B)。` },
    { id: 'math14-19', src: '基本觀念題', q: `如圖，若小華由 S 點出發，只准前進不准後退，依照 S→B→C→A→P 的順序走到 P 點（S、B、P、A 在同一直線上，$\\angle A=70^\\circ$，$\\angle B=50^\\circ$），小華共轉了幾度？`, img: '',
      opts: ['$125^\\circ$', '$150^\\circ$', '$250^\\circ$', '$280^\\circ$'], ans: 3,
      exp: `$\\angle C=180^\\circ-70^\\circ-50^\\circ=60^\\circ$。<br>在 B 轉向 BC：轉 $\\angle B=50^\\circ$（S→B 與 B→A 同向）；<br>在 C 轉向 CA：轉 $180^\\circ-60^\\circ=120^\\circ$；<br>在 A 轉向 AP（回到直線上）：轉 $180^\\circ-70^\\circ=110^\\circ$。<br>共轉 $50+120+110=280^\\circ$。答案 (D)。` },
    { id: 'math14-20', src: '基本觀念題', q: `下列四組數，可成為三角形三邊長的共有多少組？<br>ⓐ $0.3,0.5,0.5$　ⓑ $5,9,14$　ⓒ $2\\sqrt2,1,3$　ⓓ $2,99,100$`, img: '',
      opts: ['1 組', '2 組', '3 組', '4 組'], ans: 2,
      exp: `逐組檢查「兩短邊和 $>$ 最長邊」：<br>ⓐ $0.3+0.5=0.8>0.5$ ✓<br>ⓑ $5+9=14$，不大於 14 ✗<br>ⓒ $2\\sqrt2\\approx2.83$，$1+2.83=3.83>3$ ✓<br>ⓓ $2+99=101>100$ ✓<br>共 3 組。答案 (C)。` },
    { id: 'math14-21', src: '基本觀念題', q: `四邊形 ABCD 中，下列哪一個條件不能用來判定 ABCD 為平行四邊形？`, img: '',
      opts: ['$\\overline{AB}\\parallel\\overline{CD}$，$\\overline{AC}=\\overline{BD}$', '$\\overline{AB}\\parallel\\overline{CD}$，$\\overline{AD}\\parallel\\overline{BC}$', '$\\overline{AB}\\parallel\\overline{CD}$，$\\angle A=\\angle C$', '$\\overline{AB}=\\overline{CD}$，$\\overline{AD}=\\overline{BC}$'], ans: 0,
      exp: `(A) 一雙對邊平行且對角線等長，也可能是<b>等腰梯形</b>，不能保證是平行四邊形。<br>(B) 兩雙對邊平行 ✓（定義）。<br>(C) $AB\\parallel CD\\Rightarrow\\angle A+\\angle D=180^\\circ$，加上 $\\angle A=\\angle C$ 可推得 $AD\\parallel BC$ ✓。<br>(D) 兩雙對邊等長 ✓。答案 (A)。` },
    { id: 'math14-22', src: '基本觀念題', q: `依次連接一個等腰梯形四邊中點所圍成的四邊形為哪一種四邊形？`, img: '',
      opts: ['正方形', '矩形', '梯形', '菱形'], ans: 3,
      exp: `四邊中點連線 ⇒ 平行四邊形（各邊平行且等於對角線的一半）。<br>等腰梯形兩對角線等長，故所得平行四邊形的鄰邊相等 ⇒ 菱形。<br>（對角線不互相垂直，故不是正方形。）答案 (D)。` },
    { id: 'math14-23', src: '基本觀念題', q: `如圖，甲是由一條直徑、一條弦及一圓弧所圍成的灰色圖形，乙是由兩條半徑與一圓弧所圍成的灰色圖形，丙是由不過圓心 O 的兩線段與一圓弧所圍成的灰色圖形。下列關於此三圖形的敘述何者正確？【93.基測（一）】`, img: '',
      opts: ['只有甲是扇形', '只有乙是扇形', '只有丙是扇形', '只有乙、丙是扇形'], ans: 1,
      exp: `扇形的定義：由<b>兩條半徑</b>與一段弧所圍成。<br>甲（直徑＋弦＋弧）與丙（兩線段不過圓心）都不是；只有乙是扇形。答案 (B)。` },
    { id: 'math14-24', src: '基本觀念題', q: `如圖，ABCD 為矩形房屋，$\\overline{AB}=3$ 公尺，$\\overline{BC}=2$ 公尺，在牆角 D 綁一繩子，繩長 5 公尺，若在繩的末端拴住一隻看門狗，問此狗可以活動的範圍是多少平方公尺？`, img: '',
      opts: ['$11\\pi$', '$22\\pi$', '$33\\pi$', '$44\\pi$'], ans: 1,
      exp: `D 為牆角（房屋內角 $90^\\circ$），外部可活動 $\\frac34$ 圓：$\\frac34\\pi\\cdot5^2=\\frac{75}{4}\\pi$。<br>繞過 A（$DA=BC=2$）剩繩 3：$\\frac14\\pi\\cdot3^2=\\frac94\\pi$。<br>繞過 C（$DC=AB=3$）剩繩 2：$\\frac14\\pi\\cdot2^2=\\pi$。<br>合計 $\\frac{75}{4}\\pi+\\frac94\\pi+\\pi=22\\pi$。答案 (B)。` },
    { id: 'math14-25', src: '基本觀念題', q: `如圖是某組合玩具的造型，是由三個相同的半圓與一個大半圓所構成，若最大半圓的直徑是 12 公分，問此圖案的面積＝？`, img: '',
      opts: ['$20\\pi$', '$22\\pi$', '$23\\pi$', '$24\\pi$'], ans: 0,
      exp: `大半圓半徑 6：面積 $\\frac12\\pi\\cdot6^2=18\\pi$。<br>三個相同小半圓沿大直徑排列，直徑各 $12\\div3=4$，半徑 2，每個面積 $\\frac12\\pi\\cdot2^2=2\\pi$。<br>圖案＝大半圓 $+$ 兩側小半圓 $-$ 中間小半圓：$18\\pi+2\\pi+2\\pi-2\\pi=20\\pi$。答案 (A)。` },

    /* ---------- 溫故歷屆基測試題 ---------- */
    { id: 'math14-26', src: '溫故歷屆基測試題（91 基測一）', q: `小薰想在花園中，圍出一塊土地種玫瑰花，他以自己的位置為中心找出與他等距的甲、乙、丙三點，並測量此三點間的距離：甲到乙 1.5 公尺、乙到丙 7.5 公尺，丙到甲被水漬弄髒（為一整數）。此數可能是下列哪一個？`, img: '',
      opts: ['3', '5', '6', '8'], ans: 3,
      exp: `三點構成三角形，第三邊 $x$ 滿足 $7.5-1.5&lt;x<7.5+1.5$，即 $6&lt;x<9$。<br>整數可能為 7 或 8；選項中只有 8。答案 (D)。` },
    { id: 'math14-27', src: '溫故歷屆基測試題（90 基測一）', q: `在△ABC 中，如果 $\\angle A=70^\\circ$，$\\angle B=40^\\circ$，則下列選項中，哪一個是正確的？`, img: '',
      opts: ['$\\overline{AC}>\\overline{BC}$', '$\\overline{AB}>\\overline{AC}$', '$\\overline{AC}=\\overline{BC}$', '$\\overline{AB}=\\overline{BC}$'], ans: 1,
      exp: `$\\angle C=180^\\circ-70^\\circ-40^\\circ=70^\\circ$。<br>$\\overline{AB}$ 對 $\\angle C=70^\\circ$，$\\overline{AC}$ 對 $\\angle B=40^\\circ$，$\\overline{BC}$ 對 $\\angle A=70^\\circ$。<br>大角對大邊：$AB=BC>AC$。故 $\\overline{AB}>\\overline{AC}$ 正確。答案 (B)。` },
    { id: 'math14-28', src: '溫故歷屆基測試題（91 基測二）', q: `在△ABC 中，如果 $\\angle B$ 的外角是 $120^\\circ$，且 $3\\angle C=2\\angle A$，試求 $\\angle A=$？`, img: '',
      opts: ['$36^\\circ$', '$48^\\circ$', '$60^\\circ$', '$72^\\circ$'], ans: 3,
      exp: `$\\angle B=180^\\circ-120^\\circ=60^\\circ$，$\\angle A+\\angle C=120^\\circ$（或：外角 $=\\angle A+\\angle C=120^\\circ$）。<br>$3\\angle C=2\\angle A\\Rightarrow\\angle C=\\frac23\\angle A$，$\\frac53\\angle A=120^\\circ\\Rightarrow\\angle A=72^\\circ$。答案 (D)。` },
    { id: 'math14-29', src: '溫故歷屆基測試題（94 基測一）', q: `已知有長 3 公分、6 公分之兩線段，下列敘述何者<b>錯誤</b>？`, img: '',
      opts: ['若另有一長為 3 公分的線段，則此三線段可構成等腰三角形', '若另有一長為 6 公分的線段，則此三線段可構成等腰三角形', '若另有一長為 $3\\sqrt3$ 公分的線段，則此三線段可構成直角三角形', '若另有一長為 $3\\sqrt5$ 公分的線段，則此三線段可構成直角三角形'], ans: 0,
      exp: `(A) 3、3、6：$3+3=6$，不大於第三邊，<b>無法構成三角形</b> ⇒ 敘述錯誤。<br>(B) 3、6、6：$3+6>6$ ✓，且為等腰。<br>(C) $3^2+(3\\sqrt3)^2=9+27=36=6^2$ ✓ 直角。<br>(D) $6^2+3^2=45=(3\\sqrt5)^2$ ✓ 直角。<br>答案 (A)。` },
    { id: 'math14-30', src: '溫故歷屆基測試題（94 基測一）', q: `甲、乙兩人在同一水平面上溜冰，且乙在甲的正東方 200 公尺處。已知甲、乙分別以東偏北 $70^\\circ$、西偏北 $60^\\circ$ 的方向直線滑行，而後剛好相遇。對於兩人滑行的距離，下列敘述何者正確？`, img: '',
      opts: ['乙滑行的距離較長', '兩人滑行的距離一樣長', '甲滑行的距離小於 200 公尺', '乙滑行的距離小於 200 公尺'], ans: 0,
      exp: `設兩人路線交於 C，△ABC 中（甲 A、乙 B）：$\\angle A=70^\\circ$，$\\angle B=60^\\circ$，$\\angle C=50^\\circ$。<br>乙滑行距離 $=\\overline{BC}$（對 $\\angle A=70^\\circ$），甲滑行距離 $=\\overline{AC}$（對 $\\angle B=60^\\circ$）。<br>$70^\\circ>60^\\circ\\Rightarrow\\overline{BC}>\\overline{AC}$，乙較長；且 $\\overline{BC}>\\overline{AB}=200$（$70^\\circ>50^\\circ$）。答案 (A)。` },
    { id: 'math14-31', src: '溫故歷屆基測試題（94 基測二）', q: `如圖，在△ABC 中，$\\angle ACB=102^\\circ$，$\\overline{AF}=\\overline{AC}$，$\\overline{BE}=\\overline{BC}$，求 $\\angle ECF=$？`, img: '',
      opts: ['$34^\\circ$', '$39^\\circ$', '$45^\\circ$', '$56^\\circ$'], ans: 1,
      exp: `令 $\\angle ACE=a$，$\\angle ECF=b$，$\\angle FCB=c$，則 $a+b+c=102^\\circ$。<br>① $AF=AC\\Rightarrow\\angle AFC=\\angle ACF=a+b$。<br>② $BE=BC\\Rightarrow\\angle BEC=\\angle BCE=b+c$。<br>③ △EFC 內角和：$b+(a+b)+(b+c)=180^\\circ\\Rightarrow2b+(a+b+c)=180^\\circ\\Rightarrow2b+102^\\circ=180^\\circ\\Rightarrow b=39^\\circ$。答案 (B)。` },
    { id: 'math14-32', src: '溫故歷屆基測試題（94 基測二）', q: `如圖，四邊形 ABCD、APQR 為兩全等正方形，$\\overline{CD}$ 與 $\\overline{PQ}$ 相交 E 點，若 $\\angle BAP=20^\\circ$，則 $\\angle PEC=$？`, img: '',
      opts: ['$60^\\circ$', '$65^\\circ$', '$70^\\circ$', '$75^\\circ$'], ans: 2,
      exp: `$\\angle PAD=90^\\circ-20^\\circ=70^\\circ$。<br>四邊形 APED 中：$\\angle D=90^\\circ$、$\\angle P=90^\\circ$，故 $\\angle PED=360^\\circ-70^\\circ-90^\\circ-90^\\circ=110^\\circ$。<br>$\\angle PEC=180^\\circ-110^\\circ=70^\\circ$。答案 (C)。` },
    { id: 'math14-33', src: '溫故歷屆基測試題（90 基測一）', q: `如圖，△ABC 中，$\\angle BAC=90^\\circ$，$\\overline{AC}=3$，$\\overline{AB}=4$，以 A 為圓心作一圓弧，切 $\\overline{BC}$ 於 E 點，且分別交 $\\overline{AB},\\overline{AC}$ 於 D、F 兩點，請問此圖形陰影部分（扇形 ADF）的面積為多少？`, img: '',
      opts: ['$\\frac{9}{25}\\pi$', '$\\frac{16}{25}\\pi$', '$\\frac{24}{25}\\pi$', '$\\frac{36}{25}\\pi$'], ans: 3,
      exp: `$BC=\\sqrt{3^2+4^2}=5$。連接 $AE$，則 $AE\\perp BC$（切線⊥半徑）。<br>△ABC 面積：$\\frac{3\\times4}{2}=\\frac{5\\times AE}{2}\\Rightarrow AE=\\frac{12}{5}=r$。<br>扇形圓心角 $90^\\circ$：面積 $=\\frac14\\pi\\left(\\frac{12}{5}\\right)^2=\\frac{36}{25}\\pi$。答案 (D)。` },
    { id: 'math14-34', src: '溫故歷屆基測試題（94 基測二）', q: `如圖，$\\overline{AP}$ 為圓 O 的切線，P 為切點，$\\overline{OA}$ 交圓 O 於 B 點，若 $\\angle A=40^\\circ$，則 $\\angle APB=$？`, img: '',
      opts: ['$40^\\circ$', '$30^\\circ$', '$25^\\circ$', '$20^\\circ$'], ans: 2,
      exp: `連接 $OP$，切線⊥半徑：$\\angle OPA=90^\\circ$。<br>△OPA 中 $\\angle POB=90^\\circ-40^\\circ=50^\\circ$，所以 $\\overset{\\frown}{PB}=50^\\circ$。<br>弦切角 $\\angle APB=\\frac12\\overset{\\frown}{PB}=25^\\circ$。答案 (C)。` },
    { id: 'math14-35', src: '溫故歷屆基測試題（92 基測一）', q: `如圖，S、R、Q 在 $\\overline{AP}$ 上，B、C、D、E 在 $\\overline{AF}$ 上，其中 $\\overline{BS},\\overline{CR},\\overline{DQ}$ 皆垂直 $\\overline{AF}$，且 $\\overline{AB}=\\overline{BC}=\\overline{CD}=\\overline{DE}$，若 $\\overline{PE}=2$ 公尺，求 $\\overline{BS}+\\overline{CR}+\\overline{DQ}$ 的總長為多少公尺？`, img: '',
      opts: ['$\\frac32$', '2', '$\\frac52$', '3'], ans: 3,
      exp: `這些垂線與 $PE$ 平行，利用相似三角形（或中點連線）：<br>$CR=\\frac12PE=1$（C 為 AE 中點）；<br>$BS=\\frac12CR=\\frac12$（B 為 AC 中點）；<br>梯形 CEPR 中 $DQ=\\frac12(CR+EP)=\\frac32$（D 為 CE 中點）。<br>總和 $=\\frac12+1+\\frac32=3$ 公尺。答案 (D)。` },

    /* ---------- 模擬學力基測試題 ---------- */
    { id: 'math14-36', src: '模擬學力基測試題', q: `如圖，△ABC 為等腰直角三角形，$\\angle BAC=90^\\circ$，O 為 $\\overline{BC}$ 之中點，若 $\\overline{OA}=8$，則△ABC 面積為何？`, img: '',
      opts: ['23', '32', '46', '64'], ans: 3,
      exp: `$\\angle B=\\angle C=45^\\circ$，O 為斜邊中點 ⇒ $OA=OB=OC=8$（斜邊中線 = 斜邊的一半）。<br>$BC=16$，高 $OA=8$。<br>面積 $=\\frac12\\times16\\times8=64$。答案 (D)。` },
    { id: 'math14-37', src: '模擬學力基測試題', q: `如圖，在△ABC 中，$\\angle A=80^\\circ$，D、E、F 點分別在 $\\overline{BC},\\overline{AB},\\overline{AC}$ 上，且 $\\overline{BD}=\\overline{BE}$，$\\overline{CD}=\\overline{CF}$，則 $\\angle EDF=$？`, img: '',
      opts: ['$50^\\circ$', '$52^\\circ$', '$54^\\circ$', '$56^\\circ$'], ans: 0,
      exp: `$\\angle B+\\angle C=100^\\circ$。<br>等腰△BDE：$\\angle BDE=\\frac{180^\\circ-\\angle B}{2}$；等腰△CDF：$\\angle CDF=\\frac{180^\\circ-\\angle C}{2}$。<br>兩者相加 $=\\frac{360^\\circ-100^\\circ}{2}=130^\\circ$。<br>$\\angle EDF=180^\\circ-130^\\circ=50^\\circ$。答案 (A)。` },
    { id: 'math14-38', src: '模擬學力基測試題', q: `如圖，$\\overline{AD}=\\overline{BD}=\\overline{CD}$（D 在△ABC 內，$\\angle BAD=50^\\circ$，$\\angle DAC=30^\\circ$），則 $x=\\angle DBC=$？`, img: '',
      opts: ['$5^\\circ$', '$10^\\circ$', '$15^\\circ$', '$20^\\circ$'], ans: 1,
      exp: `$DA=DB\\Rightarrow\\angle DBA=\\angle DAB=50^\\circ$；$DA=DC\\Rightarrow\\angle DCA=\\angle DAC=30^\\circ$；$DB=DC\\Rightarrow\\angle DCB=\\angle DBC=x$。<br>△ABC 內角和：$(50+30)+(50+x)+(30+x)=180\\Rightarrow2x=20\\Rightarrow x=10^\\circ$。答案 (B)。` },
    { id: 'math14-39', src: '模擬學力基測試題', q: `在△ABC 中，$\\overline{AB}=1$，$\\overline{BC}=\\sqrt3-1$，$\\overline{AC}=\\sqrt2-1$，則 $\\angle A$、$\\angle B$、$\\angle C$ 大小的關係為何？`, img: '',
      opts: ['$\\angle C>\\angle B>\\angle A$', '$\\angle B>\\angle C>\\angle A$', '$\\angle C>\\angle A>\\angle B$', '$\\angle A>\\angle B>\\angle C$'], ans: 2,
      exp: `$\\sqrt3-1\\approx0.732$，$\\sqrt2-1\\approx0.414$，$AB=1$。<br>邊長 $AB(1)>BC(0.732)>AC(0.414)$。<br>大邊對大角：$AB$ 對 $\\angle C$、$BC$ 對 $\\angle A$、$AC$ 對 $\\angle B$，故 $\\angle C>\\angle A>\\angle B$。答案 (C)。` },
    { id: 'math14-40', src: '模擬學力基測試題', q: `如圖，△ABC 為每邊 12 公分的正三角形，四邊形 BFED 是平行四邊形（D 在 AB、E 在 AC、F 在 BC 上），求平行四邊形 BFED 的周長為多少公分？`, img: '',
      opts: ['22', '24', '26', '28'], ans: 1,
      exp: `$DE\\parallel BC$ ⇒ △ADE 為正三角形，設 $AD=DE=AE=a$，則 $BD=12-a$，$BF=DE=a$。<br>$EF\\parallel AB$ ⇒ △EFC 為正三角形，$EF=FC=12-a=BD$。<br>周長 $=2(BD+BF)=2[(12-a)+a]=24$ 公分。答案 (B)。` },
    { id: 'math14-41', src: '模擬學力基測試題', q: `圓形鐵環的內半徑為 5 公分，外半徑為 6 公分，今將 10 個這種鐵環串聯成一條鐵鍊，如圖，則兩端拉直以後鐵鍊的長度為多少公分？`, img: '',
      opts: ['102', '103', '104', '105'], ans: 0,
      exp: `相鄰鐵環每多串一個，增加一個內直徑 $10$ 公分。<br>2 個環：$10\\times2+2=22$；3 個環：$10\\times3+2=32$；……<br>10 個環：$10\\times10+2=102$ 公分。答案 (A)。` },
    { id: 'math14-42', src: '模擬學力基測試題', q: `海邊豎立一圓形的警示牌，已知圓的半徑 60 公分，今天適逢海水漲潮，圓形警示牌只露出一弓形，測量 $\\overset{\\frown}{AB}$ 的長為 $30\\pi$ 公分，求警示牌露出水面的弓形面積為多少平方公分？`, img: '',
      opts: ['$450\\pi-1600$', '$450\\pi-1800$', '$900\\pi-1600$', '$900\\pi-1800$'], ans: 3,
      exp: `圓周長 $2\\pi\\times60=120\\pi$，弧 $30\\pi$ 佔 $\\frac14$ ⇒ $\\angle AOB=90^\\circ$。<br>扇形 OAB 面積 $=\\frac14\\pi\\cdot60^2=900\\pi$；△OAB 面積 $=\\frac12\\times60\\times60=1800$。<br>弓形面積 $=900\\pi-1800$。答案 (D)。` },
    { id: 'math14-43', src: '模擬學力基測試題', q: `如圖，O 為大圓之圓心，$\\overline{OA}=6$，$\\overline{AB}=\\frac14\\overline{AC}$，求斜線周長為何？`, img: '',
      opts: ['$6\\pi$', '$12\\pi$', '$18\\pi$', '$24\\pi$'], ans: 1,
      exp: `$AC=2\\times OA=12$，$AB=\\frac14\\times12=3$，$BC=9$。<br>斜線周長由三段半圓弧組成：<br>大半圓（直徑 12）$=6\\pi$；半圓（直徑 $BC=9$）$=\\frac92\\pi$；半圓（直徑 $AB=3$）$=\\frac32\\pi$。<br>合計 $6\\pi+\\frac92\\pi+\\frac32\\pi=12\\pi$。答案 (B)。` },
    { id: 'math14-44', src: '模擬學力基測試題', q: `如圖，$\\angle ABC=90^\\circ$，以 $\\overline{AC}$ 為邊做正方形 ACDE，O 為兩對角線交點，設 $\\overline{AB}=8$，$\\overline{BC}=6$（圖中標示；原題文字誤植為 AC＝6），則△AOC 的面積為何？`, img: '',
      opts: ['15', '20', '25', '30'], ans: 2,
      exp: `直角△ABC 中，$AC=\\sqrt{8^2+6^2}=10$（斜邊）。<br>正方形 ACDE 邊長 10，面積 100。<br>兩對角線把正方形分成 4 個全等三角形，△AOC 為其一：$100\\div4=25$。答案 (C)。<br>（註：若 $AC=6$ 且 $AB=8$ 則與直角三角形斜邊最長矛盾，故取圖中標示 $BC=6$。）` },
    { id: 'math14-45', src: '模擬學力基測試題', q: `如圖，等腰直角△ABC 中，$\\angle A=90^\\circ$，$\\overline{AB}=\\overline{AC}=8$，則斜線部分面積為何？`, img: '',
      opts: ['$16\\pi-32$', '$12\\pi-32$', '$18\\pi-32$', '$24\\pi-32$'], ans: 0,
      exp: `以直角邊 $AB$、$AC$ 為直徑各作半圓（半徑 4），每個半圓面積 $\\frac12\\pi\\cdot4^2=8\\pi$，兩者合計 $16\\pi$。<br>兩半圓合起來覆蓋整個三角形（面積 $\\frac12\\times8\\times8=32$）後，重複覆蓋的部分即為斜線區：<br>斜線面積 $=16\\pi-32$。答案 (A)。` },

    /* ---------- 進階練習題 ---------- */
    { id: 'math14-46', src: '進階練習題', q: `一多邊形各內角為 $2x^\\circ,3x^\\circ,4x^\\circ,5x^\\circ$（…），則其最小角為多少度？`, img: '',
      opts: ['$30^\\circ$', '$60^\\circ$', '$120^\\circ$', '$160^\\circ$'], ans: 1,
      exp: `依講義詳解，此多邊形為五邊形，內角和 $(5-2)\\times180^\\circ=540^\\circ$，各角係數總和為 18（題目文字可能漏列一個角）：$18x=540\\Rightarrow x=30$。<br>最小角 $=2x=60^\\circ$。答案 (B)。` },
    { id: 'math14-47', src: '進階練習題', q: `設一正三角形的邊長為 $a$，高為 $h$，若另一正三角形△ABC 的邊長為 $2h$，請問△ABC 的面積為何？`, img: '',
      opts: ['$\\frac{\\sqrt3}{2}a^2$', '$\\frac{\\sqrt3}{4}a^2$', '$\\frac{3\\sqrt3}{4}a^2$', '$\\frac{3\\sqrt3}{2}a^2$'], ans: 2,
      exp: `邊長為 $2h$ 的正三角形面積 $=\\frac{\\sqrt3}{4}(2h)^2=\\sqrt3h^2$。<br>邊長 $a$ 的正三角形其高 $h=\\frac{\\sqrt3}{2}a\\Rightarrow h^2=\\frac34a^2$。<br>面積 $=\\sqrt3\\times\\frac34a^2=\\frac{3\\sqrt3}{4}a^2$。答案 (C)。` },
    { id: 'math14-48', src: '進階練習題', q: `已知菱形的一對角線長為另一對角線的 2 倍，若菱形的面積是 $k$，則此菱形的每一邊長是多少？`, img: '',
      opts: ['$\\frac12\\sqrt{2k}$', '$\\frac12\\sqrt{3k}$', '$\\frac12\\sqrt{4k}$', '$\\frac12\\sqrt{5k}$'], ans: 3,
      exp: `設兩對角線長為 $2l$ 與 $4l$，面積 $k=\\frac{2l\\times4l}{2}=4l^2\\Rightarrow l=\\frac{\\sqrt k}{2}$。<br>半對角線 $l$ 與 $2l$ 為直角邊，邊長 $=\\sqrt{l^2+(2l)^2}=\\sqrt5\\,l=\\frac12\\sqrt{5k}$。答案 (D)。` },
    { id: 'math14-49', src: '進階練習題', q: `如圖，□ABCD 為邊長 1 公分的正方形，請問斜線部分（扇形 CDE，$\\angle DCE=30^\\circ$）的面積為多少平方公分？`, img: '',
      opts: ['$\\frac{\\pi}{14}$', '$\\frac{\\pi}{13}$', '$\\frac{\\pi}{12}$', '$\\frac{\\pi}{11}$'], ans: 2,
      exp: `斜線部分為半徑 1 的扇形，圓心角 $=\\frac{\\pi}{2}-\\frac{\\pi}{3}=\\frac{\\pi}{6}$（即 $30^\\circ$）。<br>面積 $=\\frac12\\times1^2\\times\\frac{\\pi}{6}=\\frac{\\pi}{12}$。答案 (C)。` },
    { id: 'math14-50', src: '進階練習題', q: `如圖，已知 □OABC 是長方形，扇形 OED 是 $\\frac14$ 圓，$\\overline{AC}$ 長是 5 公分，請問圓 O 之面積為何？`, img: '',
      opts: ['$9\\pi$', '$16\\pi$', '$25\\pi$', '$36\\pi$'], ans: 2,
      exp: `長方形對角線相等：$OB=AC=5$。B 在圓弧上，所以半徑 $r=OB=5$。<br>圓面積 $=\\pi\\times5^2=25\\pi$。答案 (C)。` },
    { id: 'math14-51', src: '進階練習題', q: `平行四邊形 ABCD 中，若 $\\angle C$ 為 $\\angle D$ 的 3 倍，則 $\\angle B=$？`, img: '',
      opts: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$135^\\circ$'], ans: 0,
      exp: `平行四邊形鄰角互補：$\\angle D+\\angle C=180^\\circ$，$\\angle D+3\\angle D=180^\\circ\\Rightarrow\\angle D=45^\\circ$。<br>對角相等：$\\angle B=\\angle D=45^\\circ$。答案 (A)。` },
    { id: 'math14-52', src: '進階練習題', q: `如圖，□ABCD 為邊長 4 的正方形，內切四個互切的全等圓，則斜線部分（四圓中間的空隙）面積為多少平方公分？`, img: '',
      opts: ['$4+\\pi$', '$4-\\pi$', '$2\\pi+4$', '$2\\pi-4$'], ans: 1,
      exp: `每個圓直徑 2、半徑 1，四個圓心連成邊長 2 的正方形（面積 4）。<br>此正方形內含四個圓的 $\\frac14$（合計一個完整圓，面積 $\\pi$）。<br>斜線面積 $=4-\\pi$。答案 (B)。` },
    { id: 'math14-53', src: '進階練習題', q: `如圖，點 C 為圓心，點 A 為圓上一點，並使得 □ABCD 為一長方形，其長與寬分別是 8 與 6，求陰影部分面積為何？`, img: '',
      opts: ['$25\\pi-48$', '$24\\pi-48$', '$23\\pi-48$', '$22\\pi-48$'], ans: 0,
      exp: `半徑 $AC=\\sqrt{8^2+6^2}=10$。<br>陰影＝四分之一圓 $-$ 長方形：$\\frac14\\pi\\times10^2-8\\times6=25\\pi-48$。答案 (A)。` },
    { id: 'math14-54', src: '進階練習題', q: `下列敘述有哪幾個是正確的？<br>①在一圓中，圓心是直徑的中點。<br>②同一圓中，不平行的兩弦其中垂線的交點就是圓心。<br>③直徑是圓中最長的弦。<br>④同一圓中，兩直徑的交點就是圓心。<br>⑤圓的半徑是弦。`, img: '',
      opts: ['①②③④', '①③⑤', '①②③⑤', '①②③'], ans: 0,
      exp: `①✓ 直徑過圓心且圓心為中點。<br>②✓ 弦的中垂線必過圓心，兩條不平行的中垂線交於一點，即圓心。<br>③✓ 直徑是最長的弦。<br>④✓ 直徑皆過圓心。<br>⑤✗ 半徑一端在圓心（不在圓上），不是弦。<br>正確為 ①②③④。答案 (A)。` },
    { id: 'math14-55', src: '進階練習題', q: `如圖，P 為圓外一點，$\\overset{\\frown}{AB}=\\overset{\\frown}{BC}=\\overset{\\frown}{CD}$，若 $\\angle P=40^\\circ$，則 $\\angle AOB=$？`, img: '',
      opts: ['$100^\\circ$', '$110^\\circ$', '$120^\\circ$', '$160^\\circ$'], ans: 1,
      exp: `設每段弧為 $x^\\circ$：遠弧 $\\overset{\\frown}{BC}=x$，近弧 $\\overset{\\frown}{AD}=360^\\circ-3x$。<br>圓外角 $\\angle P=\\frac12[x-(360-3x)]=40\\Rightarrow4x=440\\Rightarrow x=110$。<br>$\\angle AOB=110^\\circ$。答案 (B)。` }
  ]
};
