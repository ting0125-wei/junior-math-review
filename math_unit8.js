window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

window.MATH_DATA.math8 = {
  notes: `
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">Unit 8 比與比例式｜能力指標</h3>
  <ul class="list-disc pl-5 space-y-1">
    <li>（N-3-07）能熟練比例式的基本運算：$a:b=c:d \\Rightarrow \\dfrac{a}{b}=\\dfrac{c}{d}$；$ad=bc$；$a=bk,\\ c=dk$；比的化簡。</li>
    <li>（N-3-07）能理解連比和連比例的意義。</li>
    <li>（N-3-05、N-3-07）能熟練連比例式的應用，如單位換算、三角形面積與邊長或圓面積與半徑間的變化關係。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力一：比與比值</h3>
  <p><b>一、比的定義</b>：$a$、$b$ 為<span class="cloze">同類量（相同單位）</span>的任意兩實數，寫成 $a:b$，$a$ 為<span class="cloze">前項</span>，$b$ 為<span class="cloze">後項</span>，且後項<span class="cloze">不可為 0</span>（$b\\neq 0$）。</p>
  <p class="mt-2"><b>二、比的性質</b></p>
  <p>（一）前項與後項<span class="cloze">同乘、同除</span>一個不為 0 的數，其值不變：</p>
  <p>$$a:b=a\\times m:b\\times m=\\dfrac{a}{n}:\\dfrac{b}{n}\\quad(m,n\\neq 0)$$</p>
  <p>（二）比值：前項除以後項所得的商 $\\dfrac{a}{b}$，以<span class="cloze">最簡分數或整數</span>表示；比值是同類量相除，故<span class="cloze">沒有單位</span>。</p>
  <p class="mt-2"><b>（三）迷思概念</b></p>
  <ol class="list-decimal pl-5">
    <li>比的前、後項「同加」「同減」，其值會<span class="cloze">改變</span>！</li>
    <li>$a:b=a\\times b:b\\times b=ab:b^2$（恆成立，$b\\neq0$）。例：$2:7=14:49$。</li>
    <li>$a:b=a\\times a:b\\times a=a^2:ab$（<span class="cloze">不一定成立</span>，$a=0$ 時不成立）。</li>
    <li>$a:b=a^2:b^2$（<span class="cloze">僅在 $a$、$b$ 均為 1 時才成立</span>）。</li>
  </ol>
  <table class="w-full text-sm border mt-2">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">例</th><th class="border p-1">結果</th></tr>
    <tr><td class="border p-1">$2:7=2\\times2:2\\times7=4:14$</td><td class="border p-1">成立</td></tr>
    <tr><td class="border p-1">$0:7=0\\times0:0\\times7=0:0$</td><td class="border p-1">不成立（$0:0=\\frac00$ 無意義）</td></tr>
  </table>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【比與比值】講解一、練習一</h4>
  <p>(1) $a=2,b=5$，求 $\\dfrac{(a-b)^2}{ab}:\\dfrac{ab}{(a+b)^2}$ 的比與比值。</p>
  <p>解：$\\dfrac{9}{10}:\\dfrac{10}{49}=441:100$，比值 $=\\dfrac{441}{100}$。</p>
  <p class="mt-2">(2) 健明開車到全程 $\\frac67$ 時拋錨，推車時間是開車的 3 倍，求開車與推車速度比。</p>
  <p>解：設全程 $s$、開車時間 $t$。開車速度 $=\\dfrac{6s}{7t}$；推車距離 $\\dfrac{s}{7}$、時間 $3t$，速度 $=\\dfrac{s}{21t}$。速度比 $=\\dfrac{6s}{7t}:\\dfrac{s}{21t}=18:1$。</p>
  <p class="mt-3"><b>練習一</b></p>
  <p>(1) $(x-6):(y+3)=2:5$，求 $(5x-36):6y$。解：$5(x-6)=2(y+3)\\Rightarrow 2y=5x-36$，所以 $(5x-36):6y=2y:6y=1:3$，比值 $\\dfrac13$。</p>
  <p>(2) 竹竿沾水長度是未沾水的 2 倍，沾泥土長度佔全長 $\\frac15$，求水中長度與全長的比值。解：水＋水面上 $=\\frac45x$，水中 $=\\frac45x\\times\\frac23=\\frac{8}{15}x$，比 $=8:15$，比值 $\\dfrac{8}{15}$。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力二：比例式與連比例</h3>
  <p><b>一、比例式</b>：$a:b=c:d\\ (b\\neq0,d\\neq0)$，$a$、$d$ 稱<span class="cloze">外項</span>，$b$、$c$ 稱<span class="cloze">內項</span>。例：$1:2=5:10$。</p>
  <p class="mt-2"><b>二、比例式的運算</b></p>
  <ul class="list-disc pl-5">
    <li>內項相乘＝外項相乘：<span class="cloze">$b\\times c=a\\times d$</span></li>
    <li>等號兩邊交叉相乘：$\\dfrac ab=\\dfrac cd\\Rightarrow ad=bc$</li>
    <li>公倍數設 $r$：$a:b=c:d$ 可設 <span class="cloze">$a=cr,\\ b=dr$</span>（如 $2:3=2r:3r$，$r\\neq0$）</li>
  </ul>
  <p class="mt-2"><b>三、連比例式</b>：$x,y,z,a,b,c$ 皆不為 0，$x:y:z=a:b:c$ 或 $\\dfrac xa=\\dfrac yb=\\dfrac zc$ 稱為連比例式。</p>
  <p class="mt-2"><b>四、連比例式的運算</b></p>
  <ul class="list-disc pl-5">
    <li>見「比」設 $r$：<span class="cloze">$x=ar,\\ y=br,\\ z=cr$</span></li>
    <li>見「＝」設 $k$：<span class="cloze">$\\dfrac xa=\\dfrac yb=\\dfrac zc=k\\Rightarrow x=ak,\\ y=bk,\\ z=ck$</span></li>
    <li>連比的合併：找相同的項，求<span class="cloze">最小公倍數</span>，擴分後合併。</li>
  </ul>
  <p>例：$a:b=3:5,\\ b:c=4:7$，$[5,4]=20$，$a:b:c=3\\times4:5\\times4:7\\times5=12:20:35$。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【比例式】講解一、練習一</h4>
  <p>(1) $(x-3):6=(x+7):7\\Rightarrow 6(x+7)=7(x-3)\\Rightarrow 6x+42=7x-21\\Rightarrow x=63$。</p>
  <p>(2) $5:7=\\dfrac{22}{a}:\\dfrac{14}{5}=\\dfrac b{28}:\\dfrac9{20}$：$7\\cdot\\dfrac{22}{a}=5\\cdot\\dfrac{14}{5}\\Rightarrow a=11$；$7\\cdot\\dfrac b{28}=5\\cdot\\dfrac9{20}\\Rightarrow b=9$，$a+b=20$。</p>
  <p class="mt-2"><b>練習一</b></p>
  <p>(1) $\\dfrac3{14}:\\dfrac{|2x|}5=6:7\\Rightarrow 6\\cdot\\dfrac{|2x|}{5}=7\\cdot\\dfrac3{14}=\\dfrac32\\Rightarrow|2x|=\\dfrac54\\Rightarrow x=\\pm\\dfrac58$。</p>
  <p>(2) $\\dfrac{4y-7x}{3x+y}=\\dfrac12\\Rightarrow 8y-14x=3x+y\\Rightarrow 7y=17x\\Rightarrow x:y=7:17\\Rightarrow x^2:y^2=49:289$。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【連比例】講解二、練習二</h4>
  <p>(1) $x:y=3:2,\\ y:z=7:5$：$[2,7]=14$，$x:y:z=21:14:10$。</p>
  <p>(2) $a:b=1:5,\\ b:c=4:3$：① $a:b:c=4:20:15$；② $\\dfrac1a:\\dfrac1b:\\dfrac1c=\\dfrac14:\\dfrac1{20}:\\dfrac1{15}=15:3:4$。</p>
  <p class="mt-2"><b>練習二</b></p>
  <p>(1) $a:b=\\frac32:\\frac23=9:4$，$b:c=5\\frac14:4\\frac15=5:4$，$a:b:c=45:20:16$。</p>
  <p>(2) $a:b=7:9,\\ b:c=3:8\\Rightarrow a:b:c=7:9:24$，$\\dfrac1a:\\dfrac1b:\\dfrac1c=72:56:21$。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【連比例式】講解三、練習三</h4>
  <p>(1) $x:y:z=3:4:5$（見比設 $r$）：$(x+2y+3z):(x+2y-3z)=26r:(-4r)=13:(-2)$。</p>
  <p>(2) $2x=3y=5z=k$（見等號設 $k$）：$x:y:z=\\dfrac k2:\\dfrac k3:\\dfrac k5=15:10:6$。</p>
  <p class="mt-2"><b>練習三</b></p>
  <p>(1) $3x:4y:5z=6:7:8$：$x:y:z=\\dfrac63:\\dfrac74:\\dfrac85=40:35:32$，$(x+y):(y+z):(z+x)=75:67:72$。</p>
  <p>(2) $\\dfrac14x=\\dfrac12y=\\dfrac13z=k$：$x=4k,y=2k,z=3k$，$(x+y):(y+z):(z+x)=6:5:7$。</p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力三：反比及其它性質</h3>
  <p><b>一、反比</b>：$a:b$ 的反比為 <span class="cloze">$b:a$</span>（$a:b=\\dfrac1a:\\dfrac1b\\xrightarrow{\\times ab}b:a$）。連比 $a:b:c$ 的反比<b>不是</b> $c:b:a$，而是 <span class="cloze">$\\dfrac1a:\\dfrac1b:\\dfrac1c=bc:ca:ab$</span>。</p>
  <p class="mt-2"><b>二、比的其他重要性質</b>（若 $a:b=c:d$）</p>
  <table class="w-full text-sm border">
    <tr><td class="border p-1">更比性質</td><td class="border p-1"><span class="cloze">$a:c=b:d$</span> 或 $d:b=c:a$</td></tr>
    <tr><td class="border p-1">合比性質</td><td class="border p-1"><span class="cloze">$(a+b):b=(c+d):d$</span></td></tr>
    <tr><td class="border p-1">分比性質</td><td class="border p-1"><span class="cloze">$(a-b):b=(c-d):d$</span></td></tr>
    <tr><td class="border p-1">合分比性質</td><td class="border p-1"><span class="cloze">$(a+b):(a-b)=(c+d):(c-d)$</span></td></tr>
    <tr><td class="border p-1">等比性質</td><td class="border p-1">$\\dfrac ab=\\dfrac cd=\\dfrac ef=\\cdots\\Rightarrow\\dfrac{a+c+e+\\cdots}{b+d+f+\\cdots}$ 與原比值相同</td></tr>
  </table>
  <p class="mt-3"><b>三、比例尺</b>：比例尺 $=\\dfrac{\\text{縮圖長度}}{\\text{實際長度}}$；表示法有比值（$\\frac1{10000}$）、比（$1:1000$）、圖示法。</p>
  <ul class="list-disc pl-5">
    <li>比例尺 $\\dfrac1{100}$：實際「長度」是縮圖的 <span class="cloze">100 倍</span>；實際「面積」是縮圖的 <span class="cloze">$100^2$ 倍</span>。</li>
  </ul>
  <svg viewBox="0 0 320 60" width="320" height="60" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="60" height="12" fill="#333"/><rect x="80" y="20" width="100" height="12" fill="#fff" stroke="#333"/>
    <rect x="180" y="20" width="60" height="12" fill="#333"/><rect x="240" y="20" width="60" height="12" fill="#fff" stroke="#333"/>
    <text x="16" y="48" font-size="11" fill="currentColor">0</text><text x="76" y="48" font-size="11" fill="currentColor">500</text><text x="276" y="48" font-size="11" fill="currentColor">2000</text>
    <text x="20" y="14" font-size="11" fill="currentColor">圖示法（線段比例尺）</text>
  </svg>
  <p class="mt-3"><b>四、面積與體積的比例換算</b></p>
  <ul class="list-disc pl-5">
    <li>面積比 $=$ 長度的<span class="cloze">平方</span>比：$A_1:A_2=l_1^2:l_2^2$</li>
    <li>體積比 $=$ 長度的<span class="cloze">立方</span>比：$V_1:V_2=l_1^3:l_2^3$</li>
    <li>互換：$A_1:A_2=(\\sqrt[3]{V_1})^2:(\\sqrt[3]{V_2})^2$；$V_1:V_2=(\\sqrt{A_1})^3:(\\sqrt{A_2})^3$</li>
  </ul>
  <svg viewBox="0 0 240 90" width="240" height="90" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="40" width="30" height="30" fill="#93c5fd" stroke="#1d4ed8"/><text x="10" y="85" font-size="11" fill="currentColor">邊長 1</text>
    <rect x="80" y="10" width="60" height="60" fill="#bfdbfe" stroke="#1d4ed8"/><text x="80" y="85" font-size="11" fill="currentColor">邊長 2：面積 4 倍</text>
  </svg>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">【反比、比例尺、面積體積】講解與練習</h4>
  <p>講解一(1)：時針一圈 12 小時、分針一圈 1 小時，時間比值 $=\\dfrac{12}1=12$。</p>
  <p>講解一(2)：距離相同，速率與時間成反比。時間比 $3\\frac13:5\\frac15=\\dfrac{10}3:\\dfrac{26}5=25:39$，速率比 $=39:25$。</p>
  <p>練習一：上坡 30、下坡 45 公尺/分，共 60 分。上：下速率 $=30:45$，時間反比 $\\Rightarrow$ 上：下 $=\\dfrac1{30}:\\dfrac1{45}=3:2$，上坡時間 $60\\times\\dfrac35=36$ 分，上坡長 $30\\times36=1080$ 公尺。</p>
  <p>講解二：$\\dfrac{4\\text{ mm}}{8\\text{ m}}=\\dfrac{4}{8000}=\\dfrac1{2000}$。</p>
  <p>練習二：長度比例尺 $=\\dfrac{\\sqrt{1.44\\text{ m}^2}}{\\sqrt{3600\\text{ km}^2}}=\\dfrac{1.2\\text{ m}}{60\\text{ km}}=\\dfrac{1.2}{60000}=\\dfrac1{50000}$。</p>
  <p>講解三：邊長增加 30%，面積增加 $1.3^2-1=0.69$，即 69%。</p>
  <p>練習三：表面積比 $4:9\\Rightarrow$ 邊長比 $2:3\\Rightarrow$ 體積比 $8:27$。$V_A=280\\times\\dfrac8{35}=64$，邊長 4，$A_A=96$；$A_B=96\\times\\dfrac94=216$，表面積和 $=312\\ \\text{cm}^2$。</p>
</div>
`,

  traps: `
<ul class="space-y-2">
  <li class="${TP}">⚠️ 比的前、後項「同加」「同減」，比值會改變；只有「同乘、同除」（不為 0 的數）才不變。</li>
  <li class="${TP}">⚠️ 比的後項不可為 0；$0:0$ 無意義，$a:b=a^2:ab$ 在 $a=0$ 時不成立。</li>
  <li class="${TP}">⚠️ $a:b=a^2:b^2$ 一般不成立，僅在 $a$、$b$ 均為 1 時才成立。</li>
  <li class="${TP}">⚠️ 比值沒有單位；求比前先把兩量化成<b>同單位</b>（如 2 分鐘：50 秒 → 120 秒：50 秒）。</li>
  <li class="${TP}">⚠️ 解比例式要小心去括號與移項：$6(x+7)=7(x-3)\\Rightarrow x=63$（課本原解答寫 21 是筆誤）。</li>
  <li class="${TP}">⚠️ 由 $7y=17x$ 得 $x:y=7:17$（係數交叉對調），不是 $17:7$。</li>
  <li class="${TP}">⚠️ 見「比」設 $r$；見「＝」設 $k$（如 $2x=3y=5z=k$，則 $x=\\frac k2$）。</li>
  <li class="${TP}">⚠️ 連比合併要先找「共同項」的最小公倍數再擴分，不可直接把兩個比拼起來。</li>
  <li class="${TP}">⚠️ 連比 $a:b:c$ 的反比是 $\\dfrac1a:\\dfrac1b:\\dfrac1c=bc:ca:ab$，不是 $c:b:a$。</li>
  <li class="${TP}">⚠️ 帶分數的比先化假分數；小數比先同乘 10 的倍數化為整數比。</li>
  <li class="${TP}">⚠️ 反比：距離相同，速率與時間成反比；工作量固定，人數與天數成反比（$xy=k$）。</li>
  <li class="${TP}">⚠️ 比例尺是「長度」比；面積要平方、體積要立方。邊長增加 30%，面積增加 69%，不是 30%。</li>
  <li class="${TP}">⚠️ 求「第 $n$ 秒內」的量（如自由落體）要用「前 $n$ 秒」減「前 $n-1$ 秒」。</li>
  <li class="${TP}">⚠️ $\\dfrac a{b+c}=\\dfrac b{c+a}=\\dfrac c{a+b}=k$ 需先確認 $a+b+c\\neq0$ 才能得 $k=\\frac12$。</li>
  <li class="${TP}">⚠️ 某量增加 $p\\%$ → 乘 $(1+p\\%)$；減少 $p\\%$ → 乘 $(1-p\\%)$；反比時另一量取倒數。</li>
  <li class="${TP}">⚠️ 「鹽：水 $=3:197$」與「鹽：鹽水 $=3:200$」不同，審題要分清整體與部分。</li>
</ul>
`,

  lab: `
<div class="${BC}">
  <h4 class="font-bold mb-2">🔧 工具一：連比合併計算機</h4>
  <p class="text-sm mb-2">輸入 $a:b=p:q$ 與 $b:c=r:s$，自動合併為 $a:b:c$。</p>
  <div class="grid grid-cols-4 gap-2 mb-2">
    <input id="c1" type="number" class="${IN}" value="3" placeholder="p">
    <input id="c2" type="number" class="${IN}" value="5" placeholder="q">
    <input id="c3" type="number" class="${IN}" value="4" placeholder="r">
    <input id="c4" type="number" class="${IN}" value="7" placeholder="s">
  </div>
  <div id="chainOut" class="font-mono"></div>
</div>
<div class="${BC}">
  <h4 class="font-bold mb-2">🔧 工具二：比例式解 $x$ 與面積／體積比</h4>
  <p class="text-sm mb-2">(1) 解 $a:b=c:x$（輸入 a, b, c）：</p>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <input id="p1" type="number" class="${IN}" value="5" placeholder="a">
    <input id="p2" type="number" class="${IN}" value="7" placeholder="b">
    <input id="p3" type="number" class="${IN}" value="15" placeholder="c">
  </div>
  <div id="propOut" class="font-mono mb-3"></div>
  <p class="text-sm mb-2">(2) 長度比 $m:n$ → 面積比、體積比：</p>
  <div class="grid grid-cols-2 gap-2 mb-2">
    <input id="m1" type="number" class="${IN}" value="3" placeholder="m">
    <input id="m2" type="number" class="${IN}" value="4" placeholder="n">
  </div>
  <div id="areaOut" class="font-mono"></div>
</div>
`,

  labInit(root) {
    var $ = function (s) { return root.querySelector(s); };
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
    function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
    function val(id) { return parseFloat($(id).value); }
    function chain() {
      var p = val('#c1'), q = val('#c2'), r = val('#c3'), s = val('#c4');
      var out = $('#chainOut');
      if ([p, q, r, s].some(function (v) { return !isFinite(v) || v <= 0 || Math.floor(v) !== v; })) {
        out.textContent = '請輸入正整數'; return;
      }
      var L = lcm(q, r);
      var A = p * (L / q), B = L, C = s * (L / r);
      var g = gcd(gcd(A, B), C);
      out.innerHTML = '[' + q + ', ' + r + '] = ' + L +
        '<br>擴分後 a:b:c = ' + A + ' : ' + B + ' : ' + C +
        '<br>最簡連比 a:b:c = <b>' + (A / g) + ' : ' + (B / g) + ' : ' + (C / g) + '</b>';
    }
    function prop() {
      var a = val('#p1'), b = val('#p2'), c = val('#p3');
      var out = $('#propOut');
      if (![a, b, c].every(isFinite) || a === 0) { out.textContent = '請輸入數字，且 a ≠ 0'; return; }
      var x = b * c / a;
      out.innerHTML = a + ' : ' + b + ' = ' + c + ' : x　⇒　a·x = b·c　⇒　x = <b>' + (Math.round(x * 10000) / 10000) + '</b>';
    }
    function ratio(a, b) {
      var k = 1;
      while (k < 1000 && (Math.round(a * k) !== a * k || Math.round(b * k) !== b * k)) k++;
      var A = Math.round(a * k), B = Math.round(b * k), g = gcd(A, B) || 1;
      return (A / g) + ' : ' + (B / g);
    }
    function area() {
      var m = val('#m1'), n = val('#m2');
      var out = $('#areaOut');
      if (![m, n].every(isFinite) || m <= 0 || n <= 0) { out.textContent = '請輸入正數'; return; }
      out.innerHTML = '長度比 = ' + ratio(m, n) +
        '<br>面積比 = <b>' + ratio(m * m, n * n) + '</b>' +
        '<br>體積比 = <b>' + ratio(m * m * m, n * n * n) + '</b>';
    }
    ['#c1', '#c2', '#c3', '#c4'].forEach(function (s) { $(s).addEventListener('input', chain); });
    ['#p1', '#p2', '#p3'].forEach(function (s) { $(s).addEventListener('input', prop); });
    ['#m1', '#m2'].forEach(function (s) { $(s).addEventListener('input', area); });
    chain(); prop(); area();
  },

  questions: [
    /* ===== 十分鐘即時練習（能力一） ===== */
    { id: 'math8-1', src: '十分鐘即時練習（比與比值）', q: `請問 $m^2n^3:mn$（$m,n\\neq0$）的比值為下列何者？`, img: '', opts: [`$mn$`, `$mn^2$`, `$m^2n$`, `$m^2n^2$`], ans: 1, exp: `比值 $=\\dfrac{m^2n^3}{mn}=mn^2$。` },
    { id: 'math8-2', src: '十分鐘即時練習（比與比值）', q: `試求 2 分鐘：50 秒的比值為何？`, img: '', opts: [`$\\dfrac5{12}$`, `$\\dfrac{12}5$`, `$\\dfrac1{25}$`, `$\\dfrac{13}5$`], ans: 1, exp: `先換成相同單位：2 分鐘 $=120$ 秒，$120:50=12:5$，比值 $=\\dfrac{12}5$。` },
    { id: 'math8-3', src: '十分鐘即時練習（比與比值）', q: `有一個長方形，其長：寬 $=4:3$，已知寬為 90 公分，求長為多少公分？`, img: '', opts: [`100`, `110`, `120`, `130`], ans: 2, exp: `長：$90=4:3\\Rightarrow$ 長 $=\\dfrac{90\\times4}3=120$（公分）。` },
    { id: 'math8-4', src: '十分鐘即時練習（比與比值）', q: `一食鹽水溶液有 600 公克，如果食鹽重量與水的重量比是 $3:197$，問食鹽有幾公克？水有幾公克？`, img: '', opts: [`鹽 6 公克；水 594 公克`, `鹽 7 公克；水 593 公克`, `鹽 8 公克；水 592 公克`, `鹽 9 公克；水 591 公克`], ans: 3, exp: `鹽：水 $=3:197$，則鹽：鹽水 $=3:(3+197)=3:200$。鹽 $=\\dfrac{3\\times600}{200}=9$ 公克，水 $=600-9=591$ 公克。（原題印為「食鹽重量與食鹽水溶液重量比」，但解答以 $3:200$ 計算，故應理解為鹽：水 $=3:197$。）` },
    { id: 'math8-5', src: '十分鐘即時練習（比與比值）', q: `若甲的體重比乙的體重是 $5:4$，丙比乙是 $6:5$，丁比乙是 $35:38$，問四人中誰最重？`, img: '', opts: [`甲`, `乙`, `丙`, `丁`], ans: 0, exp: `乙的項 4、5、38 取最小公倍數 $[4,5,38]=380$：甲：乙 $=475:380$，丙：乙 $=456:380$，丁：乙 $=350:380$，所以甲最重。` },

    /* ===== 十分鐘即時練習（能力二） ===== */
    { id: 'math8-6', src: '十分鐘即時練習（比例式與連比例）', q: `若 $a,b$ 都是正數，且 $5a=2b$，下列各敘述何者正確？`, img: '', opts: [`$a>b$`, `$a:b=5:2$`, `$a:b=2:5$`, `$2b=5a$`], ans: 2, exp: `$5a=2b\\Rightarrow a:b=2:5$，所以 $a<b$。A、B 錯；D 應為 $2b\\cdot$ 與 $5a$ 相等不成立（$5a=2b$ 才成立），故選 C。` },
    { id: 'math8-7', src: '十分鐘即時練習（比例式與連比例）', q: `請問 $(2x+3):5=(3x-15):6$，$x$ 的值為何？`, img: '', opts: [`21`, `31`, `69`, `96`], ans: 1, exp: `內項乘外項：$6(2x+3)=5(3x-15)\\Rightarrow12x+18=15x-75\\Rightarrow3x=93\\Rightarrow x=31$。（課本解答誤把 6 寫成 7，正確答案為 B。）` },
    { id: 'math8-8', src: '十分鐘即時練習（比例式與連比例）', q: `已知 $5a:4b=3:16$，求 $a:b=$？`, img: '', opts: [`$3:20$`, `$13:20$`, `$17:20$`, `$19:20$`], ans: 0, exp: `$5a\\times16=4b\\times3\\Rightarrow80a=12b\\Rightarrow a:b=12:80=3:20$。` },
    { id: 'math8-9', src: '十分鐘即時練習（比例式與連比例）', q: `已知 $a:b=3:4$，$b:c=2:5$，求連比 $a:b:c=$？`, img: '', opts: [`$46:52:71$`, `$23:24:20$`, `$13:14:10$`, `$3:4:10$`], ans: 3, exp: `$b$ 的項 4、2 的最小公倍數為 4：$a:b=3:4$，$b:c=4:10$，所以 $a:b:c=3:4:10$。` },
    { id: 'math8-10', src: '十分鐘即時練習（比例式與連比例）', q: `設 $x:y:z=2:5:6$，且 $[x,y,z]=60$（最小公倍數），則 $3x+y-z=$？`, img: '', opts: [`8`, `9`, `10`, `11`], ans: 2, exp: `設 $x=2r,y=5r,z=6r$，$[2r,5r,6r]=30r=60\\Rightarrow r=2$，$x=4,y=10,z=12$，$3x+y-z=12+10-12=10$。` },

    /* ===== 十分鐘即時練習（能力三） ===== */
    { id: 'math8-11', src: '十分鐘即時練習（反比及其它性質）', q: `在彈性限度內，每一公克砝碼使彈簧伸長的量都一樣。子睿放了 7 公克砝碼，彈簧伸長 12 公分，如果改放一塊金屬，結果彈簧伸長了 16 公分，則此金屬有多少公克？`, img: '', opts: [`$\\dfrac{28}3$ 公克`, `$\\dfrac{28}2$ 公克`, `$\\dfrac{48}7$ 公克`, `$\\dfrac{48}9$ 公克`], ans: 0, exp: `伸長量與重量成正比：$y=kx$，$12=7k\\Rightarrow k=\\dfrac{12}7$。$16=\\dfrac{12}7x\\Rightarrow x=\\dfrac{28}3$。（原題印為 6 公分，但解答與選項皆以 16 公分計算，此處採 16 公分。）` },
    { id: 'math8-12', src: '十分鐘即時練習（反比及其它性質）', q: `$x$ 與 $y$ 成正比且當 $x=2$ 時 $y=\\dfrac12$；又 $z$ 與 $y$ 成反比且當 $z=5$ 時 $y=\\dfrac12$，則 $x$、$z$ 的關係式為？`, img: '', opts: [`$x=10z$`, `$z=10x$`, `$xz=10$`, `$xz=\\dfrac1{10}$`], ans: 2, exp: `$y=kx$：$\\dfrac12=2k\\Rightarrow k=\\dfrac14$，$y=\\dfrac14x$。$yz=k'$：$\\dfrac12\\times5=\\dfrac52$。代入：$\\dfrac14xz=\\dfrac52\\Rightarrow xz=10$。` },
    { id: 'math8-13', src: '十分鐘即時練習（反比及其它性質）', q: `已知兩個正方形，其邊長的比為 $3:4$，則其面積的比為何？`, img: '', opts: [`$9:16$`, `$3:4$`, `$13:14$`, `$19:26$`], ans: 0, exp: `面積比 $=$ 邊長的平方比 $=3^2:4^2=9:16$。` },
    { id: 'math8-14', src: '十分鐘即時練習（反比及其它性質）', q: `設 $y$ 與 $x$ 成反比，當 $x$ 值減少 25% 時，$y$ 變為原來的多少倍？`, img: '', opts: [`$\\dfrac34$`, `$\\dfrac43$`, `$\\dfrac78$`, `$\\dfrac87$`], ans: 1, exp: `$xy=k$。$x$ 減少 25% 即變為原來的 $\\dfrac34$，所以 $y$ 變為原來的 $\\dfrac43$ 倍。` },
    { id: 'math8-15', src: '十分鐘即時練習（反比及其它性質）', q: `自由落體落下距離 $y$ 公尺，與時間 $x$ 秒的平方成正比。一小石頭自 156.8 公尺高的大樓落下費時 4 秒，問在「第 4 秒內」落下的距離為多少公尺？`, img: '', opts: [`34.2`, `68.6`, `66.8`, `86.4`], ans: 1, exp: `設 $y=kx^2$，$156.8=k\\times4^2\\Rightarrow k=9.8$。前 3 秒落下 $9.8\\times3^2=88.2$。第 4 秒內 $=156.8-88.2=68.6$ 公尺。（課本選項 B 印為 68.4，與解答 68.6 不符，此處更正。）` },

    /* ===== 基本觀念題 ===== */
    { id: 'math8-16', src: '基本觀念題', q: `水果禮盒裝有 5 個蘋果與 7 個水梨，已知總共用了水梨 126 個，問蘋果用了多少個？`, img: '', opts: [`176`, `167`, `160`, `90`], ans: 3, exp: `$5:7=\\text{蘋果}:126\\Rightarrow$ 蘋果 $=\\dfrac{126\\times5}7=90$（顆）。` },
    { id: 'math8-17', src: '基本觀念題', q: `地圖上甲、乙兩地距離 1.7 公分，甲、丙兩地距離 2 公分。若甲、乙實際距離為 51 公里，則甲、丙實際距離為多少公里？`, img: '', opts: [`40`, `50`, `60`, `70`], ans: 2, exp: `設甲丙實際距離 $x$，$\\dfrac{1.7}2=\\dfrac{51}x\\Rightarrow x=\\dfrac{51\\times2}{1.7}=60$（公里）。` },
    { id: 'math8-18', src: '基本觀念題', q: `天天甜奇異果每公斤 95 元，時時甜奇異果每台斤 60 元（1 台斤 $=0.6$ 公斤），哪一家比較便宜？`, img: '', opts: [`天天甜`, `時時甜`, `一樣便宜`, `不能比較`], ans: 0, exp: `時時甜：0.6 公斤賣 60 元，每公斤 $60\\div0.6=100$ 元。天天甜 95 元較便宜。` },
    { id: 'math8-19', src: '基本觀念題', q: `在 900 公克的水中加入食鹽 100 公克溶解成食鹽水，再加入食鹽 200 公克，則此溶液中「水」的重量所占比率為多少％？`, img: '', opts: [`20%`, `25%`, `75%`, `80%`], ans: 2, exp: `鹽共 $100+200=300$，總重 $900+300=1200$，鹽占 $\\dfrac{300}{1200}=25\\%$，水占 $100\\%-25\\%=75\\%$。` },
    { id: 'math8-20', src: '基本觀念題', q: `已知 $a:b:c=2:5:7$，求 $(a+3b-c):(3a-b+c)$ 的比值。`, img: '', opts: [`$\\dfrac54$`, `$\\dfrac45$`, `$\\dfrac3{10}$`, `$\\dfrac{10}3$`], ans: 0, exp: `設 $a=2r,b=5r,c=7r$：$a+3b-c=2r+15r-7r=10r$；$3a-b+c=6r-5r+7r=8r$。比值 $=\\dfrac{10}8=\\dfrac54$。` },
    { id: 'math8-21', src: '基本觀念題', q: `若 $a,b,c$ 均不為 0，已知 $\\dfrac a5=\\dfrac b4=\\dfrac c9$，求連比 $a:b:c$。`, img: '', opts: [`$2:5:9$`, `$4:5:9$`, `$9:4:5$`, `$5:4:9$`], ans: 3, exp: `$\\dfrac a5=\\dfrac b4=\\dfrac c9$ 得 $a:b:c=5:4:9$。` },
    { id: 'math8-22', src: '基本觀念題', q: `將 3600 c.c. 的奇異果汁依 $3:4:5$ 的比例分成三杯，最大杯有多少 c.c.？`, img: '', opts: [`900`, `1200`, `1500`, `1700`], ans: 2, exp: `最大杯 $=3600\\times\\dfrac5{3+4+5}=1500$ c.c.` },
    { id: 'math8-23', src: '基本觀念題', q: `黑螞蟻 4 隻的力量等於紅螞蟻 5 隻的力量。一塊起司蛋糕，紅螞蟻 30 隻搬 60 日可搬完，今欲 20 日搬完，除紅螞蟻 30 隻之外應添加黑螞蟻多少隻？`, img: '', opts: [`36`, `48`, `50`, `62`], ans: 1, exp: `工作量固定，隻數與天數成反比：$xy=30\\times60=1800$。$20x=1800\\Rightarrow x=90$ 隻紅螞蟻，需再增加 $90-30=60$ 隻紅螞蟻的力量。黑螞蟻 4 隻 = 紅螞蟻 5 隻，故需 $60\\div\\dfrac54=60\\times\\dfrac45=48$ 隻黑螞蟻。` },
    { id: 'math8-24', src: '基本觀念題', q: `設 $x$ 與 $y$ 成反比，$y$ 與 $z$ 成反比，當 $x=4$ 時 $y=2,z=6$，則當 $x=2$ 時，$z=$？`, img: '', opts: [`3`, `4`, `5`, `6`], ans: 0, exp: `$xy=k_1,\\ yz=k_2\\Rightarrow y=\\dfrac{k_1}x$，代入得 $\\dfrac{k_1}x\\cdot z=k_2$，即 $\\dfrac zx$ 為定值 $k$。$k=\\dfrac64=\\dfrac32$，$z=\\dfrac32x$，$x=2$ 時 $z=3$。` },
    { id: 'math8-25', src: '基本觀念題', q: `一列等速度行駛的列車，若將速度提高 25%，則相同距離的行車時間可節省百分之多少？`, img: '', opts: [`10%`, `15%`, `20%`, `25%`], ans: 2, exp: `距離固定，速度與時間成反比。速度變為 $1.25$ 倍，時間變為 $\\dfrac1{1.25}=0.8$ 倍，節省 $1-0.8=0.2=20\\%$。` },

    /* ===== 溫故歷屆基測試題 ===== */
    { id: 'math8-26', src: '歷屆基測（95 基測一）', q: `甲、乙、丙、丁、戊五人各站在不同位置。乙在甲的正西方 2 公尺，丙在甲的正東方 3 公尺，丁在甲的正北方 6 公尺。若戊在丙的正北方 $m$ 公尺處，使得乙、丁、戊恰在一直線上，則 $m=$？`, img: `<svg viewBox='0 0 240 170' width='240' height='170' xmlns='http://www.w3.org/2000/svg'><line x1='10' y1='140' x2='230' y2='140' stroke='#888'/><line x1='60' y1='160' x2='60' y2='10' stroke='#888'/><line x1='20' y1='160' x2='200' y2='20' stroke='#d97706'/><circle cx='60' cy='140' r='3'/><circle cx='30' cy='140' r='3'/><circle cx='150' cy='140' r='3'/><circle cx='60' cy='90' r='3'/><circle cx='150' cy='50' r='3'/><text x='64' y='155' font-size='11' fill='currentColor'>甲</text><text x='6' y='155' font-size='10' fill='currentColor'>乙(-2,0)</text><text x='135' y='155' font-size='10' fill='currentColor'>丙(3,0)</text><text x='66' y='88' font-size='10' fill='currentColor'>丁(0,6)</text><text x='155' y='48' font-size='10' fill='currentColor'>戊(3,m)</text></svg>`, opts: [`9`, `12`, `15`, `18`], ans: 2, exp: `以甲為原點：乙 $(-2,0)$、丙 $(3,0)$、丁 $(0,6)$、戊 $(3,m)$。乙、丁、戊共線，由相似三角形：$2:(2+3)=6:m\\Rightarrow2m=30\\Rightarrow m=15$。` },
    { id: 'math8-27', src: '歷屆基測（95 基測二）', q: `已知甲、乙、丙三人的錢數比為 $3:5:6$。若丙分別給甲、乙兩人各 30 元後，甲、乙、丙的錢數比變為 $7:11:10$，則此三人共有多少元？`, img: '', opts: [`420`, `630`, `840`, `1260`], ans: 2, exp: `設甲 $3r$、乙 $5r$、丙 $6r$。後來 $(3r+30):(5r+30):(6r-60)=7:11:10$。由 $(3r+30):(5r+30)=7:11\\Rightarrow33r+330=35r+210\\Rightarrow r=60$。三人共 $14r=840$ 元。（驗算：甲 210、乙 330、丙 300，比為 $7:11:10$ ✓）` },
    { id: 'math8-28', src: '歷屆基測（93 基測一）', q: `將長方形（2 列 3 行）分成六塊大小相同的正方形，斜線區域為：上列中間一格、上列右格的一半（三角形）、下列左格與中間格。斜線區域面積與原長方形面積的比值為何？`, img: `<svg viewBox='0 0 180 124' width='180' height='124' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='150' height='100' fill='none' stroke='#888'/><rect x='60' y='10' width='50' height='50' fill='#93c5fd'/><polygon points='110,10 160,10 110,60' fill='#93c5fd'/><rect x='10' y='60' width='50' height='50' fill='#93c5fd'/><rect x='60' y='60' width='50' height='50' fill='#93c5fd'/><line x1='60' y1='10' x2='60' y2='110' stroke='#888'/><line x1='110' y1='10' x2='110' y2='110' stroke='#888'/><line x1='10' y1='60' x2='160' y2='60' stroke='#888'/></svg>`, opts: [`$\\dfrac46$`, `$\\dfrac47$`, `$\\dfrac5{12}$`, `$\\dfrac7{12}$`], ans: 3, exp: `設原長方形面積為 6 平方單位，斜線區域 $=1+\\dfrac12+1+1=3\\dfrac12=\\dfrac72$。比 $=\\dfrac72:6=7:12$，比值 $\\dfrac7{12}$。` },
    { id: 'math8-29', src: '歷屆基測（92 基測二）', q: `兩個罐子裝有相同重量的酒精溶液，其中水與酒精的重量比分別為 $3:1$ 和 $1:1$。若將兩罐溶液全倒入較大容器，混合液中水與酒精的重量比為何？`, img: '', opts: [`$2:1$`, `$3:2$`, `$4:1$`, `$5:3$`], ans: 3, exp: `設每罐重 4 單位：第一罐水 3、酒 1；第二罐水 2、酒 2。混合後水 $=3+2=5$，酒 $=1+2=3$，水：酒 $=5:3$。` },
    { id: 'math8-30', src: '歷屆基測（92 基測一）', q: `若 $a:b=2:3$，下列哪一個式子是錯誤的？`, img: '', opts: [`$\\dfrac a5:\\dfrac b5=2:3$`, `$\\dfrac a2=\\dfrac b3$`, `$2a=3b$`, `$a:2=b:3$`], ans: 2, exp: `設 $a=2k,b=3k$。A：同除 5，比不變 ✓。B：$\\dfrac a2=k=\\dfrac b3$ ✓。C：$2a=4k\\neq3b=9k$ ✗。D：$a:2=2k:2=k$，$b:3=k$，故 $a:2=b:3$ ✓。正確關係是 $3a=2b$，故 C 錯誤。` },
    { id: 'math8-31', src: '歷屆基測（92 基測一）', q: `某校一年級與二年級學生人數比為 $3:2$，一年級有 40% 視力良好，二年級有 30% 視力良好。一、二年級所有學生中有多少比例視力良好？`, img: '', opts: [`18%`, `36%`, `57%`, `70%`], ans: 1, exp: `設一年級 $3x$ 人、二年級 $2x$ 人。視力良好：$3x\\times0.4=1.2x$，$2x\\times0.3=0.6x$。比例 $=\\dfrac{1.8x}{5x}=0.36=36\\%$。` },
    { id: 'math8-32', src: '歷屆基測（91 基測二）', q: `小宏家中有一老舊長方體水塔，長 3 公尺、寬 2.5 公尺、高 1.5 公尺，想依原有長寬高比例擴建新水塔，若新水塔的長比原來多 0.6 公尺，下列敘述何者正確？`, img: '', opts: [`高為 2.4 公尺`, `高為 2 公尺`, `寬為 3.1 公尺`, `寬為 3 公尺`], ans: 3, exp: `新長 $=3.6$，放大 $\\dfrac{3.6}3=1.2$ 倍，$3:2.5:1.5=3.6:x:y$。寬 $x=2.5\\times1.2=3$，高 $y=1.5\\times1.2=1.8$。故選 D。` },
    { id: 'math8-33', src: '歷屆基測（91 基測一）', q: `下列四個敘述甲與乙關係的選項中，哪一個與其他三個不同？`, img: '', opts: [`甲是乙的 $\\dfrac ba$ 倍`, `甲：乙 $=a:b$`, `甲的 $a$ 倍等於乙的 $b$ 倍`, `甲：乙的比值為 $\\dfrac ba$`], ans: 1, exp: `A：甲 $=\\dfrac ba$乙，$\\dfrac{\\text{甲}}{\\text{乙}}=\\dfrac ba$。B：甲：乙 $=a:b$，$\\dfrac{\\text{甲}}{\\text{乙}}=\\dfrac ab$。C：$a\\cdot$甲 $=b\\cdot$乙，$\\dfrac{\\text{甲}}{\\text{乙}}=\\dfrac ba$。D：$\\dfrac{\\text{甲}}{\\text{乙}}=\\dfrac ba$。只有 B 不同。` },

    /* ===== 模擬學力基測試題 ===== */
    { id: 'math8-34', src: '模擬學力基測', q: `若 $xyz\\neq0$，且 $2x=3y=5z$，則 $x:y:z=$？`, img: '', opts: [`$3:5:2$`, `$5:3:2$`, `$5:6:10$`, `$15:10:6$`], ans: 3, exp: `設 $2x=3y=5z=k$，$x=\\dfrac k2,y=\\dfrac k3,z=\\dfrac k5$，$x:y:z=\\dfrac12:\\dfrac13:\\dfrac15=15:10:6$。` },
    { id: 'math8-35', src: '模擬學力基測', q: `設 $a,b,c$ 為整數，且 $a:b=b:c$，若 $a:(a+b):c=9:x:4$，求 $x=$？`, img: '', opts: [`15`, `14`, `13`, `12`], ans: 0, exp: `設 $a=9k,c=4k$。$b^2=ac=36k^2\\Rightarrow b=6k$。$a+b=15k$，故 $x=15$。` },
    { id: 'math8-36', src: '模擬學力基測', q: `同規格但形狀有方形□、圓形○、三角形△三種積木，置於等臂天秤兩側呈平衡。天秤一：左盤 ○○，右盤 △△△；天秤二：左盤 □□□，右盤 ○○○○。三種積木重量比 □：○：△ $=$？`, img: '', opts: [`$8:6:9$`, `$3:2:4$`, `$4:3:2$`, `$9:12:8$`], ans: 2, exp: `設 □$=x$、○$=y$、△$=z$。$2y=3z\\Rightarrow y:z=3:2$；$3x=4y\\Rightarrow x:y=4:3$。所以 $x:y:z=4:3:2$。` },
    { id: 'math8-37', src: '模擬學力基測', q: `$\\triangle ABC$ 中，$\\overline{AB}=12,\\ \\overline{BC}=18,\\ \\overline{AC}=36$，設 $\\overline{AB}$ 上的高為 $p$，$\\overline{BC}$ 上的高為 $q$，$\\overline{CA}$ 上的高為 $r$，則 $p:q:r=$？`, img: '', opts: [`$3:4:5$`, `$9:6:3$`, `$6:3:4$`, `$7:8:9$`], ans: 1, exp: `面積固定，底 $\\times$ 高 $=2S$ 為定值，高與底成反比：$p:q:r=\\dfrac1{12}:\\dfrac1{18}:\\dfrac1{36}=9:6:3$。（註：12、18、36 實際不滿足三角形不等式，此為原題設定，解法以反比計算。）` },
    { id: 'math8-38', src: '模擬學力基測', q: `有三種積木，同形狀每一種重量相等。天秤一：左盤 ○○○□△，右盤 □□□△；天秤二：左盤 □□□△，右盤 △△△△△。則 ○、□、△ 每一個的重量比為何？`, img: '', opts: [`$2:1:3$`, `$3:6:4$`, `$4:6:3$`, `$8:12:9$`], ans: 3, exp: `設 ○$=x$、□$=y$、△$=z$。$3x+y+z=3y+z\\Rightarrow3x=2y\\Rightarrow x:y=2:3$。$3y+z=5z\\Rightarrow3y=4z\\Rightarrow y:z=4:3$。故 $x:y:z=8:12:9$。` },
    { id: 'math8-39', src: '模擬學力基測', q: `若 $a:b:c=3:4:7$ 且 $xyz\\neq0$，$ax=by=cz$，則 $x:y:z$ 與下列何者相同？`, img: '', opts: [`$28:21:12$`, `$12:15:20$`, `$20:12:15$`, `$15:12:20$`], ans: 0, exp: `$ax=by=cz\\Rightarrow x:y:z=\\dfrac1a:\\dfrac1b:\\dfrac1c=\\dfrac13:\\dfrac14:\\dfrac17=28:21:12$。` },
    { id: 'math8-40', src: '模擬學力基測', q: `若 $x:y:z=4:3:5$，且 $2x+y+3z=312$，則下列敘述何者正確？`, img: '', opts: [`$x=40$`, `$y=36$`, `$z=50$`, `$x+y+z=192$`], ans: 1, exp: `設 $x=4r,y=3r,z=5r$：$8r+3r+15r=26r=312\\Rightarrow r=12$。$x=48,\\ y=36,\\ z=60,\\ x+y+z=144$。只有 B 正確。（課本選項數字與解答不一致，此處已更正選項。）` },
    { id: 'math8-41', src: '模擬學力基測', q: `便利商店御飯糰有 20 元、25 元、30 元三種價格，老師買了 60 個請兩班同學，則下列何者可為這三種御飯糰個數的連比？`, img: '', opts: [`$2:3:4$`, `$1:2:10$`, `$2:5:3$`, `$1:3:5$`], ans: 2, exp: `個數必為整數，連比各項和須整除 60。A：$2+3+4=9$，不整除；B：$13$，不整除；C：$2+5+3=10$，$60\\div10=6$ 整除 ✓（12、30、18 個）；D：$9$，不整除。故選 C。` },
    { id: 'math8-42', src: '模擬學力基測', q: `若 $xyz\\neq0$，且 $3xy=5yz=11xz$，則 $(x+y+z):z$ 的比值為何？`, img: '', opts: [`$\\dfrac{15}2$`, `$\\dfrac2{15}$`, `$\\dfrac{19}3$`, `$\\dfrac3{19}$`], ans: 2, exp: `同除以 $xyz$：$\\dfrac3z=\\dfrac5x=\\dfrac{11}y=k$，得 $z=\\dfrac3k,x=\\dfrac5k,y=\\dfrac{11}k$。$(x+y+z):z=(5+11+3):3=19:3$，比值 $\\dfrac{19}3$。` },
    { id: 'math8-43', src: '模擬學力基測', q: `宇倫影印資料，剩下張數與時間關係圖：8:50 時剩 4100 張，8:56 時剩 1700 張（直線遞減）。推估宇倫在 9:00 時的影印情形為何？`, img: `<svg viewBox='0 0 220 140' width='220' height='140' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='120' x2='210' y2='120' stroke='#888'/><line x1='30' y1='10' x2='30' y2='120' stroke='#888'/><line x1='60' y1='20' x2='150' y2='95' stroke='#d97706' stroke-width='2'/><text x='2' y='28' font-size='10' fill='currentColor'>4100</text><text x='2' y='98' font-size='10' fill='currentColor'>1700</text><text x='50' y='134' font-size='10' fill='currentColor'>8:50</text><text x='135' y='134' font-size='10' fill='currentColor'>8:56</text></svg>`, opts: [`來不及印完`, `剛好印完`, `提前 1 分鐘印完`, `提前半分鐘印完`], ans: 0, exp: `印的張數與時間成正比。8:50～8:56 共 6 分鐘印 $4100-1700=2400$ 張。8:56～9:00 為 4 分鐘，可印 $x$ 張：$2400:6=x:4\\Rightarrow x=1600<1700$，9:00 還剩 100 張，來不及印完。` },

    /* ===== 進階練習題 ===== */
    { id: 'math8-44', src: '進階練習題', q: `有三種齒輪，齒數分別為 186、78、24 齒，大齒輪順時針旋轉 16 圈，請問小齒輪旋轉幾圈？（註：旋轉方向相同時，齒數與旋轉圈數成反比）`, img: '', opts: [`118`, `120`, `122`, `124`], ans: 3, exp: `齒數與圈數成反比：$\\dfrac{16}x=\\dfrac{24}{186}\\Rightarrow x=\\dfrac{16\\times186}{24}=124$ 圈。` },
    { id: 'math8-45', src: '進階練習題', q: `假設 $3a=2b,\\ 4b=5c$，則 $a:b:c=$？`, img: '', opts: [`$6:4:5$`, `$8:12:15$`, `$10:12:18$`, `$10:15:12$`], ans: 3, exp: `$a:b=\\dfrac13:\\dfrac12=2:3$；$b:c=\\dfrac14:\\dfrac15=5:4$。$b$ 取 $[3,5]=15$：$a:b=10:15$，$b:c=15:12$。所以 $a:b:c=10:15:12$。` },
    { id: 'math8-46', src: '進階練習題', q: `若三個整數 $a,b,c$ 的最小公倍數為 720，且 $20a-7b-6c=0$、$8a+6b-9c=0$，求 $a-2b+3c=$？`, img: '', opts: [`$-75$`, `$75$`, `$-165$`, `$165$`], ans: 3, exp: `①×3−②×2：$44a=33b\\Rightarrow a=\\dfrac34b$。代入②：$6b+6b-9c=0\\Rightarrow c=\\dfrac43b$。$a:b:c=\\dfrac34b:b:\\dfrac43b=9:12:16$。設 $a=9r,b=12r,c=16r$，$[9r,12r,16r]=144r=720\\Rightarrow r=5$。$a=45,b=60,c=80$，$a-2b+3c=45-120+240=165$。（課本答案代號誤標 A，數值 165 對應選項 D。）` },
    { id: 'math8-47', src: '進階練習題', q: `若 $x=1,y=-2$ 與 $x=-1,y=6$ 都是方程式 $ax+by+c=0$ 的解，若 $3b-c=15$，試求 $a-3b$ 的值。`, img: '', opts: [`3`, `6`, `9`, `18`], ans: 0, exp: `代入：$a-2b+c=0$、$-a+6b+c=0$，相加得 $4b+2c=0\\Rightarrow c=-2b$，代回得 $a=4b$。$a:b:c=4:1:(-2)$。設 $a=4r,b=r,c=-2r$，$3b-c=5r=15\\Rightarrow r=3$。$a-3b=12-9=3$。` },
    { id: 'math8-48', src: '進階練習題', q: `高鐵 700T 列車、台鐵自強號、國光號客運同時出發跑 150 公里，全程均以固定速率行駛。當高鐵跑到終點時，自強號離終點還有 30 公里，國光號還有 60 公里，三者速率比為何？`, img: '', opts: [`$7:5:3$`, `$5:3:1$`, `$5:2:1$`, `$5:4:3$`], ans: 3, exp: `相同時間內，速率與行駛距離成正比：$150:(150-30):(150-60)=150:120:90=5:4:3$。` },
    { id: 'math8-49', src: '進階練習題', q: `在坐標平面上，若直線 $ax+by+c=0$ 通過 $(-2,1)$、$(3,-2)$ 兩點，且 $a+2b-3c=120$，求 $\\sqrt a+b-3c=$？`, img: '', opts: [`20`, `26`, `30`, `36`], ans: 2, exp: `代入兩點：$-2a+b+c=0$、$3a-2b+c=0$，相減得 $5a-3b=0\\Rightarrow a:b=3:5$。設 $a=3k,b=5k$，$-6k+5k+c=0\\Rightarrow c=k$，故 $a:b:c=3:5:1$。設 $a=3r,b=5r,c=r$：$3r+10r-3r=10r=120\\Rightarrow r=12$，$a=36,b=60,c=12$。所求 $=\\sqrt{36}+60-3\\times12=6+60-36=30$。（註：原書影本此式符號不清，依其解答「6+60−36」判讀為 $\\sqrt a+b-3c$。）` },
    { id: 'math8-50', src: '進階練習題', q: `設 $x,y,z$ 為正數，且 $4(y+z)=3(x+z)=6(x+y)$，試求 $x:y:z=$？`, img: '', opts: [`$2:3:4$`, `$3:1:5$`, `$1:3:5$`, `$3:4:5$`], ans: 1, exp: `令三式皆 $=12r$：$y+z=3r,\\ x+z=4r,\\ x+y=2r$。相加 $2(x+y+z)=9r\\Rightarrow x+y+z=\\dfrac92r$。$x=\\dfrac92r-3r=\\dfrac32r$，$y=\\dfrac92r-4r=\\dfrac12r$，$z=\\dfrac92r-2r=\\dfrac52r$。$x:y:z=3:1:5$。` },
    { id: 'math8-51', src: '進階練習題', q: `設 $2(b+c)=3(c+a)=5(a+b)$ 且 $abc\\neq0$，則 $a:b:c=$？`, img: '', opts: [`$1:11:19$`, `$2:21:29$`, `$3:31:49$`, `$5:21:39$`], ans: 0, exp: `令三式皆 $=30r$：$b+c=15r,\\ c+a=10r,\\ a+b=6r$。相加 $a+b+c=\\dfrac{31}2r$。$a=\\dfrac{31}2r-15r=\\dfrac12r$，$b=\\dfrac{31}2r-10r=\\dfrac{11}2r$，$c=\\dfrac{31}2r-6r=\\dfrac{19}2r$。$a:b:c=1:11:19$。` },
    { id: 'math8-52', src: '進階練習題', q: `設 $abc\\neq0$，$\\dfrac a{b+c}=\\dfrac b{c+a}=\\dfrac c{a+b}=k$，若 $a+b+c\\neq0$，求 $k$ 的值。`, img: '', opts: [`$\\dfrac12$`, `$\\dfrac13$`, `$\\dfrac14$`, `$\\dfrac15$`], ans: 0, exp: `$a=(b+c)k,\\ b=(c+a)k,\\ c=(a+b)k$，三式相加：$a+b+c=2(a+b+c)k$。因 $a+b+c\\neq0$，$1=2k$，故 $k=\\dfrac12$。` },
    { id: 'math8-53', src: '進階練習題', q: `吉米想買一臺 2250 元的 CD 隨身聽，取出存錢筒的錢後仍不夠，於是計畫每天存 $a$ 元。若存了 20 天後仍不夠 450 元，存了 30 天後還差 300 元，則 $a=$？（元）`, img: '', opts: [`10`, `15`, `20`, `25`], ans: 1, exp: `設存錢筒原有 $x$ 元。存了 20 天：$x+20a=2250-450=1800$；存了 30 天：$x+30a=2250-300=1950$。兩式相減 $10a=150\\Rightarrow a=15$（此時 $x=1500$）。` }
  ]
};
