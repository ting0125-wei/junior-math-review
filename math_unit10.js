window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

window.MATH_DATA.math10 = {
  /* ===================== 重點筆記 ===================== */
  notes: `
<div class="${BC}">
  <h2 class="text-xl font-bold mb-2">Unit 10　多項式</h2>
  <p class="font-bold mb-1">能力指標</p>
  <ul class="list-disc pl-5 space-y-1">
    <li>（A-4-02）能認識多項式及相關名詞。</li>
    <li>（A-4-02）能熟練多項式的加法和減法。</li>
    <li>（A-4-02）能熟練多項式的乘法（利用分配律及直式算法來計算）。</li>
    <li>（A-4-02）能熟練多項式的除法（如長除法、分離係數法等）。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力一：多項式的意義與化簡</h3>
  <p class="font-bold">一、多項式的意義</p>
  <p>多項式係指「數字」和「文字符號 $x$」，藉由<span class="cloze">加法</span>和<span class="cloze">乘法</span>所連結的數學式，稱為 $x$ 的多項式。通常以文字符號的<span class="cloze">最高次方數</span>為此多項式的次數名稱。</p>
  <svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="max-width:460px;width:100%">
    <rect x="2" y="2" width="456" height="186" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="20" y="40" font-size="22" fill="currentColor">ax<tspan dy="-9" font-size="14">3</tspan><tspan dy="9"> + bx</tspan><tspan dy="-9" font-size="14">2</tspan><tspan dy="9"> − cx − d</tspan></text>
    <text x="20" y="80" font-size="13" fill="currentColor">① 最高次項 ax³ → 此多項式為 x 的「三次多項式」</text>
    <text x="20" y="106" font-size="13" fill="currentColor">② b 是 x² 項的「係數」，x 是「變數」</text>
    <text x="20" y="132" font-size="13" fill="currentColor">③ 由「＋」所間隔的稱為「項」，如 (−cx)</text>
    <text x="20" y="158" font-size="13" fill="currentColor">④ (−d) 稱為常數項（零次項）：−d = −d·x⁰</text>
  </svg>

  <p class="font-bold mt-3">二、多項式的判別</p>
  <p>多項式中的文字 $x$ 不可出現在<span class="cloze">分母中</span>、<span class="cloze">根號內</span>、<span class="cloze">絕對值內</span>。</p>
  <p>例：以下皆非多項式：$\\frac{1}{x+3}-x$、$|x+3|$、$\\sqrt{x-7}$ 等。</p>

  <p class="font-bold mt-3">三、常數多項式</p>
  <p>常數多項式係指不含文字符號的多項式，有兩種類型：</p>
  <table class="w-full text-sm border-collapse">
    <tr><th class="border p-2">類型</th><th class="border p-2">條件（以 $ax^2+bx+c$ 為例）</th></tr>
    <tr><td class="border p-2"><span class="cloze">零次多項式</span></td><td class="border p-2">$a=0,\\ b=0,\\ c\\neq 0$</td></tr>
    <tr><td class="border p-2"><span class="cloze">零多項式</span></td><td class="border p-2">$a=0,\\ b=0,\\ c=0$</td></tr>
  </table>

  <p class="font-bold mt-3">四、同類項和升、降冪式</p>
  <ul class="list-disc pl-5 space-y-1">
    <li><b>同類項</b>：文字部分（含次數）相同的項；同類項的係數可加減而<span class="cloze">合併</span>，此過程稱為<span class="cloze">化簡</span>。</li>
    <li><b>降冪式</b>（常用）：依次數由<span class="cloze">高至低</span>排列；<b>升冪式</b>：依次數由<span class="cloze">低至高</span>排列。</li>
    <li>例：$3x^3-4x^2+2x-5$ 是 $x$ 的降冪式；$2+3y-4y^2+5y^3$ 是 $y$ 的升冪式。</li>
    <li><b>多項式的相等</b>：若兩多項式相等，則其<span class="cloze">對應項係數相等</span>。例：$ax^2+bx-c=dx^2-ex+f \\Rightarrow a=d,\\ b=-e,\\ -c=f$。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力一：講解與練習</h3>
  <p class="font-bold">講解一</p>
  <p>(1) 下列何者非多項式？(A) $\\frac{3}{x+2}$ (B) $x^3+3x+3$ (C) $|x|^2+2x-1$ (D) $3x^2-\\sqrt2 x$ (E) $\\sqrt{2x}-x+1$</p>
  <p>解：非多項式為 (A)（$x$ 在分母）、(C)（$x$ 在絕對值中）、(E)（$x$ 在根號中）。</p>
  <p>(2) 若 $(k+1)x^2+3x-m$ 為一次多項式，求 $k$。</p>
  <p>解：二次項消失，$k+1=0$，故 $k=-1$。</p>
  <p class="font-bold mt-3">練習一</p>
  <p>(1) $a,b,c,d,e$ 均為整數，且 $2|a|+3|b-1|+|c-2|=1$，求 $ax^4+bx^3+cx^2+dx+e$ 的次數。</p>
  <p>解：$|a|=0,\\ |b-1|=0,\\ |c-2|=1$，得 $a=0,\\ b=1,\\ c=3$ 或 $1$，多項式為 $x^3+3x^2+dx+e$ 或 $x^3+x^2+dx+e$，均為<b>三次</b>多項式。</p>
  <p>(2) 若 $2x^3+3x^2-1=ax^3+(a+b)x^2+(b+c)x+(c+d)$，求 $a+b+c+d$。</p>
  <p>解：$$\\begin{cases}a=2\\\\a+b=3\\\\b+c=0\\\\c+d=-1\\end{cases}\\Rightarrow a=2,\\ b=1,\\ c=-1,\\ d=0$$ 故 $a+b+c+d=2$。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力二：多項式的加減運算</h3>
  <ul class="list-disc pl-5 space-y-1">
    <li><span class="cloze">同類項</span>才可以相加減。</li>
    <li>設 $A,B$ 次數分別為 $m,n$：
      <ul class="list-disc pl-5">
        <li>若 $m=n$，則 $A\\pm B$ 的次數<span class="cloze">不大於 $m$ 次</span>。</li>
        <li>若 $m>n$，則 $A\\pm B$ 的次數<span class="cloze">是 $m$ 次</span>。</li>
      </ul>
    </li>
  </ul>
  <p>例：$A=3x^3+2x^2+x+1,\\ B=4x^3+3x,\\ C=2x^2+3x-1$<br>
  $A+B=7x^3+2x^2+4x+1$ → 最高次不大於 3 次；$A+C=3x^3+4x^2+4x$ → 最高次是 3 次。</p>
  <p class="font-bold mt-3">講解一</p>
  <p>設 $A=2x^2-3x-4,\\ B=3x^2-2x+5$，求 $2A+3B$ 與 $3A-2B$。</p>
  <p>(1) $2A+3B=(4x^2-6x-8)+(9x^2-6x+15)=13x^2-12x+7$<br>
  (2) $3A-2B=(6x^2-9x-12)-(6x^2-4x+10)=-5x-22$（<b>減法要整個括號變號</b>）</p>
  <p class="font-bold mt-3">練習一</p>
  <p>(1) $(4x^2-x-1)+(6x^2+8x+4)=10x^2+7x+3$，$a+b+c=20$。<br>
  (2) $A=ax^3+(b+3)x^2+(c-1)x-1$、$B=2x^2+(a-3)x+(b-c+d)$，若 $A=B$：$a=0$；$b+3=2\\Rightarrow b=-1$；$c-1=a-3\\Rightarrow c=-2$；$-1=b-c+d=1+d\\Rightarrow d=-2$。故 $a-b-c-d=0+1+2+2=5$。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力三：多項式的乘除運算</h3>
  <p class="font-bold">一、多項式的乘法</p>
  <ul class="list-disc pl-5 space-y-1">
    <li>設 $A,B$ 為 $x$ 的多項式，次數分別為 $m,n$，則 $A\\times B$ 的次數為 <span class="cloze">$m+n$</span> 次。</li>
    <li><b>係數總和</b>：令 $x=1$。例：$(3x^2+2x-6)(2x^3+3x^2-7)$ 的係數總和 $=(3+2-6)(2+3-7)=\\,$<span class="cloze">2</span>。</li>
    <li><b>單項係數</b>：只配對能湊出該次方的項。例：$(x-7+5x^2)(-4x^2+3+9x)$ 中 $x^2$ 項係數 $=1\\times 9+(-7)\\times(-4)+5\\times 3=52$。</li>
  </ul>

  <p class="font-bold mt-3">二、多項式的除法</p>
  <p>設 $A$ 除以 $B$ 的商為 $Q$、餘式為 $R$，則 <span class="cloze">$A=BQ+R$</span>，即 $\\frac{A}{B}=Q+\\frac{R}{B}$（餘式次數 &lt; 除式次數）。</p>
  <ul class="list-disc pl-5 space-y-1">
    <li>$kA$ 除以 $B$：商式為 <span class="cloze">$kQ$</span>，餘式為 <span class="cloze">$kR$</span>。</li>
    <li>$A$ 除以 $kB$：商式為 <span class="cloze">$\\frac{Q}{k}$</span>，餘式為 <span class="cloze">$R$</span>。</li>
    <li>若 $m>n$，$A\\div B$ 的商式為 <span class="cloze">$m-n$</span> 次。</li>
  </ul>

  <p class="font-bold mt-3">三、乘除與係數總和的關係</p>
  <p>設 $A,B$ 的係數總和分別為 $a,b$：<br>
  (1) $A\\times B$ 的係數總和為 $a\\times b$。<br>
  (2) $A\\div B$ 的商式 $Q$、餘式 $R$ 之係數總和分別為 $q,r$，則 <span class="cloze">$a=bq+r$</span>。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">能力三：講解與練習</h3>
  <p class="font-bold">【乘法】講解一</p>
  <p>(1) 若 $16x^2+kx-6=(2x+3)(ax+b)$，求 $k$。<br>
  解：$(2x+3)(ax+b)=2ax^2+(3a+2b)x+3b$；$2a=16\\Rightarrow a=8$，$3b=-6\\Rightarrow b=-2$，$k=3\\times 8+2\\times(-2)=20$。</p>
  <p>(2) 已知 $x^2+2x-17=0$，求 $(x+7)(x+3)(x-1)(x-5)$。<br>
  解：重新配對 $=(x^2+2x-35)(x^2+2x-3)$，代入 $x^2+2x=17$：$(17-35)(17-3)=-18\\times 14=-252$。</p>
  <p class="font-bold mt-3">【乘法】練習一</p>
  <svg viewBox="0 0 330 170" xmlns="http://www.w3.org/2000/svg" style="max-width:330px;width:100%">
    <polygon points="230,20 260,20 260,150 20,150 20,70 230,70" fill="rgba(100,150,255,0.15)" stroke="currentColor" stroke-width="2"/>
    <text x="236" y="14" font-size="12" fill="currentColor">x</text>
    <text x="266" y="50" font-size="12" fill="currentColor">4x</text>
    <text x="100" y="64" font-size="12" fill="currentColor">8x+6</text>
    <text x="0" y="115" font-size="12" fill="currentColor">4x−2</text>
  </svg>
  <p>(1) 求圖形面積：直條 $4x\\cdot x=4x^2$，左側長方形 $(4x-2)(8x+6-x)=28x^2+10x-12$，合計 $32x^2+10x-12$。<br>
  (2) 大正方形邊長 $2a+b$：$A=(2a+b)^2=4a^2+4ab+b^2=4C+4D+B$（$C=a^2,\\ D=ab,\\ B=b^2$）。</p>

  <p class="font-bold mt-3">【除法】講解二</p>
  <p>(1) $[(2x^2+x-3)-(-x^2-3x+4)]\\div(x-1)$ 的商式？<br>
  解：括號內 $=3x^2+4x-7$，長除法得商式 $3x+7$（餘 0）。<br>
  (2) $6x^4-11x^3+Px^2+2x+Q$ 可被 $2x^2-x-1$ 整除，求 $P+Q$。<br>
  解：設商式 $3x^2+mx+n$，展開 $(2x^2-x-1)(3x^2+mx+n)$ 比較係數：$2m-3=-11\\Rightarrow m=-4$；$x$ 項：$4-n=2\\Rightarrow n=2$；$P=2n+4-3=5$；$Q=-n=-2$。故 $P+Q=3$。</p>
  <p class="font-bold mt-3">【除法】練習二</p>
  <p>(1) $(6x^3+x^2-3x-1)\\div(2x+1)$ 的商式 $=3x^2-x-1$。<br>
  (2) $(x^3-3x+5)\\div(x-1)$：商式 $x^2+x-2$、餘式 $3$，兩者之和 $=x^2+x+1$（<b>缺項要補 0：</b>$x^3+0x^2-3x+5$）。</p>
</div>

<div class="${BC}">
  <h3 class="text-lg font-bold mb-2">解題公式速查</h3>
  <table class="w-full text-sm border-collapse">
    <tr><th class="border p-2">情境</th><th class="border p-2">做法</th></tr>
    <tr><td class="border p-2">係數總和</td><td class="border p-2">令 $x=1$ 代入</td></tr>
    <tr><td class="border p-2">奇次項／偶次項係數和</td><td class="border p-2">$\\frac{f(1)-f(-1)}{2}$ ／ $\\frac{f(1)+f(-1)}{2}$</td></tr>
    <tr><td class="border p-2">除以 $x-c$ 的餘式</td><td class="border p-2">令 $x=c$ 代入（餘式定理）</td></tr>
    <tr><td class="border p-2">除以 $ax+b$ 的餘式</td><td class="border p-2">令 $x=-\\frac{b}{a}$ 代入</td></tr>
    <tr><td class="border p-2">整除</td><td class="border p-2">餘式 $=0$</td></tr>
    <tr><td class="border p-2">A 為 B 的倍式</td><td class="border p-2">$A=B\\times$ 某多項式，B 即為 A 的因式</td></tr>
  </table>
</div>
`,

  /* ===================== 易錯提醒 ===================== */
  traps: `
<li class="${TP}">⚠️ 判斷多項式：$x$ 不可出現在<b>分母、根號內、絕對值內</b>；$2x^{-3}=\\frac{2}{x^3}$ 這類<b>負指數</b>也不是多項式。但 $\\sqrt{2}x$、$\\frac{x}{3}$、$|4|x^3$ 的根號、分母、絕對值都沒有含 $x$，仍是多項式。</li>
<li class="${TP}">⚠️ 「零次多項式」是非零常數（如 $-2$）；「零多項式」是 $0$，兩者不同，且零多項式沒有次數。</li>
<li class="${TP}">⚠️ 說某式為「一次多項式」，必須<b>高次項係數全為 0，且一次項係數不為 0</b>；求出未知數後要回頭檢查最高次項係數沒有也變成 0。</li>
<li class="${TP}">⚠️ 含絕對值的和為小整數時，每個絕對值都 $\\ge 0$：例如 $2|a|+|b+1|+3|c+2|=1$，因 $2|a|\\le 1$ 且 $a$ 為整數，所以 $|a|=0$、$|c+2|=0$，$|b+1|=1$，$b=0$ 或 $-2$。</li>
<li class="${TP}">⚠️ 多項式相減要把<b>整個括號變號</b>，例如 $(6x^2-9x-12)-(6x^2-4x+10)$ 的一次項是 $-9x+4x$。</li>
<li class="${TP}">⚠️ 加減後次數：同次相加減可能<b>降次</b>（如 $x^3-x^3$），不同次則取較高次。</li>
<li class="${TP}">⚠️ 乘法次數是 $m+n$；除法商式次數是 $m-n$；餘式次數必須<b>小於除式次數</b>。</li>
<li class="${TP}">⚠️ 比較係數前，兩邊都要先整理成同一次序的標準式；缺項視為係數 0。長除法與分離係數法必須<b>補 0 的缺項</b>。</li>
<li class="${TP}">⚠️ 「$kA$ 除以 $B$」商與餘式都乘 $k$；「$A$ 除以 $kB$」商式變為 $\\frac{Q}{k}$，餘式<b>不變</b>。</li>
<li class="${TP}">⚠️ 除以一次式的餘式必為常數：除以 $5x+5$ 時令 $x=-1$；除以 $2x^2-4x+2=2(x-1)^2$ 之餘式 $3x+8$，再除以 $x-1$ 時，令 $x=1$ 得 $11$。</li>
<li class="${TP}">⚠️ 係數總和 $a=bq+r$ 是令 $x=1$ 代入 $A=BQ+R$ 的結果；乘積的係數總和是各自係數總和<b>相乘</b>。</li>
<li class="${TP}">⚠️ 已知 $x^2+2x=k$ 時，把四個一次因式<b>重新配對</b>（$(x+7)(x-5)$ 與 $(x+3)(x-1)$），使其含有相同的 $x^2+2x$，再整體代入。注意各題的 $k$ 不同（17 或 5）。</li>
<li class="${TP}">⚠️ 乘法公式：$(2a+b)^2=4a^2+4ab+b^2$，不可漏掉中間的 $4ab$。</li>
<li class="${TP}">⚠️ 倍式與因式方向：若 $3x^2-x-10=(3x+5)(x-2)$，則 $3x^2-x-10$ 是 $x-2$ 的<b>倍式</b>，$x-2$ 是 $3x^2-x-10$ 的<b>因式</b>。</li>
<li class="${TP}">⚠️ 原稿勘誤提醒：能力一第 1 題多項式應為零次或<b>一次</b>；能力一第 2 題常數項應為 $2b+2$；能力一第 3 題答案是 (D) 12；能力三第 3 題 $2m+n^2=12$（不是 14）；基本觀念第 1 題答案是 (C) 2；進階第 5 題的原式應為 $-4x^{51}+3x^{33}-2x^{28}+2$；本單元各題標示答案若與詳解矛盾，以本資料檔詳解為準。</li>
`,

  /* ===================== 互動實驗室 ===================== */
  lab: `
<div class="${BC}">
  <h3 class="font-bold mb-2">🧮 多項式四則運算機</h3>
  <p class="text-sm mb-2">係數由高次到低次，用逗號分隔，缺項補 0，可輸入分數（如 1/2）。例：$3x^2+2x-6$ 輸入 <code>3,2,-6</code>。</p>
  <label class="block mb-2 text-sm">多項式 A：<input id="m10-a" class="${IN}" value="6,1,-3,-1"></label>
  <label class="block mb-2 text-sm">多項式 B：<input id="m10-b" class="${IN}" value="2,1"></label>
  <div id="m10-out1" class="text-sm space-y-1 mt-2"></div>
</div>
<div class="${BC}">
  <h3 class="font-bold mb-2">🔍 係數總和與餘式探測器</h3>
  <p class="text-sm mb-2">輸入多項式 $P(x)$ 與除式 $ax+b$，立即得到係數總和、奇偶次項係數和與餘式。</p>
  <label class="block mb-2 text-sm">P(x) 的係數：<input id="m10-p" class="${IN}" value="1,4,5,-5"></label>
  <div class="grid grid-cols-2 gap-2 mb-2 text-sm">
    <label>a：<input id="m10-da" class="${IN}" value="1"></label>
    <label>b：<input id="m10-db" class="${IN}" value="2"></label>
  </div>
  <div id="m10-out2" class="text-sm space-y-1 mt-2"></div>
</div>
`,

  labInit(root) {
    var $q = function (id) { return root.querySelector('#' + id); };
    function parse(s) {
      return String(s).split(/[,\s]+/).filter(function (t) { return t !== ''; }).map(function (t) {
        if (t.indexOf('/') >= 0) { var p = t.split('/'); return Number(p[0]) / Number(p[1]); }
        return Number(t);
      });
    }
    function bad(p) { return !p.length || p.some(function (v) { return isNaN(v) || !isFinite(v); }); }
    function trim(p) { var i = 0; while (i < p.length - 1 && Math.abs(p[i]) < 1e-12) i++; return p.slice(i); }
    function pad(p, n) { var r = p.slice(); while (r.length < n) r.unshift(0); return r; }
    function add(a, b) { var n = Math.max(a.length, b.length); a = pad(a, n); b = pad(b, n); return a.map(function (v, i) { return v + b[i]; }); }
    function sub(a, b) { return add(a, b.map(function (v) { return -v; })); }
    function mul(a, b) {
      var r = []; for (var i = 0; i < a.length + b.length - 1; i++) r.push(0);
      for (var i2 = 0; i2 < a.length; i2++) for (var j = 0; j < b.length; j++) r[i2 + j] += a[i2] * b[j];
      return r;
    }
    function divmod(a, b) {
      a = trim(a); b = trim(b);
      if (Math.abs(b[0]) < 1e-12) return null;
      if (a.length < b.length) return { q: [0], r: a };
      var r = a.slice(), q = [];
      for (var i = 0; i <= a.length - b.length; i++) {
        var c = r[i] / b[0]; q.push(c);
        for (var j = 0; j < b.length; j++) r[i + j] -= c * b[j];
      }
      return { q: q, r: r.slice(a.length - b.length + 1) };
    }
    function evalP(p, x) { return p.reduce(function (s, c) { return s * x + c; }, 0); }
    function fmt(n) {
      var r = Math.round(n * 1e6) / 1e6;
      if (Number.isInteger(r)) return String(r);
      for (var d = 2; d <= 120; d++) {
        var t = r * d;
        if (Math.abs(t - Math.round(t)) < 1e-6) return Math.round(t) + '/' + d;
      }
      return String(r);
    }
    function toStr(p) {
      p = trim(p); var n = p.length - 1, out = '';
      p.forEach(function (c, i) {
        if (Math.abs(c) < 1e-9) return;
        var deg = n - i, ab = Math.abs(c), neg = c < 0;
        var cs = fmt(ab); if (cs.indexOf('/') >= 0) cs = '(' + cs + ')';
        var body;
        if (deg === 0) body = cs;
        else body = (Math.abs(ab - 1) < 1e-9 ? '' : cs) + 'x' + (deg > 1 ? '^' + deg : '');
        if (out === '') out = (neg ? '-' : '') + body;
        else out += (neg ? ' − ' : ' + ') + body;
      });
      return out === '' ? '0' : out;
    }
    function deg(p) { p = trim(p); return (p.length === 1 && Math.abs(p[0]) < 1e-12) ? '無（零多項式）' : (p.length - 1) + ' 次'; }
    function sum(p) { return p.reduce(function (s, c) { return s + c; }, 0); }

    function calc1() {
      var A = parse($q('m10-a').value), B = parse($q('m10-b').value), out = $q('m10-out1');
      if (bad(A) || bad(B)) { out.innerHTML = '<div>⚠️ 請輸入有效係數（以逗號分隔）。</div>'; return; }
      var h = '<div>A = ' + toStr(A) + '（' + deg(A) + '，係數和 ' + fmt(sum(A)) + '）</div>' +
        '<div>B = ' + toStr(B) + '（' + deg(B) + '，係數和 ' + fmt(sum(B)) + '）</div>' +
        '<div>A + B = ' + toStr(add(A, B)) + '</div>' +
        '<div>A − B = ' + toStr(sub(A, B)) + '</div>' +
        '<div>A × B = ' + toStr(mul(A, B)) + '（' + deg(mul(A, B)) + '，係數和 ' + fmt(sum(A) * sum(B)) + '）</div>';
      var d = divmod(A, B);
      if (!d) h += '<div>A ÷ B：除式不可為 0</div>';
      else h += '<div>A ÷ B：商式 = ' + toStr(d.q) + '，餘式 = ' + toStr(d.r) + '</div>' +
        '<div class="opacity-70">驗算 B·Q + R = ' + toStr(add(mul(B, d.q), d.r)) + '</div>';
      out.innerHTML = h;
    }
    function calc2() {
      var P = parse($q('m10-p').value), a = Number($q('m10-da').value), b = Number($q('m10-db').value), out = $q('m10-out2');
      if (bad(P) || isNaN(a) || isNaN(b) || Math.abs(a) < 1e-12) { out.innerHTML = '<div>⚠️ 請輸入有效係數，且 a ≠ 0。</div>'; return; }
      var p1 = evalP(P, 1), pm1 = evalP(P, -1), c = -b / a;
      var d = divmod(P, [a, b]);
      out.innerHTML = '<div>P(x) = ' + toStr(P) + '</div>' +
        '<div>係數總和 P(1) = ' + fmt(p1) + '</div>' +
        '<div>P(−1) = ' + fmt(pm1) + '</div>' +
        '<div>奇次項係數和 = ' + fmt((p1 - pm1) / 2) + '；偶次項（含常數）係數和 = ' + fmt((p1 + pm1) / 2) + '</div>' +
        '<div>除以 (' + fmt(a) + 'x + ' + fmt(b) + ')：餘式 = P(' + fmt(c) + ') = ' + fmt(evalP(P, c)) + '</div>' +
        '<div>商式 = ' + toStr(d.q) + '，餘式 = ' + toStr(d.r) + '</div>';
    }
    ['m10-a', 'm10-b'].forEach(function (id) { $q(id).addEventListener('input', calc1); });
    ['m10-p', 'm10-da', 'm10-db'].forEach(function (id) { $q(id).addEventListener('input', calc2); });
    calc1(); calc2();
  },

  /* ===================== 題庫 ===================== */
  questions: [
    /* ---------- 能力一：十分鐘即時練習 ---------- */
    {
      id: 'math10-1', src: '十分鐘即時練習（能力一）',
      q: `若一多項式 $ax^2+bx+c$，$a、b、c$ 均為整數，且 $2|a|+|b+1|+3|c+2|=1$，請問該多項式的次數為何呢？`,
      img: '',
      opts: ['零次或一次', '零次或二次', '一次或二次', '三次'],
      ans: 0,
      exp: `因 $2|a|+|b+1|+3|c+2|=1$ 且皆為非負整數：$|a|=0,\\ |b+1|=1,\\ |c+2|=0$。<br>得 $a=0,\\ b=0$ 或 $-2,\\ c=-2$。<br>多項式為 $-2$（零次）或 $-2x-2$（一次）。故為零次或一次，選 (A)。<br>（原稿誤寫為「零次或二次」，因 $a=0$ 二次項已消失。）`
    },
    {
      id: 'math10-2', src: '十分鐘即時練習（能力一）',
      q: `若有一多項式為 $a(x^3-x^2)+b(x^3-x+2)+x^2+ax+2$ 為一次多項式，請問 $a+b$ 為何呢？`,
      img: '',
      opts: ['$-1$', '$0$', '$1$', '$2$'],
      ans: 1,
      exp: `降冪整理：$(a+b)x^3+(1-a)x^2+(a-b)x+(2b+2)$。<br>三次、二次項消失：$a+b=0,\\ 1-a=0\\Rightarrow a=1,\\ b=-1$。<br>此時一次項係數 $a-b=2\\neq 0$，確為一次多項式（$2x$）。故 $a+b=0$，選 (B)。`
    },
    {
      id: 'math10-3', src: '十分鐘即時練習（能力一）',
      q: `假設有兩多項式分別相等：$ax^2+(b-4a)x+(4a-2b-5)=3x^2-14x+c$，請問 $a+b+c=$？`,
      img: '',
      opts: ['$9$', '$10$', '$11$', '$12$'],
      ans: 3,
      exp: `比較係數：$a=3$；$b-4a=-14\\Rightarrow b=-2$；$c=4a-2b-5=12+4-5=11$。<br>$a+b+c=3-2+11=12$，選 (D)。<br>（原稿括號標示為 (C)，但詳解結果為 12，對應選項 (D)。）`
    },
    {
      id: 'math10-4', src: '十分鐘即時練習（能力一）',
      q: `請問下列數學式中有多少個「非」多項式呢？<br>(a) $\\frac1x-2$　(b) $\\sqrt{x}+2$　(c) $|x|^2+|x|+1$　(d) $\\frac{x^2}{2}+\\frac{x}{3}-1$　(e) $|4|x^3-|2|x$　(f) $\\sqrt3x^3-\\sqrt2x+1$　(g) $2x^{-3}+x-1$`,
      img: '',
      opts: ['4 個', '3 個', '2 個', '1 個'],
      ans: 0,
      exp: `(a) $x$ 在分母 → 非。(b) $x$ 在根號內 → 非。(c) $x$ 在絕對值內 → 非。(g) $x^{-3}=\\frac1{x^3}$，$x$ 在分母 → 非。<br>(d)(e)(f) 的分母、根號、絕對值內都沒有 $x$，是多項式。<br>共 4 個，選 (A)。`
    },
    {
      id: 'math10-5', src: '十分鐘即時練習（能力一）',
      q: `請問下列多項式中何者按「升冪」排列呢？`,
      img: '',
      opts: ['$x^4+x^2-2$', '$2^2x+x^2-3^3x^3$', '$\\sqrt2x^3-x^2+\\frac{x}{2}-1$', '$4y^3-5y^5+y-\\frac23$'],
      ans: 1,
      exp: `(B) $2^2x+x^2-3^3x^3=4x+x^2-27x^3$，次數 $1,2,3$ 由低到高 → 升冪。<br>(A)(C) 為降冪，(D) 次數 $3,5,1,0$ 無規律。選 (B)。`
    },

    /* ---------- 能力二：十分鐘即時練習 ---------- */
    {
      id: 'math10-6', src: '十分鐘即時練習（能力二）',
      q: `化簡 $(4x^2-6)+(-3x^2+4+5x)=ax^2+bx+c$，則 $a-b+c=$？`,
      img: '',
      opts: ['$-5$', '$5$', '$-6$', '$6$'],
      ans: 2,
      exp: `化簡得 $x^2+5x-2$，$a=1,\\ b=5,\\ c=-2$。<br>$a-b+c=1-5-2=-6$，選 (C)。`
    },
    {
      id: 'math10-7', src: '十分鐘即時練習（能力二）',
      q: `鼎翔算數學題，題目是「兩多項式 $A、B$，$B=-3x^2-4x+5$，求 $A+3B=$？」，但鼎翔將 $3B$ 誤看成 $5B$，結果求出的答案是 $-2x^2-9x+16$，請你幫她算出正確的答案？`,
      img: '',
      opts: ['$4x^2-x+6$', '$-4x^2-x+6$', '$4x^2+x-6$', '$-4x^2-x-6$'],
      ans: 0,
      exp: `$A+3B=(A+5B)-2B$。<br>$=(-2x^2-9x+16)-2(-3x^2-4x+5)=-2x^2-9x+16+6x^2+8x-10=4x^2-x+6$，選 (A)。`
    },
    {
      id: 'math10-8', src: '十分鐘即時練習（能力二）',
      q: `已知某一多項式與 $3x^2+6x-2$ 的和為 $2x+1$，則此一多項式的常數項為多少？`,
      img: '',
      opts: ['$5$', '$4$', '$3$', '$2$'],
      ans: 2,
      exp: `設該式為 $P$，$P=(2x+1)-(3x^2+6x-2)=-3x^2-4x+3$。<br>常數項 $=1-(-2)=3$，選 (C)。`
    },
    {
      id: 'math10-9', src: '十分鐘即時練習（能力二）',
      q: `若 $A=(a-3)x^3+(b-2)x^2+(a+b-7)x+5$ 為 $x$ 的一次多項式，求 $A=$？`,
      img: '',
      opts: ['$-2x+5$', '$-4x+5$', '$-6x+5$', '$-8x+5$'],
      ans: 0,
      exp: `三次、二次項消失：$a-3=0\\Rightarrow a=3$；$b-2=0\\Rightarrow b=2$。<br>一次項係數 $a+b-7=-2$，故 $A=-2x+5$，選 (A)。`
    },
    {
      id: 'math10-10', src: '十分鐘即時練習（能力二）',
      q: `有一多項式減去 $4x^2-7x-4$ 的差為 $x^2+8x+3$，則此多項式為下列何者？`,
      img: '',
      opts: ['$5x^2+x+1$', '$5x^2+x-1$', '$3x^2+x+7$', '$3x^2+x-7$'],
      ans: 1,
      exp: `被減數 $=$ 差 $+$ 減數：$A=(x^2+8x+3)+(4x^2-7x-4)=5x^2+x-1$，選 (B)。`
    },

    /* ---------- 能力三：十分鐘即時練習 ---------- */
    {
      id: 'math10-11', src: '十分鐘即時練習（能力三）',
      q: `若 $(3x^4-5x^2+4x)\\div 3x$ 的商式為 $x^3+ax+b$，則 $b+a=$？`,
      img: '',
      opts: ['$-3$', '$3$', '$-\\frac13$', '$\\frac13$'],
      ans: 2,
      exp: `$(3x^4-5x^2+4x)\\div 3x=x^3-\\frac53x+\\frac43$。<br>$a=-\\frac53,\\ b=\\frac43$，$b+a=\\frac{4-5}{3}=-\\frac13$，選 (C)。`
    },
    {
      id: 'math10-12', src: '十分鐘即時練習（能力三）',
      q: `已知多項式 $B$ 除以 $x-1$ 得商式為 $x+5$，餘式為 $8$，如果改將多項式 $B$ 除以 $x+1$，則餘式 $=$？`,
      img: '',
      opts: ['$0$', '$1$', '$2$', '$3$'],
      ans: 0,
      exp: `$B=(x-1)(x+5)+8=x^2+4x+3$。<br>除以 $x+1$：令 $x=-1$，餘式 $=1-4+3=0$（長除法商 $x+3$，餘 0），選 (A)。`
    },
    {
      id: 'math10-13', src: '十分鐘即時練習（能力三）',
      q: `假設 $2x^4-x^3+mx^2+x+n$ 可被 $2x^2+x+1$ 整除，則 $2m+n^2=$？`,
      img: '',
      opts: ['$10$', '$12$', '$14$', '$16$'],
      ans: 1,
      exp: `設商式 $x^2+px+q$，展開 $(2x^2+x+1)(x^2+px+q)=2x^4+(2p+1)x^3+(2q+p+1)x^2+(p+q)x+q$。<br>$2p+1=-1\\Rightarrow p=-1$；$p+q=1\\Rightarrow q=2$；故 $m=2q+p+1=4$，$n=q=2$。<br>驗算：$(2x^2+x+1)(x^2-x+2)=2x^4-x^3+4x^2+x+2$ ✓。<br>$2m+n^2=8+4=12$，選 (B)。<br>（原稿最後一步 $2\\times4+4=14$ 算錯，應為 $12$。）`
    },
    {
      id: 'math10-14', src: '十分鐘即時練習（能力三）',
      q: `多項式 $a(x+1)(x-2)+b(x+2)(x-1)+(x-2)(x+1)$ 化簡為 $2x^2+3x+c$，則 $(a+b+c)^2=$？`,
      img: '',
      opts: ['$9$', '$16$', '$25$', '$36$'],
      ans: 0,
      exp: `展開：$(a+b+1)x^2+(-a+b-1)x+(-2a-2b-2)$。<br>$$\\begin{cases}a+b+1=2\\\\-a+b-1=3\\end{cases}\\Rightarrow a+b=1,\\ b-a=4\\Rightarrow a=-\\frac32,\\ b=\\frac52$$ $c=-2(a+b)-2=-4$。<br>$a+b+c=1-4=-3$，平方得 $9$，選 (A)。`
    },
    {
      id: 'math10-15', src: '十分鐘即時練習（能力三）',
      q: `多項式 $(13x+a)(bx+c)=221x^2+2x-3$，其中 $b=$？`,
      img: '',
      opts: ['$7$', '$17$', '$27$', '$37$'],
      ans: 1,
      exp: `比較 $x^2$ 項係數：$13b=221\\Rightarrow b=221\\div13=17$，選 (B)。`
    },

    /* ---------- 基本觀念題 ---------- */
    {
      id: 'math10-16', src: '基本觀念題',
      q: `若 $(x-1)(58x+7)+(8x-7)^2+(101x-100)^2=ax^2+bx+c$，則 $a+b+c=$？`,
      img: '',
      opts: ['$0$', '$1$', '$2$', '$3$'],
      ans: 2,
      exp: `係數總和：令 $x=1$ 代入：$a+b+c=0\\times65+1^2+1^2=2$，選 (C)。<br>（原稿括號標示 (A)，但詳解結果為 2，對應選項 (C)。）`
    },
    {
      id: 'math10-17', src: '基本觀念題',
      q: `已知 $C、D$ 為兩多項式，若 $2C+3D=4x^2+6x-3$，$C-2D=2x^2-4x+2$，則求 $C\\div D$ 的商式和餘式之差為何呢？`,
      img: '',
      opts: ['$2x$', '$\\frac32x$', '$x$', '$\\frac{x}{2}$'],
      ans: 2,
      exp: `①$-2\\times$②：$7D=14x-7\\Rightarrow D=2x-1$。<br>代入②：$C=2x^2-4x+2+2(2x-1)=2x^2$。<br>$2x^2\\div(2x-1)$：商式 $x+\\frac12$，餘式 $\\frac12$（驗算 $(2x-1)(x+\\frac12)+\\frac12=2x^2$ ✓）。<br>商式 $-$ 餘式 $=x+\\frac12-\\frac12=x$，選 (C)。`
    },
    {
      id: 'math10-18', src: '基本觀念題',
      q: `若 $(3x+1)(x^2-ax+1)=bx^3+2x^2+cx+d$，求 $a+b+c+d=$？`,
      img: '',
      opts: ['$5$', '$6$', '$7$', '$8$'],
      ans: 2,
      exp: `展開：$3x^3+(1-3a)x^2+(3-a)x+1$。<br>比較係數：$b=3$；$1-3a=2\\Rightarrow a=-\\frac13$；$c=3-a=\\frac{10}{3}$；$d=1$。<br>$a+b+c+d=-\\frac13+3+\\frac{10}3+1=7$，選 (C)。`
    },
    {
      id: 'math10-19', src: '基本觀念題',
      q: `若 $\\frac{(x+1)^2-x(x^2+2)}{x+1}=A+\\frac{3}{x+1}$，則 $A=$？`,
      img: '',
      opts: ['$x^2-2x-2$', '$x^2+2x-2$', '$-x^2-2x-2$', '$-x^2+2x-2$'],
      ans: 3,
      exp: `分子 $=(x^2+2x+1)-(x^3+2x)=-x^3+x^2+1$。<br>兩邊同乘 $x+1$：$-x^3+x^2+1=A(x+1)+3\\Rightarrow -x^3+x^2-2=A(x+1)$。<br>長除法 $(-x^3+x^2+0x-2)\\div(x+1)$：商式 $-x^2+2x-2$，餘 0。<br>故 $A=-x^2+2x-2$，選 (D)。`
    },
    {
      id: 'math10-20', src: '基本觀念題',
      q: `假設二多項式相等：$2x^3-3x^2+4x-5=a(x-1)^3+b(x-1)^2+c(x-1)+d$，則下列何者為正確的敘述呢？`,
      img: '',
      opts: ['$a+b+c+d=6$', '$a-b-c+d=-7$', '$2a-b+c-3d=5$', '$-a-b+c+d=3$'],
      ans: 1,
      exp: `連續以 $x-1$ 綜合除法：<br>$2x^3-3x^2+4x-5$ 除以 $x-1$：商 $2x^2-x+3$，餘 $d=-2$；<br>$2x^2-x+3$ 除以 $x-1$：商 $2x+1$，餘 $c=4$；<br>$2x+1$ 除以 $x-1$：商 $2$，餘 $b=3$；$a=2$。<br>$a=2,\\ b=3,\\ c=4,\\ d=-2$。<br>(A) $=7$ ✗；(B) $2-3-4-2=-7$ ✓；(C) $4-3+4+6=11$ ✗；(D) $-2-3+4-2=-3$ ✗。選 (B)。`
    },
    {
      id: 'math10-21', src: '基本觀念題',
      q: `假設有三個多項式分別為 $A=x^2+x+1,\\ B=x^3-2x^2-x+4,\\ C=2x^2-x+3$，請問多項式 $A\\times B\\times C$ 之積 $x^4$ 項的係數為何呢？`,
      img: '',
      opts: ['$-3$', '$1$', '$0$', '$8$'],
      ans: 1,
      exp: `先算 $A\\times C=(x^2+x+1)(2x^2-x+3)=2x^4+x^3+4x^2+2x+3$。<br>再與 $B=x^3-2x^2-x+4$ 相乘，湊 $x^4$：<br>$2x^4\\cdot 4+x^3\\cdot(-x)+4x^2\\cdot(-2x^2)+2x\\cdot x^3=8-1-8+2=1$，選 (B)。`
    },
    {
      id: 'math10-22', src: '基本觀念題',
      q: `若 $x$ 是實數，且 $x^2+2x-5=0$，則 $(x+7)(x+3)(x-1)(x-5)=$？`,
      img: '',
      opts: ['$-60$', '$60$', '$-30$', '$30$'],
      ans: 0,
      exp: `重新配對：$(x+7)(x-5)\\cdot(x+3)(x-1)=(x^2+2x-35)(x^2+2x-3)$。<br>代入 $x^2+2x=5$：$(5-35)(5-3)=(-30)\\times2=-60$，選 (A)。`
    },
    {
      id: 'math10-23', src: '基本觀念題',
      q: `已知 $B$ 為一多項式，且 $B\\cdot(-4x+5)=-8x^2+14x-5$，則 $B=$？（原題誤寫為 $A$）`,
      img: '',
      opts: ['$-2x-1$', '$-2x+1$', '$2x+1$', '$2x-1$'],
      ans: 3,
      exp: `$B=(-8x^2+14x-5)\\div(-4x+5)$。<br>首項 $-8x^2\\div(-4x)=2x$：$2x(-4x+5)=-8x^2+10x$，餘 $4x-5$；再 $4x\\div(-4x)=-1$：$-1\\cdot(-4x+5)=4x-5$，餘 0。<br>故 $B=2x-1$，選 (D)。`
    },
    {
      id: 'math10-24', src: '基本觀念題',
      q: `若 $(3x^4-6x^3+2x+6)\\div 3x^2$ 的商式為 $p$，餘式為 $q$，則 $p+q=$？`,
      img: '',
      opts: ['$x^2-6$', '$x^2+4x+6$', '$x^2+6$', '$4x+6$'],
      ans: 2,
      exp: `$3x^4\\div3x^2=x^2$、$-6x^3\\div3x^2=-2x$，商式 $p=x^2-2x$；剩下 $2x+6$ 次數小於 2，餘式 $q=2x+6$。<br>$p+q=x^2-2x+2x+6=x^2+6$，選 (C)。`
    },
    {
      id: 'math10-25', src: '基本觀念題',
      q: `設 $A$ 為 $x$ 的多項式，且 $\\frac{4x^3+3x-1}{A}=2x+1-\\frac{3}{A}$，則 $A$ 為下列何者？`,
      img: '',
      opts: ['$2x^2-2x+4$', '$2x^2-2x+2$', '$2x^2+x+2$', '$2x^2-x+2$'],
      ans: 3,
      exp: `兩邊同乘 $A$：$4x^3+3x-1=(2x+1)A-3\\Rightarrow(2x+1)A=4x^3+3x+2$。<br>$(4x^3+0x^2+3x+2)\\div(2x+1)$：$2x^2$（餘 $-2x^2+3x+2$）→ $-x$（餘 $4x+2$）→ $+2$（餘 0）。<br>$A=2x^2-x+2$，選 (D)。`
    },

    /* ---------- 溫故歷屆基測試題 ---------- */
    {
      id: 'math10-26', src: '溫故歷屆基測試題（95 基測一）',
      q: `化簡 $\\left(\\frac53x-\\frac{25}{6}y\\right)-\\left(\\frac{20}{3}x-\\frac{11}{12}y\\right)$ 之後，可得下列哪一個結果？`,
      img: '',
      opts: ['$-5x-\\frac{13}{4}y$', '$-60x-39y$', '$-70x-14y$', '$-\\frac{25}{3}x-\\frac{61}{12}y$'],
      ans: 0,
      exp: `$x$ 項：$\\frac53-\\frac{20}3=-5$。<br>$y$ 項：$-\\frac{25}{6}+\\frac{11}{12}=\\frac{-50+11}{12}=-\\frac{39}{12}=-\\frac{13}{4}$。<br>結果 $-5x-\\frac{13}{4}y$，選 (A)。`
    },
    {
      id: 'math10-27', src: '溫故歷屆基測試題（92 基測二）',
      q: `下列哪一個選項為 $[(2x^2+x-3)-(-x^2-3x+4)]\\div(x-1)$ 的商式？`,
      img: '',
      opts: ['$3x-7$', '$3x+7$', '$x-1$', '$x+1$'],
      ans: 1,
      exp: `中括號內 $=2x^2+x-3+x^2+3x-4=3x^2+4x-7$。<br>$3x^2+4x-7=(x-1)(3x+7)$，故商式為 $3x+7$，餘式 0，選 (B)。`
    },
    {
      id: 'math10-28', src: '溫故歷屆基測試題（93 基測一）',
      q: `已知有一多項式除以 $(x-2)$ 得商式為 $(2x-3)$，餘式為 $3$，若此多項式除以 $(2x+3)$，得商式為何？`,
      img: '',
      opts: ['$x+5$', '$x-5$', '$x+2$', '$x-2$'],
      ans: 1,
      exp: `多項式 $=(x-2)(2x-3)+3=2x^2-7x+9$。<br>除以 $2x+3$：$2x^2\\div2x=x$（餘 $-10x+9$）→ $-10x\\div2x=-5$（餘 $24$）。<br>商式為 $x-5$，餘式 $24$，選 (B)。`
    },
    {
      id: 'math10-29', src: '溫故歷屆基測試題（93 基測二）',
      q: `已知 $3x^2-x-10=(3x+5)(x-2)$，請問下列哪一個敘述是正確的？`,
      img: '',
      opts: ['$3x^2-x-10$ 為 $x-2$ 的倍式', '$x-2$ 為 $3x^2-x-10$ 的倍式', '$3x+5$ 為 $3x^2-x-10$ 的倍式', '$3x^2-x-10$ 為 $3x+5$ 的因式'],
      ans: 0,
      exp: `$3x^2-x-10=(3x+5)(x-2)$，所以 $3x+5$、$x-2$ 都是 $3x^2-x-10$ 的<b>因式</b>；反過來，$3x^2-x-10$ 是 $x-2$（也是 $3x+5$）的<b>倍式</b>。<br>(A) 正確；(B)(C)(D) 的倍式／因式方向都反了。選 (A)。`
    },
    {
      id: 'math10-30', src: '溫故歷屆基測試題（93 基測二）',
      q: `若多項式 $A$ 除以 $2x+1$ 得商式為 $3x-4$，餘式為 $5$，則 $A=$？`,
      img: '',
      opts: ['$6x^2-5x-4$', '$6x^2-5x-9$', '$6x^2+5x+1$', '$6x^2-5x+1$'],
      ans: 3,
      exp: `$A=(2x+1)(3x-4)+5=6x^2-8x+3x-4+5=6x^2-5x+1$，選 (D)。`
    },
    {
      id: 'math10-31', src: '溫故歷屆基測試題（91 基測一）',
      q: `章老師作一個多項式除法示範後，擦掉計算過程中的六個係數，並以 $a、b、c、d、e、f$ 表示，求 $a+b+d+e=$？<br>（除式 $bx+5$，被除式 $6x^2+ax+d$，商式 $2x+3$；第一次減去 $cx^2+10x$，餘 $ex+d$；再減去 $fx+15$，餘式 $-2$。）`,
      img: '',
      opts: ['$18$', '$26$', '$38$', '$44$'],
      ans: 3,
      exp: `$2x\\cdot bx=2bx^2=6x^2=cx^2\\Rightarrow b=3,\\ c=6$。<br>$3\\cdot(bx+5)=3bx+15=fx+15\\Rightarrow f=9$。<br>最後餘式：$(e-f)x+(d-15)=-2\\Rightarrow e=f=9,\\ d=13$。<br>第一次減後：$ax-10x=ex\\Rightarrow a-10=9\\Rightarrow a=19$。<br>$a+b+d+e=19+3+13+9=44$，選 (D)。`
    },
    {
      id: 'math10-32', src: '溫故歷屆基測試題（91 基測二）',
      q: `如圖，ㄅ、ㄆ、ㄇ、ㄈ 是四個長方形。若用 $x$ 的多項式來表示它們的面積，則下列哪一個長方形的面積「不是」$6x$？（ㄅ：$6x\\times1$；ㄆ：$3x\\times2$；ㄇ：$6\\times x$；ㄈ：$3x\\times2x$）`,
      img: `<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" style="max-width:340px;width:100%">
<rect x="20" y="10" width="300" height="14" fill="rgba(100,150,255,0.15)" stroke="currentColor"/>
<text x="165" y="21" font-size="10" fill="currentColor">ㄅ（6x × 1）</text>
<rect x="20" y="24" width="150" height="28" fill="rgba(100,150,255,0.15)" stroke="currentColor"/>
<text x="50" y="42" font-size="10" fill="currentColor">ㄆ（3x × 2）</text>
<rect x="170" y="24" width="50" height="80" fill="rgba(100,150,255,0.15)" stroke="currentColor"/>
<text x="176" y="60" font-size="10" fill="currentColor">ㄇ</text>
<text x="176" y="74" font-size="9" fill="currentColor">x × 6</text>
<rect x="220" y="24" width="100" height="150" fill="rgba(100,150,255,0.15)" stroke="currentColor"/>
<text x="240" y="90" font-size="10" fill="currentColor">ㄈ</text>
<text x="228" y="105" font-size="9" fill="currentColor">2x × 3x</text>
<text x="20" y="195" font-size="9" fill="currentColor">（示意圖，未按比例；6x = 3x + x + 2x）</text>
</svg>`,
      opts: ['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ'],
      ans: 3,
      exp: `ㄅ：$6x\\times1=6x$；ㄆ：$3x\\times2=6x$；ㄇ：$6\\times x=6x$；ㄈ：$3x\\times2x=6x^2$。<br>面積不是 $6x$ 的是 ㄈ，選 (D)。`
    },
    {
      id: 'math10-33', src: '溫故歷屆基測試題（92 基測一）',
      q: `下列四個敘述，哪一個是正確的？`,
      img: '',
      opts: ['$3x$ 表示 $3+x$', '$x^2$ 表示 $x+x$', '$3x^2$ 表示 $3x\\cdot3x$', '$3x+5$ 表示 $x+x+x+5$'],
      ans: 3,
      exp: `(A) $3x=3\\times x$；(B) $x^2=x\\times x$；(C) $3x^2=3\\times x\\times x$；(D) $3x+5=x+x+x+5$ ✓。選 (D)。`
    },
    {
      id: 'math10-34', src: '溫故歷屆基測試題（92 基測一）',
      q: `化簡 $2(3x-1)-3(x+2)$ 之後，可得下列哪一個結果？`,
      img: '',
      opts: ['$3x-8$', '$3x+4$', '$3x+5$', '$9x+4$'],
      ans: 0,
      exp: `$2(3x-1)-3(x+2)=6x-2-3x-6=3x-8$，選 (A)。`
    },

    /* ---------- 模擬學力基測試題 ---------- */
    {
      id: 'math10-35', src: '模擬學力基測試題',
      q: `如圖，四邊形 $ABCD$ 為長方形，則灰色部分的面積可以如何表示？（圖中：$AB$ 上 $P$ 點將 $AB$ 分為 $x-2$ 與 $6$；$AD$ 上 $Q$ 點使 $AQ=2x+1$；$BC$ 上 $R$ 點使 $BR=2x+2$，$RC=x$；灰色為 $\\triangle PQR$。）`,
      img: `<svg viewBox="0 0 380 250" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%">
<rect x="40" y="40" width="300" height="170" fill="none" stroke="currentColor" stroke-width="2"/>
<polygon points="40,110 240,40 245,210" fill="rgba(120,120,120,0.45)" stroke="currentColor" stroke-width="2"/>
<text x="26" y="36" font-size="13" fill="currentColor">A</text>
<text x="344" y="36" font-size="13" fill="currentColor">D</text>
<text x="26" y="226" font-size="13" fill="currentColor">B</text>
<text x="344" y="226" font-size="13" fill="currentColor">C</text>
<text x="120" y="32" font-size="12" fill="currentColor">2x+1</text>
<text x="0" y="80" font-size="12" fill="currentColor">x−2</text>
<text x="18" y="165" font-size="12" fill="currentColor">6</text>
<text x="120" y="232" font-size="12" fill="currentColor">2x+2</text>
<text x="290" y="232" font-size="12" fill="currentColor">x</text>
</svg>`,
      opts: ['$x^2+5x+1$', '$\\frac{4x^2+17x+7}{2}$', '$4x^2+17x-7$', '$4x^2+17x+7$'],
      ans: 0,
      exp: `$AB=x-2+6=x+4$，$BC=2x+2+x=3x+2$，長方形面積 $(x+4)(3x+2)=3x^2+14x+8$。<br>灰色面積 $=$ 長方形 $-$ 三個空白區域：<br>左上三角形 $\\frac{(2x+1)(x-2)}{2}=\\frac{2x^2-3x-2}{2}$；左下三角形 $\\frac{6(2x+2)}{2}=6x+6$；右側梯形 $\\frac{[x+(x+1)](x+4)}{2}=\\frac{2x^2+9x+4}{2}$。<br>$3x^2+14x+8-\\frac{2x^2-3x-2}{2}-(6x+6)-\\frac{2x^2+9x+4}{2}=x^2+5x+1$。<br>⚠️ 原稿詳解在展開時算錯（$(2x+1)(x-2)$ 誤為 $2x^2-5x+2$，$\\frac{2x^2+9x+4}{2}$ 誤為 $\\frac{4x+9}{2}$），其標示的 $\\frac{4x^2+17x-7}{2}$ 與圖形數據不符，故此處把正確結果列為選項 (A)。`
    },
    {
      id: 'math10-36', src: '模擬學力基測試題',
      q: `如圖(一)，四邊形 $ABCD$、$EFGH$ 均是長為 $3x$、寬為 $3$ 的矩形。今將兩個矩形做部分疊合，使得 $E$ 點落在 $\\overline{AD}$ 上，$B$ 點在 $\\overline{FG}$ 上，如圖(二)所示（$A$ 與 $F$ 重合）。若連接 $\\overline{CH}$，則五邊形 $AGHCD$ 的面積為何？`,
      img: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%">
<polygon points="60,170 300,170 300,140 90,30 60,30" fill="rgba(120,120,120,0.35)" stroke="currentColor" stroke-width="2"/>
<rect x="60" y="30" width="30" height="140" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="60" y="140" width="240" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="46" y="28" font-size="12" fill="currentColor">D</text>
<text x="94" y="26" font-size="12" fill="currentColor">C</text>
<text x="44" y="141" font-size="12" fill="currentColor">E</text>
<text x="304" y="140" font-size="12" fill="currentColor">H</text>
<text x="304" y="184" font-size="12" fill="currentColor">G</text>
<text x="20" y="188" font-size="12" fill="currentColor">A(F)</text>
<text x="88" y="188" font-size="12" fill="currentColor">B</text>
<text x="170" y="195" font-size="11" fill="currentColor">FG = 3x，AB = EF = 3</text>
</svg>`,
      opts: ['$4x^2-\\frac92$', '$4x^2+\\frac92$', '$2x^2+6x-\\frac92$', '$\\frac92x^2+9x-\\frac92$'],
      ans: 3,
      exp: `以 $A$ 為原點：$A(0,0),\\ G(3x,0),\\ H(3x,3),\\ C(3,3x),\\ D(0,3x)$。<br>分割：下方矩形（高 3）$=3x\\times3=9x$；上方左側矩形 $3\\times(3x-3)=9x-9$；右上直角三角形，兩股皆 $3x-3$，面積 $\\frac{(3x-3)^2}{2}$。<br>合計 $=(18x-9)+\\frac{9x^2-18x+9}{2}=\\frac{9x^2+18x-9}{2}=\\frac92x^2+9x-\\frac92$，選 (D)。`
    },
    {
      id: 'math10-37', src: '模擬學力基測試題',
      q: `假設 $A=x^2+xy-2y^2,\\ B=x^2-2xy+3y^2,\\ C=-3x^2+5y^2$，請問計算 $A-2B+3C=$？`,
      img: '',
      opts: ['$-6x^2+3xy+5y^2$', '$-10x^2+5xy+7y^2$', '$-9x^2-6xy+25y^2$', '$9x^2+6xy+25y^2$'],
      ans: 1,
      exp: `$x^2$：$1-2-9=-10$；$xy$：$1+4=5$；$y^2$：$-2-6+15=7$。<br>$A-2B+3C=-10x^2+5xy+7y^2$，選 (B)。<br>（原稿題目 $A$ 的 $y^2$ 項寫成 $-3y^2$，但詳解與選項均對應 $-2y^2$，此處已更正。）`
    },
    {
      id: 'math10-38', src: '模擬學力基測試題',
      q: `將一塊邊長為 $b$ 公分的正方形 $ABCD$，與四塊邊長為 $a$ 公分的正方形拼成風車狀，其中 $a>b$。今將 $E、F、G、H$ 四點連接起來成為一個四邊形，則四邊形 $EFGH$ 的面積為多少平方公分？（圖中四個斜線區域皆為直角三角形，兩股長為 $a$ 與 $a-b$。）`,
      img: '',
      opts: ['$2a^2-2ab+b^2$', '$a^2-2ab+b^2$', '$2a^2+2ab+b^2$', '$a^2-2ab-b^2$'],
      ans: 0,
      exp: `$AE=a-b$，四塊直角三角形每塊面積 $\\frac{a(a-b)}{2}$，四塊共 $4\\times\\frac{a^2-ab}{2}=2a^2-2ab$。<br>四邊形 $EFGH$ 面積 $=$ 四個三角形 $+$ 中間正方形 $=2a^2-2ab+b^2$，選 (A)。`
    },
    {
      id: 'math10-39', src: '模擬學力基測試題',
      q: `多項式 $5x^3-2x^2+4x-3$ 與 $3x^2-6x+2$ 的和加上何式等於零次多項式？`,
      img: '',
      opts: ['$5x^3+x^2-2x+1$', '$-5x^3-x^2+2x+2$', '$5x^3+x^2-2x-1$', '$-x^2+4x-2$'],
      ans: 1,
      exp: `和 $=5x^3+x^2-2x-1$。<br>要成零次（非零常數）多項式，須加上能消去 $5x^3+x^2-2x$ 的式子：$-5x^3-x^2+2x+n$，且 $n\\neq1$。<br>(B) 的 $n=2$，結果為 $1$（非零常數），選 (B)。(A)(C) 反而加倍高次項；(D) 不能消去三次項。`
    },
    {
      id: 'math10-40', src: '模擬學力基測試題',
      q: `設 $a、b$ 為整數，若 $A=|a-2|x^3+|b+3|x^2+ax-b$ 為一次多項式，求 $a+b=$？`,
      img: '',
      opts: ['$-1$', '$0$', '$1$', '$2$'],
      ans: 0,
      exp: `三次、二次項消失：$|a-2|=0\\Rightarrow a=2$；$|b+3|=0\\Rightarrow b=-3$。<br>此時 $A=2x+3$，確為一次。$a+b=2-3=-1$，選 (A)。`
    },
    {
      id: 'math10-41', src: '模擬學力基測試題',
      q: `假設 $x,y$ 皆為非零的實數，且滿足 $xy=x-y$，則 $\\frac{y}{x}+\\frac{x}{y}-xy=$？`,
      img: '',
      opts: ['$0$', '$1$', '$2$', '$3$'],
      ans: 2,
      exp: `通分：$\\frac yx+\\frac xy-xy=\\frac{x^2+y^2}{xy}-\\frac{x^2y^2}{xy}=\\frac{(x^2+y^2)-(xy)^2}{xy}$。<br>因 $xy=x-y$，$(xy)^2=(x-y)^2=x^2-2xy+y^2$。<br>分子 $=x^2+y^2-x^2+2xy-y^2=2xy$，故結果 $=\\frac{2xy}{xy}=2$，選 (C)。`
    },
    {
      id: 'math10-42', src: '模擬學力基測試題',
      q: `假設 $a+1=b+2=c+3=d+4=a+b+c+d+5$，請問 $a+b+c+d=$？`,
      img: '',
      opts: ['$\\frac{3}{10}$', '$-\\frac{3}{10}$', '$\\frac{10}{3}$', '$-\\frac{10}{3}$'],
      ans: 3,
      exp: `四個相等式的共同值設為 $k$：$a=k-1,\\ b=k-2,\\ c=k-3,\\ d=k-4$，且 $k=S+5$（$S=a+b+c+d$）。<br>$S=4k-10=4(S+5)-10=4S+10\\Rightarrow -3S=10\\Rightarrow S=-\\frac{10}{3}$，選 (D)。<br>（等價做法：四個式子相加 $(a+b+c+d)+10=4(a+b+c+d+5)$。）`
    },
    {
      id: 'math10-43', src: '模擬學力基測試題',
      q: `已知一矩形周長為 $100$，且其對角線長為 $x$，請問此矩形面積為何呢？`,
      img: '',
      opts: ['$1250-\\frac{x^2}{2}$', '$1250-\\frac{x^2}{3}$', '$\\frac{x^2}{2}-1250$', '$\\frac{x^2}{3}-1250$'],
      ans: 0,
      exp: `設長 $a$、寬 $b$：$a+b=50$，$a^2+b^2=x^2$。<br>$2ab=(a+b)^2-(a^2+b^2)=2500-x^2$。<br>面積 $ab=\\frac{2500-x^2}{2}=1250-\\frac{x^2}{2}$，選 (A)。`
    },
    {
      id: 'math10-44', src: '模擬學力基測試題',
      q: `試化簡 $\\frac12a^2b-\\left[\\frac32a^2b-3abc+a^2c-4a^2c\\right]-3abc=$？`,
      img: '',
      opts: ['$a^2b+3a^2c$', '$-a^2b+3a^2c$', '$a^2b-3a^2c$', '$-a^2b-3a^2c$'],
      ans: 1,
      exp: `中括號內 $=\\frac32a^2b-3abc-3a^2c$。<br>去括號（變號）：$\\frac12a^2b-\\frac32a^2b+3abc+3a^2c-3abc=-a^2b+3a^2c$，選 (B)。`
    },
    {
      id: 'math10-45', src: '模擬學力基測試題',
      q: `若多項式 $A、B$ 皆為 $x$ 的三次多項式，則下列三人的敘述何者正確？<br>甲生：$A-B$ 可能只有一項常數項；乙生：$A-B$ 可能是 $x$ 的三次多項式；丙生：$A-B$ 可能是 $x$ 的二次多項式。`,
      img: '',
      opts: ['甲對', '乙對', '丙對', '全部說的都對'],
      ans: 3,
      exp: `次數相同（$m=n$）時，$A\\pm B$ 的次數<b>不大於</b> $m$。<br>甲：$A=x^3+5,\\ B=x^3+2$，$A-B=3$ ✓；乙：$A=2x^3,\\ B=x^3$，$A-B=x^3$ ✓；丙：$A=x^3+x^2,\\ B=x^3$，$A-B=x^2$ ✓。<br>全部正確，選 (D)。`
    },

    /* ---------- 進階練習題 ---------- */
    {
      id: 'math10-46', src: '進階練習題',
      q: `設 $x^6+3x^5+6x^4+7x^3+6x^2+3x+1=(ax^2+bx+c)^3$，請問 $a+b+c=$？`,
      img: '',
      opts: ['$6$', '$5$', '$4$', '$3$'],
      ans: 3,
      exp: `令 $x=1$：左式係數總和 $=1+3+6+7+6+3+1=27$，右式 $=(a+b+c)^3$。<br>$(a+b+c)^3=27\\Rightarrow a+b+c=3$，選 (D)。`
    },
    {
      id: 'math10-47', src: '進階練習題',
      q: `有一多項式為 $(ax^5-x^4+x^2-2x+4)+(bx^4-x+2)$，假設其為二次多項式，請問 $a+b=$？`,
      img: '',
      opts: ['$0$', '$1$', '$2$', '$3$'],
      ans: 1,
      exp: `相加得 $ax^5+(b-1)x^4+x^2-3x+6$。<br>為二次多項式：$a=0,\\ b-1=0\\Rightarrow b=1$。$a+b=1$，選 (B)。`
    },
    {
      id: 'math10-48', src: '進階練習題',
      q: `有一多項式 $a(x+1)(x-2)+b(x+2)(x-1)+(x-2)(x+1)$ 化簡為 $2x^2+6x+c$，則 $a+b+c=$？`,
      img: '',
      opts: ['$-3$', '$-4$', '$-5$', '$-6$'],
      ans: 0,
      exp: `展開：$(a+b+1)x^2+(-a+b-1)x+(-2a-2b-2)=2x^2+6x+c$。<br>$$\\begin{cases}a+b=1\\\\b-a=7\\end{cases}\\Rightarrow a=-3,\\ b=4,\\ c=-2(a+b)-2=-4$$ $a+b+c=-3+4-4=-3$，選 (A)。`
    },
    {
      id: 'math10-49', src: '進階練習題',
      q: `假設有兩多項式 $ax^5+3x^4+x^3-2x^2+1$ 與 $2x^5-bx^4+x^2-3x-2$ 相加後，次數變為三次，請問 $a-b=$？`,
      img: '',
      opts: ['$5$', '$-5$', '$13$', '$-13$'],
      ans: 1,
      exp: `相加：$(a+2)x^5+(3-b)x^4+x^3-x^2-3x-1$。<br>變為三次：$a+2=0\\Rightarrow a=-2$；$3-b=0\\Rightarrow b=3$。<br>$a-b=-2-3=-5$，選 (B)。`
    },
    {
      id: 'math10-50', src: '進階練習題',
      q: `將 $x$ 的多項式 $(-4x^{51}+3x^{33}-2x^{28}+2)^{199}$ 展開後，各項係數和為 $a$，各奇數次項係數和為 $b$，請問 $a+b=$？`,
      img: '',
      opts: ['$-1$', '$1$', '$-2$', '$2$'],
      ans: 2,
      exp: `令 $f(x)$ 為展開式。<br>$x=1$：$a=f(1)=(-4+3-2+2)^{199}=(-1)^{199}=-1$。<br>$x=-1$：$f(-1)=(4-3-2+2)^{199}=1^{199}=1$。<br>奇次項係數和 $b=\\frac{f(1)-f(-1)}{2}=\\frac{-1-1}{2}=-1$。<br>$a+b=-2$，選 (C)。<br>（原稿題目第二項印成 $-3x^{33}$，但詳解代入 $-4+3-2+2$，故此處採用 $+3x^{33}$。）`
    },
    {
      id: 'math10-51', src: '進階練習題',
      q: `假設 $3x^3-4x^2+5x-6=(x^2-2x+3)(px+q)+r$，請問 $p、q、r$ 的大小為何呢？`,
      img: '',
      opts: ['$q>r>p$', '$r<p<q$', '$p<q<r$', '$p>q>r$'],
      ans: 3,
      exp: `用長除法（或分離係數）$(3,-4,5,-6)\\div(1,-2,3)$：商 $3x+2$，餘式 $-12$。<br>步驟：$3x\\cdot(x^2-2x+3)=3x^3-6x^2+9x$，餘 $2x^2-4x-6$；$2\\cdot(x^2-2x+3)=2x^2-4x+6$，餘 $-12$。<br>$p=3,\\ q=2,\\ r=-12$，故 $p>q>r$，選 (D)。`
    },
    {
      id: 'math10-52', src: '進階練習題',
      q: `若多項式 $x^3+4x^2+5x-5$ 除以 $A$，得商式 $x+2$，餘式 $2x-3$，請問 $A=$？`,
      img: '',
      opts: ['$x^2-2x-1$', '$x^2+2x-1$', '$2x^2+2x-1$', '$2x^2+2x-2$'],
      ans: 1,
      exp: `$x^3+4x^2+5x-5=A(x+2)+(2x-3)\\Rightarrow A(x+2)=x^3+4x^2+3x-2$。<br>長除法 $(x^3+4x^2+3x-2)\\div(x+2)$：$x^2$（餘 $2x^2+3x$）→ $2x$（餘 $-x-2$）→ $-1$（餘 0）。<br>$A=x^2+2x-1$，選 (B)。`
    },
    {
      id: 'math10-53', src: '進階練習題',
      q: `若 $a、b$ 皆為實數，且多項式 $x^3+ax^2+bx+3a$ 除以 $(x-1)(x-2)$ 的餘式為 $3x-7$，則 $b=$？（原稿題目缺漏所求，依詳解求 $b$）`,
      img: '',
      opts: ['$-1$', '$0$', '$1$', '$2$'],
      ans: 0,
      exp: `$x^3+ax^2+bx+3a=Q(x)(x-1)(x-2)+(3x-7)$。<br>令 $x=1$：$1+a+b+3a=-4\\Rightarrow 4a+b=-5$。<br>令 $x=2$：$8+4a+2b+3a=-1\\Rightarrow 7a+2b=-9$。<br>$$\\begin{cases}4a+b=-5\\\\7a+2b=-9\\end{cases}$$ 第一式 $\\times2$ 減第二式：$a=-1$，代回得 $b=-1$。<br>故 $b=-1$，選 (A)。`
    },
    {
      id: 'math10-54', src: '進階練習題',
      q: `有一多項式 $4x^8-7x^6+9x^5-7x^4+3x^2-2x-1$ 被 $5x+5$ 除時，請問其餘式為何呢？`,
      img: '',
      opts: ['$-5$', '$-10$', '$-15$', '$-20$'],
      ans: 2,
      exp: `除式為一次式，餘式為常數；令 $5x+5=0\\Rightarrow x=-1$ 代入：<br>$4(1)-7(1)+9(-1)-7(1)+3(1)-2(-1)-1=4-7-9-7+3+2-1=-15$，選 (C)。`
    },
    {
      id: 'math10-55', src: '進階練習題',
      q: `已知一多項式 $A$ 被 $2x^2-4x+2$ 除的餘式為 $3x+8$，請問 $A$ 被 $x-1$ 除時，餘式為何呢？`,
      img: '',
      opts: ['$-11$', '$11$', '$-9$', '$9$'],
      ans: 1,
      exp: `$A=(2x^2-4x+2)\\cdot Q+(3x+8)=2(x-1)^2\\cdot Q+(3x+8)$。<br>$A$ 除以 $x-1$ 的餘式：令 $x=1$，$A(1)=0+3+8=11$，選 (B)。`
    }
  ]
};