window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

window.MATH_DATA.math3 = {
  /* ===================== 重點筆記 ===================== */
  notes: `
<div class="${BC}">
  <h2 class="text-xl font-bold mb-2">Unit 3 數的四則運算與科學記號</h2>
  <p class="font-semibold mb-1">能力指標</p>
  <ul class="list-disc pl-5 space-y-1">
    <li>（N-3-11）能理解負數的特性並熟練正負數（含小數、分數）的四則運算。</li>
    <li>（N-3-11）能判別兩數加、減、乘、除的正負結果並算出其值。</li>
    <li>（N-3-02）能以最大公因數、最小公倍數熟練運用至約分、擴分、最簡分數的計算。</li>
    <li>（N-3-12）能理解底數為整數且指數為非負整數的運算。</li>
    <li>（N-3-13）能用以十為底的指數表達大數或小數。</li>
  </ul>
</div>

<!-- ==================== 能力一 ==================== -->
<div class="${BC}">
  <h2 class="text-lg font-bold mb-2">能力一：有理數的四則運算</h2>
  <h3 class="font-semibold mt-2">一、整數與分數</h3>
  <p><b>整數</b>（$\\mathbb{Z}$）：有理數中非分數的數，由<span class="cloze">正整數、負整數及零</span>所構成。</p>
  <p><b>分數</b>：有理數（$\\mathbb{Q}$）中可表示成 $\\frac{a}{b}\\ (a,b\\in\\mathbb{Z},\\ b\\neq 0)$ 的數，$a$ 稱為<span class="cloze">分子</span>，$b$ 稱為<span class="cloze">分母</span>。</p>
  <table class="w-full text-sm border-collapse my-2">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2">種類</th><th class="border p-2">定義</th><th class="border p-2">例</th></tr>
    <tr><td class="border p-2">真分數</td><td class="border p-2">分子比分母小</td><td class="border p-2">$\\frac{3}{4}$</td></tr>
    <tr><td class="border p-2">假分數</td><td class="border p-2">分母比分子小（分子 ≥ 分母）</td><td class="border p-2">$\\frac{7}{5}$</td></tr>
    <tr><td class="border p-2">帶分數</td><td class="border p-2">假分數化成「整數＋真分數」</td><td class="border p-2">$\\frac{5}{3}=1+\\frac{2}{3}=1\\frac{2}{3}$</td></tr>
  </table>

  <h3 class="font-semibold mt-3">二、分數的基礎運算</h3>
  <ul class="list-disc pl-5 space-y-1">
    <li><b>擴分</b>：分子、分母<span class="cloze">同時乘以同一個不是 0 的整數</span>，值不變。例：$\\frac{3}{5}=\\frac{3\\times2}{5\\times2}=\\frac{6}{10}$。</li>
    <li><b>約分</b>：分子、分母<span class="cloze">同時除以它們的公因數</span>，值不變。例：$\\frac{14}{24}=\\frac{14\\div2}{24\\div2}=\\frac{7}{12}$。</li>
    <li><b>最簡分數</b>：分子與分母<span class="cloze">互質</span>（公因數只有 1）。約分時除以<span class="cloze">最大公因數</span>即可一次約成最簡分數，例：$\\frac{13}{17}$、$\\frac{13}{25}$。通分時用分母的<span class="cloze">最小公倍數</span>。</li>
  </ul>

  <h3 class="font-semibold mt-3">三、分數的加減運算</h3>
  <ol class="list-decimal pl-5 space-y-1">
    <li>分母相同：直接將分子相加減，再化成最簡分數。</li>
    <li>分母不同：先<span class="cloze">通分</span>化為同分母，再加減。</li>
    <li>遇帶分數：先化成假分數再加減；也可<span class="cloze">整數部分與分數部分分別加減，再合併</span>。</li>
  </ol>
  <p class="mt-2">例①：$\\frac{3}{4}+\\frac{7}{4}=\\frac{10}{4}=\\frac{5}{2}$</p>
  <p>例②：$\\frac{3}{7}-\\frac{4}{5}=\\frac{(3\\times5)-(7\\times4)}{7\\times5}=\\frac{-13}{35}$</p>
  <p>例③：$1\\frac{5}{7}+2\\frac{3}{4}$</p>
  <p class="pl-4">方法 A：$1+2+\\left(\\frac{5}{7}+\\frac{3}{4}\\right)=3+\\frac{41}{28}=4\\frac{13}{28}$</p>
  <p class="pl-4">方法 B：$\\frac{12}{7}+\\frac{11}{4}=\\frac{48+77}{28}=\\frac{125}{28}=4\\frac{13}{28}$</p>

  <h3 class="font-semibold mt-3">四、分數的乘除運算</h3>
  <ol class="list-decimal pl-5 space-y-1">
    <li>分數相乘：分子乘分子作為新分子，分母乘分母作為新分母。</li>
    <li>分子、分母之間有公因數時，可<span class="cloze">先約分再相乘</span>。</li>
    <li>帶分數相乘除，應<span class="cloze">先化成假分數</span>。</li>
    <li>除以一個分數，等於乘以它的<span class="cloze">倒數</span>：$\\frac{a}{b}\\div\\frac{c}{d}=\\frac{a}{b}\\times\\frac{d}{c}$。</li>
    <li><b>倒數</b>：分子不為 0 的分數，分子分母互調。兩數乘積為 1，互為倒數。<br>提醒：一個不等於 0 的數，其<span class="cloze">倒數與相反數的乘積必為 $-1$</span>。</li>
  </ol>

  <h3 class="font-semibold mt-3">五、分數的大小比較</h3>
  <ol class="list-decimal pl-5 space-y-1">
    <li>正分數化為<span class="cloze">同分母</span>，分子愈大，分數愈大。</li>
    <li>正分數化為<span class="cloze">同分子</span>，分母愈大，分數愈小。</li>
    <li>負分數：先比絕對值，加上負號後大小<span class="cloze">剛好相反</span>。</li>
  </ol>
  <div class="${TP} my-2">
    <b>口訣（已校正）：子同母大小；母同子大大。</b><br>
    （分子相同時分母愈大其值愈小；分母相同時分子愈大其值愈大。）<br>
    例：$\\frac{2}{3}$ 與 $\\frac{2}{5}$：分子相同，分母 3 &lt; 5，所以 $\\frac{2}{3}>\\frac{2}{5}$。
  </div>
</div>

<div class="${BC}">
  <h3 class="font-semibold">六、小數</h3>
  <p>小數是運用十進位制將實數表示成 $a.b$ 的形式，「$a$」為小數點前的數，「$b$」為小數點後的數。</p>
  <table class="w-full text-sm border-collapse my-2">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2" colspan="2">種類</th><th class="border p-2">說明</th><th class="border p-2">例</th></tr>
    <tr><td class="border p-2" rowspan="2">有限小數<br>（最簡分母只含 2、5 的因數）</td><td class="border p-2">純小數</td><td class="border p-2">小數點前的數為 0</td><td class="border p-2">0.0036</td></tr>
    <tr><td class="border p-2">帶小數</td><td class="border p-2">小數點前的數為不含 0 的整數</td><td class="border p-2">3.034</td></tr>
    <tr><td class="border p-2" rowspan="2">無限小數<br>（分母含 2、5 以外的質因數）</td><td class="border p-2">循環小數</td><td class="border p-2">小數點後的數有規律的循環</td><td class="border p-2">$0.31456565656\\ldots=0.314\\overline{56}$</td></tr>
    <tr><td class="border p-2">不循環無限小數</td><td class="border p-2">無法化為分數，又稱<span class="cloze">無理數</span></td><td class="border p-2">$\\pi=3.141592\\ldots$、$\\sqrt{2}=1.414\\ldots$</td></tr>
  </table>
  <p><b>有限小數化分數</b>：先寫成分母為 10 的次方的分數，再<span class="cloze">約分求最簡分數</span>（循環小數國中尚未介紹）。</p>
  <p>例：$3.124=\\frac{3.124\\times1000}{1000}=\\frac{3124}{1000}=\\frac{781}{250}$</p>
</div>

<div class="${BC}">
  <h3 class="font-semibold">七、有理數四則運算規律</h3>
  <table class="w-full text-sm border-collapse my-2">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2">規律</th><th class="border p-2">符號表示</th><th class="border p-2">例</th></tr>
    <tr><td class="border p-2">交換律<br>（限加、乘）</td><td class="border p-2"><span class="cloze">$a+b=b+a$</span><br><span class="cloze">$a\\times b=b\\times a$</span></td><td class="border p-2">$3+2=2+3$；$(-2)\\times3=3\\times(-2)$</td></tr>
    <tr><td class="border p-2">結合律<br>（限加、乘）</td><td class="border p-2"><span class="cloze">$(a+b)+c=a+(b+c)$</span><br><span class="cloze">$(a\\times b)\\times c=a\\times(b\\times c)$</span></td><td class="border p-2">$(2+3)+5=2+(3+5)$<br>$[(-2)\\times3]\\times(-5)=(-2)\\times[3\\times(-5)]$</td></tr>
    <tr><td class="border p-2">分配律</td><td class="border p-2"><span class="cloze">$(a\\pm b)\\times c=a\\times c\\pm b\\times c$</span><br><span class="cloze">$(a\\pm b)\\div c=a\\div c\\pm b\\div c$</span><br>注意：$c\\div(a\\pm b)\\neq c\\div a\\pm c\\div b$</td><td class="border p-2">$(2\\pm3)\\times5=2\\times5\\pm3\\times5$<br>$(2\\pm3)\\div5=2\\div5\\pm3\\div5$</td></tr>
    <tr><td class="border p-2">單位元素律</td><td class="border p-2"><span class="cloze">$a+0=0+a=a$</span><br><span class="cloze">$a\\times1=1\\times a=a$</span></td><td class="border p-2">0 為加法單位元素，1 為乘法單位元素</td></tr>
  </table>
</div>

<div class="${BC}">
  <h3 class="font-semibold mb-2">八、講解與練習（整數的交換律、結合律）</h3>
  <p><b>講解 1</b>：</p>
  <p>(1) $163+337+345=(163+337)+345=845$</p>
  <p>(2) $969+(-1047)+847=969+[(-1047)+847]=969+(-200)=769$</p>
  <p>(3) $567+1806-367=[567+(-367)]+1806=200+1806=2006$</p>
  <p>(4) $150\\times33\\times6=(150\\times6)\\times33=29700$</p>
  <p>(5) $25000\\times11\\times(-24)=[25000\\times(-24)]\\times11=-6600000$</p>
  <p class="mt-2"><b>練習一</b>：</p>
  <p>(1) $293+507+11111=(293+507)+11111=11911$</p>
  <p>(2) $(-11)+(-2008)+1908=(-11)+[(-2008)+1908]=(-11)+(-100)=-111$</p>
  <p>(3) $12321+221-321=[12321+(-321)]+221=12221$</p>
  <p>(4) $404\\times3\\times11=(404\\times11)\\times3=13332$</p>
  <p>(5) $4000\\times12\\times(-25)=[4000\\times(-25)]\\times12=-1200000$</p>

  <h3 class="font-semibold mt-4 mb-2">分數的交換律、結合律運算</h3>
  <p><b>講解二</b>：</p>
  <p>① $\\frac{11}{13}\\times18+\\frac{11}{13}\\times12-\\frac{11}{13}\\times7-\\frac{11}{13}$（提出公因數 $\\frac{11}{13}$）</p>
  <p class="pl-4">$=\\frac{11}{13}\\times(18+12-7-1)=\\frac{11}{13}\\times22=\\ldots$ <small>（講義原式提出的係數與答案 26 對應 $\\frac{13}{11}$：$\\frac{13}{11}\\times22=26$。實際分數以題目原式 $\\frac{13}{11}$ 計算）</small></p>
  <p class="pl-4">依講義：$\\frac{13}{11}\\times18+\\frac{13}{11}\\times12-\\frac{13}{11}\\times7-\\frac{13}{11}=\\frac{13}{11}\\times(18+12-7-1)=\\frac{13}{11}\\times22=26$</p>
  <p>② $4\\frac{13}{48}\\div\\left(\\frac{13}{18}+\\frac{5}{12}\\right)\\div\\frac{27}{64}$</p>
  <p class="pl-4">$=\\frac{205}{48}\\div\\left(\\frac{26}{36}+\\frac{15}{36}\\right)\\times\\frac{64}{27}=\\frac{205}{48}\\times\\frac{36}{41}\\times\\frac{64}{27}=\\frac{80}{9}$</p>
  <p class="mt-2"><b>練習二</b>：</p>
  <p>① $\\frac{17}{23}\\times11\\frac{1}{2}\\div\\left(2\\frac{1}{5}+1\\frac{1}{5}\\right)=\\frac{17}{23}\\times\\frac{23}{2}\\div\\frac{17}{5}=\\frac{17}{2}\\times\\frac{5}{17}=\\frac{5}{2}$</p>
  <p>② $\\left(1+\\frac{1}{2}\\right)\\left(1+\\frac{1}{3}\\right)\\cdots\\left(1+\\frac{1}{100}\\right)=\\frac{3}{2}\\times\\frac{4}{3}\\times\\cdots\\times\\frac{101}{100}=\\frac{101}{2}$（中間分子分母逐項約掉）</p>

  <h3 class="font-semibold mt-4 mb-2">分數與小數的四則運算</h3>
  <p><b>講解三</b>：</p>
  <p>① $1\\frac{3}{4}\\div[3\\times(1.6+5\\div3)]\\times4$：$1.6+\\frac{5}{3}=\\frac{8}{5}+\\frac{5}{3}=\\frac{49}{15}$，$3\\times\\frac{49}{15}=\\frac{49}{5}$，原式 $=\\frac{7}{4}\\times\\frac{5}{49}\\times4=\\frac{5}{7}$</p>
  <p>② $0.5\\div\\left[\\left(\\frac{1}{3}+0.4\\right)\\times\\frac{3}{11}\\right]$：$\\frac{1}{3}+\\frac{2}{5}=\\frac{11}{15}$，$\\frac{11}{15}\\times\\frac{3}{11}=\\frac{1}{5}$，原式 $=\\frac{1}{2}\\div\\frac{1}{5}=\\frac{5}{2}$</p>
  <p class="mt-2"><b>練習三</b>：</p>
  <p>① $1\\frac{2}{3}\\div\\left[\\left(0.5-\\frac{1}{4}\\right)\\div\\frac{21}{44}\\times\\frac{7}{11}\\right]$：括號內 $\\frac{1}{4}\\times\\frac{44}{21}\\times\\frac{7}{11}=\\frac{1}{3}$，原式 $=\\frac{5}{3}\\div\\frac{1}{3}=5$</p>
  <p>② $14\\frac{1}{5}-\\left(3\\frac{1}{2}\\div\\frac{2}{3}+0.5\\right)$：$\\frac{7}{2}\\times\\frac{3}{2}=\\frac{21}{4}$，$\\frac{21}{4}+\\frac{1}{2}=\\frac{23}{4}$，原式 $=\\frac{71}{5}-\\frac{23}{4}=\\frac{284-115}{20}=\\frac{169}{20}=8\\frac{9}{20}$</p>

  <h3 class="font-semibold mt-4 mb-2">數的四則運算應用題</h3>
  <p><b>講解四</b>：一年 18 班人數大於 20 人且不滿 50 人；80 分以上佔 $\\frac{1}{4}$，70 幾分佔 $\\frac{1}{2}$，60 幾分佔 $\\frac{1}{5}$，求不及格人數。</p>
  <p class="pl-4">不及格佔 $1-\\left(\\frac{1}{4}+\\frac{1}{2}+\\frac{1}{5}\\right)=1-\\frac{19}{20}=\\frac{1}{20}$。設不及格 $x$ 人，$20\\times\\frac{1}{20}&lt;x<50\\times\\frac{1}{20}$，即 $1&lt;x<2.5$，$x=2$。（亦可由 4、2、5 的公倍數且在 20～50 之間得全班 40 人，$40\\times\\frac{1}{20}=2$）<br><b>答：2 人</b></p>
  <p class="mt-2"><b>練習五</b>：四人合資 10000 元，良宜出 $\\frac{2}{5}$，櫻怡是良宜的 $\\frac{3}{4}$，宇倫是櫻怡的 $\\frac{1}{3}$，其餘由育杰出。</p>
  <p class="pl-4">櫻怡 $=\\frac{2}{5}\\times\\frac{3}{4}=\\frac{3}{10}$，宇倫 $=\\frac{3}{10}\\times\\frac{1}{3}=\\frac{1}{10}$。育杰 $=10000\\times\\left[1-\\left(\\frac{2}{5}+\\frac{3}{10}+\\frac{1}{10}\\right)\\right]=10000\\times\\frac{1}{5}=2000$ 元。<br><b>答：2000 元</b></p>
</div>

<!-- ==================== 能力二 ==================== -->
<div class="${BC}">
  <h2 class="text-lg font-bold mb-2">能力二：指數記法與指數律</h2>
  <h3 class="font-semibold">一、指數記法</h3>
  <p>指數又名次方，指相同整數連乘的次數。$a$ 稱為<span class="cloze">底數</span>，$n$ 稱為<span class="cloze">指數</span>：</p>
  <p class="text-center">$$a^n=\\underbrace{a\\times a\\times a\\times\\cdots\\times a}_{n\\text{ 個}}$$</p>

  <h3 class="font-semibold mt-3">二、指數律</h3>
  <table class="w-full text-sm border-collapse my-2">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2">條件</th><th class="border p-2">律則</th></tr>
    <tr><td class="border p-2" rowspan="3">$a,b$ 為實數，$m,n$ 為整數</td><td class="border p-2"><span class="cloze">$a^m\\times a^n=a^{m+n}$</span>（同底相乘，指數相加）</td></tr>
    <tr><td class="border p-2"><span class="cloze">$(a^m)^n=a^{m\\times n}$</span>（次方的次方，指數相乘）</td></tr>
    <tr><td class="border p-2"><span class="cloze">$a^n\\times b^n=(a\\times b)^n$</span></td></tr>
    <tr><td class="border p-2" rowspan="2">$m>n$</td><td class="border p-2">$a>1\\Rightarrow a^m>a^n$</td></tr>
    <tr><td class="border p-2">$0&lt;a<1\\Rightarrow a^m&lt;a^n$</td></tr>
    <tr><td class="border p-2" rowspan="5">$a,b\\neq0$，$m>n>0$</td><td class="border p-2"><span class="cloze">$a^m\\div a^n=a^{m-n}$</span></td></tr>
    <tr><td class="border p-2">$a^n\\div a^m=\\frac{a^n}{a^m}=\\frac{1}{a^{m-n}}$</td></tr>
    <tr><td class="border p-2"><span class="cloze">$a^m\\div b^m=\\left(\\frac{a}{b}\\right)^m$</span></td></tr>
    <tr><td class="border p-2"><span class="cloze">$a^{-n}=\\frac{1}{a^n}$</span>（$a\\neq0$）</td></tr>
    <tr><td class="border p-2">$a^m\\div a^m=1$，又 $a^m\\div a^m=a^{m-m}=a^0$，故 <span class="cloze">$a^0=1\\ (a\\neq0)$</span></td></tr>
  </table>

  <h3 class="font-semibold mt-3">三、指數的奇、偶性質與底數正、負的關係</h3>
  <p>1. 偶次方：$2^2=2\\times2=4$，$(2)^2=4$，$-2^2=-2\\times2=-4$，$(-2)^2=(-2)\\times(-2)=4$</p>
  <p>2. 奇次方：$2^3=8$，$(2)^3=8$，$-2^3=-8$，$(-2)^3=(-2)\\times(-2)\\times(-2)=-8$</p>
  <div class="${TP} my-2">
    <span class="cloze">負數的偶次方為正，負數的奇次方為負</span>；$-2^2$ 是「$2^2$ 的相反數」，$(-2)^2$ 才是「$-2$ 的平方」。
  </div>
  <table class="w-full text-sm border-collapse my-2">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2">式子</th><th class="border p-2">$(-1)^2+(-1)^3+(-1)^4$</th><th class="border p-2">$(-1^2)+(-1^3)+(-1^4)$</th><th class="border p-2">$(-1)^2(-1)^3(-1)^4$</th><th class="border p-2">$(-1^2)(-1^3)(-1^4)$</th></tr>
    <tr><td class="border p-2">結果</td><td class="border p-2">$1+(-1)+1=1$</td><td class="border p-2">$(-1)+(-1)+(-1)=-3$</td><td class="border p-2">$1\\cdot(-1)\\cdot1=-1$</td><td class="border p-2">$(-1)(-1)(-1)=-1$</td></tr>
  </table>

  <h3 class="font-semibold mt-3">四、帶有指數之數的大小比較</h3>
  <ol class="list-decimal pl-5 space-y-1">
    <li>指數相同，<span class="cloze">底數愈大，該數值愈大</span>；反之亦同。</li>
    <li>底數相同（底數 &gt; 1），<span class="cloze">指數愈大，該數值愈大</span>；反之亦同。（底數介於 0 與 1 之間時相反）</li>
    <li>比較時，先把<b>指數</b>或<b>底數</b>化成相同，再進行比較。</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-semibold mb-2">指數律的運算（練習一）</h3>
  <p>① $(101-2\\times50)^{100}+(3\\times120)^0+\\left(\\frac{1}{4}-\\frac{3}{2}\\times\\frac{1}{6}\\right)^{50}=1^{100}+1+0^{50}=1+1+0=2$</p>
  <p>② $(15-22)^3\\div(9-16)^2-(3-4)^2\\times(3^2-4^2)=(-7)^3\\div(-7)^2-1\\times(-7)=-7+7=0$</p>
  <p>③ $456^2-455\\times457+458\\times459-457\\times460$<br>
  利用平方差：$455\\times457=456^2-1$；$458\\times459=458.5^2-0.5^2$；$457\\times460=458.5^2-1.5^2$<br>
  原式 $=456^2-(456^2-1)+(458.5^2-0.5^2)-(458.5^2-1.5^2)=1-0.25+2.25=3$</p>

  <h3 class="font-semibold mt-4 mb-2">指數律的比較大小</h3>
  <p><b>講解二</b>：</p>
  <p>① $2^{105},\\ 3^{70},\\ 5^{35}$：$2^{105}=(2^3)^{35}=8^{35}$，$3^{70}=(3^2)^{35}=9^{35}$，$5^{35}$。因 $5^{35}<8^{35}<9^{35}$，故 $5^{35}<2^{105}<3^{70}$。</p>
  <p>② $64^6,\\ (2^5)^6,\\ 8\\times32$：$64^6=(2^6)^6=2^{36}$，$(2^5)^6=2^{30}$，$8\\times32=2^3\\times2^5=2^8$。故 $64^6>(2^5)^6>8\\times32$。<small>（講義原題印為 $64^5$，但解答以 $(2^6)^6$ 計算，應為 $64^6$；若真為 $64^5=2^{30}$ 會與 $(2^5)^6$ 相等。）</small></p>
  <p>③ $(0.7)^3,(0.7)^5,(0.7)^7$：因 $0.7<1$，指數愈大值愈小，故 $(0.7)^3>(0.7)^5>(0.7)^7$。</p>
  <p class="mt-2"><b>練習二</b>：</p>
  <p>① $3^{42},7^{14},5^{28}$：$3^{42}=(3^3)^{14}=27^{14}$，$5^{28}=(5^2)^{14}=25^{14}$，$7^{14}$。$27^{14}>25^{14}>7^{14}$，故 $3^{42}>5^{28}>7^{14}$。<small>（講義解答誤把 $3^3$ 寫成 9，已更正。）</small></p>
  <p>② $49^{10},(7^5)^3,7\\times343$：$49^{10}=7^{20}$，$(7^5)^3=7^{15}$，$7\\times343=7^4$。故 $7\\times343<(7^5)^3<49^{10}$。</p>
  <p>③ $(0.2)^{-3},(0.2)^{-5},(0.2)^{-7}$：$0.2<1$ 故 $0.2^3>0.2^5>0.2^7$，取倒數大小反轉：$(0.2)^{-3}<(0.2)^{-5}<(0.2)^{-7}$。</p>
</div>

<!-- ==================== 能力三 ==================== -->
<div class="${BC}">
  <h2 class="text-lg font-bold mb-2">能力三：十進位制與科學記號</h2>
  <h3 class="font-semibold">一、十進位制</h3>
  <table class="w-full text-sm border-collapse my-2 text-center">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">名稱</th><td class="border p-1">兆</td><td class="border p-1">億</td><td class="border p-1">萬</td><td class="border p-1">千</td><td class="border p-1">百</td><td class="border p-1">十</td><td class="border p-1">個</td></tr>
    <tr><th class="border p-1">換算</th><td class="border p-1">$10^{12}$</td><td class="border p-1">$10^{8}$</td><td class="border p-1">$10^{4}$</td><td class="border p-1">$10^{3}$</td><td class="border p-1">$10^{2}$</td><td class="border p-1">$10^{1}$</td><td class="border p-1">$10^{0}=1$</td></tr>
  </table>
  <table class="w-full text-sm border-collapse my-2 text-center">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-1">名稱</th><td class="border p-1">十分</td><td class="border p-1">百分</td><td class="border p-1">千分</td><td class="border p-1">萬分</td><td class="border p-1">十萬分</td><td class="border p-1">百萬分</td><td class="border p-1">千萬分</td></tr>
    <tr><th class="border p-1">換算</th><td class="border p-1">$10^{-1}$</td><td class="border p-1">$10^{-2}$</td><td class="border p-1">$10^{-3}$</td><td class="border p-1">$10^{-4}$</td><td class="border p-1">$10^{-5}$</td><td class="border p-1">$10^{-6}$</td><td class="border p-1">$10^{-7}$</td></tr>
  </table>
  <p class="text-xs">（講義表中百萬分、千萬分標為 $10^{-7}$、$10^{-8}$，應為 $10^{-6}$、$10^{-7}$，已更正。）</p>
  <p>例①：123456789 中的「3」位於<span class="cloze">百萬位</span>，表示 3 個百萬（$3\\times10^6$）。</p>
  <p>例②：123.456789 中的「8」位於 $10^{-5}$ 位（十萬分位），表示 8 個十萬分之一。</p>

  <h3 class="font-semibold mt-3">二、科學記號</h3>
  <p>設 $n$ 為非零的數，其科學記號表示法：</p>
  <p class="text-center"><span class="cloze">$n=a\\times10^m\\ (1\\le|a|<10,\\ m\\in\\mathbb{Z})$</span></p>
  <table class="w-full text-sm border-collapse my-2">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2">$m$ 的情形</th><th class="border p-2">位數關係</th></tr>
    <tr><td class="border p-2">$m$ 為正整數</td><td class="border p-2">$n$ 的整數部分共有 <span class="cloze">$m+1$</span> 位</td></tr>
    <tr><td class="border p-2">$m=0$</td><td class="border p-2">$n$ 的整數部分只有一位</td></tr>
    <tr><td class="border p-2">$m$ 為負整數</td><td class="border p-2">小數點後到第一個不是 0 的數之間有 <span class="cloze">$|m+1|$</span> 個 0（即 $|m|-1$ 個）</td></tr>
  </table>
  <svg viewBox="0 0 420 70" class="w-full max-w-lg" role="img" aria-label="小數點移動示意">
    <text x="10" y="25" font-size="16" fill="currentColor">0.0000003 54</text>
    <path d="M 120 32 Q 80 60 36 32" fill="none" stroke="#f59e0b" stroke-width="2"/>
    <text x="150" y="25" font-size="14" fill="currentColor">→ 小數點右移 7 位 → 3.54 × 10⁻⁷</text>
    <text x="10" y="62" font-size="12" fill="currentColor">小數點右移 7 位 ⇒ 指數為 −7</text>
  </svg>

  <h3 class="font-semibold mt-3">講解一與練習一（十進位制與科學記號）</h3>
  <p>① $2\\text{萬}\\times3\\text{萬}\\times4\\text{萬}=a\\text{萬}$：$=(2\\times3\\times4\\ \\text{萬萬})\\text{萬}=24\\text{億萬}$，故 $a=24\\text{億}$。</p>
  <p>② $999\\times189=(1000-1)\\times189=189000-189=188811$；因 $189000=1.89\\times10^5$ 為六位數，故 $999\\times189$ 也是六位數。</p>
  <p>③ 十兆 $=1\\times10^{13}$，十萬 $=1\\times10^5$：$10^{13}-10^5=10^5(10^8-1)=99999999\\times10^5=9.9999999\\times10^{12}$</p>
  <p class="mt-2"><b>練習一</b>：</p>
  <p>① 32.43 的十位「3」是 30，百分位「3」是 0.03，$\\frac{30}{0.03}=\\frac{3\\times10^1}{3\\times10^{-2}}=10^3=1000$ 倍。</p>
  <p>② $24130=2\\times10^4+4\\times10^3+1\\times10^2+3\\times10^1$，對照 $1\\times10^a+2\\times10^b+3\\times10^c+4\\times10^d$ 得 $a=2,b=4,c=1,d=3$，$a+b+c+d=10$。</p>
  <p>③ $2^{1999}\\times5^{1989}=2^{10}\\times(2\\times5)^{1989}=1024\\times10^{1989}=1.024\\times10^{1992}$，共 <b>1993</b> 位數。</p>

  <h3 class="font-semibold mt-4">科學記號的四則運算</h3>
  <p><b>講解二</b>：$A=3.5\\times10^{15},\\ B=2.1\\times10^{14}$</p>
  <p>① $6A\\pm3B=21\\times10^{15}\\pm6.3\\times10^{14}=(210\\pm6.3)\\times10^{14}$：和 $=216.3\\times10^{14}=2.163\\times10^{16}$；差 $=203.7\\times10^{14}=2.037\\times10^{16}$</p>
  <p>② $4A\\times3B=(14\\times10^{15})\\times(6.3\\times10^{14})=88.2\\times10^{29}=8.82\\times10^{30}$</p>
  <p class="mt-2"><b>練習二</b>：$A=1.23\\times10^{12},\\ B=1.599\\times10^{10}$</p>
  <p>① $\\frac{1}{3}A-\\frac{1}{6}B=0.41\\times10^{12}-0.2665\\times10^{10}=(41-0.2665)\\times10^{10}=40.7335\\times10^{10}=4.07335\\times10^{11}$</p>
  <p>② $13A\\div B=\\frac{15.99\\times10^{12}}{1.599\\times10^{10}}=10\\times10^2=1\\times10^3$</p>
  <div class="${TP} my-2">加減要先把<span class="cloze">次方化成相同</span>再運算；乘除時係數相乘除、指數用指數律，最後調整成 $1\\le|a|<10$。</div>

  <h3 class="font-semibold mt-4">科學記號的應用</h3>
  <p><b>講解三</b>：$50\\times5240000=262000000=2.62\\times10^8$（元）。</p>
  <p><b>練習三</b>：光年 $=3\\times10^8\\times60\\times60\\times24\\times365=9.4608\\times10^{15}$ 公尺；70000 光年 $=9.4608\\times10^{15}\\times7\\times10^4=6.62256\\times10^{20}$ 公尺 $=6.62256\\times10^{17}$ 公里。<small>（講義算式誤寫 50000，應為 70000。）</small></p>
</div>

<!-- ==================== 能力四 ==================== -->
<div class="${BC}">
  <h2 class="text-lg font-bold mb-2">能力四：近似值與誤差</h2>
  <h3 class="font-semibold">一、近似值與實際值</h3>
  <p>在不可能或不必要作真正準確的描述時，用一個「很接近實際量」的數值表示，稱為<span class="cloze">近似值</span>；原本真正的數量稱為<span class="cloze">實際值</span>。</p>
  <ul class="list-disc pl-5 space-y-1">
    <li>凡經過儀器（尺、秤等）測量所得的數量稱為<b>近似值</b>。</li>
    <li>凡可直接以肉眼數出來的數量稱為<b>實際值</b>。</li>
  </ul>
  <p class="mt-2"><b>近似值的讀取</b>：就指定位數或單位的<span class="cloze">下一位數</span>，依四捨五入法讀取。</p>
  <p><b>由近似值求實際值範圍</b>：（1）找出最小測量單位 $U$；（2）</p>
  <p class="text-center"><span class="cloze">$A-\\frac{1}{2}U\\le R\\lt A+\\frac{1}{2}U$</span>（$A$ 為近似值，$R$ 為實際值）</p>
  <svg viewBox="0 0 400 90" class="w-full max-w-md" role="img" aria-label="實際值範圍數線">
    <line x1="20" y1="40" x2="380" y2="40" stroke="currentColor" stroke-width="2"/>
    <line x1="80" y1="40" x2="320" y2="40" stroke="#f59e0b" stroke-width="6"/>
    <circle cx="80" cy="40" r="6" fill="currentColor"/>
    <circle cx="320" cy="40" r="6" fill="#ffffff" stroke="currentColor" stroke-width="2"/>
    <line x1="200" y1="32" x2="200" y2="48" stroke="currentColor" stroke-width="2"/>
    <text x="80" y="68" text-anchor="middle" font-size="12" fill="currentColor">147.5（含）</text>
    <text x="200" y="68" text-anchor="middle" font-size="12" fill="currentColor">150（近似值）</text>
    <text x="320" y="68" text-anchor="middle" font-size="12" fill="currentColor">152.5（不含）</text>
    <text x="200" y="20" text-anchor="middle" font-size="12" fill="currentColor">U = 5 時：147.5 ≤ R &lt; 152.5</text>
  </svg>

  <h3 class="font-semibold mt-3">二、誤差</h3>
  <p>近似值與實際值差的絕對值，稱為<span class="cloze">誤差</span>：$E=|A-R|$。</p>
  <ul class="list-disc pl-5 space-y-1">
    <li><b>絕對誤差</b>：$a\\ (\\text{單位})\\pm b\\ (\\text{單位})$，例：$300\\text{ g}\\pm3\\text{ g}$。</li>
    <li><b>相對誤差</b>：$a\\ (\\text{單位})\\pm c\\%$，例：$800\\text{ cm}\\pm2.5\\%$。</li>
    <li><b>互換</b>：<span class="cloze">$a\\pm b\\Rightarrow a\\pm\\left(\\frac{b}{a}\\times100\\right)\\%$</span>；<span class="cloze">$a\\pm c\\%\\Rightarrow a\\pm(a\\times c\\%)$</span>。</li>
  </ul>
  <p>例：$300\\text{ g}\\pm3\\text{ g}\\Rightarrow300\\text{ g}\\pm\\frac{3}{300}\\times100\\%=300\\text{ g}\\pm1\\%$；$800\\text{ cm}\\pm2.5\\%\\Rightarrow800\\text{ cm}\\pm(800\\times2.5\\%)=800\\text{ cm}\\pm20\\text{ cm}$。</p>
  <p class="text-xs">（講義此處寫 $\\pm200$ cm 有誤，$800\\times2.5\\%=20$。）</p>

  <h3 class="font-semibold mt-3">講解與練習</h3>
  <p><b>講解一</b>：特別直尺最小單位是 5 公分，量得 30 單位：測量值 $=5\\times30=150$ 公分；範圍 $150-\\frac{5}{2}\\le R<150+\\frac{5}{2}$，即 $147.5\\le R<152.5$（公分）。</p>
  <p><b>練習一</b>：以一百人為單位：全校 $5000-50\\le R<5000+50$，即 $4950\\le R<5050$（人）；第一志願 $250-50\\le R<250+50$，即 $200\\le R<300$，人數為整數，最多 299 人，最少 200 人。</p>
  <p><b>講解二</b>：$\\frac{9}{17}=0.529411\\ldots\\approx0.53$；誤差 $E=\\left|0.53-\\frac{9}{17}\\right|=\\left|\\frac{901-900}{1700}\\right|=\\frac{1}{1700}$。</p>
  <p><b>練習二</b>：$\\frac{17}{7}=2.428571\\ldots$，$a=2.4,\\ b=2.43,\\ c=2.429$，大小 $b>c>a$。誤差：$E_a=\\frac{1}{35},\\ E_b=\\frac{1}{700},\\ E_c=\\frac{3}{7000}$，$E_c$ 最小，故 $c$ 最接近 $\\frac{17}{7}$（所取位數愈多愈接近實際值）。<small>（講義題幹寫 $\\frac{9}{7}$，依解答應為 $\\frac{17}{7}$。）</small></p>
  <p><b>講解三</b>：① $50\\text{ ml}\\pm25\\%=50\\pm12.5$，最多不超過 62.5 ml，最少不低於 37.5 ml。② $500\\text{ g}\\pm15\\text{ g}=500\\text{ g}\\pm\\frac{15}{500}\\times100\\%=500\\text{ g}\\pm3\\%$。</p>
  <p><b>練習三</b>：① 黑橋樑 $\\frac{30}{1500}=2\\%$；黑坑道 $\\frac{30}{1300}\\approx2.3\\%$，故黑橋樑的相對誤差百分比較小。② 渴口可樂 $300\\pm10$ ml；百是可樂 $300\\text{ ml}\\pm5\\%=300\\pm15$ ml，故<b>百是可樂</b>誤差較大。</p>
</div>
`,

  /* ===================== 易錯提醒 ===================== */
  traps: `
<ul class="space-y-2 list-none p-0">
  <li class="${TP}">⚠️ <b>分數大小口訣別背反</b>：分子相同時，分母愈大，分數愈<b>小</b>（$\\frac{2}{3}>\\frac{2}{5}$）；分母相同時，分子愈大，分數愈大。講義原口訣與例題寫反，請以正確版本為準。</li>
  <li class="${TP}">⚠️ <b>倒數與相反數</b>：不為 0 的數，其「倒數 × 相反數」必為 $-1$；倒數的符號與原數相同（$-\\frac{2}{3}$ 的倒數是 $-\\frac{3}{2}$）。</li>
  <li class="${TP}">⚠️ <b>交換律、結合律只限加法與乘法</b>：減法、除法不能隨意交換（$2-3\\neq3-2$、$6\\div3\\neq3\\div6$）。</li>
  <li class="${TP}">⚠️ <b>除法分配律只對「被除數」成立</b>：$(a\\pm b)\\div c=a\\div c\\pm b\\div c$，但 $c\\div(a\\pm b)\\neq c\\div a\\pm c\\div b$。</li>
  <li class="${TP}">⚠️ <b>負分數比大小</b>：先比絕對值，再把大小顛倒（$-\\frac{1}{2}>-\\frac{2}{3}$）。</li>
  <li class="${TP}">⚠️ <b>帶分數的乘除</b>一定先化成假分數；加減才可以整數、分數分開算。$7\\frac{1}{3}\\div1\\frac{2}{5}$ 是 $\\left(7+\\frac{1}{3}\\right)\\div\\left(1+\\frac{2}{5}\\right)$，不是 $7\\times\\frac{1}{3}\\div\\ldots$。</li>
  <li class="${TP}">⚠️ <b>有限小數 vs 無限小數</b>：先把分數化成最簡分數，再看分母——只含質因數 2、5 才是有限小數；$\\pi$、$\\sqrt{2}$ 是不循環無限小數（無理數），不是分數。</li>
  <li class="${TP}">⚠️ <b>運算順序</b>：括號 → 次方 → 乘除（由左至右）→ 加減。$-4^2=-16$，但 $(-4)^2=16$；$-3^4$ 與 $(-3)^4$ 不同。</li>
  <li class="${TP}">⚠️ <b>負數的次方</b>：負數的偶次方為正、奇次方為負；「$-3\\times3\\times3\\times3$」是 $-3^4$，不是 $(-3)^4$。</li>
  <li class="${TP}">⚠️ <b>零次方與負指數</b>：$a^0=1$ 的前提是 $a\\neq0$；$a^{-n}=\\frac{1}{a^n}$，負指數不代表結果是負數。</li>
  <li class="${TP}">⚠️ <b>7 個 7 相加 ≠ 7 個 7 相乘</b>：相加是 $7\\times7=7^2$，相乘才是 $7^7$。另外 $(a+b)^2\\neq a^2+b^2$，$a^m+a^n\\neq a^{m+n}$。</li>
  <li class="${TP}">⚠️ <b>指數比大小</b>：底數介於 0 與 1 之間時，指數愈大值愈小；比較 $a^m$ 與 $b^n$ 時，先把「指數」或「底數」化成相同。注意 $3^3=27$，不是 9（$3^{42}=27^{14}$）。</li>
  <li class="${TP}">⚠️ <b>科學記號的 $a$ 要符合 $1\\le|a|<10$</b>：$88.2\\times10^{29}$ 必須改寫成 $8.82\\times10^{30}$；$0.41\\times10^{12}$ 要改成 $4.1\\times10^{11}$。</li>
  <li class="${TP}">⚠️ <b>科學記號加減</b>要先把次方化成一樣再合併係數；乘除則係數相乘除、指數相加減。</li>
  <li class="${TP}">⚠️ <b>位數判斷</b>：$a\\times10^m$（$m\\ge0$）有 $m+1$ 位整數；$a\\times10^{-m}$ 在小數點後、第一個非 0 數字前有 $m-1$ 個 0（例：$3.54\\times10^{-7}$ 有 6 個 0）。</li>
  <li class="${TP}">⚠️ <b>十進位制單位</b>：百萬分是 $10^{-6}$、千萬分是 $10^{-7}$；$123456789$ 的「3」是 3 個百萬，不是 5 個。</li>
  <li class="${TP}">⚠️ <b>近似值範圍是「左閉右開」</b>：$A-\\frac{1}{2}U\\le R&lt;A+\\frac{1}{2}U$，右端點不含；$U$ 是<b>最小測量單位</b>，不是近似值本身。人數等整數要取整數最大、最小值（如 $200\\le R<300$ → 最多 299 人）。</li>
  <li class="${TP}">⚠️ <b>四捨五入與無條件捨去不同</b>：題目指定「完全捨去法」時，先各自捨去到指定位數再相加（34508765→34500000，12445033→12440000）。</li>
  <li class="${TP}">⚠️ <b>誤差比較</b>：比較相對誤差要用<b>百分比</b>（先把 $a\\pm b$ 換成 $\\frac{b}{a}\\times100\\%$）；比較絕對誤差則看 $\\pm$ 後的數值大小，且要看清「分母是哪一個 $a$」（$\\frac{30}{1300}$ 不是 $\\frac{30}{1500}$）。</li>
  <li class="${TP}">⚠️ <b>應用題的人數要是整數</b>：由分數條件找公倍數並配合範圍（如 4、2、5 的公倍數在 20～50 之間 → 40 人）。</li>
  <li class="${TP}">⚠️ <b>講義勘誤整理</b>：① 口訣與例題 $\\frac{2}{3}$ 與 $\\frac{2}{5}$ 比較；② 練習二 $3^{42}=27^{14}$；③ 講解二 ② 題為 $64^6$；④ 十進位制 $10^{-6},10^{-7}$ 與「3 個百萬」；⑤ 相對誤差 $800\\times2.5\\%=20$；⑥ 練習三 ② 的 1300 g 應標為 $1300\\text{ g}\\pm2.3\\%$；⑦ 70000 光年；⑧ 十分鐘練習 (能力三) 第 2 題與 (能力二) 第 2 題的原式與答案需配合校正（詳見各題詳解）。</li>
</ul>
`,

  /* ===================== 互動實驗室 ===================== */
  lab: `
<div class="${BC}">
  <h3 class="font-bold mb-2">🧮 實驗室一：分數四則計算機（含通分、約分、化小數）</h3>
  <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 items-end">
    <div><label class="text-sm">第一個分數：分子</label><input id="m3-a" type="number" step="1" value="3" class="${IN}"><label class="text-sm">分母</label><input id="m3-b" type="number" step="1" value="4" class="${IN}"></div>
    <div><label class="text-sm">運算</label>
      <select id="m3-op" class="${IN}">
        <option value="+">＋ 加</option><option value="-">－ 減</option><option value="*">× 乘</option><option value="/">÷ 除</option>
      </select></div>
    <div><label class="text-sm">第二個分數：分子</label><input id="m3-c" type="number" step="1" value="7" class="${IN}"><label class="text-sm">分母</label><input id="m3-d" type="number" step="1" value="6" class="${IN}"></div>
  </div>
  <div id="m3-fout" class="mt-3 text-sm leading-7 p-3 rounded bg-slate-50 dark:bg-slate-900"></div>
</div>

<div class="${BC}">
  <h3 class="font-bold mb-2">🔬 實驗室二：科學記號、位數與近似值範圍</h3>

  <p class="font-semibold text-sm mb-1">A. 一般數 → 科學記號</p>
  <input id="m3-sn" type="text" value="0.00000354" class="${IN}" placeholder="輸入數字，例如 52000000 或 0.00036">
  <div id="m3-sout" class="mt-2 text-sm leading-7 p-3 rounded bg-slate-50 dark:bg-slate-900"></div>

  <p class="font-semibold text-sm mt-4 mb-1">B. 科學記號 → 一般數</p>
  <div class="grid grid-cols-2 gap-2">
    <div><label class="text-sm">係數 a</label><input id="m3-ra" type="text" value="3.54" class="${IN}"></div>
    <div><label class="text-sm">指數 m（整數）</label><input id="m3-rm" type="number" step="1" value="-4" class="${IN}"></div>
  </div>
  <div id="m3-rout" class="mt-2 text-sm leading-7 p-3 rounded bg-slate-50 dark:bg-slate-900"></div>

  <p class="font-semibold text-sm mt-4 mb-1">C. 近似值 → 實際值範圍（$A-\\frac{1}{2}U\\le R&lt;A+\\frac{1}{2}U$）</p>
  <div class="grid grid-cols-2 gap-2">
    <div><label class="text-sm">近似值 A</label><input id="m3-ap" type="number" step="any" value="150" class="${IN}"></div>
    <div><label class="text-sm">最小測量單位 U</label><input id="m3-au" type="number" step="any" value="5" class="${IN}"></div>
  </div>
  <div id="m3-aout" class="mt-2 text-sm leading-7 p-3 rounded bg-slate-50 dark:bg-slate-900"></div>

  <p class="font-semibold text-sm mt-4 mb-1">D. 絕對誤差 ⇄ 相對誤差</p>
  <div class="grid grid-cols-3 gap-2">
    <div><label class="text-sm">a（標示值）</label><input id="m3-ea" type="number" step="any" value="500" class="${IN}"></div>
    <div><label class="text-sm">絕對誤差 b</label><input id="m3-eb" type="number" step="any" value="15" class="${IN}"></div>
    <div><label class="text-sm">相對誤差 c（%）</label><input id="m3-ec" type="number" step="any" value="5" class="${IN}"></div>
  </div>
  <div id="m3-eout" class="mt-2 text-sm leading-7 p-3 rounded bg-slate-50 dark:bg-slate-900"></div>
</div>
`,

  labInit(root) {
    const $ = (s) => root.querySelector(s);
    const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
    const clean = (x) => String(parseFloat(Number(x).toPrecision(12)));

    function runFrac() {
      const out = $('#m3-fout');
      const a = Number($('#m3-a').value), b = Number($('#m3-b').value);
      const c = Number($('#m3-c').value), d = Number($('#m3-d').value);
      const op = $('#m3-op').value;
      if (![a, b, c, d].every(Number.isInteger)) { out.textContent = '請輸入整數的分子與分母。'; return; }
      if (b === 0 || d === 0) { out.textContent = '分母不可為 0。'; return; }
      let n, m, steps = '';
      if (op === '+' || op === '-') {
        const l = Math.abs(b * d) / gcd(b, d);
        const x = a * (l / b), y = c * (l / d);
        n = op === '+' ? x + y : x - y; m = l;
        steps = '通分：分母取 ' + b + ' 與 ' + d + ' 的最小公倍數 ' + l + '，得 ' + x + '/' + l + ' ' + (op === '+' ? '＋' : '－') + ' ' + y + '/' + l + ' = ' + n + '/' + l;
      } else if (op === '*') {
        n = a * c; m = b * d;
        steps = '分子相乘、分母相乘：(' + a + '×' + c + ')/(' + b + '×' + d + ') = ' + n + '/' + m;
      } else {
        if (c === 0) { out.textContent = '除數不可為 0。'; return; }
        n = a * d; m = b * c;
        steps = '除以分數＝乘以倒數：' + a + '/' + b + ' × ' + d + '/' + c + ' = ' + n + '/' + m;
      }
      if (m < 0) { n = -n; m = -m; }
      const g = gcd(n, m) || 1;
      const sn = n / g, sm = m / g;
      let mixed = '';
      if (sm > 1 && Math.abs(sn) > sm) {
        const whole = Math.trunc(Math.abs(sn) / sm), rem = Math.abs(sn) % sm;
        mixed = (sn < 0 ? '−' : '') + whole + (rem ? ' ' + rem + '/' + sm : '');
      }
      let t = sm; while (t % 2 === 0) t /= 2; while (t % 5 === 0) t /= 5;
      const finite = (t === 1);
      const val = sn / sm;
      out.innerHTML =
        '<div>' + steps + '</div>' +
        '<div>約分：最大公因數 ' + g + '，最簡分數 = <b>' + sn + (sm === 1 ? '' : '/' + sm) + '</b></div>' +
        (mixed ? '<div>帶分數：<b>' + mixed + '</b></div>' : '') +
        '<div>小數：<b>' + (finite ? clean(val) : '≈ ' + val.toPrecision(8)) + '</b>（' + (finite ? '有限小數：最簡分母只含 2、5' : '無限循環小數：分母含 2、5 以外的質因數') + '）</div>';
    }

    function expand(aStr, m) {
      let neg = aStr.charAt(0) === '-';
      if (neg || aStr.charAt(0) === '+') aStr = aStr.slice(1);
      const parts = aStr.split('.');
      const ip = parts[0] || '0', fp = parts[1] || '';
      const digits = ip + fp;
      const pt = ip.length + m;
      let s;
      if (pt <= 0) s = '0.' + '0'.repeat(-pt) + digits;
      else if (pt >= digits.length) s = digits + '0'.repeat(pt - digits.length);
      else s = digits.slice(0, pt) + '.' + digits.slice(pt);
      s = s.replace(/^0+(?=\d)/, '');
      if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
      return (neg ? '-' : '') + s;
    }

    function runSci() {
      const out = $('#m3-sout');
      const x = Number($('#m3-sn').value.trim());
      if (!isFinite(x) || x === 0 || $('#m3-sn').value.trim() === '') { out.textContent = '請輸入非零的數字。'; return; }
      const e = x.toExponential().split('e');
      const m = parseInt(e[1], 10);
      let info;
      if (m > 0) info = '指數為正：整數部分共 <b>' + (m + 1) + '</b> 位數（m + 1）。';
      else if (m === 0) info = '指數為 0：整數部分只有 1 位。';
      else info = '指數為負：小數點後到第一個不是 0 的數之間有 <b>' + (-m - 1) + '</b> 個 0（|m + 1|）。';
      out.innerHTML = '科學記號：<b>' + e[0] + ' × 10<sup>' + m + '</sup></b>（係數 1 ≤ |a| &lt; 10）<br>' + info;
    }

    function runRev() {
      const out = $('#m3-rout');
      const a = $('#m3-ra').value.trim();
      const m = Number($('#m3-rm').value);
      if (!/^[+-]?\d+(\.\d+)?$/.test(a) || !Number.isInteger(m)) { out.textContent = '請輸入數字係數 a 與整數指數 m。'; return; }
      const v = Math.abs(Number(a));
      const warn = (v >= 1 && v < 10) ? '' : '（提醒：科學記號要求 1 ≤ |a| &lt; 10）';
      out.innerHTML = a + ' × 10<sup>' + m + '</sup> = <b>' + expand(a, m) + '</b> ' + warn;
    }

    function runApprox() {
      const out = $('#m3-aout');
      const A = Number($('#m3-ap').value), U = Number($('#m3-au').value);
      if (!isFinite(A) || !isFinite(U) || U <= 0) { out.textContent = '請輸入近似值 A 與大於 0 的最小單位 U。'; return; }
      out.innerHTML = clean(A - U / 2) + ' ≤ R &lt; ' + clean(A + U / 2) + '（左閉右開）';
    }

    function runErr() {
      const out = $('#m3-eout');
      const a = Number($('#m3-ea').value), b = Number($('#m3-eb').value), c = Number($('#m3-ec').value);
      if (!isFinite(a) || a === 0) { out.textContent = '標示值 a 不可為 0。'; return; }
      const parts = [];
      if (isFinite(b)) parts.push(a + ' ± ' + b + ' ⇒ ' + a + ' ± <b>' + clean(Math.abs(b / a) * 100) + '%</b>');
      if (isFinite(c)) parts.push(a + ' ± ' + c + '% ⇒ ' + a + ' ± <b>' + clean(Math.abs(a * c / 100)) + '</b>（範圍 ' + clean(a - Math.abs(a * c / 100)) + ' ~ ' + clean(a + Math.abs(a * c / 100)) + '）');
      out.innerHTML = parts.join('<br>');
    }

    function runAll() { runFrac(); runSci(); runRev(); runApprox(); runErr(); }
    root.querySelectorAll('input,select').forEach(function (el) {
      el.addEventListener('input', runAll);
      el.addEventListener('change', runAll);
    });
    runAll();
  },

  /* ===================== 題庫 ===================== */
  questions: [
    /* ---------- 十分鐘即時練習：能力一 ---------- */
    {
      id: 'math3-1', src: '十分鐘即時練習（能力一）',
      q: `台灣高鐵每天早上 5：30 從台北車站發第一班車，已知早上 7：00～9：00 的時段，每 6 分鐘就發一班車，其他時段每 10 分鐘發一班車。請問台灣高鐵於 7：34～9：34 共發了幾班車呢？`,
      img: '',
      opts: ['16', '18', '20', '22'],
      ans: 1,
      exp: `<b>解：</b>5:30 起每 10 分鐘一班，到 7:00 都是整點的 0、10、20…（7:00 整發車）。7:00～9:00 每 6 分鐘一班：7:00、7:06、…<br>
7:34 之後第一班為 7:36（$=7{:}00+6\\times6$），到 9:00（$=7{:}00+20\\times6$）共 $\\frac{9{:}00-7{:}36}{6}+1=\\frac{84}{6}+1=15$ 班。<br>
9:00 之後恢復每 10 分鐘一班：9:10、9:20、9:30，共 3 班（9:40 已超過 9:34）。<br>
合計 $15+3=18$ 班，選 (B)。`
    },
    {
      id: 'math3-2', src: '十分鐘即時練習（能力一）',
      q: `$\\frac{1}{4}+7\\frac{1}{2}\\times\\frac{3}{5}=?$`,
      img: '',
      opts: ['$\\frac{19}{8}$', '$\\frac{19}{4}$', '$\\frac{19}{16}$', '$\\frac{19}{2}$'],
      ans: 1,
      exp: `先乘後加。$7\\frac{1}{2}=\\frac{15}{2}$，$\\frac{15}{2}\\times\\frac{3}{5}=\\frac{9}{2}$。<br>
原式 $=\\frac{1}{4}+\\frac{9}{2}=\\frac{1}{4}+\\frac{18}{4}=\\frac{19}{4}$，選 (B)。`
    },
    {
      id: 'math3-3', src: '十分鐘即時練習（能力一）',
      q: `已知牛仔褲的成本為每件 400 元，且店家依成本加三成作為定價。若褲架上標示售價為定價的 20%OFF，則每件物品可賺多少元？`,
      img: '',
      opts: ['16 元', '18 元', '20 元', '24 元'],
      ans: 0,
      exp: `定價 $=400\\times(1+0.3)=520$ 元。<br>
20%OFF 即打八折，售價 $=520\\times0.8=416$ 元。<br>
獲利 $=416-400=16$ 元，選 (A)。`
    },
    {
      id: 'math3-4', src: '十分鐘即時練習（能力一）',
      q: `育安從家裡到學校的上學途中，走了全程的 $\\frac{1}{3}$ 到達育平蛋糕店，又走了剩餘路程的 $\\frac{1}{3}$ 到達小華文具店。問文具店到學校的路程為全程的幾分之幾？`,
      img: '',
      opts: ['$\\frac{8}{9}$', '$\\frac{6}{9}$', '$\\frac{4}{9}$', '$\\frac{2}{9}$'],
      ans: 2,
      exp: `走完第一段後剩 $1-\\frac{1}{3}=\\frac{2}{3}$。<br>
再走剩餘的 $\\frac{1}{3}$：$\\frac{2}{3}\\times\\frac{1}{3}=\\frac{2}{9}$，所以還剩 $\\frac{2}{3}-\\frac{2}{9}=\\frac{4}{9}$（也就是 $\\frac{2}{3}\\times\\frac{2}{3}$）。選 (C)。`
    },
    {
      id: 'math3-5', src: '十分鐘即時練習（能力一）',
      q: `若 $2\\frac{2}{9}+3\\frac{5}{6}+4\\frac{7}{12}$ 的值可化為最簡分數 $\\frac{n}{m}$，下列敘述何者正確？`,
      img: '',
      opts: ['$m$、$n$ 均為質數', '$m+n$ 為質數', '$m+n$ 為 3 的倍數', '$m+n$ 為 5 的倍數'],
      ans: 1,
      exp: `整數部分 $2+3+4=9$。分數部分通分（最小公倍數 36）：$\\frac{2}{9}+\\frac{5}{6}+\\frac{7}{12}=\\frac{8+30+21}{36}=\\frac{59}{36}$。<br>
總和 $=9+\\frac{59}{36}=\\frac{383}{36}$，已互質，所以 $m=36,\\ n=383$。<br>
(A) 36 不是質數 ✗；(B) $m+n=419$，不被 2、3、5、7、11、13、17、19 整除，為質數 ✓；(C) $4+1+9=14$ 不是 3 的倍數 ✗；(D) 個位為 9，不是 5 的倍數 ✗。選 (B)。`
    },

    /* ---------- 十分鐘即時練習：能力二 ---------- */
    {
      id: 'math3-6', src: '十分鐘即時練習（能力二）',
      q: `試比較 $a=(-0.5)^2$，$b=(-0.5^3)$，$c=(-0.5^4)$，$d=(-0.5)^5$ 的大小為何？`,
      img: '',
      opts: ['$a>b>c>d$', '$c>a>b>d$', '$a>d>c>b$', '$a>c>d>b$'],
      ans: 2,
      exp: `逐一計算：$a=(-0.5)^2=0.25$；$b=-(0.5^3)=-0.125$；$c=-(0.5^4)=-0.0625$；$d=(-0.5)^5=-0.03125$。<br>
正數最大，負數比絕對值：$|d|<|c|<|b|$，所以 $d>c>b$。<br>
故 $a>d>c>b$，選 (C)。`
    },
    {
      id: 'math3-7', src: '十分鐘即時練習（能力二）',
      q: `試計算 $\\left(-4^2-(-3)^2\\right)\\div\\left[\\left(\\frac{1}{3}\\right)^2-\\left(\\frac{1}{2}\\right)^2\\times6\\right]$ 之值為何？`,
      img: '',
      opts: ['$-9\\frac{18}{13}$', '$18$', '$9\\frac{18}{13}$', '$-18$'],
      ans: 1,
      exp: `被除數：$-4^2-(-3)^2=-16-9=-25$。<br>
除數：$\\frac{1}{9}-\\frac{1}{4}\\times6=\\frac{1}{9}-\\frac{3}{2}=\\frac{2-27}{18}=-\\frac{25}{18}$。<br>
原式 $=-25\\div\\left(-\\frac{25}{18}\\right)=-25\\times\\left(-\\frac{18}{25}\\right)=18$，選 (B)。<br>
<small>（講義題目的外括號在排版中遺失，依標準答案 18，應理解為「$-4^2-(-3)^2$」整體作為被除數。若不加括號，依運算順序先除後減，結果為 $-\\frac{238}{25}$，不在選項中。）</small>`
    },
    {
      id: 'math3-8', src: '十分鐘即時練習（能力二）',
      q: `若有一式為 $-3\\times3\\times3\\times3$，可簡記為下列哪一數呢？`,
      img: '',
      opts: ['$(-3)^4$', '$-3^4$', '$(-3)^3$', '$-3^3$'],
      ans: 1,
      exp: `$-3\\times3\\times3\\times3$ 是「負號」乘上四個 3，也就是 $-(3\\times3\\times3\\times3)=-3^4=-81$。<br>
$(-3)^4=(-3)(-3)(-3)(-3)=81$ 是四個 $-3$ 相乘，不同。選 (B)。`
    },
    {
      id: 'math3-9', src: '十分鐘即時練習（能力二）',
      q: `下列敘述何者錯誤？`,
      img: '',
      opts: ['7 個 7 相加等於 $7^2$', '$(7+3)^2-(7-3)^2=7^2$', '7 個 7 相乘等於 $7^7$', '$100^2-99^2=2\\times99+1$'],
      ans: 1,
      exp: `(A) $7+7+\\cdots+7$（7 個）$=7\\times7=7^2$ ✓。<br>
(B) $(7+3)^2-(7-3)^2=100-16=84$，而 $7^2=49$ ✗（錯誤）。<br>
(C) 7 個 7 相乘為 $7^7$ ✓。<br>
(D) $100^2-99^2=(100-99)(100+99)=199=2\\times99+1$ ✓。<br>
選 (B)。`
    },
    {
      id: 'math3-10', src: '十分鐘即時練習（能力二）',
      q: `下列哪一個式子其值與 $(-2)^3$ 相等？`,
      img: '',
      opts: ['$(-2)\\times(-3)$', '$-(2\\times2\\times2)$', '$(-2)+(-2)+(-2)$', '$(-2)\\times3$'],
      ans: 1,
      exp: `$(-2)^3=(-2)(-2)(-2)=-8$。<br>
(A) $(-2)(-3)=6$；(B) $-(2\\times2\\times2)=-8$ ✓；(C) $(-2)\\times3=-6$（三個 $-2$ 相加）；(D) $-6$。<br>
注意：連加是乘法，連乘才是次方。選 (B)。`
    },

    /* ---------- 十分鐘即時練習：能力三 ---------- */
    {
      id: 'math3-11', src: '十分鐘即時練習（能力三）',
      q: `計算 $3.52\\times10^{-4}-7.12\\times10^{-5}+5.12\\times10^{-3}=?$`,
      img: '',
      opts: ['$4.5008\\times10^{-3}$', '$4.5008\\times10^{-4}$', '$54.008\\times10^{-4}$', '$5.4008\\times10^{-3}$'],
      ans: 3,
      exp: `把次方化成相同（皆化成 $10^{-3}$）：<br>
$3.52\\times10^{-4}=0.352\\times10^{-3}$，$7.12\\times10^{-5}=0.0712\\times10^{-3}$。<br>
原式 $=(0.352-0.0712+5.12)\\times10^{-3}=5.4008\\times10^{-3}$。選 (D)。<br>
（選項 (C) 的係數不在 1～10 之間，不是科學記號。）`
    },
    {
      id: 'math3-12', src: '十分鐘即時練習（能力三）',
      q: `計算 $0.000025\\times10^{11}\\times64+0.95\\div(5\\times10^{-8})=?$`,
      img: '',
      opts: ['$3.5\\times10^{7}$', '$3.5\\times10^{-7}$', '$3\\times10^{7}$', '$3\\times10^{8}$'],
      ans: 0,
      exp: `講義解法：$0.000025=25\\times10^{-6}$，$25\\times64=1600=16\\times10^2$。<br>
第二項：$\\frac{0.95}{5\\times10^{-8}}=0.19\\times10^{8}=1.9\\times10^7$。<br>
第一項（講義寫 $1.6\\times10^7$，對應 $10^{10}$ 的版本）：$16\\times10^2\\times10^{-6}\\times10^{10}=1.6\\times10^7$。<br>
合計 $1.6\\times10^7+1.9\\times10^7=3.5\\times10^7$，選 (A)。<br>
<small>※ 勘誤：題目若真為 $10^{11}$，則第一項為 $1.6\\times10^8$，總和 $1.79\\times10^8$，不在選項中；標準答案 (A) 是以 $10^{10}$ 計算，原題應為 $0.000025\\times10^{10}\\times64$。</small>`
    },
    {
      id: 'math3-13', src: '十分鐘即時練習（能力三）',
      q: `台灣人口 2 千 3 百萬人，每年減少 5％，請問兩年後台灣人口是多少人？（請以科學記號表示）`,
      img: '',
      opts: ['$2.4255\\times10^{7}$ 人', '$2.4255\\times10^{8}$ 人', '$2.07575\\times10^{7}$ 人', '$2.07575\\times10^{8}$ 人'],
      ans: 2,
      exp: `2 千 3 百萬 $=23000000$。每年減少 5% 即乘以 $(1-5\\%)=0.95$。<br>
兩年後 $=23000000\\times0.95\\times0.95=23000000\\times0.9025=20757500=2.07575\\times10^7$（人）。選 (C)。<br>
（不是 $23000000\\times(1-10\\%)$，因為第二年是以第一年的人口為基準。）`
    },
    {
      id: 'math3-14', src: '十分鐘即時練習（能力三）',
      q: `$x$ 為一個小數，其小數點向左移 3 位後記成科學記號是 $3.54\\times10^{-7}$，則 $x$ 的小數點向右移 2 位記成科學記號為何？`,
      img: '',
      opts: ['$3.54\\times10^{-3}$', '$3.54\\times10^{-2}$', '$3.54\\times10^{-1}$', '$3.54\\times10^{3}$'],
      ans: 1,
      exp: `小數點左移 3 位等於 $\\div1000$，所以 $\\frac{x}{10^3}=3.54\\times10^{-7}$，$x=3.54\\times10^{-7}\\times10^3=3.54\\times10^{-4}$。<br>
小數點右移 2 位等於 $\\times100$：$3.54\\times10^{-4}\\times10^2=3.54\\times10^{-2}$。選 (B)。`
    },
    {
      id: 'math3-15', src: '十分鐘即時練習（能力三）',
      q: `已知 1 奈米（nm）$=10^{-9}$ 米（m），那麼請求出 0.0636 公尺是幾奈米？（請以科學記號的形式表示）`,
      img: '',
      opts: ['$6.36\\times10^{4}$', '$6.36\\times10^{5}$', '$6.36\\times10^{6}$', '$6.36\\times10^{7}$'],
      ans: 3,
      exp: `$0.0636=6.36\\times10^{-2}$（公尺）。<br>
奈米數 $=\\frac{6.36\\times10^{-2}}{10^{-9}}=6.36\\times10^{-2-(-9)}=6.36\\times10^{7}$（奈米）。選 (D)。`
    },

    /* ---------- 十分鐘即時練習：能力四 ---------- */
    {
      id: 'math3-16', src: '十分鐘即時練習（能力四）',
      q: `以完全捨去法取近似值到萬位再計算，則 $34508765+12445033$ 為何呢？`,
      img: '',
      opts: ['49600000', '46960000', '46940000', '46950000'],
      ans: 2,
      exp: `完全捨去法：先把每個數無條件捨去到萬位。<br>
$34508765\\to34500000$，$12445033\\to12440000$。<br>
相加 $34500000+12440000=46940000$，選 (C)。`
    },
    {
      id: 'math3-17', src: '十分鐘即時練習（能力四）',
      q: `蘋果每公斤 37 元，購買 9753 公斤，分別以百元、千元、萬元為單位，四捨五入後所取的三種概數中，以多少為單位，會最接近實際值呢？`,
      img: '',
      opts: ['百元', '千元', '萬元', '一樣接近'],
      ans: 0,
      exp: `實際總價 $=37\\times9753=360861$ 元。<br>
四捨五入到百位 $\\to360900$，誤差 $|360900-360861|=39$；<br>
到千位 $\\to361000$，誤差 139；<br>
到萬位 $\\to360000$，誤差 861。<br>
單位愈小、取的位數愈多，誤差愈小，故以<b>百元</b>為單位最接近，選 (A)。`
    },
    {
      id: 'math3-18', src: '十分鐘即時練習（能力四）',
      q: `一張桌子用最小刻度單位是 1 公分的尺去量，其測量值（近似值）為 225 公分，請問其實際值 $x$ 的範圍為何呢？`,
      img: '',
      opts: ['$224.5&lt;x<225.5$', '$224.5&lt;x\\le225.5$', '$224.5\\le x\\le225.5$', '$224.5\\le x<225.5$'],
      ans: 3,
      exp: `由公式 $A-\\frac{1}{2}U\\le R&lt;A+\\frac{1}{2}U$，$A=225,\\ U=1$：<br>
$225-0.5\\le x<225+0.5$，即 $224.5\\le x<225.5$（左閉右開，因 225.5 會四捨五入成 226）。選 (D)。`
    },
    {
      id: 'math3-19', src: '十分鐘即時練習（能力四）',
      q: `若以最小刻度為 1 度的量角器量 $\\angle A$ 時，使用四捨五入法量出 $\\angle A$ 的近似值為 $53^\\circ$，請問 $\\angle A$ 實際值的範圍為何呢？`,
      img: '',
      opts: ['$52^\\circ<\\angle A<54^\\circ$', '$52.5^\\circ\\le\\angle A\\le53.4^\\circ$', '$52.5^\\circ\\le\\angle A<53.5^\\circ$', '$52.6^\\circ<\\angle A<53.5^\\circ$'],
      ans: 2,
      exp: `$A=53^\\circ$，$U=1^\\circ$：$53-0.5\\le\\angle A<53+0.5$，即 $52.5^\\circ\\le\\angle A<53.5^\\circ$。選 (C)。<br>
（52.5 四捨五入為 53，含；53.5 會變成 54，不含。）`
    },
    {
      id: 'math3-20', src: '十分鐘即時練習（能力四）',
      q: `設甲、乙分別四捨五入之後的值為 20.1 及 20.10，則甲＋乙的最小值為何呢？`,
      img: '',
      opts: ['40', '40.044', '40.145', '40.2'],
      ans: 2,
      exp: `甲取到小數第一位：$20.1-0.05\\le\\text{甲}<20.1+0.05$，最小值 20.05。<br>
乙取到小數第二位：$20.10-0.005\\le\\text{乙}<20.10+0.005$，最小值 20.095。<br>
甲＋乙最小值 $=20.05+20.095=40.145$，選 (C)。`
    },

    /* ---------- 基本觀念題 ---------- */
    {
      id: 'math3-21', src: '基本觀念題',
      q: `如圖，將矩形分成八塊大小相同的正方形，則斜線區域面積與原長方形面積的比值為何？（圖為示意）`,
      img: `<svg viewBox="0 0 220 110" width="260" role="img" aria-label="矩形分成八個正方形">
<g stroke="currentColor" stroke-width="1.5" fill="none">
<rect x="10" y="5" width="50" height="50"/><rect x="60" y="5" width="50" height="50"/><rect x="110" y="5" width="50" height="50"/><rect x="160" y="5" width="50" height="50"/>
<rect x="10" y="55" width="50" height="50"/><rect x="60" y="55" width="50" height="50"/><rect x="110" y="55" width="50" height="50"/><rect x="160" y="55" width="50" height="50"/>
</g>
<polygon points="10,5 60,5 10,55" fill="#94a3b8"/>
<polygon points="60,5 110,5 110,55" fill="#94a3b8"/>
<rect x="160" y="5" width="50" height="50" fill="#94a3b8" stroke="currentColor" stroke-width="1.5"/>
<rect x="10" y="55" width="50" height="50" fill="#94a3b8" stroke="currentColor" stroke-width="1.5"/>
<polygon points="60,55 110,105 60,105" fill="#94a3b8"/>
<rect x="160" y="55" width="50" height="50" fill="#94a3b8" stroke="currentColor" stroke-width="1.5"/>
<line x1="10" y1="5" x2="60" y2="55" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="55" x2="110" y2="5" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="55" x2="110" y2="105" stroke="currentColor" stroke-width="1.5"/>
</svg>`,
      opts: ['$\\frac{1}{2}$', '$\\frac{5}{16}$', '$\\frac{7}{16}$', '$\\frac{9}{16}$'],
      ans: 3,
      exp: `矩形由 8 個相同的小正方形組成。圖中斜線（含灰色）區域合計相當於 $4\\frac{1}{2}$ 個小正方形（整格與半格相加）。<br>
面積比 $=\\frac{4.5}{8}=\\frac{9}{16}$，選 (D)。`
    },
    {
      id: 'math3-22', src: '基本觀念題',
      q: `在下列選項中，最接近 $2\\frac{1}{2}+3\\frac{2}{3}+4\\frac{3}{4}+5\\frac{4}{5}$ 的值為何？`,
      img: '',
      opts: ['15', '16', '17', '18'],
      ans: 2,
      exp: `整數部分 $2+3+4+5=14$。分數部分 $\\frac{1}{2}+\\frac{2}{3}+\\frac{3}{4}+\\frac{4}{5}=\\frac{30+40+45+48}{60}=\\frac{163}{60}\\approx2.72$。<br>
總和 $\\approx16.72$，最接近 17，選 (C)。（估算：每項約為 $2.5,3.7,4.8,5.8$，加起來約 16.8。）`
    },
    {
      id: 'math3-23', src: '基本觀念題',
      q: `$980\\times12.5=980\\times(\\square\\div8)=980\\div8\\times\\triangle=$ 甲，則`,
      img: '',
      opts: ['$\\square+\\triangle=1000$', '甲 $=12500$', '$\\square\\times2=200$', '$(\\square+\\triangle)\\times2=2000$'],
      ans: 2,
      exp: `$12.5=\\square\\div8\\Rightarrow\\square=12.5\\times8=100$。<br>
$980\\times12.5=980\\div8\\times\\triangle\\Rightarrow12.5=\\triangle\\div8$，故 $\\triangle=100$。甲 $=980\\times12.5=12250$。<br>
(A) $\\square+\\triangle=200$ ✗；(B) 甲 $=12250$ ✗；(C) $\\square\\times2=200$ ✓；(D) $(100+100)\\times2=400$ ✗。選 (C)。`
    },
    {
      id: 'math3-24', src: '基本觀念題',
      q: `如果有四數 $m、n、a、b$ 皆為自然數，則 $\\frac{m}{n}\\div\\frac{a}{b}=$`,
      img: '',
      opts: ['$\\frac{m}{n}\\times\\frac{a}{b}$', '$\\frac{m\\times b}{n\\times a}$', '$\\frac{m\\div a}{n\\times b}$', '$\\frac{m}{n}\\div a\\div b$'],
      ans: 1,
      exp: `除以分數等於乘以它的倒數：$\\frac{m}{n}\\div\\frac{a}{b}=\\frac{m}{n}\\times\\frac{b}{a}=\\frac{m\\times b}{n\\times a}$，選 (B)。<br>
(D) 中 $\\div\\frac{a}{b}$ 不等於 $\\div a\\div b$（應為 $\\div a\\times b$）。`
    },
    {
      id: 'math3-25', src: '基本觀念題',
      q: `$\\left(2\\frac{1}{3}\\right)^2\\div\\left(\\frac{7}{15}\\right)^2\\times\\left(\\frac{3}{5}\\right)^2=?$`,
      img: '',
      opts: ['3', '6', '9', '12'],
      ans: 2,
      exp: `三項都是平方，合併成 $\\left(\\frac{7}{3}\\div\\frac{7}{15}\\times\\frac{3}{5}\\right)^2$。<br>
括號內 $\\frac{7}{3}\\times\\frac{15}{7}\\times\\frac{3}{5}=5\\times\\frac{3}{5}=3$。<br>
原式 $=3^2=9$，選 (C)。`
    },
    {
      id: 'math3-26', src: '基本觀念題',
      q: `設 $a>0、b>0、c>0$，下列何者正確？`,
      img: '',
      opts: ['$a\\div(b-c)=a\\times\\frac{1}{b-c}$', '$a\\div(b-c)=a\\times\\frac{1}{b}+a\\times\\frac{1}{c}$', '$a\\div(b-c)=a\\times\\frac{1}{b}-a\\times\\frac{1}{c}$', '$a\\div(b-c)=a\\times\\frac{1}{b+c}$'],
      ans: 0,
      exp: `除以一個數等於乘以它的倒數，括號 $(b-c)$ 要視為一個整體，倒數為 $\\frac{1}{b-c}$。<br>
所以 $a\\div(b-c)=a\\times\\frac{1}{b-c}$，選 (A)。<br>
(B)(C) 把除數拆開是錯的（除法分配律不適用於「除數」是和差的情形）；(D) 是 $b+c$，錯。`
    },
    {
      id: 'math3-27', src: '基本觀念題',
      q: `試計算 $10^{23}\\times10^{-19}\\div10^{-3}=?$`,
      img: '',
      opts: ['$10$', '$10^{7}$', '$10^{35}$', '$10^{49}$'],
      ans: 1,
      exp: `$10^{23}\\times10^{-19}=10^{23-19}=10^4$。<br>
$10^4\\div10^{-3}=10^{4-(-3)}=10^7$。選 (B)。`
    },
    {
      id: 'math3-28', src: '基本觀念題',
      q: `若 $A=\\left(\\frac{1}{2}\\right)^{20}$，$B=\\left(\\frac{1}{4}\\right)^{12}$，$C=\\left(\\frac{1}{8}\\right)^{6}$，則 $A、B、C$ 三數的大小為何？`,
      img: '',
      opts: ['$B>C>A$', '$A>B>C$', '$C>A>B$', '$C>B>A$'],
      ans: 2,
      exp: `化成同底 $\\frac{1}{2}$：$A=\\left(\\frac{1}{2}\\right)^{20}$；$B=\\left(\\frac{1}{2^2}\\right)^{12}=\\left(\\frac{1}{2}\\right)^{24}$；$C=\\left(\\frac{1}{2^3}\\right)^{6}=\\left(\\frac{1}{2}\\right)^{18}$。<br>
底數介於 0 與 1，指數愈小值愈大：$18<20<24$，所以 $C>A>B$，選 (C)。`
    },
    {
      id: 'math3-29', src: '基本觀念題',
      q: `若 $a=-1\\frac{1}{2}$，則 $a、a^2、\\frac{1}{a}、\\left(\\frac{1}{a}\\right)^2$ 四數中，值最大的是哪一個呢？`,
      img: '',
      opts: ['$a$', '$a^2$', '$\\frac{1}{a}$', '$\\left(\\frac{1}{a}\\right)^2$'],
      ans: 1,
      exp: `$a=-\\frac{3}{2}$。<br>
$a^2=\\frac{9}{4}=2.25$；$\\frac{1}{a}=-\\frac{2}{3}$；$\\left(\\frac{1}{a}\\right)^2=\\frac{4}{9}\\approx0.44$；$a=-1.5$。<br>
最大的是 $a^2=\\frac{9}{4}$，選 (B)。`
    },
    {
      id: 'math3-30', src: '基本觀念題',
      q: `$x$ 的 $\\frac{1}{2}$ 的 $\\frac{2}{3}$ 的 $\\frac{3}{4}$ 的 $\\frac{4}{5}$ 是 210，則 $x$ 的 $\\frac{1}{5}$ 是多少？`,
      img: '',
      opts: ['105', '210', '315', '420'],
      ans: 1,
      exp: `「的」就是乘。$x\\times\\frac{1}{2}\\times\\frac{2}{3}\\times\\frac{3}{4}\\times\\frac{4}{5}=210$。<br>
連乘中間逐項約分得 $x\\times\\frac{1}{5}=210$。所以 $x$ 的 $\\frac{1}{5}$ 就是 210，選 (B)。（此時 $x=1050$。）`
    },

    /* ---------- 溫故歷屆基測試題 ---------- */
    {
      id: 'math3-31', src: '溫故歷屆基測試題（90 基測一）',
      q: `若「⊕」是一個對於 1 與 0 的新運算符號，且其運算規則如下：$1\\oplus1=0$，$1\\oplus0=1$，$0\\oplus1=1$，$0\\oplus0=0$，則下列四個運算結果哪一個是正確的？`,
      img: '',
      opts: ['$(1\\oplus1)\\oplus0=1$', '$(1\\oplus0)\\oplus1=0$', '$(0\\oplus1)\\oplus1=1$', '$(1\\oplus1)\\oplus1=0$'],
      ans: 1,
      exp: `先算括號：<br>
(A) $(1\\oplus1)\\oplus0=0\\oplus0=0\\neq1$ ✗；<br>
(B) $(1\\oplus0)\\oplus1=1\\oplus1=0$ ✓；<br>
(C) $(0\\oplus1)\\oplus1=1\\oplus1=0\\neq1$ ✗；<br>
(D) $(1\\oplus1)\\oplus1=0\\oplus1=1\\neq0$ ✗。選 (B)。`
    },
    {
      id: 'math3-32', src: '溫故歷屆基測試題（95 基測一）',
      q: `計算 $(-12)+(-18)\\div(-6)-(-3)\\times2$ 之值為何？`,
      img: '',
      opts: ['$-15$', '$-3$', '$11$', '$16$'],
      ans: 1,
      exp: `先乘除、後加減：$(-18)\\div(-6)=3$，$(-3)\\times2=-6$。<br>
原式 $=-12+3-(-6)=-12+3+6=-3$，選 (B)。`
    },
    {
      id: 'math3-33', src: '溫故歷屆基測試題（95 基測一）',
      q: `下列何者為 $\\frac{2}{25}$ 的科學符號（即科學記號）？`,
      img: '',
      opts: ['$8\\times10^{-1}$', '$8\\times10^{-2}$', '$2.3\\times10^{-1}$', '$2.3\\times10^{-2}$'],
      ans: 1,
      exp: `$\\frac{2}{25}=\\frac{8}{100}=0.08$（分子分母同乘 4）。<br>
$0.08=8\\times10^{-2}$，係數 8 介於 1～10，符合科學記號。選 (B)。`
    },
    {
      id: 'math3-34', src: '溫故歷屆基測試題（95 基測一）',
      q: `下列哪一個式子是錯誤的？`,
      img: '',
      opts: [
        '$\\frac{2}{25}+\\frac{3}{35}+\\frac{4}{45}=\\frac{3}{35}+\\frac{2}{25}+\\frac{4}{45}$',
        '$\\frac{2}{25}-\\frac{3}{35}-\\frac{4}{45}=\\frac{2}{25}-\\frac{4}{45}-\\frac{3}{35}$',
        '$\\frac{2}{25}\\times\\frac{3}{35}\\times\\frac{4}{45}=\\frac{4}{45}\\times\\frac{3}{35}\\times\\frac{2}{25}$',
        '$\\frac{2}{25}\\div\\frac{3}{35}\\div\\frac{4}{45}=\\frac{3}{35}\\div\\frac{2}{25}\\div\\frac{4}{45}$'
      ],
      ans: 3,
      exp: `(A) 加法交換律 ✓；(B) 減去兩個數，順序可換（等於減去它們的和）✓；(C) 乘法交換律 ✓。<br>
(D) 除法沒有交換律：左式 $=\\frac{2}{25}\\times\\frac{35}{3}\\times\\frac{45}{4}=\\frac{21}{2}=10.5$，右式 $=\\frac{3}{35}\\times\\frac{25}{2}\\times\\frac{45}{4}=\\frac{135}{56}\\times\\ldots\\approx12.05$，不相等 ✗。選 (D)。`
    },
    {
      id: 'math3-35', src: '溫故歷屆基測試題（95 基測二）',
      q: `計算 $11-3^2\\times[2-(-3)^2]+6$ 之值為何？`,
      img: '',
      opts: ['$-82$', '$-8$', '$28$', '$80$'],
      ans: 3,
      exp: `先算括號內：$(-3)^2=9$，$2-9=-7$。<br>
再算 $3^2=9$，$9\\times(-7)=-63$。<br>
原式 $=11-(-63)+6=11+63+6=80$，選 (D)。`
    },
    {
      id: 'math3-36', src: '溫故歷屆基測試題（94 基測二）',
      q: `計算 $\\frac{1}{389}+\\frac{390\\times388}{389}-379$ 之值為何？`,
      img: '',
      opts: ['$1$', '$10$', '$\\frac{1}{389}$', '$\\frac{12}{389}$'],
      ans: 1,
      exp: `令 $389=x$：$390\\times388=(x+1)(x-1)=x^2-1$。<br>
$\\frac{390\\times388}{389}=\\frac{389^2-1}{389}=389-\\frac{1}{389}$。<br>
原式 $=\\frac{1}{389}+389-\\frac{1}{389}-379=389-379=10$，選 (B)。`
    },
    {
      id: 'math3-37', src: '溫故歷屆基測試題（94 基測二）',
      q: `計算 $6\\frac{3}{8}\\div\\left(\\frac{7}{11}+2\\right)$ 的過程，下列哪一個是正確的？`,
      img: '',
      opts: [
        '$\\frac{9}{4}\\div\\left(\\frac{7}{11}+2\\right)=\\frac{9}{4}\\times\\frac{11}{7}+\\frac{9}{4}\\times\\frac{1}{2}$',
        '$\\frac{9}{4}\\div\\left(\\frac{7+22}{11}\\right)=\\frac{9}{4}\\times\\frac{11}{29}$',
        '$\\frac{51}{8}\\div\\left(\\frac{7}{11}+2\\right)=\\frac{51}{8}\\times\\frac{11}{7}+\\frac{51}{8}\\times\\frac{1}{2}$',
        '$\\frac{51}{8}\\div\\left(\\frac{7+22}{11}\\right)=\\frac{51}{8}\\times\\frac{11}{29}$'
      ],
      ans: 3,
      exp: `帶分數先化成假分數：$6\\frac{3}{8}=\\frac{6\\times8+3}{8}=\\frac{51}{8}$，所以 (A)(B) 的 $\\frac{9}{4}$ 就錯了。<br>
括號先通分：$\\frac{7}{11}+2=\\frac{7+22}{11}=\\frac{29}{11}$，除以它等於乘以倒數 $\\frac{11}{29}$。<br>
(C) 把「除數」拆開分配是錯的。正確為 (D)。`
    },
    {
      id: 'math3-38', src: '溫故歷屆基測試題（94 基測一）',
      q: `用科學符號（即科學記號）可將 1234 表示成「$1.234\\times10^3$」。若 $A$ 的科學符號可表示成「$1.23456\\times10^8$」，則 $A$ 為幾位數？`,
      img: '',
      opts: ['6', '7', '8', '9'],
      ans: 3,
      exp: `$m=8$ 為正整數，整數部分共有 $m+1=9$ 位。<br>
（$1.23456\\times10^8=123456000$，共 9 位。）選 (D)。`
    },
    {
      id: 'math3-39', src: '溫故歷屆基測試題（94 基測一）',
      q: `$7\\frac{1}{3}\\div1\\frac{2}{5}$ 可表示成下列哪一個式子？`,
      img: '',
      opts: ['$7\\times\\frac{1}{3}\\div1\\times\\frac{2}{5}$', '$\\left(7+\\frac{1}{3}\\right)\\div\\left(1+\\frac{2}{5}\\right)$', '$7+\\frac{1}{3}\\div1+\\frac{2}{5}$', '$\\left(7\\times\\frac{1}{3}\\right)\\div\\left(1\\times\\frac{2}{5}\\right)$'],
      ans: 1,
      exp: `帶分數是「整數＋真分數」，$7\\frac{1}{3}=7+\\frac{1}{3}$，$1\\frac{2}{5}=1+\\frac{2}{5}$。<br>
作除法時兩個帶分數各自要加括號：$\\left(7+\\frac{1}{3}\\right)\\div\\left(1+\\frac{2}{5}\\right)$，選 (B)。`
    },
    {
      id: 'math3-40', src: '溫故歷屆基測試題（91 基測二）',
      q: `下列敘述何者正確？`,
      img: '',
      opts: ['$2^3-(-2)^3=0$', '$2^4-(-2^4)=0$', '$(-2)^3-(-2^3)=0$', '$(-2)^4-(-2^4)=0$'],
      ans: 2,
      exp: `(A) $2^3-(-2)^3=8-(-8)=16$ ✗；<br>
(B) $2^4-(-2^4)=16-(-16)=32$ ✗；<br>
(C) $(-2)^3-(-2^3)=-8-(-8)=0$ ✓；<br>
(D) $(-2)^4-(-2^4)=16-(-16)=32$ ✗。選 (C)。`
    },
    {
      id: 'math3-41', src: '溫故歷屆基測試題（95 基測一）',
      q: `某漱口水瓶上標示正確使用方式：一次使用量為瓶蓋容量的 $\\frac{1}{3}$。小瑜買了一瓶，誤將 $\\frac{1}{3}$ 看成 $\\frac{1}{2}$，在使用 10 次後才發現錯誤，此時漱口水已剩原來的 $\\frac{3}{4}$。若往後小瑜依正確方式使用完畢，則還可以用多少次？`,
      img: '',
      opts: ['30', '45', '60', '75'],
      ans: 1,
      exp: `誤用 10 次，每次 $\\frac{1}{2}$ 瓶蓋，共用 $10\\times\\frac{1}{2}=5$ 個瓶蓋。<br>
這 5 個瓶蓋是整瓶的 $1-\\frac{3}{4}=\\frac{1}{4}$，所以一個瓶蓋 $=\\frac{1}{4}\\div5=\\frac{1}{20}$ 瓶。<br>
正確一次用量 $=\\frac{1}{3}\\times\\frac{1}{20}=\\frac{1}{60}$ 瓶。<br>
剩下 $\\frac{3}{4}$ 瓶可用 $\\frac{3}{4}\\div\\frac{1}{60}=\\frac{3}{4}\\times60=45$ 次。選 (B)。`
    },
    {
      id: 'math3-42', src: '溫故歷屆基測試題（95 基測二）',
      q: `已知 $n$ 滿足 $\\frac{n}{7.24}=\\frac{16.13}{8.13}$。若將 $n$ 描在數線上，則下列哪一個數在數線上的位置最接近 $n$？`,
      img: '',
      opts: ['12.24', '13.13', '14.25', '15.24'],
      ans: 2,
      exp: `$n=7.24\\times\\frac{16.13}{8.13}=16.13\\times7.24\\div8.13\\approx14.36$。<br>
（估算：$\\frac{16.13}{8.13}\\approx2$，$7.24\\times2\\approx14.5$。）<br>
與 14.36 最近的是 14.25，選 (C)。`
    },

    /* ---------- 模擬學力基測試題 ---------- */
    {
      id: 'math3-43', src: '模擬學力基測試題',
      q: `請問 $17^{2007}$ 是 $17^{2006}$ 的多少倍？`,
      img: '',
      opts: ['2006', '2007', '17', '10'],
      ans: 2,
      exp: `倍數 $=\\frac{17^{2007}}{17^{2006}}=17^{2007-2006}=17^1=17$，選 (C)。`
    },
    {
      id: 'math3-44', src: '模擬學力基測試題',
      q: `在電腦的容量規格中，$1Kb=2^{10}$ bytes，$1Mb=2^{10}$ Kb，$1Gb=2^{10}$ Mb，若小錠買了一顆 8GB 的隨身碟，相當於多少 bytes？`,
      img: '',
      opts: ['$2^{33}$', '$2^{34}$', '$2^{35}$', '$2^{36}$'],
      ans: 0,
      exp: `$1Gb=2^{10}\\text{Mb}=2^{10}\\times2^{10}\\text{Kb}=2^{10}\\times2^{10}\\times2^{10}\\text{ bytes}=2^{30}$ bytes。<br>
$8\\text{GB}=8\\times2^{30}=2^3\\times2^{30}=2^{33}$ bytes，選 (A)。`
    },
    {
      id: 'math3-45', src: '模擬學力基測試題',
      q: `若「@」為一新運算符號，其運算規則為 $a@b=a^4-b^3$（$a、b$ 為正整數），試求 $5@4$ 之值為何？`,
      img: '',
      opts: ['559', '560', '561', '562'],
      ans: 2,
      exp: `代入 $a=5,\\ b=4$：$5@4=5^4-4^3=625-64=561$，選 (C)。`
    },
    {
      id: 'math3-46', src: '模擬學力基測試題',
      q: `請觀察下列四個式子：$2^2+3^2+6^2=7^2$，$3^2+4^2+12^2=13^2$，$4^2+5^2+20^2=21^2$，$5^2+6^2+30^2=31^2$，若 $a$ 為正整數，且 $10^2+11^2+a^2=111^2$，則 $a$ 之值為何？`,
      img: '',
      opts: ['110', '101', '91', '21'],
      ans: 0,
      exp: `規律：$n^2+(n+1)^2+[n(n+1)]^2=[n(n+1)+1]^2$。<br>
例如 $n=2$：$6=2\\times3$，$7=6+1$；$n=3$：$12=3\\times4$，$13=12+1$。<br>
$n=10$：$a=10\\times11=110$，右邊 $=110+1=111$ ✓。選 (A)。<br>
<small>（講義題幹寫「$a$ 與 $b$ 之值」，但式中僅有 $a$。）</small>`
    },
    {
      id: 'math3-47', src: '模擬學力基測試題',
      q: `設 $2^x=512$，$y^5=243$，則 $x^y=?$`,
      img: '',
      opts: ['$2^5$', '$3^4$', '$3^9$', '$9^3$'],
      ans: 3,
      exp: `$512=2^9$，所以 $x=9$；$243=3^5$，所以 $y=3$。<br>
$x^y=9^3=729$，選 (D)。（亦等於 $3^6$，但選項中只有 $9^3$。）`
    },
    {
      id: 'math3-48', src: '模擬學力基測試題',
      q: `設 $4^2\\times10^3\\times20=2^a\\times5^b$，求 $a+b=?$`,
      img: '',
      opts: ['13', '10', '7', '5'],
      ans: 0,
      exp: `$4^2=2^4$，$10^3=2^3\\times5^3$，$20=2^2\\times5$。<br>
相乘：$2^{4+3+2}\\times5^{3+1}=2^9\\times5^4$，所以 $a=9,\\ b=4$，$a+b=13$，選 (A)。`
    },
    {
      id: 'math3-49', src: '模擬學力基測試題',
      q: `若 $1^1+1^2+1^3+\\cdots+1^{2007}=a$，則 $a$ 與 2007 的大小關係，下列何者正確？`,
      img: '',
      opts: ['$a<2007$', '$a=2007$', '$a>2007$', '$a=2008$'],
      ans: 1,
      exp: `1 的任何次方都是 1，所以式子是 2007 個 1 相加：$a=2007$，選 (B)。`
    },
    {
      id: 'math3-50', src: '模擬學力基測試題',
      q: `已知紫外線的波長是 $1.362\\times10^{-8}$ 公尺，$\\gamma$ 射線的波長是 $3\\times10^{-12}$ 公分，請問紫外光的波長是 $\\gamma$ 射線波長的幾倍？（以科學記號表示出來）`,
      img: '',
      opts: ['$4.54\\times10^{3}$', '$4.54\\times10^{4}$', '$4.54\\times10^{5}$', '$4.54\\times10^{6}$'],
      ans: 2,
      exp: `先統一單位：$1.362\\times10^{-8}$ 公尺 $=1.362\\times10^{-8}\\times100=1.362\\times10^{-6}$ 公分。<br>
倍數 $=\\frac{1.362\\times10^{-6}}{3\\times10^{-12}}=0.454\\times10^{6}=4.54\\times10^{5}$，選 (C)。`
    },
    {
      id: 'math3-51', src: '模擬學力基測試題',
      q: `計算 $(8.5\\times10^{-6})+(5.9\\times10^{-8})$ 的值，並以科學記號表示出來。`,
      img: '',
      opts: ['$8.559\\times10^{-5}$', '$8.559\\times10^{-6}$', '$8.559\\times10^{-7}$', '$8.559\\times10^{-8}$'],
      ans: 1,
      exp: `化成同次方：$5.9\\times10^{-8}=0.059\\times10^{-6}$。<br>
$8.5\\times10^{-6}+0.059\\times10^{-6}=8.559\\times10^{-6}$，選 (B)。`
    },
    {
      id: 'math3-52', src: '模擬學力基測試題',
      q: `右表是史努比博士用顯微鏡觀察五種病毒大小的記錄表：A $7.1\\times10^{-6}$、B $8.2\\times10^{-4}$、C $1.42\\times10^{-4}$、D $1.64\\times10^{-3}$、E $9\\times10^{-5}$。請由大到小排列出五種病毒的大小順序。`,
      img: '',
      opts: ['$D>C>B>E>A$', '$D>B>C>A>E$', '$A>B>C>E>D$', '$D>B>C>E>A$'],
      ans: 3,
      exp: `先比指數：$10^{-3}$（D）最大；其次 $10^{-4}$（B、C）；再 $10^{-5}$（E）；最後 $10^{-6}$（A）。<br>
同為 $10^{-4}$ 的 B 與 C：$8.2>1.42$，所以 $B>C$。<br>
順序：$D>B>C>E>A$，選 (D)。`
    },
    {
      id: 'math3-53', src: '模擬學力基測試題',
      q: `有一星球距離地球 12 億公里，光每秒走 $3\\times10^8$ 公尺，光由地球到此星球要幾分鐘？`,
      img: '',
      opts: ['$\\frac{200}{3}$ 分', '$\\frac{215}{4}$ 分', '$\\frac{230}{7}$ 分', '$\\frac{245}{11}$ 分'],
      ans: 0,
      exp: `12 億公里 $=1.2\\times10^9$ 公里 $=1.2\\times10^{12}$ 公尺。<br>
時間 $=\\frac{1.2\\times10^{12}}{3\\times10^8}=0.4\\times10^4=4000$ 秒。<br>
$4000\\div60=\\frac{200}{3}$ 分，選 (A)。`
    },

    /* ---------- 進階練習題 ---------- */
    {
      id: 'math3-54', src: '進階練習題',
      q: `$A\\times\\frac{3}{5}=B\\div2\\frac{1}{2}$，若 $A>0$，$B>0$，則`,
      img: '',
      opts: ['$A>B$', '$A&lt;B$', '$A=B$', '無法比較'],
      ans: 1,
      exp: `$2\\frac{1}{2}=\\frac{5}{2}$。$B\\div\\frac{5}{2}=B\\times\\frac{2}{5}$，所以 $A\\times\\frac{3}{5}=B\\times\\frac{2}{5}$。<br>
兩邊同乘 5：$3A=2B$，$B=\\frac{3}{2}A=1.5A$。因 $A>0$，所以 $B>A$，即 $A&lt;B$，選 (B)。`
    },
    {
      id: 'math3-55', src: '進階練習題',
      q: `$\\left(1-\\frac{1}{2}\\right)\\times\\left(1-\\frac{1}{3}\\right)\\times\\left(1-\\frac{1}{4}\\right)\\times\\cdots\\times\\left(1-\\frac{1}{100}\\right)=$`,
      img: '',
      opts: ['$\\frac{1}{10}$', '$\\frac{1}{20}$', '$\\frac{1}{50}$', '$\\frac{1}{100}$'],
      ans: 3,
      exp: `每一項 $1-\\frac{1}{k}=\\frac{k-1}{k}$：<br>
$\\frac{1}{2}\\times\\frac{2}{3}\\times\\frac{3}{4}\\times\\cdots\\times\\frac{99}{100}$，前一項分子與後一項分母逐項約掉，只剩 $\\frac{1}{100}$，選 (D)。`
    },
    {
      id: 'math3-56', src: '進階練習題',
      q: `$1\\frac{3}{4}\\times2\\frac{2}{3}\\div\\frac{7}{11}=?$`,
      img: '',
      opts: ['$\\frac{11}{3}$', '$\\frac{22}{3}$', '$\\frac{11}{6}$', '$\\frac{3}{22}$'],
      ans: 1,
      exp: `化成假分數：$\\frac{7}{4}\\times\\frac{8}{3}\\div\\frac{7}{11}=\\frac{7}{4}\\times\\frac{8}{3}\\times\\frac{11}{7}$。<br>
約分：7 與 7 約掉、4 與 8 約成 2，得 $\\frac{2\\times11}{3}=\\frac{22}{3}$，選 (B)。`
    },
    {
      id: 'math3-57', src: '進階練習題',
      q: `某工程光緯獨作 15 日完工，承凱獨作 18 日完工。光緯每日比承凱每日多做全工程的多少？`,
      img: '',
      opts: ['$\\frac{1}{3}$', '$\\frac{1}{90}$', '$\\frac{1}{60}$', '$\\frac{1}{80}$'],
      ans: 1,
      exp: `把全工程視為 1。光緯每日做 $\\frac{1}{15}$，承凱每日做 $\\frac{1}{18}$。<br>
差 $=\\frac{1}{15}-\\frac{1}{18}=\\frac{6}{90}-\\frac{5}{90}=\\frac{1}{90}$，選 (B)。`
    },
    {
      id: 'math3-58', src: '進階練習題',
      q: `已知 $3^2=9$，$3^3=27$，$3^4=81$，$3^5=243$，將 $3^{201}$ 乘開後，它的個位數的數字為何呢？`,
      img: '',
      opts: ['3', '4', '5', '6'],
      ans: 0,
      exp: `$3^n$ 的個位數依序為 $3,9,7,1$，每 4 個一循環（$3^1=3,\\ 3^2=9,\\ 3^3=27\\to7,\\ 3^4=81\\to1,\\ 3^5=243\\to3$…）。<br>
$201\\div4=50\\ldots1$，餘 1，對應循環的第 1 個，個位數是 3，選 (A)。`
    },
    {
      id: 'math3-59', src: '進階練習題',
      q: `下列計算式何者<u>錯誤</u>？`,
      img: '',
      opts: [
        '$25-3\\times[3^2+2\\times(-3)]+5$ 的值為 21',
        '$[(-2)^3\\times(-3)^2-(-18)\\div3+5]-(-1)^{10}=-62$',
        '$[(-2)^3\\times(4-12)-(6-11)\\times4]\\div(-2)^2=-21$',
        '$1+2+3+\\cdots+99+100+99+\\cdots+3+2+1=100^2$'
      ],
      ans: 2,
      exp: `(A) $[9+2\\times(-3)]=3$，$25-3\\times3+5=21$ ✓。<br>
(B) $(-2)^3\\times(-3)^2=-8\\times9=-72$；$-(-18)\\div3=+6$；括號內 $-72+6+5=-61$；$(-1)^{10}=1$，$-61-1=-62$ ✓。<br>
(C) $(-2)^3\\times(4-12)=(-8)\\times(-8)=64$；$(6-11)\\times4=-20$，$64-(-20)=84$；$(-2)^2=4$，$84\\div4=21\\neq-21$ ✗（錯誤）。<br>
(D) 1 到 100 再回到 1：$2\\times(1+\\cdots+99)+100=99\\times100+100=100^2$ ✓。選 (C)。`
    },
    {
      id: 'math3-60', src: '進階練習題',
      q: `試比較 $a=\\left(-\\frac{2}{3}\\right)$、$b=\\left(-\\frac{2}{3}\\right)^2$、$c=\\left(-\\frac{2}{3}\\right)^3$、$d=\\left(-\\frac{2}{3}\\right)^4$ 之大小關係？`,
      img: '',
      opts: ['$b>d>a>c$', '$a>c>b>d$', '$c>a>d>b$', '$b>d>c>a$'],
      ans: 3,
      exp: `計算各值（分母通分成 81）：<br>
$a=-\\frac{2}{3}=-\\frac{54}{81}$；$b=\\frac{4}{9}=\\frac{36}{81}$；$c=-\\frac{8}{27}=-\\frac{24}{81}$；$d=\\frac{16}{81}$。<br>
正數：$b>d$；負數：絕對值小的較大，$c>a$。<br>
故 $b>d>c>a$，選 (D)。`
    },
    {
      id: 'math3-61', src: '進階練習題',
      q: `試計算 $\\frac{1}{(-2)}+\\frac{2}{(-2)^2}+\\frac{4}{(-2)^3}+\\frac{8}{(-2)^4}$ 為何？`,
      img: '',
      opts: ['$-\\frac{1}{2}$', '$0$', '$\\frac{1}{2}$', '$\\frac{1}{4}$'],
      ans: 1,
      exp: `$\\frac{1}{-2}=-\\frac{1}{2}$；$\\frac{2}{4}=\\frac{1}{2}$；$\\frac{4}{-8}=-\\frac{1}{2}$；$\\frac{8}{16}=\\frac{1}{2}$。<br>
和 $=-\\frac{1}{2}+\\frac{1}{2}-\\frac{1}{2}+\\frac{1}{2}=0$，選 (B)。`
    },
    {
      id: 'math3-62', src: '進階練習題',
      q: `試計算 $5^{19}-\\left(5^{20}+5^{19}\\right)\\div6$ 為何？`,
      img: '',
      opts: ['$5^{38}$', '$5$', '$0$', '$5^{-1}$'],
      ans: 2,
      exp: `括號內提出公因數：$5^{20}+5^{19}=5^{19}\\times(5+1)=5^{19}\\times6$。<br>
$\\left(5^{19}\\times6\\right)\\div6=5^{19}$。<br>
原式 $=5^{19}-5^{19}=0$，選 (C)。`
    },
    {
      id: 'math3-63', src: '進階練習題',
      q: `地球的半徑大約為 6400000 公尺，它的表面積大約是 表面積 $=4\\times\\pi\\times(\\text{半徑})^2$，其中 $\\pi$ 約為 3.14，地球的表面積大約有多少平方公里？（用科學記號來表示）`,
      img: '',
      opts: ['$5.144576\\times10^{8}$ 平方公里', '$5.144576\\times10^{9}$ 平方公里', '$5.144576\\times10^{10}$ 平方公里', '$5.144576\\times10^{11}$ 平方公里'],
      ans: 0,
      exp: `半徑 $6400000\\text{ m}=6400\\text{ km}=6.4\\times10^3$ 公里。<br>
表面積 $=4\\times3.14\\times(6.4\\times10^3)^2=12.56\\times40.96\\times10^6=514.4576\\times10^6=5.144576\\times10^8$（平方公里）。<br>
選 (A)。（若用公尺算得 $5.144576\\times10^{14}$ 平方公尺，再除以 $10^6$ 換成平方公里，結果相同。）`
    }
  ]
};
