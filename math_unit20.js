window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';
var SV = function (w, h, body) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" class="mx-auto my-2" fill="none" stroke="currentColor" stroke-width="1.5" font-size="12">' + body + '</svg>';
};

window.MATH_DATA.math20 = {
  notes: `
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">Unit 20　圓形</h3>
  <p class="font-semibold">能力指標（S-4-14）</p>
  <ul class="list-disc pl-5">
    <li>能理解直線與圓及兩圓的關係。</li>
    <li>能理解圓的相關性質。</li>
    <li>能以三角形和圓的性質為題材來學習推理。</li>
  </ul>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">Try！Try！迷思概念的澄清</h4>
  <ul class="space-y-2">
    <li>（○）1. 當兩圓外離時公切線總數有 4 條。<br><span class="text-sm">Teacher says：內公切線與外公切線各 <span class="cloze">2</span> 條，共 <span class="cloze">4</span> 條。</span></li>
    <li>（╳）2. 切線與圓的交點稱為接點且必與圓心共線。<br><span class="text-sm">Teacher says：切線與圓的交點稱為 <span class="cloze">切點</span>。</span></li>
    <li>（╳）3. 圓內的弦心距愈長，代表弦愈長。<br><span class="text-sm">Teacher says：弦心距與弦成 <span class="cloze">反比</span>（弦心距愈長，弦愈短）。</span></li>
  </ul>
</div>

<h3 class="font-bold text-lg mb-2">能力一：點、直線與圓的關係</h3>

<div class="${BC}">
  <h4 class="font-bold mb-2">一、點與圓的關係（圓心 $O$、半徑 $r$）</h4>
  <div class="overflow-x-auto"><table class="w-full text-center border-collapse">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2">位置</th><th class="border p-2">點在圓內</th><th class="border p-2">點在圓上</th><th class="border p-2">點在圓外</th></tr>
    <tr><td class="border p-2">條件</td><td class="border p-2">$\\overline{OP}&lt;r$</td><td class="border p-2">$\\overline{OQ}=r$</td><td class="border p-2">$\\overline{OR}>r$</td></tr>
    <tr><td class="border p-2">重點</td><td class="border p-2"><span class="cloze">OP＜r</span></td><td class="border p-2"><span class="cloze">OQ＝r</span></td><td class="border p-2"><span class="cloze">OR＞r</span></td></tr>
  </table></div>
  ${SV(420, 120,
    '<circle cx="70" cy="60" r="45"/><circle cx="70" cy="60" r="2" fill="currentColor"/><circle cx="90" cy="45" r="2" fill="currentColor"/><text x="60" y="78">O</text><text x="92" y="42">P</text>' +
    '<circle cx="210" cy="60" r="45"/><circle cx="210" cy="60" r="2" fill="currentColor"/><circle cx="255" cy="60" r="2" fill="currentColor"/><text x="200" y="78">O</text><text x="258" y="56">Q</text>' +
    '<circle cx="350" cy="60" r="35"/><circle cx="350" cy="60" r="2" fill="currentColor"/><circle cx="410" cy="40" r="2" fill="currentColor"/><text x="340" y="78">O</text><text x="400" y="35">R</text>')}
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">二、直線與圓（圓心到直線的距離 $d$）</h4>
  <div class="overflow-x-auto"><table class="w-full text-center border-collapse">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2">關係</th><th class="border p-2">條件</th><th class="border p-2">名稱</th></tr>
    <tr><td class="border p-2">相交兩點</td><td class="border p-2">$d&lt;r$（<span class="cloze">OA＜r</span>）</td><td class="border p-2">割線</td></tr>
    <tr><td class="border p-2">相交一點</td><td class="border p-2">$d=r$（<span class="cloze">OB＝r</span>）</td><td class="border p-2">切線</td></tr>
    <tr><td class="border p-2">不相交</td><td class="border p-2">$d>r$（<span class="cloze">OC＞r</span>）</td><td class="border p-2">—</td></tr>
  </table></div>
  ${SV(420, 130,
    '<circle cx="70" cy="55" r="40"/><line x1="10" y1="80" x2="130" y2="80"/><line x1="70" y1="55" x2="70" y2="80"/><text x="75" y="75">A</text><text x="58" y="50">O</text>' +
    '<circle cx="220" cy="55" r="40"/><line x1="160" y1="95" x2="290" y2="95"/><line x1="220" y1="55" x2="220" y2="95"/><text x="225" y="90">B</text><text x="208" y="50">O</text>' +
    '<circle cx="350" cy="45" r="30"/><line x1="300" y1="105" x2="415" y2="105"/><line x1="350" y1="45" x2="350" y2="105"/><text x="355" y="100">C</text><text x="338" y="40">O</text>')}
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">三、切線的性質</h4>
  <ol class="list-decimal pl-5 space-y-1">
    <li>過一圓直徑端點的垂線為此圓之 <span class="cloze">切線</span>。</li>
    <li>圓心到切線的距離等於圓的 <span class="cloze">半徑</span>。</li>
    <li>圓心與切點的連線必 <span class="cloze">垂直</span> 過此切點的切線。</li>
  </ol>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">四、弦的性質</h4>
  <ol class="list-decimal pl-5 space-y-1">
    <li>垂直於弦的直徑必 <span class="cloze">平分</span> 此弦。</li>
    <li>弦的垂直平分線必通過 <span class="cloze">圓心</span>。</li>
    <li>圓心與弦的中點連線，必 <span class="cloze">垂直</span> 此弦。</li>
  </ol>
  <h4 class="font-bold mt-3 mb-2">五、弦心距的性質（弦與圓心的距離稱為弦心距）</h4>
  <ol class="list-decimal pl-5 space-y-1">
    <li>$\\overline{OM}$ 為弦 $\\overline{AB}$ 的弦心距 $\\Leftrightarrow$ $\\overline{OM}$ <span class="cloze">垂直平分</span> $\\overline{AB}$。</li>
    <li>同圓或等圓：等弦 ⟷ <span class="cloze">等</span>弦心距；大弦 ⟷ <span class="cloze">小</span>弦心距；小弦 ⟷ <span class="cloze">大</span>弦心距。<br>即 $\\overline{AB}>\\overline{CD}\\Leftrightarrow\\overline{OM}<\\overline{ON}$。</li>
    <li>弦長公式：弦長 $=2\\sqrt{r^2-d^2}$（$d$ 為弦心距）。</li>
  </ol>
  ${SV(220, 130, '<circle cx="110" cy="65" r="55"/><line x1="40" y1="95" x2="180" y2="95"/><line x1="110" y1="65" x2="110" y2="95"/><line x1="110" y1="65" x2="40" y2="95" stroke-dasharray="3"/><text x="30" y="108">A</text><text x="180" y="108">B</text><text x="113" y="108">M</text><text x="100" y="60">O</text>')}
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">六、兩圓的位置關係、連心線長與公切線數</h4>
  <p class="mb-2">設圓 $O_1$、$O_2$ 半徑為 $r_1,r_2\\ (r_1>r_2)$，連心線長 $\\overline{O_1O_2}$。</p>
  <div class="overflow-x-auto"><table class="w-full text-center border-collapse">
    <tr class="bg-slate-100 dark:bg-slate-700"><th class="border p-2">兩圓關係</th><th class="border p-2">連心線長</th><th class="border p-2">外公切線</th><th class="border p-2">內公切線</th><th class="border p-2">總數</th></tr>
    <tr><td class="border p-2">外離</td><td class="border p-2">$\\overline{O_1O_2}>r_1+r_2$</td><td class="border p-2">2</td><td class="border p-2">2</td><td class="border p-2"><span class="cloze">4</span></td></tr>
    <tr><td class="border p-2">外切</td><td class="border p-2">$\\overline{O_1O_2}=r_1+r_2$</td><td class="border p-2">2</td><td class="border p-2">1</td><td class="border p-2"><span class="cloze">3</span></td></tr>
    <tr><td class="border p-2">相交於兩點</td><td class="border p-2">$r_1-r_2<\\overline{O_1O_2}&lt;r_1+r_2$</td><td class="border p-2">2</td><td class="border p-2">0</td><td class="border p-2"><span class="cloze">2</span></td></tr>
    <tr><td class="border p-2">內切</td><td class="border p-2">$\\overline{O_1O_2}=r_1-r_2$</td><td class="border p-2">1</td><td class="border p-2">0</td><td class="border p-2"><span class="cloze">1</span></td></tr>
    <tr><td class="border p-2">內離</td><td class="border p-2">$\\overline{O_1O_2}&lt;r_1-r_2$</td><td class="border p-2">0</td><td class="border p-2">0</td><td class="border p-2"><span class="cloze">0</span></td></tr>
  </table></div>
  <ol class="list-decimal pl-5 mt-3 space-y-1">
    <li>外公切線段長 $\\overline{PQ}=\\sqrt{\\overline{O_1O_2}^{\\,2}-(r_1-r_2)^2}$（口訣：外＝$\\sqrt{\\text{心}^2-\\text{差}^2}$）。</li>
    <li>內公切線段長 $\\overline{AB}=\\sqrt{\\overline{O_1O_2}^{\\,2}-(r_1+r_2)^2}$（口訣：內＝$\\sqrt{\\text{心}^2-\\text{和}^2}$）。</li>
    <li>若兩圓外切，則其外公切線段長為 $2\\sqrt{r_1r_2}$。</li>
  </ol>
  ${SV(420, 120,
    '<circle cx="80" cy="60" r="40"/><circle cx="170" cy="60" r="25"/><line x1="80" y1="60" x2="170" y2="60" stroke-dasharray="3"/><line x1="80" y1="20" x2="170" y2="35"/><text x="75" y="75">O₁</text><text x="165" y="75">O₂</text><text x="105" y="22">外公切線</text>' +
    '<circle cx="290" cy="60" r="35"/><circle cx="380" cy="60" r="25"/><line x1="290" y1="60" x2="380" y2="60" stroke-dasharray="3"/><text x="285" y="78">O₁</text><text x="375" y="78">O₂</text><text x="300" y="18">內公切線</text>')}
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">七、切線長性質</h4>
  <p>$\\overline{PA}$、$\\overline{PB}$ 分別切圓 $O$ 於 $A$、$B$，則：</p>
  <ol class="list-decimal pl-5 space-y-1">
    <li>$\\overline{PA}=\\overline{PB}$（<span class="cloze">切線長相等</span>）。</li>
    <li>$\\angle APO=\\angle BPO$。</li>
    <li>$\\angle AOB+\\angle APB=180^\\circ$。</li>
  </ol>
  ${SV(220, 130, '<circle cx="70" cy="65" r="40"/><line x1="200" y1="65" x2="95" y2="33"/><line x1="200" y1="65" x2="95" y2="97"/><line x1="70" y1="65" x2="95" y2="33" stroke-dasharray="3"/><line x1="70" y1="65" x2="95" y2="97" stroke-dasharray="3"/><text x="195" y="60">P</text><text x="95" y="28">A</text><text x="95" y="112">B</text><text x="58" y="68">O</text>')}
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">八、圓與比例線段</h4>
  <ol class="list-decimal pl-5 space-y-2">
    <li>圓內冪性質：$\\overline{AE}\\times\\overline{BE}=\\overline{CE}\\times\\overline{DE}$（<span class="cloze">兩弦交於圓內一點 E</span>）。</li>
    <li>圓外冪性質：$\\overline{AD}\\times\\overline{AE}=\\overline{AB}\\times\\overline{AC}$（<span class="cloze">兩割線交於圓外一點 A</span>）。</li>
    <li>切割性質：$\\overline{AB}\\times\\overline{AC}=\\overline{AT}^{\\,2}$（$\\overline{AT}$ 為切線）。</li>
    <li>外接圓直徑性質：$\\overline{AD}\\times\\overline{AH}=\\overline{AB}\\times\\overline{AC}$（$\\overline{AD}$ 為外接圓直徑，$\\overline{AH}$ 為高）。</li>
  </ol>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">師說一：點、直線與圓的位置關係</h4>
  <p>設圓 $O$ 直徑為 10，圓心為 $(1,-2)$，點 $P(6,-1)$，點 $Q(5,1)$，判斷 $P$、$Q$ 與圓 $O$ 的位置關係。</p>
  <p class="mt-2">Sol）半徑 $=5$。<br>
  1. $\\overline{OP}=\\sqrt{(6-1)^2+(-1+2)^2}=\\sqrt{26}>5$，∴ $P$ 點在圓 $O$ <span class="cloze">外</span>。<br>
  2. $\\overline{OQ}=\\sqrt{(5-1)^2+(1+2)^2}=\\sqrt{25}=5=$ 半徑，∴ 點 $Q$ 在圓 $O$ <span class="cloze">上</span>。</p>
  <h4 class="font-bold mt-3 mb-2">演練一</h4>
  <p>圓 $O$ 半徑 $\\sqrt{26}$，圓心 $(2,3)$，直線 $L:y=2$，求位置關係。</p>
  <p class="mt-1">Sol）過圓心作 $L$ 的垂線，垂足 $P(2,2)$，$d=|3-2|=1$。$1<\\sqrt{26}$，∴ 直線 $L$ 與圓 $O$ 相交於兩點，為圓 $O$ 的一條<span class="cloze">割線</span>。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">師說二：弦心距</h4>
  <p>$\\overline{AB}$ 為圓 $O$ 的直徑，弦 $\\overline{CD}$ 交 $\\overline{AB}$ 於 $P$，$\\overline{AP}=2,\\overline{BP}=12,\\overline{CP}=4,\\overline{PD}=6$，求 $\\overline{CD}$ 的弦心距。</p>
  <p class="mt-1">Sol）1. 連 $\\overline{OD}$，作 $\\overline{OM}\\perp\\overline{CD}$。<br>
  2. $\\overline{AB}=14\\Rightarrow\\overline{OD}=7$。<br>
  3. $\\overline{CD}=10\\Rightarrow\\overline{DM}=5$。<br>
  4. 直角 $\\triangle OMD$：$\\overline{OM}=\\sqrt{7^2-5^2}=\\sqrt{24}=2\\sqrt{6}$（<span class="cloze">弦心距 $2\\sqrt6$</span>）。</p>
  <h4 class="font-bold mt-3 mb-2">演練二</h4>
  <p>$\\overline{AB}$ 為大圓的弦，$\\overline{CD}$ 為小圓的弦（同心圓），$\\overline{AB}=16,\\overline{CD}=8$，$\\overline{OM}\\perp\\overline{AB}$，求綠色區域（環形）面積。</p>
  <p class="mt-1">Sol）環形面積 $=\\pi(\\overline{OA}^2-\\overline{OC}^2)=\\pi[(\\overline{AM}^2+\\overline{OM}^2)-(\\overline{CM}^2+\\overline{OM}^2)]=\\pi(8^2-4^2)=$ <span class="cloze">$48\\pi$</span> 平方公分。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">師說三：兩圓位置關係（相交兩圓公弦）</h4>
  <p>圓 $O_1$、$O_2$ 公弦為 $\\overline{AB}=24$，半徑 20、13，求 $\\overline{O_1O_2}$。</p>
  <p class="mt-1">Sol）$\\overline{O_1O_2}$ 垂直平分 $\\overline{AB}$ 於 $M$，$\\overline{AM}=12$。<br>
  $\\overline{O_1M}=\\sqrt{20^2-12^2}=16$，$\\overline{O_2M}=\\sqrt{13^2-12^2}=5$，故 $\\overline{O_1O_2}=16+5=$ <span class="cloze">21</span> cm。</p>
  <h4 class="font-bold mt-3 mb-2">演練三：三個兩兩外切的圓</h4>
  <p>$\\overline{O_1O_2}=5,\\overline{O_2O_3}=4,\\overline{O_3O_1}=3$，求三圓半徑。</p>
  <p class="mt-1">Sol）外切 ⇒ 連心線長等於半徑和：<br>
  $$\\begin{cases} r_1+r_2=5 & (1)\\\\ r_2+r_3=4 & (2)\\\\ r_3+r_1=3 & (3)\\end{cases}$$
  (1)+(2)+(3)：$2(r_1+r_2+r_3)=12\\Rightarrow r_1+r_2+r_3=6$。<br>
  得 $r_3=1,\\ r_1=2,\\ r_2=3$。圓 $O_1$ 半徑 <span class="cloze">2</span>，圓 $O_2$ 半徑 <span class="cloze">3</span>，圓 $O_3$ 半徑 <span class="cloze">1</span>（公分）。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">師說四：圓與切線關係</h4>
  <p>$\\triangle ABC$ 中 $\\angle C=90^\\circ$，$\\overline{AC}=b,\\overline{BC}=a$，$O$ 在 $\\overline{AB}$ 上，圓 $O$ 與 $\\overline{AC},\\overline{BC}$ 切於 $D,E$，求半徑 $r$。</p>
  <p class="mt-1">Sol）連 $OC,OD,OE$，$\\overline{OD}\\perp\\overline{AC}$、$\\overline{OE}\\perp\\overline{BC}$。<br>
  $\\triangle ABC=\\triangle AOC+\\triangle BOC$：$\\dfrac12ab=\\dfrac12br+\\dfrac12ar\\Rightarrow ab=r(a+b)$，<br>
  ∴ $r=$ <span class="cloze">$\\dfrac{ab}{a+b}$</span>。</p>
  <h4 class="font-bold mt-3 mb-2">演練四：皮帶長度</h4>
  <p>兩輪 $r_1=20,r_2=5$，$\\overline{O_1O_2}=30$，求皮帶長度。</p>
  <p class="mt-1">Sol）1. 直線段 $\\overline{AB}=\\overline{CD}=\\sqrt{30^2-(20-5)^2}=15\\sqrt3$。<br>
  2. 過 $O_2$ 作 $\\overline{O_2E}\\perp\\overline{O_1A}$，$\\overline{O_1E}=15=\\dfrac12\\overline{O_1O_2}$，故 $\\angle AO_1O_2=60^\\circ$，$\\angle AO_1C=120^\\circ$，大圓上弧所對圓心角 $240^\\circ$；小圓上弧圓心角 $120^\\circ$。<br>
  3. 大圓弧 $=2\\pi\\times20\\times\\dfrac{240}{360}=\\dfrac{80\\pi}{3}$，小圓弧 $=2\\pi\\times5\\times\\dfrac{120}{360}=\\dfrac{10\\pi}{3}$。<br>
  4. 皮帶長 $=2\\times15\\sqrt3+\\dfrac{80\\pi}{3}+\\dfrac{10\\pi}{3}=$ <span class="cloze">$30\\sqrt3+30\\pi$</span> 公分。</p>
</div>

<h3 class="font-bold text-lg mb-2">能力二：圓與三角形與四邊形的關係</h3>

<div class="${BC}">
  <h4 class="font-bold mb-2">一、三角形的外心與外接圓</h4>
  <ol class="list-decimal pl-5 space-y-1">
    <li>外心到三頂點等距離，且為 $\\triangle$ 外接圓的 <span class="cloze">圓心</span>（三邊中垂線交點）。</li>
    <li>若 $O$ 為 $\\triangle ABC$ 的外心：<br>
      $\\angle A<90^\\circ$：$\\angle BOC=$ <span class="cloze">$2\\angle A$</span>；<br>
      $\\angle A=90^\\circ$：$\\angle BOC=$ <span class="cloze">$180^\\circ$</span>；<br>
      $\\angle A>90^\\circ$：$\\angle BOC=$ <span class="cloze">$360^\\circ-2\\angle A$</span>。</li>
    <li>正 $\\triangle ABC$ 的外心：$\\angle AOB=\\angle BOC=\\angle COA=120^\\circ$。</li>
  </ol>
  ${SV(220, 130, '<circle cx="110" cy="65" r="55"/><polygon points="110,10 60,105 160,105"/><circle cx="110" cy="65" r="2" fill="currentColor"/><line x1="110" y1="65" x2="60" y2="105" stroke-dasharray="3"/><line x1="110" y1="65" x2="160" y2="105" stroke-dasharray="3"/><text x="108" y="8">A</text><text x="48" y="118">B</text><text x="160" y="118">C</text><text x="114" y="62">O</text>')}
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">二、三角形的內心與內切圓</h4>
  <ol class="list-decimal pl-5 space-y-1">
    <li>內心到三邊等距離，且為內切圓圓心（三內角平分線交點）。</li>
    <li>$I$ 為 $\\triangle ABC$ 內心：$\\angle BIC=90^\\circ+\\dfrac12\\angle A$。</li>
    <li>周長 $S$、內切圓半徑 $r$：
      <br>① $\\triangle AIB:\\triangle BIC:\\triangle CIA=\\overline{AB}:\\overline{BC}:\\overline{CA}$；
      <br>② $\\triangle ABC=\\dfrac12 Sr$。</li>
    <li>直角 $\\triangle ABC$（$\\angle C=90^\\circ$）：<br>
      內切圓半徑 $r=\\dfrac{\\text{兩股和}-\\text{斜邊}}{2}=\\dfrac{(\\overline{AC}+\\overline{BC})-\\overline{AB}}{2}$；<br>
      外接圓半徑 $R=\\dfrac12\\overline{AB}=\\dfrac12$ 斜邊長。</li>
  </ol>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">三、圓內接四邊形</h4>
  <p>四邊形 $ABCD$ 內接於圓：$\\angle A+\\angle C=180^\\circ$，$\\angle B+\\angle ADC=180^\\circ$，且外角 $\\angle CDF=\\angle B$（<span class="cloze">對角互補，外角等於內對角</span>）。</p>
  <p>※ 正方形、長方形和等腰梯形皆有一外接圓。</p>
  <h4 class="font-bold mt-3 mb-2">四、圓外切四邊形</h4>
  <p>四邊形 $ABCD$ 四邊與圓相切：$\\overline{AB}+\\overline{CD}=\\overline{AD}+\\overline{BC}$（<span class="cloze">對邊和相等</span>）。</p>
  <p>※ 正方形、菱形和鳶形皆有一內切圓。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">師說五：圓與三角形</h4>
  <p>等腰三角形底邊 12，腰 10，求內切圓半徑與外接圓半徑。</p>
  <p class="mt-1">Sol）周長 $=32$，底邊上的高 $\\overline{AD}=\\sqrt{10^2-6^2}=8$，面積 $=\\dfrac12\\times12\\times8=48$。<br>
  內切圓：$48=\\dfrac12\\times32\\times r\\Rightarrow r=$ <span class="cloze">3</span>。<br>
  外接圓：設 $R$，$R^2=6^2+(8-R)^2\\Rightarrow16R=100\\Rightarrow R=$ <span class="cloze">$\\dfrac{25}{4}$</span>。</p>
  <h4 class="font-bold mt-3 mb-2">演練五</h4>
  <p>$\\triangle ABC$ 中 $\\angle C=90^\\circ$，三邊切圓 $O$ 於 $E,F,G$（$E$ 在 $AB$ 上，$F$ 在 $BC$ 上，$G$ 在 $AC$ 上），半徑 5，$\\overline{OA}=13$，求 $\\overline{BE}$。</p>
  <p class="mt-1">Sol）$OFCG$ 為正方形，$\\overline{CF}=\\overline{CG}=5$。$\\overline{AE}=\\overline{AG}=\\sqrt{13^2-5^2}=12$。設 $\\overline{BE}=\\overline{BF}=x$。<br>
  $\\overline{AB}=12+x$，$\\overline{AC}=17$，$\\overline{BC}=5+x$。<br>
  $(12+x)^2=17^2+(5+x)^2\\Rightarrow14x=170\\Rightarrow x=$ <span class="cloze">$\\dfrac{85}{7}$</span>。</p>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">師說六：圓與四邊形</h4>
  <p>$ABCD$ 為圓 $O$ 的外切四邊形，$\\overline{AB}+\\overline{CD}=\\overline{BC}+\\overline{AD}=10$，面積 15，求半徑。</p>
  <p class="mt-1">Sol）周長 $=20$。四個小三角形面積和 $=\\dfrac12\\times20\\times r=15\\Rightarrow r=$ <span class="cloze">1.5</span>。</p>
  <h4 class="font-bold mt-3 mb-2">演練六</h4>
  <p>等腰梯形 $ABCD$ 外切於圓 $O$，$\\overline{AB}=\\overline{CD}$，$\\overline{AD}=3,\\overline{BC}=5$，求圓面積及斜線部分面積。</p>
  <p class="mt-1">Sol）1. $3+5=2\\overline{AB}\\Rightarrow\\overline{AB}=\\overline{CD}=4$。<br>
  2. 作高 $\\overline{AE}$：$\\overline{BE}=\\dfrac{5-3}{2}=1$，$\\overline{AE}=\\sqrt{4^2-1^2}=\\sqrt{15}$，圓半徑 $=\\dfrac{\\sqrt{15}}{2}$。<br>
  3. 圓面積 $=\\pi\\left(\\dfrac{\\sqrt{15}}{2}\\right)^2=$ <span class="cloze">$\\dfrac{15\\pi}{4}$</span>。<br>
  4. 斜線部分 $=\\dfrac12(3+5)\\sqrt{15}-\\dfrac{15\\pi}{4}=$ <span class="cloze">$4\\sqrt{15}-\\dfrac{15\\pi}{4}$</span>。</p>
</div>
`,

  traps: `
<ul class="space-y-2">
  <li class="${TP}">⚠️ 切線與圓只有一個交點，稱為「切點」，不是「接點」；切點與圓心的連線垂直切線，但切線本身不通過圓心。</li>
  <li class="${TP}">⚠️ 弦心距與弦長成反比：弦心距愈長，弦愈短；等弦才有等弦心距。</li>
  <li class="${TP}">⚠️ 外離的兩圓公切線共 4 條（外 2＋內 2）；外切 3 條；相交 2 條；內切 1 條；內離 0 條。</li>
  <li class="${TP}">⚠️ 外公切線口訣：外＝$\\sqrt{\\text{心}^2-\\text{差}^2}$；內公切線口訣：內＝$\\sqrt{\\text{心}^2-\\text{和}^2}$，千萬不要把「和、差」用反。</li>
  <li class="${TP}">⚠️ 兩圓相交時 $\\overline{O_1O_2}$ 垂直平分公弦 $\\overline{AB}$，但「連心線長」需判斷 $M$ 在兩圓心之間（相加）或同側（相減）。</li>
  <li class="${TP}">⚠️ 內切、外切時連心線長：外切＝半徑和；內切＝半徑差（大減小）；面積比要先開根號變成半徑比。</li>
  <li class="${TP}">⚠️ 三個兩兩外切圓：連心線長＝兩半徑和，列出三式相加除以 2 得三半徑總和，再兩兩相減。</li>
  <li class="${TP}">⚠️ 外心用「中垂線」，內心用「角平分線」；$\\angle BOC=2\\angle A$ 僅適用 $\\angle A<90^\\circ$（鈍角要用 $360^\\circ-2\\angle A$）。</li>
  <li class="${TP}">⚠️ 直角三角形：內切圓 $r=\\dfrac{\\text{兩股和}-\\text{斜邊}}{2}$，外接圓 $R=\\dfrac{\\text{斜邊}}{2}$，不要把兩者混淆。</li>
  <li class="${TP}">⚠️ 圓內接四邊形是「對角互補」；圓外切四邊形是「對邊和相等」，兩者條件不同。</li>
  <li class="${TP}">⚠️ 解題小偏方：遇到切線 → 連半徑得直角；遇到弦 → 作弦心距得直角三角形；遇到外切四邊形 → 面積＝$\\dfrac12\\times$ 周長 $\\times r$。</li>
  <li class="${TP}">⚠️ 過圓內一點 $P$ 的弦中，最長為直徑，最短為垂直於 $\\overline{OP}$ 的弦（弦長 $=2\\sqrt{r^2-\\overline{OP}^2}$）。</li>
  <li class="${TP}">⚠️ 矩形兩對角線等長，常用來把線段轉換成半徑（如 $\\overline{EF}=\\overline{OC}=a$）。</li>
</ul>
`,

  lab: `
<div class="${BC}">
  <h4 class="font-bold mb-2">🔵 計算機一：兩圓位置關係與公切線</h4>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <label>半徑 r₁<input id="c-r1" type="number" step="any" value="6" class="${IN}"></label>
    <label>半徑 r₂<input id="c-r2" type="number" step="any" value="3" class="${IN}"></label>
    <label>連心線長 d<input id="c-d" type="number" step="any" value="12" class="${IN}"></label>
  </div>
  <div id="c-out" class="text-sm space-y-1"></div>
  <svg id="c-svg" viewBox="0 0 400 140" class="w-full max-w-md mx-auto mt-2" fill="none" stroke="currentColor" stroke-width="1.5"></svg>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">📏 計算機二：弦長與弦心距／直線與圓</h4>
  <div class="grid grid-cols-2 gap-2 mb-2">
    <label>圓半徑 r<input id="k-r" type="number" step="any" value="13" class="${IN}"></label>
    <label>圓心到直線（弦）距離 d<input id="k-d" type="number" step="any" value="5" class="${IN}"></label>
  </div>
  <div id="k-out" class="text-sm space-y-1"></div>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">🔺 計算機三：三角形的內切圓與外接圓</h4>
  <div class="grid grid-cols-3 gap-2 mb-2">
    <label>邊 a<input id="t-a" type="number" step="any" value="13" class="${IN}"></label>
    <label>邊 b<input id="t-b" type="number" step="any" value="14" class="${IN}"></label>
    <label>邊 c<input id="t-c" type="number" step="any" value="15" class="${IN}"></label>
  </div>
  <div id="t-out" class="text-sm space-y-1"></div>
</div>
`,

  labInit(root) {
    var $ = function (s) { return root.querySelector(s); };
    var f = function (x) { return (Math.round(x * 1000) / 1000).toString(); };

    function circles() {
      var r1 = parseFloat($('#c-r1').value), r2 = parseFloat($('#c-r2').value), d = parseFloat($('#c-d').value);
      var out = $('#c-out'), svg = $('#c-svg');
      if (!(r1 > 0 && r2 > 0 && d >= 0)) { out.innerHTML = '請輸入正數半徑與非負的連心線長。'; svg.innerHTML = ''; return; }
      var R = Math.max(r1, r2), r = Math.min(r1, r2);
      var rel, ext, inn;
      var eps = 1e-9;
      if (d > R + r + eps) { rel = '外離'; ext = 2; inn = 2; }
      else if (Math.abs(d - (R + r)) <= eps) { rel = '外切'; ext = 2; inn = 1; }
      else if (d > R - r + eps) { rel = '相交於兩點'; ext = 2; inn = 0; }
      else if (Math.abs(d - (R - r)) <= eps && d > eps) { rel = '內切'; ext = 1; inn = 0; }
      else if (d < R - r - eps) { rel = '內離'; ext = 0; inn = 0; }
      else { rel = '同心圓（內離）'; ext = 0; inn = 0; }
      var html = '<div>位置關係：<b>' + rel + '</b>；外公切線 ' + ext + ' 條，內公切線 ' + inn + ' 條，共 <b>' + (ext + inn) + '</b> 條。</div>';
      if (d * d - (R - r) * (R - r) >= 0 && ext >= 2) html += '<div>外公切線段長 = √(d² − (r₁−r₂)²) = <b>' + f(Math.sqrt(d * d - (R - r) * (R - r))) + '</b></div>';
      if (inn >= 1 && d * d - (R + r) * (R + r) >= 0) html += '<div>內公切線段長 = √(d² − (r₁+r₂)²) = <b>' + f(Math.sqrt(d * d - (R + r) * (R + r))) + '</b></div>';
      if (rel === '外切') html += '<div>外公切線段長也等於 2√(r₁r₂) = <b>' + f(2 * Math.sqrt(r1 * r2)) + '</b></div>';
      html += '<div>相交臨界值：|r₁−r₂| = ' + f(R - r) + '，r₁+r₂ = ' + f(R + r) + '</div>';
      out.innerHTML = html;
      var total = r1 + d + r2, sc = Math.min(360 / Math.max(total, 1e-6), 120 / Math.max(r1, r2, 1e-6));
      var x1 = 20 + r1 * sc, x2 = x1 + d * sc, cy = 70;
      svg.innerHTML = '<circle cx="' + x1 + '" cy="' + cy + '" r="' + r1 * sc + '"/><circle cx="' + x2 + '" cy="' + cy + '" r="' + r2 * sc + '"/>' +
        '<line x1="' + x1 + '" y1="' + cy + '" x2="' + x2 + '" y2="' + cy + '" stroke-dasharray="4"/>' +
        '<circle cx="' + x1 + '" cy="' + cy + '" r="2" fill="currentColor"/><circle cx="' + x2 + '" cy="' + cy + '" r="2" fill="currentColor"/>';
    }

    function chord() {
      var r = parseFloat($('#k-r').value), d = parseFloat($('#k-d').value), out = $('#k-out');
      if (!(r > 0 && d >= 0)) { out.innerHTML = '請輸入正數 r 與非負的 d。'; return; }
      var rel, html = '';
      if (d < r) {
        rel = '相交於兩點（割線）'; var h = Math.sqrt(r * r - d * d);
        html += '<div>半弦長 = √(r² − d²) = <b>' + f(h) + '</b>，弦長 = <b>' + f(2 * h) + '</b></div>';
      } else if (d === r) { rel = '相切（切線）'; html += '<div>d = r，切點與圓心連線垂直於切線。</div>'; }
      else { rel = '不相交'; }
      out.innerHTML = '<div>直線與圓：<b>' + rel + '</b></div>' + html + (d < r ? '<div>若 d = 0，弦即為直徑 = ' + f(2 * r) + '（最長弦）。</div>' : '');
    }

    function tri() {
      var a = parseFloat($('#t-a').value), b = parseFloat($('#t-b').value), c = parseFloat($('#t-c').value), out = $('#t-out');
      if (!(a > 0 && b > 0 && c > 0) || a + b <= c || a + c <= b || b + c <= a) { out.innerHTML = '這三個長度無法構成三角形。'; return; }
      var s = (a + b + c) / 2, K = Math.sqrt(s * (s - a) * (s - b) * (s - c));
      var r = K / s, R = a * b * c / (4 * K);
      var sq = [a, b, c].sort(function (x, y) { return x - y; });
      var right = Math.abs(sq[0] * sq[0] + sq[1] * sq[1] - sq[2] * sq[2]) < 1e-9;
      var html = '<div>周長 = ' + f(2 * s) + '，面積（海龍公式）= <b>' + f(K) + '</b></div>' +
        '<div>內切圓半徑 r = 面積 ÷ (周長/2) = <b>' + f(r) + '</b></div>' +
        '<div>外接圓半徑 R = abc ÷ (4×面積) = <b>' + f(R) + '</b></div>';
      if (right) html += '<div>這是直角三角形：r = (兩股和 − 斜邊)/2 = ' + f((sq[0] + sq[1] - sq[2]) / 2) + '，R = 斜邊/2 = ' + f(sq[2] / 2) + '</div>';
      out.innerHTML = html;
    }

    ['#c-r1', '#c-r2', '#c-d'].forEach(function (id) { $(id).addEventListener('input', circles); });
    ['#k-r', '#k-d'].forEach(function (id) { $(id).addEventListener('input', chord); });
    ['#t-a', '#t-b', '#t-c'].forEach(function (id) { $(id).addEventListener('input', tri); });
    circles(); chord(); tri();
  },

  questions: [
    /* ===== Try！Try！迷思概念 ===== */
    { id: 'math20-1', src: '迷思概念', q: `判斷對錯：當兩圓外離時，公切線總數有 4 條。`, img: '', opts: ['○ 正確', '╳ 錯誤'], ans: 0,
      exp: `外離的兩圓有外公切線 2 條、內公切線 2 條，共 4 條，故敘述正確。` },
    { id: 'math20-2', src: '迷思概念', q: `判斷對錯：切線與圓的交點稱為接點，且必與圓心共線。`, img: '', opts: ['○ 正確', '╳ 錯誤'], ans: 1,
      exp: `切線與圓的交點稱為「切點」，而且是圓心與切點的連線垂直於切線，並非切線通過圓心，故敘述錯誤。` },
    { id: 'math20-3', src: '迷思概念', q: `判斷對錯：圓內的弦心距愈長，代表弦愈長。`, img: '', opts: ['○ 正確', '╳ 錯誤'], ans: 1,
      exp: `弦長 $=2\\sqrt{r^2-d^2}$，弦心距 $d$ 愈大，弦愈短，兩者成反比關係，故敘述錯誤。` },

    /* ===== 同步評量 1 ===== */
    { id: 'math20-4', src: '同步評量1', q: `已知兩等圓的半徑為 6 公分，若兩圓的外公切線長 13 公分，則兩圓的位置關係為何？`, img: '', opts: ['內切', '外切', '外離', '相交兩點'], ans: 2,
      exp: `兩等圓的外公切線長 $=\\sqrt{d^2-(6-6)^2}=d$，所以連心線長 $=13$。因 $13>6+6=12$，故兩圓外離。` },
    { id: 'math20-5', src: '同步評量1', q: `有大小兩圓，其面積比為 16：25，兩圓外切時，連心線長 18 公分，則兩圓內切時，其連心長是多少公分？`, img: '', opts: ['2', '3', '4', '5'], ans: 0,
      exp: `面積比 $16:25\\Rightarrow$ 半徑比 $4:5$，設半徑為 $4x,5x$。外切：$4x+5x=18\\Rightarrow x=2$，半徑 8、10。內切連心線長 $=10-8=2$ 公分。` },
    { id: 'math20-6', src: '同步評量1', q: `$\\overline{AB}$ 切圓 $O$ 於 $B$，$\\overline{AO}$ 交圓 $O$ 於 $C$，$\\overline{AB}=12$，$\\overline{OC}=5$，求 $\\overline{AC}$ 之長？`,
      img: SV(260, 120, '<circle cx="80" cy="55" r="45"/><line x1="80" y1="55" x2="180" y2="95"/><line x1="80" y1="100" x2="180" y2="100" stroke-width="0"/><line x1="110" y1="100" x2="190" y2="100" stroke-width="0"/><polyline points="80,100 235,100 80,55" /><text x="70" y="50">O</text><text x="72" y="115">B</text><text x="236" y="110">A</text><text x="115" y="75">C</text>'),
      opts: ['5', '8', '13', '15'], ans: 1,
      exp: `1. 連 $\\overline{OB}$，因 $\\overline{AB}$ 為切線，$\\overline{OB}\\perp\\overline{AB}$。<br>2. $\\overline{OB}=\\overline{OC}=5$，$\\overline{OA}=\\sqrt{12^2+5^2}=13$。<br>3. $\\overline{AC}=\\overline{OA}-\\overline{OC}=13-5=8$。` },
    { id: 'math20-7', src: '同步評量1', q: `直線 $L$ 交兩同心圓於 $A、C、D、B$ 四點，若 $\\overline{AB}$ 的弦心距是 5 公分，$\\overline{AB}=16$ 公分，$\\overline{CD}=12$ 公分，兩圓所圍成的環形區域面積為何？`,
      img: SV(240, 140, '<circle cx="120" cy="60" r="55"/><circle cx="120" cy="60" r="38"/><line x1="10" y1="100" x2="230" y2="100"/><line x1="120" y1="60" x2="120" y2="100"/><text x="115" y="55">O</text><text x="125" y="115">M</text>'),
      opts: ['$26\\pi$', '$27\\pi$', '$28\\pi$', '$29\\pi$'], ans: 2,
      exp: `$\\overline{OM}=5,\\ \\overline{AM}=8,\\ \\overline{CM}=6$。<br>$\\overline{OA}^2=8^2+5^2=89$，$\\overline{OC}^2=6^2+5^2=61$。<br>環形面積 $=\\pi(\\overline{OA}^2-\\overline{OC}^2)=\\pi(89-61)=28\\pi$（平方公分）。` },
    { id: 'math20-8', src: '同步評量1', q: `已知 $P$ 為圓 $O$ 內部一點，且 $\\overline{OP}=5$，而過 $P$ 點的諸弦中，最長的弦其長度為 26 公分，則最短的弦其長度為多少公分？`, img: '', opts: ['20', '24', '25', '26'], ans: 1,
      exp: `最長的弦是直徑，$r=\\dfrac12\\times26=13$。最短弦垂直於 $\\overline{OP}$，設其一端為 $A$，$\\overline{AP}=\\sqrt{13^2-5^2}=12$，所以最短弦 $=2\\times12=24$（公分）。` },

    /* ===== 同步評量 2 ===== */
    { id: 'math20-9', src: '同步評量2', q: `$COED$ 為矩形，$\\overline{CD}=4$，$\\overline{DE}=3$，$D$ 在圓 $O$ 上，求圓 $O$ 的周長？`, img: '', opts: ['$5\\pi$', '$10\\pi$', '$15\\pi$', '$20\\pi$'], ans: 1,
      exp: `連 $\\overline{OD}$（矩形的對角線），$\\overline{OE}=\\overline{CD}=4$，$\\overline{OD}=\\sqrt{4^2+3^2}=5$ 即半徑。周長 $=2\\times5\\times\\pi=10\\pi$。` },
    { id: 'math20-10', src: '同步評量2', q: `等腰梯形 $ABCD$ 外切於圓 $O$，其中 $\\overline{AD}\\parallel\\overline{BC}$，已知一腰 $\\overline{AB}=8$ 公分，則其中線長為多少公分？`, img: '', opts: ['2', '4', '6', '8'], ans: 3,
      exp: `圓外切四邊形對邊和相等：$\\overline{BC}+\\overline{AD}=\\overline{AB}+\\overline{CD}=8+8=16$。中線長 $=\\dfrac12(\\overline{BC}+\\overline{AD})=\\dfrac12\\times16=8$ 公分。` },
    { id: 'math20-11', src: '同步評量2', q: `$\\overline{AC}\\perp\\overline{BC}$，$\\overline{AC}=6$，$\\overline{BC}=8$，半圓 $O$ 之圓心在 $\\overline{BC}$ 上，半圓與 $\\overline{AB}$、$\\overline{AC}$ 分別相切，則斜線部分（$\\triangle ABC$ 扣掉半圓）之面積為多少平方單位？`,
      img: SV(260, 130, '<polygon points="20,110 240,110 240,30"/><path d="M 150 110 A 90 90 0 0 0 240 110" stroke-dasharray="0"/><text x="10" y="120">B</text><text x="242" y="125">C</text><text x="242" y="28">A</text><text x="195" y="108">O</text>'),
      opts: ['$24-\\dfrac72\\pi$', '$12-\\dfrac92$', '$24-\\dfrac92\\pi$', '$12-\\dfrac72\\pi$'], ans: 2,
      exp: `1. $\\overline{AB}=\\sqrt{6^2+8^2}=10$。<br>2. 設半徑為 $r$，$\\triangle ABC=\\triangle AOC+\\triangle AOB$：$24=\\dfrac12\\times6\\times r+\\dfrac12\\times10\\times r=8r\\Rightarrow r=3$。<br>3. 斜線面積 $=24-\\dfrac12\\pi\\times3^2=24-\\dfrac92\\pi$。` },
    { id: 'math20-12', src: '同步評量2', q: `圓外切四邊形 $ABCD$ 中，若 $\\overline{AB}=7$，$\\overline{CD}=10$，則 $\\overline{AD}+\\overline{BC}=$？`, img: '', opts: ['7', '10', '15', '17'], ans: 3,
      exp: `圓外切四邊形對邊和相等：$\\overline{AD}+\\overline{BC}=\\overline{CD}+\\overline{AB}=10+7=17$。` },
    { id: 'math20-13', src: '同步評量2', q: `在圓 $O$ 中，$\\overline{AB}$、$\\overline{AC}$ 是兩條弦，$\\overline{OM}\\perp\\overline{AB}$ 於 $M$，$\\overline{ON}\\perp\\overline{AC}$ 於 $N$。若 $\\overline{BC}=10$，求 $\\overline{MN}=$？`,
      img: SV(200, 150, '<circle cx="100" cy="75" r="60"/><polygon points="100,15 45,100 155,100" /><circle cx="100" cy="75" r="2" fill="currentColor"/><text x="97" y="12">A</text><text x="30" y="108">B</text><text x="155" y="108">C</text>'),
      opts: ['5', '4', '6', '3.5'], ans: 0,
      exp: `弦心距垂直平分弦，所以 $M$、$N$ 分別是 $\\overline{AB}$、$\\overline{AC}$ 的中點。由中點連線性質，$\\overline{MN}\\parallel\\overline{BC}$ 且 $\\overline{MN}=\\dfrac12\\overline{BC}=\\dfrac12\\times10=5$。` },

    /* ===== 實力檢測：基本觀念題 ===== */
    { id: 'math20-14', src: '基本觀念題', q: `兩圓內切，其半徑比為 3：4，連心長為 14，則較大之圓的半徑為何？`, img: '', opts: ['56', '46', '8', '6'], ans: 0,
      exp: `設兩圓半徑為 $3r,4r$。內切：$4r-3r=14\\Rightarrow r=14$，大圓半徑 $=4\\times14=56$。（原講義選項 (A) 為 56 的印刷誤差，此處已更正。）` },
    { id: 'math20-15', src: '基本觀念題', q: `設圓 $O$ 半徑為 $\\sqrt{23}$，圓心 $O$ 座標為 $(-2,3)$，直線 $L$ 方程式為 $y=-1$，則下列敘述何者正確？`, img: '',
      opts: ['$L$ 為圓 $O$ 的切線', '$L$ 為圓 $O$ 的割線', '$L$ 與圓 $O$ 不相交', '依題意無法確定 $L$ 與圓 $O$ 的位置關係'], ans: 1,
      exp: `圓心到 $L$ 的距離 $=|3-(-1)|=4$，而半徑 $\\sqrt{23}>4$（因 $23>16$），所以 $L$ 與圓相交於兩點，為圓 $O$ 的割線。` },
    { id: 'math20-16', src: '基本觀念題', q: `兩圓共有四條公切線，如果半徑分別為 11 公分、$K$ 公分，連心長 18 公分，則 $K$ 的範圍為何？`, img: '', opts: ['$0&lt;K<7$', '$11&lt;K<18$', '$6&lt;K<12$', '$0&lt;K<5$'], ans: 0,
      exp: `兩圓共有 4 條公切線 ⇒ 外離 ⇒ $18>11+K\\Rightarrow K<7$，又 $K>0$，所以 $0&lt;K<7$。` },
    { id: 'math20-17', src: '基本觀念題', q: `有兩個同心圓，大圓半徑為 10 公分，小圓面積為大圓面積的一半，若大圓的弦 $\\overline{AB}$ 與小圓相切，則 $\\overline{AB}$ 的長為？`,
      img: SV(200, 140, '<circle cx="100" cy="70" r="60"/><circle cx="100" cy="70" r="42"/><line x1="20" y1="112" x2="180" y2="112" stroke-width="0"/><line x1="25" y1="112" x2="175" y2="112"/><text x="95" y="68">O</text><text x="95" y="126">M</text>'),
      opts: ['13', '12', '$10\\sqrt3$', '$10\\sqrt2$'], ans: 3,
      exp: `設小圓半徑 $r$：$\\pi r^2=\\dfrac12\\times\\pi\\times10^2=50\\pi\\Rightarrow r^2=50$。切點 $M$ 為弦中點，$\\overline{AM}=\\sqrt{10^2-50}=5\\sqrt2$，所以 $\\overline{AB}=2\\times5\\sqrt2=10\\sqrt2$（公分）。` },
    { id: 'math20-18', src: '基本觀念題', q: `已知圓 $O$ 的半徑為 10，且圓心位於直角座標平面上的原點，則此圓與下列哪一條直線僅有一交點？`, img: '',
      opts: ['$x=10$', '$y=20$', '$x+y=10$', '$x-y+10=0$'], ans: 0,
      exp: `圓心到直線的距離等於 10 時相切。<br>(A) $x=10$：距離 $10=r$，相切。<br>(B) $y=20$：距離 $20>10$，不相交。<br>(C) $x+y=10$：距離 $\\dfrac{10}{\\sqrt2}\\approx7.07<10$，相交兩點。<br>(D) $x-y+10=0$：距離 $\\dfrac{10}{\\sqrt2}<10$，相交兩點。<br>所以答案為 (A)。` },
    { id: 'math20-19', src: '基本觀念題', q: `$\\overline{AB}$ 切圓 $O$ 於 $B$，$\\overline{AO}$ 交圓 $O$ 於 $C$，若 $\\overline{AB}=24$，$\\overline{AC}=18$，則圓 $O$ 之面積為何？`, img: '',
      opts: ['$81\\pi$', '$64\\pi$', '$49\\pi$', '$25\\pi$'], ans: 2,
      exp: `設半徑 $r$，$\\overline{OB}\\perp\\overline{AB}$，$\\overline{OA}=18+r$。<br>$(18+r)^2=r^2+24^2\\Rightarrow324+36r=576\\Rightarrow r=7$。<br>面積 $=\\pi\\times7^2=49\\pi$。（亦可用切割線性質 $24^2=18\\times(18+2r)$。）` },
    { id: 'math20-20', src: '基本觀念題', q: `$\\overline{AB}\\perp\\overline{BC}$，且 $\\overline{AB}$、$\\overline{BC}$ 為圓 $O$ 之切線，$D$、$E$ 為切點。$\\overline{AB}=6$，$\\overline{BC}=8$，$O$ 在 $\\overline{AC}$ 上，則圓 $O$ 之半徑為多少？`, img: '',
      opts: ['4', '5', '$\\dfrac{48}{5}$', '$\\dfrac{24}{7}$'], ans: 3,
      exp: `連 $\\overline{OD}$、$\\overline{OE}$，$\\overline{OD}\\perp\\overline{AB}$，$\\overline{OE}\\perp\\overline{BC}$，$\\overline{OD}=\\overline{OE}=r$。<br>$O$ 在 $\\overline{AC}$ 上，$\\triangle ABC=\\triangle AOB+\\triangle BOC$：$\\dfrac12\\times6\\times r+\\dfrac12\\times8\\times r=\\dfrac12\\times6\\times8$，即 $7r=24$，所以 $r=\\dfrac{24}{7}$。` },
    { id: 'math20-21', src: '基本觀念題', q: `某國中髮型圖示：圓中 $\\triangle ABC$ 內接於圓，（甲）圖中 $\\overline{AB}=\\dfrac12\\overline{BC}$，（乙）圖中 $\\overline{AB}=\\overline{BC}$，（丙）圖中 $\\overline{AB}=3\\overline{BC}$，哪一種髮型頭髮部分（斜線）的面積最大？`, img: '',
      opts: ['甲', '乙', '丙', '都一樣大'], ans: 2,
      exp: `頭髮部分＝圓內扣掉 $\\triangle ABC$ 的相關區域，故 $\\triangle ABC$ 面積愈小，斜線面積愈大。比較三圖，（丙）圖中的 $\\triangle ABC$ 面積最小，所以（丙）頭髮面積最大。` },
    { id: 'math20-22', src: '基本觀念題', q: `有一正方形 $ABCD$，若邊長 $\\overline{AB}=8$，則此正方形的內切圓面積＝？`, img: '', opts: ['$36\\pi$', '$24\\pi$', '$16\\pi$', '$9\\pi$'], ans: 2,
      exp: `正方形內切圓直徑 $=$ 邊長 $=8$，半徑 $=4$。面積 $=\\pi\\times4^2=16\\pi$（平方單位）。` },
    { id: 'math20-23', src: '基本觀念題', q: `圓 $O$ 與 $x$ 軸相切於 $(1,0)$，交 $y$ 軸於 $A(0,\\,4+\\sqrt{15})$、$B(0,\\,4-\\sqrt{15})$，則圓 $O$ 之面積為？`, img: '', opts: ['$14\\pi$', '$15\\pi$', '$16\\pi$', '$17\\pi$'], ans: 2,
      exp: `$\\overline{AB}$ 的中點為 $(0,4)$，圓心在 $\\overline{AB}$ 的中垂線上，所以圓心 $y$ 座標為 4；又與 $x$ 軸切於 $(1,0)$，圓心為 $(1,4)$，半徑 $=4$。<br>驗算：圓心到 $y$ 軸距離 1，半弦長 $\\sqrt{15}$，$r^2=1+15=16$。面積 $=16\\pi$。` },

    /* ===== 溫故歷屆基測試題 ===== */
    { id: 'math20-24', src: '歷屆基測', q: `【91 基測二】$\\overline{AP}$ 切圓 $O$ 於 $P$ 點，$\\overline{AP}=4$、$\\overline{AO}=4\\sqrt2$，求灰色部分（$\\triangle AOP$ 扣掉扇形 $POQ$）的面積？`,
      img: SV(260, 130, '<circle cx="150" cy="45" r="40"/><line x1="40" y1="85" x2="240" y2="85"/><line x1="150" y1="45" x2="150" y2="85"/><line x1="150" y1="45" x2="110" y2="85"/><text x="145" y="40">O</text><text x="150" y="100">P</text><text x="100" y="100">A</text>'),
      opts: ['$8-2\\pi$', '$8-4\\pi$', '$16-2\\pi$', '$16-4\\pi$'], ans: 0,
      exp: `1. $\\overline{OP}\\perp\\overline{AP}$，$\\overline{OP}=\\sqrt{(4\\sqrt2)^2-4^2}=\\sqrt{16}=4$。<br>2. $\\triangle AOP$ 為 $45^\\circ$-$45^\\circ$-$90^\\circ$ 三角形，$\\angle POQ=45^\\circ$。<br>3. 灰色面積 $=\\dfrac{4\\times4}{2}-\\pi\\times4^2\\times\\dfrac{45}{360}=8-2\\pi$。` },
    { id: 'math20-25', src: '歷屆基測', q: `【91 基測二】直線 $L$ 與 $\\overline{OA}$ 垂直，垂足為 $A$，$\\overline{OA}=10$。現以 $O$ 為圓心，$r$ 為半徑作一圓，請問當 $r$ 為下列哪一個值時，可使 $L$ 為此圓的割線？`, img: '', opts: ['5', '8', '10', '13'], ans: 3,
      exp: `圓心 $O$ 到 $L$ 的距離為 $\\overline{OA}=10$。$L$ 為割線需 $r>10$，只有 $r=13$ 符合。` },
    { id: 'math20-26', src: '歷屆基測', q: `【94 基測一】圓的圓心為原點 $O$，半徑為 $a$；$A$、$F$ 兩點在 $x$ 軸上，直線 $\\overline{AB}$ 方程式為 $x+y=b$，且 $b>a$。若 $\\overline{AB}$ 與圓 $O$ 交於 $C$、$D$ 兩點，且 $\\overline{CF}\\perp\\overline{OA}$，$\\overline{CE}\\perp\\overline{OB}$。矩形 $OFCE$ 中，對角線 $\\overline{EF}=$？`, img: '',
      opts: ['$a$', '$b$', '$\\dfrac{a+b}{2}$', '$\\dfrac{\\sqrt{a^2+b^2}}{2}$'], ans: 0,
      exp: `矩形兩對角線等長。$OFCE$ 為矩形，$\\overline{EF}=\\overline{OC}$，而 $C$ 在圓上，$\\overline{OC}=a$，所以 $\\overline{EF}=a$。` },
    { id: 'math20-27', src: '歷屆基測', q: `【92 基測一】將一條繩子緊緊圈住三個伍元硬幣（兩兩相切），若伍元硬幣的半徑是 1 公分，則圈住這三個硬幣的繩子長度是多少公分？`,
      img: SV(220, 160, '<circle cx="70" cy="110" r="25"/><circle cx="150" cy="110" r="25"/><circle cx="110" cy="45" r="25"/>'),
      opts: ['9', '12', '$\\pi+6$', '$2\\pi+6$'], ans: 3,
      exp: `繩子分成三段圓心角各 $120^\\circ$ 的弧，加上三條連心線（每條長 $1+1=2$）。<br>弧長總和 $=3\\times2\\pi\\times1\\times\\dfrac{120}{360}=2\\pi$，直線段 $=3\\times2=6$。<br>繩長 $=2\\pi+6$（公分）。` },
    { id: 'math20-28', src: '歷屆基測', q: `【95 基測一】圓及長方形 $ABCD$，其中 $A、B、C、D$ 四點皆在圓上且 $\\overline{BC}>\\overline{CD}$。今分別以 $\\overline{BC}$、$\\overline{CD}$ 為邊長作甲、乙兩正方形。若圓半徑為 1.5 公分，則甲、乙面積和為多少平方公分？`, img: '', opts: ['4.5', '6', '7.5', '9'], ans: 3,
      exp: `$\\angle BCD=90^\\circ$ ⇒ $\\overline{BD}$ 為直徑 $=3$。<br>甲＋乙面積 $=\\overline{BC}^2+\\overline{CD}^2=\\overline{BD}^2=3^2=9$。` },
    { id: 'math20-29', src: '歷屆基測', q: `【90 基測一】若平面上圓 $O_1$ 與圓 $O_2$ 的半徑各為 2 公分及 4 公分，且 $\\overline{O_1O_2}=7$ 公分，則兩圓的位置關係為何？`, img: '',
      opts: ['內離', '外切', '外離', '相交於兩點'], ans: 2,
      exp: `$\\overline{O_1O_2}=7>r_1+r_2=2+4=6$，所以兩圓外離。` },
    { id: 'math20-30', src: '歷屆基測', q: `【95 基測一】$\\triangle ABC$ 中，$\\overline{AB}=3$，$\\overline{AC}=4$，$\\overline{BC}=5$，若三直線 $AB$、$AC$、$BC$ 分別與圓 $O$ 切於 $D$、$E$、$F$ 三點（圓在三角形外，切於 $AB$、$AC$ 的延長線），則 $\\overline{BE}=$？`, img: '',
      opts: ['6', '$\\dfrac{25}{3}$', '$\\sqrt{45}$', '$\\sqrt{72}$'], ans: 2,
      exp: `切線長相等：$\\overline{BD}=\\overline{BF}$，$\\overline{CF}=\\overline{CE}$，$\\overline{AD}=\\overline{AE}$。<br>設 $\\overline{BD}=\\overline{BF}=x$，則 $\\overline{CF}=\\overline{CE}=5-x$。<br>$\\overline{AD}=3+x$，$\\overline{AE}=4+(5-x)$，由 $\\overline{AD}=\\overline{AE}$：$3+x=9-x\\Rightarrow x=3$，$\\overline{AE}=6$。<br>因 $3^2+4^2=5^2$，$\\angle A=90^\\circ$，所以 $\\overline{BE}=\\sqrt{3^2+6^2}=\\sqrt{45}$。` },
    { id: 'math20-31', src: '歷屆基測', q: `【93 基測一】$O$ 為圓心，弦 $\\overline{AC}$ 與弦 $\\overline{BD}$ 在圓內（皆過圓心 $O$，交於 $O$），則下列哪一個敘述是正確的？`, img: '',
      opts: ['$O$ 是 $\\triangle PCD$ 的外心', '$O$ 是 $\\triangle APC$ 的外心', '$O$ 是 $\\triangle ACD$ 的外心', '$O$ 是 $\\triangle BCD$ 的外心'], ans: 2,
      exp: `外心 ⇒ 三角形外接圓的圓心，三頂點必須在圓上。$\\triangle ACD$ 的三個頂點 $A、C、D$ 都在圓 $O$ 上，且 $O$ 到三頂點等距，所以 $O$ 是 $\\triangle ACD$ 的外心。（$P$ 不在圓上，故 (A)(B) 不對。）` },
    { id: 'math20-32', src: '歷屆基測', q: `【92 基測二】圓上三弦 $\\overline{AB}$、$\\overline{CD}$、$\\overline{EF}$，欲在圓內找一點，使其到三弦的距離相等。下列四種作法，哪一種最正確？`, img: '',
      opts: ['作 $\\overline{AB}$ 中垂線與 $\\overline{CD}$ 中垂線的交點', '作 $\\angle FAB$ 角平分線與 $\\angle ABC$ 角平分線的交點', '取 $\\overline{AB}$、$\\overline{CD}$、$\\overline{EF}$ 中點 $M、N、L$，作 $\\overline{MN}$ 中垂線與 $\\overline{ML}$ 中垂線的交點', '分別延長 $\\overline{AB}$ 與 $\\overline{CD}$ 交於 $P$，延長 $\\overline{AB}$ 與 $\\overline{EF}$ 交於 $Q$，作 $\\angle P$ 角平分線與 $\\angle Q$ 角平分線的交點'], ans: 3,
      exp: `到兩直線等距離的點在兩直線夾角的角平分線上。<br>(1) 到 $\\overline{AB}$、$\\overline{EF}$ 等距 ⇒ 在 $\\angle Q$ 的角平分線上；<br>(2) 到 $\\overline{AB}$、$\\overline{CD}$ 等距 ⇒ 在 $\\angle P$ 的角平分線上。<br>兩角平分線的交點即為所求（三角形 $PQ$ 與三弦所圍的內心）。` },
    { id: 'math20-33', src: '歷屆基測', q: `【91 基測一】拱橋下緣呈一弧形，當洞頂至水面距離為 90 公分時，量得洞內水面寬為 240 公分。後因久旱不雨，水面下降，使得拱橋下緣呈半圓，這時橋洞內的水面寬度變為多少公分？`,
      img: SV(260, 130, '<path d="M 30 110 A 100 100 0 0 1 230 110"/><line x1="10" y1="110" x2="250" y2="110"/><line x1="130" y1="10" x2="130" y2="110" stroke-dasharray="3"/><text x="135" y="62">r</text><text x="115" y="125">O</text>'),
      opts: ['240', '250', '260', '270'], ans: 1,
      exp: `設半圓半徑為 $r$，$O$ 在水面（半圓時）。原水面距洞頂 90，原水面半寬 120，圓心到原水面距離 $r-90$。<br>直角 $\\triangle OAB$：$r^2=120^2+(r-90)^2\\Rightarrow0=14400-180r+8100\\Rightarrow r=125$。<br>水面寬 $=2\\times125=250$（公分）。` },

    /* ===== 模擬基測試題 ===== */
    { id: 'math20-34', src: '模擬基測', q: `若兩圓的半徑分別為 $m$、$n$（$m>n$），$d$ 為連心線長，且 $m^2+d^2-n^2=2md$，則兩圓位置關係為何？`, img: '',
      opts: ['外離', '相交於兩點', '內離', '外切或內切'], ans: 3,
      exp: `$m^2-2md+d^2-n^2=0\\Rightarrow(m-d)^2-n^2=0\\Rightarrow(m-d+n)(m-d-n)=0$。<br>所以 $d=m+n$（外切）或 $d=m-n$（內切）。` },
    { id: 'math20-35', src: '模擬基測', q: `圓 $O_1$、$O_2$ 相交於 $A$、$B$ 兩點，過 $B$ 點作一平行於連心線 $\\overline{O_1O_2}$ 的直線，分別交兩圓於 $C$、$D$，若 $\\overline{O_1O_2}=16$，則 $\\overline{CD}=$？`, img: '',
      opts: ['32', '36', '48', '64'], ans: 0,
      exp: `$\\overline{O_1O_2}$ 垂直平分公弦 $\\overline{AB}$，故 $\\overline{AM}=\\overline{BM}$（$M$ 為交點）。又 $O_1$、$O_2$ 分別是 $\\overline{AC}$、$\\overline{AD}$ 的中點（$\\angle ABC=\\angle ABD=90^\\circ$，$\\overline{AC}$、$\\overline{AD}$ 為直徑），所以 $\\overline{O_1O_2}$ 為 $\\triangle ACD$ 的中位線，$\\overline{CD}=2\\overline{O_1O_2}=32$。` },
    { id: 'math20-36', src: '模擬基測', q: `有大小兩圓，小圓面積是大圓面積的 9%，兩圓內切時，連心線長 7 公分，則兩圓外切時，連心線長？`, img: '', opts: ['12', '14', '13', '15'], ans: 2,
      exp: `面積比 $=9\\%=\\dfrac{9}{100}\\Rightarrow$ 半徑比 $=\\dfrac{3}{10}$。設 $r_小=3k,\\ r_大=10k$。<br>內切：$10k-3k=7k=7\\Rightarrow k=1$，半徑 3、10。<br>外切連心線長 $=3+10=13$（公分）。` },
    { id: 'math20-37', src: '模擬基測', q: `圓 $O_1$ 的半徑為 6，圓 $O_2$ 半徑為 3，$\\overline{O_1O_2}=16$，則外公切線長 $\\overline{AB}=$？`, img: '',
      opts: ['$\\sqrt{241}$', '$\\sqrt{243}$', '$7\\sqrt5$', '$\\sqrt{247}$'], ans: 3,
      exp: `外公切線長 $=\\sqrt{\\overline{O_1O_2}^2-(r_1-r_2)^2}=\\sqrt{16^2-(6-3)^2}=\\sqrt{256-9}=\\sqrt{247}$。` },
    { id: 'math20-38', src: '模擬基測', q: `如圖，$\\overline{KQ}=12$，圓 $O_1$ 的半徑為 8，圓 $O_2$ 半徑為 3，$\\overline{KQ}$ 為外公切線段，則連心線 $\\overline{O_1O_2}=$？`, img: '',
      opts: ['13', '12', '10', '9'], ans: 0,
      exp: `外公切線長：$\\overline{KQ}^2=\\overline{O_1O_2}^2-(r_1-r_2)^2$，所以 $\\overline{O_1O_2}=\\sqrt{12^2+(8-3)^2}=\\sqrt{169}=13$。` },
    { id: 'math20-39', src: '模擬基測', q: `圓中所有「長度為半徑的 $\\dfrac65$ 倍」的弦，其中點形成另一個圓，則此圓面積為原來大圓面積的幾倍？`, img: '',
      opts: ['$\\dfrac14$', '$\\dfrac49$', '$\\dfrac{9}{25}$', '$\\dfrac{16}{25}$'], ans: 3,
      exp: `設圓半徑 $r$，弦 $\\overline{AB}=\\dfrac65r$，$\\overline{AM}=\\dfrac35r$。<br>弦心距 $\\overline{OM}=\\sqrt{r^2-\\left(\\dfrac35r\\right)^2}=\\dfrac45r$，此即新圓半徑。<br>面積比 $=\\left(\\dfrac45\\right)^2=\\dfrac{16}{25}$。` },
    { id: 'math20-40', src: '模擬基測', q: `兩圓半徑分別為 $a$、$b$（$a>b$），連心線長為 $c$，若 $a^2-b^2+c^2-2ac<0$，則此兩圓關係為何？`, img: '',
      opts: ['相切', '相交於兩點', '不相交', '無法判斷'], ans: 1,
      exp: `$a^2-2ac+c^2-b^2<0\\Rightarrow(a-c)^2-b^2<0\\Rightarrow(a-c+b)(a-c-b)<0$。<br>即 $a+b-c$ 與 $a-b-c$ 異號。因 $a>b$ 且 $(a+b-c)>(a-b-c)$，所以 $a+b-c>0$ 且 $a-b-c<0$，即 $a-b&lt;c&lt;a+b$，兩圓相交於兩點。` },
    { id: 'math20-41', src: '模擬基測', q: `有厚度相同的 $A、B、C、D$ 四種硬幣，直徑分別為 5、4、3、2 公分，欲投入一個撲滿中，結果 $A$ 種硬幣無法投入。已知該硬幣圓心距離撲滿入口 2 公分（硬幣卡在入口），試問哪幾種硬幣可以投入該撲滿？`,
      img: SV(220, 120, '<path d="M 10 70 L 70 70 M 150 70 L 210 70"/><circle cx="110" cy="40" r="35"/><line x1="70" y1="70" x2="150" y2="70" stroke-dasharray="3"/><line x1="110" y1="40" x2="110" y2="70"/><text x="115" y="60">2</text>'),
      opts: ['只有 $B、C$', '只有 $D、B$', '只有 $C、D$', '只有 $D$'], ans: 2,
      exp: `$A$ 卡住時，圓心距入口 2，半徑 2.5，半弦長 $=\\sqrt{2.5^2-2^2}=1.5$，入口寬 $=2\\times1.5=3$ 公分。<br>硬幣直徑 $\\le3$ 才能投入：$C$（3）、$D$（2）可以，$B$（4）、$A$（5）不行。` },
    { id: 'math20-42', src: '模擬基測', q: `長方形 $OACB$ 的頂點 $O$ 為圓心，頂點 $B$ 在圓上，其對角線 $\\overline{AC}=5$，$\\overline{CD}=2$，則圓 $O$ 的半徑為多少？`, img: '',
      opts: ['3', '5', '7', '6'], ans: 1,
      exp: `矩形兩對角線等長：$\\overline{OB}=\\overline{AC}=5$。而 $B$ 在圓上，$\\overline{OB}$ 為半徑，所以半徑 $=5$。` },
    { id: 'math20-43', src: '模擬基測', q: `座標平面上，直線 $L$ 通過 $A(3,0)$、$B(0,4)$ 兩點，有一半徑為 $r$ 的圓 $O$，圓心是原點。已知直線 $L$ 和圓 $O$ 相切，求 $r=$？`,
      img: SV(220, 160, '<line x1="10" y1="130" x2="210" y2="130"/><line x1="40" y1="10" x2="40" y2="150"/><line x1="40" y1="30" x2="130" y2="130"/><circle cx="40" cy="130" r="2" fill="currentColor"/><text x="25" y="145">O</text><text x="132" y="145">A(3,0)</text><text x="45" y="28">B(0,4)</text>'),
      opts: ['2.4', '2.5', '3', '3.2'], ans: 0,
      exp: `$\\overline{OA}=3,\\ \\overline{OB}=4,\\ \\angle AOB=90^\\circ\\Rightarrow\\overline{AB}=5$。作 $\\overline{OC}\\perp\\overline{AB}$，$\\overline{OC}$ 即為半徑。<br>$\\triangle AOB=\\dfrac12\\times5\\times\\overline{OC}=\\dfrac12\\times3\\times4\\Rightarrow\\overline{OC}=2.4$，所以 $r=2.4$。` },

    /* ===== 進階演練題 ===== */
    { id: 'math20-44', src: '進階演練題', q: `將半徑為 2 的半圓 $AB$ 分成 6 等分，設等分點依序為 $P_1,P_2,P_3,P_4,P_5$，則五個弦長的平方和 $\\overline{AP_1}^2+\\overline{AP_2}^2+\\overline{AP_3}^2+\\overline{AP_4}^2+\\overline{AP_5}^2=$？`,
      img: SV(260, 120, '<path d="M 20 100 A 100 100 0 0 1 240 100"/><line x1="20" y1="100" x2="240" y2="100"/><text x="10" y="112">A</text><text x="242" y="112">B</text>'),
      opts: ['20', '40', '60', '70'], ans: 1,
      exp: `直徑 $\\overline{AB}=4$。因 $\\angle AP_kB=90^\\circ$，且對稱性：$\\overline{AP_5}=\\overline{BP_1}$，$\\overline{AP_4}=\\overline{BP_2}$。<br>$\\overline{AP_1}^2+\\overline{AP_5}^2=\\overline{AP_1}^2+\\overline{BP_1}^2=\\overline{AB}^2=16$；<br>$\\overline{AP_2}^2+\\overline{AP_4}^2=\\overline{AP_2}^2+\\overline{BP_2}^2=16$；<br>$\\overline{AP_3}^2=\\overline{AO}^2+\\overline{OP_3}^2=4+4=8$（$P_3$ 為弧中點，$\\overline{OP_3}\\perp\\overline{AB}$）。<br>總和 $=16+16+8=40$。` },
    { id: 'math20-45', src: '進階演練題', q: `四個外切等圓（排成 2×2，相鄰兩圓相切），若不相切兩圓（對角）的最短距離 $d$ 都是 10 公分，則圓的半徑 $r=$？（公分）`,
      img: SV(220, 130, '<circle cx="75" cy="40" r="30"/><circle cx="135" cy="40" r="30"/><circle cx="75" cy="100" r="30"/><circle cx="135" cy="100" r="30"/>'),
      opts: ['$3-3\\sqrt2$', '$3+3\\sqrt2$', '$5-5\\sqrt2$', '$5+5\\sqrt2$'], ans: 3,
      exp: `四個圓心連成邊長 $2r$ 的正方形，對角線 $=2r\\sqrt2$。<br>對角兩圓的最短距離 $d=2r\\sqrt2-2r=2r(\\sqrt2-1)=10$。<br>$r=\\dfrac{5}{\\sqrt2-1}=5(\\sqrt2+1)=5+5\\sqrt2$（公分）。<br>（另解：$\\triangle ABC$ 中 $\\overline{AC}=2r+10$，$(2r+10)^2=2(2r)^2\\Rightarrow r^2-10r-25=0$，取正根 $r=5+5\\sqrt2$。）` },
    { id: 'math20-46', src: '進階演練題', q: `有大小兩圓，外切時的連心線長是內切時的 2 倍，則此兩圓的面積比為何？`, img: '', opts: ['2：1', '3：1', '4：1', '9：1'], ans: 3,
      exp: `設外切、內切連心線長分別為 $2x,\\ x$，半徑為 $a>b$：<br>$$\\begin{cases}a+b=2x\\\\ a-b=x\\end{cases}\\Rightarrow a=\\dfrac32x,\\ b=\\dfrac12x$$<br>面積比 $=\\pi\\left(\\dfrac32x\\right)^2:\\pi\\left(\\dfrac12x\\right)^2=\\dfrac94:\\dfrac14=9:1$。` },
    { id: 'math20-47', src: '進階演練題', q: `圓 $O$ 中，$\\overline{AB}=8$ 公分，$\\overline{CD}=6$ 公分，且 $\\overline{OM}\\perp\\overline{AB}$，$\\overline{ON}\\perp\\overline{CD}$，若 $\\overline{OM}=3$ 公分，則 $\\overline{ON}=$？`, img: '',
      opts: ['3 公分', '4 公分', '5 公分', '6 公分'], ans: 1,
      exp: `$\\overline{AM}=\\dfrac12\\overline{AB}=4$，$\\overline{OA}=\\sqrt{3^2+4^2}=5$（半徑）。<br>$\\overline{CN}=\\dfrac12\\overline{CD}=3$，$\\overline{OC}=5$，所以 $\\overline{ON}=\\sqrt{5^2-3^2}=4$ 公分。` },
    { id: 'math20-48', src: '進階演練題', q: `相交兩圓的半徑分別是 $\\sqrt7-1$ 和 $\\sqrt7+1$，連心線的長是 $d$，則 $d$ 可取的整數有幾個？`, img: '', opts: ['1 個', '2 個', '3 個', '4 個'], ans: 2,
      exp: `相交：$r_大-r_小&lt;d&lt;r_大+r_小$。<br>$(\\sqrt7+1)-(\\sqrt7-1)=2&lt;d<(\\sqrt7+1)+(\\sqrt7-1)=2\\sqrt7\\approx5.29$。<br>整數 $d=3,4,5$，共 3 個。` },
    { id: 'math20-49', src: '進階演練題', q: `若兩圓的半徑分別為 $R、r$（$R>r$），$d$ 為連心線的長，且 $R^2+d^2-r^2=2Rd$，則兩圓位置為？`, img: '',
      opts: ['外切', '內切', '內切或外切', '外離或內離'], ans: 2,
      exp: `$R^2-2Rd+d^2-r^2=0\\Rightarrow(R-d)^2-r^2=0\\Rightarrow(R-d+r)(R-d-r)=0$。<br>所以 $d=R+r$（外切）或 $d=R-r$（內切）。（講義印刷中 $d^2$ 的正負號遺漏，依解答應為 $+d^2$。）` },
    { id: 'math20-50', src: '進階演練題', q: `圓 $O$ 與 $\\triangle PQR$ 的三邊交於 $A、B、C、D、E、F$，若圓 $O$ 的半徑為 5 公分，$\\overline{PQ}=13$，$\\overline{QR}=14$，$\\overline{RP}=15$，$\\overline{AB}=\\overline{CD}=\\overline{EF}=6$，則 $\\triangle PQR$ 面積為？（平方公分）`,
      img: SV(240, 160, '<polygon points="120,10 20,140 220,140"/><circle cx="120" cy="95" r="50"/><text x="115" y="8">P</text><text x="8" y="150">Q</text><text x="222" y="150">R</text>'),
      opts: ['84', '74', '64', '54'], ans: 0,
      exp: `三弦等長 6，弦心距皆為 $\\sqrt{5^2-3^2}=4$，即 $O$ 到三邊距離都是 4（$O$ 為內心，內切圓半徑 4）。<br>$\\triangle PQR=\\triangle POQ+\\triangle QOR+\\triangle ROP=\\dfrac12\\times4\\times(13+14+15)=84$（平方公分）。` },
    { id: 'math20-51', src: '進階演練題', q: `$\\overline{AD}$、$\\overline{AE}$、$\\overline{BC}$ 分別切圓於 $D、E、F$，若切線 $\\overline{AD}$、$\\overline{AE}$ 之長均為 8 公分，則 $\\triangle ABC$ 之週長為？`,
      img: SV(260, 120, '<line x1="10" y1="100" x2="240" y2="100"/><line x1="10" y1="100" x2="210" y2="30"/><circle cx="150" cy="70" r="30"/><text x="2" y="115">A</text><text x="95" y="62">B</text><text x="155" y="115">C</text>'),
      opts: ['13', '14', '15', '16'], ans: 3,
      exp: `切線長相等：$\\overline{BF}=\\overline{BD}$，$\\overline{CF}=\\overline{CE}$。<br>週長 $=\\overline{AB}+\\overline{BF}+\\overline{CF}+\\overline{AC}=\\overline{AB}+\\overline{BD}+\\overline{CE}+\\overline{AC}=\\overline{AD}+\\overline{AE}=8+8=16$ 公分。` },
    { id: 'math20-52', src: '進階演練題', q: `一正三角形的邊長為 6 公分，今有一銅板，半徑為 1 公分，在三角形外，緊沿周界移動一周，則其所經過區域面積為？`,
      img: SV(220, 150, '<polygon points="110,30 40,120 180,120" stroke-dasharray="3"/><polygon points="110,10 20,130 200,130" opacity="0.5"/>'),
      opts: ['$(18+\\pi)$ 平方公分', '$(18+4\\pi)$ 平方公分', '$(36+\\pi)$ 平方公分', '$(36+4\\pi)$ 平方公分'], ans: 3,
      exp: `圓板所經區域 $=$ 3 個矩形 $+$ 3 個扇形。<br>每個矩形為 $6\\times2$（邊長 6、寬為直徑 2），3 個共 $3\\times12=36$。<br>每個扇形半徑 2、圓心角 $120^\\circ$（三角形外角），3 個共 $3\\times\\pi\\times2^2\\times\\dfrac{120}{360}=4\\pi$。<br>總面積 $=36+4\\pi$（平方公分）。` },
    { id: 'math20-53', src: '進階演練題', q: `圓 $A$ 與兩軸交於 $(0,0)$、$(12,0)$、$(0,8)$ 三點，則圓心 $A$ 點的座標為何？`, img: '',
      opts: ['$(4,4)$', '$(6,4)$', '$(4,6)$', '$(6,6)$'], ans: 1,
      exp: `$\\angle xOy=90^\\circ$，圓周角 $90^\\circ$ 所對的弦為直徑，所以 $(12,0)$ 與 $(0,8)$ 的連線是直徑，圓心為其中點：$x=\\dfrac{0+12}{2}=6$，$y=\\dfrac{0+8}{2}=4$，即 $A(6,4)$。` }
  ]
};
