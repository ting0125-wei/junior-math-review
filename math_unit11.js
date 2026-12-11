// math_unit11.js — Unit 11 乘法公式與因式分解
window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';
var TD = 'border border-slate-300 dark:border-slate-600 p-2';

window.MATH_DATA.math11 = {
  notes: `
<div class="${BC}">
  <h2 class="text-lg font-bold mb-2">🎯 能力指標</h2>
  <ul class="list-disc pl-5 space-y-1">
    <li>（A-4-01）能熟練二次式的乘法公式，如 $(a+b)^2$、$(a-b)^2$、$(a+b)(a-b)$、$(a+b)(c+d)$。</li>
    <li>（A-4-04）能理解因式、倍式、公因式與因式分解的意義。</li>
    <li>（A-4-04）能利用提出公因式與分組分解法分解二次多項式。</li>
    <li>（A-4-04）能利用乘法公式與十字交乘法做因式分解。</li>
  </ul>
</div>

<div class="${BC}">
  <h2 class="text-lg font-bold mb-2">能力一：乘法公式的展開與應用</h2>
  <h3 class="font-bold mt-2 mb-1">一、乘法公式的意義</h3>
  <p>係指二個（含）以上多項式（A、B）透過乘法結合成另一個多項式（C）的公式，其用途大部分用於因式分解。亦即 $A\\times B=C$，C 為 A、B 之<span class="cloze">倍式</span>；A、B 為 C 之<span class="cloze">因式</span>。</p>

  <h3 class="font-bold mt-4 mb-1">二、乘法公式的種類</h3>
  <table class="w-full text-sm border-collapse">
    <tbody>
      <tr><td class="${TD}">$(a+b)(c+d)=$<span class="cloze">$ac+ad+bc+bd$</span></td><td class="${TD}">十字交乘公式</td></tr>
      <tr><td class="${TD}">$(a\\pm b)^2=$<span class="cloze">$a^2\\pm 2ab+b^2$</span></td><td class="${TD}">和與差的平方公式</td></tr>
      <tr><td class="${TD}">$(a-b)(a+b)=$<span class="cloze">$a^2-b^2$</span></td><td class="${TD}">平方差公式</td></tr>
      <tr><td class="${TD}">$(a+b+c)^2=$<span class="cloze">$a^2+b^2+c^2+2ab+2bc+2ca$</span></td><td class="${TD}">三連加的平方公式</td></tr>
    </tbody>
  </table>

  <div class="mt-3 text-center">
    <svg viewBox="0 0 250 215" width="250" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="(a+b)^2 面積模型">
      <rect x="40" y="20" width="120" height="120" fill="rgba(59,130,246,0.25)" stroke="currentColor"/>
      <rect x="160" y="20" width="60" height="120" fill="rgba(234,179,8,0.30)" stroke="currentColor"/>
      <rect x="40" y="140" width="120" height="60" fill="rgba(234,179,8,0.30)" stroke="currentColor"/>
      <rect x="160" y="140" width="60" height="60" fill="rgba(239,68,68,0.25)" stroke="currentColor"/>
      <text x="100" y="85" text-anchor="middle" fill="currentColor" font-size="16">a²</text>
      <text x="190" y="85" text-anchor="middle" fill="currentColor" font-size="16">ab</text>
      <text x="100" y="175" text-anchor="middle" fill="currentColor" font-size="16">ab</text>
      <text x="190" y="175" text-anchor="middle" fill="currentColor" font-size="16">b²</text>
      <text x="100" y="14" text-anchor="middle" fill="currentColor" font-size="14">a</text>
      <text x="190" y="14" text-anchor="middle" fill="currentColor" font-size="14">b</text>
      <text x="28" y="85" text-anchor="middle" fill="currentColor" font-size="14">a</text>
      <text x="28" y="175" text-anchor="middle" fill="currentColor" font-size="14">b</text>
    </svg>
    <p class="text-sm">面積模型：邊長 $a+b$ 的正方形 $=a^2+2ab+b^2$</p>
  </div>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">三、乘法公式的求值</h3>
  <table class="w-full text-sm border-collapse">
    <tbody>
      <tr><td class="${TD}" rowspan="2">已知 $(a+b)$ 和 $ab$</td><td class="${TD}">(1) $a^2+b^2=$<span class="cloze">$(a+b)^2-2ab$</span></td></tr>
      <tr><td class="${TD}">(2) $(a-b)^2=$<span class="cloze">$(a+b)^2-4ab$</span></td></tr>
      <tr><td class="${TD}" rowspan="2">已知 $(a-b)$ 和 $ab$</td><td class="${TD}">(1) $a^2+b^2=$<span class="cloze">$(a-b)^2+2ab$</span></td></tr>
      <tr><td class="${TD}">(2) $(a+b)^2=$<span class="cloze">$(a-b)^2+4ab$</span></td></tr>
      <tr><td class="${TD}">已知 $x+\\dfrac{1}{x}$</td><td class="${TD}">$x^2+\\dfrac{1}{x^2}=$<span class="cloze">$\\left(x+\\dfrac{1}{x}\\right)^2-2$</span></td></tr>
      <tr><td class="${TD}">已知 $x-\\dfrac{1}{x}$</td><td class="${TD}">$x^2+\\dfrac{1}{x^2}=$<span class="cloze">$\\left(x-\\dfrac{1}{x}\\right)^2+2$</span></td></tr>
      <tr><td class="${TD}">若 $x$ 為正整數</td><td class="${TD}">$\\left(1+\\dfrac{1}{x}\\right)(x+1)=\\left(1+\\dfrac{1}{x}\\right)+(x+1)$（兩邊皆等於 $x+2+\\dfrac1x$）</td></tr>
      <tr><td class="${TD}">若 $a+b+c=0$</td><td class="${TD}">$a^2+b^2+c^2=$<span class="cloze">$-2(ab+bc+ca)$</span></td></tr>
    </tbody>
  </table>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【乘法公式的運算】講解一</h3>
  <p><b>(1)</b> $a=205\\times195$，$b=195^2-95^2$，則 $a-b=$？</p>
  <p class="mt-1">$a=(200+5)(200-5)=200^2-5^2=40000-25=39975$</p>
  <p>$b=(195+95)(195-95)=290\\times100=29000$</p>
  <p>$\\therefore a-b=39975-29000=$<span class="cloze">$10975$</span></p>
  <p class="mt-2"><b>(2)</b> 小於 $(9.94)^2$ 的最大整數是多少？</p>
  <p class="mt-1">$(9.94)^2=(10-0.06)^2=100-1.2+0.0036=98.8036$，所以小於 $(9.94)^2$ 的最大整數為 <span class="cloze">98</span>。</p>

  <h3 class="font-bold mt-4 mb-2">練習一</h3>
  <p><b>(1)</b> $\\left(99\\frac12\\right)^2=99^2+a$，求 $a$？</p>
  <p class="mt-1">$\\left(99+\\frac12\\right)^2=99^2+2\\times99\\times\\frac12+\\left(\\frac12\\right)^2$，所以 $a=99+\\frac14=$<span class="cloze">$99\\frac14$</span></p>
  <p class="mt-2"><b>(2)</b> $\\dfrac{197^2-103^2}{94\\times50}=$？</p>
  <p class="mt-1">原式 $=\\dfrac{(197+103)(197-103)}{94\\times50}=\\dfrac{300\\times94}{94\\times50}=$<span class="cloze">6</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【乘法公式的應用】講解二</h3>
  <p><b>(1)</b> $a=12345678\\times12345678-12345679\\times12345677$，$a=$？</p>
  <p class="mt-1">令 $b=12345678$：$a=b^2-(b+1)(b-1)=b^2-(b^2-1)=$<span class="cloze">1</span></p>
  <p class="mt-2"><b>(2)</b> 已知 $4^2=16,\\ 34^2=1156,\\ 334^2=111556$，求 $33334^2$？</p>
  <p class="mt-1">$34^2=(3\\times11+1)^2=9\\times11^2+6\\times11+1=11\\times105+1=1156$；$334^2=(3\\times111+1)^2=111\\times1005+1=111556$。由此類推 $33334^2=$<span class="cloze">$1111155556$</span></p>
  <p class="mt-2"><b>(3)</b> 若 $x^2-x+1=0$，求 $x^2+\\dfrac1{x^2}$？</p>
  <p class="mt-1">$x\\neq0$，同除以 $x$：$x-1+\\dfrac1x=0\\Rightarrow x+\\dfrac1x=1$，故 $x^2+\\dfrac1{x^2}=1^2-2=$<span class="cloze">$-1$</span></p>

  <h3 class="font-bold mt-4 mb-2">練習二</h3>
  <p><b>(1)</b> $7\\times9\\times(8^2+1)(8^4+1)(8^8+1)=2^n-1$，求正整數 $n$？</p>
  <p class="mt-1">$7\\times9=(8-1)(8+1)$，連續使用平方差：原式 $=8^{16}-1=(2^3)^{16}-1=2^{48}-1$，$n=$<span class="cloze">48</span></p>
  <p class="mt-2"><b>(2)</b> $a-b=5$，$ab=6$，求 $2a^2+3ab+2b^2$？</p>
  <p class="mt-1">$2a^2+3ab+2b^2=2(a-b)^2+7ab=2\\times25+7\\times6=$<span class="cloze">92</span></p>
  <p class="mt-2"><b>(3)</b> $x-\\dfrac1x=4$，求 $x^2+\\dfrac1{x^2}$？</p>
  <p class="mt-1">$x^2+\\dfrac1{x^2}=\\left(x-\\dfrac1x\\right)^2+2=16+2=$<span class="cloze">18</span></p>
</div>

<div class="${BC}">
  <h2 class="text-lg font-bold mb-2">能力二：一元二次式的因式分解</h2>
  <h3 class="font-bold mt-2 mb-1">一、因式分解的意義</h3>
  <p>兩個 $x$ 的一次式相乘，展開得一個二次式；反之，如果一個二次式可以化成兩個<span class="cloze">一次式的乘積</span>，此過程稱為因式分解。</p>
  <p class="mt-1 text-center">$(a+b)(c+d)\\ \\xrightarrow{\\text{乘法展開}}\\ ab+ad+bc+bd$；反向為「因式分解」</p>

  <h3 class="font-bold mt-4 mb-1">二、二次式的因式分解形式</h3>
  <table class="w-full text-sm border-collapse">
    <tbody>
      <tr><td class="${TD}">分配律提公因式法</td><td class="${TD}">$ab\\pm ac=$<span class="cloze">$a(b\\pm c)$</span></td></tr>
      <tr><td class="${TD}" rowspan="2">乘法公式法</td><td class="${TD}">(1) $a^2\\pm2ab+b^2=$<span class="cloze">$(a\\pm b)^2$</span></td></tr>
      <tr><td class="${TD}">(2) $a^2-b^2=$<span class="cloze">$(a-b)(a+b)$</span></td></tr>
      <tr><td class="${TD}">十字交乘法（二次三項式）</td><td class="${TD}">$x^2+(a+b)x+ab=$<span class="cloze">$(x+a)(x+b)$</span>；一般式 $acx^2+(ad+bc)x+bd=(ax+b)(cx+d)$</td></tr>
    </tbody>
  </table>

  <div class="mt-3 text-center">
    <svg viewBox="0 0 220 125" width="220" height="125" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="十字交乘示意">
      <text x="20" y="35" fill="currentColor" font-size="16">x</text>
      <text x="170" y="35" fill="currentColor" font-size="16">+4</text>
      <text x="20" y="95" fill="currentColor" font-size="16">x</text>
      <text x="170" y="95" fill="currentColor" font-size="16">+6</text>
      <line x1="45" y1="30" x2="165" y2="90" stroke="currentColor"/>
      <line x1="45" y1="90" x2="165" y2="30" stroke="currentColor"/>
      <text x="110" y="118" text-anchor="middle" fill="currentColor" font-size="13">4x + 6x = 10x ✓</text>
    </svg>
    <p class="text-sm">$x^2+10x+24=(x+4)(x+6)$：上下相乘得 $x^2$，左右相乘得 $24$，交叉相乘相加得 $10x$</p>
  </div>

  <h3 class="font-bold mt-4 mb-1">三、因式分解的重要性質</h3>
  <ol class="list-decimal pl-5 space-y-1">
    <li>因式分解後，連乘積中的每一個多項式，都是原多項式的<span class="cloze">因式</span>。</li>
    <li>一個多項式本身既是自己的因式，也是自己的<span class="cloze">倍式</span>。</li>
    <li>一個多項式的因式，不把<span class="cloze">常數多項式</span>列入其中。</li>
    <li>一個多項式若不能因式分解，稱為<span class="cloze">質式</span>。</li>
    <li>因式分解的結果，其質因式必為一次或高於一次的因式，而非常數因式，且各因式的係數，不要有分數。</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【因式分解－分配律提公因式法】講解一</h3>
  <p><b>(1)</b> $2a^4+4a^3-6a^2=$<span class="cloze">$2a^2(a^2+2a-3)$</span></p>
  <p class="mt-1"><b>(2)</b> $6a^3x^4-8a^2x^5y-14abx^6=$<span class="cloze">$2ax^4(3a^2-4axy-7bx^2)$</span></p>
  <p class="mt-1"><b>(3)</b> $\\dfrac{xy}{3}-\\dfrac{x^2y^2}{3}+\\dfrac{x^2y}{4}=\\dfrac{4xy}{12}-\\dfrac{4x^2y^2}{12}+\\dfrac{3x^2y}{12}=$<span class="cloze">$\\dfrac1{12}xy(4-4xy+3x)$</span></p>

  <h3 class="font-bold mt-4 mb-2">練習一</h3>
  <p><b>(1)</b> $a(x+y)+b(x+y)=$<span class="cloze">$(a+b)(x+y)$</span></p>
  <p class="mt-1"><b>(2)</b> $(x-2)(x-1)^3-(x-2)^3(x-1)=(x-2)(x-1)\\left[(x-1)^2-(x-2)^2\\right]=$<span class="cloze">$(x-1)(x-2)(2x-3)$</span></p>
  <p class="mt-1"><b>(3)</b> $(x-2)^3+(2-x)(x^2-4x+1)=(x-2)^3-(x-2)(x^2-4x+1)=(x-2)\\left[(x-2)^2-(x^2-4x+1)\\right]=$<span class="cloze">$3(x-2)$</span></p>

  <div class="${TP} mt-3">
    <b>Tip：變號法則</b><br>
    因式分解時，如遇到括號內文字相同、但符號相反，習慣上可將後面括號內各項變號。<br>
    (1) 括號為<b>奇數次方</b>，則括號前的符號變號：$+(a-b)=-(b-a)$，$-(a-b)^3=+(b-a)^3$。<br>
    (2) 括號為<b>偶數次方</b>，則括號前的符號不變號：$-(a-b)^2=-(b-a)^2$，$(a-b)^6=+(b-a)^6$。
  </div>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【因式分解－分組分解法】補充範例</h3>
  <p>四項式 $xy+4x-2y-8$：兩兩分組後提公因式。</p>
  <p class="mt-1">$xy+4x-2y-8=x(y+4)-2(y+4)=$<span class="cloze">$(x-2)(y+4)$</span></p>
  <p class="mt-1 text-sm">步驟：① 分組 → ② 各組提公因式 → ③ 再提出共同的括號。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【因式分解－乘法公式法】講解二</h3>
  <p><b>(1)</b> $(7x-2y)^3+y^2(2y-7x)=(7x-2y)^3-y^2(7x-2y)=(7x-2y)\\left[(7x-2y)^2-y^2\\right]=$<span class="cloze">$(7x-2y)(7x-y)(7x-3y)$</span></p>
  <p class="mt-1"><b>(2)</b> $(x-1)(2x+3)^3-(x-1)^3(2x+3)=(x-1)(2x+3)\\left[(2x+3)^2-(x-1)^2\\right]=$<span class="cloze">$(x-1)(2x+3)(3x+2)(x+4)$</span></p>
  <p class="mt-1"><b>(3)</b> $9x^2-24xy+16y^2=(3x)^2-2(3x)(4y)+(4y)^2=$<span class="cloze">$(3x-4y)^2$</span></p>

  <h3 class="font-bold mt-4 mb-2">練習二</h3>
  <p><b>(1)</b> $-\\dfrac14x^3-\\dfrac13x^2y-\\dfrac19xy^2=-x\\left(\\dfrac14x^2+\\dfrac13xy+\\dfrac19y^2\\right)=$<span class="cloze">$-x\\left(\\dfrac12x+\\dfrac13y\\right)^2$</span></p>
  <p class="mt-1"><b>(2)</b> $x^8-y^8=(x^4-y^4)(x^4+y^4)=$<span class="cloze">$(x-y)(x+y)(x^2+y^2)(x^4+y^4)$</span></p>
  <p class="mt-1"><b>(3)</b> $-4x^2-y^2+4xy=-(4x^2-4xy+y^2)=$<span class="cloze">$-(2x-y)^2$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">【因式分解－十字交乘法】講解三</h3>
  <p><b>(1)</b> $x^2+10x+24=$<span class="cloze">$(x+4)(x+6)$</span></p>
  <p class="mt-1"><b>(2)</b> $-x^2+xy+6y^2=-(x^2-xy-6y^2)=$<span class="cloze">$-(x-3y)(x+2y)$</span></p>
  <p class="mt-1"><b>(3)</b> $(x^2-x)^2+8(x-x^2)+12=(x^2-x)^2-8(x^2-x)+12$，把 $x^2-x$ 當成一個整體：</p>
  <p>$=(x^2-x-2)(x^2-x-6)=$<span class="cloze">$(x+1)(x-2)(x+2)(x-3)$</span></p>

  <h3 class="font-bold mt-4 mb-2">練習三</h3>
  <p><b>(1)</b> $x^5-3x^3-4x=x(x^4-3x^2-4)=x(x^2-4)(x^2+1)=$<span class="cloze">$x(x-2)(x+2)(x^2+1)$</span></p>
  <p class="mt-1"><b>(2)</b> $x^4-5x^2+4=(x^2-1)(x^2-4)=$<span class="cloze">$(x-1)(x+1)(x-2)(x+2)$</span></p>
  <p class="mt-1"><b>(3)</b> $5a^4b-5a^3b^2-10a^2b^3=5a^2b(a^2-ab-2b^2)=$<span class="cloze">$5a^2b(a-2b)(a+b)$</span></p>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">📌 解題小偏方（歸納）</h3>
  <ul class="list-disc pl-5 space-y-1">
    <li>數字計算出現接近整數（如 $199\\times201$、$899^2-101^2$）→ 先想平方差或令 $a=2000$ 的代換。</li>
    <li>連乘 $(2-1)(2+1)(2^2+1)(2^4+1)\\cdots$ → 補上 $(a-1)$ 後連續用平方差，結果為 $a^{2^k}-1$。</li>
    <li>已知 $x\\pm\\dfrac1x$ 求 $x^2+\\dfrac1{x^2}$ → 平方後 $\\mp2$ 或 $\\pm2$。</li>
    <li>某式為 $(x-r)$ 的倍式 → 代入 $x=r$ 使其為 $0$（因式定理）。</li>
    <li>四連乘 $(x+1)(x+2)(x+3)(x+4)$ → 首尾、中間配對，得到 $(x^2+5x+4)(x^2+5x+6)$。</li>
  </ul>
</div>
`,

  traps: `<ul class="space-y-2">
<li class="${TP}">⚠️ 因式分解的第一步永遠先看有沒有<b>公因式</b>可以提出；提完之後再檢查括號內能否繼續分解（要分解到不能再分為止）。</li>
<li class="${TP}">⚠️ $(a+b)^2\\neq a^2+b^2$；展開時一定有中間項 $2ab$。同理 $(a-b)^2=a^2-2ab+b^2$，最後一項 $b^2$ 為<b>正</b>。</li>
<li class="${TP}">⚠️ 平方差 $a^2-b^2=(a-b)(a+b)$ 只適用「<b>相減</b>」；$a^2+b^2$ 在實數範圍內不能分解。</li>
<li class="${TP}">⚠️ 變號法則：<b>奇數次方</b>括號變號時，括號前的正負號也要改；<b>偶數次方</b>括號前的符號不變。例如 $(a-b)^3=-(b-a)^3$，但 $(a-b)^2=(b-a)^2$。</li>
<li class="${TP}">⚠️ 首項係數為負時，先提出 $-1$ 再分解，例如 $-x^2+xy+6y^2=-(x-3y)(x+2y)$，不要漏掉負號。</li>
<li class="${TP}">⚠️ 因式不列入常數多項式，且各因式的係數不要有分數；分數公因式如 $\\dfrac1{12}xy$ 只用來提出，括號內須化為整數係數。</li>
<li class="${TP}">⚠️ 十字交乘要確認<b>交叉相乘相加</b>等於中間項，且常數項的正負號要配對正確（常數項為負，兩數異號；為正，兩數同號且與中間項同號）。</li>
<li class="${TP}">⚠️ 把 $x^2-x$ 這類「整體」當成新變數時，若遇到 $(x-x^2)$ 要先變號為 $-(x^2-x)$，才能統一換元。</li>
<li class="${TP}">⚠️ 「$A+B$ 的次數」：兩個一次數相同的多項式相加，最高次項可能相消，故次數為「<b>不大於</b>原次數」，不能直接說等於原次數。</li>
<li class="${TP}">⚠️ 計算因式個數時，「因式」不含常數，也要把<b>自己本身</b>算進去；例如 3 個相異一次因式共有 $2^3-1=7$ 個因式。</li>
<li class="${TP}">⚠️ 已知 $x-\\dfrac1x$ 求 $x^2+\\dfrac1{x^2}$ 是加 $2$；已知 $x+\\dfrac1x$ 才是減 $2$，符號別搞混。</li>
<li class="${TP}">⚠️ 代入求值時，先化簡成「整體」形式再代入（如 $x-2y=3$），可避免大量展開與計算錯誤。</li>
<li class="${TP}">⚠️ 利用 $a+b+c=0$ 時才有 $a^2+b^2+c^2=-2(ab+bc+ca)$，條件不符不能使用。</li>
</ul>`,

  lab: `
<div class="${BC}">
  <h3 class="font-bold mb-2">🧮 實驗一：二次三項式因式分解器</h3>
  <p class="text-sm mb-2">輸入 $ax^2+bx+c$ 的整數係數，系統自動「提公因式 → 十字交乘」嘗試分解。</p>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <label class="text-sm">a<input id="m11-a" type="number" step="1" class="${IN}" value="1"></label>
    <label class="text-sm">b<input id="m11-b" type="number" step="1" class="${IN}" value="10"></label>
    <label class="text-sm">c<input id="m11-c" type="number" step="1" class="${IN}" value="24"></label>
  </div>
  <div id="m11-fout" class="${TP}"></div>
</div>
<div class="${BC}">
  <h3 class="font-bold mb-2">🧮 實驗二：乘法公式求值計算機</h3>
  <p class="text-sm mb-2">輸入已知的和（或差）與乘積，自動求出 $a^2+b^2$ 與另一平方式。</p>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <label class="text-sm">已知類型
      <select id="m11-mode" class="${IN}">
        <option value="sum">已知 a+b 與 ab</option>
        <option value="diff">已知 a−b 與 ab</option>
      </select>
    </label>
    <label class="text-sm">和或差<input id="m11-s" type="number" step="any" class="${IN}" value="5"></label>
    <label class="text-sm">乘積 ab<input id="m11-p" type="number" step="any" class="${IN}" value="6"></label>
  </div>
  <div id="m11-out2" class="${TP} mb-4"></div>
  <p class="text-sm mb-2">倒數型：已知 $x\\pm\\dfrac1x$ 求 $x^2+\\dfrac1{x^2}$。</p>
  <div class="grid grid-cols-2 gap-2 mb-2">
    <label class="text-sm">類型
      <select id="m11-rmode" class="${IN}">
        <option value="plus">已知 x+1/x</option>
        <option value="minus">已知 x−1/x</option>
      </select>
    </label>
    <label class="text-sm">數值 t<input id="m11-t" type="number" step="any" class="${IN}" value="4"></label>
  </div>
  <div id="m11-out3" class="${TP}"></div>
</div>`,

  labInit(root) {
    var $q = function (s) { return root.querySelector(s); };
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
    function lin(p, q) {
      var s = '';
      if (p === 1) s = 'x'; else if (p === -1) s = '-x'; else s = p + 'x';
      if (q > 0) s += '+' + q; else if (q < 0) s += q;
      return s;
    }
    function num(v) { return (Math.round(v * 1e6) / 1e6).toString(); }

    function factorize() {
      var a = parseInt($q('#m11-a').value, 10);
      var b = parseInt($q('#m11-b').value, 10);
      var c = parseInt($q('#m11-c').value, 10);
      var out = $q('#m11-fout');
      if (isNaN(a) || isNaN(b) || isNaN(c)) { out.textContent = '請輸入整數係數。'; return; }
      if (a === 0) { out.textContent = 'a 不可為 0（必須是二次式）。'; return; }
      var g = gcd(gcd(a, b), c);
      var k = g * (a < 0 ? -1 : 1);
      var A = a / k, B = b / k, C = c / k;
      var prefix = (k === 1) ? '' : (k === -1 ? '-' : String(k));
      var poly = lin2(a, b, c);
      var lines = [];
      lines.push('原式：' + poly);
      if (k !== 1) lines.push('步驟 1 提公因式：' + (k === -1 ? '-1' : k) + ' × (' + lin2(A, B, C) + ')');
      var D = b * b - 4 * a * c;
      var res = null;
      if (C === 0) {
        res = prefix + 'x(' + lin(A, B) + ')';
      } else {
        var found = null;
        for (var p = 1; p <= Math.abs(A) && !found; p++) {
          if (A % p !== 0) continue;
          var r = A / p;
          for (var q = -Math.abs(C); q <= Math.abs(C); q++) {
            if (q === 0 || C % q !== 0) continue;
            var s = C / q;
            if (p * s + q * r === B) { found = [[p, q], [r, s]]; break; }
          }
        }
        if (found) {
          res = prefix + '(' + lin(found[0][0], found[0][1]) + ')(' + lin(found[1][0], found[1][1]) + ')';
          lines.push('步驟 2 十字交乘：' + found[0][0] + '×' + found[1][1] + ' + ' + found[0][1] + '×' + found[1][0] + ' = ' + B + '（中間項係數）✓');
        }
      }
      if (res) lines.push('✅ 因式分解結果：' + res);
      else lines.push('❌ 在整數範圍內無法因式分解（質式）。');
      lines.push('判別式 D = b² − 4ac = ' + D);
      if (D >= 0) {
        var sq = Math.sqrt(D);
        lines.push('兩根：x = ' + num((-b + sq) / (2 * a)) + ' 或 x = ' + num((-b - sq) / (2 * a)));
      } else {
        lines.push('D < 0，無實數根。');
      }
      out.innerHTML = lines.join('<br>');
    }
    function lin2(a, b, c) {
      var s = (a === 1 ? '' : (a === -1 ? '-' : a)) + 'x²';
      if (b !== 0) s += (b > 0 ? '+' : '') + (b === 1 ? '' : (b === -1 ? '-' : b)) + 'x';
      if (c !== 0) s += (c > 0 ? '+' : '') + c;
      return s;
    }

    function calc2() {
      var mode = $q('#m11-mode').value;
      var S = parseFloat($q('#m11-s').value);
      var P = parseFloat($q('#m11-p').value);
      var out = $q('#m11-out2');
      if (isNaN(S) || isNaN(P)) { out.textContent = '請輸入數值。'; return; }
      var html;
      if (mode === 'sum') {
        html = 'a² + b² = (a+b)² − 2ab = ' + num(S * S) + ' − ' + num(2 * P) + ' = <b>' + num(S * S - 2 * P) + '</b><br>' +
               '(a−b)² = (a+b)² − 4ab = ' + num(S * S) + ' − ' + num(4 * P) + ' = <b>' + num(S * S - 4 * P) + '</b>';
        if (S * S - 4 * P < 0) html += '<br>⚠️ (a−b)² < 0，不存在實數 a、b。';
      } else {
        html = 'a² + b² = (a−b)² + 2ab = ' + num(S * S) + ' + ' + num(2 * P) + ' = <b>' + num(S * S + 2 * P) + '</b><br>' +
               '(a+b)² = (a−b)² + 4ab = ' + num(S * S) + ' + ' + num(4 * P) + ' = <b>' + num(S * S + 4 * P) + '</b>';
        if (S * S + 4 * P < 0) html += '<br>⚠️ (a+b)² < 0，不存在實數 a、b。';
      }
      out.innerHTML = html;
    }

    function calc3() {
      var mode = $q('#m11-rmode').value;
      var t = parseFloat($q('#m11-t').value);
      var out = $q('#m11-out3');
      if (isNaN(t)) { out.textContent = '請輸入數值。'; return; }
      if (mode === 'plus') {
        var v = t * t - 2;
        var h = 'x² + 1/x² = (x+1/x)² − 2 = ' + num(t * t) + ' − 2 = <b>' + num(v) + '</b>';
        if (Math.abs(t) < 2) h += '<br>⚠️ 實數 x 滿足 |x+1/x| ≥ 2，此值無實數解。';
        out.innerHTML = h;
      } else {
        var v2 = t * t + 2;
        out.innerHTML = 'x² + 1/x² = (x−1/x)² + 2 = ' + num(t * t) + ' + 2 = <b>' + num(v2) + '</b>';
      }
    }

    ['#m11-a', '#m11-b', '#m11-c'].forEach(function (id) { $q(id).addEventListener('input', factorize); });
    ['#m11-mode', '#m11-s', '#m11-p'].forEach(function (id) { $q(id).addEventListener('input', calc2); });
    ['#m11-rmode', '#m11-t'].forEach(function (id) { $q(id).addEventListener('input', calc3); });
    factorize(); calc2(); calc3();
  },

  questions: [
    // ===== 十分鐘即時練習（能力一）=====
    { id: 'math11-1', src: '十分鐘即時練習（能力一）',
      q: `已知 $A$、$B$ 均為一元二次式，則 $A+B$ 之次數為？`, img: '',
      opts: [`4 次`, `2 次`, `1 次`, `不大於 2 次`], ans: 3,
      exp: `設 $A$、$B$ 的次數分別為 $m$、$n$。<br>① 若 $m=n$，則 $A\\pm B$ 的次數<b>不大於 $m$</b>（最高次項可能相消，例如 $(x^2+1)+(-x^2+x)=x+1$）。<br>② 若 $m>n$，則 $A\\pm B$ 的次數為 $m$。<br>本題 $m=n=2$，所以 $A+B$ 的次數不大於 2，選 (D)。` },
    { id: 'math11-2', src: '十分鐘即時練習（能力一）',
      q: `利用分配律求 $2008\\times2007\\times\\left(\\dfrac{2007}{2008}-\\dfrac{2008}{2007}\\right)=$？`, img: '',
      opts: [`$0$`, `$1$`, `$4015$`, `$-4015$`], ans: 3,
      exp: `分配律：$2008\\times2007\\times\\dfrac{2007}{2008}-2008\\times2007\\times\\dfrac{2008}{2007}=2007^2-2008^2$。<br>平方差：$(2007+2008)(2007-2008)=4015\\times(-1)=-4015$。` },
    { id: 'math11-3', src: '十分鐘即時練習（能力一）',
      q: `試用平方差公式，求 $(2-1)(2+1)(2^2+1)(2^4+1)(2^8+1)$ 的個位數與十位數字的和為多少？`, img: '',
      opts: [`2`, `4`, `6`, `8`], ans: 3,
      exp: `連續使用平方差：$(2-1)(2+1)=2^2-1$，再乘 $(2^2+1)$ 得 $2^4-1$，…，最後得 $2^{16}-1$。<br>$2^{16}=65536$，故 $2^{16}-1=65535$，個位數 $5$、十位數 $3$，和為 $3+5=8$。` },
    { id: 'math11-4', src: '十分鐘即時練習（能力一）',
      q: `試化簡 $1998\\times2002-1997^2=$？`, img: '',
      opts: [`11985`, `11986`, `11987`, `11988`], ans: 2,
      exp: `$1998\\times2002=(2000-2)(2000+2)=2000^2-4$；$1997^2=(2000-3)^2=2000^2-12000+9$。<br>相減：$-4-(-12000+9)=-4+12000-9=11987$。` },
    { id: 'math11-5', src: '十分鐘即時練習（能力一）',
      q: `將下式展開並化簡，按降冪排列：$(x^2+2)^2-(2x-1)^2=$？`, img: '',
      opts: [`$x^4+x+3$`, `$x^4+4x-3$`, `$x^4+4x+3$`, `$x^4-x-3$`], ans: 2,
      exp: `$(x^2+2)^2=x^4+4x^2+4$，$(2x-1)^2=4x^2-4x+1$。<br>相減：$x^4+4x^2+4-4x^2+4x-1=x^4+4x+3$。` },

    // ===== 十分鐘即時練習（能力二）=====
    { id: 'math11-6', src: '十分鐘即時練習（能力二）',
      q: `已知 $a>0$，若 $x^2+ax+5$ 可以（在整數範圍內）因式分解，則 $a$ 的值為多少？`, img: '',
      opts: [`2`, `3`, `5`, `6`], ans: 3,
      exp: `常數項 $5=1\\times5$（正整數因數對只有 $1,5$），十字交乘：$x^2+(1+5)x+5=(x+1)(x+5)$，所以 $a=1+5=6$。` },
    { id: 'math11-7', src: '十分鐘即時練習（能力二）',
      q: `若 $3x^2+mx-12$ 為 $x-1$ 的倍式，則亦為下列何者的倍式？`, img: '',
      opts: [`$x+3$`, `$x+4$`, `$2x+3$`, `$2x-3$`], ans: 1,
      exp: `$x-1$ 為因式 → 以 $x=1$ 代入得 $0$：$3+m-12=0$，$m=9$。<br>$3x^2+9x-12=3(x^2+3x-4)=3(x-1)(x+4)$，所以亦為 $x+4$ 的倍式。` },
    { id: 'math11-8', src: '十分鐘即時練習（能力二）',
      q: `已知多項式 $12x^2+ax+b$ 可分解成 $(4x-3)(cx-5)$，其中 $a$、$b$、$c$ 為整數，則關於 $a$、$b$、$c$ 的敘述，下列何者正確？`, img: '',
      opts: [`$a+b=c$`, `$a+b+c<0$`, `$a>c$`, `$a+b>0$`], ans: 1,
      exp: `比較 $x^2$ 係數：$4c=12$，$c=3$。常數項：$b=(-3)\\times(-5)=15$。<br>$x$ 係數：$a=4\\times(-5)+(-3)\\times c=-20-9=-29$。<br>驗算 $(4x-3)(3x-5)=12x^2-29x+15$。<br>$a+b+c=-29+15+3=-11<0$，選 (B)。` },
    { id: 'math11-9', src: '十分鐘即時練習（能力二）',
      q: `試求 $(\\sqrt{11}+\\sqrt{13})^2(\\sqrt{11}-\\sqrt{13})^2$ 之值為何？`, img: '',
      opts: [`2`, `4`, `6`, `8`], ans: 1,
      exp: `先合併再平方：$\\left[(\\sqrt{11}+\\sqrt{13})(\\sqrt{11}-\\sqrt{13})\\right]^2=(11-13)^2=(-2)^2=4$。` },
    { id: 'math11-10', src: '十分鐘即時練習（能力二）',
      q: `試求 $(\\sqrt{13}+\\sqrt{12})^{200}(\\sqrt{13}-\\sqrt{12})^{200}$ 之值為何？`, img: '',
      opts: [`1`, `2`, `3`, `4`], ans: 0,
      exp: `$\\left[(\\sqrt{13}+\\sqrt{12})(\\sqrt{13}-\\sqrt{12})\\right]^{200}=(13-12)^{200}=1^{200}=1$。` },

    // ===== 基本觀念題 =====
    { id: 'math11-11', src: '基本觀念題',
      q: `若 $2x^3+3x^2-8x-12=(x+2)(x-2)(2x+3)$，請問其所有的因式（不含常數因式）有多少個？`, img: '',
      opts: [`3`, `5`, `7`, `9`], ans: 2,
      exp: `因式有：$(x+2)$、$(x-2)$、$(2x+3)$、$(x+2)(x-2)$、$(x+2)(2x+3)$、$(x-2)(2x+3)$、$(x+2)(x-2)(2x+3)$，共 $3+3+1=7$ 個（即 $2^3-1$）。` },
    { id: 'math11-12', src: '基本觀念題',
      q: `若 $2x-3$ 是 $4x^2+2x+m$ 的因式，請問 $m$ 值為何？`, img: '',
      opts: [`$-6$`, `$6$`, `$-12$`, `$12$`], ans: 2,
      exp: `長除法：$(4x^2+2x+m)\\div(2x-3)$，商 $2x+4$，餘式 $m+12$。<br>能整除 → $m+12=0$，$m=-12$。<br>（另解：令 $x=\\frac32$ 代入 $4\\cdot\\frac94+3+m=0$，$m=-12$。）` },
    { id: 'math11-13', src: '基本觀念題',
      q: `下列各多項式，何者<b>不是</b> $x^3+x^2-4x-4$ 的因式？`, img: '',
      opts: [`$x-1$`, `$x+1$`, `$x-2$`, `$x+2$`], ans: 0,
      exp: `$x^3+x^2-4x-4=x^2(x+1)-4(x+1)=(x^2-4)(x+1)=(x-2)(x+2)(x+1)$。<br>因式為 $x-2$、$x+2$、$x+1$，不含 $x-1$（代入 $x=1$ 得 $-6\\ne0$）。` },
    { id: 'math11-14', src: '基本觀念題',
      q: `下列各多項式，何者為 $xy-8+4x-2y$ 的因式？`, img: '',
      opts: [`$y-2$`, `$x+2$`, `$x+4$`, `$y-4$`], ans: 0,
      exp: `分組分解法：把含 $x$ 的項與含 $y$ 的項重新配組後提公因式。<br>⚠️ 依題目所印算式，$xy+4x-2y-8=x(y+4)-2(y+4)=(x-2)(y+4)$，選項中並無對應因式；原書解答為 (A) $y-2$，推測原題應為 $xy-8+4y-2x=y(x+4)-2(x+4)=(x+4)(y-2)$，此時 $y-2$ 為因式（答案以原書 (A) 為準）。<br>解題重點：看到四項式，先分組、再提公因式，最後提出共同括號。` },
    { id: 'math11-15', src: '基本觀念題',
      q: `下列四個式子中，（甲）$a+b+c$（乙）$a-b+c$（丙）$a+b-c$（丁）$a-b-c$，其中哪二個是 $a^2-b^2+2bc-c^2$ 的因式？`, img: '',
      opts: [`甲和乙`, `乙和丙`, `丙和丁`, `丁和甲`], ans: 1,
      exp: `$a^2-b^2+2bc-c^2=a^2-(b^2-2bc+c^2)=a^2-(b-c)^2$。<br>平方差：$[a-(b-c)][a+(b-c)]=(a-b+c)(a+b-c)$，即（乙）和（丙）。` },
    { id: 'math11-16', src: '基本觀念題',
      q: `若 $x-y+1=0$，試求 $x^2-2xy+y^2-4x+4y+3$ 之值為何？`, img: '',
      opts: [`0`, `8`, `16`, `24`], ans: 1,
      exp: `由已知 $x-y=-1$。<br>原式 $=(x-y)^2-4(x-y)+3=(-1)^2-4\\times(-1)+3=1+4+3=8$。` },
    { id: 'math11-17', src: '基本觀念題',
      q: `試計算 $2\\times399^2-5\\times399-7$ 的結果為下列哪一數？`, img: '',
      opts: [`3233000`, `322000`, `317400`, `316400`], ans: 3,
      exp: `令 $a=399$：$2a^2-5a-7=(2a-7)(a+1)$（十字交乘）。<br>$=(2\\times399-7)(399+1)=791\\times400=316400$。` },
    { id: 'math11-18', src: '基本觀念題',
      q: `已知多項式 $12x^2+ax+b$ 可分解成 $(4x-3)(cx-5)$，其中 $a$、$b$、$c$ 為整數，則關於 $a$、$b$、$c$ 的敘述，下列何者正確？`, img: '',
      opts: [`$a+b=c$`, `$a+b+c<0$`, `$a>c$`, `$a+b>0$`], ans: 1,
      exp: `$4c=12\\Rightarrow c=3$；$b=(-3)(-5)=15$；$a=4\\times(-5)+(-3)\\times3=-29$。<br>$a+b+c=-29+15+3=-11<0$，選 (B)。` },
    { id: 'math11-19', src: '基本觀念題',
      q: `試求 $(\\sqrt7+\\sqrt6)^{200}(\\sqrt7-\\sqrt6)^{200}$ 之值為何？`, img: '',
      opts: [`1`, `2`, `3`, `4`], ans: 0,
      exp: `$\\left[(\\sqrt7+\\sqrt6)(\\sqrt7-\\sqrt6)\\right]^{200}=(7-6)^{200}=1$。` },
    { id: 'math11-20', src: '基本觀念題',
      q: `若設 $a^2-5a+1=0$，則 $(a-2)(a-3)=$？`, img: '',
      opts: [`2`, `3`, `4`, `5`], ans: 3,
      exp: `由 $a^2-5a+1=0$ 得 $a^2-5a=-1$。<br>$(a-2)(a-3)=a^2-5a+6=-1+6=5$。` },

    // ===== 溫故歷屆基測試題 =====
    { id: 'math11-21', src: '溫故歷屆基測試題（95 基測一）',
      q: `$\\left(69\\dfrac{17}{23}\\right)\\times\\left(70\\dfrac{6}{23}\\right)=a+b$，若 $a$ 為正整數且 $0<b<1$，則 $a=$？`, img: '',
      opts: [`3583`, `3584`, `4899`, `4900`], ans: 2,
      exp: `$69\\dfrac{17}{23}=70-\\dfrac6{23}$，$70\\dfrac6{23}=70+\\dfrac6{23}$。<br>平方差：原式 $=70^2-\\left(\\dfrac6{23}\\right)^2=4900-\\dfrac{36}{529}=4899+\\dfrac{493}{529}$。<br>所以 $a=4899$，$b=\\dfrac{493}{529}$。` },
    { id: 'math11-22', src: '溫故歷屆基測試題（94 基測一）',
      q: `計算 $899^2-101^2$ 之值為何？`, img: '',
      opts: [`788000`, `798000`, `888000`, `898000`], ans: 1,
      exp: `$899^2-101^2=(899+101)(899-101)=1000\\times798=798000$。` },
    { id: 'math11-23', src: '溫故歷屆基測試題（94 基測二）',
      q: `計算 $\\dfrac1{389}+\\dfrac{390\\times388}{389}-379$ 之值為何？`, img: '',
      opts: [`1`, `10`, `$\\dfrac1{389}$`, `$\\dfrac{12}{389}$`], ans: 1,
      exp: `$390\\times388=(389+1)(389-1)=389^2-1$。<br>原式 $=\\dfrac{1+389^2-1}{389}-379=\\dfrac{389^2}{389}-379=389-379=10$。` },
    { id: 'math11-24', src: '溫故歷屆基測試題（93 基測二）',
      q: `若 $1999^2-2000^2=1333\\times a$，則 $a=$？`, img: '',
      opts: [`1`, `$-1$`, `3`, `$-3$`], ans: 3,
      exp: `$1999^2-2000^2=(1999+2000)(1999-2000)=3999\\times(-1)=-3999$。<br>$-3999=1333\\times a\\Rightarrow a=-3$。` },
    { id: 'math11-25', src: '溫故歷屆基測試題（93 基測二）',
      q: `如圖(a)，四邊形 $ABCD$、$EFGH$ 均是長為 $2x$、寬為 $3$ 的矩形。今將兩個矩形做部分疊合，使得 $E$ 點在 $\\overline{AD}$ 上，$B$ 點在 $\\overline{FG}$ 上，如圖(b)所示。若連接 $\\overline{CH}$，則五邊形 $AGHCD$ 的面積為何？`,
      img: `<svg viewBox="0 0 260 240" width="260" height="240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圖(b) 兩矩形疊合">
<polygon points="60,210 210,210 210,170 100,60 60,60" fill="rgba(59,130,246,0.25)" stroke="none"/>
<rect x="60" y="60" width="40" height="150" fill="none" stroke="currentColor"/>
<rect x="60" y="170" width="150" height="40" fill="none" stroke="currentColor"/>
<line x1="100" y1="60" x2="210" y2="170" stroke="currentColor" stroke-dasharray="4 3"/>
<text x="46" y="58" fill="currentColor" font-size="13">D</text>
<text x="104" y="56" fill="currentColor" font-size="13">C</text>
<text x="44" y="174" fill="currentColor" font-size="13">E</text>
<text x="214" y="168" fill="currentColor" font-size="13">H</text>
<text x="22" y="226" fill="currentColor" font-size="13">A(F)</text>
<text x="98" y="226" fill="currentColor" font-size="13">B</text>
<text x="214" y="226" fill="currentColor" font-size="13">G</text>
<text x="130" y="30" text-anchor="middle" fill="currentColor" font-size="13">圖(b)</text>
</svg>`,
      opts: [`$4x^2-\\dfrac92$`, `$4x^2+\\dfrac92$`, `$2x^2+6x-\\dfrac92$`, `$2x^2+6x+\\dfrac92$`], ans: 2,
      exp: `把五邊形 $AGHCD$ 看成「邊長 $2x$ 的正方形」減去右上角的等腰直角三角形，三角形兩股長皆為 $2x-3$。<br>面積 $=(2x)^2-\\dfrac12(2x-3)^2=4x^2-\\dfrac12(4x^2-12x+9)=4x^2-2x^2+6x-\\dfrac92=2x^2+6x-\\dfrac92$。` },
    { id: 'math11-26', src: '溫故歷屆基測試題（93 基測二）',
      q: `求 $2001\\times2002-1999\\times2004$ 之值為何？`, img: '',
      opts: [`6`, `16`, `26`, `36`], ans: 0,
      exp: `設 $a=2000$：$(a+1)(a+2)-(a-1)(a+4)=(a^2+3a+2)-(a^2+3a-4)=6$。` },

    // ===== 模擬學力基測試題 =====
    { id: 'math11-27', src: '模擬學力基測試題',
      q: `已知圖中四塊長方形的面積分別是 $x$、$y$、$5$、$10$（上排為 $x$、$y$，下排為 $5$、$10$），試求 $\\dfrac{y-x}{y+x}$ 為何？`,
      img: `<svg viewBox="0 0 220 140" width="220" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四塊長方形面積">
<rect x="20" y="10" width="60" height="70" fill="rgba(148,163,184,0.35)" stroke="currentColor"/>
<rect x="80" y="10" width="120" height="70" fill="rgba(148,163,184,0.35)" stroke="currentColor"/>
<rect x="20" y="80" width="60" height="40" fill="none" stroke="currentColor"/>
<rect x="80" y="80" width="120" height="40" fill="none" stroke="currentColor"/>
<text x="50" y="50" text-anchor="middle" fill="currentColor" font-size="16">x</text>
<text x="140" y="50" text-anchor="middle" fill="currentColor" font-size="16">y</text>
<text x="50" y="105" text-anchor="middle" fill="currentColor" font-size="14">5</text>
<text x="140" y="105" text-anchor="middle" fill="currentColor" font-size="14">10</text>
</svg>`,
      opts: [`$\\dfrac12$`, `$\\dfrac13$`, `$\\dfrac14$`, `$\\dfrac15$`], ans: 1,
      exp: `下排兩塊高度相同，面積比 $5:10=1:2$，所以兩欄的寬度比為 $1:2$。<br>上排兩塊也同高，面積比等於寬度比：$x:y=1:2$，即 $y=2x$。<br>$\\dfrac{y-x}{y+x}=\\dfrac{2x-x}{2x+x}=\\dfrac{x}{3x}=\\dfrac13$。` },
    { id: 'math11-28', src: '模擬學力基測試題',
      q: `設一正整數 $n$ 除以 $6$ 餘 $5$，則 $n^2$ 除以 $4$ 餘式為何？`, img: '',
      opts: [`1`, `3`, `5`, `7`], ans: 0,
      exp: `$n=6p+5$，$n^2=36p^2+60p+25=4(9p^2+15p+6)+1$，所以餘 $1$。` },
    { id: 'math11-29', src: '模擬學力基測試題',
      q: `如圖，將長方形 $ABCD$ 分成四個小長方形，其面積分別為 $mp$、$mn$、$pq$、$nq$，則 $\\overline{AD}+\\overline{AB}=$？`,
      img: `<svg viewBox="0 0 250 190" width="250" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="長方形分成四塊">
<rect x="40" y="30" width="100" height="70" fill="none" stroke="currentColor"/>
<rect x="140" y="30" width="60" height="70" fill="none" stroke="currentColor"/>
<rect x="40" y="100" width="100" height="50" fill="none" stroke="currentColor"/>
<rect x="140" y="100" width="60" height="50" fill="none" stroke="currentColor"/>
<text x="90" y="70" text-anchor="middle" fill="currentColor" font-size="14">mp</text>
<text x="170" y="70" text-anchor="middle" fill="currentColor" font-size="14">pq</text>
<text x="90" y="130" text-anchor="middle" fill="currentColor" font-size="14">mn</text>
<text x="170" y="130" text-anchor="middle" fill="currentColor" font-size="14">nq</text>
<text x="28" y="26" fill="currentColor" font-size="13">A</text>
<text x="204" y="26" fill="currentColor" font-size="13">D</text>
<text x="28" y="166" fill="currentColor" font-size="13">B</text>
<text x="204" y="166" fill="currentColor" font-size="13">C</text>
</svg>`,
      opts: [`$m-q-p-n$`, `$m+q-p+n$`, `$m-q+p-n$`, `$m+q+p+n$`], ans: 3,
      exp: `四個小長方形的面積和 $=mp+pq+mn+nq=p(m+q)+n(m+q)=(m+q)(p+n)$。<br>而長方形面積 $=\\overline{AD}\\times\\overline{AB}$，所以 $\\overline{AD}=m+q$，$\\overline{AB}=p+n$，故 $\\overline{AD}+\\overline{AB}=m+q+p+n$。` },
    { id: 'math11-30', src: '模擬學力基測試題',
      q: `若 $x+2$ 與 $x-3$ 均為 $x^3+ax^2+bx-6$ 的因式，求 $a-b$ 之值為何？`, img: '',
      opts: [`1`, `3`, `5`, `7`], ans: 3,
      exp: `以 $x=-2$、$x=3$ 代入皆為 $0$：<br>$$\\begin{cases}-8+4a-2b-6=0\\\\27+9a+3b-6=0\\end{cases}\\Rightarrow\\begin{cases}2a-b=7\\ \\cdots①\\\\3a+b=-7\\ \\cdots②\\end{cases}$$<br>① + ②：$5a=0$，$a=0$，$b=-7$。<br>$a-b=0-(-7)=7$。<br>（驗算：$(x+2)(x-3)(x+1)=x^3-7x-6$ ✓）` },
    { id: 'math11-31', src: '模擬學力基測試題',
      q: `如圖所示，平行四邊形底邊（上方）長為 $89$、高為 $\\dfrac{89}{2}$，內部有一個兩股皆為 $11$ 的白色直角三角形，求灰色部分的面積。`,
      img: `<svg viewBox="0 0 320 170" width="320" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行四邊形內有白色直角三角形">
<polygon points="90,25 280,25 210,145 20,145" fill="rgba(148,163,184,0.5)" stroke="currentColor"/>
<line x1="90" y1="25" x2="90" y2="145" stroke="currentColor" stroke-dasharray="4 3"/>
<polygon points="185,50 185,105 215,77" fill="white" stroke="currentColor"/>
<text x="185" y="16" text-anchor="middle" fill="currentColor" font-size="13">89</text>
<text x="70" y="92" text-anchor="middle" fill="currentColor" font-size="13">89/2</text>
<text x="176" y="82" text-anchor="end" fill="currentColor" font-size="12">11</text>
<text x="212" y="64" fill="currentColor" font-size="12">11</text>
</svg>`,
      opts: [`2990`, `3900`, `7800`, `8700`], ans: 1,
      exp: `灰色面積 $=$ 平行四邊形面積 $-$ 三角形面積。<br>$=89\\times\\dfrac{89}{2}-\\dfrac12\\times11\\times11=\\dfrac12(89^2-11^2)$。<br>$=\\dfrac12(89+11)(89-11)=\\dfrac12\\times100\\times78=3900$（平方單位）。` },
    { id: 'math11-32', src: '模擬學力基測試題',
      q: `試求 $\\sqrt{95\\times99\\times101\\times105+144}$ 之值為何？`, img: '',
      opts: [`7789`, `8897`, `9987`, `9897`], ans: 2,
      exp: `$95\\times105=(100-5)(100+5)=100^2-25$，$99\\times101=(100-1)(100+1)=100^2-1$。<br>令 $a=100^2$：$(a-25)(a-1)+144=a^2-26a+25+144=a^2-26a+169=(a-13)^2$。<br>原式 $=\\sqrt{(100^2-13)^2}=10000-13=9987$。` },
    { id: 'math11-33', src: '模擬學力基測試題',
      q: `試因式分解 $1-4x^2-9y^2+36x^2y^2$ 為下列何者？`, img: '',
      opts: [`$(1-2x)(1+2x)(1-3y)(1+3y)$`, `$(1-2x)^2(1-3y)^2$`, `$(2x-1)^2(3y-1)^2$`, `$(2x-1)(1+2x)(3y-1)(1+3y)$`], ans: 0,
      exp: `分組提公因式：$1-4x^2-9y^2+36x^2y^2=(1-4x^2)-9y^2(1-4x^2)=(1-4x^2)(1-9y^2)$。<br>再用平方差：$(1-2x)(1+2x)(1-3y)(1+3y)$。` },
    { id: 'math11-34', src: '模擬學力基測試題',
      q: `若 $7\\times9\\times(8^2+1)\\times(8^4+1)\\times(8^8+1)=2^n-1$，且 $n$ 為正整數，則 $n=$？`, img: '',
      opts: [`64`, `48`, `32`, `24`], ans: 1,
      exp: `$7\\times9=(8-1)(8+1)$，連續使用平方差：<br>原式 $=(8-1)(8+1)(8^2+1)(8^4+1)(8^8+1)=8^{16}-1=(2^3)^{16}-1=2^{48}-1$，所以 $n=48$。` },
    { id: 'math11-35', src: '模擬學力基測試題',
      q: `若 $x^2+5x-5=0$，則 $(x+1)(x+2)(x+3)(x+4)$ 之值為何？`, img: '',
      opts: [`76`, `45`, `84`, `99`], ans: 3,
      exp: `由已知 $x^2+5x=5$。<br>原式 $=[(x+1)(x+4)][(x+2)(x+3)]=(x^2+5x+4)(x^2+5x+6)=(5+4)(5+6)=99$。` },
    { id: 'math11-36', src: '模擬學力基測試題',
      q: `一元二次式 $6x^2+4x+3$ 可化為 $a(x+1)^2+b(x+1)+c$，則下列何者正確？`, img: '',
      opts: [`$a>b$`, `$b>c$`, `$c<0$`, `$a+c<0$`], ans: 0,
      exp: `代入特殊值：<br>$x=-1$：$6-4+3=5=c$。<br>$x=0$：$3=a+b+c\\Rightarrow a+b=-2$。<br>$x=-2$：$24-8+3=19=a-b+c\\Rightarrow a-b=14$。<br>解得 $a=6$，$b=-8$，$c=5$。<br>驗算：$6(x+1)^2-8(x+1)+5=6x^2+4x+3$ ✓。<br>$a>b$（$6>-8$）成立，選 (A)。` },

    // ===== 進階練習題 =====
    { id: 'math11-37', src: '進階練習題',
      q: `若 $a$ 為正整數，且 $P=a^4-38a^2+169$ 為質數，請問此質數 $P$ 為何？`, img: '',
      opts: [`94`, `95`, `96`, `97`], ans: 3,
      exp: `$P=(a^2+13)^2-64a^2=(a^2+8a+13)(a^2-8a+13)$。<br>$P$ 為質數，兩因數都是正整數，較小的一個必須為 $1$：$a^2-8a+13=1\\Rightarrow a^2-8a+12=0\\Rightarrow(a-2)(a-6)=0$，$a=2$ 或 $6$。<br>$a=2$：$P=4+16+13=33$（非質數）；$a=6$：$P=36+48+13=97$（質數）。<br>所以 $P=97$。` },
    { id: 'math11-38', src: '進階練習題',
      q: `若兩正整數的平方根和是 $5$，而相差（兩正整數之差）是 $5$，則此二正整數的和是多少？`, img: '',
      opts: [`11`, `12`, `13`, `14`], ans: 2,
      exp: `設兩正整數為 $x$、$y$：$\\sqrt x+\\sqrt y=5$，$x-y=5$。<br>$x-y=(\\sqrt x+\\sqrt y)(\\sqrt x-\\sqrt y)=5\\Rightarrow\\sqrt x-\\sqrt y=1$。<br>兩式相加減得 $\\sqrt x=3$，$\\sqrt y=2$，$x=9$，$y=4$。<br>$x+y=13$。` },
    { id: 'math11-39', src: '進階練習題',
      q: `假設 $x$、$y$ 都是正整數，且 $9x^2-y^2=17$，則下列何者成立？`, img: '',
      opts: [`$x-y=5$`, `$x+y=10$`, `$2x-y=2$`, `$2x+y=14$`], ans: 3,
      exp: `$9x^2-y^2=(3x-y)(3x+y)=17$，$17$ 為質數，且 $3x+y>3x-y$，故：<br>$$\\begin{cases}3x-y=1\\ \\cdots(1)\\\\3x+y=17\\ \\cdots(2)\\end{cases}$$<br>$(1)+(2)$：$6x=18$，$x=3$，$y=8$。<br>驗證：$81-64=17$ ✓。此時 $2x+y=6+8=14$，選 (D)。` },
    { id: 'math11-40', src: '進階練習題',
      q: `假設 $x-\\dfrac1x=4$，試求 $x^2+\\dfrac1{x^2}$ 為何？`, img: '',
      opts: [`4`, `8`, `12`, `18`], ans: 3,
      exp: `$x^2+\\dfrac1{x^2}=\\left(x-\\dfrac1x\\right)^2+2=4^2+2=18$。` },
    { id: 'math11-41', src: '進階練習題',
      q: `小華因式分解一個 $x$ 的四次多項式，不小心將常數項的正負號看錯，得到結果是 $(x^2+2)(x^2+3)$，如果小華在演算過程中沒有其他的錯誤，請問該多項式因式分解的正確答案為何？`, img: '',
      opts: [`$(x-1)(x+1)(x^2+6)$`, `$(x+1)(x-1)(x^2+2)$`, `$(x-1)(x+1)(x^2-6)$`, `$(x-1)^2(x^2+6)$`], ans: 0,
      exp: `（註：原檔選項誤用 $y$，此處統一為 $x$。）<br>看錯的式子：$(x^2+2)(x^2+3)=x^4+5x^2+6$，常數項正負號看錯，所以正確應為 $x^4+5x^2-6$。<br>$x^4+5x^2-6=(x^2+6)(x^2-1)=(x^2+6)(x-1)(x+1)$。` },
    { id: 'math11-42', src: '進階練習題',
      q: `若 $x^2+x+k$ 可以化成 $\\left(x+\\square\\right)^2$，則 $k$ 值為何？`, img: '',
      opts: [`$\\dfrac12$`, `$\\dfrac14$`, `$\\dfrac18$`, `$\\dfrac1{16}$`], ans: 1,
      exp: `$x^2+x+k=x^2+2\\cdot x\\cdot\\dfrac12+\\left(\\dfrac12\\right)^2$，所以 $k=\\left(\\dfrac12\\right)^2=\\dfrac14$（口訣：一次項係數的一半的平方）。` },
    { id: 'math11-43', src: '進階練習題',
      q: `若 $4x^2-(m-1)x+9$ 可以化成 $\\left(2x+\\square\\right)^2$，則 $m$ 值為何？`, img: '',
      opts: [`11 或 12`, `$-11$ 或 12`, `11 或 13`, `$-11$ 或 13`], ans: 3,
      exp: `$4x^2-(m-1)x+9=(2x)^2\\pm2(2x)(3)+3^2=(2x\\pm3)^2$。<br>$-(m-1)=\\pm12\\Rightarrow m-1=\\mp12$，故 $m=13$ 或 $m=-11$。` },
    { id: 'math11-44', src: '進階練習題',
      q: `假設 $x-2y=3$，則 $x^2-4xy+4y^2-5x+10y+6$ 之值為何？`, img: '',
      opts: [`$-1$`, `0`, `1`, `2`], ans: 1,
      exp: `原式 $=(x-2y)^2-5(x-2y)+6$。<br>代入 $x-2y=3$：$3^2-5\\times3+6=9-15+6=0$。` },
    { id: 'math11-45', src: '進階練習題',
      q: `若 $\\dfrac{(x^2-1)^2-(x+2)^2}{x^2+x+1}=x^2+ax+b$，求 $a+b$ 之值為何？`, img: '',
      opts: [`1`, `2`, `3`, `$-4$`], ans: 3,
      exp: `分子用平方差：$(x^2-1+x+2)(x^2-1-x-2)=(x^2+x+1)(x^2-x-3)$。<br>約分得 $x^2-x-3$，所以 $a=-1$，$b=-3$，$a+b=-4$。<br>（註：原檔選項 (D) 印為 $4$，符號疑似遺失，正確值為 $-4$，對應 (D)。）` },
    { id: 'math11-46', src: '進階練習題',
      q: `若 $x^3+px-q$ 為 $x+1$ 與 $x+2$ 的倍式，求 $p^2-q^2$ 之值為何？`, img: '',
      opts: [`10`, `11`, `12`, `13`], ans: 3,
      exp: `分別以 $x=-1$、$x=-2$ 代入皆為 $0$：<br>$(-1)^3+p(-1)-q=0\\Rightarrow p+q=-1$；<br>$(-2)^3+p(-2)-q=0\\Rightarrow 2p+q=-8$。<br>相減得 $p=-7$，$q=6$。<br>$p^2-q^2=49-36=13$。` }
  ]
};