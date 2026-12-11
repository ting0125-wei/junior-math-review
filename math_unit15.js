window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

window.MATH_DATA.math15 = {
  notes: `
<div class="${BC}">
  <h2 class="text-xl font-bold mb-2">Unit 15 立體圖形的基本性質</h2>
  <p class="font-semibold">能力指標</p>
  <ul class="list-disc pl-5">
    <li>（A-3-09）能瞭解幾何量不同表徵模式之間的關係。</li>
    <li>（N-3-13）能理解容量和容積（體積）之間的關係，並利用此關係計算大容器（如游泳池）之容量。</li>
    <li>（N-3-14）能將各種柱體變形成長方柱而計算其體積，形成柱體之體積計算公式。</li>
    <li>（S-3-11）能操作圖形之間的轉換組合。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力一：立體圖形的性質</h3>
  <p><b>一、立體圖形的定義</b>：立體圖形（solid figure）係指三維空間中的<span class="cloze">有界體積</span>，或包圍該體積的<span class="cloze">封閉曲面</span>所成的幾何學圖形。</p>
</div>

<div class="${BC}">
  <p class="font-bold mb-2">二、立體圖形的性質</p>
  <table class="w-full text-sm border-collapse">
    <thead><tr class="bg-slate-100 dark:bg-slate-700">
      <th class="border p-2">立體</th><th class="border p-2">性質</th></tr></thead>
    <tbody>
      <tr><td class="border p-2 font-semibold">（一）角柱體<br>（底為 $n$ 邊形）</td>
        <td class="border p-2">
          (1) 體積：底面積 $\\times$ 高 $\\Rightarrow$ <span class="cloze">$V = A \\times h$</span><br>
          (2) 側面有 <span class="cloze">$n$</span> 個矩形<br>
          (3) 共有 <span class="cloze">$n+2$</span> 個平面<br>
          (4) 共有 <span class="cloze">$2n$</span> 個頂點<br>
          (5) 共有 <span class="cloze">$3n$</span> 個邊</td></tr>
      <tr><td class="border p-2 font-semibold">（二）圓柱體</td>
        <td class="border p-2">
          (1) 體積：底面積 $\\times$ 高 $\\Rightarrow$ <span class="cloze">$V = (\\pi r^2) \\times h$</span><br>
          (2) 表面積：<span class="cloze">$S = 2\\pi r^2 + h \\times \\ell$</span>，其中 <span class="cloze">$\\ell = 2\\pi r$</span>（底圓周長，即側面展開矩形的長）<br>
          <span class="text-xs text-slate-500">（講義公式誤將表面積符號寫成 $V$，此處更正為 $S$）</span></td></tr>
      <tr><td class="border p-2 font-semibold">（三）圓錐體</td>
        <td class="border p-2">
          (1) 體積：底面積 $\\times$ 高 $\\times \\dfrac{1}{3}$ $\\Rightarrow$ <span class="cloze">$V = \\dfrac{1}{3} \\times A \\times h$</span><br>
          (2) 底圓周長：<span class="cloze">$\\ell = 2\\pi r$</span><br>
          (3) 錐體斜邊（母線）長：<span class="cloze">$R = \\sqrt{h^2 + r^2}$</span><br>
          (4) 展開圖為「扇形＋圓」，表面積 $= \\pi r R + \\pi r^2$（補充）</td></tr>
      <tr><td class="border p-2 font-semibold">（四）角錐體<br>（底為 $n$ 邊形）</td>
        <td class="border p-2">
          (1) 體積：底面積 $\\times$ 高 $\\times \\dfrac{1}{3}$ $\\Rightarrow$ <span class="cloze">$V = \\dfrac{1}{3} \\times A \\times h$</span><br>
          (2) 側面有 <span class="cloze">$n$</span> 個等腰三角形<br>
          (3) 平面與頂點皆有 <span class="cloze">$n+1$</span> 個<br>
          (4) 共有 <span class="cloze">$2n$</span> 個邊</td></tr>
    </tbody>
  </table>
  <div class="mt-3 overflow-x-auto">
    <svg viewBox="0 0 520 150" width="100%" style="max-width:520px" xmlns="http://www.w3.org/2000/svg">
      <g stroke="currentColor" fill="none" stroke-width="1.5">
        <!-- 六角柱 -->
        <polygon points="30,50 60,35 90,50 90,100 60,115 30,100"/>
        <polyline points="30,50 60,65 90,50"/><line x1="60" y1="65" x2="60" y2="115"/>
        <text x="40" y="140" font-size="12" fill="currentColor" stroke="none">角柱</text>
        <!-- 圓柱 -->
        <ellipse cx="160" cy="45" rx="35" ry="10"/><line x1="125" y1="45" x2="125" y2="100"/><line x1="195" y1="45" x2="195" y2="100"/>
        <path d="M125 100 A35 10 0 0 0 195 100"/>
        <text x="145" y="140" font-size="12" fill="currentColor" stroke="none">圓柱</text>
        <!-- 圓錐 -->
        <path d="M280 30 L245 100 A35 10 0 0 0 315 100 Z"/><ellipse cx="280" cy="100" rx="35" ry="10" stroke-dasharray="3 3"/>
        <text x="265" y="140" font-size="12" fill="currentColor" stroke="none">圓錐</text>
        <!-- 角錐 -->
        <polygon points="390,25 350,100 380,115 420,110 435,90"/>
        <line x1="390" y1="25" x2="380" y2="115"/><line x1="390" y1="25" x2="420" y2="110"/>
        <text x="375" y="140" font-size="12" fill="currentColor" stroke="none">角錐</text>
      </g>
    </svg>
  </div>
</div>

<div class="${BC}">
  <p class="font-bold mb-2">三、正多面體（柏拉圖立體）</p>
  <p><b>（一）多面體的定義</b>：由<span class="cloze">四個或更多個多邊形</span>圍成的立體圖形，相鄰面交於一邊，每個頂點有三條或多條邊相交。</p>
  <p class="mt-1">正多面體又稱<span class="cloze">柏拉圖立體</span>，只有 <span class="cloze">5</span> 種：所有面都是全等正多邊形，每一頂點聚集相同的稜，且各頂點的多面角相等。</p>
  <p class="font-semibold mt-3">（二）正多面體的性質</p>
  <div class="overflow-x-auto">
  <table class="w-full text-sm border-collapse text-center">
    <thead><tr class="bg-slate-100 dark:bg-slate-700">
      <th class="border p-1">多面體</th><th class="border p-1">面數 F</th><th class="border p-1">頂點數</th><th class="border p-1">稜數</th><th class="border p-1">各面為正 n 邊形</th><th class="border p-1">每一頂點所屬面數</th></tr></thead>
    <tbody>
      <tr><td class="border p-1">正四面體</td><td class="border p-1"><span class="cloze">4</span></td><td class="border p-1"><span class="cloze">4</span></td><td class="border p-1"><span class="cloze">6</span></td><td class="border p-1">3</td><td class="border p-1">3</td></tr>
      <tr><td class="border p-1">正六面體</td><td class="border p-1"><span class="cloze">6</span></td><td class="border p-1"><span class="cloze">8</span></td><td class="border p-1"><span class="cloze">12</span></td><td class="border p-1">4</td><td class="border p-1">3</td></tr>
      <tr><td class="border p-1">正八面體</td><td class="border p-1"><span class="cloze">8</span></td><td class="border p-1"><span class="cloze">6</span></td><td class="border p-1"><span class="cloze">12</span></td><td class="border p-1">3</td><td class="border p-1">4</td></tr>
      <tr><td class="border p-1">正十二面體</td><td class="border p-1"><span class="cloze">12</span></td><td class="border p-1"><span class="cloze">20</span></td><td class="border p-1"><span class="cloze">30</span></td><td class="border p-1">5</td><td class="border p-1">3</td></tr>
      <tr><td class="border p-1">正二十面體</td><td class="border p-1"><span class="cloze">20</span></td><td class="border p-1"><span class="cloze">12</span></td><td class="border p-1"><span class="cloze">30</span></td><td class="border p-1">3</td><td class="border p-1">5</td></tr>
    </tbody>
  </table></div>
  <p class="mt-2">歐拉公式（驗算用）：<span class="cloze">$V - E + F = 2$</span>（頂點 $-$ 邊 $+$ 面 $=2$）。</p>
  <p class="font-semibold mt-3">（三）正六面體（正方體）的展開圖</p>
  <p>共有 <span class="cloze">11</span> 種展開圖，例如「1-4-1」型（中間一排四格，上下各一格）。</p>
  <svg viewBox="0 0 220 110" width="220" xmlns="http://www.w3.org/2000/svg">
    <g stroke="currentColor" fill="none" stroke-width="1.5">
      <rect x="50" y="5" width="30" height="30"/>
      <rect x="20" y="35" width="30" height="30"/><rect x="50" y="35" width="30" height="30"/><rect x="80" y="35" width="30" height="30"/><rect x="110" y="35" width="30" height="30"/>
      <rect x="50" y="65" width="30" height="30"/>
    </g>
    <g font-size="12" fill="currentColor" text-anchor="middle">
      <text x="65" y="25">E</text><text x="35" y="55">A</text><text x="65" y="55">B</text><text x="95" y="55">C</text><text x="125" y="55">D</text><text x="65" y="85">F</text>
    </g>
  </svg>
</div>

<div class="${BC}">
  <p class="font-bold mb-2">【多面體的性質】</p>
  <p><b>講解一</b>：(1) 十二角柱有 $a$ 個頂點、$b$ 個邊、$c$ 個面，求 $(a+c)-b$。(2) 七角錐的邊數比正六面體的邊數多 $x$ 個，五角柱有 $y$ 個面，求 $x+y$。</p>
  <p class="mt-1"><b>解</b>：(1) 十二角柱：頂點 $2\\times12=24$、邊 $3\\times12=36$、面 $12+2=14$，$(24+14)-36=\\boxed{2}$。</p>
  <p>(2) $x=$ 七角錐邊數 $-$ 正六面體邊數 $=2\\times7-12=2$；$y=5+2=7$；$x+y=2+7=\\boxed{9}$。</p>
  <p class="mt-3"><b>練習一</b>：五角錐形巧克力，切一刀（不過頂點、不碰底面）分成兩部分，共有多少頂點、面、邊？</p>
  <table class="text-sm border-collapse text-center my-2">
    <thead><tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">五角錐</th><th class="border p-1">頂點</th><th class="border p-1">面</th><th class="border p-1">邊</th></tr></thead>
    <tbody>
      <tr><td class="border p-1">上半部</td><td class="border p-1">6</td><td class="border p-1">6</td><td class="border p-1">10</td></tr>
      <tr><td class="border p-1">下半部</td><td class="border p-1">10</td><td class="border p-1">7</td><td class="border p-1">15</td></tr>
      <tr><td class="border p-1">總計</td><td class="border p-1"><span class="cloze">16</span></td><td class="border p-1"><span class="cloze">13</span></td><td class="border p-1"><span class="cloze">25</span></td></tr>
    </tbody>
  </table>
  <p class="text-sm">（上半部是小五角錐：$5+1=6$ 頂點、6 面、$2\\times5=10$ 邊；下半部是上下底皆五邊形的「五角台」：$10$ 頂點、$5+2=7$ 面、$15$ 邊。）</p>
</div>

<div class="${BC}">
  <p class="font-bold mb-2">【展開圖的判別】</p>
  <p><b>講解二</b>：下列展開圖中，何者不是正方體的展開圖？ 答：<span class="cloze">（D）</span>無法形成正方體。</p>
  <p class="mt-2"><b>練習二</b>：依展開圖折成正方體後，圖形為何者？ 答：<span class="cloze">（A）</span>（將展開圖折起後旋轉 $90^\\circ$ 即得）。</p>
  <p class="mt-2 text-sm">判別技巧：展開圖中不能出現「田」字（2×2 方格）；一排最多連續 4 格；折起時對面的兩格中間必隔一格。</p>
</div>

<div class="${BC}">
  <p class="font-bold mb-2">【體積的計算】</p>
  <p><b>講解三</b>：求各柱體體積。</p>
  <ul class="list-disc pl-5">
    <li>(1) 底為圓心角 $120^\\circ$、半徑 6 的扇形，高 20：$\\dfrac{120^\\circ}{360^\\circ}\\times6\\times6\\times\\pi\\times20=\\boxed{240\\pi}$（單位$^3$）</li>
    <li>(2) 底為 $4\\times4$ 正方形挖去 $\\dfrac14$ 圓（半徑 2），高 10：$\\left(4\\times4-\\dfrac14\\times2\\times2\\times\\pi\\right)\\times10=(16-\\pi)\\times10=\\boxed{160-10\\pi}$（單位$^3$）</li>
    <li>(3) 5 塊邊長 3 的正方體：$3^3\\times5=27\\times5=\\boxed{135}$（單位$^3$）</li>
  </ul>
  <p class="text-xs text-slate-500">（講義解答單位誤寫為「單位$^2$」，體積應為「單位$^3$」。）</p>
  <p class="mt-3"><b>練習三</b>：</p>
  <ul class="list-disc pl-5">
    <li>(1) 每個圓弧 $2\\pi$ cm，8 個弧合成整圓：$2\\pi\\times8=16\\pi$，半徑 $16\\pi\\div2\\pi=8$；高 8 cm，體積 $=(8\\times8\\times\\pi)\\times8=\\boxed{512\\pi}$ cm$^3$</li>
    <li>(2) 階梯狀積木 $1+9+25=35$ 塊，每塊 $1$ cm$^3$，共 $\\boxed{35}$ cm$^3$</li>
    <li>(3) 階梯：體積 $=(0.8\\times2.5)\\times[0.6+0.6\\times2+0.6\\times3+0.6\\times4]=2\\times6=\\boxed{12}$ cm$^3$</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力二：容積與容量</h3>
  <p><b>一、容積</b>：容器內裝滿液體時，液體所占的<span class="cloze">體積</span>。</p>
  <p><b>二、容量</b>：中空容器能容物的量。</p>
  <p class="mt-2"><b>三、體積與容積單位換算表</b></p>
  <div class="overflow-x-auto">
  <table class="w-full text-sm border-collapse text-center">
    <thead><tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">容量</th><th class="border p-1">1 公秉 (kℓ)</th><th class="border p-1">1 公升 (ℓ)</th><th class="border p-1">1 分公升 (dℓ)</th><th class="border p-1">1 毫公升 (mℓ)</th></tr></thead>
    <tbody><tr><td class="border p-1">容積（體積）</td><td class="border p-1"><span class="cloze">1 立方公尺</span> (m$^3$)</td><td class="border p-1"><span class="cloze">1000 立方公分</span></td><td class="border p-1"><span class="cloze">100 立方公分</span></td><td class="border p-1"><span class="cloze">1 立方公分</span></td></tr></tbody>
  </table></div>
  <p class="mt-2"><b>四、不規則物體的體（容）積求法</b>：不規則物體體積 $=$ <span class="cloze">增高部分水量</span> $=$ 柱體內部底面積 $\\times$ 水面上升高度。</p>
  <p class="mt-2"><b>五、基本常識</b></p>
  <ul class="list-disc pl-5">
    <li>1 度水 $=1$ 立方公尺的水 $=$ <span class="cloze">1000 公升</span>。</li>
    <li>降雨量：一次下雨累積降雨的高度，通常以毫米 (mm) 表示。</li>
    <li>雨水量 $=$ <span class="cloze">雨量 $\\times$ 面積</span>。</li>
  </ul>
  <p class="mt-2"><b>六、長方體容器的容積</b>：<span class="cloze">容積 $=$ 內部的長 $\\times$ 內部的寬 $\\times$ 內部的高</span></p>
  <ul class="list-disc pl-5">
    <li>有蓋：內部長、寬、高 $=$ 外部長、寬、高 $-2\\times$ 壁厚。</li>
    <li>無蓋：內部長、寬 $=$ 外部長、寬 $-2\\times$ 壁厚；內部高 $=$ 外部高 $-$ 壁厚。</li>
  </ul>
</div>

<div class="${BC}">
  <p class="font-bold mb-2">【容積的計算】</p>
  <p><b>講解一</b>：正方體水槽邊長 30 cm，水深 20 cm，放入 $15\\times12\\times10$ 的鐵塊，水上升幾 cm？<br>
  上升高度 $=(15\\times12\\times10)\\div(30\\times30)=1800\\div900=\\boxed{2}$ cm。</p>
  <p class="mt-2"><b>練習一</b>：1 cm 厚玻璃做成有底無蓋水箱，外量長、寬、高為 102、52、46 cm。</p>
  <p>(1) 容量：$(102-2)\\times(52-2)\\times(46-1)=100\\times50\\times45=225000$ cm$^3=\\boxed{225}$ ℓ</p>
  <p>(2) 水箱本身體積：外體積 $-$ 內體積 $=102\\times52\\times46-225000=243984-225000=\\boxed{18984}$ cm$^3$</p>
</div>

<div class="${BC}">
  <p class="font-bold mb-2">【水費的計價】</p>
  <p><b>講解二</b>：五口之家每人每日洗澡一次，每次一缸水（內部 $100\\times65\\times50$ cm）。12 月（31 天）總用水量與水費（1 度 10 元，四捨五入）？</p>
  <p>總用水量 $=(100\\times65\\times50)\\times5\\times31=50375000$ cm$^3=\\boxed{50375}$ ℓ<br>
  水費 $=(50375\\div1000)\\times10=503.75\\approx\\boxed{504}$ 元</p>
  <p class="mt-2"><b>練習二</b>：自來水費兩個月收一次。<br>
  <span class="cloze">用水費 $=$ 每度單價 $\\times$ 實際用量 $-$ 累進差額</span>；<span class="cloze">水費 $=$ 基本費 $+$ 用水費 $\\times(1+3\\%)$</span>；兩個月基本費 38 元。</p>
  <table class="text-sm border-collapse text-center my-2">
    <thead><tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">段別</th><th class="border p-1">第一段</th><th class="border p-1">第二段</th><th class="border p-1">第三段</th><th class="border p-1">第四段</th></tr></thead>
    <tbody>
      <tr><td class="border p-1">每度單價</td><td class="border p-1">7</td><td class="border p-1">9</td><td class="border p-1">11</td><td class="border p-1">11.5</td></tr>
      <tr><td class="border p-1">實用度數</td><td class="border p-1">1～20</td><td class="border p-1">21～60</td><td class="border p-1">61～100</td><td class="border p-1">101 以上</td></tr>
      <tr><td class="border p-1">累進差額</td><td class="border p-1">0</td><td class="border p-1">40</td><td class="border p-1">160</td><td class="border p-1">210</td></tr>
    </tbody>
  </table>
  <p>小勳家 10、11 月共用水 84 度（落在第三段）：<br>
  用水費 $=11\\times84-160=764$，水費 $=38+764\\times1.03=824.92\\approx\\boxed{825}$ 元。</p>
  <p>游泳池容積 $=50\\times25\\times1.8=2250$ m$^3=2250$ 度。84 度水只有 $84\\div2250\\approx0.037$ 個游泳池，<b>連 1 個都裝不滿（0 個）</b>。</p>
  <p class="text-xs text-slate-500">（講義解答把 84 誤寫成 82，並把「2250÷84」當成答案；此處已更正，詳見「易錯提醒」。）</p>
</div>

<div class="${BC}">
  <p class="font-bold mb-2">【容量或體積的比較】</p>
  <p><b>講解三</b>：邊長 20 cm 的正方形紙板，四角剪去邊長 5、4、2 cm 的小正方形，做成無蓋紙盒，何者容量最大？</p>
  <p>甲 $=(20-5\\times2)^2\\times5=500$；乙 $=(20-4\\times2)^2\\times4=576$；丙 $=(20-2\\times2)^2\\times2=512$（cm$^3$）。<br>
  所以 <span class="cloze">乙</span> 的容量最大。</p>
  <p class="mt-2"><b>練習三</b>：A、B、C 三圓柱形容器直徑比 $2:3:5$，同時置於雨中，水的體積比？<br>
  雨水量 $=$ 雨量 $\\times$ 面積，雨量相同，故體積比 $=$ 底面積比 $=$ 半徑（直徑）平方比 $=2^2:3^2:5^2=\\boxed{4:9:25}$。</p>
  <p class="mt-2"><b>練習（五）甲、乙圓柱</b>：80 cm × 20 cm 的長方形紙板，捲成圓柱。<br>
  甲：以 80 為底圓周長，$r=\\dfrac{40}{\\pi}$，高 20，$V=\\left(\\dfrac{40}{\\pi}\\right)^2\\pi\\times20=\\dfrac{32000}{\\pi}$；<br>
  乙：以 20 為底圓周長，$r=\\dfrac{10}{\\pi}$，高 80，$V=\\dfrac{8000}{\\pi}$。<br>
  所以 <span class="cloze">甲 $>$ 乙</span>（圓周越長，體積越大）。</p>
</div>
`,

  traps: `
<ul class="space-y-2 list-none p-0">
  <li class="${TP}">⚠️ 柱體體積是「底面積 × 高」；錐體（圓錐、角錐）別忘了再乘 $\\dfrac{1}{3}$。</li>
  <li class="${TP}">⚠️ 體積單位是「單位³」（立方），面積才是「單位²」。講義講解三的解答把體積寫成「單位²」是筆誤。</li>
  <li class="${TP}">⚠️ 圓柱表面積 $S=2\\pi r^2+h\\times2\\pi r$（兩個底面＋側面矩形）；講義把它誤寫成 $V$。</li>
  <li class="${TP}">⚠️ 角柱：頂點 $2n$、邊 $3n$、面 $n+2$；角錐：頂點 $n+1$、邊 $2n$、面 $n+1$。先確認 $n$ 是底面邊數再套公式。</li>
  <li class="${TP}">⚠️ 驗算多面體可用歐拉公式：頂點 $-$ 邊 $+$ 面 $=2$。</li>
  <li class="${TP}">⚠️ 正多面體只有 5 種：正四、六、八、十二、二十面體；正八面體與正二十面體的頂點、面數剛好和正六、正十二面體互換。</li>
  <li class="${TP}">⚠️ 正方體展開圖不可有「田」字；判斷相對面：中間隔一格的兩格互為對面。</li>
  <li class="${TP}">⚠️ 容器厚度：有蓋的長、寬、高都要減 $2\\times$ 壁厚；無蓋的長、寬減 $2\\times$ 壁厚，但高只減 1 倍壁厚。</li>
  <li class="${TP}">⚠️ 1 度水 $=1$ m$^3=1000$ ℓ $=10^6$ cm$^3$；1 ℓ $=1000$ cm$^3$。換算時別漏掉單位統一（公尺、公分）。</li>
  <li class="${TP}">⚠️ 水中放入物體：物體體積 $=$ 底面積 $\\times$ 水面上升高度（物體須完全沉入且水未溢出）。</li>
  <li class="${TP}">⚠️ 同一張長方形紙捲成圓柱：以長邊為底圓周長 → 圓柱較「胖」、體積較大。</li>
  <li class="${TP}">⚠️ 水費題：累進公式 用水費 $=$ 單價 $\\times$ 度數 $-$ 累進差額；基本費不乘營業稅。84 度屬第三段，應用 $11\\times84-160=764$，講義誤用 82，正確水費為 825 元。</li>
  <li class="${TP}">⚠️ 「84 度水可裝滿幾個游泳池」要用 $84\\div2250$（不足 1 個，答 0），不是 $2250\\div84$。</li>
  <li class="${TP}">⚠️ 「剩下幾個」類題目：先找最大的整數邊長 $n$ 使 $n^3\\le$ 總數（如 $11^3=1331\\le1500<12^3$），再相減。</li>
  <li class="${TP}">⚠️ 比例縮放：半徑變 $k$ 倍 → 圓柱體積變 $k^2$ 倍；高變 $k$ 倍 → 體積變 $k$ 倍；邊長變 $k$ 倍 → 立方體積變 $k^3$ 倍。</li>
  <li class="${TP}">⚠️ 四角剪方、摺成無蓋盒：盒底邊長 $=$ 原邊長 $-2\\times$ 剪去邊長，高 $=$ 剪去邊長。</li>
</ul>`,

  lab: `
<div class="${BC}">
  <h4 class="font-bold mb-2">🧊 實驗一：立體圖形計算機</h4>
  <label class="block text-sm mb-1">選擇立體</label>
  <select id="m15-shape" class="${IN} mb-2">
    <option value="prism">角柱體</option>
    <option value="cyl">圓柱體</option>
    <option value="cone">圓錐體</option>
    <option value="pyr">角錐體</option>
  </select>
  <div class="grid grid-cols-2 gap-2 mb-2">
    <div id="m15-n-wrap"><label class="block text-sm">底面邊數 n</label><input id="m15-n" type="number" min="3" value="5" class="${IN}"></div>
    <div id="m15-a-wrap"><label class="block text-sm">底面積 A（角柱／角錐）</label><input id="m15-a" type="number" value="20" class="${IN}"></div>
    <div id="m15-r-wrap"><label class="block text-sm">半徑 r（圓柱／圓錐）</label><input id="m15-r" type="number" value="3" class="${IN}"></div>
    <div><label class="block text-sm">高 h</label><input id="m15-h" type="number" value="10" class="${IN}"></div>
  </div>
  <div id="m15-out" class="rounded-lg p-3 bg-slate-50 dark:bg-slate-900 text-sm leading-7"></div>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">📦 實驗二：剪角摺盒＋容量換算＋水位上升</h4>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <div><label class="block text-sm">紙板長 (cm)</label><input id="m15-L" type="number" value="20" class="${IN}"></div>
    <div><label class="block text-sm">紙板寬 (cm)</label><input id="m15-W" type="number" value="20" class="${IN}"></div>
    <div><label class="block text-sm">剪去邊長 x (cm)</label><input id="m15-x" type="number" step="0.5" value="4" class="${IN}"></div>
  </div>
  <div id="m15-box" class="rounded-lg p-3 bg-slate-50 dark:bg-slate-900 text-sm leading-7 mb-3"></div>
  <p class="text-sm font-semibold mb-1">放入物體後水面上升</p>
  <div class="grid grid-cols-2 gap-2 mb-2">
    <div><label class="block text-sm">水槽底面積 (cm²)</label><input id="m15-ba" type="number" value="900" class="${IN}"></div>
    <div><label class="block text-sm">物體體積 (cm³)</label><input id="m15-ov" type="number" value="1800" class="${IN}"></div>
  </div>
  <div id="m15-rise" class="rounded-lg p-3 bg-slate-50 dark:bg-slate-900 text-sm leading-7"></div>
</div>`,

  labInit(root) {
    const $ = (id) => root.querySelector('#' + id);
    const f = (v) => (Math.round(v * 1000) / 1000).toString();
    function calc1() {
      const s = $('m15-shape').value;
      const n = Math.max(3, Math.floor(+$('m15-n').value || 3));
      const A = +$('m15-a').value || 0, r = +$('m15-r').value || 0, h = +$('m15-h').value || 0;
      $('m15-n-wrap').style.display = (s === 'prism' || s === 'pyr') ? '' : 'none';
      $('m15-a-wrap').style.display = (s === 'prism' || s === 'pyr') ? '' : 'none';
      $('m15-r-wrap').style.display = (s === 'cyl' || s === 'cone') ? '' : 'none';
      let html = '';
      if (s === 'prism') {
        html = `體積 V = A × h = <b>${f(A * h)}</b><br>側面：${n} 個矩形；平面：${n + 2} 個；頂點：${2 * n} 個；邊：${3 * n} 條<br>歐拉驗算：${2 * n} − ${3 * n} + ${n + 2} = ${2 * n - 3 * n + n + 2}`;
      } else if (s === 'pyr') {
        html = `體積 V = (1/3) × A × h = <b>${f(A * h / 3)}</b><br>側面：${n} 個等腰三角形；平面：${n + 1} 個；頂點：${n + 1} 個；邊：${2 * n} 條<br>歐拉驗算：${n + 1} − ${2 * n} + ${n + 1} = ${2}`;
      } else if (s === 'cyl') {
        html = `體積 V = πr²h = <b>${f(Math.PI * r * r * h)}</b>（= ${f(r * r * h)}π）<br>底圓周長 ℓ = 2πr = ${f(2 * Math.PI * r)}<br>表面積 S = 2πr² + hℓ = <b>${f(2 * Math.PI * r * r + h * 2 * Math.PI * r)}</b>`;
      } else {
        const R = Math.sqrt(h * h + r * r);
        html = `體積 V = (1/3)πr²h = <b>${f(Math.PI * r * r * h / 3)}</b><br>斜邊（母線）R = √(h² + r²) = ${f(R)}<br>底圓周長 ℓ = 2πr = ${f(2 * Math.PI * r)}<br>表面積 S = πrR + πr² = <b>${f(Math.PI * r * R + Math.PI * r * r)}</b><br>展開扇形圓心角 = 360° × r / R = ${f(360 * r / R)}°`;
      }
      $('m15-out').innerHTML = html;
    }
    function calc2() {
      const L = +$('m15-L').value || 0, W = +$('m15-W').value || 0, x = +$('m15-x').value || 0;
      const l = L - 2 * x, w = W - 2 * x;
      let html;
      if (l <= 0 || w <= 0 || x <= 0) {
        html = '剪去的邊長不合理（底面長或寬 ≤ 0）。';
      } else {
        const v = l * w * x;
        html = `盒底：${f(l)} × ${f(w)}，高 ${f(x)}<br>容積 = <b>${f(v)}</b> cm³ = <b>${f(v / 1000)}</b> ℓ（= ${f(v / 1e6)} m³ = ${f(v / 1e6)} 度）`;
      }
      $('m15-box').innerHTML = html;
      const ba = +$('m15-ba').value || 0, ov = +$('m15-ov').value || 0;
      $('m15-rise').innerHTML = ba > 0 ? `水面上升 = 物體體積 ÷ 底面積 = ${f(ov)} ÷ ${f(ba)} = <b>${f(ov / ba)}</b> cm` : '底面積需大於 0。';
    }
    root.querySelectorAll('input,select').forEach((el) => {
      el.addEventListener('input', () => { calc1(); calc2(); });
      el.addEventListener('change', () => { calc1(); calc2(); });
    });
    calc1(); calc2();
  },

  questions: [
    // ===== 十分鐘即時練習（體積）=====
    { id: 'math15-1', src: '十分鐘即時練習（立體圖形）', q: `下圖是正方體的一個展開圖，當用它合成原來的正方體時，與甲邊重合的是哪一邊？（圖中標有甲、乙、丙、丁、戊）`, img: '',
      opts: ['乙', '丙', '丁', '戊'], ans: 2,
      exp: `沿展開圖將各面折成正方體，甲邊所在的面與相鄰面折起後，其邊會與「丁」邊接合，故選 (C)。<br>技巧：在展開圖上沿著外圍邊緣依序走，兩條邊分屬同一個頂點、相鄰面的邊便會重合。` },
    { id: 'math15-2', src: '十分鐘即時練習（立體圖形）', q: `下列有關角柱的敘述哪一個<b>不正確</b>？`, img: '',
      opts: ['有兩個全等的底面', '側面與底面垂直', '側面是等腰三角形', '邊的個數是底面邊數的 3 倍'], ans: 2,
      exp: `角柱的側面是<b>矩形</b>（直角柱），不是等腰三角形（那是角錐的側面）。<br>(A) 兩底面全等且平行 ✔；(B) 直角柱側面垂直底面 ✔；(D) 邊數 $3n$ 是底面邊數 $n$ 的 3 倍 ✔。故選 (C)。` },
    { id: 'math15-3', src: '十分鐘即時練習（立體圖形）', q: `小華畫了一個圓柱，但覺得柱高太高了，於是把柱高變為原柱高的 $\\dfrac{1}{4}$，如果使體積不變，則底圓半徑為原半徑的多少倍？`, img: '',
      opts: ['2', '$\\dfrac{1}{2}$', '4', '$\\dfrac{1}{4}$'], ans: 0,
      exp: `$V=\\pi r^2h$。高變為 $\\dfrac14h$，要使 $V$ 不變，底面積須變為 4 倍，即 $r^2$ 變 4 倍，$r$ 變 $\\sqrt4=2$ 倍。故選 (A)。` },
    { id: 'math15-4', src: '十分鐘即時練習（立體圖形）', q: `小明將一蛋糕（圓形）切成 8 等分，重新排列如圖（a 為近似的高，b 為近似的長），並用尺量出 a、b 長度，則 $b\\div a$ 最接近哪一個數？`, img: `<svg viewBox="0 0 260 90" width="260" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><circle cx="40" cy="45" r="32"/><line x1="8" y1="45" x2="72" y2="45"/><line x1="40" y1="13" x2="40" y2="77"/><line x1="17" y1="22" x2="63" y2="68"/><line x1="17" y1="68" x2="63" y2="22"/><path d="M110 70 L125 20 L140 70 L155 20 L170 70 L185 20 L200 70 L215 20 L230 70"/></g><text x="150" y="86" font-size="12" fill="currentColor">b</text><text x="100" y="48" font-size="12" fill="currentColor">a</text></svg>`,
      opts: ['2', '3', '4', '5'], ans: 1,
      exp: `圓切成很多等分後重排，近似長方形：長 $b\\approx$ 半圓周 $=\\pi r$，寬 $a\\approx r$。<br>$b\\div a\\approx\\pi r\\div r=\\pi\\approx3.14$，最接近 <b>3</b>，選 (B)。` },
    { id: 'math15-5', src: '十分鐘即時練習（立體圖形）', q: `有兩張相同的長方形厚紙板（長 80 cm、寬 20 cm），分別對長、寬捲起成圓柱體而成為兩實體圓柱（甲：以長邊為底圓周長；乙：以寬邊為底圓周長），則甲、乙兩圓柱體哪一個體積較大？`, img: '',
      opts: ['甲', '乙', '一樣大', '無解'], ans: 0,
      exp: `甲：$2\\pi r=80\\Rightarrow r=\\dfrac{40}{\\pi}$，高 20，$V=\\left(\\dfrac{40}{\\pi}\\right)^2\\pi\\times20=\\dfrac{32000}{\\pi}$ cm$^3$。<br>乙：$2\\pi r=20\\Rightarrow r=\\dfrac{10}{\\pi}$，高 80，$V=\\left(\\dfrac{10}{\\pi}\\right)^2\\pi\\times80=\\dfrac{8000}{\\pi}$ cm$^3$。<br>$\\dfrac{32000}{\\pi}>\\dfrac{8000}{\\pi}$，甲較大，選 (A)。` },

    // ===== 十分鐘即時練習（容積）=====
    { id: 'math15-6', src: '十分鐘即時練習（容積與容量）', q: `圓柱形塑膠瓶子裝了 60 c.c. 的膠水，膠水高度為 6 cm，若將此瓶子倒立（瓶嘴部分不能裝膠水），此時膠水距離頂端 4 cm，求此瓶子最多可裝膠水多少 c.c.？`, img: '',
      opts: ['90', '100', '110', '120'], ans: 1,
      exp: `圓柱部分底面積 $=60\\div6=10$ cm$^2$。倒立後水高 6 cm，水面上方空氣高 4 cm，圓柱部分總高 $6+4=10$ cm。<br>最大容量 $=10\\times10=100$ c.c.，選 (B)。` },
    { id: 'math15-7', src: '十分鐘即時練習（容積與容量）', q: `長方體容器內部長 30 公分、寬 25 公分、高 15 公分，把 9 公升的水倒入此容器裡，水深是幾公分？`, img: '',
      opts: ['12', '13', '14', '15'], ans: 0,
      exp: `9 ℓ $=9000$ cm$^3$。水深 $=9000\\div(30\\times25)=9000\\div750=12$ cm（小於容器高 15，不會溢出）。選 (A)。` },
    { id: 'math15-8', src: '十分鐘即時練習（容積與容量）', q: `自來水廠有一個底面積 300 平方公尺、高 5 公尺的蓄水池，七月颱風來時降下豪雨，七月總雨量是 2000 公厘，試問七月份此蓄水池儲存的水量總共可供應民眾幾度的水？（1 度水 $=1$ 立方公尺）`, img: '',
      opts: ['6 度', '60 度', '600 度', '6000 度'], ans: 2,
      exp: `2000 公厘 $=200$ 公分 $=2$ 公尺。<br>雨水 $=$ 雨量 $\\times$ 面積 $=2\\times300=600$ m$^3=600$ 度（蓄水池容積 $300\\times5=1500$ m$^3$，未滿）。選 (C)。` },
    { id: 'math15-9', src: '十分鐘即時練習（容積與容量）', q: `一個長 3 公尺、寬 2 公尺、高 1.2 公尺的長方體水塔，底部破了一個大洞且每分鐘漏出 24 公升的水。若水塔原本裝滿水，則幾分鐘後水會漏光？`, img: '',
      opts: ['3 分鐘', '30 分鐘', '300 分鐘', '3000 分鐘'], ans: 2,
      exp: `容積 $=3\\times2\\times1.2=7.2$ m$^3=7200$ ℓ。<br>$7200\\div24=300$ 分鐘，選 (C)。` },
    { id: 'math15-10', src: '十分鐘即時練習（容積與容量）', q: `將甲、乙、丙三種不同物體分別放入大小相同的 a、b、c 三容器中，水位高度一樣，再將物體拿出後，水位變成如圖所示，下列何者為甲、乙、丙三物體體積的關係？`, img: '',
      opts: ['甲 > 乙 > 丙', '丙 > 甲 > 乙', '丙 > 乙 > 甲', '乙 > 甲 > 丙'], ans: 3,
      exp: `容器大小相同（底面積相同），物體體積 $=$ 底面積 $\\times$ 水面「下降」高度。<br>拿出物體後水位降得越多，物體體積越大。由圖可知下降量：乙 > 甲 > 丙，故體積 乙 > 甲 > 丙，選 (D)。` },

    // ===== 基本觀念題 =====
    { id: 'math15-11', src: '基本觀念題', q: `一階梯共三層（寬 80 cm，總高 60 cm，總深 90 cm），小華的爸爸要在階梯上鋪地毯（斜線部分，即鋪過所有踏面與踢面）。請問需要面積多少平方公分的地毯？`, img: '',
      opts: ['1200', '12000', '2400', '24000'], ans: 1,
      exp: `把所有水平踏面平移合併、垂直踢面平移合併：地毯展開成寬 80 的長方形，長 $=$ 總深 $+$ 總高 $=90+60=150$。<br>面積 $=80\\times150=12000$ cm$^2$，選 (B)。` },
    { id: 'math15-12', src: '基本觀念題', q: `設長方體的體積為 48 立方公分，若其長、寬、高之比為 $1:2:3$，則此長方體的表面積為多少平方公分？`, img: '',
      opts: ['80', '84', '88', '92'], ans: 2,
      exp: `設長、寬、高為 $k,2k,3k$，$6k^3=48\\Rightarrow k^3=8\\Rightarrow k=2$，三邊為 2、4、6。<br>表面積 $=2(2\\times4+4\\times6+2\\times6)=2(8+24+12)=88$ cm$^2$，選 (C)。` },
    { id: 'math15-13', src: '基本觀念題', q: `一個五角柱有 $a$ 個頂點、$b$ 個邊，$c$ 個面，則 $a+b+c=$？`, img: '',
      opts: ['29', '30', '31', '32'], ans: 3,
      exp: `五角柱 $n=5$：頂點 $2n=10$，邊 $3n=15$，面 $n+2=7$。<br>$a+b+c=10+15+7=32$，選 (D)。（驗算：$10-15+7=2$ ✔）` },
    { id: 'math15-14', src: '基本觀念題', q: `小宇用 1500 個大小相同的實心正方體小木塊，緊密地疊成一個最大的實心正方體，請問疊完後剩下幾個小木塊？【93 基測（2）】`, img: '',
      opts: ['0', '56', '169', '500'], ans: 2,
      exp: `$11^3=1331$，$12^3=1728$，$11^3<1500<12^3$，最大正方體邊長為 11（用 1331 個）。<br>剩下 $1500-1331=169$ 個，選 (C)。` },
    { id: 'math15-15', src: '基本觀念題', q: `小華用 1 公分厚的木板做成沒有蓋的長方體水槽一個，已知從槽外量得它的長、寬、高分別為 32 公分、27 公分、19 公分，請問此水槽的容量為多少公升？`, img: '',
      opts: ['13.5', '14.5', '16.5', '17.5'], ans: 0,
      exp: `無蓋：內長 $=32-2=30$，內寬 $=27-2=25$，內高 $=19-1=18$。<br>容積 $=30\\times25\\times18=13500$ cm$^3=13.5$ ℓ，選 (A)。` },
    { id: 'math15-16', src: '基本觀念題', q: `有一個內部長 30 公分、寬 25 公分、高 15 公分的長方體容器，今把 6 公升的水倒入該容器中，則水深為多少公分？`, img: '',
      opts: ['5', '6', '7', '8'], ans: 3,
      exp: `6 ℓ $=6000$ cm$^3$。水深 $=6000\\div(30\\times25)=6000\\div750=8$ cm，選 (D)。` },
    { id: 'math15-17', src: '基本觀念題', q: `施老師將 32.4 公升的酒精溶液倒入長、寬各為 30 cm、24 cm 的長方體容器中，酒精溶液的高度剛好比容器高度的 $\\dfrac{2}{3}$ 多 5 cm，則此容器的高度為何？`, img: '',
      opts: ['45', '60', '75', '90'], ans: 1,
      exp: `32.4 ℓ $=32400$ cm$^3$，溶液高 $=32400\\div(30\\times24)=32400\\div720=45$ cm。<br>設容器高 $H$：$\\dfrac23H+5=45\\Rightarrow\\dfrac23H=40\\Rightarrow H=60$ cm，選 (B)。` },
    { id: 'math15-18', src: '基本觀念題', q: `有一圓柱體的半徑增加 6 cm 時，其體積增加 $y$ 立方公分；若高增加 6 cm 時，其體積亦增加 $y$ 立方公分，已知原高為 2 cm，則原半徑為多少公分？`, img: '',
      opts: ['6', '7', '8', '9'], ans: 0,
      exp: `設原半徑 $r$，原高 2。<br>半徑增 6：增加 $\\pi[(r+6)^2-r^2]\\times2=2\\pi(12r+36)$。<br>高增 6：增加 $\\pi r^2\\times6$。<br>兩者相等：$24r+72=6r^2\\Rightarrow r^2-4r-12=0\\Rightarrow(r-6)(r+2)=0$，$r=6$。選 (A)。` },
    { id: 'math15-19', src: '基本觀念題', q: `自來水 1 度平均為 7 元，柯南國中游泳池的長、寬、高為 75 公尺、50 公尺、2 公尺，平均 100 天換一次水（換水時將水流光，再重新注入），每天平均有 80 位學生游泳，管理費收入至少每人要多少元才夠水費的支出？（元以下四捨五入，1 度水 $=1000$ 公升）`, img: '',
      opts: ['7', '14', '21', '28'], ans: 0,
      exp: `池容積 $=75\\times50\\times2=7500$ m$^3=7500$ 度，水費 $=7500\\times7=52500$ 元（每 100 天一次）。<br>每天水費 $=52500\\div100=525$ 元，每位學生 $=525\\div80\\approx6.56\\approx7$ 元，選 (A)。` },
    { id: 'math15-20', src: '基本觀念題', q: `圖（一）：圓柱形容器橫放，內裝有 2 公分深的水，底面圓形半徑 5 公分，柱高 4 公分；將容器豎立後如圖（二），液面（$\\overline{AB}$）寬多少公分？`, img: '',
      opts: ['2.5', '5', '7.5', '10'], ans: 3,
      exp: `容器豎立後，液面是與底面平行的截面，形狀為與底面全等的圓，$\\overline{AB}$ 恰為直徑。<br>$\\overline{AB}=2\\times5=10$ 公分，選 (D)。` },

    // ===== 溫故歷屆基測試題 =====
    { id: 'math15-21', src: '溫故歷屆基測試題', q: `右圖為一柱體，其中上、下兩個 L 型底面全等，且側面皆與底面垂直（L 型由 $3\\times1$、$4\\times1$、$1\\times1$ 三部分組成，柱高 15）。根據圖中的數據，求此柱體的體積為何？【94 基測（2）】`, img: '',
      opts: ['120', '135', '150', '300'], ans: 0,
      exp: `體積 $=$ 底面積 $\\times$ 高。L 型面積 $=3\\times1+4\\times1+1\\times1=8$。<br>$V=8\\times15=120$，選 (A)。` },
    { id: 'math15-22', src: '溫故歷屆基測試題', q: `阿俊拼裝完成了直角柱形的燈架。他共用了 9 支鋼管，其中 30 公分長的有 4 支，40 公分長的有 3 支，50 公分長的有 2 支。則此燈架的三角形底面三邊長分別為多少？【91 基測（1）】`, img: '',
      opts: ['30 公分、30 公分、50 公分', '30 公分、30 公分、40 公分', '30 公分、40 公分、50 公分', '40 公分、40 公分、50 公分'], ans: 0,
      exp: `三角柱有上、下兩個全等三角形（各 3 邊，共 6 支）和 3 條高（3 支）。<br>40 公分的有 3 支，必為 3 條高；剩下 30 公分 4 支、50 公分 2 支組成兩個全等三角形，每個三角形邊長為 30、30、50。選 (A)。` },
    { id: 'math15-23', src: '溫故歷屆基測試題', q: `圖（一）是由白色紙板拼成的立體圖形（正方形底座加上三角形屋頂的五角錐／屋形），將此立體圖形中的兩面塗上顏色，如圖（二）所示。下列四個圖形中哪一個是圖（二）的展開圖？【92 基測（1）】`, img: '',
      opts: ['(A)', '(B)', '(C)', '(D)'], ans: 0,
      exp: `圖（二）中兩個有顏色的面有公共交點（相鄰），所以展開圖中兩色塊必須相鄰或可共點，(B)、(D) 不可能。<br>再依展開方向，有顏色的三角形應在有顏色的正方形的右邊，所以正確的是 (A)。` },
    { id: 'math15-24', src: '溫故歷屆基測試題', q: `下列各圖皆由相同大小的正方形所構成，請問下列哪一個選項是正方體的展開圖？【90 基測（2）】`, img: '',
      opts: ['(A)', '(B)', '(C)', '(D)'], ans: 2,
      exp: `逐一檢查：展開圖必須恰有 6 格，不可有「田」字，且折起時不可有兩格重疊。(A)、(B)、(D) 折起後會有面重疊或缺面，只有 (C) 能折成正方體，選 (C)。<br>（可用「相對面中間隔一格」的方法逐一確認。）` },
    { id: 'math15-25', src: '溫故歷屆基測試題', q: `有一個體積為 512 立方公分的正方體，求此正方體的表面積為多少平方公分？【93 基測（1）】`, img: '',
      opts: ['114', '192', '256', '384'], ans: 3,
      exp: `邊長 $=\\sqrt[3]{512}=8$ cm。表面積 $=6\\times8^2=6\\times64=384$ cm$^2$，選 (D)。` },

    // ===== 模擬學力基測試題 =====
    { id: 'math15-26', src: '模擬學力基測試題', q: `長 40 公尺、寬 20 公尺的游泳池，若每分鐘注水 2000 公升，則需幾個小時才能使水深增加 60 公分？`, img: '',
      opts: ['3 小時 50 分鐘', '3 小時 55 分鐘', '4 小時', '4 小時 5 分鐘'], ans: 2,
      exp: `40 m $=4000$ cm，20 m $=2000$ cm。總需水量 $=4000\\times2000\\times60=480000000$ cm$^3$。<br>2000 ℓ $=2000000$ cm$^3$，每分鐘注入此量。<br>需 $480000000\\div2000000=240$ 分鐘 $=4$ 小時，選 (C)。` },
    { id: 'math15-27', src: '模擬學力基測試題', q: `遊樂區興建一座游泳池，內部的長、寬各為 80 公尺、30 公尺，兒童戲水區水深 1.2 公尺，長度為 20 公尺，成人游泳區水深 2 公尺，長度為 45 公尺，兩區之間以斜坡銜接，則游泳池的容積為多少立方公尺？`, img: '',
      opts: ['4040', '4140', '4240', '4340'], ans: 1,
      exp: `先算深 2 公尺的長方體：$30\\times80\\times2=4800$ m$^3$。<br>側面（長度方向）要扣掉的梯形面積 $=[20+(80-45)]\\times(2-1.2)\\div2=55\\times0.8\\div2=22$ m$^2$。<br>以此梯形為底的四角柱體積 $=22\\times30=660$ m$^3$。<br>容積 $=4800-660=4140$ m$^3$，選 (B)。` },
    { id: 'math15-28', src: '模擬學力基測試題', q: `將長 60 cm、寬 45 cm 的鋁片，四個角落都剪掉一邊長 10 cm 的正方形，然後沿虛線摺起成一長方體容器，此容器的容積是多少公升？`, img: '',
      opts: ['10', '100', '1000', '10000'], ans: 0,
      exp: `盒底長 $=60-2\\times10=40$，寬 $=45-2\\times10=25$，高 $=10$。<br>容積 $=40\\times25\\times10=10000$ cm$^3=10$ ℓ，選 (A)。` },
    { id: 'math15-29', src: '模擬學力基測試題', q: `右圖是圓錐的展開圖，扇形的半徑為 8 公分，圓心角為 $90^\\circ$，底面圓形的半徑 2 公分，求這個圓錐的表面積為多少平方公分？`, img: `<svg viewBox="0 0 220 130" width="220" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><path d="M20 20 L20 100 A80 80 0 0 0 100 20 Z" transform="translate(0,0) scale(0.9)"/><circle cx="160" cy="85" r="22"/></g><text x="30" y="70" font-size="12" fill="currentColor">8</text><text x="145" y="120" font-size="12" fill="currentColor">2 cm</text><text x="40" y="35" font-size="12" fill="currentColor">90°</text></svg>`,
      opts: ['$12\\pi$', '$16\\pi$', '$20\\pi$', '$22\\pi$'], ans: 2,
      exp: `側面積 $=$ 扇形面積 $=\\dfrac{90^\\circ}{360^\\circ}\\times\\pi\\times8^2=16\\pi$（或 $\\pi rR=\\pi\\times2\\times8=16\\pi$）。<br>底面積 $=\\pi\\times2^2=4\\pi$。<br>表面積 $=16\\pi+4\\pi=20\\pi$ cm$^2$，選 (C)。` },
    { id: 'math15-30', src: '模擬學力基測試題', q: `如圖所示，共若干個正立方體積木所堆成，若小積木每邊長 1 公分，問圖形的全部表面積為多少平方公分？`, img: '',
      opts: ['50', '62', '70', '72'], ans: 2,
      exp: `用「投影法」：從上、下、前、後、左、右六個方向看，每一方向看到的面積（外露面數）分別相加。<br>上與下的外露面積相同，前與後相同，左與右相同；本圖三組對面合計為 $2\\times(a+b+c)$，依圖計得總表面積 $=70$ cm$^2$，選 (C)。<br>（提醒：凹進去的內側面也要算入表面積。）` },

    // ===== 進階練習題 =====
    { id: 'math15-31', src: '進階練習題', q: `右圖是一個正 20 面體之視圖，請據以觀察其邊數與頂點數的和為多少？`, img: '',
      opts: ['32', '42', '52', '62'], ans: 1,
      exp: `正二十面體：面 20、邊 30、頂點 12。歐拉驗算 $12-30+20=2$ ✔。<br>邊數＋頂點數 $=30+12=42$，選 (B)。<br>（邊數 $=20\\times3\\div2=30$，每條邊被 2 個面共用。）` },
    { id: 'math15-32', src: '進階練習題', q: `有一個正立方體盒子，在各面上分別以 1～6 的數字標示不同的顏色，其展開圖如右圖（1 在上；2、3 在同一排；6、4 在同一排；5 在最下，其中 1、2、4、5 垂直成一行，3 在 2 右側，6 在 4 左側）。請問下面哪一個才是正確的立方體盒子？`, img: `<svg viewBox="0 0 140 150" width="140" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><rect x="50" y="5" width="30" height="30"/><rect x="50" y="35" width="30" height="30"/><rect x="80" y="35" width="30" height="30"/><rect x="20" y="65" width="30" height="30"/><rect x="50" y="65" width="30" height="30"/><rect x="50" y="95" width="30" height="30"/></g><g font-size="13" fill="currentColor" text-anchor="middle"><text x="65" y="25">1</text><text x="65" y="55">2</text><text x="95" y="55">3</text><text x="35" y="85">6</text><text x="65" y="85">4</text><text x="65" y="115">5</text></svg>`,
      opts: ['看到 4、1、2 三面', '看到 1、2、5 三面', '看到 1、3、5 三面', '看到 6、4、1 三面'], ans: 2,
      exp: `由展開圖，相對面（中間隔一格）：$1\\leftrightarrow4$、$2\\leftrightarrow5$、$3\\leftrightarrow6$。<br>同一個頂點看到的三面，兩兩不能是相對面。<br>(A) 4 與 1 相對 ✘；(B) 2 與 5 相對 ✘；(D) 4 與 1 相對 ✘；(C) 1、3、5 兩兩不相對 ✔。選 (C)。` },
    { id: 'math15-33', src: '進階練習題', q: `下列何者為右圖（有斜線塗色的立體圖形）之展開圖？`, img: '',
      opts: ['(A)', '(B)', '(C)', '(D)'], ans: 1,
      exp: `把塗色的三角形面依相鄰關係還原：塗色面彼此共邊或共點的位置，在展開圖中必須保持相同的相鄰關係與方向。逐一比對 (A)～(D)，只有 (B) 的塗色位置與方向吻合，選 (B)。` },
    { id: 'math15-34', src: '進階練習題', q: `右圖表示一正方體之展開圖（頂點標有 A～N 等字母），若將此展開圖折回一正方體時，則 $\\overline{BC}$ 邊與何邊接合？`, img: '',
      opts: ['$\\overline{ML}$', '$\\overline{LK}$', '$\\overline{JI}$', '$\\overline{FG}$'], ans: 2,
      exp: `沿展開圖外圍邊緣逐段折起：$\\overline{BC}$ 所在的面折成側面後，其邊與最右端面上的 $\\overline{JI}$ 邊重合（折成正方體後 B 與 J、C 與 I 重合）。選 (C)。` },
    { id: 'math15-35', src: '進階練習題', q: `將一個正四面體的四個面上的各邊中點用線段連接，可得一個正八面體。令原四面體 ABCD 的體積為 $a$，新正八面體的體積為 $b$，則 $\\dfrac{b}{a}=$？`, img: '',
      opts: ['$\\dfrac{3}{4}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$', '$\\dfrac{3}{8}$'], ans: 1,
      exp: `連接各邊中點後，在四個頂點處各切下一個小正四面體，邊長是原來的 $\\dfrac12$，體積是原來的 $\\left(\\dfrac12\\right)^3=\\dfrac18$，即每個為 $\\dfrac18a$。<br>$b=a-4\\times\\dfrac18a=\\dfrac12a$，所以 $\\dfrac ba=\\dfrac12$，選 (B)。` }
  ]
};
