/*
 * Unit 4 一元一次方程式（依單元編號使用 math4）
 * 原講義勘誤（本檔已修正，請授課老師確認）：
 * 1. 基本觀念題 2：「每班 35 人不足 25 人」條件矛盾，改為每班 40 人（答案 775 不變）。
 * 2. 進階練習題 31：選項 (B) 混合濃度應為 70%，原解 20% 有誤（答案不變）。
 * 3. 進階練習題 36：原題 3(x+1) 無正確選項，改為 3(x-1)。
 * 4. 進階練習題 37：回來時的夾角 55° 改為 60°。
 * 5. 化簡 Tips 範例第一個分母 2 改為 6。
 * 6. 「無理方程式」改為「矛盾方程式」。
 */
window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

window.MATH_DATA.math4 = {
notes: `
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">Unit 4 一元一次方程式｜能力指標</h3>
  <ul class="list-disc pl-5">
    <li>N-3-21：能在情境中理解<span class="cloze">等量公理</span>。</li>
    <li>A-4-1：能利用等量公理解決從生活情境問題中列出的一元一次方程式。</li>
    <li>A-4-4：能利用<span class="cloze">一次式</span>解決生活情境中的問題。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力一：以符號列式</h3>
  <table class="w-full border-collapse text-left">
    <tr><th class="border p-2">記法</th><th class="border p-2">規則</th><th class="border p-2">例子</th></tr>
    <tr><td class="border p-2">數字 × 文字</td><td class="border p-2"><span class="cloze">數字寫在文字之前</span>，「×」可寫成「·」或省略</td><td class="border p-2">$x\\times(-3)=(-3)\\cdot x=-3x$</td></tr>
    <tr><td class="border p-2">文字 × 文字</td><td class="border p-2">相同文字寫成<span class="cloze">指數形式</span>；不同文字按<span class="cloze">字母順序</span>排列</td><td class="border p-2">$2\\times x\\times x=2x^2$<br>$3\\times a\\times x\\times p\\times z=3apxz$</td></tr>
    <tr><td class="border p-2">文字 ÷ 數字</td><td class="border p-2">寫成分數形式（乘以倒數）</td><td class="border p-2">$x\\div 4=x\\times\\frac{1}{4}=\\frac{x}{4}$</td></tr>
  </table>
  <h4 class="font-bold mt-3 mb-1">以符號代表數學式</h4>
  <ul class="list-disc pl-5">
    <li>$n$ 為整數：偶數 <span class="cloze">$2n$</span>，奇數 <span class="cloze">$2n+1$</span>。</li>
    <li>連續三整數：<span class="cloze">$n-1,\\ n,\\ n+1$</span> 或 $n,\\ n+1,\\ n+2$。</li>
    <li>連續三偶數或三奇數：<span class="cloze">$n-2,\\ n,\\ n+2$</span>。</li>
    <li>正方形邊長 $x$：周長 <span class="cloze">$4x$</span>，面積 <span class="cloze">$x^2$</span>。</li>
    <li>矩形兩邊長 $x, y$：周長 <span class="cloze">$2(x+y)$</span>，面積 <span class="cloze">$xy$</span>。</li>
  </ul>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-1">數學小知識：丟番圖的歲數</h4>
  <p>古希臘數學以幾何為主，約第三、四世紀丟番圖（Diophantus）開創代數研究，致力於一次、二次與高次方程式的解法，著有《數論》，有「代數之父」之稱。</p>
  <p>墓誌銘：生命的 $\\frac16$ 為少年，$\\frac1{12}$ 為青年，$\\frac17$ 為獨身；婚後 5 年生子，兒子只活了他一半的年紀，且比他早 4 年去世。他活了幾歲？</p>
  <p>設活了 $x$ 歲：$$\\frac{x}{6}+\\frac{x}{12}+\\frac{x}{7}+5+\\frac{x}{2}+4=x$$ 得 $x=$ <span class="cloze">84</span>（歲）。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-1">【依題意以符號列式】講解一</h4>
  <ol class="list-decimal pl-5">
    <li>糖果 $y$ 顆平均分給同學，每人 6 顆後剩 3 顆，同學幾位？<br>解：<span class="cloze">$\\frac{y-3}{6}$</span> 位。</li>
    <li>長方形周長 50，長為 $x$，面積為何？<br>解：寬 $=25-x$，面積 <span class="cloze">$x(25-x)$</span>。</li>
    <li>雞蛋一打 $x$ 元，買 20 顆要多少元？<br>解：$x\\div12\\times20=$ <span class="cloze">$\\frac53x$</span> 元。</li>
  </ol>
  <h4 class="font-bold mt-3 mb-1">練習一</h4>
  <ol class="list-decimal pl-5">
    <li>奇鼎國中福利社將成本 $x$ 元的優酪乳加六成為定價，再以定價打 8 折賣給學生，每罐是賺或賠？<br>解：售價 $x\\times1.6\\times0.8=1.28x$，每罐<span class="cloze">賺 $0.28x$ 元</span>。</li>
    <li>王建民用過的棒球手套按原價打 6 折賣 $x$ 元，原價多少？<br>解：$x\\div0.6=$ <span class="cloze">$\\frac53x$</span> 元。</li>
    <li>邱薏仁買 5 支原子筆，一打 $a$ 元，付 100 元可找回多少？<br>解：$100-5\\times\\frac{a}{12}=$ <span class="cloze">$100-\\frac{5}{12}a$</span> 元。</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力二：一次式的運算</h3>
  <p><b>加減法：</b><span class="cloze">同類項</span>才能相加減。</p>
  <p>$2x+3y-x+2y-5=(2x-x)+(3y+2y)-5=x+5y-5$</p>
  <p class="mt-2"><b>一次式的型態：</b>以 $3x-5$（一元一次式）為例</p>
  <table class="border-collapse">
    <tr><td class="border p-2">$3$</td><td class="border p-2"><span class="cloze">係數</span></td></tr>
    <tr><td class="border p-2">$x$</td><td class="border p-2"><span class="cloze">變數</span></td></tr>
    <tr><td class="border p-2">$3x$</td><td class="border p-2"><span class="cloze">變數項</span></td></tr>
    <tr><td class="border p-2">$-5$</td><td class="border p-2"><span class="cloze">常數項</span></td></tr>
  </table>
  <h4 class="font-bold mt-3 mb-1">乘除法與運算三律</h4>
  <ul class="list-disc pl-5">
    <li>交換律：<span class="cloze">$a\\times b=b\\times a$</span></li>
    <li>結合律：<span class="cloze">$a\\times(b\\times c)=(a\\times b)\\times c$</span></li>
    <li>分配律：<span class="cloze">$a\\times(b\\pm c)=ab\\pm ac$</span></li>
    <li>除法：將除式變為<span class="cloze">倒數</span>再相乘，如 $4x\\div\\frac85=4x\\cdot\\frac58=\\frac{5x}{2}$</li>
  </ul>
  <h4 class="font-bold mt-3 mb-1">去括號</h4>
  <p>由左到右，<span class="cloze">先乘除後加減</span>；先小括號、再中括號、最後大括號。括號前是減號，去括號後括號內要<span class="cloze">變號</span>。</p>
  <p>$$5x-\\{7x-[3x+2-(2x-3)]\\}=5x-\\{7x-[x+5]\\}=-x+5$$</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-1">【一次式的化簡】講解一</h4>
  <table class="w-full border-collapse">
    <tr><th class="border p-2">題目</th><th class="border p-2">解</th></tr>
    <tr><td class="border p-2">(1) $(-6x)\\div(-\\frac23)$</td><td class="border p-2">$6x\\times\\frac32=$ <span class="cloze">$9x$</span></td></tr>
    <tr><td class="border p-2">(2) $(-8y)\\div4-3$</td><td class="border p-2"><span class="cloze">$-2y-3$</span></td></tr>
    <tr><td class="border p-2">(3) $(x-1)-(8x-4)$</td><td class="border p-2">$x-1-8x+4=$ <span class="cloze">$-7x+3$</span></td></tr>
    <tr><td class="border p-2">(4) $2(3x-1)+(5x-2)$</td><td class="border p-2">$6x-2+5x-2=$ <span class="cloze">$11x-4$</span></td></tr>
    <tr><td class="border p-2">(5) $-4(y-2)-(8-4y)$</td><td class="border p-2">$-4y+8-8+4y=$ <span class="cloze">$0$</span></td></tr>
    <tr><td class="border p-2">(6) $(-7x+8)\\div(-4)$</td><td class="border p-2"><span class="cloze">$\\frac74x-2$</span></td></tr>
  </table>
  <p class="mt-2"><b>漫談：</b>一次式化簡只做兩件事：<span class="cloze">去括號</span>、<span class="cloze">合併同類項</span>。</p>
  <h4 class="font-bold mt-3 mb-1">練習一</h4>
  <ol class="list-decimal pl-5">
    <li>$3(2x-3)-4(3x+2)=6x-9-12x-8=$ <span class="cloze">$-6x-17$</span></li>
    <li>$(-\\frac12)(-10x)+(3x-5)=5x+3x-5=$ <span class="cloze">$8x-5$</span></li>
    <li>$\\frac{x}{3}-2(\\frac15+\\frac12x)+\\frac14=\\frac{x}{3}-\\frac25-x+\\frac14=$ <span class="cloze">$-\\frac23x-\\frac{3}{20}$</span></li>
    <li>$x-\\frac{x}{2}+\\frac{x}{4}-\\frac{x}{8}+\\frac{x}{16}=\\frac{16x-8x+4x-2x+x}{16}=$ <span class="cloze">$\\frac{11}{16}x$</span></li>
    <li>$6-2(4x-5)+3(3+x)=6-8x+10+9+3x=$ <span class="cloze">$-5x+25$</span></li>
    <li>$\\frac{4x-1}{5}-\\frac{1-2x}{3}+\\frac{-3x}{4}=\\frac{48x-12-20+40x-45x}{60}=$ <span class="cloze">$\\frac{43x-32}{60}$</span></li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力三：一元一次方程式的應用</h3>
  <p><b>標準式：</b><span class="cloze">$ax+b=0$</span>（$a\\neq0$）稱為一元一次方程式。</p>
  <h4 class="font-bold mt-2 mb-1">討論 $ax+b=0$ 的解（根）</h4>
  <table class="w-full border-collapse">
    <tr><th class="border p-2">條件</th><th class="border p-2">解</th><th class="border p-2">類型</th></tr>
    <tr><td class="border p-2">$a\\neq0$</td><td class="border p-2"><span class="cloze">$x=-\\frac{b}{a}$</span></td><td class="border p-2">恰有一解</td></tr>
    <tr><td class="border p-2">$a=0,\\ b=0$</td><td class="border p-2">$x$ 為任意數</td><td class="border p-2"><span class="cloze">無限多解</span>（恆等式）</td></tr>
    <tr><td class="border p-2">$a=0,\\ b\\neq0$</td><td class="border p-2">沒有任何 $x$ 成立</td><td class="border p-2"><span class="cloze">無解</span>（矛盾方程式）</td></tr>
  </table>
  <h4 class="font-bold mt-3 mb-1">等量公理（若 $a=b$）</h4>
  <ul class="list-disc pl-5">
    <li>等量加減法：<span class="cloze">$a\\pm c=b\\pm c$</span></li>
    <li>等量乘法：<span class="cloze">$a\\times c=b\\times c$</span></li>
    <li>等量除法：<span class="cloze">$a\\div c=b\\div c\\ (c\\neq0)$</span></li>
  </ul>
  <svg viewBox="0 0 300 130" class="w-full max-w-sm" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M40 45H260M150 45V110M120 110H180M60 45L35 85H85Z M240 45L215 85H265Z"/>
    <g fill="currentColor" stroke="none" font-size="16" text-anchor="middle"><text x="60" y="105">a + c</text><text x="240" y="105">b + c</text><text x="150" y="30">兩邊同加，仍然平衡</text></g>
  </svg>
  <h4 class="font-bold mt-3 mb-1">應用問題解題步驟</h4>
  <p>認清問題 → 詳列已知條件 → 以符號代表未知數 → 列出方程式 → 解方程式 → <span class="cloze">驗算</span> → 選擇答案或作答</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-1">數學小知識：方程式名詞的由來</h4>
  <ul class="list-disc pl-5">
    <li>16 世紀法國數學家韋達有系統地用符號表示未知量與已知量；「含未知數的等式」拉丁語為 aequatio，英文為 equation。</li>
    <li>17 世紀前後代數傳入中國，equation 譯為「相等式」。</li>
    <li>19 世紀中葉，李善蘭與偉烈亞力翻譯德摩根的代數著作，借用中國古代的「方程」一詞。</li>
    <li>1873 年華蘅芳與傅蘭雅合譯《代數學》，譯為「方程式」。</li>
    <li>1934 年中國數學會審定「方程」與「方程式」意義相通。</li>
  </ul>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-1">【解一元一次方程式】講解一</h4>
  <ol class="list-decimal pl-5">
    <li>$2x-3=x+3$ 與 $x-a=2-ax$ 有相同解，求 $a$。<br>解：$x=6$，代入 $6-a=2-6a$，<span class="cloze">$a=-\\frac45$</span>。</li>
    <li>$2x+3=\\frac32-\\frac{1-x}{4}$ 與 $3(x-2a)-2(x+1)=1$ 有相同解，求 $a$。<br>解：$8x+12=6-(1-x)$，$x=-1$；代入得 $-3-6a=1$，<span class="cloze">$a=-\\frac23$</span>。</li>
    <li>$\\frac14\\{\\frac13[\\frac15(\\frac12+x)]\\}=1$，求 $x$。<br>解：依序同乘 4、3、5：$\\frac12+x=60$，<span class="cloze">$x=59\\frac12$</span>。</li>
  </ol>
  <h4 class="font-bold mt-3 mb-1">練習一</h4>
  <ol class="list-decimal pl-5">
    <li>$3[x-(2x-\\frac a3)]=2x$ 與 $\\frac{3x+a}{12}-\\frac{1-5x}{8}=2$ 有相同解，求 $x$。<br>解：第一式得 $a=5x$，代入第二式 $\\frac{8x}{12}-\\frac{1-5x}{8}=2$，同乘 24：$16x-3+15x=48$，<span class="cloze">$x=\\frac{51}{31}$</span>。</li>
    <li>$\\frac15\\{\\frac14[\\frac13(\\frac12x-1)-2]-3\\}=-4$。<br>解：依序同乘 5、移項、同乘 4、移項、同乘 3：$\\frac12x-1=-198$，<span class="cloze">$x=-394$</span>。</li>
    <li>$1.3=\\frac{0.38}{0.2}-\\frac{0.09x-0.18}{0.9}$。<br>解：$1.3=1.9-(0.1x-0.2)$，$0.1x=0.8$，<span class="cloze">$x=8$</span>。</li>
  </ol>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-1">【一元一次方程式的應用】講解二</h4>
  <ol class="list-decimal pl-5">
    <li>濃度 75% 的酒精加入 15 公升水後變為 60%，原有溶液幾公升？<br>解：$0.75x=0.6(x+15)$，<span class="cloze">$x=60$</span> 公升。</li>
    <li>用繩子量空水池深度：折兩折剩 $2\\frac12$ 公尺，折三折不足 1 公尺，繩長多少？<br>解：$\\frac x2-2\\frac12=\\frac x3+1$，$\\frac x6=\\frac72$，<span class="cloze">$x=21$</span> 公尺。</li>
    <li>王建民公仔按定價七五折賣出賠 80 元，九折賣出賺 220 元，定價 $x$ 元，求成本。<br>解：$0.75x+80=0.9x-220$，$x=2000$，成本 <span class="cloze">1580</span> 元。</li>
  </ol>
  <h4 class="font-bold mt-3 mb-1">練習二</h4>
  <ol class="list-decimal pl-5">
    <li>澳洲紅酒中酒精是水的 3 倍，法國紅酒中水是酒精的 5 倍，要混成酒精與水各半的酒 14 公升，各取幾公升？<br>解：$\\frac34x+\\frac16(14-x)=7$，$x=8$。<span class="cloze">澳洲 8 公升、法國 6 公升</span>。</li>
    <li>建銘用所有錢的 $\\frac13$ 買 2 只同價手錶，再用剩下的 $\\frac12$ 買 3 枝萬寶龍筆，剩 200000 元，每只錶多少？<br>解：$x-(\\frac13x+\\frac23x\\cdot\\frac12)=200000$，$x=600000$，每只 <span class="cloze">100000</span> 元。</li>
    <li>分配宿舍：8 人一間空一間房；6 人一間有 8 人沒房住，學生幾人？<br>解：$8(x-1)=6x+8$，$x=8$，學生 <span class="cloze">56</span> 人。</li>
  </ol>
</div>
`,

traps: `
<li class="${TP}">⚠️ 列方程式時，把想求的數設為 $x$，依題目條件逐一寫成式子，不要被文字敘述的枝節困住。</li>
<li class="${TP}">⚠️ 括號前的負號要讓括號內每一項變號：$-(-3x+4)=3x-4$。</li>
<li class="${TP}">⚠️ 分數線有括號的作用，前面是減號時整個分子都要變號：$\\frac{-3(2x+4)}{6}-\\frac{-2(3x+4)}{6}=\\frac{-6x-12+6x+8}{6}=-\\frac23$。</li>
<li class="${TP}">⚠️ 「化簡式子」沒有等號，不能用等量公理直接同乘去分母，要用通分並保留分母。</li>
<li class="${TP}">⚠️ 解方程式去分母時，每一項（包含常數項）都要乘到。</li>
<li class="${TP}">⚠️ 等量除法的除數不可為 0。</li>
<li class="${TP}">⚠️ 解題小偏方：多層括號方程式可由外而內依序同乘，不必先全部展開。</li>
<li class="${TP}">⚠️ 大多數應用題「問什麼就設什麼為 $x$」；有時改設其他量更簡單，最後記得換回題目所問。</li>
<li class="${TP}">⚠️ 打 8 折是乘以 0.8；由折後價求原價要除以 0.8。加六成是乘以 1.6。</li>
<li class="${TP}">⚠️ 連續偶數或奇數相差 2。設中間數為 $n$ 常可讓常數互相抵消。</li>
<li class="${TP}">⚠️ 先加薪 8% 再減薪 8% 不會回到原薪，因為兩次的基準不同。</li>
<li class="${TP}">⚠️ 時鐘問題：分針每分鐘走 $6^\\circ$，時針每分鐘走 $0.5^\\circ$。</li>
`,

lab: `
<div class="${BC}">
  <h3 class="font-bold mb-2">方程式求解器：ax + b = cx + d</h3>
  <div class="grid grid-cols-4 gap-2">
    <label>a<input data-eq="a" type="number" value="2" class="${IN}"></label>
    <label>b<input data-eq="b" type="number" value="-3" class="${IN}"></label>
    <label>c<input data-eq="c" type="number" value="1" class="${IN}"></label>
    <label>d<input data-eq="d" type="number" value="3" class="${IN}"></label>
  </div>
  <div data-eq-out class="mt-3 whitespace-pre-line"></div>
  <svg data-eq-line viewBox="0 0 320 60" class="w-full" stroke="currentColor"></svg>
</div>
<div class="${BC}">
  <h3 class="font-bold mb-2">時鐘夾角模擬器</h3>
  <div class="grid grid-cols-3 gap-2">
    <label>時 (1~12)<input data-ck="h" type="number" min="1" max="12" step="1" value="7" class="${IN}"></label>
    <label>分 (0~59)<input data-ck="m" type="number" min="0" max="59" step="1" value="23" class="${IN}"></label>
    <label>目標夾角<input data-ck="t" type="number" min="0" max="180" value="84" class="${IN}"></label>
  </div>
  <svg data-ck-face viewBox="0 0 200 200" class="w-48 mx-auto" fill="none" stroke="currentColor"></svg>
  <div data-ck-out class="mt-2 whitespace-pre-line"></div>
</div>
`,

labInit(root) {
  const $ = (s) => root.querySelector(s);
  const read = (el) => (el.value.trim() === '' ? NaN : Number(el.value));
  const gcd = (x, y) => (y ? gcd(y, x % y) : Math.abs(x));
  const fmt = (v) => String(Math.round(v * 10000) / 10000);

  const solve = () => {
    const [a, b, c, d] = ['a', 'b', 'c', 'd'].map((k) => read($(`[data-eq="${k}"]`)));
    const out = $('[data-eq-out]');
    const line = $('[data-eq-line]');
    line.innerHTML = '';
    if (![a, b, c, d].every(Number.isFinite)) { out.textContent = '請輸入四個數字'; return; }
    const A = a - c, B = d - b;
    let text = `移項合併：${fmt(A)}x = ${fmt(B)}\n`;
    if (Math.abs(A) < 1e-9) {
      out.textContent = text + (Math.abs(B) < 1e-9 ? '無限多解（恆等式）' : '無解（矛盾方程式）');
      return;
    }
    const x = B / A;
    let frac = '';
    if (Number.isInteger(A) && Number.isInteger(B) && !Number.isInteger(x)) {
      const g = gcd(A, B), sign = A < 0 ? -1 : 1;
      frac = `${(sign * B) / g}/${(sign * A) / g} ≈ `;
    }
    text += `x = ${frac}${fmt(x)}\n驗算：左式 ${fmt(a * x + b)}，右式 ${fmt(c * x + d)}`;
    out.textContent = text;
    const R = Math.max(5, Math.ceil(Math.abs(x) * 1.2));
    const px = 160 + (x / R) * 140;
    line.innerHTML = `<line x1="10" y1="30" x2="310" y2="30"/><line x1="160" y1="24" x2="160" y2="36"/>
      <circle cx="${px}" cy="30" r="5" fill="currentColor"/>
      <g fill="currentColor" stroke="none" font-size="11" text-anchor="middle">
      <text x="20" y="50">${-R}</text><text x="160" y="50">0</text><text x="300" y="50">${R}</text><text x="${px}" y="18">x</text></g>`;
  };

  const mixed = (n) => {
    const q = Math.floor(n / 11), r = Math.round(n - q * 11);
    if (r === 0) return `${q}`;
    return q ? `${q} 又 ${r}/11` : `${r}/11`;
  };

  const clock = () => {
    const h = read($('[data-ck="h"]'));
    const m = read($('[data-ck="m"]'));
    const t = read($('[data-ck="t"]'));
    const face = $('[data-ck-face]');
    const out = $('[data-ck-out]');
    if (!Number.isInteger(h) || h < 1 || h > 12 || !(m >= 0 && m < 60)) {
      face.innerHTML = ''; out.textContent = '請輸入正確的時間'; return;
    }
    const ha = (h % 12) * 30 + m * 0.5, ma = m * 6;
    let diff = Math.abs(ha - ma);
    if (diff > 180) diff = 360 - diff;
    const hand = (deg, len, w) => {
      const r = (deg * Math.PI) / 180;
      return `<line x1="100" y1="100" x2="${100 + len * Math.sin(r)}" y2="${100 - len * Math.cos(r)}" stroke-width="${w}" stroke-linecap="round"/>`;
    };
    let nums = '';
    for (let i = 1; i <= 12; i++) {
      const r = (i * Math.PI) / 6;
      nums += `<text x="${100 + 76 * Math.sin(r)}" y="${105 - 76 * Math.cos(r)}">${i}</text>`;
    }
    face.innerHTML = `<circle cx="100" cy="100" r="92" stroke-width="2"/><g fill="currentColor" stroke="none" font-size="13" text-anchor="middle">${nums}</g>${hand(ha, 45, 5)}${hand(ma, 66, 2)}`;
    let text = `${h} 時 ${m} 分的夾角：${fmt(diff)}°`;
    if (t >= 0 && t <= 180) {
      const base = (h % 12) * 30;
      const found = [];
      [-360, 0, 360].forEach((k) => [t, -t].forEach((s) => {
        const v = (base + s + k) / 5.5;
        if (v >= 0 && v < 60 && !found.some((u) => Math.abs(u - v) < 1e-9)) found.push(v);
      }));
      found.sort((p, q) => p - q);
      const label = (v) => (Number.isInteger(t) ? mixed(Math.round(v * 11)) : fmt(v));
      text += `\n${h} 時內夾角為 ${t}° 的時刻：` + (found.length ? found.map((v) => `${h} 時 ${label(v)} 分`).join('、') : '無');
    }
    out.textContent = text;
  };

  root.querySelectorAll('[data-eq]').forEach((el) => el.addEventListener('input', solve));
  root.querySelectorAll('[data-ck]').forEach((el) => el.addEventListener('input', clock));
  solve();
  clock();
},

questions: [
// 十分鐘即時練習：能力一
{ id: 'math4-1', src: '十分鐘即時練習（以符號列式）', q: `人輔、紀晴、小鐘一起唱 KTV 花了 800 元，又共同買飲料花了 $x$ 元，每人平均分攤多少元？`, img: '', opts: [`$800+x$`, `$\\frac{800}{3}+x$`, `$800+\\frac{x}{3}$`, `$\\frac{800+x}{3}$`], ans: 3, exp: `總花費 $800+x$ 元，由 3 人平分，每人 $\\frac{800+x}{3}$ 元。` },
{ id: 'math4-2', src: '十分鐘即時練習（以符號列式）', q: `維尼爺爺比爸爸大 40 歲，爸爸年齡是維尼的 2 倍。若維尼今年 $x$ 歲，爺爺幾歲？`, img: '', opts: [`$x+40$`, `$(x+40)\\times2$`, `$2x+40$`, `$2\\times40+x$`], ans: 2, exp: `爸爸 $2x$ 歲，爺爺 $2x+40$ 歲。` },
{ id: 'math4-3', src: '十分鐘即時練習（以符號列式）', q: `小嫻在資訊展用 $x$ 元買了一臺打 85 折的電腦，原售價為多少？`, img: '', opts: [`$\\frac{x}{85}$ 元`, `$\\frac{100}{85}x$ 元`, `$0.85x$ 元`, `$8.5x$ 元`], ans: 1, exp: `原價 $\\times\\frac{85}{100}=x$，故原價 $=\\frac{100}{85}x$ 元。` },
{ id: 'math4-4', src: '十分鐘即時練習（以符號列式）', q: `樂透彩券每注 50 元，阿贏下了 $x$ 注後口袋還有 200 元，原有多少元？`, img: '', opts: [`$50x-200$`, `$50x+200$`, `$200-50x$`, `$\\frac{50}{x}+200$`], ans: 1, exp: `花掉 $50x$ 元，加上剩下的 200 元，原有 $50x+200$ 元。` },
{ id: 'math4-5', src: '十分鐘即時練習（以符號列式）', q: `大諒哥的身高是小亮哥的 $\\frac{11}{9}$ 倍少 9 公分。若小亮哥身高 $x$ 公分，大諒哥身高幾公分？`, img: '', opts: [`$\\frac{11x-9}{9}$`, `$\\frac{11x}{9}-1$`, `$\\frac{11x}{9}-9$`, `$\\frac{11}{9}(x-9)$`], ans: 2, exp: `先取 $x$ 的 $\\frac{11}{9}$ 倍，再減 9：$\\frac{11x}{9}-9$。` },
// 十分鐘即時練習：能力二
{ id: 'math4-6', src: '十分鐘即時練習（一次式運算）', q: `下列選項何者正確？`, img: '', opts: [`$-(x-2)=-x-2$`, `$(3x-1)\\times4=12x-1$`, `$-2(-3x+4)=6x+8$`, `$-3(2x-1)=-6x+3$`], ans: 3, exp: `(A) 應為 $-x+2$；(B) 應為 $12x-4$；(C) 應為 $6x-8$；(D) 正確。` },
{ id: 'math4-7', src: '十分鐘即時練習（一次式運算）', q: `化簡 $\\frac{x+2}{2}+\\frac{x-1}{3}$。`, img: '', opts: [`$5x+4$`, `$\\frac{x+4}{6}$`, `$\\frac{5x+4}{6}$`, `$x+4$`], ans: 2, exp: `$\\frac{3(x+2)+2(x-1)}{6}=\\frac{5x+4}{6}$` },
{ id: 'math4-8', src: '十分鐘即時練習（一次式運算）', q: `梯形上底 $(3a-1)$ 公分、下底 $(5a-3)$ 公分、高 8 公分，面積為多少平方公分？`, img: '', opts: [`$16a-8$`, `$32a-16$`, `$16a-4$`, `$32a-4$`], ans: 1, exp: `$\\frac{[(3a-1)+(5a-3)]\\times8}{2}=4(8a-4)=32a-16$` },
{ id: 'math4-9', src: '十分鐘即時練習（一次式運算）', q: `化簡 $\\frac{1+x}{2}+\\frac{2-x}{3}-\\frac{x-2}{4}$。`, img: '', opts: [`$\\frac{-x+16}{9}$`, `$\\frac{-x+16}{12}$`, `$\\frac{-x+20}{9}$`, `$\\frac{-x+20}{12}$`], ans: 3, exp: `$\\frac{6(1+x)+4(2-x)-3(x-2)}{12}=\\frac{6+6x+8-4x-3x+6}{12}=\\frac{-x+20}{12}$` },
{ id: 'math4-10', src: '十分鐘即時練習（一次式運算）', q: `如圖，矩形長 10，左邊分成 2 與 3 兩段，上邊從左上角量起長 $x$。求斜線三角形面積。`, img: `<svg viewBox="0 0 260 150" class="w-full max-w-xs" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="30" y="20" width="200" height="100"/><path d="M30 60L110 20L230 120Z" fill="currentColor" fill-opacity="0.2"/><g fill="currentColor" stroke="none" font-size="14" text-anchor="middle"><text x="70" y="14">x</text><text x="18" y="45">2</text><text x="18" y="95">3</text><text x="130" y="140">10</text></g></svg>`, opts: [`$\\frac32x+10$`, `$\\frac32x-85$`, `$\\frac{x}{2}+10$`, `$\\frac{x}{2}-85$`], ans: 0, exp: `矩形面積 $10\\times5=50$。扣掉三個直角三角形：<br>左上 $\\frac{2x}{2}=x$，右上 $\\frac{5(10-x)}{2}$，左下 $\\frac{3\\times10}{2}=15$。<br>$50-x-\\frac{5(10-x)}{2}-15=\\frac32x+10$` },
// 十分鐘即時練習：能力三
{ id: 'math4-11', src: '十分鐘即時練習（方程式應用）', q: `3 個連續整數的和比最大數的 2 倍多 20，最小數為多少？`, img: '', opts: [`17`, `19`, `21`, `23`], ans: 2, exp: `設最小數 $x$：$x+(x+1)+(x+2)=2(x+2)+20$<br>$3x+3=2x+24$，$x=21$。` },
{ id: 'math4-12', src: '十分鐘即時練習（方程式應用）', q: `小明拿一張 30 元折價券和 200 元買電影票，學生票打 8 折，售票員找他 30 元。電影票定價多少？`, img: '', opts: [`250 元`, `260 元`, `280 元`, `300 元`], ans: 0, exp: `設定價 $x$ 元：$200+30-0.8x=30$，$0.8x=200$，$x=250$。` },
{ id: 'math4-13', src: '十分鐘即時練習（方程式應用）', q: `一個二位數的數字和為 8，十位與個位對調後的新數比原數大 18，原數為何？`, img: '', opts: [`53`, `35`, `26`, `62`], ans: 1, exp: `設個位數字 $x$，十位數字 $8-x$：<br>$10(8-x)+x+18=10x+(8-x)$<br>$98-9x=9x+8$，$x=5$，原數 35。` },
{ id: 'math4-14', src: '十分鐘即時練習（方程式應用）', q: `奇鼎貿易公司用 1800 元買進每個成本 $a$ 元的玻璃杯 $b$ 個。先以每個 $(a+5)$ 元售出 20 個，再改以每個 $(a+4)$ 元出售，全部售完共賺 420 元，則 $a=$？`, img: '', opts: [`18`, `28`, `38`, `43`], ans: 0, exp: `$20(a+5)+(a+4)(b-20)-ab=420$<br>展開得 $4b+20=420$，$b=100$。<br>由 $ab=1800$，得 $a=18$。` },
{ id: 'math4-15', src: '十分鐘即時練習（方程式應用）', q: `解方程式 $\\frac15\\{\\frac14[\\frac13(\\frac12+x)]\\}=1$，則 $x=$？`, img: '', opts: [`$\\frac{93}{2}$`, `$\\frac{107}{2}$`, `$\\frac{119}{2}$`, `$\\frac{121}{2}$`], ans: 2, exp: `依序同乘 5、4、3：$\\frac12+x=60$，$x=59\\frac12=\\frac{119}{2}$。` },
// 基本觀念題
{ id: 'math4-16', src: '基本觀念題', q: `一個非最簡分數，分子與分母的和是 119，約分後為 $\\frac{4}{13}$，原分數為何？`, img: '', opts: [`$\\frac{28}{91}$`, `$\\frac{91}{28}$`, `$\\frac{11}{119}$`, `$\\frac{119}{11}$`], ans: 0, exp: `設分數為 $\\frac{4x}{13x}$：$4x+13x=119$，$x=7$，原分數 $\\frac{28}{91}$。` },
{ id: 'math4-17', src: '基本觀念題', q: `奇鼎國中新生編班，若每班 38 人會多出 15 人；若每班 40 人會不足 25 人。新生共有多少人？`, img: '', opts: [`375`, `575`, `775`, `975`], ans: 2, exp: `設有 $x$ 班：$38x+15=40x-25$，$x=20$。<br>新生 $38\\times20+15=775$ 人。` },
{ id: 'math4-18', src: '基本觀念題', q: `一年三班共 32 人，某次段考數學及格人數比語文及格人數多 4 人，兩科都及格人數是語文及格人數的一半。若數學及格 20 人，兩科都不及格有幾人？`, img: '', opts: [`2`, `4`, `6`, `8`], ans: 1, exp: `語文及格 $20-4=16$ 人，兩科都及格 8 人。<br>至少一科及格 $20+16-8=28$ 人，都不及格 $32-28=4$ 人。` },
{ id: 'math4-19', src: '基本觀念題', q: `四年前母親年齡的 2 倍等於兒子年齡的 5 倍；四年後母親年齡是兒子的 2 倍。若四年前母親 $x$ 歲，四年後兒子幾歲？`, img: '', opts: [`16`, `20`, `22`, `24`], ans: 3, exp: `四年前兒子 $\\frac25x$ 歲。<br>$x+8=2(\\frac25x+8)$，$\\frac x5=8$，$x=40$。<br>四年後兒子 $\\frac25\\times40+8=24$ 歲。` },
{ id: 'math4-20', src: '基本觀念題', q: `段考有 25 題選擇題，答對得 4 分，答錯倒扣 1 分，不答不給分。阿匾只做 20 題得 60 分，答對幾題？`, img: '', opts: [`23 題`, `21 題`, `18 題`, `16 題`], ans: 3, exp: `設答對 $x$ 題，答錯 $20-x$ 題：<br>$4x-(20-x)=60$，$5x=80$，$x=16$。` },
{ id: 'math4-21', src: '基本觀念題', q: `姊妹相差 3 歲，若妹妹今年 $a$ 歲，姊姊今年幾歲？`, img: '', opts: [`$a+3$`, `$a-3$`, `$3a$`, `$\\frac a3$`], ans: 0, exp: `姊姊比妹妹大 3 歲，故為 $a+3$ 歲。` },
{ id: 'math4-22', src: '基本觀念題', q: `鋼筆價格是原子筆的 15 倍，原子筆一枝 $x$ 元，鋼筆一枝幾元？`, img: '', opts: [`$x+15$`, `$15x$`, `$\\frac{x}{15}$`, `$x-15$`], ans: 1, exp: `鋼筆價格 $=x\\times15=15x$ 元。` },
{ id: 'math4-23', src: '基本觀念題', q: `曉琪和小鼎都有 $x$ 元，曉琪把一半的錢給小鼎，小鼎就有多少元？`, img: '', opts: [`$2x$`, `$\\frac12x$`, `$\\frac32x$`, `$\\frac52x$`], ans: 2, exp: `$x+\\frac12x=\\frac32x$ 元。` },
{ id: 'math4-24', src: '基本觀念題', q: `算式 $\\frac{2x+1}{3x-2}$ 中，$x$ 為下列何數時其值最小？`, img: '', opts: [`$0$`, `$-4$`, `$-\\frac12$`, `$\\frac12$`], ans: 3, exp: `逐一代入：(A) $-\\frac12$；(B) $\\frac12$；(C) $0$；(D) $-4$。故 $x=\\frac12$ 時最小。` },
{ id: 'math4-25', src: '基本觀念題', q: `小奇 30 秒跑完操場一圈。小奇與小鼎同時同地反向起跑，12 秒後相遇，小鼎跑一圈需幾秒？`, img: '', opts: [`18`, `20`, `22`, `24`], ans: 1, exp: `設小鼎需 $x$ 秒。12 秒內兩人合跑一圈：$\\frac{12}{30}+\\frac{12}{x}=1$<br>$\\frac{12}{x}=\\frac35$，$x=20$。` },
// 溫故歷屆基測試題
{ id: 'math4-26', src: '溫故歷屆基測試題（95 基測一）', q: `某捐血中心四月捐血人數比三月少 30 人，其中男性比三月增加 $\\frac15$，女性減少 $\\frac17$。三月共 2040 人，男性 $x$ 人，下列何式可表示兩月人數差異？`, img: '', opts: [`$\\frac15x-\\frac17(2040-x)=-30$`, `$\\frac15x-\\frac17(2040-x)=30$`, `$\\frac15x+\\frac17(2040-x)=-30$`, `$\\frac15x+\\frac17(2040-x)=30$`], ans: 0, exp: `三月女性 $2040-x$ 人。男性增加 $\\frac15x$，女性減少 $\\frac17(2040-x)$，總變化為 $-30$：<br>$\\frac15x-\\frac17(2040-x)=-30$` },
{ id: 'math4-27', src: '溫故歷屆基測試題（95 基測二）', q: `安安買 2 張全票與 3 張學生票共付 155 元。學生票每張 $x$ 元，全票比學生票貴 15 元，下列何式正確？`, img: '', opts: [`$155-3x=2(x+15)$`, `$155-3x=2(x-15)$`, `$155-3(x-15)=2x$`, `$155-3(x+15)=2x$`], ans: 0, exp: `全票 $x+15$ 元：$2(x+15)+3x=155$，即 $155-3x=2(x+15)$。` },
{ id: 'math4-28', src: '溫故歷屆基測試題（91 基測二）', q: `如圖，ㄅ、ㄆ、ㄇ、ㄈ是四個長方形，哪一個的面積「不是」$6x$？`, img: `<svg viewBox="0 0 280 230" class="w-full max-w-xs" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 30H260V55H20Z M20 55H140V105H20Z M140 55H180V215H140Z M180 55H260V175H180Z"/><g fill="currentColor" stroke="none" font-size="13" text-anchor="middle"><text x="140" y="20">6x</text><text x="140" y="48">ㄅ</text><text x="10" y="47">1</text><text x="10" y="85">2</text><text x="80" y="72">3x</text><text x="80" y="92">ㄆ</text><text x="160" y="72">x</text><text x="160" y="110">ㄇ</text><text x="160" y="165">6</text><text x="220" y="72">2x</text><text x="220" y="120">ㄈ</text><text x="272" y="120">3x</text></g></svg>`, opts: [`ㄅ`, `ㄆ`, `ㄇ`, `ㄈ`], ans: 3, exp: `ㄅ $6x\\times1=6x$；ㄆ $3x\\times2=6x$；ㄇ $x\\times6=6x$；ㄈ $2x\\times3x=6x^2$。` },
{ id: 'math4-29', src: '溫故歷屆基測試題（91 基測一）', q: `阿裕與小譚年薪相同。小譚第二年加薪 8%，第三年減薪 8%；阿裕年薪一直不變。第三年誰的年薪較多？`, img: '', opts: [`阿裕較多`, `小譚較多`, `兩人一樣多`, `無法判斷`], ans: 0, exp: `設原年薪 $x$ 元，小譚 $x\\times1.08\\times0.92=0.9936x$，小於 $x$，故阿裕較多。` },
{ id: 'math4-30', src: '溫故歷屆基測試題（91 基測一）', q: `百貨公司將原價 $x$ 元的衣服改為 $(\\frac35x+1)$ 元出售，下列何者可作促銷標語？`, img: '', opts: [`原價打三折再加 1 元`, `原價打三五折再加 1 元`, `原價打四折再加 1 元`, `原價打六折再加 1 元`], ans: 3, exp: `$\\frac35=0.6$，即打六折後再加 1 元。` },
{ id: 'math4-31', src: '溫故歷屆基測試題（92 基測一）', q: `照相館底片沖洗費 70 元／卷，$3\\times5$ 照片沖洗費 4 元／張，週年慶兩者皆打九折。守守沖洗一卷底片及若干張照片，共付 189 元，洗了幾張照片？`, img: '', opts: [`33`, `34`, `35`, `36`], ans: 2, exp: `$0.9(70+4x)=189$，$70+4x=210$，$x=35$。` },
{ id: 'math4-32', src: '溫故歷屆基測試題（92 基測二）', q: `研磨機運轉 20 秒後開始研磨，之後每 10 秒磨掉 50 公克咖啡豆。要磨掉 $x$ 公克需運轉幾秒？`, img: '', opts: [`$\\frac{x}{50}\\times10+20$`, `$\\frac{x}{50}\\times10-20$`, `$\\frac{x}{10}\\times50+20$`, `$\\frac{x}{10}\\times50-20$`], ans: 0, exp: `研磨時間 $\\frac{x}{50}\\times10$ 秒，加上起始 20 秒。` },
{ id: 'math4-33', src: '溫故歷屆基測試題（95 基測二）', q: `甲化簡 $\\frac{3x-7}{6}+\\frac{5x-9}{4}$：①乘以 24 得 $4(3x-7)+6(5x-9)$ ②得 $12x-28+30x-54$ ③得 $42x-82$。<br>乙化簡 $\\frac{2x+1}{3}-\\frac{-3x+2}{2}$：①乘以 6 得 $2(2x+1)-3(-3x+2)$ ②得 $4x+2+9x+6$ ③得 $13x+8$。<br>下列判斷何者正確？`, img: '', opts: [`甲、乙都正確`, `甲、乙都錯誤`, `甲正確，乙錯誤`, `甲錯誤，乙正確`], ans: 1, exp: `甲錯在步驟①：式子沒有等號，直接乘以 24 會改變式子的值。正解 $\\frac{2(3x-7)+3(5x-9)}{12}=\\frac{21x-41}{12}$。<br>乙同樣在步驟①去掉了分母，步驟②又變號錯誤。正解 $\\frac{4x+2+9x-6}{6}=\\frac{13x-4}{6}$。` },
{ id: 'math4-34', src: '溫故歷屆基測試題（94 基測二）', q: `母親和大華共 110 公斤，父親和小明共 120 公斤，大華比小明重 3 公斤。父親比母親重幾公斤？`, img: '', opts: [`7`, `10`, `13`, `17`], ans: 2, exp: `設小明 $x$ 公斤，大華 $x+3$。母親 $107-x$，父親 $120-x$。<br>相差 $(120-x)-(107-x)=13$ 公斤。` },
{ id: 'math4-35', src: '溫故歷屆基測試題', q: `小明以 8 折買文具共花 $x$ 元，若沒有優待，原本應付多少元？`, img: '', opts: [`$x\\times\\frac{8}{10}$`, `$x\\div\\frac{8}{10}$`, `$2+x$`, `$8+x$`], ans: 1, exp: `設原價 $y$ 元：$y\\times\\frac{8}{10}=x$，故 $y=x\\div\\frac{8}{10}$。` },
// 模擬學力基測試題
{ id: 'math4-36', src: '模擬學力基測試題', q: `從甲地到乙地，A 車時速 96 公里，B 車時速 64 公里。A 車需 3 分 20 秒，B 車需多久？`, img: '', opts: [`5 分`, `6 分`, `7 分`, `8 分`], ans: 0, exp: `距離相同。設 B 車需 $x$ 秒：$96\\times\\frac{200}{3600}=64\\times\\frac{x}{3600}$<br>$x=300$ 秒，即 5 分。` },
{ id: 'math4-37', src: '模擬學力基測試題', q: `父親現年是兒子的 5 倍，6 年後是兒子的 3 倍，父親現年幾歲？`, img: '', opts: [`28 歲`, `29 歲`, `30 歲`, `31 歲`], ans: 2, exp: `設兒子 $x$ 歲：$5x+6=3(x+6)$，$x=6$，父親 $5x=30$ 歲。` },
{ id: 'math4-38', src: '模擬學力基測試題', q: `$n$ 為正整數，若 $1+2+3+\\cdots+n=36$，則 $n=$？`, img: '', opts: [`5`, `6`, `7`, `8`], ans: 3, exp: `$\\frac{n(n+1)}{2}=36$，$n(n+1)=72=8\\times9$，故 $n=8$。` },
{ id: 'math4-39', src: '模擬學力基測試題', q: `若 $(2\\frac12+4\\frac34)\\times x\\times\\frac12=9\\frac23$，求 $x$。`, img: '', opts: [`$\\frac35$`, `$\\frac53$`, `$\\frac38$`, `$\\frac83$`], ans: 3, exp: `$\\frac{29}{4}\\times x\\times\\frac12=\\frac{29}{3}$，$\\frac{29}{8}x=\\frac{29}{3}$，$x=\\frac83$。` },
{ id: 'math4-40', src: '模擬學力基測試題', q: `上午 9 時 T 次火車南下，2 小時後 S 次火車從同站南下。T 時速 60 公里，S 時速 75 公里，S 在下午幾時追上 T？`, img: '', opts: [`下午 5 時`, `下午 7 時`, `下午 9 時`, `下午 11 時`], ans: 1, exp: `設 T 開出 $t$ 小時後被追上：$60t=75(t-2)$，$t=10$。<br>9 時加 10 小時為 19 時，即下午 7 時。` },
{ id: 'math4-41', src: '模擬學力基測試題', q: `7 點到 7 點半之間，時針與分針夾角 $84^\\circ$ 時，大約是 7 點幾分？`, img: '', opts: [`7 點 21 分`, `7 點 23 分`, `7 點 25 分`, `7 點 27 分`], ans: 1, exp: `設 7 點 $x$ 分，時針在 $210+0.5x$ 度，分針在 $6x$ 度。<br>$210-5.5x=84$，$x=\\frac{252}{11}=22\\frac{10}{11}$，約 7 點 23 分。` },
{ id: 'math4-42', src: '模擬學力基測試題', q: `棒球隊已賽 60 場，勝率 50%。應再連贏幾場，勝率才變為 60%？`, img: '', opts: [`12 場`, `13 場`, `14 場`, `15 場`], ans: 3, exp: `已勝 30 場。$\\frac{30+n}{60+n}=\\frac{60}{100}$，$30+n=36+0.6n$，$n=15$。` },
{ id: 'math4-43', src: '模擬學力基測試題', q: `$n$ 為正整數，且 $\\frac{47}{5}\\times(\\frac{4}{47}+\\frac{n}{141})$ 也是正整數，則 $n$ 除以 15 的餘數為何？`, img: '', opts: [`3`, `5`, `7`, `9`], ans: 0, exp: `原式 $=\\frac45+\\frac{n}{15}=\\frac{12+n}{15}$ 為正整數，故 $n=15k+3$（$k\\ge0$ 的整數），餘數 3。` },
{ id: 'math4-44', src: '模擬學力基測試題', q: `將 4% 的糖水 3.125 公升稀釋成 1%，要加多少公升水？`, img: '', opts: [`$7\\frac38$`, `$9\\frac38$`, `$11\\frac38$`, `$13\\frac38$`], ans: 1, exp: `糖量不變：$3.125\\times4\\%=(3.125+x)\\times1\\%$<br>$12.5=3.125+x$，$x=9.375=9\\frac38$。` },
{ id: 'math4-45', src: '模擬學力基測試題', q: `一角的補角是其餘角的 3 倍，此角幾度？`, img: '', opts: [`$35^\\circ$`, `$45^\\circ$`, `$55^\\circ$`, `$65^\\circ$`], ans: 1, exp: `設此角 $x^\\circ$：$180-x=3(90-x)$，$2x=90$，$x=45$。` },
// 進階練習題
{ id: 'math4-46', src: '進階練習題', q: `光偉需要 60% 食鹽水 400 g，實驗室有 20%、40%、80% 食鹽水各 100 g、200 g、300 g，可如何調配？`, img: '', opts: [`20% 與 40% 全部混合再加 100 g 水`, `40% 100 g 與 80% 300 g 混合`, `20% 與 80% 全部混合`, `40% 200 g 與 80% 200 g 混合`], ans: 3, exp: `(A) $\\frac{20+80}{400}=25\\%$<br>(B) $\\frac{40+240}{400}=70\\%$<br>(C) $\\frac{20+240}{400}=65\\%$<br>(D) $\\frac{80+160}{400}=60\\%$，符合。` },
{ id: 'math4-47', src: '進階練習題', q: `大同公司原定每天（24 小時）生產 $x$ 臺洗衣機，因限電進度落後。若每天生產 80 臺，一天半可趕上進度；若每天生產 90 臺，16 小時可趕上。$x=$？`, img: '', opts: [`72`, `76`, `80`, `84`], ans: 0, exp: `兩種方式補回的落後量相同：$(80-x)\\times\\frac32=(90-x)\\times\\frac{16}{24}$<br>$120-\\frac32x=60-\\frac23x$，$\\frac56x=60$，$x=72$。` },
{ id: 'math4-48', src: '進階練習題', q: `線段 $\\overline{AB}=a$，藤條長 $x$ 公分。藤條 4 折後比 $\\overline{AB}$ 短 1 公分，3 折後比 $\\overline{AB}$ 長 $\\frac12$ 公分，可列出哪個方程式？`, img: '', opts: [`$4x-a-1=3x-a+\\frac12$`, `$4x+1=3x-\\frac12$`, `$\\frac x4+1=\\frac x3-\\frac12$`, `$\\frac x4-1=\\frac x3+\\frac12$`], ans: 2, exp: `$\\frac x4=a-1$ 得 $a=\\frac x4+1$；$\\frac x3=a+\\frac12$ 得 $a=\\frac x3-\\frac12$。<br>故 $\\frac x4+1=\\frac x3-\\frac12$。` },
{ id: 'math4-49', src: '進階練習題', q: `每個立可帶比 4 枝原子筆便宜 10 元，3 個立可帶與 2 枝原子筆共 278 元。衍紹帶 150 元，下列哪一種是他可買到最多的組合？`, img: '', opts: [`2 個立可帶、1 枝原子筆`, `1 個立可帶、2 枝原子筆`, `1 個立可帶、3 枝原子筆`, `2 個立可帶、2 枝原子筆`], ans: 2, exp: `設原子筆每枝 $x$ 元，立可帶 $4x-10$ 元：$3(4x-10)+2x=278$，$x=22$，立可帶 78 元。<br>四組金額依序為 178、122、144、200 元。不超過 150 元且買得最多的是 (C)。` },
{ id: 'math4-50', src: '進階練習題', q: `皮鞋成本 $x$ 元，加四成為定價，再按定價七五折售出，可賺 100 元。每雙定價多少？`, img: '', opts: [`3200`, `2800`, `2400`, `2200`], ans: 1, exp: `$1.4x\\times0.75-x=100$，$0.05x=100$，$x=2000$。<br>定價 $2000\\times1.4=2800$ 元。` },
{ id: 'math4-51', src: '進階練習題', q: `化簡 $6-\\frac{3(x-1)}{2}+\\frac{2x-3}{3}$。`, img: '', opts: [`$\\frac{5x}{6}+39$`, `$\\frac{-5x}{6}+39$`, `$\\frac{5x+39}{6}$`, `$\\frac{-5x+39}{6}$`], ans: 3, exp: `$\\frac{36-9(x-1)+2(2x-3)}{6}=\\frac{36-9x+9+4x-6}{6}=\\frac{-5x+39}{6}$` },
{ id: 'math4-52', src: '進階練習題', q: `曉琪中午 12 點過後不久，在分針與時針成 $60^\\circ$ 角時外出吃飯；不到 1 點回來時，兩針又成 $60^\\circ$ 角。她出去幾分鐘？`, img: '', opts: [`$45\\frac{11}{21}$`, `$45\\frac{5}{21}$`, `$43\\frac{7}{11}$`, `$43\\frac{6}{11}$`], ans: 2, exp: `分針每分鐘比時針多走 $5.5^\\circ$。<br>外出：$5.5x=60$，$x=\\frac{120}{11}$。<br>回來：$360-5.5y=60$，$y=\\frac{600}{11}$。<br>相差 $\\frac{480}{11}=43\\frac{7}{11}$ 分。` },
{ id: 'math4-53', src: '進階練習題', q: `五個連續偶數的和比最大數的 4 倍少 2，最小數為何？`, img: '', opts: [`14`, `12`, `10`, `8`], ans: 2, exp: `設五數為 $x-4, x-2, x, x+2, x+4$，和為 $5x$。<br>$5x=4(x+4)-2$，$x=14$，最小數 $14-4=10$。` },
{ id: 'math4-54', src: '進階練習題', q: `若方程式 $(a+3)x+2a-b+7=0$ 無解，下列何者正確？`, img: '', opts: [`$a=-3$`, `$a=-2$`, `$a=-1$`, `$a=0$`], ans: 0, exp: `無解需 $x$ 係數為 0 且常數項不為 0：<br>$a+3=0$ 得 $a=-3$；且 $2(-3)-b+7\\neq0$，即 $b\\neq1$。` },
{ id: 'math4-55', src: '進階練習題', q: `數學學期成績：平時 40%、期中 30%、期末 30%。小嵐平時 85 分、期中 50 分，期末要幾分學期成績才有 70 分？`, img: '', opts: [`65`, `70`, `76`, `80`], ans: 1, exp: `$85\\times0.4+50\\times0.3+0.3x=70$<br>$49+0.3x=70$，$x=70$。` }
]
};
