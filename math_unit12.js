window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';
var TD = 'border border-slate-300 dark:border-slate-600 px-2 py-1 text-center';

var IMG_FARM12 = '<svg viewBox="0 0 270 215" class="w-full max-w-sm" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor">' +
  '<rect x="20" y="10" width="125" height="100" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
  '<rect x="90" y="55" width="120" height="130" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
  '<rect x="90" y="55" width="55" height="55" fill="#94a3b8" fill-opacity="0.55" stroke="currentColor" stroke-width="1.5"/>' +
  '<text x="117" y="87" text-anchor="middle">x</text>' +
  '<line x1="149" y1="10" x2="149" y2="55" stroke="currentColor"/><text x="153" y="36">9公尺</text>' +
  '<line x1="214" y1="110" x2="214" y2="185" stroke="currentColor"/><text x="218" y="152">15公尺</text>' +
  '<line x1="20" y1="116" x2="90" y2="116" stroke="currentColor"/><text x="55" y="130" text-anchor="middle">14公尺</text>' +
  '<line x1="145" y1="190" x2="210" y2="190" stroke="currentColor"/><text x="177" y="205" text-anchor="middle">13公尺</text>' +
  '</svg>';

window.MATH_DATA.math12 = {
  notes: `
<div class="${BC}">
<h3 class="font-bold text-lg mb-2">📌 Unit 12 一元二次方程式｜能力指標（A-4-05）</h3>
<ul class="list-disc pl-5 space-y-1">
<li>能在具體情境中認識一元二次方程式，並理解其解的意義。</li>
<li>能利用因式分解來解一元二次方程式。</li>
<li>能利用配方法解一元二次方程式。</li>
<li>能認識判別式，並利用公式解來解一元二次方程式。</li>
<li>能利用一元二次方程式解應用問題。</li>
</ul>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">能力一：一元二次方程式的解法</h3>
<h4 class="font-bold mb-1">一、一元二次方程式的意義</h4>
<p class="mb-2">一個方程式中只含有<span class="cloze">一個未知數 $x$</span>，且未知數的最高次數為<span class="cloze">二次</span>，稱為一元二次方程式。標準式：</p>
<p class="mb-2">$$ax^2+bx+c=0\\quad(a\\neq 0)$$</p>
<ul class="list-disc pl-5 space-y-1">
<li>使<b>方程式等號成立</b>的數，稱為方程式的<span class="cloze">解</span>。</li>
<li>使<b>多項式的值為零</b>的數，稱為多項式的<span class="cloze">根</span>。</li>
<li>一元二次方程式的解，就是所對應的二次多項式的根，所以也稱此類方程式的解為<span class="cloze">根</span>。</li>
</ul>
</div>

<div class="${BC}">
<h4 class="font-bold mb-1">二、一元二次方程式的解法</h4>
<p class="mb-2">常見三種解法：【因式分解法】、【配方法】、【公式解法】；另外運用<span class="cloze">判別式</span>探討兩根的特性，並討論<span class="cloze">根與係數</span>的關係。</p>

<h4 class="font-bold mt-3 mb-1">（一）因式分解法</h4>
<p class="mb-1">運用【提出公因式法】、【平方差公式】、【完全平方公式】、【十字交乘法】解題，先<b>移項使右邊為 0</b>，再利用「若 $AB=0$，則 $A=0$ 或 $B=0$」。</p>
<table class="w-full text-sm border-collapse mb-2">
<tr><td class="${TD}">提出公因式</td><td class="${TD}">$ax^2+bx=x(ax+b)$</td></tr>
<tr><td class="${TD}">平方差公式</td><td class="${TD}"><span class="cloze">$a^2-b^2=(a+b)(a-b)$</span></td></tr>
<tr><td class="${TD}">完全平方公式</td><td class="${TD}"><span class="cloze">$a^2\\pm 2ab+b^2=(a\\pm b)^2$</span></td></tr>
<tr><td class="${TD}">十字交乘法</td><td class="${TD}">$acx^2+(ad+bc)x+bd=(ax+b)(cx+d)$</td></tr>
</table>

<div class="${TP} mb-2">
<b>【講解一】</b>用因式分解法求根：(1) $4x=3x^2$　(2) $x^2-9=0$　(3) $x^2-6x+9=0$　(4) $6x^2-13x+5=0$<br>
(1) $3x^2-4x=0\\Rightarrow x(3x-4)=0\\Rightarrow x=0$ 或 $\\dfrac43$<br>
(2) $(x-3)(x+3)=0\\Rightarrow x=3$ 或 $-3$<br>
(3) $(x-3)^2=0\\Rightarrow x=3$（重根）<br>
(4) $(2x-1)(3x-5)=0\\Rightarrow x=\\dfrac12$ 或 $\\dfrac53$
</div>
<div class="${TP}">
<b>【練習一】</b>用因式分解法求根：(1) $(x+8)(x-9)=(8-x)(9+x)+56$　(2) $12x^2-23x=24$　(3) $3(x-2)^2-3=0$<br>
(1) 展開：$x^2-x-72=72-x-x^2+56\\Rightarrow 2x^2-200=0\\Rightarrow x^2=100\\Rightarrow x=10$ 或 $-10$<br>
(2) $12x^2-23x-24=0\\Rightarrow(3x-8)(4x+3)=0\\Rightarrow x=\\dfrac83$ 或 $-\\dfrac34$<br>
(3) $3(x-2)^2=3\\Rightarrow(x-2)^2=1\\Rightarrow x-2=\\pm1\\Rightarrow x=3$ 或 $1$
</div>
</div>

<div class="${BC}">
<h4 class="font-bold mb-1">（二）配方法</h4>
<p class="mb-2">常用於不能用十字交乘法或無法求解的方程式；係數較大時，配方法有時比因式分解容易。</p>
<h5 class="font-bold mb-1">1. 平方根解一元二次方程式的三種形式</h5>
<table class="w-full text-sm border-collapse mb-3">
<tr><td class="${TD}">類型</td><td class="${TD}">型一：$x^2=k$</td><td class="${TD}">型二：$(x+h)^2=k$</td><td class="${TD}">型三：$(ax+p)^2=q$</td></tr>
<tr><td class="${TD}">解</td><td class="${TD}"><span class="cloze">$x=\\pm\\sqrt{k}$</span></td><td class="${TD}"><span class="cloze">$x=-h\\pm\\sqrt{k}$</span></td><td class="${TD}"><span class="cloze">$x=\\dfrac{-p\\pm\\sqrt{q}}{a}$</span></td></tr>
</table>
<p class="mb-2 text-sm">（以上皆需 $k\\ge0$、$q\\ge0$ 才有實數解。）</p>

<h5 class="font-bold mb-1">2. 配方法步驟：標準式 $ax^2+bx+c=0\\ (a\\neq0)$</h5>
<ol class="list-decimal pl-5 space-y-1 mb-3">
<li>方程式：$ax^2+bx+c=0$</li>
<li>兩邊同除以 $a$：$x^2+\\dfrac bax+\\dfrac ca=0$</li>
<li>常數項移到右邊：$x^2+\\dfrac bax=-\\dfrac ca$</li>
<li>兩邊同加<span class="cloze">$\\left(\\dfrac{b}{2a}\\right)^2$</span>：$x^2+2\\cdot x\\cdot\\dfrac b{2a}+\\left(\\dfrac b{2a}\\right)^2=-\\dfrac ca+\\left(\\dfrac b{2a}\\right)^2$</li>
<li>左式化為完全平方：$\\left(x+\\dfrac b{2a}\\right)^2=\\dfrac{b^2-4ac}{4a^2}$</li>
<li>當 $b^2-4ac\\ge0$：$x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$</li>
</ol>

<div class="${TP} mb-2">
<b>【講解二】</b>用配方法求根：(1) $x^2-40x+204=0$　(2) $3x^2-6x+1=0$　(3) $x^2+6x=4891$<br>
(1) $x^2-40x=-204\\Rightarrow x^2-40x+20^2=-204+20^2\\Rightarrow(x-20)^2=196\\Rightarrow x=34$ 或 $6$<br>
(2) $x^2-2x=-\\dfrac13\\Rightarrow(x-1)^2=\\dfrac23\\Rightarrow x-1=\\pm\\dfrac{\\sqrt6}{3}\\Rightarrow x=\\dfrac{3\\pm\\sqrt6}{3}$<br>
(3) $x^2+6x+3^2=4891+9\\Rightarrow(x+3)^2=4900\\Rightarrow x+3=\\pm70\\Rightarrow x=67$ 或 $-73$
</div>
<div class="${TP}">
<b>【練習二】</b>(1) 將 $2x^2-6x-1=0$ 配方成 $(x+p)^2=q$，求 $p+2q$。(2) 設 $x^2+bx+3=0$ 可推得 $(x-3)^2=k$，求 $b+k$。<br>
(1) $x^2-3x=\\dfrac12\\Rightarrow x^2-3x+\\dfrac94=\\dfrac12+\\dfrac94\\Rightarrow\\left(x-\\dfrac32\\right)^2=\\dfrac{11}4$，故 $p=-\\dfrac32,\\ q=\\dfrac{11}4$，$p+2q=-\\dfrac32+\\dfrac{11}2=4$。<br>
(2) $(x-3)^2=k\\Rightarrow x^2-6x+(9-k)=0$，比較得 $b=-6,\\ 9-k=3\\Rightarrow k=6$，$b+k=0$。
</div>
</div>

<div class="${BC}">
<h4 class="font-bold mb-1">（三）公式解與判別式</h4>
<p class="mb-2">將標準式配方後得到公式，稱為<b>公式解</b>：</p>
<p class="mb-2">$$x=\\dfrac{-b\\pm\\sqrt{D}}{2a},\\qquad D=\\underline{\\;b^2-4ac\\;}$$</p>
<p class="mb-2">其中 $D=b^2-4ac$ 稱為<span class="cloze">判別式</span>，用於判斷根的形式：</p>
<table class="w-full text-sm border-collapse mb-3">
<tr><td class="${TD}">判別式</td><td class="${TD}">$D>0$</td><td class="${TD}">$D=0$</td><td class="${TD}">$D<0$</td><td class="${TD}">$D\\ge0$</td></tr>
<tr><td class="${TD}">根的情況</td><td class="${TD}"><span class="cloze">兩相異實根</span></td><td class="${TD}"><span class="cloze">兩根相等（重根）</span></td><td class="${TD}"><span class="cloze">沒有實數解</span></td><td class="${TD}"><span class="cloze">有實數解</span></td></tr>
</table>
<div class="flex flex-wrap gap-4 justify-center mb-3 text-xs text-center">
<div><svg viewBox="0 0 120 90" width="120" height="90" fill="none"><line x1="5" y1="60" x2="115" y2="60" stroke="#94a3b8"/><path d="M15 10 Q60 130 105 10" stroke="#2563eb" stroke-width="2"/><circle cx="31" cy="60" r="3" fill="#dc2626"/><circle cx="89" cy="60" r="3" fill="#dc2626"/></svg><div>$D>0$：與 $x$ 軸交於兩點</div></div>
<div><svg viewBox="0 0 120 90" width="120" height="90" fill="none"><line x1="5" y1="60" x2="115" y2="60" stroke="#94a3b8"/><path d="M15 10 Q60 110 105 10" stroke="#2563eb" stroke-width="2"/><circle cx="60" cy="60" r="3" fill="#dc2626"/></svg><div>$D=0$：與 $x$ 軸相切</div></div>
<div><svg viewBox="0 0 120 90" width="120" height="90" fill="none"><line x1="5" y1="60" x2="115" y2="60" stroke="#94a3b8"/><path d="M15 10 Q60 70 105 10" stroke="#2563eb" stroke-width="2"/></svg><div>$D<0$：與 $x$ 軸不相交</div></div>
</div>

<div class="${TP} mb-2">
<b>【講解三】</b>(1) $2(x-1)(x-3)=5x$　(2) $3x^2-3x+1=0$　(3) 設 $x^2+(k+2)x+2k+1=0$ 的兩根相等，求 $k$。<br>
(1) $2x^2-13x+6=0$，$D=(-13)^2-4\\cdot2\\cdot6=121>0$，$x=\\dfrac{13\\pm11}{4}=6$ 或 $\\dfrac12$。<br>
(2) $D=(-3)^2-4\\cdot3\\cdot1=-3<0$，無實數解。<br>
(3) 兩根相等 $\\Rightarrow D=0$：$(k+2)^2-4(2k+1)=k^2-4k=0\\Rightarrow k(k-4)=0\\Rightarrow k=0$ 或 $4$。
</div>
<div class="${TP}">
<b>【練習三】</b>(1) $x^2-3x=3$　(2) $2x^2+9x+15=0$　(3) 設 $ax^2+ax+2=0$ 兩根相等，求 $a$。<br>
(1) $x^2-3x-3=0$，$D=9+12=21>0$，$x=\\dfrac{3\\pm\\sqrt{21}}{2}$。<br>
(2) $D=81-120=-39<0$，無實數解。<br>
(3) $D=a^2-8a=0\\Rightarrow a=0$ 或 $8$，但 $a\\neq0$（否則不是二次方程式），故 $a=8$。
</div>
</div>

<div class="${BC}">
<h4 class="font-bold mb-1">三、一元二次方程式的【根】與【係數】關係</h4>
<p class="mb-2">設 $\\alpha,\\beta$ 為 $ax^2+bx+c=0$ 的兩根，則 $ax^2+bx+c=a(x-\\alpha)(x-\\beta)$，兩邊除以 $a$ 並比較係數：</p>
<p class="mb-2">$$x^2+\\dfrac bax+\\dfrac ca=x^2-(\\alpha+\\beta)x+\\alpha\\beta\\ \\Rightarrow\\ \\alpha+\\beta=\\underline{\\;-\\dfrac ba\\;},\\quad \\alpha\\beta=\\underline{\\;\\dfrac ca\\;}$$</p>
<p class="mb-2">反之，以 $\\alpha,\\beta$ 為兩根的二次方程式（首項係數 1）為 <span class="cloze">$x^2-(\\alpha+\\beta)x+\\alpha\\beta=0$</span>。</p>
<table class="w-full text-sm border-collapse mb-3">
<tr><td class="${TD}">$\\alpha^2+\\beta^2$</td><td class="${TD}">$(\\alpha+\\beta)^2-2\\alpha\\beta$</td></tr>
<tr><td class="${TD}">$(\\alpha-\\beta)^2$</td><td class="${TD}">$(\\alpha+\\beta)^2-4\\alpha\\beta$</td></tr>
<tr><td class="${TD}">$\\alpha^2\\beta+\\alpha\\beta^2$</td><td class="${TD}">$\\alpha\\beta(\\alpha+\\beta)$</td></tr>
<tr><td class="${TD}">$\\dfrac1\\alpha+\\dfrac1\\beta$</td><td class="${TD}">$\\dfrac{\\alpha+\\beta}{\\alpha\\beta}$</td></tr>
<tr><td class="${TD}">$\\dfrac\\beta\\alpha+\\dfrac\\alpha\\beta$</td><td class="${TD}">$\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}$</td></tr>
<tr><td class="${TD}">$(\\alpha-k)(\\beta-k)$</td><td class="${TD}">$\\alpha\\beta-k(\\alpha+\\beta)+k^2$</td></tr>
</table>

<div class="${TP} mb-2">
<b>【講解四】</b>設 $\\alpha,\\beta$ 為 $x^2+4x-9=0$ 的兩根，求：(1) $\\alpha^2\\beta+\\alpha\\beta^2$　(2) $(\\alpha-3)(\\beta-3)$　(3) $\\dfrac\\beta\\alpha+\\dfrac\\alpha\\beta$<br>
$\\alpha\\beta=-9,\\ \\alpha+\\beta=-4$。<br>
(1) $\\alpha\\beta(\\alpha+\\beta)=(-9)(-4)=36$<br>
(2) $\\alpha\\beta-3(\\alpha+\\beta)+9=-9+12+9=12$<br>
(3) $\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\dfrac{16+18}{-9}=-\\dfrac{34}{9}$
</div>
<div class="${TP}">
<b>【練習四】</b>設 $\\alpha,\\beta$ 為 $x^2+5x+3=0$ 的兩根，求：(1) $\\dfrac1\\alpha+\\dfrac1\\beta$　(2) $(\\alpha-\\beta)^2$　(3) $(\\alpha-1)(\\beta-1)$<br>
$\\alpha+\\beta=-5,\\ \\alpha\\beta=3$。<br>
(1) $\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=-\\dfrac53$<br>
(2) $(\\alpha+\\beta)^2-4\\alpha\\beta=25-12=13$<br>
(3) $\\alpha\\beta-(\\alpha+\\beta)+1=3+5+1=9$
</div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">能力二：一元二次方程式的應用</h3>
<p class="mb-2">解題步驟（可隨時<b>驗算</b>）：</p>
<div class="flex flex-wrap items-center gap-2 text-sm mb-3">
<span class="${TP}">① 設定未知數（以 $x$ 表示）</span>→<span class="${TP}">② 列出方程式</span>→<span class="${TP}">③ 解方程式</span>→<span class="${TP}">④ 判斷並作答</span>
</div>
<p class="text-sm mb-3">④ 判斷：長度、面積、人數、年齡等必須為<b>正數</b>，不合題意的根要捨去。</p>

<div class="${TP} mb-2">
<b>【講解一】</b>佈告欄長 400 公分、寬 300 公分，四周黏上一條等寬的紙條當框，使面積增加 12%，求紙條寬。
<div class="my-2"><svg viewBox="0 0 260 190" class="w-full max-w-xs" fill="currentColor" font-size="11"><rect x="30" y="15" width="200" height="150" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="55" y="40" width="150" height="100" fill="#94a3b8" fill-opacity="0.4" stroke="currentColor"/><text x="130" y="95" text-anchor="middle">400 × 300</text><text x="42" y="30" text-anchor="middle">x</text><text x="130" y="180" text-anchor="middle">400 + 2x</text></svg></div>
設紙條寬 $x$ 公分：$(2x+400)(2x+300)-400\\times300=400\\times300\\times12\\%$<br>
$4x^2+1400x=14400\\Rightarrow x^2+350x-3600=0\\Rightarrow(x-10)(x+360)=0$<br>
$x=10$ 或 $-360$（不合）⇒ 紙條寬 <b>10 公分</b>。
</div>
<div class="${TP}">
<b>【練習一】</b>三個連續正偶數，第一、二兩數的積加上第二、三兩數的積等於 392，求此三數。<br>
設三數為 $x,\\ x+2,\\ x+4$：$x(x+2)+(x+2)(x+4)=392\\Rightarrow2x^2+8x+8=392\\Rightarrow x^2+4x-192=0$<br>
$(x-12)(x+16)=0\\Rightarrow x=12$ 或 $-16$（不合）⇒ 此三數為 <b>12、14、16</b>。
</div>
</div>

<div class="${BC}">
<h4 class="font-bold mb-1">📐 應用題常用關係式</h4>
<ul class="list-disc pl-5 space-y-1 text-sm">
<li>連續整數：$x,\\ x+1,\\ x+2$；連續偶（奇）數：$x,\\ x+2,\\ x+4$。</li>
<li>面積：長方形 $=$ 長 $\\times$ 寬；三角形 $=\\dfrac12\\times$ 底 $\\times$ 高；圓 $=\\pi r^2$。</li>
<li>直角三角形：$\\text{股}_1^2+\\text{股}_2^2=\\text{斜邊}^2$。</li>
<li>複利：本利和 $=$ 本金 $\\times(1+\\text{利率})^{\\text{期數}}$。</li>
<li>比例設法：比為 $4:5$，可設 $4x$、$5x$。</li>
</ul>
</div>
`,

  traps: `
<li class="${TP}">⚠️ 一元二次方程式的條件是 $a\\neq0$：題目若含參數 $a$（如 $ax^2+ax+2=0$），求出 $a=0$ 要捨去。</li>
<li class="${TP}">⚠️ 因式分解法要先<b>移項使右邊為 0</b>；不可以直接說「$x(x-2)=3\\Rightarrow x=3$ 或 $x-2=3$」。</li>
<li class="${TP}">⚠️ 解方程式時，<b>不可兩邊同除以含 $x$ 的式子</b>，例如 $(2x+5)(x+1)=(3x-2)(x+1)$ 若約掉 $(x+1)$ 會漏掉 $x=-1$。要移項後提公因式。</li>
<li class="${TP}">⚠️ 開平方別漏 $\\pm$：$(x-2)^2=1\\Rightarrow x-2=\\pm1$，有兩個根。</li>
<li class="${TP}">⚠️ 配方時，兩邊同加的是<b>一次項係數一半的平方</b>$\\left(\\dfrac b{2a}\\right)^2$；且二次項係數必須先化為 1。</li>
<li class="${TP}">⚠️ 公式解中 $-b$ 的符號：若 $b=-13$，則 $-b=13$；$D=b^2-4ac$ 中 $b^2$ 要加括號 $(-13)^2=169$。</li>
<li class="${TP}">⚠️ 判別式：$D>0$ 兩相異實根；$D=0$ 兩根相等；$D<0$ 無實數解；「有實數解」是 $D\\ge0$。</li>
<li class="${TP}">⚠️ 「兩根相等」$\\Rightarrow D=0$，求出參數後別忘了驗算 $a\\neq0$ 的限制。</li>
<li class="${TP}">⚠️ 根與係數：$\\alpha+\\beta=-\\dfrac ba$（有負號！），$\\alpha\\beta=\\dfrac ca$；$\\alpha^2+\\beta^2$ 必須用 $(\\alpha+\\beta)^2-2\\alpha\\beta$，不可寫成 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2$。</li>
<li class="${TP}">⚠️ 二次函數 $y=kx^2-2x+1$ 與 $x$ 軸不相交，需 $k\\neq0$ 且 $D<0$。</li>
<li class="${TP}">⚠️ 應用題算出兩個根後，要檢查是否符合題意（長度、年齡、人數為正，連續偶數要為偶數），不合的根要捨去。</li>
<li class="${TP}">⚠️ 含絕對值的方程式（如 $(x+1)^2+|x+1|-6=0$）可令 $t=|x+1|\\ge0$，解出 $t$ 後負值不合。</li>
<li class="${TP}">⚠️ 四次式如 $2(x+1)^4-11(x+1)^2+15=0$，可令 $t=(x+1)^2$ 降為二次，再還原並注意 $t\\ge0$。</li>
<li class="${TP}">⚠️ 解題小偏方：整數根問題，可由「兩根和」與「兩根積」配對（如 $x^2-30x+k=0$ 兩質數根和為 30）。</li>
<li class="${TP}">⚠️ 解題小偏方：若 $m$ 是方程式的根，把它代入方程式可得到「式子的值」（如 $9a^2-a=-7$），再整體代換，不必真的解出 $a$。</li>
`,

  lab: `
<div class="${BC}">
<h3 class="font-bold mb-2">🧮 實驗一：一元二次方程式求解器＋拋物線圖形</h3>
<p class="text-sm mb-2">輸入 $ax^2+bx+c=0$ 的係數，即時看到判別式、根、配方形式與圖形。</p>
<div class="grid grid-cols-3 gap-2 mb-2">
<label class="text-sm">a<input id="q12-a" type="number" step="any" value="2" class="${IN}"></label>
<label class="text-sm">b<input id="q12-b" type="number" step="any" value="-13" class="${IN}"></label>
<label class="text-sm">c<input id="q12-c" type="number" step="any" value="6" class="${IN}"></label>
</div>
<div id="q12-out1" class="text-sm space-y-1"></div>
<div id="q12-graph" class="mt-2"></div>
</div>
<div class="${BC}">
<h3 class="font-bold mb-2">🧮 實驗二：根與係數計算機</h3>
<p class="text-sm mb-2">輸入方程式 $ax^2+bx+c=0$，直接用根與係數算出各種對稱式的值。</p>
<div class="grid grid-cols-3 gap-2 mb-2">
<label class="text-sm">a<input id="q12-a2" type="number" step="any" value="1" class="${IN}"></label>
<label class="text-sm">b<input id="q12-b2" type="number" step="any" value="4" class="${IN}"></label>
<label class="text-sm">c<input id="q12-c2" type="number" step="any" value="-9" class="${IN}"></label>
</div>
<div id="q12-out2" class="text-sm space-y-1"></div>
</div>
`,

  labInit: function (root) {
    var $ = function (s) { return root.querySelector(s); };
    function fmt(n) {
      if (!isFinite(n)) return '—';
      var r = Math.round(n * 10000) / 10000;
      if (r === 0) r = 0;
      return String(r);
    }
    function val(id) {
      var v = parseFloat($(id).value);
      return isNaN(v) ? 0 : v;
    }
    function graph(a, b, c) {
      var D = b * b - 4 * a * c, vx = -b / (2 * a), vy = c - b * b / (4 * a);
      var half = Math.max(3, (D > 0 ? Math.sqrt(D) / (2 * Math.abs(a)) : 0) + 1.5);
      var x0 = vx - half, x1 = vx + half, W = 320, H = 210, p = 22;
      var i, x, y, pts = [], ymin = 0, ymax = 0;
      for (i = 0; i <= 80; i++) {
        x = x0 + (x1 - x0) * i / 80;
        y = a * x * x + b * x + c;
        pts.push([x, y]);
        ymin = Math.min(ymin, y);
        ymax = Math.max(ymax, y);
      }
      ymin = Math.min(ymin, vy);
      ymax = Math.max(ymax, vy);
      if (ymax - ymin < 1e-9) { ymax += 1; ymin -= 1; }
      var padY = (ymax - ymin) * 0.08;
      ymin -= padY;
      ymax += padY;
      var sx = function (v) { return p + (v - x0) / (x1 - x0) * (W - 2 * p); };
      var sy = function (v) { return H - p - (v - ymin) / (ymax - ymin) * (H - 2 * p); };
      var d = pts.map(function (q, k) {
        return (k ? 'L' : 'M') + sx(q[0]).toFixed(1) + ' ' + sy(q[1]).toFixed(1);
      }).join(' ');
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="w-full max-w-md" fill="currentColor" font-size="10">';
      s += '<line x1="' + (p / 2) + '" y1="' + sy(0) + '" x2="' + (W - p / 2) + '" y2="' + sy(0) + '" stroke="#94a3b8"/>';
      if (x0 <= 0 && x1 >= 0) {
        s += '<line x1="' + sx(0) + '" y1="' + (p / 2) + '" x2="' + sx(0) + '" y2="' + (H - p / 2) + '" stroke="#94a3b8"/>';
      }
      s += '<path d="' + d + '" fill="none" stroke="#2563eb" stroke-width="2"/>';
      s += '<circle cx="' + sx(vx) + '" cy="' + sy(vy) + '" r="3" fill="#16a34a"/>';
      if (D >= -1e-12) {
        var r = Math.sqrt(Math.max(D, 0)) / (2 * Math.abs(a));
        var roots = Math.abs(D) < 1e-12 ? [vx] : [vx - r, vx + r];
        roots.forEach(function (rt) {
          s += '<circle cx="' + sx(rt) + '" cy="' + sy(0) + '" r="4" fill="#dc2626"/>';
          s += '<text x="' + sx(rt) + '" y="' + (sy(0) - 8) + '" text-anchor="middle">' + fmt(rt) + '</text>';
        });
      }
      s += '</svg>';
      return s;
    }
    function render1() {
      var a = val('#q12-a'), b = val('#q12-b'), c = val('#q12-c');
      var out = $('#q12-out1'), g = $('#q12-graph');
      if (a === 0) {
        out.innerHTML = '⚠️ a 不可為 0（否則不是一元二次方程式）' + (b !== 0 ? '，此時為一次方程式，x = ' + fmt(-c / b) : '');
        g.innerHTML = '';
        return;
      }
      var D = b * b - 4 * a * c, h = [];
      h.push('方程式：' + fmt(a) + 'x² + ' + fmt(b) + 'x + ' + fmt(c) + ' = 0');
      h.push('判別式 D = b² − 4ac = ' + fmt(D));
      if (Math.abs(D) < 1e-12) {
        h.push('D = 0 → 兩根相等（重根）：x = ' + fmt(-b / (2 * a)));
      } else if (D > 0) {
        var r1 = (-b + Math.sqrt(D)) / (2 * a), r2 = (-b - Math.sqrt(D)) / (2 * a);
        h.push('D > 0 → 兩相異實根');
        h.push('x = (−b ± √D) / 2a = ' + fmt(r1) + ' 或 ' + fmt(r2));
      } else {
        h.push('D < 0 → 沒有實數解');
      }
      h.push('配方形式：(x + ' + fmt(b / (2 * a)) + ')² = ' + fmt(D / (4 * a * a)));
      h.push('兩根和 = −b/a = ' + fmt(-b / a) + '，兩根積 = c/a = ' + fmt(c / a));
      h.push('頂點 (' + fmt(-b / (2 * a)) + ', ' + fmt(c - b * b / (4 * a)) + ')（綠點），紅點為與 x 軸交點');
      out.innerHTML = h.map(function (t) { return '<div>' + t + '</div>'; }).join('');
      g.innerHTML = graph(a, b, c);
    }
    function render2() {
      var a = val('#q12-a2'), b = val('#q12-b2'), c = val('#q12-c2');
      var out = $('#q12-out2'), h = [];
      if (a === 0) {
        out.innerHTML = '⚠️ a 不可為 0';
        return;
      }
      var S = -b / a, P = c / a, D = b * b - 4 * a * c;
      if (D < 0) h.push('⚠️ D < 0，無實數根；以下僅為代數關係值。');
      h.push('α + β = −b/a = ' + fmt(S));
      h.push('αβ = c/a = ' + fmt(P));
      h.push('α² + β² = (α+β)² − 2αβ = ' + fmt(S * S - 2 * P));
      h.push('(α − β)² = (α+β)² − 4αβ = ' + fmt(S * S - 4 * P));
      h.push('α²β + αβ² = αβ(α+β) = ' + fmt(P * S));
      h.push('(α − 1)(β − 1) = αβ − (α+β) + 1 = ' + fmt(P - S + 1));
      h.push('(α − 3)(β − 3) = αβ − 3(α+β) + 9 = ' + fmt(P - 3 * S + 9));
      if (P !== 0) {
        h.push('1/α + 1/β = (α+β)/αβ = ' + fmt(S / P));
        h.push('β/α + α/β = ((α+β)² − 2αβ)/αβ = ' + fmt((S * S - 2 * P) / P));
      } else {
        h.push('αβ = 0，1/α + 1/β 無意義');
      }
      h.push('以 α、β 為根的方程式：x² − (' + fmt(S) + ')x + (' + fmt(P) + ') = 0');
      out.innerHTML = h.map(function (t) { return '<div>' + t + '</div>'; }).join('');
    }
    function update() { render1(); render2(); }
    root.querySelectorAll('input').forEach(function (el) {
      el.addEventListener('input', update);
    });
    update();
  },

  questions: [
    /* ========== 十分鐘即時練習（能力一） ========== */
    { id: 'math12-1', src: '十分鐘即時練習（能力一）', q: '請問 $(-3)$ 是下列哪一個方程式的根？', img: '',
      opts: ['$x^2-3x=0$', '$3x^2=0$', '$x^2+3x=0$', '$x^2+3=0$'], ans: 2,
      exp: '逐一求解：<br>(A) $x(x-3)=0\\Rightarrow x=0$ 或 $3$。<br>(B) $3x^2=0\\Rightarrow x=0$（重根）。<br>(C) $x(x+3)=0\\Rightarrow x=0$ 或 $-3$，故 $-3$ 是根。<br>(D) $x^2=-3$ 無實數解。<br>答案：(C)。' },
    { id: 'math12-2', src: '十分鐘即時練習（能力一）', q: '若 $x^2+8x=0$，則 $x=$？', img: '',
      opts: ['$-8,\\ 0$', '$8,\\ 0$', '$4,\\ 0$', '$-4,\\ 0$'], ans: 0,
      exp: '提出公因式：$x(x+8)=0\\Rightarrow x=0$ 或 $x=-8$。答案：(A)。' },
    { id: 'math12-3', src: '十分鐘即時練習（能力一）', q: '若有一數 $a$ 介於 $(5x-2)(x+2)=0$ 的兩根之間，則 $a$ 不可能是下列哪一個數？', img: '',
      opts: ['$1$', '$-1$', '$-\\dfrac32$', '$0$'], ans: 0,
      exp: '$(5x-2)(x+2)=0\\Rightarrow 5x-2=0$ 或 $x+2=0$，得 $x=\\dfrac25$ 或 $-2$。<br>$a$ 介於 $-2$ 與 $\\dfrac25$ 之間，即 $-2&lt;a<\\dfrac25$。<br>$1>\\dfrac25$，不在範圍內，故 $a$ 不可能是 $1$。答案：(A)。' },
    { id: 'math12-4', src: '十分鐘即時練習（能力一）', q: '設 $a$ 為實數，若方程式 $4x^2-12x+(a-3)=0$ 的兩根相等，則方程式 $ax^2-13x+3=0$ 的兩根為何？', img: '',
      opts: ['$\\dfrac13,\\ \\dfrac34$', '$\\dfrac14,\\ 1$', '$\\dfrac14,\\ \\dfrac43$', '$\\dfrac13,\\ 1$'], ans: 0,
      exp: '兩根相等 $\\Rightarrow D=0$：$(-12)^2-4\\cdot4(a-3)=0\\Rightarrow144-16a+48=0\\Rightarrow a=12$。<br>代入：$12x^2-13x+3=0\\Rightarrow(4x-3)(3x-1)=0\\Rightarrow x=\\dfrac34$ 或 $\\dfrac13$。答案：(A)。' },
    { id: 'math12-5', src: '十分鐘即時練習（能力一）', q: '下列哪一個方程式的解為<b>相異實根</b>？', img: '',
      opts: ['$x^2+4=0$', '$x^2+6x+9=0$', '$x^2-x+1=0$', '$x^2+2\\sqrt2\\,x+1=0$'], ans: 3,
      exp: '相異實根需 $D>0$：<br>(A) $D=0-16=-16<0$。<br>(B) $D=36-36=0$（重根）。<br>(C) $D=1-4=-3<0$。<br>(D) $D=(2\\sqrt2)^2-4=8-4=4>0$ ✓。答案：(D)。' },

    /* ========== 十分鐘即時練習（能力二） ========== */
    { id: 'math12-6', src: '十分鐘即時練習（能力二）', q: '有一正方形，若將其一邊長減少 3 公分，另一邊長變為原邊長的 2 倍，則所得新長方形的面積比原正方形的面積多 7 平方公分，則原正方形的邊長為多少公分？', img: '',
      opts: ['5 公分', '6 公分', '7 公分', '9 公分'], ans: 2,
      exp: '設原邊長 $x$ 公分，新長方形為 $(x-3)$ 與 $2x$：<br>$(x-3)\\cdot2x=x^2+7\\Rightarrow2x^2-6x=x^2+7\\Rightarrow x^2-6x-7=0$<br>$(x-7)(x+1)=0\\Rightarrow x=7$ 或 $-1$（不合）。答案：(C) 7 公分。' },
    { id: 'math12-7', src: '十分鐘即時練習（能力二）', q: '設一直角三角形有一股長為 24 公分，斜邊長比另一股長的 3 倍多 4 公分，則此三角形的面積為多少平方公分？', img: '',
      opts: ['360 平方公分', '260 平方公分', '165 平方公分', '84 平方公分'], ans: 3,
      exp: '設另一股長 $x$，斜邊 $3x+4$，由畢氏定理：$(3x+4)^2=x^2+24^2$<br>$9x^2+24x+16=x^2+576\\Rightarrow8x^2+24x-560=0\\Rightarrow x^2+3x-70=0$<br>$(x-7)(x+10)=0\\Rightarrow x=7$（$-10$ 不合）。<br>面積 $=\\dfrac12\\times7\\times24=84$（平方公分）。答案：(D)。' },
    { id: 'math12-8', src: '十分鐘即時練習（能力二）', q: '史老師出生於民國 63 年，經過 $3x$ 年，正好是民國 $(x-3)^2$ 年，則 $x=$？', img: '',
      opts: ['15', '14', '13', '12'], ans: 0,
      exp: '依題意列式：$63+3x=(x-3)^2\\Rightarrow x^2-9x-54=0$。<br>⚠️ 講義將展開寫成 $x^2-3x-54=0$（得 $x=9$），但代回檢驗：$63+27=90\\neq(9-3)^2=36$；且 $x^2-9x-54=0$ 的判別式 $81+216=297$ 不是完全平方，沒有整數解，也無法得到任何選項。因此原題數據可能有印刷誤差，此處依講義標準答案收錄為 (A)，請向老師確認題目原文。<br>解題步驟重點：設 $x$ → 年份相等列式 → 展開整理 → 因式分解 → 捨去負根。' },
    { id: 'math12-9', src: '十分鐘即時練習（能力二）', q: '一三角形，其底和對應高的比是 $4:5$，若面積為 90 平方公分，則此三角形的底和高相差多少公分？', img: '',
      opts: ['4 公分', '3 公分', '2 公分', '1 公分'], ans: 1,
      exp: '設底 $4x$、高 $5x$：$\\dfrac12\\cdot4x\\cdot5x=90\\Rightarrow10x^2=90\\Rightarrow x^2=9\\Rightarrow x=3$（$-3$ 不合）。<br>底 $=12$、高 $=15$，相差 $3$ 公分。答案：(B)。' },
    { id: 'math12-10', src: '十分鐘即時練習（能力二）', q: '已知一線段 $AB$ 長為 10 公分，今在 $AB$ 上取一點 $P$ 且 $AP&lt;BP$，分別以 $AP$、$BP$ 為直徑各作一圓，如果這兩圓的面積和為 $13\\pi$ 平方公分，則 $AP$ 等於多少公分？', img: '',
      opts: ['3', '4', '5', '6'], ans: 1,
      exp: '設 $AP=x$，則 $BP=10-x$，且 $x<5$。<br>$\\pi\\left(\\dfrac x2\\right)^2+\\pi\\left(\\dfrac{10-x}2\\right)^2=13\\pi\\Rightarrow\\dfrac{x^2}4+\\dfrac{100-20x+x^2}4=13$<br>$2x^2-20x+100=52\\Rightarrow x^2-10x+24=0\\Rightarrow(x-4)(x-6)=0$<br>$x=4$（$6$ 不合，因需 $AP&lt;BP$）。答案：(B)。' },

    /* ========== 基本觀念題 ========== */
    { id: 'math12-11', src: '基本觀念題', q: '若 $x$ 的二次方程式 $x^2+x-a=0$ 的一根的倒數為 2，則 $a$ 的值為何？', img: '',
      opts: ['$2$', '$\\dfrac34$', '$-\\dfrac34$', '$\\dfrac43$'], ans: 1,
      exp: '一根的倒數為 2，故此根為 $\\dfrac12$。代入：$\\left(\\dfrac12\\right)^2+\\dfrac12-a=0\\Rightarrow a=\\dfrac14+\\dfrac12=\\dfrac34$。答案：(B)。' },
    { id: 'math12-12', src: '基本觀念題', q: '若方程式 $(x-2)(3x+1)=0$，則 $3x+1$ 之值為何？', img: '',
      opts: ['$7$', '$2$', '$0$', '$7$ 或 $0$'], ans: 3,
      exp: '$(x-2)(3x+1)=0\\Rightarrow x=2$ 或 $x=-\\dfrac13$。<br>$x=2$ 時 $3x+1=7$；$x=-\\dfrac13$ 時 $3x+1=0$。故為 $7$ 或 $0$。答案：(D)。' },
    { id: 'math12-13', src: '基本觀念題', q: '設 $ab\\neq0$，若 $a$、$b$ 為一元二次方程式 $x^2+3ax+2b=0$ 的兩根，則 $a+b=$？', img: '',
      opts: ['$-6$', '$6$', '$-3$', '$3$'], ans: 0,
      exp: '由根與係數：$a+b=-3a$，$ab=2b$。<br>因 $b\\neq0$，由 $ab=2b$ 得 $a=2$。<br>所以 $a+b=-3a=-3\\times2=-6$。答案：(A)。' },
    { id: 'math12-14', src: '基本觀念題', q: '設 $a$ 為方程式 $9x^2-x+7=0$ 的解，$b$ 為方程式 $3x^2+2x-2=0$ 的解，則 $(9a^2-a)(3b^2+2b)$ 的值為下列哪一選項？', img: '',
      opts: ['$-7$', '$2$', '$-14$', '$14$'], ans: 2,
      exp: '$x=a$ 代入：$9a^2-a+7=0\\Rightarrow9a^2-a=-7$。<br>$x=b$ 代入：$3b^2+2b-2=0\\Rightarrow3b^2+2b=2$。<br>所求 $=(-7)\\times2=-14$。答案：(C)。' },
    { id: 'math12-15', src: '基本觀念題', q: '方程式 $3(x+1)^2+5(x+1)(x-4)+2(x-4)^2=0$ 的二根之積為何？', img: '',
      opts: ['$\\dfrac13$', '$\\dfrac32$', '$3$', '$-4$'], ans: 1,
      exp: '令 $A=x+1,\\ B=x-4$，則 $3A^2+5AB+2B^2=(3A+2B)(A+B)=0$（十字交乘）。<br>$A+B=2x-3=0\\Rightarrow x=\\dfrac32$；$3A+2B=5x-5=0\\Rightarrow x=1$。<br>二根之積 $=\\dfrac32\\times1=\\dfrac32$。答案：(B)。' },
    { id: 'math12-16', src: '基本觀念題', q: '三個連續正整數 3、4、5 滿足 $3^2+4^2=5^2$；五個連續正整數 10、11、12、13、14 滿足 $10^2+11^2+12^2=13^2+14^2$。現在有七個連續正整數，其中前 4 數的平方和等於後 3 數的平方和，則此七數中最大數為何？', img: '',
      opts: ['27', '28', '29', '30'], ans: 0,
      exp: '設七數為 $x-3,\\ x-2,\\ x-1,\\ x,\\ x+1,\\ x+2,\\ x+3$。<br>$(x-3)^2+(x-2)^2+(x-1)^2+x^2=(x+1)^2+(x+2)^2+(x+3)^2$<br>整理得 $x^2-24x=0\\Rightarrow x(x-24)=0\\Rightarrow x=24$（$0$ 不合）。<br>最大數 $=24+3=27$。驗算：$21^2+22^2+23^2+24^2=2030=25^2+26^2+27^2$ ✓。答案：(A)。' },
    { id: 'math12-17', src: '基本觀念題', q: '耀則、正揚兩人利用公式同解一個一元二次方程式，耀則算錯判別式其餘均沒錯，得兩根為 $3,\\ -4$；正揚看錯 $x$ 項係數，其餘均沒錯，得兩根為 $2,\\ -1$，則原方程式兩根和為多少？', img: '',
      opts: ['$-2$', '$-1$', '$0$', '$1$'], ans: 1,
      exp: '耀則算錯判別式，表示 $a,b$ 正確、常數項 $c$ 錯：$(x-3)(x+4)=x^2+x-12$，故 $a=1,\\ b=1$。<br>正揚看錯 $x$ 項係數，$a,c$ 正確：$(x+1)(x-2)=x^2-x-2$，故 $c=-2$。<br>原方程式為 $x^2+x-2=0$，兩根和 $=-1$。答案：(B)。' },
    { id: 'math12-18', src: '基本觀念題', q: '若方程式 $x^2-30x+k=0$ 之兩根都是質數，則下列何者可為 $k$ 的值？', img: '',
      opts: ['$29$', '$81$', '$209$', '$319$'], ans: 2,
      exp: '兩根和為 $30$，兩根積為 $k$。<br>$30=7+23=11+19=13+17$（兩質數和），<br>故 $k=7\\times23=161$、$11\\times19=209$、$13\\times17=221$。<br>選項中只有 $209$。答案：(C)。' },
    { id: 'math12-19', src: '基本觀念題', q: '若 $a$ 與 $b$ 為兩個不同的正整數，且 $a^2-b^2=48$，則 $a+b$ 的最小值為多少？', img: '',
      opts: ['$6$', '$8$', '$10$', '$12$'], ans: 1,
      exp: '$a^2-b^2=(a+b)(a-b)=48$。因 $a+b$ 與 $a-b$ 奇偶相同且積為偶數，故兩者皆為偶數：<br>$(a+b,\\ a-b)=(24,2),\\ (12,4),\\ (8,6)$，<br>對應 $a+b=24,\\ 12,\\ 8$，最小為 $8$（此時 $a=7,\\ b=1$）。答案：(B)。' },
    { id: 'math12-20', src: '基本觀念題', q: '王老先生有兩塊農地分別由兩個長方形重疊而成，且重疊部分（如圖中陰影）為正方形，已知農地總面積為 1003 平方公尺，若陰影部分闢成水池，則此水池的邊長為多少公尺？', img: IMG_FARM12,
      opts: ['13 公尺', '12 公尺', '11 公尺', '10 公尺'], ans: 2,
      exp: '設正方形邊長 $x$ 公尺。兩長方形面積為 $(14+x)(9+x)$ 與 $(13+x)(15+x)$，重疊部分 $x^2$ 被算了兩次，需減一次：<br>$(14+x)(9+x)+(13+x)(15+x)-x^2=1003$<br>$126+23x+x^2+195+28x+x^2-x^2=1003\\Rightarrow x^2+51x-682=0$<br>$(x-11)(x+62)=0\\Rightarrow x=11$（$-62$ 不合）。答案：(C)。' },

    /* ========== 溫故歷屆基測試題 ========== */
    { id: 'math12-21', src: '溫故歷屆基測試題【95 基測一】', q: '下列哪一個選項為方程式 $4x^2-16x+15=0$ 的兩根？', img: '',
      opts: ['$\\dfrac32,\\ \\dfrac52$', '$\\dfrac32,\\ -\\dfrac52$', '$-\\dfrac32,\\ \\dfrac52$', '$-\\dfrac32,\\ -\\dfrac52$'], ans: 0,
      exp: '十字交乘：$4x^2-16x+15=(2x-3)(2x-5)$（檢查：$-10x-6x=-16x$ ✓）。<br>$x=\\dfrac32$ 或 $\\dfrac52$。答案：(A)。' },
    { id: 'math12-22', src: '溫故歷屆基測試題【95 基測一】', q: '若 $a$、$b$ 為方程式 $(x-29)^2=247$ 的兩根，則下列敘述何者正確？', img: '',
      opts: ['$a$ 為 247 的平方根', '$a+b$ 為 247 的平方根', '$a+29$ 為 247 的平方根', '$29-b$ 為 247 的平方根'], ans: 3,
      exp: '$a$、$b$ 是方程式的根，代入得 $(a-29)^2=247$，$(b-29)^2=247$。<br>$(29-b)^2=(b-29)^2=247$，所以 $29-b$ 是 247 的平方根。<br>其他選項：$a^2$、$(a+b)^2$、$(a+29)^2$ 都不一定等於 247。答案：(D)。' },
    { id: 'math12-23', src: '溫故歷屆基測試題【95 基測二】', q: '已知方程式 $\\left(\\dfrac x3-1\\right)(x+2)=0$ 的兩根為 $a$、$b$，其中 $a>b$，則下列哪一個選項是正確的？', img: '',
      opts: ['$3a=-6$', '$2b=6$', '$a+b=1$', '$a-b=-1$'], ans: 2,
      exp: '$\\dfrac x3-1=0\\Rightarrow x=3$；$x+2=0\\Rightarrow x=-2$。因 $a>b$，$a=3,\\ b=-2$。<br>(A) $3a=9$；(B) $2b=-4$；(C) $a+b=1$ ✓；(D) $a-b=5$。答案：(C)。' },
    { id: 'math12-24', src: '溫故歷屆基測試題【95 基測二】', q: '已知方程式 $x^2-5625=0$ 的兩根為 $\\pm75$，則下列何者可為方程式 $x^2+6x-5616=0$ 的解？', img: '',
      opts: ['$x=69$', '$x=72$', '$x=77$', '$x=81$'], ans: 1,
      exp: '配方：$x^2+6x-5616=0\\Rightarrow(x+3)^2-9-5616=0\\Rightarrow(x+3)^2=5625$。<br>$x+3=\\pm75\\Rightarrow x=72$ 或 $-78$。選項中只有 $72$。答案：(B)。' },
    { id: 'math12-25', src: '溫故歷屆基測試題【94 基測一】', q: '若 $a$、$b$ 為方程式 $x(3x+7)=0$ 的兩根，且 $a>b$，則 $b-a=$？', img: '',
      opts: ['$\\dfrac73$', '$\\dfrac37$', '$-\\dfrac73$', '$-\\dfrac37$'], ans: 2,
      exp: '$x(3x+7)=0\\Rightarrow x=0$ 或 $-\\dfrac73$。因 $a>b$，$a=0,\\ b=-\\dfrac73$。<br>$b-a=-\\dfrac73-0=-\\dfrac73$。答案：(C)。' },
    { id: 'math12-26', src: '溫故歷屆基測試題【94 基測二】', q: '已知 $x^2-6x+b=0$ 可配方成 $(x-a)^2=7$ 的型式。請問 $x^2-6x+b=2$ 可配方成下列何種型式？', img: '',
      opts: ['$(x-a)^2=5$', '$(x-a)^2=9$', '$(x-a+2)^2=9$', '$(x-a+2)^2=5$'], ans: 1,
      exp: '$x^2-6x+b=0\\Rightarrow x^2-6x+9=9-b\\Rightarrow(x-3)^2=9-b$。與 $(x-a)^2=7$ 比較：$a=3$，$9-b=7\\Rightarrow b=2$。<br>$x^2-6x+b=2$ 即 $x^2-6x=0\\Rightarrow x^2-6x+9=9\\Rightarrow(x-3)^2=9$，即 $(x-a)^2=9$。答案：(B)。' },
    { id: 'math12-27', src: '溫故歷屆基測試題【94 基測二】', q: '已知 $a$、$b$ 為方程式 $\\left(\\dfrac25x+1\\right)^2=680$ 的兩根，且 $a>b$，利用下表，求 $\\dfrac25a-\\dfrac25b$ 之值最接近下列哪一數？<br><table class="text-sm border-collapse my-2"><tr><td class="border px-2">N</td><td class="border px-2">$\\sqrt N$</td><td class="border px-2">$\\sqrt{10N}$</td></tr><tr><td class="border px-2">2</td><td class="border px-2">1.414</td><td class="border px-2">4.472</td></tr><tr><td class="border px-2">5</td><td class="border px-2">2.236</td><td class="border px-2">7.071</td></tr><tr><td class="border px-2">34</td><td class="border px-2">5.831</td><td class="border px-2">18.439</td></tr><tr><td class="border px-2">68</td><td class="border px-2">8.246</td><td class="border px-2">26.077</td></tr></table>', img: '',
      opts: ['$0$', '$2$', '$37$', '$52$'], ans: 3,
      exp: '$\\left(\\dfrac25x+1\\right)^2=680\\Rightarrow\\dfrac25x+1=\\pm\\sqrt{680}$。<br>$\\sqrt{680}=\\sqrt{10\\times68}=\\sqrt{10N}\\big|_{N=68}=26.077$（查表）。<br>因 $a>b$：$\\dfrac25a=26.077-1=25.077$，$\\dfrac25b=-26.077-1=-27.077$。<br>相減：$25.077-(-27.077)=52.154\\approx52$。答案：(D)。' },
    { id: 'math12-28', src: '溫故歷屆基測試題【93 基測二】', q: '利用配方法將 $4x^2+8x+a$ 化成 $b(x+c)^2+3$ 的形式，則 $a+b+c=$？', img: '',
      opts: ['$9$', '$12$', '$13$', '$25$'], ans: 1,
      exp: '$4x^2+8x+a=4(x^2+2x)+a=4(x+1)^2-4+a$。<br>與 $b(x+c)^2+3$ 比較：$b=4,\\ c=1,\\ -4+a=3\\Rightarrow a=7$。<br>$a+b+c=7+4+1=12$。答案：(B)。' },
    { id: 'math12-29', src: '溫故歷屆基測試題【92 基測二】', q: '若一元二次方程式 $x^2-2x-323=0$ 的兩根為 $a$、$b$，且 $a>b$，則 $2a+b=$？', img: '',
      opts: ['$-53$', '$15$', '$55$', '$21$'], ans: 3,
      exp: '$x^2-2x=323\\Rightarrow x^2-2x+1=324\\Rightarrow(x-1)^2=324\\Rightarrow x-1=\\pm18$。<br>$x=19$ 或 $-17$，故 $a=19,\\ b=-17$。<br>$2a+b=38-17=21$。答案：(D)。' },
    { id: 'math12-30', src: '溫故歷屆基測試題【91 基測二】', q: '樂樂以配方法解 $2x^2-bx+a=0$，可得 $x-\\dfrac32=\\pm\\dfrac{\\sqrt{15}}2$，求 $a=$？', img: '',
      opts: ['$-6$', '$-3$', '$6$', '$3$'], ans: 1,
      exp: '$\\left(x-\\dfrac32\\right)^2=\\dfrac{15}4\\Rightarrow x^2-3x+\\dfrac94-\\dfrac{15}4=0\\Rightarrow x^2-3x-\\dfrac32=0$。<br>兩邊乘 2：$2x^2-6x-3=0$，與 $2x^2-bx+a=0$ 比較：$b=6,\\ a=-3$。答案：(B)。' },
    { id: 'math12-31', src: '溫故歷屆基測試題【91 基測一】', q: '對於方程式 $(2x+5)(x+1)=(3x-2)(x+1)$ 根的敘述，下列何者正確？', img: '',
      opts: ['方程式只有一根，而且這個根是正數', '方程式有兩根，而且兩根的正、負號相同', '方程式一根為正數，一根為負數', '方程式無解'], ans: 2,
      exp: '移項提公因式（不可直接約掉 $x+1$）：<br>$(x+1)[(2x+5)-(3x-2)]=0\\Rightarrow(x+1)(7-x)=0$。<br>$x=-1$ 或 $x=7$，一負一正。答案：(C)。<br>（講解法：展開後 $-x^2+6x+7=0\\Rightarrow(x+1)(x-7)=0$，結果相同。）' },
    { id: 'math12-32', src: '溫故歷屆基測試題【91 基測二】', q: '小風想用一個遊戲的方法問出兩位朋友的年齡。他說：「將你的年齡，先減 5，再平方，最後加上 25。所出現的數字將會是你今天的幸運數字喔！」阿珠說：「我是 89 咧！」阿花說：「我的是 146！」若阿珠的年齡是 $a$，阿花的年齡是 $b$，則 $a+b$ 的值會落在下列哪一個範圍內？', img: '',
      opts: ['$18\\le a+b<21$', '$21\\le a+b<24$', '$24\\le a+b<27$', '$27\\le a+b<30$'], ans: 3,
      exp: '阿珠：$(a-5)^2+25=89\\Rightarrow(a-5)^2=64\\Rightarrow a-5=\\pm8\\Rightarrow a=13$（$-3$ 不合，年齡為正）。<br>阿花：$(b-5)^2+25=146\\Rightarrow(b-5)^2=121\\Rightarrow b-5=\\pm11\\Rightarrow b=16$（$-6$ 不合）。<br>$a+b=29$，落在 $27\\le a+b<30$。答案：(D)。' },

    /* ========== 模擬學力基測試題 ========== */
    { id: 'math12-33', src: '模擬學力基測試題', q: '方程式 $2(x+1)^4-11(x+1)^2+15=0$ 的所有根中，最大者為何？', img: '',
      opts: ['$1-\\sqrt3$', '$1+\\sqrt3$', '$-1-\\sqrt3$', '$-1+\\sqrt3$'], ans: 3,
      exp: '令 $t=(x+1)^2$，則 $2t^2-11t+15=(2t-5)(t-3)=0\\Rightarrow t=\\dfrac52$ 或 $3$。<br>$(x+1)^2=\\dfrac52\\Rightarrow x=-1\\pm\\dfrac{\\sqrt{10}}2$（約 $0.58$ 與 $-2.58$）；<br>$(x+1)^2=3\\Rightarrow x=-1\\pm\\sqrt3$（約 $0.73$ 與 $-2.73$）。<br>最大根為 $-1+\\sqrt3$。答案：(D)。' },
    { id: 'math12-34', src: '模擬學力基測試題', q: '請利用配方法解 $x$ 的方程式：$ax^2+2bx-a=0\\ (a\\neq0)$，其根為何？', img: '',
      opts: ['$\\dfrac{b\\pm\\sqrt{a^2-b^2}}{a}$', '$\\dfrac{-b\\pm\\sqrt{a^2+b^2}}{a}$', '$\\dfrac{b\\pm\\sqrt{b^2-2ac}}{-2a}$', '$\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$'], ans: 1,
      exp: '兩邊除以 $a$：$x^2+\\dfrac{2b}ax=1$。<br>兩邊加 $\\dfrac{b^2}{a^2}$：$\\left(x+\\dfrac ba\\right)^2=1+\\dfrac{b^2}{a^2}=\\dfrac{a^2+b^2}{a^2}$。<br>$x+\\dfrac ba=\\pm\\dfrac{\\sqrt{a^2+b^2}}a\\Rightarrow x=\\dfrac{-b\\pm\\sqrt{a^2+b^2}}a$。答案：(B)。' },
    { id: 'math12-35', src: '模擬學力基測試題', q: '七個連續正整數由小至大分別為 $a,b,c,d,e,f,g$，且 $a^2+b^2+c^2+d^2=e^2+f^2+g^2$，請問 $a$ 值為何？', img: '',
      opts: ['$19$', '$21$', '$23$', '$25$'], ans: 1,
      exp: '設七數為 $x-3,\\ x-2,\\ x-1,\\ x,\\ x+1,\\ x+2,\\ x+3$（$d=x$）。<br>$(x-3)^2+(x-2)^2+(x-1)^2+x^2=(x+1)^2+(x+2)^2+(x+3)^2\\Rightarrow x^2-24x=0$<br>$x=24$（$0$ 不合）。$a=x-3=21$。答案：(B)。' },
    { id: 'math12-36', src: '模擬學力基測試題', q: '已知 $a$、$b$ 為常數，$x$ 的二次方程式 $x^2-a(3x-2a+b)-b^2=0$ 的兩根之和為何？', img: '',
      opts: ['$a$', '$2a$', '$3a$', '$4a$'], ans: 2,
      exp: '展開：$x^2-3ax+2a^2-ab-b^2=0$。<br>因 $2a^2-ab-b^2=(a-b)(2a+b)$，得 $x^2-3ax+(a-b)(2a+b)=0$<br>$\\Rightarrow(x-(a-b))(x-(2a+b))=0\\Rightarrow x=a-b$ 或 $2a+b$。<br>兩根和 $=3a$。（亦可直接由根與係數：和 $=-\\dfrac{-3a}1=3a$。）答案：(C)。' },
    { id: 'math12-37', src: '模擬學力基測試題', q: '假設方程式 $2x^2+5x+1=0$ 的兩根為 $a$、$b$，請問 $|a|+|b|$ 之值為何？', img: '',
      opts: ['$\\dfrac52$', '$-\\dfrac52$', '$\\dfrac25$', '$-\\dfrac25$'], ans: 0,
      exp: '$x=\\dfrac{-5\\pm\\sqrt{17}}4$。因 $a+b=-\\dfrac52<0$ 且 $ab=\\dfrac12>0$，兩根同為負數。<br>$|a|+|b|=-(a+b)=\\dfrac52$。<br>驗算：$\\dfrac{5-\\sqrt{17}}4+\\dfrac{5+\\sqrt{17}}4=\\dfrac52$。答案：(A)。' },
    { id: 'math12-38', src: '模擬學力基測試題', q: '下列哪一個一元二次方程式無解？', img: '',
      opts: ['$2x^2+3x-4=0$', '$x^2-x-1=0$', '$x^2+3x+1=0$', '$3x^2-4x+3=0$'], ans: 3,
      exp: '無實數解需 $D<0$：<br>(A) $D=9+32=41>0$；(B) $D=1+4=5>0$；(C) $D=9-4=5>0$；<br>(D) $D=(-4)^2-4\\cdot3\\cdot3=16-36=-20<0$ ✓。答案：(D)。' },
    { id: 'math12-39', src: '模擬學力基測試題', q: '方程式 $3(x^2+1)=2x^2-6x+12$ 之兩根為 $a$、$b$，則 $a^2+b^2$ 的值為何？', img: '',
      opts: ['$35$', '$45$', '$54$', '$63$'], ans: 2,
      exp: '化簡：$3x^2+3=2x^2-6x+12\\Rightarrow x^2+6x-9=0$。<br>$a+b=-6,\\ ab=-9$，<br>$a^2+b^2=(a+b)^2-2ab=36+18=54$。答案：(C)。<br>（亦可解出 $x=-3\\pm3\\sqrt2$ 直接代入。）' },
    { id: 'math12-40', src: '模擬學力基測試題', q: '下列哪一點在直線 $y=-\\sqrt2\\,x+2$ 的圖形上？', img: '',
      opts: ['$(\\sqrt3,\\ 0)$', '$(\\sqrt2,\\ 0)$', '$(0,\\ \\sqrt2)$', '$(0,\\ \\sqrt3)$'], ans: 1,
      exp: '將 $x=\\sqrt2,\\ y=0$ 代入：$-\\sqrt2\\times\\sqrt2+2=-2+2=0$ ✓。<br>其他點：$x=\\sqrt3$ 得 $y=2-\\sqrt6\\neq0$；$x=0$ 得 $y=2$，不等於 $\\sqrt2$ 或 $\\sqrt3$。答案：(B)。' },
    { id: 'math12-41', src: '模擬學力基測試題', q: '一元二次多項式 $2x^2-5x+2$ 需要再加上下列哪一個數之後才會形成完全平方式？', img: '',
      opts: ['$\\dfrac18$', '$\\dfrac38$', '$\\dfrac78$', '$\\dfrac98$'], ans: 3,
      exp: '設加上 $k$，$2x^2-5x+(2+k)$ 為完全平方式 $\\Leftrightarrow D=0$：<br>$(-5)^2-4\\cdot2\\cdot(2+k)=0\\Rightarrow25-16-8k=0\\Rightarrow k=\\dfrac98$。答案：(D)。' },
    { id: 'math12-42', src: '模擬學力基測試題', q: '若 $1-\\sqrt2$ 為 $x^2-(a+1)x-a=0$ 的一根，則 $a=$？', img: '',
      opts: ['$-1$', '$1$', '$-1-\\sqrt2$', '$-1+\\sqrt2$'], ans: 1,
      exp: '係數為有理數，$1-\\sqrt2$ 為根，則另一根為 $1+\\sqrt2$。<br>兩根和 $=2$，兩根積 $=(1-\\sqrt2)(1+\\sqrt2)=-1$，故方程式為 $x^2-2x-1=0$。<br>與 $x^2-(a+1)x-a=0$ 比較：$a+1=2,\\ a=1$（且 $-a=-1$ ✓）。答案：(B)。' },

    /* ========== 進階練習題 ========== */
    { id: 'math12-43', src: '進階練習題', q: '若 $xy+x=5$ 且 $y^2+2y=19$，請問 $x:(y+1)=$？', img: '',
      opts: ['$4:1$', '$1:4$', '$3:4$', '$4:3$'], ans: 1,
      exp: '$x(y+1)=5\\Rightarrow x=\\dfrac5{y+1}$。<br>$\\dfrac x{y+1}=\\dfrac5{(y+1)^2}=\\dfrac5{y^2+2y+1}=\\dfrac5{19+1}=\\dfrac14$。<br>所以 $x:(y+1)=1:4$。答案：(B)。' },
    { id: 'math12-44', src: '進階練習題', q: '若 $y=kx^2-2x+1$ 的圖形與 $x$ 軸不相交，請問 $k$ 值的範圍？', img: '',
      opts: ['$k>-1$', '$k>0$', '$k>1$', '$k>2$'], ans: 2,
      exp: '與 $x$ 軸不相交 $\\Leftrightarrow kx^2-2x+1=0$ 無實根 $\\Leftrightarrow D<0$（且 $k\\neq0$）。<br>$D=(-2)^2-4k=4-4k<0\\Rightarrow k>1$。<br>（若 $k=0$ 則為直線 $y=-2x+1$，會與 $x$ 軸相交。）答案：(C)。' },
    { id: 'math12-45', src: '進階練習題', q: '若方程式 $x^2+mx+n=0$，其中 $m$ 及 $n$ 為正數，若方程式的兩根差為 1，請問 $m$ 值為何？', img: '',
      opts: ['$n+1$', '$n-1$', '$\\sqrt{4n-1}$', '$\\sqrt{4n+1}$'], ans: 3,
      exp: '設兩根為 $\\alpha$ 與 $\\alpha+1$。<br>由根與係數：$\\alpha+(\\alpha+1)=-m$，$\\alpha(\\alpha+1)=n$。<br>$m^2=(2\\alpha+1)^2=4\\alpha^2+4\\alpha+1=4\\alpha(\\alpha+1)+1=4n+1$。<br>$m>0\\Rightarrow m=\\sqrt{4n+1}$（負不合）。答案：(D)。' },
    { id: 'math12-46', src: '進階練習題', q: '設 $a,b,c$ 皆為實數，若 $1$ 為 $x^2+ax+2=0$ 的一根，且 $a,b$ 為 $x^2+5x+c=0$ 的兩根，請問 $3a+2b+c$ 的值為何？', img: '',
      opts: ['$-7$', '$-5$', '$5$', '$7$'], ans: 0,
      exp: '$x=1$ 代入：$1+a+2=0\\Rightarrow a=-3$。<br>$a,b$ 為 $x^2+5x+c=0$ 的兩根：$a+b=-5\\Rightarrow b=-2$；$ab=c\\Rightarrow c=(-3)(-2)=6$。<br>$3a+2b+c=-9-4+6=-7$。答案：(A)。' },
    { id: 'math12-47', src: '進階練習題', q: '設方程式 $3x^2-6x-1=0$ 的正根為 $a$，方程式 $(3x-5)(x+2)=42$ 的負根為 $b$，則下列何者正確？', img: '',
      opts: ['$b=-4$', '$a=\\dfrac{-3+2\\sqrt3}3$', '$a+b=\\dfrac{-16+2\\sqrt3}3$', '$a-b=\\dfrac{16+2\\sqrt3}3$'], ans: 3,
      exp: '$3x^2-6x-1=0\\Rightarrow x=\\dfrac{6\\pm\\sqrt{48}}6=\\dfrac{3\\pm2\\sqrt3}3$，正根 $a=\\dfrac{3+2\\sqrt3}3$。<br>$(3x-5)(x+2)=42\\Rightarrow3x^2+x-52=0\\Rightarrow(x-4)(3x+13)=0$，$x=4$ 或 $-\\dfrac{13}3$，負根 $b=-\\dfrac{13}3$。<br>$a+b=\\dfrac{-10+2\\sqrt3}3$（C 錯）；$a-b=\\dfrac{3+2\\sqrt3}3+\\dfrac{13}3=\\dfrac{16+2\\sqrt3}3$ ✓。答案：(D)。' },
    { id: 'math12-48', src: '進階練習題', q: '解方程式 $(x+1)^2+|x+1|-6=0$，可得 $x$ 的值之和為何？', img: '',
      opts: ['$-2$', '$0$', '$2$', '$4$'], ans: 0,
      exp: '因 $(x+1)^2=|x+1|^2$，令 $t=|x+1|\\ge0$：$t^2+t-6=0\\Rightarrow(t-2)(t+3)=0$。<br>$t=2$ 或 $-3$（不合）。<br>$|x+1|=2\\Rightarrow x+1=\\pm2\\Rightarrow x=1$ 或 $-3$。和 $=1+(-3)=-2$。答案：(A)。' },
    { id: 'math12-49', src: '進階練習題', q: '利用配方法，將 $x$ 的一元二次方程式 $-2x^2-4x+1=0$ 改寫成 $-2(x-h)^2+k=0$ 型式，則 $h\\times k=$？', img: '',
      opts: ['$-1$', '$0$', '$-2$', '$-3$'], ans: 3,
      exp: '$-2x^2-4x+1=-2(x^2+2x)+1=-2(x^2+2x+1)+2+1=-2(x+1)^2+3$。<br>與 $-2(x-h)^2+k$ 比較：$h=-1,\\ k=3$，$h\\times k=-3$。答案：(D)。' },
    { id: 'math12-50', src: '進階練習題', q: '設 $\\alpha,\\beta$ 是二次方程式 $x^2+4x-3=0$ 的兩根，則以 $\\dfrac2\\alpha,\\ \\dfrac2\\beta$ 為兩根的二次方程式為何？', img: '',
      opts: ['$-3x^2+8x=4$', '$-3x^2-8x-4=0$', '$3x^2-8x=-4$', '$3x^2-8x-4=0$'], ans: 3,
      exp: '由根與係數：$\\alpha+\\beta=-4,\\ \\alpha\\beta=-3$。<br>新兩根和：$\\dfrac2\\alpha+\\dfrac2\\beta=\\dfrac{2(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{-8}{-3}=\\dfrac83$。<br>新兩根積：$\\dfrac4{\\alpha\\beta}=-\\dfrac43$。<br>方程式：$x^2-\\dfrac83x-\\dfrac43=0$，即 $3x^2-8x-4=0$。答案：(D)。' },
    { id: 'math12-51', src: '進階練習題', q: '設 $a,b,c$ 是 $\\triangle ABC$ 之三邊長，$(a+b)x^2+2cx+(a-b)=0$ 有等根，則 $\\triangle ABC$ 是何種三角形？', img: '',
      opts: ['正三角形', '直角三角形', '等腰三角形', '鈍角三角形'], ans: 1,
      exp: '有等根 $\\Rightarrow D=0$：$(2c)^2-4(a+b)(a-b)=0\\Rightarrow4c^2-4a^2+4b^2=0$。<br>整理：$a^2=b^2+c^2$，符合畢氏定理，且 $a$ 為斜邊，故為直角三角形。答案：(B)。' },
    { id: 'math12-52', src: '進階練習題', q: '柯南向中花商銀借款 6400 元，言明以年利率 $x\\%$ 計息，如果兩年後他連本帶利還給中花商銀 7056 元的話，請問每年利率是多少 %？', img: '',
      opts: ['$7\\%$', '$6\\%$', '$5\\%$', '$4\\%$'], ans: 2,
      exp: '複利：$6400\\left(1+\\dfrac x{100}\\right)^2=7056\\Rightarrow\\left(1+\\dfrac x{100}\\right)^2=\\dfrac{7056}{6400}=\\dfrac{441}{400}$。<br>$1+\\dfrac x{100}=\\pm\\dfrac{21}{20}\\Rightarrow\\dfrac x{100}=\\dfrac1{20}$ 或 $-\\dfrac{41}{20}$（不合，利率為正）。<br>$x=5$，即年利率 $5\\%$。答案：(C)。' }
  ]
};