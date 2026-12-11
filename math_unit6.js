// Unit 6 二元一次聯立方程式 — 數學學習網站資料檔
// 註：原講義部分題目/解答與題幹不一致，已於 exp 內標註（math6-8、19、21、25、42、53 及筆記中的練習更正）。
window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

function Q(n, src, q, opts, ans, exp, img) {
  return { id: 'math6-' + n, src: src, q: q, img: img || '', opts: opts, ans: ans, exp: exp };
}

window.MATH_DATA.math6 = {
  title: 'Unit 6 二元一次聯立方程式',

  /* ===================== 筆記 ===================== */
  notes: `
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">🎯 能力指標</h3>
  <ul class="list-disc pl-5 space-y-1">
    <li>（A-4-2）能解決從生活情境問題中列出的二元一次聯立方程式。</li>
    <li>（A-4-4）能利用一次式解決生活情境中的問題。</li>
    <li>（A-4-10）能認識、欣賞生活中或其他學科領域常用的公式。</li>
    <li>（A-4-12）觀察生活週遭或其他學科領域中的數學，認識數學的用途，與數學思維的特性。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力一：二元一次方程式的列式</h3>
  <h4 class="font-bold mt-2">一、二元一次方程式</h4>
  <p>當 $a、b、c$ 為已知數，且 $ab\\neq 0$，則 $ax+by+c=0$。亦即當一個等式含有 <span class="cloze">兩個未知數（變數）</span>，而且它們的次數皆為 <span class="cloze">一次</span>，稱為二元一次方程式。</p>
  <h4 class="font-bold mt-3">二、二元一次方程式的解</h4>
  <ol class="list-decimal pl-5 space-y-1">
    <li>一個二元一次方程式 $ax+by+c=0$ 有 <span class="cloze">無限多組解</span>。</li>
    <li>若限制 $x、y$ 的範圍，則有三種可能：<span class="cloze">無限多組解</span>、<span class="cloze">有限多組解</span>、<span class="cloze">無解</span>。</li>
  </ol>
  <p class="mt-2">例：二元一次方程式 $x+2y=8$，當 $x、y$ 有下列情形時：</p>
  <table class="w-full text-sm border-collapse mt-1">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">限制條件</th><th class="border p-1">解的情況</th></tr>
    <tr><td class="border p-1">$y&gt;3$</td><td class="border p-1"><span class="cloze">無限多組解</span></td></tr>
    <tr><td class="border p-1">$x、y$ 皆為正整數</td><td class="border p-1">僅有三組解：$(6,1)、(4,2)、(2,3)$</td></tr>
    <tr><td class="border p-1">$x、y$ 皆為正整數且 $y&gt;3$</td><td class="border p-1"><span class="cloze">無解</span></td></tr>
  </table>
  <h4 class="font-bold mt-3">三、二元一次方程式的圖形</h4>
  <ul class="list-disc pl-5 space-y-1">
    <li>二元一次方程式又名為 <span class="cloze">線性方程式</span>，其圖形在平面座標上為一 <span class="cloze">直線</span>。</li>
    <li>二元一次方程式的每一組解，即為直線上的一個 <span class="cloze">點</span>。</li>
  </ul>
  <svg viewBox="0 0 160 130" class="w-40 h-32 mt-2" xmlns="http://www.w3.org/2000/svg">
    <line x1="10" y1="100" x2="150" y2="100" stroke="currentColor"/><line x1="30" y1="120" x2="30" y2="10" stroke="currentColor"/>
    <line x1="30" y1="20" x2="140" y2="110" stroke="#2563eb" stroke-width="2"/>
    <text x="140" y="95" font-size="10" fill="currentColor">x</text><text x="34" y="14" font-size="10" fill="currentColor">y</text>
    <text x="70" y="40" font-size="10" fill="#2563eb">x+2y=8</text>
  </svg>
</div>

<div class="${BC}">
  <h4 class="font-bold">【列式與化簡】講解一</h4>
  <ol class="list-decimal pl-5 space-y-2">
    <li>1 年 28 班共 29 人，男生 $x$ 人，女生 $y$ 人；男生平均 70 分，女生平均 65 分，全班平均：<br>$\\text{平均}=\\dfrac{\\text{總分}}{\\text{總人數}}=\\dfrac{70x+65y}{29}$</li>
    <li>華氏 $=\\frac{9}{5}\\times$ 攝氏 $+32$，且華氏比攝氏多 28 度（攝氏 $x$ 度、華氏 $y$ 度）：<br>$$\\begin{cases}y=\\frac{9}{5}x+32\\\\y=x+28\\end{cases}$$</li>
    <li>化簡：<br>
      (1) $4(-x+y)-2(2x-y)=-4x+4y-4x+2y=-8x+6y$<br>
      (2) $7(3x+2y)-3(7x+y)=21x+14y-21x-3y=11y$<br>
      (3) $5(x-2y+3)-3(x-3y)=5x-10y+15-3x+9y=2x-y+15$</li>
  </ol>
  <h4 class="font-bold mt-3">練習一</h4>
  <ol class="list-decimal pl-5 space-y-2">
    <li>嘉昌買 3 罐優酪乳＋3 個麵包付 27 元；幼軍買 5 罐優酪乳＋2 個麵包付 30 元（優酪乳 $x$ 元、麵包 $y$ 元）：<br>$$\\begin{cases}3x+3y=27\\\\5x+2y=30\\end{cases}$$</li>
    <li>容韓原有 $x$ 元，先用去 $y$ 元，剩餘為用去的 3 倍；又用去 20 元後，所餘為原有的 $\\frac12$：<br>$$\\begin{cases}x-y=3y\\\\x-y-20=\\frac{1}{2}x\\end{cases}$$</li>
    <li>化簡：<br>
      (1) $\\frac{3}{12}(2x-3y-4)-\\frac{2}{45}(5x-y-18)=\\frac12x-\\frac34y-1-\\frac29x+\\frac{2}{45}y+\\frac45=\\frac{5}{18}x-\\frac{127}{180}y-\\frac15$ <span class="text-xs">（原講義答案符號有誤，已更正）</span><br>
      (2) $3(\\frac49x-\\frac5{18}y-4)-0.4(x-3y+1)=\\frac{14}{15}x+\\frac{11}{30}y-\\frac{62}{5}$<br>
      (3) $0.2(3x+2y-14)-0.6(x-2y+8)=1.6y-7.6$</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力二：代入消去法與加減消去法</h3>
  <h4 class="font-bold">一、二元一次聯立方程式</h4>
  <p>兩個並列的二元一次方程式稱為 <span class="cloze">二元一次聯立方程式（方程組）</span>，標準式：</p>
  <p>$$\\begin{cases}a_1x+b_1y=c_1 & (a_1^2+b_1^2\\neq0)\\\\a_2x+b_2y=c_2 & (a_2^2+b_2^2\\neq0)\\end{cases}$$</p>
  <h4 class="font-bold mt-2">二、代入消去法</h4>
  <p>由任一式化簡成 $y=ax+b$ 或 $x=ay+b$，再 <span class="cloze">代入另一式</span> 消去 $y$ 或 $x$，即可解出。</p>
  <h4 class="font-bold mt-2">三、加減消去法</h4>
  <p>將兩式乘以適當倍數後 <span class="cloze">相加或相減</span>，消去某一未知數，解出另一未知數。</p>
  <h4 class="font-bold mt-2">四、解的判別法</h4>
  <table class="w-full text-sm border-collapse">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">條件</th><th class="border p-1">解</th><th class="border p-1">兩直線</th></tr>
    <tr><td class="border p-1">$\\dfrac{a_1}{a_2}\\neq\\dfrac{b_1}{b_2}$</td><td class="border p-1"><span class="cloze">恰有一組解</span></td><td class="border p-1"><span class="cloze">交於一點</span></td></tr>
    <tr><td class="border p-1">$\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}=\\dfrac{c_1}{c_2}$</td><td class="border p-1"><span class="cloze">無限多組解</span></td><td class="border p-1"><span class="cloze">重合</span></td></tr>
    <tr><td class="border p-1">$\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}\\neq\\dfrac{c_1}{c_2}$</td><td class="border p-1"><span class="cloze">無解</span></td><td class="border p-1"><span class="cloze">平行</span></td></tr>
  </table>
  <div class="flex gap-4 mt-2 flex-wrap">
    <svg viewBox="0 0 120 100" class="w-28 h-24" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="98" fill="none" stroke="currentColor" opacity=".3"/><line x1="10" y1="85" x2="110" y2="15" stroke="#2563eb" stroke-width="2"/><line x1="10" y1="20" x2="110" y2="80" stroke="#dc2626" stroke-width="2"/><circle cx="60" cy="50" r="4" fill="currentColor"/><text x="25" y="96" font-size="9" fill="currentColor">交於一點</text></svg>
    <svg viewBox="0 0 120 100" class="w-28 h-24" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="98" fill="none" stroke="currentColor" opacity=".3"/><line x1="10" y1="80" x2="110" y2="20" stroke="#2563eb" stroke-width="4"/><line x1="10" y1="80" x2="110" y2="20" stroke="#dc2626" stroke-width="1.5"/><text x="35" y="96" font-size="9" fill="currentColor">重合</text></svg>
    <svg viewBox="0 0 120 100" class="w-28 h-24" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="98" fill="none" stroke="currentColor" opacity=".3"/><line x1="10" y1="70" x2="110" y2="20" stroke="#2563eb" stroke-width="2"/><line x1="10" y1="90" x2="110" y2="40" stroke="#dc2626" stroke-width="2"/><text x="35" y="97" font-size="9" fill="currentColor">平行（無解）</text></svg>
  </div>
  <h4 class="font-bold mt-3">五、特殊型聯立方程式</h4>
  <ul class="list-disc pl-5 space-y-2">
    <li>$A=B=C$ 型：拆成 $$\\begin{cases}A=B\\\\B=C\\end{cases}$$</li>
    <li>$|A|+|B|=0$ 或 $A^2+B^2=0$ 型：<span class="cloze">$A=0$ 且 $B=0$</span>（非負數相加為 0，各項皆為 0）。</li>
    <li>係數較大型：先「相加」再「相減」，使係數變小。例：$$\\begin{cases}63x+37y=263 &(1)\\\\37x+63y=237 &(2)\\end{cases}$$ $(1)+(2)$：$100x+100y=500\\Rightarrow x+y=5$；$(1)-(2)$：$26x-26y=26\\Rightarrow x-y=1$，得 $x=3,y=2$。</li>
  </ul>
</div>

<div class="${BC}">
  <h4 class="font-bold">【代入消去法】講解一</h4>
  <p>(1) $\\begin{cases}3x-y=6\\\\y=-2x+4\\end{cases}$：把 $y=-2x+4$ 代入：$3x-(-2x+4)=6\\Rightarrow5x=10\\Rightarrow x=2,\\ y=0$。</p>
  <p>(2) $\\begin{cases}x=5y+2\\\\3x-2y=32\\end{cases}$：$3(5y+2)-2y=32\\Rightarrow13y=26\\Rightarrow y=2,\\ x=12$。</p>
  <h4 class="font-bold mt-2">練習一</h4>
  <p>(1) $\\begin{cases}0.3x-y=0.6\\\\y=-0.2x+0.4\\end{cases}$：$0.3x-(-0.2x+0.4)=0.6\\Rightarrow0.5x=1\\Rightarrow x=2,\\ y=0$。<span class="text-xs">（原講義答案 $x=0.4,y=0.32$ 有誤，已更正；驗算：$0.6-0=0.6$ ✓）</span></p>
  <p>(2) $\\begin{cases}\\frac12x+7y=1\\\\2x-y+\\frac17=0\\end{cases}$：由 (2) $y=2x+\\frac17$，代入 (1)：$\\frac12x+14x+1=1\\Rightarrow x=0,\\ y=\\frac17$。</p>
  <h4 class="font-bold mt-3">【加減消去法】講解二</h4>
  <p>(1) $\\begin{cases}5x+7y=29\\\\8x-7y=10\\end{cases}$：兩式相加 $13x=39\\Rightarrow x=3,\\ y=2$。</p>
  <p>(2) $\\begin{cases}4x+3y=1\\\\-4x+5y=7\\end{cases}$：兩式相加 $8y=8\\Rightarrow y=1,\\ x=-\\frac12$。</p>
  <h4 class="font-bold mt-2">練習二</h4>
  <p>(1) 若 $\\begin{cases}x-2y=-5\\\\2x-y=-1\\end{cases}$ 與 $\\begin{cases}ax+by=9\\\\2ax-by=0\\end{cases}$ 有相同的解，求 $a+b$：<br>先解第一組：$y=2x+1$，$x-2(2x+1)=-5\\Rightarrow x=1,\\ y=3$。代入第二組：$a+3b=9$、$2a-3b=0$，相加 $3a=9\\Rightarrow a=3,\\ b=2$，$a+b=5$。<span class="text-xs">（原講義詳解與題幹係數不一致，答案 9 有誤，已依題幹更正）</span></p>
  <p>(2) 若 $(2x-5y+2)^2+|6x+3y-3|=0$，求 $4x+2y$：<br>$\\begin{cases}2x-5y=-2\\\\6x+3y=3\\end{cases}$，(1)×3：$6x-15y=-6$，與 (2) 相減得 $18y=9\\Rightarrow y=\\frac12,\\ x=\\frac14$，$4x+2y=1+1=2$。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力三：二元一次聯立方程式的應用</h3>
  <h4 class="font-bold">一、解應用問題的流程</h4>
  <svg viewBox="0 0 520 60" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
    <g font-size="12" fill="currentColor" text-anchor="middle">
      <rect x="2" y="10" width="105" height="40" rx="6" fill="none" stroke="currentColor"/><text x="55" y="27">看清題意</text><text x="55" y="43">設 x、y</text>
      <rect x="140" y="10" width="105" height="40" rx="6" fill="none" stroke="currentColor"/><text x="192" y="27">找條件式</text><text x="192" y="43">列方程式</text>
      <rect x="278" y="10" width="105" height="40" rx="6" fill="none" stroke="currentColor"/><text x="330" y="35">解方程式</text>
      <rect x="415" y="10" width="105" height="40" rx="6" fill="none" stroke="currentColor"/><text x="467" y="35">驗算、作答</text>
      <path d="M107 30h33M245 30h33M383 30h32" stroke="currentColor"/>
    </g>
  </svg>
  <h4 class="font-bold mt-3">二、各種應用問題的型態</h4>
  <table class="w-full text-sm border-collapse">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">類型</th><th class="border p-1">公式</th></tr>
    <tr><td class="border p-1">賺賠</td><td class="border p-1">售價 $=$ <span class="cloze">成本×折扣</span>；賺（賠）$=$ 售價 $-$ 成本 $=$ 利潤；賺率 $=\\dfrac{\\text{利潤}}{\\text{成本}}\\times100\\%$</td></tr>
    <tr><td class="border p-1">速度</td><td class="border p-1">$s=v\\times t$（<span class="cloze">距離＝速度×時間</span>）；平均速度 $=\\dfrac{\\text{總路程}}{\\text{總時間}}$<br>單位：km／km/hr／hr；m／m/min／min；m／m/s／s</td></tr>
    <tr><td class="border p-1">水流</td><td class="border p-1">順流速度 $=$ <span class="cloze">船速＋水速</span>；逆流速度 $=$ <span class="cloze">船速－水速</span></td></tr>
    <tr><td class="border p-1">工作</td><td class="border p-1">甲獨做 $x$ 天、乙獨做 $y$ 天：甲一天做 $\\frac1x$，乙一天做 $\\frac1y$；合作一天做 $\\frac1x+\\frac1y$；合作需 $\\dfrac{1}{\\frac1x+\\frac1y}=\\dfrac{xy}{x+y}$ 天</td></tr>
    <tr><td class="border p-1">濃度</td><td class="border p-1">濃度 $=\\dfrac{\\text{溶質}}{\\text{溶液}}\\times100\\%$，溶液 $=$ 溶質＋溶劑</td></tr>
    <tr><td class="border p-1">利率</td><td class="border p-1">單利：本利和 $=$ 本金 $\\times(1+\\text{利率}\\times\\text{期數})$；複利：本利和 $=$ 本金 $\\times(1+\\text{利率})^{\\text{期數}}$；本利和 $=$ 本金＋利息</td></tr>
  </table>
</div>

<div class="${BC}">
  <h4 class="font-bold">【算人數】講解一</h4>
  <p>3 年 5 班共 50 人，全班平均 80 分，男生平均 75 分，女生平均 85 分。設男生 $x$ 人、女生 $y$ 人：$$\\begin{cases}x+y=50\\\\75x+85y=4000\\end{cases}\\Rightarrow x=25,\\ y=25$$</p>
  <p class="mt-1"><b>練習一</b>：男生眼中（扣掉自己）男生比女生的 2 倍多 6 人；女生眼中男生是（扣掉自己的）女生的 3 倍：$$\\begin{cases}x-1=2y+6\\\\x=3(y-1)\\end{cases}\\Rightarrow x=27,\\ y=10$$ 全班共 37 人。</p>
  <h4 class="font-bold mt-3">【速度】講解二</h4>
  <p>路跑 10 公里，小奇速度是小鼎的 2 倍，且早 30 分鐘（0.5 小時）到。設小奇時速 $x$、小鼎時速 $y$（用 $t=\\frac sv$）：$$\\begin{cases}x=2y\\\\\\frac{10}{y}-\\frac{10}{x}=0.5\\end{cases}\\Rightarrow x=20,\\ y=10$$</p>
  <p class="mt-1"><b>練習二</b>：基隆河 20 公里，順流 2 小時、逆流 5 小時。設船速 $x$、水速 $y$：$$\\begin{cases}(x+y)\\cdot2=20\\\\(x-y)\\cdot5=20\\end{cases}\\Rightarrow x=7,\\ y=3$$</p>
  <h4 class="font-bold mt-3">【分配】講解三</h4>
  <p>40 個果凍和巧克力共花 175 元，果凍 2 個 15 元、巧克力 3 個 10 元：$$\\begin{cases}x+y=40\\\\\\frac{15}{2}x+\\frac{10}{3}y=175\\end{cases}\\Rightarrow\\begin{cases}x+y=40\\\\9x+4y=210\\end{cases}$$ (1)×4 與 (2) 相減：$5x=50$，買了 <span class="cloze">10</span> 個果凍。</p>
  <p class="mt-1"><b>練習三</b>：整瓶可樂連瓶 1850 公克，喝掉 $\\frac13$ 後剩 1250 公克。設瓶重 $x$、可樂重 $y$：$$\\begin{cases}x+y=1850\\\\x+\\frac23y=1250\\end{cases}\\Rightarrow x=50,\\ y=1800$$ 可樂重 1800 公克。</p>
</div>
`,

  /* ===================== 易錯提醒 ===================== */
  traps: `
<ul class="space-y-2">
  <li class="${TP}">⚠️ 二元一次方程式的「二元」是兩個未知數、「一次」是每個未知數次數都是 1；$xy$ 這樣的乘積項是二次，不是二元一次。</li>
  <li class="${TP}">⚠️ 一個二元一次方程式有無限多組解；題目若限制「正整數」，才會變成有限組解甚至無解，列舉時別漏、也別多。</li>
  <li class="${TP}">⚠️ 判別解的個數要比 $\\frac{a_1}{a_2},\\frac{b_1}{b_2},\\frac{c_1}{c_2}$：前兩個相等、第三個不等 → 平行無解；三個全等 → 重合無限多解。</li>
  <li class="${TP}">⚠️ 加減消去前，要先把兩式都整理成 $ax+by=c$ 的形式，並把分數、小數先去分母（同乘公倍數）。</li>
  <li class="${TP}">⚠️ 相減時，括號裡的每一項都要變號；最容易漏掉常數項的符號。</li>
  <li class="${TP}">⚠️ 看到 $(\\cdots)^2+(\\cdots)^2=0$ 或 $|\\cdots|+|\\cdots|=0$，要想到「每一項都等於 0」，直接拆成聯立方程式。</li>
  <li class="${TP}">⚠️ 係數很大（如 63、37 與 37、63）的題目，不要硬消去，先「相加、相減」得到 $x+y$ 與 $x-y$。</li>
  <li class="${TP}">⚠️ 解出一個未知數後，要代回「較簡單」的方程式求另一個，最後兩式都驗算一次。</li>
  <li class="${TP}">⚠️ 應用題先寫清楚「設」什麼、單位是什麼：30 分鐘要換成 0.5 小時；公尺、公里不可混用。</li>
  <li class="${TP}">⚠️ 順流速度 $=$ 船速＋水速，逆流速度 $=$ 船速－水速；兩次航程距離相同時，各列一條 $s=v\\times t$。</li>
  <li class="${TP}">⚠️ 工作問題用「每單位時間的工作量」（倒數）列式，全部工作量視為 1；不能直接把天數相加。</li>
  <li class="${TP}">⚠️ 賺賠問題中「賺 20%」與「賠 20%」的成本基準不同，不能互相抵銷：各自用 成本×(1±20%)＝售價 求成本（賣兩組各 30000 元時反而賠 2500 元）。</li>
  <li class="${TP}">⚠️ 「增加 50%」是乘 1.5、「減少 25%」是乘 0.75，不是加減 50、25。</li>
  <li class="${TP}">⚠️ 「看錯某個係數」的題目：先用沒看錯的那一式與看錯後得到的解求出另一個未知數，再代回被看錯的式子反推。</li>
  <li class="${TP}">⚠️ 兩位數問題：十位數字 $x$、個位數字 $y$，數值是 $10x+y$（不是 $xy$）；對調後是 $10y+x$。</li>
  <li class="${TP}">⚠️ 「從某人眼中看」的人數題，要扣掉自己：男生眼中的男生人數是 $x-1$。</li>
  <li class="${TP}">⚠️ 整數解題：把式子整理成 $(x-a)(y-b)=k$ 或 $x=\\text{常數}+\\frac{k}{y+b}$，再找 $k$ 的因數。</li>
</ul>
`,

  /* ===================== 互動實驗室 ===================== */
  lab: `
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">🧮 二元一次聯立方程式解算機＋圖形</h3>
  <p class="text-sm mb-2">輸入 $a_1x+b_1y=c_1$、$a_2x+b_2y=c_2$ 的係數，即時判斷解的情形並畫出兩條直線。</p>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <label class="text-sm">a₁<input id="m6-a1" type="number" step="any" value="3" class="${IN}"></label>
    <label class="text-sm">b₁<input id="m6-b1" type="number" step="any" value="-1" class="${IN}"></label>
    <label class="text-sm">c₁<input id="m6-c1" type="number" step="any" value="6" class="${IN}"></label>
    <label class="text-sm">a₂<input id="m6-a2" type="number" step="any" value="2" class="${IN}"></label>
    <label class="text-sm">b₂<input id="m6-b2" type="number" step="any" value="1" class="${IN}"></label>
    <label class="text-sm">c₂<input id="m6-c2" type="number" step="any" value="4" class="${IN}"></label>
  </div>
  <div id="m6-out" class="rounded-lg p-3 bg-slate-100 dark:bg-slate-700 text-sm mb-2"></div>
  <div id="m6-graph" class="flex justify-center"></div>
  <p class="text-xs mt-1"><span style="color:#2563eb">■ 第一式</span>　<span style="color:#dc2626">■ 第二式</span>（座標範圍 −10～10）</p>
</div>
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">🔢 整數解列舉器（ax＋by＝c）</h3>
  <div class="grid grid-cols-4 gap-2 mb-2">
    <label class="text-sm">a<input id="m6-p" type="number" step="1" value="1" class="${IN}"></label>
    <label class="text-sm">b<input id="m6-q" type="number" step="1" value="2" class="${IN}"></label>
    <label class="text-sm">c<input id="m6-r" type="number" step="1" value="8" class="${IN}"></label>
    <label class="text-sm">範圍
      <select id="m6-mode" class="${IN}">
        <option value="pos">正整數</option>
        <option value="nonneg">非負整數</option>
        <option value="all">整數(−50~50)</option>
      </select>
    </label>
  </div>
  <div id="m6-list" class="rounded-lg p-3 bg-slate-100 dark:bg-slate-700 text-sm"></div>
</div>
`,

  labInit(root) {
    var $ = function (s) { return root.querySelector(s); };
    function fmt(v) {
      if (!isFinite(v)) return '—';
      if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
      for (var d = 2; d <= 100; d++) {
        var n = v * d;
        if (Math.abs(n - Math.round(n)) < 1e-9) return Math.round(n) + '/' + d;
      }
      return v.toFixed(4);
    }
    function num(id) { var v = parseFloat($(id).value); return isNaN(v) ? 0 : v; }

    function runSolver() {
      var a1 = num('#m6-a1'), b1 = num('#m6-b1'), c1 = num('#m6-c1');
      var a2 = num('#m6-a2'), b2 = num('#m6-b2'), c2 = num('#m6-c2');
      var out = $('#m6-out'), g = $('#m6-graph');
      var eps = 1e-12, msg = '';
      var D = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1;
      var sol = null;
      if ((Math.abs(a1) < eps && Math.abs(b1) < eps) || (Math.abs(a2) < eps && Math.abs(b2) < eps)) {
        msg = '⚠️ 有一個方程式的 x、y 係數皆為 0，不是二元一次方程式。';
      } else if (Math.abs(D) > eps) {
        var x = Dx / D, y = Dy / D;
        sol = [x, y];
        msg = '✅ 恰有一組解（兩直線交於一點）：x = <b>' + fmt(x) + '</b>，y = <b>' + fmt(y) + '</b><br>驗算：' +
          fmt(a1 * x + b1 * y) + ' = ' + fmt(c1) + '，' + fmt(a2 * x + b2 * y) + ' = ' + fmt(c2);
      } else if (Math.abs(Dx) < eps && Math.abs(Dy) < eps) {
        msg = '♾️ 有無限多組解（兩直線重合）：$\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$'.replace(/\$.*\$/, 'a₁/a₂ = b₁/b₂ = c₁/c₂');
      } else {
        msg = '🚫 無解（兩直線平行）：a₁/a₂ = b₁/b₂ ≠ c₁/c₂';
      }
      out.innerHTML = msg + '<br><span class="text-xs">判別：a₁b₂ − a₂b₁ = ' + fmt(D) + '</span>';

      var W = 300, H = 300, R = 10, s = W / (2 * R);
      function X(v) { return W / 2 + v * s; }
      function Y(v) { return H / 2 - v * s; }
      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="300" height="300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;border:1px solid #94a3b8">';
      for (var i = -R; i <= R; i++) {
        svg += '<line x1="' + X(i) + '" y1="0" x2="' + X(i) + '" y2="' + H + '" stroke="#94a3b8" stroke-opacity="' + (i === 0 ? 1 : 0.25) + '"/>';
        svg += '<line x1="0" y1="' + Y(i) + '" x2="' + W + '" y2="' + Y(i) + '" stroke="#94a3b8" stroke-opacity="' + (i === 0 ? 1 : 0.25) + '"/>';
        if (i !== 0 && i % 5 === 0) {
          svg += '<text x="' + (X(i) + 2) + '" y="' + (Y(0) + 11) + '" font-size="9" fill="#64748b">' + i + '</text>';
          svg += '<text x="' + (X(0) + 3) + '" y="' + (Y(i) - 2) + '" font-size="9" fill="#64748b">' + i + '</text>';
        }
      }
      function line(a, b, c, col, w) {
        if (Math.abs(b) > eps) {
          var xa = -R * 1.5, xb = R * 1.5;
          return '<line x1="' + X(xa) + '" y1="' + Y((c - a * xa) / b) + '" x2="' + X(xb) + '" y2="' + Y((c - a * xb) / b) + '" stroke="' + col + '" stroke-width="' + w + '"/>';
        } else if (Math.abs(a) > eps) {
          var xv = c / a;
          return '<line x1="' + X(xv) + '" y1="0" x2="' + X(xv) + '" y2="' + H + '" stroke="' + col + '" stroke-width="' + w + '"/>';
        }
        return '';
      }
      svg += line(a1, b1, c1, '#2563eb', 4) + line(a2, b2, c2, '#dc2626', 2);
      if (sol && Math.abs(sol[0]) <= R && Math.abs(sol[1]) <= R) {
        svg += '<circle cx="' + X(sol[0]) + '" cy="' + Y(sol[1]) + '" r="5" fill="#16a34a"/>';
        svg += '<text x="' + (X(sol[0]) + 7) + '" y="' + (Y(sol[1]) - 7) + '" font-size="11" fill="#16a34a">(' + fmt(sol[0]) + ', ' + fmt(sol[1]) + ')</text>';
      }
      svg += '</svg>';
      g.innerHTML = svg;
    }

    function runInt() {
      var a = Math.round(num('#m6-p')), b = Math.round(num('#m6-q')), c = Math.round(num('#m6-r'));
      var mode = $('#m6-mode').value, list = $('#m6-list');
      if (a === 0 && b === 0) { list.innerHTML = '⚠️ a、b 不可同時為 0'; return; }
      var res = [];
      for (var x = -50; x <= 50; x++) {
        var y;
        if (b !== 0) {
          var t = c - a * x;
          if (t % b !== 0) continue;
          y = t / b;
          if (y < -50 || y > 50) continue;
        } else {
          if (a * x !== c) continue;
          for (var yy = -50; yy <= 50; yy++) addPt(x, yy);
          continue;
        }
        addPt(x, y);
      }
      function addPt(px, py) {
        var ok = mode === 'all' || (mode === 'pos' ? (px > 0 && py > 0) : (px >= 0 && py >= 0));
        if (ok) res.push([px, py]);
      }
      var txt = a + 'x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + 'y = ' + c + '：共 <b>' + res.length + '</b> 組解';
      if (res.length === 0) txt += '（無解）';
      else txt += '<br>' + res.slice(0, 120).map(function (p) { return '(' + p[0] + ', ' + p[1] + ')'; }).join('、');
      list.innerHTML = txt;
    }

    root.querySelectorAll('input,select').forEach(function (el) {
      el.addEventListener('input', function () { runSolver(); runInt(); });
      el.addEventListener('change', function () { runSolver(); runInt(); });
    });
    runSolver();
    runInt();
  },

  /* ===================== 題庫 ===================== */
  questions: [
    /* ---------- 十分鐘即時練習：能力一 ---------- */
    Q(1, '十分鐘即時練習・能力一',
      `甲原有 $x$ 元，乙原有 $y$ 元，若甲、乙兩人各自將原有錢數的 $\\frac14$ 交換，則甲的錢數就為乙錢數的 2 倍。依題意可列出二元一次方程式為何？`,
      [`$\\frac32x-\\frac12y=2(\\frac12x-\\frac32y)$`, `$\\frac32x+\\frac12y=2(\\frac12x+\\frac32y)$`, `$\\frac34x-\\frac14y=2(\\frac14x-\\frac34y)$`, `$\\frac34x+\\frac14y=2(\\frac14x+\\frac34y)$`],
      3,
      `甲給出 $\\frac14x$ 並收到乙的 $\\frac14y$，甲剩 $\\frac34x+\\frac14y$；乙剩 $\\frac34y+\\frac14x$。<br>甲是乙的 2 倍：$\\frac34x+\\frac14y=2(\\frac14x+\\frac34y)$，故選 (D)。`),
    Q(2, '十分鐘即時練習・能力一',
      `成凱和他的父母、一個弟弟、一個妹妹到「你家牛排餐廳」吃牛排；大人每人 $x$ 元，小孩每人 $y$ 元，除了父母外，其他都是小孩，另外餐廳又加收 10% 的服務費；則這一餐成凱全家共花了多少錢？`,
      [`$(2x+3y)\\times1.1$`, `$(3x+2y)\\times1.1$`, `$(2x+3y)\\times0.1$`, `$(3x+2y)\\times0.1$`],
      0,
      `全家 5 人：大人 2 人（父母）、小孩 3 人（成凱、弟弟、妹妹），餐費 $2x+3y$。<br>加收 10% 服務費，總額為 $(2x+3y)\\times(1+10\\%)=(2x+3y)\\times1.1$，選 (A)。`),
    Q(3, '十分鐘即時練習・能力一',
      `已知 256MB 與 128MB 的隨身碟每個的價格比為 4：3，今花了 1200 元買回四卷 256MB 及 128MB 的錄音帶，若 256MB 每個 $x$ 元，而 128MB 每卷 $y$ 元，則下列哪一組聯立方程式符合題意？`,
      [`$\\begin{cases}4x=3y\\\\4x+3y=1200\\end{cases}$`, `$\\begin{cases}3x=4y\\\\4x+3y=1200\\end{cases}$`, `$\\begin{cases}y=\\frac43x\\\\x+y=1200\\end{cases}$`, `$\\begin{cases}y=\\frac34x\\\\3x+4y=1200\\end{cases}$`],
      1,
      `價格比 $x:y=4:3$，內項乘積等於外項乘積：$3x=4y$。<br>總價依原卷為 $4x+3y=1200$。選 (B)。<br>（驗算：$x=192,y=144$，$4\\times192+3\\times144=1200$ ✓。題幹「四卷」與式子 $4x+3y$ 的數量搭配依原卷答案為準。）`),
    Q(4, '十分鐘即時練習・能力一',
      `黃大先老師命題某次學業競試的數學試題，他打算出選擇題與填充題共 27 題，滿分為 100 分；請問黃大先老師應採取下列哪一種配分才是正確？`,
      [`選擇題每題 3 分，填充題每題 5 分`, `選擇題每題 2 分，填充題每題 3 分`, `選擇題每題 3 分，填充題每題 4 分`, `選擇題每題 4 分，填充題每題 5 分`],
      2,
      `設選擇題 $a$ 題、填充題 $b$ 題：$a+b=27$。<br>(A) $3a+5b=100$：代入 $b=27-a$ 得 $135-2a=100$，$a=17.5$ ✗。<br>(B) 最多 $3\\times27=81<100$ ✗。<br>(C) $3a+4b=100$：$108-a=100$，$a=8,b=19$ ✓。<br>(D) 至少 $4\\times27=108>100$ ✗。選 (C)。`),
    Q(5, '十分鐘即時練習・能力一',
      `法國薄酒萊一瓶，喝掉 $\\frac57$ 的酒後，連瓶共重 350 公克，設酒原有 $x$ 公克，瓶重 $y$ 公克，則下列選項何者正確？`,
      [`$\\frac27x+y=350$`, `$\\frac27(x+y)=350$`, `$\\frac57x+y=350$`, `$\\frac57(x+y)=350$`],
      0,
      `喝掉 $\\frac57$ 的酒，剩下酒 $x-\\frac57x=\\frac27x$（瓶不會被喝掉）。<br>連瓶重：$\\frac27x+y=350$，選 (A)。`),

    /* ---------- 十分鐘即時練習：能力二 ---------- */
    Q(6, '十分鐘即時練習・能力二',
      `解聯立方程式 $\\begin{cases}3x-4y-1=3(2x-y+2)\\\\2(4x+2y+3)=7x+y+9\\end{cases}$，則 $3x-2y$ 之值為何？`,
      [`$-21$`, `$-13$`, `$0$`, `$13$`],
      1,
      `化簡第一式：$3x-4y-1=6x-3y+6\\Rightarrow -3x-y=7$ ……①<br>化簡第二式：$8x+4y+6=7x+y+9\\Rightarrow x+3y=3$ ……②<br>②×3：$3x+9y=9$ ……③；①＋③：$8y=16$，$y=2$。<br>代入②：$x+6=3$，$x=-3$。<br>$3x-2y=3(-3)-2(2)=-13$，選 (B)。`),
    Q(7, '十分鐘即時練習・能力二',
      `聯立方程式 $\\begin{cases}0.3x=0.2y\\\\\\frac13x+\\frac12y=\\frac{13}{3}\\end{cases}$ 的解以數對表示為何？`,
      [`$(2,3)$`, `$(-2,-3)$`, `$(4,6)$`, `$(8,12)$`],
      2,
      `第一式同乘 10：$3x=2y$，即 $y=\\frac32x$。<br>第二式同乘 6：$2x+3y=26$。<br>代入：$2x+\\frac92x=26\\Rightarrow\\frac{13}{2}x=26\\Rightarrow x=4$，$y=6$。<br>驗算：$0.3\\times4=1.2=0.2\\times6$ ✓；$\\frac43+3=\\frac{13}{3}$ ✓。選 (C) $(4,6)$。`),
    Q(8, '十分鐘即時練習・能力二',
      `設 $x、y$ 的聯立方程式 $\\begin{cases}ax+by=5\\\\bx-ay=5\\end{cases}$ 的解為 $x=4,y=1$，則 $|a-b|$ 為何？`,
      [`$\\frac{-3}{5}$`, `$\\frac35$`, `$\\frac{-5}{3}$`, `$\\frac53$`],
      3,
      `代入 $x=4,y=1$：$4a+b=5$ ……①。<br>原卷詳解得 $a=\\frac43,\\ b=-\\frac13$（滿足 $4a+b=5$ 且 $a+4b=0$），則 $|a-b|=\\left|\\frac43+\\frac13\\right|=\\frac53$，與選項 (D) 吻合。<br>⚠️ 注意：依轉檔後題幹的第二式 $bx-ay=5$（$4b-a=5$）會解得 $a=\\frac{15}{17},b=\\frac{25}{17}$，與選項不符；疑為原題第二式印刷或轉檔誤差，請對照原卷。答案依原卷為 (D)。`),
    Q(9, '十分鐘即時練習・能力二',
      `若 $(x+3y+3)^2+(x+7y+11)^2=0$，得下列哪一個選項？`,
      [`$x=-3,\\ y=2$`, `$x=3,\\ y=-2$`, `$x=2,\\ y=-3$`, `$x=-2,\\ y=-3$`],
      1,
      `兩個平方相加為 0，每一項都要為 0：$\\begin{cases}x+3y=-3\\\\x+7y=-11\\end{cases}$<br>下式減上式：$4y=-8$，$y=-2$；代入得 $x=-3+6=3$。選 (B)。`),
    Q(10, '十分鐘即時練習・能力二',
      `何者為二元一次聯立方程式 $\\begin{cases}5x-4y=9\\\\3x+2y=1\\end{cases}$ 的解？`,
      [`$x=1,\\ y=1$`, `$x=1,\\ y=-1$`, `$x=-1,\\ y=1$`, `$x=-1,\\ y=-1$`],
      1,
      `第二式×2：$6x+4y=2$；與第一式相加：$11x=11$，$x=1$。<br>代入 $3+2y=1$，$y=-1$。選 (B)。`),

    /* ---------- 十分鐘即時練習：能力三 ---------- */
    Q(11, '十分鐘即時練習・能力三',
      `解聯立方程式 $\\begin{cases}101x+23y=78\\\\23x+101y=-78\\end{cases}$ 後，求 $2x-3y=$？`,
      [`3`, `4`, `5`, `6`],
      2,
      `兩式相加：$124x+124y=0\\Rightarrow x+y=0$。兩式相減：$78x-78y=156\\Rightarrow x-y=2$。<br>解得 $x=1,y=-1$。<br>$2x-3y=2+3=5$，選 (C)。`),
    Q(12, '十分鐘即時練習・能力三',
      `$|3x+y-7|+|x-y-1|+|2x+2y+k|=0$，則 $k=$？`,
      [`$-2$`, `$-4$`, `$-6$`, `$-8$`],
      2,
      `絕對值相加為 0，各項皆為 0：$3x+y=7$、$x-y=1$，相加 $4x=8$，$x=2,y=1$。<br>代入 $2x+2y+k=0$：$4+2+k=0$，$k=-6$。選 (C)。`),
    Q(13, '十分鐘即時練習・能力三',
      `試解聯立方程式 $\\begin{cases}64x+147y=275\\\\147x+64y=358\\end{cases}$，則 $x+y=$？`,
      [`0`, `1`, `2`, `3`],
      3,
      `兩式相加：$211x+211y=633\\Rightarrow x+y=3$。（兩式相減得 $83x-83y=83\\Rightarrow x-y=1$，故 $x=2,y=1$。）<br>$x+y=3$，選 (D)。`),
    Q(14, '十分鐘即時練習・能力三',
      `有一個二位數，十位數字的 2 倍與個位數字的和是 15，它的個位數字與十位數字對調後所得的新數比原數大 27，則原二位數為多少？`,
      [`47`, `57`, `67`, `77`],
      0,
      `設十位數字 $x$、個位數字 $y$：$\\begin{cases}2x+y=15\\\\10y+x=(10x+y)+27\\end{cases}\\Rightarrow\\begin{cases}2x+y=15\\\\x-y=-3\\end{cases}$<br>相加：$3x=12$，$x=4,y=7$。原數為 47（驗算：$74-47=27$ ✓）。選 (A)。`),
    Q(15, '十分鐘即時練習・能力三',
      `設 A、B、C、D 是數線上由左而右相異四點，它們的坐標依次為 $x、-3、y、5$，如果 $\\overline{AB}$ 比 $\\overline{CD}$ 的 2 倍少 1，$\\overline{AC}$ 比 $\\overline{BD}$ 多 2，則下列何者正確？`,
      [`$\\overline{AB}=11$`, `$x+y=6$`, `$\\overline{CD}=3$`, `$\\overline{AC}=6$`],
      2,
      `$\\overline{AB}=-3-x$，$\\overline{CD}=5-y$，$\\overline{AC}=y-x$，$\\overline{BD}=8$。<br>條件：$-3-x=2(5-y)-1\\Rightarrow x-2y=-12$；$y-x=8+2\\Rightarrow x-y=-10$。<br>相減：$y=2$，$x=-8$。<br>$\\overline{AB}=5$、$x+y=-6$、$\\overline{CD}=3$、$\\overline{AC}=10$，故選 (C)。`,
      `<svg viewBox="0 0 320 60" width="320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%"><g fill="currentColor" font-size="13" text-anchor="middle"><line x1="10" y1="30" x2="310" y2="30" stroke="currentColor"/><circle cx="50" cy="30" r="4"/><circle cx="130" cy="30" r="4"/><circle cx="210" cy="30" r="4"/><circle cx="290" cy="30" r="4"/><text x="50" y="18">A (x)</text><text x="130" y="18">B (−3)</text><text x="210" y="18">C (y)</text><text x="290" y="18">D (5)</text></g></svg>`),

    /* ---------- 基本觀念題 ---------- */
    Q(16, '基本觀念題',
      `奇鼎國中實施紙類資源回收。去年 12 月份一、二年級共回收 38 公斤、今年元月份二年級比一年級多回收 6 公斤，只知與 12 月份比較，一年級增加 50%，二年級減少 25%，請問下列何者正確？`,
      [`12 月份二年級比一年級多回收 6 公斤`, `元月份二年級回收 28 公斤`, `元月份一年級回收 18 公斤`, `12 月份一年級回收 10 公斤`],
      3,
      `設 12 月一年級 $x$ 公斤、二年級 $y$ 公斤：$\\begin{cases}x+y=38\\\\1.5x-0.75y=-6\\end{cases}\\Rightarrow\\begin{cases}x+y=38\\\\2x-y=-8\\end{cases}$<br>相加：$3x=30$，$x=10,y=28$。<br>12 月：一年級 10、二年級 28（多 18 公斤）；元月：一年級 $1.5\\times10=15$，二年級 $0.75\\times28=21$（多 6 ✓）。選 (D)。`),
    Q(17, '基本觀念題',
      `請解下列二元一次聯立方程式 $\\begin{cases}\\frac17x-7y=-46\\\\7x-\\frac17y=146\\end{cases}$，$x=?\\ y=?$`,
      [`$x=21,\\ y=7$`, `$x=7,\\ y=21$`, `$x=-21,\\ y=7$`, `$x=21,\\ y=-7$`],
      0,
      `兩式相加：$\\frac{50}{7}x-\\frac{50}{7}y=100\\Rightarrow x-y=14$ ……③<br>兩式相減（(2)−(1)）：$\\frac{48}{7}x+\\frac{48}{7}y=192\\Rightarrow x+y=28$ ……④<br>③＋④：$2x=42$，$x=21$，$y=7$。選 (A)。`),
    Q(18, '基本觀念題',
      `解聯立方程式 $\\begin{cases}3x-4y-1=3(2x-y+2)\\\\2(4x+2y+3)=7x+y+9\\end{cases}$，則 $3x-2y$ 之值為何？`,
      [`$-21$`, `$-13$`, `$0$`, `$13$`],
      1,
      `整理得 $-3x-y=7$ 與 $x+3y=3$。由 $x=3-3y$ 代入：$-3(3-3y)-y=7\\Rightarrow8y=16$，$y=2,x=-3$。<br>$3x-2y=-9-4=-13$，選 (B)。`),
    Q(19, '基本觀念題',
      `若聯立方程式 $\\begin{cases}3x+y=5\\\\4x-3y=11\\end{cases}$ 的解為 $x=a,\\ y=b$；則 $a+2b=$？`,
      [`$-4$`, `$4$`, `$3$`, `$5$`],
      1,
      `原卷詳解：(1)×2 與 (2) 相加：$11x=33$，$x=3$，$y=\\frac13$，則 $a+3b=3+3\\times\\frac13=4$，對應答案 (B) 4。<br>⚠️ 注意：依轉檔後題幹字面 $3x+y=5,\\ 4x-3y=11$ 解得 $x=2,y=-1$（$a+2b=0$，不在選項）；原卷詳解使用的方程式（$3x+6y=11$ 與 $4x-3y=11$）與題幹不一致，疑為原題印刷或轉檔誤差，請對照原卷。本題答案依原卷為 (B)。`),
    Q(20, '基本觀念題',
      `解聯立方程式 $\\begin{cases}3x-y=1\\ \\cdots(1)\\\\x+2y=4\\ \\cdots(2)\\end{cases}$ 的解法中下列何者正確？`,
      [`由 (1) 式得 $y=-3x+1$，代入 (2) 式，可得 $x=-\\frac25$`, `由 (1) 式×2＋(2) 式，可得 $x=\\frac67$`, `由 (1) 式−(2) 式×3，可得 $y=\\frac{11}{5}$`, `由 (2) 式得 $x=4-2y$，代入 (1) 式，可得 $y=\\frac{11}{5}$`],
      1,
      `(A) 由 (1) 應得 $y=3x-1$，不是 $-3x+1$ ✗。<br>(B) (1)×2：$6x-2y=2$，加 (2)：$7x=6$，$x=\\frac67$ ✓。<br>(C) (1)−(2)×3：$-7y=-11$，$y=\\frac{11}{7}$ ✗。<br>(D) $3(4-2y)-y=1\\Rightarrow-7y=-11$，$y=\\frac{11}{7}$ ✗。<br>選 (B)。`),
    Q(21, '基本觀念題',
      `聯立方程式 $\\begin{cases}0.3x=0.2y\\\\\\frac13x+\\frac12y=\\frac{13}{3}\\end{cases}$ 的解以數對表示為何？`,
      [`$(4,3)$`, `$(-2,-3)$`, `$(4,6)$`, `$(8,12)$`],
      2,
      `$0.3x=0.2y\\Rightarrow3x=2y$，$y=\\frac32x$。第二式×6：$2x+3y=26\\Rightarrow2x+\\frac92x=26$，$x=4$，$y=6$。<br>驗算：$0.3\\times4=1.2=0.2\\times6$ ✓，$(4,3)$ 不滿足第一式。<br>⚠️ 原講義答案標為 (A)，但 $(4,3)$ 代入第一式不成立，正確答案為 (C) $(4,6)$（與「十分鐘即時練習・能力二」第 2 題相同）。`),
    Q(22, '基本觀念題',
      `五十元、十元硬幣共 44 枚，恰好可換一張 1000 元紙鈔，則五十元硬幣共有幾枚？`,
      [`8 枚`, `14 枚`, `16 枚`, `20 枚`],
      1,
      `設 50 元 $x$ 枚、10 元 $y$ 枚：$\\begin{cases}x+y=44\\\\50x+10y=1000\\end{cases}$<br>(1)×10：$10x+10y=440$，與 (2) 相減：$40x=560$，$x=14$。選 (B)。`),
    Q(23, '基本觀念題',
      `學生分配宿舍，如果 6 人住一間，則有 2 人無宿舍可住；如果 7 人住一間，則剩餘宿舍 2 間，問學生共有幾個人？`,
      [`38 人`, `58 人`, `78 人`, `98 人`],
      3,
      `設宿舍 $y$ 間、學生 $x$ 人：$\\begin{cases}6y+2=x\\\\7(y-2)=x\\end{cases}\\Rightarrow\\begin{cases}x-6y=2\\\\x-7y=-14\\end{cases}$<br>相減：$y=16$，$x=98$。選 (D)。`),
    Q(24, '基本觀念題',
      `九二一大地震時，救難隊搬了 5 箱泡麵，準備分給 $y$ 位民眾，已知每箱泡麵有 $x$ 個，第一次分發 2 箱，平均每人分得 3 個泡麵，最後剩 6 個，第二次再拿 3 箱來發，結果每人共分得 8 個泡麵，最後還是剩 6 個，則一箱泡麵有多少個？`,
      [`20 個`, `28 個`, `46 個`, `30 個`],
      3,
      `$\\begin{cases}2x=3y+6\\\\5x=8y+6\\end{cases}$，(1)×5：$10x=15y+30$；(2)×2：$10x=16y+12$。<br>相減：$y=18$，$x=\\frac{54+6}{2}=30$。選 (D)。`),
    Q(25, '基本觀念題',
      `一中街夜市某攤位，賣一塊香雞排可賺 15 元，賣一份炸薯條可賺 10 元，已知賣出的炸薯條份數是香雞排塊數的兩倍，而且一個晚上共賺 3750 元，下列哪一個式子與題意不符合？`,
      [`假設香雞排賣了 $x$ 塊，則 $15x+20x=3750$`, `假設炸薯條賣了 $x$ 份，則 $\\frac{15}{2}x+10x=3750$`, `假設香雞排賣了 $x$ 塊，炸薯條賣了 $y$ 份，則 $\\begin{cases}x=2y\\\\15x+10y=3750\\end{cases}$`, `假設炸薯條賣了 $x$ 份，香雞排賣了 $y$ 塊，則 $\\begin{cases}x=2y\\\\10x+15y=3750\\end{cases}$`],
      2,
      `(A) 薯條 $2x$ 份，賺 $15x+10\\cdot2x=35x$ ✓。<br>(B) 雞排 $\\frac x2$ 塊，賺 $\\frac{15}{2}x+10x$ ✓。<br>(C) 薯條是雞排的 2 倍應為 $y=2x$，但選項寫成 $x=2y$ ✗，故不符。<br>(D) $x=2y$ 且 $10x+15y=3750$ ✓。<br>選 (C)。（註：轉檔文字中 (D) 第二式為 $15x+10y$，應為 $10x+15y$，疑為轉檔誤差；單選答案依原卷為 (C)。）`),

    /* ---------- 溫故歷屆基測試題 ---------- */
    Q(26, '溫故歷屆基測試題【95.基測二】',
      `若二元一次聯立方程式 $\\begin{cases}3x-2y=9\\\\4x+3y=29\\end{cases}$ 的解為 $x=a,\\ y=b$，則 $a+b=$？`,
      [`7`, `8`, `9`, `10`],
      1,
      `(1)×4：$12x-8y=36$；(2)×3：$12x+9y=87$。<br>相減：$17y=51$，$y=3$；代入 $3x-6=9$，$x=5$。<br>$a+b=5+3=8$，選 (B)。`),
    Q(27, '溫故歷屆基測試題【95.基測二】',
      `如表為小美採買火鍋料的收據，但因汙損導致幾個重要數據無法辨識。根據如表判斷粉絲與茼蒿的數量差異為何？`,
      [`粉絲比茼蒿多 2 包`, `茼蒿比粉絲多 2 包`, `粉絲比茼蒿多 4 包`, `茼蒿比粉絲多 4 包`],
      3,
      `設粉絲 $x$ 包、茼蒿 $y$ 包。<br>包數：$x+y=16-(2+3+3+2)=6$ ……①<br>金額：$178+39x+264+75+30y+34=740\\Rightarrow39x+30y=189\\Rightarrow13x+10y=63$ ……②<br>②−①×10：$3x=3$，$x=1$，$y=5$。<br>茼蒿比粉絲多 $5-1=4$ 包，選 (D)。`,
      `<svg viewBox="0 0 330 190" width="330" xmlns="http://www.w3.org/2000/svg" style="max-width:100%"><g font-size="12" fill="currentColor"><text x="10" y="16">品名</text><text x="110" y="16">售價(元/包)</text><text x="190" y="16">數量(包)</text><text x="260" y="16">金額(元)</text><line x1="5" y1="22" x2="325" y2="22" stroke="currentColor"/><text x="10" y="40">綜合火鍋料</text><text x="130" y="40">89</text><text x="215" y="40">2</text><text x="275" y="40">178</text><text x="10" y="58">粉絲</text><text x="130" y="58">39</text><text x="215" y="58">▒</text><text x="275" y="58">▒</text><text x="10" y="76">火鍋肉片</text><text x="130" y="76">▒</text><text x="215" y="76">3</text><text x="275" y="76">264</text><text x="10" y="94">金針菇</text><text x="130" y="94">25</text><text x="215" y="94">3</text><text x="285" y="94">75</text><text x="10" y="112">茼蒿</text><text x="130" y="112">30</text><text x="215" y="112">▒</text><text x="275" y="112">▒</text><text x="10" y="130">雞蛋</text><text x="130" y="130">17</text><text x="215" y="130">2</text><text x="275" y="130">▒</text><line x1="5" y1="138" x2="325" y2="138" stroke="currentColor"/><text x="200" y="156">購買包數：16</text><text x="200" y="174">應付總額：740</text></g></svg>`),
    Q(28, '溫故歷屆基測試題【94.基測一】',
      `如圖，將一白繩的 $\\frac38$ 與一紅繩的 $\\frac13$ 重疊並以膠帶黏合，形成一條長為 238 公分的繩子。求未黏合前，兩繩長度相差多少公分？`,
      [`14`, `17`, `28`, `34`],
      1,
      `設白繩 $x$、紅繩 $y$。重疊部分相等：$\\frac38x=\\frac13y\\Rightarrow y=\\frac98x$。<br>總長 $=x+y-\\text{重疊}=x+y-\\frac13y=x+\\frac23y=238$。<br>代入：$x+\\frac23\\cdot\\frac98x=x+\\frac34x=\\frac74x=238\\Rightarrow x=136$，$y=153$。<br>相差 $153-136=17$ 公分，選 (B)。`,
      `<svg viewBox="0 0 340 100" width="340" xmlns="http://www.w3.org/2000/svg" style="max-width:100%"><g font-size="12" fill="currentColor"><line x1="20" y1="30" x2="200" y2="30" stroke="currentColor" stroke-width="2"/><text x="90" y="22">白繩</text><line x1="130" y1="60" x2="320" y2="60" stroke="#dc2626" stroke-width="2"/><text x="250" y="52">紅繩</text><line x1="130" y1="10" x2="130" y2="90" stroke="currentColor" stroke-dasharray="4"/><line x1="200" y1="10" x2="200" y2="90" stroke="currentColor" stroke-dasharray="4"/><text x="132" y="92">重疊黏合處</text></g></svg>`),
    Q(29, '溫故歷屆基測試題【94.基測二】',
      `哥哥與弟弟各有數張紀念卡。已知弟弟給哥哥 10 張後，哥哥的張數就是弟弟的 2 倍；若哥哥給弟弟 10 張，兩人的張數就一樣多。設哥哥的張數為 $x$ 張，弟弟的張數為 $y$ 張，依題意下列列式何者正確？`,
      [`$\\begin{cases}2(y-10)=x\\\\y=x-10\\end{cases}$`, `$\\begin{cases}y-10=2x\\\\y=x-10\\end{cases}$`, `$\\begin{cases}y-10=2x\\\\x-10=y+10\\end{cases}$`, `$\\begin{cases}2(y-10)=x+10\\\\x-10=y+10\\end{cases}$`],
      3,
      `弟弟給哥哥 10 張：哥哥 $x+10$、弟弟 $y-10$，哥哥是弟弟的 2 倍：$x+10=2(y-10)$。<br>哥哥給弟弟 10 張：哥哥 $x-10$、弟弟 $y+10$，一樣多：$x-10=y+10$。<br>選 (D)。`),
    Q(30, '溫故歷屆基測試題【94.基測二】',
      `若 $\\frac{3x-2y}{6}+\\frac{2x-4y}{3}-\\frac{x-2y}{2}=10^5$，則 $x-y=$？`,
      [`0`, `1`, `$10^5$`, `$1.5\\times10^5$`],
      3,
      `各項同乘 6：$(3x-2y)+2(2x-4y)-3(x-2y)=6\\times10^5$。<br>左式 $=3x-2y+4x-8y-3x+6y=4x-4y$。<br>$4(x-y)=6\\times10^5\\Rightarrow x-y=1.5\\times10^5$，選 (D)。`),
    Q(31, '溫故歷屆基測試題【93.基測一】',
      `若 $x:y=2:1$，且 $2x+y=20$，則 $(x-1):(y+1)$ 之比值為何？`,
      [`$\\frac12$`, `$2$`, `$\\frac75$`, `$\\frac57$`],
      2,
      `$x:y=2:1\\Rightarrow x=2y$。代入 $2x+y=20$：$4y+y=20$，$y=4$，$x=8$。<br>$(x-1):(y+1)=7:5$，比值為 $\\frac75$，選 (C)。`),
    Q(32, '溫故歷屆基測試題【93.基測二】',
      `已知花生糖 1 顆 2 元，梅子糖 2 顆 1 元。若小詩買花生糖及梅子糖共 60 顆，花了 60 元，則此兩種糖果的數量關係為何？`,
      [`花生糖和梅子糖一樣多`, `花生糖比梅子糖多 30 顆`, `花生糖比梅子糖少 20 顆`, `花生糖比梅子糖少 30 顆`],
      2,
      `設花生糖 $x$ 顆、梅子糖 $y$ 顆（梅子糖每顆 $\\frac12$ 元）：$\\begin{cases}x+y=60\\\\2x+\\frac12y=60\\end{cases}$<br>第二式×2：$4x+y=120$；減去第一式：$3x=60$，$x=20$，$y=40$。<br>花生糖比梅子糖少 20 顆，選 (C)。`),
    Q(33, '溫故歷屆基測試題【93.基測二】',
      `如圖是某電信公司的通話費計算方式：300 秒以內只繳基本費，超過 300 秒之後的費用，與通話時間成線型函數關係。則基本費是多少元？`,
      [`26`, `28`, `30`, `32`],
      3,
      `超過 300 秒後，設費用 $y=ax+b$，圖上通過 $(500,36)$、$(1200,50)$：<br>$\\begin{cases}36=500a+b\\\\50=1200a+b\\end{cases}\\Rightarrow700a=14,\\ a=\\frac1{50},\\ b=26$。<br>$y=\\frac1{50}x+26$，在 $x=300$ 時 $y=\\frac{300}{50}+26=32$，即基本費 32 元，選 (D)。`,
      `<svg viewBox="0 0 320 170" width="320" xmlns="http://www.w3.org/2000/svg" style="max-width:100%"><g font-size="11" fill="currentColor"><line x1="40" y1="140" x2="300" y2="140" stroke="currentColor"/><line x1="40" y1="140" x2="40" y2="10" stroke="currentColor"/><polyline points="40,66 100,66 280,30" fill="none" stroke="#2563eb" stroke-width="2"/><line x1="40" y1="58" x2="140" y2="58" stroke="currentColor" stroke-dasharray="4"/><line x1="40" y1="30" x2="280" y2="30" stroke="currentColor" stroke-dasharray="4"/><line x1="100" y1="66" x2="100" y2="140" stroke="currentColor" stroke-dasharray="4"/><line x1="140" y1="58" x2="140" y2="140" stroke="currentColor" stroke-dasharray="4"/><line x1="280" y1="30" x2="280" y2="140" stroke="currentColor" stroke-dasharray="4"/><text x="18" y="62">36</text><text x="18" y="34">50</text><text x="36" y="154">0</text><text x="90" y="154">300</text><text x="130" y="154">500</text><text x="268" y="154">1200</text><text x="150" y="168">通話時間(秒)</text><text x="4" y="14">費用(元)</text></g></svg>`),
    Q(34, '溫故歷屆基測試題【93.基測二】',
      `如圖的方格中，填入適當的數字，使得每行、每列以及對角線上的數字和是相同的，則★的值為何？`,
      [`9`, `10`, `11`, `13`],
      2,
      `設★ $=x$，正中央格為 $y$。<br>由「反對角線（14、中央、12）」與「第二列（★、中央、15）」和相同：$14+y+12=x+y+15$。<br>消去 $y$：$26=x+15$，$x=11$。選 (C)。`,
      `<svg viewBox="0 0 150 150" width="150" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor"><rect x="10" y="10" width="40" height="40"/><rect x="50" y="10" width="40" height="40"/><rect x="90" y="10" width="40" height="40"/><rect x="10" y="50" width="40" height="40"/><rect x="50" y="50" width="40" height="40"/><rect x="90" y="50" width="40" height="40"/><rect x="10" y="90" width="40" height="40"/><rect x="50" y="90" width="40" height="40"/><rect x="90" y="90" width="40" height="40"/></g><g fill="currentColor" font-size="16" text-anchor="middle"><text x="30" y="36">16</text><text x="110" y="36">14</text><text x="30" y="76">★</text><text x="110" y="76">15</text><text x="30" y="116">12</text></g></svg>`),
    Q(35, '溫故歷屆基測試題【92.基測二】',
      `求聯立方程式 $\\begin{cases}x+2y=-1\\\\3x+2y=5\\end{cases}$ 的解為何？`,
      [`$x=2,\\ y=-\\frac32$`, `$x=3,\\ y=1$`, `$x=1,\\ y=-1$`, `$x=3,\\ y=-2$`],
      3,
      `(2)−(1)：$2x=6$，$x=3$。代入 (1)：$3+2y=-1$，$y=-2$。選 (D)。`),
    Q(36, '溫故歷屆基測試題【93.基測一】',
      `創創家有 10 人、守守家有 8 人，兩家人一同看表演，該場表演的票價如圖所示。若創創家的總票價比守守家少 60 元，則創創家的半票比守守家的半票多幾張？`,
      [`0`, `2`, `4`, `6`],
      3,
      `設創創家半票 $x$ 張（全票 $10-x$ 張）、守守家半票 $y$ 張（全票 $8-y$ 張）。<br>創創總價＋60＝守守總價：$30x+60(10-x)+60=30y+60(8-y)$<br>$660-30x=480-30y\\Rightarrow30x-30y=180\\Rightarrow x-y=6$。<br>創創家的半票多 6 張，選 (D)。`,
      `<svg viewBox="0 0 220 110" width="220" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="210" height="100" rx="6" fill="none" stroke="currentColor"/><g fill="currentColor" font-size="14"><text x="90" y="28">票價</text><text x="40" y="60">全價</text><text x="120" y="60">60 元 / 張</text><text x="40" y="88">半價</text><text x="120" y="88">30 元 / 張</text></g></svg>`),

    /* ---------- 模擬學力基測試題 ---------- */
    Q(37, '模擬學力基測試題',
      `奇鼎大學招收數學碩士班，錄取人數是到考人數的 $\\frac13$，而比缺考人數多 5 人，已知有 $\\frac15$ 人數缺考，請問報名的人數是多少人呢？`,
      [`71～80 人`, `61～70 人`, `51～60 人`, `41～50 人`],
      0,
      `設到考 $x$ 人、缺考 $y$ 人，報名 $x+y$ 人：$\\begin{cases}\\frac13x-y=5\\\\y=\\frac15(x+y)\\end{cases}$<br>第二式得 $4y=x$，代入第一式：$\\frac43y-y=5$，$y=15$，$x=60$。<br>報名 $60+15=75$ 人，落在 71～80，選 (A)。`),
    Q(38, '模擬學力基測試題',
      `施老師交待一件打字工作，佩恩先做 6 小時，安均接著做 12 小時可以完成，佩恩先做 8 小時，安均接著做 6 小時可以完成。如果佩恩做 3 小時後由安均接著做，需要多少小時呢？`,
      [`19`, `20`, `21`, `22`],
      2,
      `設佩恩、安均每小時工作量為 $V_1、V_2$（全部工作＝1）：$\\begin{cases}6V_1+12V_2=1\\\\8V_1+6V_2=1\\end{cases}$<br>(2)×2：$16V_1+12V_2=2$，減去 (1)：$10V_1=1$，$V_1=\\frac1{10}$，$V_2=\\frac1{30}$。<br>佩恩做 3 小時完成 $\\frac3{10}$，剩 $\\frac7{10}$，安均需 $\\frac7{10}\\div\\frac1{30}=21$ 小時。選 (C)。`),
    Q(39, '模擬學力基測試題',
      `有一條鮪魚，如果魚尾重 3 公斤，魚頭重量等於魚尾加上魚身一半的重量，魚身重量等於魚尾加上魚頭的重量，請問此條鮪魚有多少公斤呢？`,
      [`21`, `22`, `23`, `24`],
      3,
      `設魚頭 $x$ 公斤、魚身 $y$ 公斤：$\\begin{cases}x=3+\\frac y2\\\\y=x+3\\end{cases}$<br>代入：$x=3+\\frac{x+3}{2}\\Rightarrow x=9$，$y=12$。<br>全魚 $9+12+3=24$ 公斤，選 (D)。`),
    Q(40, '模擬學力基測試題',
      `阿如到麥當勞買餐點，她發現若點 4 杯可樂及 3 份薯條則不夠 27 元；若點 3 杯可樂及 2 份薯條，則剩下 16 元，已知一份薯條比一杯可樂多 7 元，則一杯可樂多少元？`,
      [`16`, `17`, `18`, `19`],
      2,
      `設可樂 $x$ 元、薯條 $y$ 元，阿如帶的錢為定值：$\\begin{cases}y=x+7\\\\4x+3y-27=3x+2y+16\\end{cases}$<br>第二式化簡：$x+y=43$。代入 $y=x+7$：$2x+7=43$，$x=18$。<br>一杯可樂 18 元（薯條 25 元），選 (C)。`),
    Q(41, '模擬學力基測試題',
      `如圖，相鄰三數的和等於箭頭下方所屬的數字，則 $a+b-c+d-e+f=$？`,
      [`8`, `16`, `32`, `52`],
      1,
      `第一列：$1、a、3、5、b、9$。依相鄰三數和：$c=1+a+3=a+4$，$d=a+3+5=a+8$，$e=3+5+b=b+8$，$f=5+b+9=b+14$。<br>$c+d+e=28$：$2a+b+20=28\\Rightarrow2a+b=8$ ……①<br>$d+e+f=40$：$a+2b+30=40\\Rightarrow a+2b=10$ ……②<br>解得 $a=2,b=4$，則 $c=6,d=10,e=12,f=18$。<br>$a+b-c+d-e+f=2+4-6+10-12+18=16$，選 (B)。`,
      `<svg viewBox="0 0 260 170" width="260" xmlns="http://www.w3.org/2000/svg" style="max-width:100%"><g stroke="currentColor" fill="none"><path d="M70 28L70 66M70 28L110 66M110 28L70 66M110 28L110 66M110 28L150 66M150 28L110 66M150 28L150 66M150 28L190 66M190 28L150 66M190 28L190 66M230 28L190 66M30 28L70 66"/><path d="M110 88L110 128M150 88L110 128M70 88L110 128M110 88L150 128M150 88L150 128M190 88L150 128"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="30" y="22">1</text><text x="70" y="22">a</text><text x="110" y="22">3</text><text x="150" y="22">5</text><text x="190" y="22">b</text><text x="230" y="22">9</text><text x="70" y="82">c</text><text x="110" y="82">d</text><text x="150" y="82">e</text><text x="190" y="82">f</text><text x="110" y="148">28</text><text x="150" y="148">40</text></g></svg>`),
    Q(42, '模擬學力基測試題',
      `解 $\\begin{cases}\\frac{2x-y}{3}-\\frac{y-3x}{5}=1\\\\\\frac{7x+y}{5}-y=-1\\end{cases}$，則 $x^2+y=$？`,
      [`15`, `25`, `35`, `45`],
      2,
      `第一式×15：$5(2x-y)-3(y-3x)=15\\Rightarrow19x-8y=15$ ……①<br>第二式×5：$7x+y-5y=-5\\Rightarrow7x-4y=-5$ ……②<br>②×2：$14x-8y=-10$ ……③；①−③：$5x=25$，$x=5$；代入②：$35-4y=-5$，$y=10$。<br>$x^2+y=25+10=35$，對應 (C)。<br>⚠️ 原講義答案標示 (B)；依轉檔題幹 $x^2+y$ 計算為 35。若原題欲求的式子不同（例如 $x^2$ 本身為 25、$x+y=15$），請對照原卷確認。`),
    Q(43, '模擬學力基測試題',
      `小鼎欲解一聯立方程式 $\\begin{cases}y-2x=-7\\ \\cdots\\text{①}\\\\2x-3y=13\\ \\cdots\\text{②}\\end{cases}$ 結果他看錯 ① 式中的 $-7$，解得 $y=-10$，請問小鼎是將 $-7$ 誤看成多少呢？`,
      [`4`, `5`, `6`, `7`],
      3,
      `②式沒看錯：$y=-10$ 代入 $2x+30=13$，$x=-\\frac{17}{2}$。<br>他看的 ① 式為 $y-2x=k$，代入 $x=-\\frac{17}2,y=-10$：$k=-10+17=7$。<br>故把 $-7$ 誤看成 7，選 (D)。`),
    Q(44, '模擬學力基測試題',
      `台北世貿電腦展時，Show Girl 賣出兩組電腦，每組皆賣 30,000 元，以成本計算，其中一組賺了 20%，另一組虧了 20%，則賣出這兩組電腦，電腦公司賺或賠多少元？`,
      [`賺 2000 元`, `賠 2000 元`, `賺 2500 元`, `賠 2500 元`],
      3,
      `設賺 20% 的電腦成本 $x$、虧 20% 的成本 $y$：<br>$x(1+20\\%)=30000\\Rightarrow x=25000$（賺 5000）；<br>$y(1-20\\%)=30000\\Rightarrow y=37500$（賠 7500）。<br>共 $5000-7500=-2500$，賠 2500 元，選 (D)。`),
    Q(45, '模擬學力基測試題',
      `飆速網咖的收費標準為：基本費用每次 30 元（可使用 $x$ 分鐘），超過 $x$ 分鐘後，超過的部分每分鐘收費 $y$ 元，小奇第一次到此店上網 40 分鐘花費 50 元，第二次到同一家店上網 1 小時花費 70 元，則 $x=$？`,
      [`20`, `40`, `30`, `50`],
      0,
      `$\\begin{cases}30+(40-x)y=50\\\\30+(60-x)y=70\\end{cases}\\Rightarrow\\begin{cases}(40-x)y=20\\\\(60-x)y=40\\end{cases}$<br>兩式相除：$\\frac{40-x}{60-x}=\\frac12\\Rightarrow80-2x=60-x$，$x=20$（$y=1$）。選 (A)。`),
    Q(46, '模擬學力基測試題',
      `基測數學考卷共出了 25 題選擇題，對 1 題得 4 分，錯 1 題倒扣 1 分，不作答則不予計分，已知小鼎共作答了 20 題，最後考了 60 分，則小鼎這張考卷共答對幾題？`,
      [`12 題`, `14 題`, `16 題`, `18 題`],
      2,
      `設答對 $x$ 題、答錯 $y$ 題：$\\begin{cases}x+y=20\\\\4x-y=60\\end{cases}$<br>相加：$5x=80$，$x=16$，$y=4$。選 (C)。`),

    /* ---------- 進階練習題 ---------- */
    Q(47, '進階練習題',
      `解下列二元一次聯立方程式 $\\begin{cases}2(x+2y)-3(x-y)=4\\\\3(x+2y)+3(x-y)=1\\end{cases}$，$x=?\\ y=?$`,
      [`$x=\\frac19,\\ y=\\frac59$`, `$x=-\\frac19,\\ y=\\frac59$`, `$x=\\frac59,\\ y=\\frac19$`, `$x=\\frac59,\\ y=-\\frac19$`],
      1,
      `令 $A=x+2y$、$B=x-y$：$\\begin{cases}2A-3B=4\\\\3A+3B=1\\end{cases}$，相加：$5A=5$，$A=1$；代入第二式：$3+3B=1$，$B=-\\frac23$。<br>$\\begin{cases}x+2y=1\\\\x-y=-\\frac23\\end{cases}$，相減：$3y=\\frac53$，$y=\\frac59$，$x=-\\frac19$。選 (B)。`),
    Q(48, '進階練習題',
      `小奇的小豬撲滿中有 1 元及 5 元的硬幣若干個，今天他想買哆啦 A 夢的公仔需要 152 元，請問他有幾種湊法可湊成 152 元呢？`,
      [`29`, `30`, `31`, `32`],
      2,
      `設 1 元 $x$ 個、5 元 $y$ 個：$x+5y=152$，求非負整數解。<br>$152\\div5=30\\ldots2$，故 $y=0,1,2,\\ldots,30$ 都使 $x=152-5y\\ge0$。<br>共 $30+1=31$ 種，選 (C)。`),
    Q(49, '進階練習題',
      `二元一次方程式 $xy+3x-5y=20$ 共有幾個整數解呢？`,
      [`2`, `3`, `4`, `5`],
      2,
      `$xy+3x-5y=20\\Rightarrow x(y+3)=20+5y\\Rightarrow x=\\dfrac{5y+20}{y+3}=5+\\dfrac{5}{y+3}$。<br>$x$ 為整數須 $y+3$ 整除 5，即 $y+3=1,5,-1,-5$，共 4 組：<br>$(x,y)=(10,-2),(6,2),(0,-4),(4,-8)$。選 (C)。`),
    Q(50, '進階練習題',
      `有一群大陸客到新竹科學園區參觀太陽能機車，今有太陽能機車若干台且試車場有 40 公尺長，但由於太陽能機車少於人數，所以採取交換騎乘，則每人可騎 30 公尺；若人數增加 4 名，則機車減少 3 輛，則每人可騎 20 公尺，請問原來有太陽能機車多少輛呢？`,
      [`10 輛`, `15 輛`, `20 輛`, `25 輛`],
      1,
      `設大陸客 $x$ 人、機車 $y$ 輛，總騎乘距離固定（每輛 40 公尺）：$\\begin{cases}30x=40y\\\\20(x+4)=40(y-3)\\end{cases}$<br>第二式：$20x+80=40y-120$，以 $40y=30x$ 代入：$20x+80=30x-120$，$x=20$。<br>$y=\\frac{30\\times20}{40}=15$ 輛，選 (B)。`),
    Q(51, '進階練習題',
      `設一整數為兩位數，並且此整數等於其數字和的 $k$ 倍，若將此整數的十位數字與個位數字交換產生一個新數，則此新數為其數字和的幾倍呢？`,
      [`$k-1$`, `$k+1$`, `$10-k$`, `$11-k$`],
      3,
      `設十位數字 $x$、個位數字 $y$，新數為數字和的 $r$ 倍：$\\begin{cases}10x+y=k(x+y)\\\\10y+x=r(x+y)\\end{cases}$<br>兩式相加：$11(x+y)=(k+r)(x+y)$，故 $k+r=11$，$r=11-k$。選 (D)。`),
    Q(52, '進階練習題',
      `小鼎和媽媽到銀行去提領 3000 元的美金共有 45 張鈔票，其中含有 50 元及 100 元面額的鈔票，請問 50 元的鈔票有幾張呢？`,
      [`30 張`, `25 張`, `20 張`, `15 張`],
      0,
      `設 50 元 $x$ 張、100 元 $y$ 張：$\\begin{cases}x+y=45\\\\50x+100y=3000\\end{cases}$<br>(1)×100−(2)：$50x=4500-3000=1500$，$x=30$（$y=15$）。選 (A)。`),
    Q(53, '進階練習題（原題無選項，選項為自編）',
      `有甲、乙兩數，甲數除以乙數得商為 7，餘數為 4，甲數的 3 倍除以乙數的 2 倍得商為 11，餘數為 4，求甲、乙兩數之和？`,
      [`64`, `66`, `67`, `68`],
      3,
      `設甲 $x$、乙 $y$：被除數＝除數×商＋餘數：$\\begin{cases}x=7y+4\\\\3x=11(2y)+4=22y+4\\end{cases}$<br>(2)−(1)×3：$0=22y-21y+4-12\\Rightarrow y-8=0$，$y=8$，$x=7\\times8+4=60$。<br>兩數之和 $60+8=68$，答案為 (D)（原卷標示 (D)，原題無選項）。`),
    Q(54, '進階練習題',
      `如圖，一圓中有六片扇形皆各有一數字，但其中有一數字不見了，以之任意兩對頂扇形之數字間存在有一個二元一次式（線性關係），請問此一消失的數字為何呢？`,
      [`21`, `23`, `25`, `27`],
      1,
      `對頂的數對：$(15,50)$、$(2,11)$、$(6,y)$。設線性關係 $y=ax+b$（以其中一個數為 $x$）：<br>$\\begin{cases}50=15a+b\\\\11=2a+b\\end{cases}$，相減：$39=13a$，$a=3$，$b=5$，即 $y=3x+5$。<br>$x=6$ 時 $y=3\\times6+5=23$，選 (B)。`,
      `<svg viewBox="0 0 200 200" width="200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="80" fill="none" stroke="currentColor"/><g stroke="currentColor"><line x1="169.3" y1="60" x2="30.7" y2="140"/><line x1="169.3" y1="140" x2="30.7" y2="60"/><line x1="100" y1="20" x2="100" y2="180"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="125" y="62">2</text><text x="150" y="105">15</text><text x="125" y="148">6</text><text x="75" y="148">11</text><text x="48" y="105">50</text><text x="75" y="62">y</text></g></svg>`),
    Q(55, '進階練習題',
      `奇鼎溫水游泳池有冷水管及熱水管，若同時打開 9 分鐘可注滿游泳池。現在小奇先打開冷水管，10 分鐘後再打開熱水管，經過 3 分鐘後就注滿游泳池；已知冷水管比熱水管每分鐘多注入 0.6 立方公尺的水，請問此游泳池的容量為多少立方公尺呢？`,
      [`23 立方公尺`, `25 立方公尺`, `27 立方公尺`, `30 立方公尺`],
      2,
      `設冷水管、熱水管單獨注滿各需 $x、y$ 分鐘（容量視為 1）：<br>$\\begin{cases}\\frac1x+\\frac1y=\\frac19\\\\\\frac1x\\times10+(\\frac1x+\\frac1y)\\times3=1\\end{cases}$<br>第二式：$\\frac{10}{x}+\\frac13=1\\Rightarrow\\frac1x=\\frac1{15}$，$x=15$；$\\frac1y=\\frac19-\\frac1{15}=\\frac2{45}$，$y=\\frac{45}2$。<br>冷水管比熱水管每分鐘多注入池容的 $\\frac1{15}-\\frac2{45}=\\frac1{45}$，相當於 0.6 立方公尺。<br>池容 $=0.6\\div\\frac1{45}=27$ 立方公尺，選 (C)。`),
    Q(56, '進階練習題',
      `雪山隧道工程，中華工程公司與榮工工程公司合作比中華工程公司獨作可以提早 8 個月完工，比榮工工程公司獨作可以提早 18 個月完工，請問中華工程公司獨作需要幾個月方能完工呢？`,
      [`5 個月`, `10 個月`, `15 個月`, `20 個月`],
      3,
      `設中華獨作 $x$ 個月、榮工獨作 $y$ 個月，合作需 $\\frac{xy}{x+y}$ 個月：<br>$\\begin{cases}x-\\frac{xy}{x+y}=8\\\\y-\\frac{xy}{x+y}=18\\end{cases}$<br>設合作 $t=\\frac{xy}{x+y}$ 個月，則 $x=t+8,\\ y=t+18$，代入 $t(x+y)=xy$：<br>$t(2t+26)=(t+8)(t+18)\\Rightarrow t^2=144$，$t=12$。<br>$x=20,\\ y=30$。中華工程獨作需 20 個月，選 (D)。`)
  ]
};
