window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

window.MATH_DATA.math19 = {
  notes: `
<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">Unit 19 相似形</h3>
  <p class="font-semibold mb-1">能力指標</p>
  <ul class="list-disc pl-5 space-y-1">
    <li>（S－4－11、S－4－15）能根據平行線截線性質作推理。</li>
    <li>（S－4－12）能對簡單的相似多邊形指出對應邊成比例、對應角相等性質。</li>
    <li>（S－4－13）能理解三角形的相似性質。</li>
    <li>（S－4－13）能理解平行線截比例線段性質。</li>
    <li>（S－4－13）能利用相似三角形對應邊成比例的觀念，應用於實物的測量。</li>
  </ul>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">能力一：相似形的基本觀念（圖形的放大與縮小）</h3>
  <p class="font-semibold">一、相似形基本觀念</p>
  <p class="mt-2 font-semibold">（一）相似形對應關係</p>
  <p>邊數相同的兩多邊形相似，則：</p>
  <ol class="list-decimal pl-5">
    <li><span class="cloze">對應角相等</span></li>
    <li><span class="cloze">對應邊成比例</span></li>
  </ol>
  <p class="mt-3 font-semibold">（二）相似三角形條件</p>
  <div class="overflow-x-auto">
  <table class="w-full text-sm border border-slate-300 dark:border-slate-600">
    <thead class="bg-slate-100 dark:bg-slate-700"><tr><th class="border p-2">簡稱</th><th class="border p-2">條件</th></tr></thead>
    <tbody>
      <tr><td class="border p-2 text-center"><span class="cloze">AA 相似</span></td><td class="border p-2">兩個三角形的<span class="cloze">兩角對應相等</span>（三角形對應角相等）</td></tr>
      <tr><td class="border p-2 text-center"><span class="cloze">SAS 相似</span></td><td class="border p-2">一角對應相等，且<span class="cloze">夾此角的兩邊對應成比例</span></td></tr>
      <tr><td class="border p-2 text-center"><span class="cloze">SSS 相似</span></td><td class="border p-2"><span class="cloze">三邊對應成比例</span></td></tr>
    </tbody>
  </table>
  </div>
  <p class="mt-2 text-sm">符號：$\\triangle ABC \\sim \\triangle DEF$ 表示 $A\\leftrightarrow D$、$B\\leftrightarrow E$、$C\\leftrightarrow F$ 對應。</p>
</div>

<div class="${BC}">
  <p class="font-semibold mb-2">二、相似形比例性質</p>

  <p class="font-semibold">（一）平行線截線段長成比例</p>
  <svg viewBox="0 0 200 120" class="w-52 inline-block" fill="none" stroke="currentColor" stroke-width="1.5">
    <line x1="10" y1="30" x2="190" y2="30"/><line x1="10" y1="60" x2="190" y2="60"/><line x1="10" y1="90" x2="190" y2="90"/>
    <line x1="60" y1="10" x2="40" y2="115"/><line x1="140" y1="10" x2="125" y2="115"/>
    <g fill="currentColor" stroke="none" font-size="11"><text x="52" y="26">A</text><text x="143" y="26">B</text><text x="46" y="57">C</text><text x="143" y="57">D</text><text x="38" y="88">E</text><text x="132" y="88">F</text></g>
  </svg>
  <p>$$\\overleftrightarrow{AB}\\parallel\\overleftrightarrow{CD}\\parallel\\overleftrightarrow{EF}\\ \\Leftrightarrow\\ \\overline{AC}:\\overline{CE}=\\overline{BD}:\\overline{DF}$$</p>

  <p class="font-semibold mt-4">（二）三角形兩邊截成比例性質</p>
  <svg viewBox="0 0 200 125" class="w-48 inline-block" fill="none" stroke="currentColor" stroke-width="1.5">
    <polygon points="100,10 20,110 180,110"/><line x1="60" y1="60" x2="140" y2="60"/>
    <g fill="currentColor" stroke="none" font-size="11"><text x="96" y="8">A</text><text x="8" y="122">B</text><text x="182" y="122">C</text><text x="44" y="60">D</text><text x="144" y="60">E</text></g>
  </svg>
  <ol class="list-decimal pl-5 space-y-2">
    <li>$\\overline{DE}\\parallel\\overline{BC}\\ \\Rightarrow\\ \\dfrac{\\overline{AD}}{\\overline{AB}}=\\dfrac{\\overline{AE}}{\\overline{AC}}=\\dfrac{\\overline{DE}}{\\overline{BC}}$（<span class="cloze">箭頭方向使用單向</span>）</li>
    <li>$\\overline{DE}\\parallel\\overline{BC}\\ \\Leftrightarrow\\ \\dfrac{\\overline{AD}}{\\overline{AB}}=\\dfrac{\\overline{AE}}{\\overline{AC}}$，亦即 $\\dfrac{\\overline{AD}}{\\overline{DB}}=\\dfrac{\\overline{AE}}{\\overline{EC}}$</li>
    <li>$\\overline{DE}\\parallel\\overline{BC}\\ \\Leftrightarrow\\ \\dfrac{\\overline{AB}}{\\overline{BD}}=\\dfrac{\\overline{AC}}{\\overline{EC}}$</li>
  </ol>
  <div class="${TP} mt-2">◎ 注意：$\\dfrac{\\overline{AD}}{\\overline{AB}}=\\dfrac{\\overline{DE}}{\\overline{BC}}$ <b>不一定</b> $\\overline{DE}\\parallel\\overline{BC}$（只有「兩邊成比例」可反推平行，含第三邊 DE：BC 則不行）。</div>

  <p class="font-semibold mt-4">（三）三角形內分比與外分比性質</p>
  <svg viewBox="0 0 200 125" class="w-48 inline-block" fill="none" stroke="currentColor" stroke-width="1.5">
    <polygon points="80,10 20,110 180,110"/><line x1="80" y1="10" x2="92" y2="110"/>
    <g fill="currentColor" stroke="none" font-size="11"><text x="76" y="8">A</text><text x="8" y="122">B</text><text x="182" y="122">C</text><text x="90" y="122">D</text><text x="70" y="45">1</text><text x="86" y="45">2</text></g>
  </svg>
  <ol class="list-decimal pl-5 space-y-2">
    <li>內分比：$\\triangle ABC$ 中，$\\angle 1=\\angle 2\\ \\Leftrightarrow\\ \\dfrac{\\overline{AB}}{\\overline{AC}}=\\dfrac{\\overline{DB}}{\\overline{DC}}$（D 在 $\\overline{BC}$ 上）</li>
    <li>外分比：$\\triangle ABC$ 中，$\\angle 1=\\angle 2\\ \\Leftrightarrow\\ \\dfrac{\\overline{AB}}{\\overline{AC}}=\\dfrac{\\overline{DB}}{\\overline{DC}}$（D 在 $\\overline{BC}$ 的延長線上，$\\overline{AD}$ 為外角平分線）</li>
  </ol>

  <p class="font-semibold mt-4">（四）直角三角形母子相似定理</p>
  <svg viewBox="0 0 190 125" class="w-48 inline-block" fill="none" stroke="currentColor" stroke-width="1.5">
    <polygon points="10,110 170,110 50,41"/><line x1="50" y1="41" x2="50" y2="110"/><rect x="50" y="102" width="8" height="8"/>
    <g fill="currentColor" stroke="none" font-size="11"><text x="44" y="34">C</text><text x="2" y="122">A</text><text x="172" y="122">B</text><text x="46" y="122">D</text></g>
  </svg>
  <p>若 $\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\overline{CD}\\perp\\overline{AB}$ 於 D，則：</p>
  <ol class="list-decimal pl-5 space-y-1">
    <li><span class="cloze">$\\triangle ABC\\sim\\triangle ACD\\sim\\triangle CBD$</span></li>
    <li>（直角三角形比例中項性質）<br>
      $\\overline{CD}^2=\\overline{AD}\\times\\overline{BD}$，　$\\overline{AC}^2=\\overline{AB}\\times\\overline{AD}$，　$\\overline{BC}^2=\\overline{BA}\\times\\overline{BD}$</li>
    <li>$\\overline{AB}^2=\\overline{AC}^2+\\overline{BC}^2$（畢氏定理）</li>
  </ol>

  <p class="font-semibold mt-4">（五）梯形中的平行截線</p>
  <svg viewBox="0 0 200 105" class="w-48 inline-block" fill="none" stroke="currentColor" stroke-width="1.5">
    <polygon points="60,10 140,10 180,90 20,90"/><line x1="40" y1="50" x2="160" y2="50"/>
    <g fill="currentColor" stroke="none" font-size="11"><text x="54" y="9">A</text><text x="142" y="9">B</text><text x="182" y="100">C</text><text x="8" y="100">D</text><text x="26" y="54">E</text><text x="162" y="54">F</text></g>
  </svg>
  <ol class="list-decimal pl-5 space-y-1">
    <li>梯形 ABCD 中，若 $\\overline{AB}\\parallel\\overline{EF}\\parallel\\overline{DC}$，則 $\\overline{AE}:\\overline{ED}=\\overline{BF}:\\overline{FC}$。</li>
    <li>承上，若 $\\overline{AB}=a$、$\\overline{CD}=b$、$\\overline{AE}:\\overline{ED}=m:n$，則 <span class="cloze">$\\overline{EF}=\\dfrac{na+mb}{m+n}$</span>。</li>
  </ol>

  <p class="font-semibold mt-4">（六）相似兩三角形</p>
  <ol class="list-decimal pl-5 space-y-1">
    <li>對應邊長之比 ＝ 對應高之比 ＝ 對應分角線之比 ＝ 對應中線之比。</li>
    <li>對應面積比 ＝ <span class="cloze">對應邊長的平方比</span>。（邊長比 $k$ ⇒ 面積比 $k^2$）</li>
  </ol>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">講解一：【相似形的意義】</h3>
  <p>長方形長為 4、寬為 3，若將寬增加 2，且所得的長方形與原長方形相似，那麼長要增加多少？</p>
  <p class="mt-2"><b>詳解》</b>設長要增加 $x$，則 $3:4=(3+2):(4+x)$</p>
  <p>$3(4+x)=4(3+2)$，$12+3x=20$，$3x=8$　$\\therefore x=\\dfrac{8}{3}$</p>

  <h3 class="font-bold text-lg mt-4 mb-2">練習一</h3>
  <p>四邊形 $ABCD\\sim$ 四邊形 $A'B'C'D'$（已知 $\\overline{AB}=3$、$\\overline{BC}=4$、$\\overline{A'B'}=15-x$、$\\overline{B'C'}=3x-19$、$\\overline{A'D'}=9$，$\\angle A=75^\\circ$、$\\angle C=60^\\circ$、$\\angle D'=95^\\circ$），求：（1）$\\overline{B'C'}$；（2）$\\overline{CD}:\\overline{C'D'}$；（3）$\\overline{AD}$；（4）$\\angle B$。</p>
  <p class="mt-2"><b>詳解》</b></p>
  <p>（1）$\\because \\dfrac{\\overline{AB}}{\\overline{A'B'}}=\\dfrac{\\overline{BC}}{\\overline{B'C'}}$　$\\therefore \\dfrac{3}{15-x}=\\dfrac{4}{3x-19}$，$3(3x-19)=4(15-x)$，$9x-57=60-4x$，$13x=117$，$x=9$<br>
  $\\Rightarrow \\overline{B'C'}=3\\times 9-19=8$</p>
  <p>（2）$\\overline{CD}:\\overline{C'D'}=\\overline{BC}:\\overline{B'C'}=4:8=1:2$</p>
  <p>（3）$\\overline{AD}:\\overline{A'D'}=\\overline{CD}:\\overline{C'D'}$，即 $\\overline{AD}:9=1:2$　$\\therefore \\overline{AD}=4.5$</p>
  <p>（4）$\\angle B=\\angle B'=360^\\circ-75^\\circ-60^\\circ-95^\\circ=130^\\circ$</p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">講解二：【相似形比例線段性質】</h3>
  <p>D 是 $\\triangle ABC$ 的 $\\overline{BC}$ 上任意一點，由 D 作 $\\overline{DE}\\parallel\\overline{AC}$，$\\overline{DF}\\parallel\\overline{AB}$ 分別交 $\\overline{AB}$、$\\overline{AC}$ 於 E、F。（1）說明 $\\overline{AE}:\\overline{EB}=\\overline{CF}:\\overline{FA}$。（2）若 $\\overline{AE}=2x-5$、$\\overline{EB}=4x-14$、$\\overline{CF}=3$（$\\overline{FA}=2$，依圖），求 $\\overline{EB}$。</p>
  <p class="mt-2"><b>詳解》</b></p>
  <p>（1）① $\\because \\overline{DE}\\parallel\\overline{AC}$　$\\therefore \\overline{AE}:\\overline{EB}=\\overline{CD}:\\overline{DB}$<br>
  ② 又 $\\overline{DF}\\parallel\\overline{AB}$　$\\therefore \\overline{CD}:\\overline{DB}=\\overline{CF}:\\overline{FA}$<br>
  $\\therefore \\overline{AE}:\\overline{EB}=\\overline{CF}:\\overline{FA}$</p>
  <p>（2）$(2x-5):(4x-14)=3:2$，$3(4x-14)=2(2x-5)$，$12x-42=4x-10$，$8x=32\\Rightarrow x=4$，故 $\\overline{EB}=4\\times4-14=2$</p>

  <h3 class="font-bold text-lg mt-4 mb-2">練習二</h3>
  <p>（1）如圖（一），$\\triangle ABC$ 中，$\\overline{DE}\\parallel\\overline{AB}$，$\\overline{CD}=x-3$、$\\overline{DA}=3x-19$、$\\overline{CE}=3$、$\\overline{EB}=4$，求 $x$ 和 $\\overline{AC}$。<br>
  （2）如圖（二），$\\triangle ABC$ 中，$\\overline{DE}\\parallel\\overline{BC}$，$\\overline{AD}=x-3$、$\\overline{BD}=x-1$、$\\overline{BC}=x-2$、$\\overline{DE}=3$，求 $x$ 和 $\\overline{AB}$。</p>
  <p class="mt-2"><b>詳解》</b></p>
  <p>（1）$\\overline{DE}\\parallel\\overline{AB}\\Rightarrow \\overline{CD}:\\overline{DA}=\\overline{CE}:\\overline{EB}$<br>
  $(x-3):(3x-19)=3:4$，$3(3x-19)=4(x-3)$，$9x-57=4x-12$，$5x=45$　$\\therefore x=9$<br>
  $\\overline{AC}=(x-3)+(3x-19)=4x-22=4\\times9-22=14$</p>
  <p>（2）$\\because \\overline{DE}\\parallel\\overline{BC}$　$\\therefore \\dfrac{\\overline{AD}}{\\overline{AB}}=\\dfrac{\\overline{DE}}{\\overline{BC}}$，$\\dfrac{x-3}{(x-3)+(x-1)}=\\dfrac{3}{x-2}$<br>
  $(x-3)(x-2)=3(2x-4)=6(x-2)$　$\\because x\\neq2$，$x-3=6\\Rightarrow x=9$<br>
  故 $\\overline{AB}=(x-3)+(x-1)=2x-4=2\\times9-4=14$</p>
</div>

<div class="${BC}">
  <h3 class="font-bold text-lg mb-2">講解三：【相似形的應用】</h3>
  <p>梯形 ABCD 中，線段 EF 是梯形的高，且對角線 $\\overline{AC}$、$\\overline{BD}$ 與 $\\overline{EF}$ 三條線段同時相交於 G 點。$\\overline{AB}=3$ 公分，$\\overline{CD}=9$ 公分，$\\overline{EG}=2$ 公分，求 $\\overline{GF}$。</p>
  <p class="mt-2"><b>詳解》</b>因 $\\overline{AC}$、$\\overline{BD}$ 與 $\\overline{EF}$ 交於 G，則 ABCD 為等腰梯形，且 F 為 $\\overline{CD}$ 中點，E 為 $\\overline{AB}$ 中點。$\\triangle GDF\\sim\\triangle GBE$</p>
  <p>$\\therefore \\overline{GF}:\\overline{GE}=\\overline{DF}:\\overline{BE}=\\dfrac12\\overline{CD}:\\dfrac12\\overline{AB}=\\dfrac92:\\dfrac32=3:1$<br>
  $\\therefore \\overline{GF}=\\overline{GE}\\times3=2\\times3=6$（公分）</p>

  <h3 class="font-bold text-lg mt-4 mb-2">練習三</h3>
  <p>$\\overline{AC}=13$、$\\overline{BD}=65$、$\\overline{CD}=114$（$\\overline{AC}\\perp\\overline{CD}$、$\\overline{BD}\\perp\\overline{CD}$），若 P 點在 $\\overline{CD}$ 上，使得 $\\overline{AP}+\\overline{PB}$ 的值最小，則 $\\overline{CP}=$？</p>
  <p class="mt-2"><b>詳解》</b>取 $A'$ 使 $\\overline{A'C}=\\overline{AC}$（A 對 $\\overline{CD}$ 的對稱點），則 $\\overline{A'B}=\\overline{AP}+\\overline{PB}$ 為最小值（直線最短）。<br>
  $\\triangle A'CP\\sim\\triangle BDP$，$\\overline{CP}:\\overline{PD}=13:65=1:5$，故 $\\overline{CP}=114\\times\\dfrac{13}{13+65}=114\\times\\dfrac16=19$</p>
</div>
`,

  traps: `
<li class="${TP}">⚠️ 迷思 1：有兩個五邊形其對應角相等，則必為相似圖形？<b>錯</b>。四邊（含）以上的多邊形必須<b>同時</b>滿足「對應角相等」且「對應邊成比例」才相似。（只有三角形，兩者其一即可。）</li>
<li class="${TP}">⚠️ 迷思 2：$\\triangle ABC$ 中，D、E 分別在 $\\overline{AB}$、$\\overline{AC}$ 上，若 $\\dfrac{\\overline{AD}}{\\overline{AB}}=\\dfrac{\\overline{DE}}{\\overline{BC}}$，則 $\\overline{DE}\\parallel\\overline{BC}$？<b>錯</b>，不一定平行。要用 $\\dfrac{\\overline{AD}}{\\overline{AB}}=\\dfrac{\\overline{AE}}{\\overline{AC}}$（同在兩邊上的比）才能推出平行。</li>
<li class="${TP}">⚠️ 迷思 3：三角形相似的判定是 AA、ASA、SSS？<b>錯</b>。正確為 <b>AA、SAS、SSS</b>（SAS 是「兩邊成比例且夾角相等」，不是全等的 ASA）。</li>
<li class="${TP}">⚠️ 「$\\overline{DE}\\parallel\\overline{BC}\\Rightarrow$ 比例式」的箭頭是<b>單向</b>；只有「兩邊上的線段比例」才可以反推平行（雙向 $\\Leftrightarrow$）。</li>
<li class="${TP}">⚠️ 列比例時要先確認<b>對應順序</b>：$\\triangle ABC\\sim\\triangle EFD$ 表示 $A\\leftrightarrow E$、$B\\leftrightarrow F$、$C\\leftrightarrow D$，因此 $\\angle D=\\angle C$（不是 $\\angle A$）。</li>
<li class="${TP}">⚠️ 面積比＝邊長比的<b>平方</b>。邊長比 $1:2$ 則面積比 $1:4$；反過來已知面積比 $1:2$，邊長比是 $1:\\sqrt2$，不是 $1:2$。</li>
<li class="${TP}">⚠️ 圖形各邊「平行往內減（或增加）同一長度」後，<b>只有正多邊形（正三角形、正方形、菱形且角相等等）會相似</b>；長方形的長、寬各減 1，長寬比通常改變，不相似。周長相同的兩正方形必相似，但周長相同的兩矩形（或梯形）不一定相似。</li>
<li class="${TP}">⚠️ 直角三角形母子相似：$\\overline{CD}^2=\\overline{AD}\\times\\overline{BD}$、$\\overline{AC}^2=\\overline{AB}\\times\\overline{AD}$。「平方的那條邊」是中項，另兩條是它在斜邊上的<b>射影</b>與<b>斜邊（或射影）</b>。算長度時，負值不合，記得捨去。</li>
<li class="${TP}">⚠️ 解含 $x$ 的比例方程式，若兩邊有公因式 $(x-2)$，約分前要確認 $x\\neq2$（因為它是邊長，不可為 0）。</li>
<li class="${TP}">⚠️ 內分比、外分比：角平分線（或外角平分線）把對邊（或延長線）分成與<b>鄰邊成比例</b>的兩段，$\\overline{AB}:\\overline{AC}=\\overline{DB}:\\overline{DC}$。</li>
<li class="${TP}">⚠️ 梯形中平行於底邊的線段 $\\overline{EF}=\\dfrac{na+mb}{m+n}$：$a$ 的係數是<b>遠離 a 的那段</b>（n），別放反。檢查方法：E 靠近 A（m 小）時，EF 應接近 $a$。</li>
<li class="${TP}">⚠️ 距離和最小（$\\overline{AP}+\\overline{PB}$ 最小）：先對直線作<b>對稱點</b>，把折線拉成直線，再用相似三角形求比例。</li>
<li class="${TP}">⚠️ 小偏方：看到「平行線」就想 $\\Rightarrow$ 找 <b>AA 相似</b>（同位角／內錯角相等）；看到「直角＋高」就想 $\\Rightarrow$ <b>母子相似</b>；看到「面積比」就想 $\\Rightarrow$ <b>邊長比平方</b>。</li>
`,

  lab: `
<div class="${BC}">
  <h4 class="font-bold mb-2">🔬 工具一：相似比、周長與面積換算</h4>
  <p class="text-sm mb-2">兩相似圖形的對應邊長比 小：大 ＝ $a:b$。輸入小圖形的周長與面積，求大圖形的周長與面積。</p>
  <div class="grid grid-cols-2 gap-2">
    <label class="text-sm">比值 a（小）<input id="m19-a" type="number" step="any" value="2" class="${IN}"></label>
    <label class="text-sm">比值 b（大）<input id="m19-b" type="number" step="any" value="3" class="${IN}"></label>
    <label class="text-sm">小圖形周長<input id="m19-p" type="number" step="any" value="20" class="${IN}"></label>
    <label class="text-sm">小圖形面積<input id="m19-s" type="number" step="any" value="24" class="${IN}"></label>
  </div>
  <div id="m19-out1" class="mt-2 text-sm font-mono"></div>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">🔬 工具二：三角形平行截線（DE ∥ BC）</h4>
  <p class="text-sm mb-2">輸入 $\\overline{AD}$、$\\overline{DB}$、$\\overline{BC}$，求 $\\overline{DE}$；再輸入 $\\overline{AE}$、$\\overline{EC}$ 檢驗 DE 是否平行 BC。</p>
  <div class="grid grid-cols-2 gap-2">
    <label class="text-sm">AD<input id="m19-ad" type="number" step="any" value="3" class="${IN}"></label>
    <label class="text-sm">DB<input id="m19-db" type="number" step="any" value="2" class="${IN}"></label>
    <label class="text-sm">BC<input id="m19-bc" type="number" step="any" value="10" class="${IN}"></label>
    <label class="text-sm">AE<input id="m19-ae" type="number" step="any" value="6" class="${IN}"></label>
    <label class="text-sm">EC<input id="m19-ec" type="number" step="any" value="4" class="${IN}"></label>
  </div>
  <svg id="m19-svg" viewBox="0 0 200 125" class="w-48 mt-2" fill="none" stroke="currentColor" stroke-width="1.5"></svg>
  <div id="m19-out2" class="mt-2 text-sm font-mono"></div>
</div>

<div class="${BC}">
  <h4 class="font-bold mb-2">🔬 工具三：直角三角形母子相似</h4>
  <p class="text-sm mb-2">$\\angle C=90^\\circ$，$\\overline{CD}\\perp\\overline{AB}$。輸入 $\\overline{AD}$、$\\overline{BD}$，求 $\\overline{CD}$、$\\overline{AC}$、$\\overline{BC}$ 及面積。</p>
  <div class="grid grid-cols-2 gap-2">
    <label class="text-sm">AD<input id="m19-pa" type="number" step="any" value="4" class="${IN}"></label>
    <label class="text-sm">BD<input id="m19-pb" type="number" step="any" value="9" class="${IN}"></label>
  </div>
  <div id="m19-out3" class="mt-2 text-sm font-mono"></div>
</div>
`,

  labInit(root) {
    var $ = function (id) { return root.querySelector('#' + id); };
    var num = function (id) { return parseFloat($(id).value); };
    var fmt = function (v) { return isFinite(v) ? String(Math.round(v * 1000) / 1000) : '—'; };

    function calc1() {
      var a = num('m19-a'), b = num('m19-b'), p = num('m19-p'), s = num('m19-s');
      var k = b / a;
      $('m19-out1').innerHTML =
        '長度比 = ' + fmt(a) + ' : ' + fmt(b) + '（k = ' + fmt(k) + '）<br>' +
        '面積比 = ' + fmt(a * a) + ' : ' + fmt(b * b) + '（k² = ' + fmt(k * k) + '）<br>' +
        '大圖形周長 = ' + fmt(p * k) + '<br>' +
        '大圖形面積 = ' + fmt(s * k * k);
    }

    function calc2() {
      var ad = num('m19-ad'), db = num('m19-db'), bc = num('m19-bc'), ae = num('m19-ae'), ec = num('m19-ec');
      var ab = ad + db;
      var de = bc * ad / ab;
      var par = Math.abs(ad / db - ae / ec) < 1e-9;
      $('m19-out2').innerHTML =
        'AB = AD + DB = ' + fmt(ab) + '<br>' +
        'DE = BC × AD/AB = ' + fmt(de) + '<br>' +
        'AD:DB = ' + fmt(ad / db) + '，AE:EC = ' + fmt(ae / ec) + '<br>' +
        (par ? '✅ 兩比相等 ⇒ DE ∥ BC' : '❌ 兩比不相等 ⇒ DE 不平行 BC');
      // draw
      var r = ad / ab;
      var Ax = 100, Ay = 10, Bx = 20, By = 110, Cx = 180, Cy = 110;
      var Dx = Ax + (Bx - Ax) * r, Dy = Ay + (By - Ay) * r;
      var r2 = ae / (ae + ec);
      var Ex = Ax + (Cx - Ax) * r2, Ey = Ay + (Cy - Ay) * r2;
      $('m19-svg').innerHTML =
        '<polygon points="' + Ax + ',' + Ay + ' ' + Bx + ',' + By + ' ' + Cx + ',' + Cy + '"/>' +
        '<line x1="' + Dx + '" y1="' + Dy + '" x2="' + Ex + '" y2="' + Ey + '" stroke="' + (par ? '#16a34a' : '#dc2626') + '"/>' +
        '<g fill="currentColor" stroke="none" font-size="11">' +
        '<text x="96" y="8">A</text><text x="8" y="122">B</text><text x="182" y="122">C</text>' +
        '<text x="' + (Dx - 14) + '" y="' + Dy + '">D</text><text x="' + (Ex + 4) + '" y="' + Ey + '">E</text></g>';
    }

    function calc3() {
      var ad = num('m19-pa'), bd = num('m19-pb');
      var ab = ad + bd;
      var cd = Math.sqrt(ad * bd), ac = Math.sqrt(ad * ab), bc = Math.sqrt(bd * ab);
      $('m19-out3').innerHTML =
        'AB = ' + fmt(ab) + '<br>' +
        'CD = √(AD×BD) = ' + fmt(cd) + '<br>' +
        'AC = √(AB×AD) = ' + fmt(ac) + '<br>' +
        'BC = √(AB×BD) = ' + fmt(bc) + '<br>' +
        '面積 = ½×AB×CD = ' + fmt(ab * cd / 2) + '<br>' +
        '驗算 AC² + BC² = ' + fmt(ac * ac + bc * bc) + '，AB² = ' + fmt(ab * ab);
    }

    function update() { calc1(); calc2(); calc3(); }
    root.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', update); });
    update();
  },

  // 註：原 PDF 部分題目選項因圖形或 OCR 缺漏，已依詳解還原（基本觀念題 6、模擬學力 4、基測 5 等）。
  questions: [
    /* ========== 十分鐘即時練習 ========== */
    { id: 'math19-1', src: '十分鐘即時練習',
      q: `如圖（一），$\\overline{AB}=30$，$\\overline{DE}=20$，$\\overline{CE}=10$（$\\overline{AB}$、$\\overline{DC}$ 皆垂直 $\\overline{BC}$），$\\overline{AE}$ 與 $\\overline{BD}$ 交於 F，$\\overline{FG}\\parallel\\overline{CD}$，則 $\\overline{FG}=$？`,
      img: '<svg viewBox="0 0 200 115" class="w-56" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="20" y1="10" x2="20" y2="100"/><line x1="180" y1="10" x2="180" y2="100"/><line x1="20" y1="100" x2="180" y2="100"/><line x1="20" y1="10" x2="180" y2="70"/><line x1="20" y1="100" x2="180" y2="10"/><line x1="116" y1="46" x2="116" y2="100" stroke-dasharray="3"/><g fill="currentColor" stroke="none" font-size="11"><text x="6" y="12">A</text><text x="6" y="108">B</text><text x="182" y="12">D</text><text x="182" y="74">E</text><text x="182" y="108">C</text><text x="118" y="44">F</text><text x="112" y="112">G</text></g></svg>',
      opts: ['25', '15', '20', '18'], ans: 3,
      exp: `$\\because \\overline{AB}\\parallel\\overline{DE}$，$\\triangle FAB\\sim\\triangle FED$<br>$\\therefore \\overline{BF}:\\overline{FD}=\\overline{AB}:\\overline{DE}=30:20=3:2$，所以 $\\overline{BF}:\\overline{BD}=3:5$<br>又 $\\overline{CD}=\\overline{DE}+\\overline{CE}=30$，且 $\\overline{FG}\\parallel\\overline{CD}$<br>$\\overline{FG}:\\overline{CD}=\\overline{BF}:\\overline{BD}\\Rightarrow \\overline{FG}:30=3:5$　$\\therefore \\overline{FG}=18$` },
    { id: 'math19-2', src: '十分鐘即時練習',
      q: `某人想從一塊兩股長分別為 30 公分與 20 公分的直角三角形紙板中切割出一塊正方形紙板，且正方形的兩個鄰邊恰好在直角三角形的兩股上，請問這塊正方形紙板的邊長是多少公分？`,
      img: '',
      opts: ['8', '10', '12', '15'], ans: 2,
      exp: `設正方形邊長為 $x$，直角三角形兩股為 30、20。<br>上方小三角形與原三角形相似（AA），上方小三角形的高為 $20-x$，底為 $x$。<br>$x:30=(20-x):20\\Rightarrow 20x=30(20-x)\\Rightarrow 50x=600\\Rightarrow x=12$（公分）。<br>（另解：邊長 $=\\dfrac{30\\times20}{30+20}=12$。）` },
    { id: 'math19-3', src: '十分鐘即時練習',
      q: `下列圖形各邊分別平行往內減 1 單位後，得到另一個較小的圖形，則下列哪一組的新舊圖形<b>不</b>相似？`,
      img: '',
      opts: ['(A) 正三角形', '(B) 菱形', '(C) 長方形', '(D) 正方形'], ans: 2,
      exp: `長方形的長、寬各減少 1 單位後，長、寬之比不一定相等，所以新舊圖形不一定相似。<br>例如 $4\\times2\\to3\\times1$：$4:2\\neq3:1$。其餘（正三角形、菱形、正方形）角度不變且各邊皆減同量、邊仍相等，故相似。` },
    { id: 'math19-4', src: '十分鐘即時練習',
      q: `已知兩個三角形是相似三角形：第一個三角形的三邊為 $2$、$3$、$\\dfrac92$，第二個三角形的三邊為 $x$、$2$、$3$，且 $0&lt;x<2$，求 $x=$？`,
      img: '',
      opts: ['$1$', '$\\dfrac43$', '$2$', '$\\dfrac52$'], ans: 1,
      exp: `第一個三角形三邊比 $2:3:\\dfrac92=4:6:9$。<br>第二個三角形 $x:2:3=4:6:9$（因 $0&lt;x<2$，x 為最短邊）。<br>由 $\\dfrac{x}{4}=\\dfrac{2}{6}$ 得 $x=\\dfrac43$。` },
    { id: 'math19-5', src: '十分鐘即時練習',
      q: `如圖，$\\triangle ABC$ 中，$\\angle BAC=90^\\circ$，$\\overline{AD}\\perp\\overline{BC}$，若 $\\overline{BD}=9$，$\\overline{DC}=4$，求 $\\triangle ABC$ 的面積。`,
      img: '<svg viewBox="0 0 160 110" class="w-48" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="10,100 140,100 100,40"/><line x1="100" y1="40" x2="100" y2="100"/><g fill="currentColor" stroke="none" font-size="11"><text x="96" y="34">A</text><text x="2" y="108">B</text><text x="142" y="108">C</text><text x="96" y="110">D</text></g></svg>',
      opts: ['39', '42', '45', '48'], ans: 0,
      exp: `$\\because \\angle BAC=90^\\circ$，且 $\\overline{AD}\\perp\\overline{BC}$（母子相似）<br>$\\therefore \\overline{AD}^2=\\overline{BD}\\times\\overline{DC}=9\\times4=36\\Rightarrow\\overline{AD}=6$（負不合）<br>$\\overline{BC}=9+4=13$<br>$\\triangle ABC$ 面積 $=\\dfrac12\\times13\\times6=39$` },

    /* ========== 基本觀念題 ========== */
    { id: 'math19-6', src: '基本觀念題',
      q: `判斷下列哪一個敘述是正確的？`,
      img: '',
      opts: ['周長一樣的兩矩形必相似', '周長一樣的兩菱形必相似', '周長一樣的兩正方形必相似', '周長一樣的兩等腰梯形必相似'], ans: 2,
      exp: `周長一樣的兩正方形，其邊長相等、內角均為 $90^\\circ$，所以相似。<br>矩形（長寬比可不同）、菱形（內角可不同）、等腰梯形（角度與邊長比可不同）都不一定相似。` },
    { id: 'math19-7', src: '基本觀念題',
      q: `如圖，$\\angle AED=\\angle ABC$，$\\overline{AD}=4$、$\\overline{AE}=6$、$\\overline{AB}=12$、$\\overline{EC}=x$（$\\overline{AC}=6+x$），則 $x=$？`,
      img: '',
      opts: ['1', '2', '3', '4'], ans: 1,
      exp: `在 $\\triangle AED$ 和 $\\triangle ABC$ 中，$\\because \\angle A=\\angle A$，$\\angle AED=\\angle ABC$<br>$\\therefore \\triangle AED\\sim\\triangle ABC$（AA 相似）<br>$\\overline{AE}:\\overline{AB}=\\overline{AD}:\\overline{AC}$，即 $6:12=4:(6+x)$<br>$6(6+x)=12\\times4$，$36+6x=48$，$6x=12$　$\\therefore x=2$` },
    { id: 'math19-8', src: '基本觀念題',
      q: `如圖，$\\overline{AB}=\\overline{AC}=8$，$\\overline{BC}=\\overline{BD}=6$，D 在 $\\overline{AC}$ 上且 $\\overline{AD}=x$，則 $x=$？`,
      img: '',
      opts: ['$3.5$', '$7$', '$10.5$', '$14$'], ans: 0,
      exp: `（依詳解，$\\overline{CD}=8-x$）<br>$\\because \\overline{AB}=\\overline{AC}$，$\\overline{BC}=\\overline{BD}$　$\\therefore \\angle ABC=\\angle C=\\angle CDB$<br>$\\triangle ABC\\sim\\triangle BCD$（AA 相似）<br>$\\overline{AB}:\\overline{BC}=\\overline{BC}:\\overline{CD}$，即 $8:6=6:(8-x)$<br>$36=8(8-x)=64-8x$，$8x=28$　$\\therefore x=3.5$` },
    { id: 'math19-9', src: '基本觀念題',
      q: `如圖，$\\triangle ABC$ 中，$\\overline{DE}\\parallel\\overline{BC}$，$\\overline{EF}\\parallel\\overline{AB}$，若 $\\overline{AD}=2x+1$，$\\overline{BD}=x+2$，且 $\\overline{CF}:\\overline{BF}=3:5$，則 $x=$？`,
      img: '',
      opts: ['4', '5', '6', '7'], ans: 3,
      exp: `$\\because \\overline{DE}\\parallel\\overline{BC}$，$\\overline{EF}\\parallel\\overline{AB}$（$\\overline{BF}=\\overline{DE}$ 的平行四邊形）<br>$\\dfrac{\\overline{AD}}{\\overline{DB}}=\\dfrac{\\overline{AE}}{\\overline{EC}}=\\dfrac{\\overline{BF}}{\\overline{FC}}=\\dfrac53$<br>$\\dfrac{2x+1}{x+2}=\\dfrac53\\Rightarrow 6x+3=5x+10\\Rightarrow x=7$` },
    { id: 'math19-10', src: '基本觀念題',
      q: `某人想知道河岸兩側 A、B 兩點的距離，他先在與 B 點同側的河岸上選一點 C，連接 $\\overline{AC}$、$\\overline{BC}$，在 $\\overline{BC}$ 上取一點 D，過 D 作 $\\overline{AB}$ 的平行線交 $\\overline{AC}$ 於 E，今量得 $\\overline{CD}=0.35$ 公尺、$\\overline{DE}=1$ 公尺、$\\overline{BC}=14$ 公尺，則 $\\overline{AB}$ 長多少公尺？`,
      img: '',
      opts: ['10', '20', '30', '40'], ans: 3,
      exp: `$\\because \\overline{DE}\\parallel\\overline{AB}$　$\\therefore \\triangle CDE\\sim\\triangle CBA$<br>$\\dfrac{\\overline{DE}}{\\overline{AB}}=\\dfrac{\\overline{CD}}{\\overline{CB}}\\Rightarrow\\dfrac{1}{\\overline{AB}}=\\dfrac{0.35}{14}\\Rightarrow\\overline{AB}=40$（公尺）` },
    { id: 'math19-11', src: '基本觀念題',
      q: `已知 $\\triangle ABC\\sim\\triangle EFD$，且 $\\angle A:\\angle B=2:3$，$2\\angle B:3\\angle C=2:5$，則 $\\angle D=$？`,
      img: '',
      opts: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], ans: 3,
      exp: `由 $2\\angle B:3\\angle C=2:5\\Rightarrow 10\\angle B=6\\angle C\\Rightarrow 3\\angle C=5\\angle B\\Rightarrow\\angle B:\\angle C=3:5$<br>故 $\\angle A:\\angle B:\\angle C=2:3:5$，設 $\\angle A=2r$，$\\angle B=3r$，$\\angle C=5r$<br>$2r+3r+5r=180^\\circ\\Rightarrow r=18^\\circ$<br>$\\because \\triangle ABC\\sim\\triangle EFD$，$\\angle D$ 對應 $\\angle C$　$\\therefore \\angle D=5r=90^\\circ$` },
    { id: 'math19-12', src: '基本觀念題',
      q: `如圖，在平行四邊形 ABCD 中，F 在 $\\overline{AD}$ 上，E 在 $\\overline{CD}$ 上，若 $\\overline{CE}=\\overline{DE}$，$\\overline{DF}=3\\overline{AF}$，$\\overline{BE}$ 與 $\\overline{CF}$ 相交於 G，求 $\\dfrac{\\overline{CG}}{\\overline{FG}}=$？`,
      img: '',
      opts: ['$\\dfrac43$', '$\\dfrac47$', '$\\dfrac49$', '$\\dfrac{4}{13}$'], ans: 1,
      exp: `設 $\\overline{AF}=k$，則 $\\overline{DF}=3k$，$\\overline{AD}=\\overline{BC}=4k$。<br>延長 $\\overline{BE}$ 交 $\\overline{AD}$ 的延長線於 H。$\\triangle ECB\\cong\\triangle EDH$（$\\overline{CE}=\\overline{DE}$，對頂角、內錯角相等），故 $\\overline{DH}=\\overline{BC}=4k$。<br>$\\overline{FH}=\\overline{FD}+\\overline{DH}=3k+4k=7k$。<br>$\\overline{BC}\\parallel\\overline{FH}\\Rightarrow\\triangle GCB\\sim\\triangle GFH$，$\\dfrac{\\overline{CG}}{\\overline{FG}}=\\dfrac{\\overline{BC}}{\\overline{FH}}=\\dfrac{4k}{7k}=\\dfrac47$` },
    { id: 'math19-13', src: '基本觀念題',
      q: `如圖，已知 $\\overline{AE}\\parallel\\overline{CD}$，B 在 $\\overline{ED}$ 上，且 $\\overline{AB}=1.5$，$\\overline{BC}=3.5$，$\\overline{DE}=10$，則 $\\overline{BD}=$？`,
      img: '',
      opts: ['7', '10', '12', '15'], ans: 0,
      exp: `$\\because \\overline{AE}\\parallel\\overline{CD}$　$\\therefore \\triangle ABE\\sim\\triangle CBD$（AA 相似）<br>$\\overline{BE}:\\overline{BD}=\\overline{AB}:\\overline{BC}=1.5:3.5=3:7$<br>B 在 E、D 之間，$\\overline{ED}=\\overline{BE}+\\overline{BD}=10$<br>$\\overline{BD}=10\\times\\dfrac{7}{3+7}=7$` },
    { id: 'math19-14', src: '基本觀念題',
      q: `如圖，$\\overline{AB}\\parallel\\overline{CD}\\parallel\\overline{EF}$，若 $\\overline{AB}=16$，$\\overline{CG}=6$，$\\overline{DG}=24$，則 $\\overline{EF}=$？`,
      img: '',
      opts: ['10', '11', '12', '13'], ans: 2,
      exp: `（1）$\\because \\overline{AB}\\parallel\\overline{CD}$　$\\therefore \\triangle ABE\\sim\\triangle GDE$<br>$\\overline{BE}:\\overline{DE}=\\overline{AB}:\\overline{DG}=16:24=2:3$<br>（2）$\\because \\overline{EF}\\parallel\\overline{CD}$　$\\therefore \\overline{EF}:\\overline{CD}=\\overline{BE}:\\overline{BD}$<br>即 $\\overline{EF}:(24+6)=2:(2+3)$，$\\overline{EF}=12$` },
    { id: 'math19-15', src: '基本觀念題',
      q: `如圖，$\\triangle ABC$ 中，$\\overline{BC}$ 的中垂線分別與 $\\overline{AB}$、$\\overline{BC}$ 交於 P、H 兩點。若 $\\overline{BP}=9$、$\\overline{AP}=3$、$\\overline{BC}=6$、$\\overline{PH}=6\\sqrt2$，則 $\\triangle ABC$ 的面積為何？（91 基測二）`,
      img: '',
      opts: ['27', '36', '$6\\sqrt2$', '$24\\sqrt2$'], ans: 3,
      exp: `作 $\\overline{AD}\\perp\\overline{BC}$ 於 D。$\\because \\overline{PH}\\perp\\overline{BC}$　$\\therefore \\overline{PH}\\parallel\\overline{AD}$<br>$\\triangle BPH\\sim\\triangle BAD\\Rightarrow\\overline{PH}:\\overline{AD}=\\overline{BP}:\\overline{AB}$<br>$6\\sqrt2:\\overline{AD}=9:(9+3)\\Rightarrow\\overline{AD}=8\\sqrt2$<br>$\\triangle ABC$ 面積 $=\\dfrac{8\\sqrt2\\times6}{2}=24\\sqrt2$（平方單位）` },

    /* ========== 溫故歷屆基測試題 ========== */
    { id: 'math19-16', src: '溫故歷屆基測試題（94 基測一）',
      q: `如圖，$\\overline{AQ}$ 為 $\\angle BAC$ 的角平分線，P 在 $\\overline{AQ}$ 上，且 $\\overline{PB}\\perp\\overline{AB}$、$\\overline{QC}\\perp\\overline{AC}$。若 $\\overline{PB}=3$、$\\overline{QC}=9$、$\\overline{AP}=5$，則 $\\overline{PQ}=$？`,
      img: '',
      opts: ['7', '10', '12', '15'], ans: 1,
      exp: `$\\because \\overline{AQ}$ 為 $\\angle BAC$ 之角平分線，$\\therefore \\angle PAB=\\angle PAC$，又 $\\angle B=\\angle C=90^\\circ$<br>$\\therefore \\triangle BAP\\sim\\triangle CAQ$（AA 相似）$\\Rightarrow\\overline{AP}:\\overline{AQ}=\\overline{BP}:\\overline{CQ}$<br>$5:\\overline{AQ}=3:9\\Rightarrow\\overline{AQ}=5\\times3=15$<br>$\\overline{PQ}=15-5=10$` },
    { id: 'math19-17', src: '溫故歷屆基測試題（95 基測一）',
      q: `有甲、乙、丙、丁、戊五塊三角形紙板，已知各紙板其中的兩內角分別為 甲：$55^\\circ$、$80^\\circ$，乙：$55^\\circ$、$45^\\circ$，丙：$45^\\circ$、$80^\\circ$，丁：$55^\\circ$、$65^\\circ$，戊：$45^\\circ$、$55^\\circ$。在甲、乙、丙、丁四塊紙板中，哪一塊與戊<u>不</u>相似？`,
      img: '',
      opts: ['甲', '乙', '丙', '丁'], ans: 3,
      exp: `先求每塊三角形的三個內角：<br>甲：$45^\\circ,55^\\circ,80^\\circ$；乙：$45^\\circ,55^\\circ,80^\\circ$；丙：$45^\\circ,55^\\circ,80^\\circ$；丁：$55^\\circ,60^\\circ,65^\\circ$；戊：$45^\\circ,55^\\circ,80^\\circ$。<br>甲、乙、丙、戊的三個內角相同（AA 相似），丁的內角不同，故丁與戊不相似。` },
    { id: 'math19-18', src: '溫故歷屆基測試題（95 基測二）',
      q: `如圖的兩長方形 ABCD、ECGF 為相似形（B、C、G 在同一直線上），且 $\\overline{AD}$ 的對應邊為 $\\overline{EF}$。若 $\\overline{AB}=6$，$\\overline{FG}=4$，$\\overline{BG}=25$，則兩長方形的面積和為何？`,
      img: '',
      opts: ['115', '120', '125', '130'], ans: 3,
      exp: `相似形對應邊長成比例：$\\overline{AD}:\\overline{EF}=\\overline{AB}:\\overline{FG}=6:4=3:2$<br>$\\overline{AD}=\\overline{BC}$，$\\overline{EF}=\\overline{CG}$，所以 $\\overline{BC}:\\overline{CG}=3:2$<br>$\\overline{BC}=25\\times\\dfrac{3}{3+2}=15$，$\\overline{CG}=25-15=10$<br>面積和 $=6\\times15+4\\times10=90+40=130$` },
    { id: 'math19-19', src: '溫故歷屆基測試題（91 基測一）',
      q: `如圖，四邊形 ABCD 的頂點坐標分別為 $A(0,0)$、$B(6,0)$、$C(4,4)$、$D(1,3)$。如果另一四邊形 $A'B'C'D'$ 與四邊形 ABCD 相似，且其頂點坐標分別為 $A'(1,0)$、$B'(4,0)$、$C'(3,2)$、$D'(s,t)$，則 $s+t=$？`,
      img: '',
      opts: ['2', '3', '$\\dfrac72$', '4'], ans: 1,
      exp: `$\\overline{AB}:\\overline{A'B'}=6:3=2:1$，故各對應邊縮小為 $\\dfrac12$。<br>由 $A\\to D$ 的位移 $(1,3)$，縮小後為 $\\left(\\dfrac12,\\dfrac32\\right)$。<br>$D'=A'+\\left(\\dfrac12,\\dfrac32\\right)=\\left(1+\\dfrac12,\\dfrac32\\right)=\\left(\\dfrac32,\\dfrac32\\right)$<br>$s+t=\\dfrac32+\\dfrac32=3$（驗證：$C'=A'+\\dfrac12(4,4)=(3,2)$ ✓）` },
    { id: 'math19-20', src: '溫故歷屆基測試題（91 基測二）',
      q: `下列每個選項中都有兩個長方形。根據圖中所給的方格紙、數據，判斷哪一個選項中的兩個長方形是相似的？（選項 D：兩長方形長、寬分別為 12 與 8、9 與 6）`,
      img: '',
      opts: ['選項 (A) 的兩個長方形', '選項 (B) 的兩個長方形', '選項 (C) 的兩個長方形', '選項 (D) 的兩個長方形'], ans: 3,
      exp: `長方形四個內角都是直角，只要長、寬的比值相等就相似。<br>選項 (D) 兩長方形長、寬的比值：$\\dfrac{12}{8}=\\dfrac96=\\dfrac32$，對應邊成比例，故為相似多邊形。` },
    { id: 'math19-21', src: '溫故歷屆基測試題（92 基測一）',
      q: `如圖，棋盤上有 A、B、C 三個黑子與 P、Q 兩個白子。請問第三個白子 R 應放在下列哪一個位置（甲、乙、丙、丁），才會使得 $\\triangle ABC\\sim\\triangle PQR$？`,
      img: '',
      opts: ['甲', '乙', '丙', '丁'], ans: 3,
      exp: `$\\because \\triangle ABC\\sim\\triangle PQR$，$\\overline{AB}:\\overline{PQ}=2:4=1:2$，相似比為 $1:2$。<br>所以 C 到 $\\overline{AB}$ 的距離 $:$ R 到 $\\overline{PQ}$ 的距離 $=1:2=3:6$，應選距離為 6 格的位置，即「丁」。` },
    { id: 'math19-22', src: '溫故歷屆基測試題（93 基測二）',
      q: `下列哪一個選項中的兩個圖形<u>不是</u>相似形？<br>(A) 長方形 $3\\times2$ 與 $4\\times6$　(B) 兩個 $60^\\circ$ 的菱形（邊長 3 與 4）<br>(C) 兩個五邊形（邊長 24、18、18、24、… 內角 $90^\\circ,120^\\circ$；另一個邊長 32、24、… 內角 $100^\\circ,110^\\circ$）　(D) 兩個正六邊形（邊長 3 與 4）`,
      img: '',
      opts: ['(A)', '(B)', '(C)', '(D)'], ans: 2,
      exp: `相似多邊形必須符合「對應邊成比例」且「對應角相等」。<br>(A) $3:2=6:4$ 長寬比相同；(B) 菱形四邊相等且角度皆為 $60^\\circ$、$120^\\circ$；(D) 正六邊形角度相同、邊長成比例，三者皆相似。<br>(C) 兩五邊形的對應內角分別為 $90^\\circ$ 與 $100^\\circ$、$120^\\circ$ 與 $110^\\circ$，對應角不相等，故不相似。` },
    { id: 'math19-23', src: '溫故歷屆基測試題（94 基測一）',
      q: `如圖，$\\overline{AQ}$ 為 $\\angle BAC$ 的角平分線，P 在 $\\overline{AQ}$ 上，且 $\\overline{PB}\\perp\\overline{AB}$、$\\overline{QC}\\perp\\overline{AC}$。若 $\\overline{PB}=3$、$\\overline{QC}=9$、$\\overline{AP}=5$，則 $\\overline{PQ}=$？`,
      img: '',
      opts: ['7', '10', '12', '15'], ans: 1,
      exp: `$\\because \\overline{AQ}$ 為 $\\angle BAC$ 的角平分線 $\\therefore \\angle PAB=\\angle PAC$，又 $\\angle B=\\angle C=90^\\circ$<br>$\\triangle BAP\\sim\\triangle CAQ\\Rightarrow\\overline{AP}:\\overline{AQ}=\\overline{BP}:\\overline{CQ}\\Rightarrow5:\\overline{AQ}=3:9$<br>$\\overline{AQ}=15$，$\\overline{PQ}=15-5=10$` },
    { id: 'math19-24', src: '溫故歷屆基測試題（94 基測一）',
      q: `如圖是兩全等長方形玻璃板放置的情形，其中分成甲、乙、丙、丁四塊梯形及一塊平行四邊形。若甲、乙、丙、丁的面積比為 $4:3:5:6$，則此四梯形的關係，下列敘述何者正確？`,
      img: '',
      opts: ['甲乙相似', '甲丙相似', '乙丁相似', '甲乙丙丁均不相似'], ans: 3,
      exp: `由全等長方形的平行關係可得 $\\angle1=\\angle2$、$\\angle2=\\angle3$、$\\angle4=\\angle5$ 等，且矩形四內角為直角，故甲與乙的四個內角可對應相等；<br>但 $\\overline{AB}:\\overline{CD}=1:1$，而甲：乙面積比 $=4:3$，所以對應邊<b>不成比例</b>。<br>同理甲與丙、乙與丁也不成比例，因此甲、乙、丙、丁均不相似。` },
    { id: 'math19-25', src: '溫故歷屆基測試題（94 基測二）',
      q: `如圖，四邊形 ABCD 是正方形，E、F 兩點分別在 $\\overline{CD}$、$\\overline{AD}$ 上，延長 $\\overline{EF}$ 交直線 BC 於 G 點。若 $\\overline{AB}=12$，$\\overline{DE}=8$，$\\overline{DF}=6$，則四邊形 AFGB 面積為何？`,
      img: '',
      opts: ['126', '132', '140', '144'], ans: 0,
      exp: `$\\overline{CE}=\\overline{CD}-\\overline{DE}=12-8=4$。$\\because \\overline{AD}\\parallel\\overline{BC}$　$\\therefore \\triangle DEF\\sim\\triangle CEG$（AA 相似）<br>$\\triangle DEF=\\dfrac12\\times6\\times8=24$<br>面積比 $=\\overline{DE}^2:\\overline{CE}^2=8^2:4^2=4:1\\Rightarrow\\triangle CEG=24\\div4=6$<br>四邊形 AFGB 面積 $=12^2-24+6=126$` },

    /* ========== 模擬學力測驗試題 ========== */
    { id: 'math19-26', src: '模擬學力測驗試題',
      q: `有一長方形花圃，長、寬分別為 30 公尺、20 公尺，今在其內部開闢一條步道（左右兩側步道各寬 3 公尺、上下兩側各寬 $x$ 公尺），已知剩餘的花圃與原來的長方形相似，求 $x=$？`,
      img: '',
      opts: ['2', '4', '6', '8'], ans: 0,
      exp: `剩餘花圃長 $=30-3\\times2=24$，寬 $=20-2x$。<br>相似 $\\Rightarrow(30-3\\times2):(20-2x)=30:20$<br>$24\\times20=30(20-2x)$，$480=600-60x$，$x=2$` },
    { id: 'math19-27', src: '模擬學力測驗試題',
      q: `在 $\\triangle ABC$ 中，$\\angle BAC=90^\\circ$，$\\overline{AB}=8$，$\\overline{AC}=15$，以 A 為圓心，$\\overline{AB}$ 長為半徑畫弧交 $\\overline{BC}$ 於 D，則 $\\overline{BD}$ 的長 $=$？`,
      img: '',
      opts: ['$\\dfrac{98}{17}$', '$\\dfrac{108}{17}$', '$\\dfrac{118}{17}$', '$\\dfrac{128}{17}$'], ans: 3,
      exp: `$\\overline{BC}=\\sqrt{8^2+15^2}=17$。作 $\\overline{AE}\\perp\\overline{BC}$ 於 E，因 $\\overline{AB}=\\overline{AD}$，E 為 $\\overline{BD}$ 中點。<br>設 $\\overline{BE}=x$，則 $\\overline{CE}=17-x$。<br>$\\overline{AB}^2-\\overline{BE}^2=\\overline{AE}^2=\\overline{AC}^2-\\overline{CE}^2$<br>$8^2-x^2=15^2-(17-x)^2\\Rightarrow34x=128\\Rightarrow x=\\dfrac{64}{17}$<br>$\\overline{BD}=2x=\\dfrac{128}{17}$` },
    { id: 'math19-28', src: '模擬學力測驗試題',
      q: `如圖，在坐標平面上有兩條光線從 $P(7,9)$ 射出，其中一條碰到 y 軸上一點 $Q(0,3)$ 後繼續前進，另外一條射出後碰到 x 軸上的 R 點，在經過 $S(15,7)$ 後繼續前進，請問 R 點坐標？`,
      img: '',
      opts: ['$\\left(\\dfrac{25}{2},0\\right)$', '$\\left(\\dfrac{25}{3},0\\right)$', '$\\left(\\dfrac{23}{2},0\\right)$', '$\\left(\\dfrac{23}{3},0\\right)$'], ans: 2,
      exp: `設 R 為 $(x,0)$。光線經 x 軸反射，入射角 = 反射角，利用相似三角形（兩直角三角形的對應邊成比例）：<br>$\\dfrac{15-x}{x-7}=\\dfrac79$，$9(15-x)=7(x-7)$，$135-9x=7x-49$，$16x=184$，$x=\\dfrac{23}{2}$<br>（驗證：S 對 x 軸的對稱點 $S'(15,-7)$，$P(7,9)$ 與 $S'$ 連線與 x 軸交於 $x=7+\\dfrac{9}{2}=\\dfrac{23}{2}$ ✓）<br>$\\therefore R\\left(\\dfrac{23}{2},0\\right)$` },
    { id: 'math19-29', src: '模擬學力測驗試題',
      q: `如圖，$\\triangle ABC$ 中，$\\overline{DE}\\parallel\\overline{BC}$，$\\overline{EF}\\parallel\\overline{CD}$（D 在 $\\overline{AB}$ 上，E 在 $\\overline{AC}$ 上，F 在 $\\overline{AD}$ 上），假設 $\\overline{AF}=12$，$\\overline{AB}=27$，求 $\\overline{AD}=$？`,
      img: '',
      opts: ['16', '18', '20', '24'], ans: 1,
      exp: `$\\because \\overline{DE}\\parallel\\overline{BC}$，$\\overline{EF}\\parallel\\overline{CD}$<br>$\\therefore \\dfrac{\\overline{AD}}{\\overline{AB}}=\\dfrac{\\overline{AE}}{\\overline{AC}}$，$\\dfrac{\\overline{AF}}{\\overline{AD}}=\\dfrac{\\overline{AE}}{\\overline{AC}}$<br>所以 $\\dfrac{\\overline{AD}}{\\overline{AB}}=\\dfrac{\\overline{AF}}{\\overline{AD}}\\Rightarrow\\overline{AD}^2=\\overline{AF}\\times\\overline{AB}=12\\times27=324$<br>$\\overline{AD}=\\sqrt{324}=18$` },
    { id: 'math19-30', src: '模擬學力測驗試題',
      q: `四邊形 ABCD 的各邊長分別為 18 公分、9 公分、12 公分、21 公分，另一相似四邊形 $A'B'C'D'$ 的最短邊長為 6 公分，則四邊形 $A'B'C'D'$ 之周長為？`,
      img: '',
      opts: ['40 公分', '50 公分', '75 公分', '90 公分'], ans: 0,
      exp: `原四邊形周長 $=18+9+12+21=60$，最短邊為 9，對應 $A'B'C'D'$ 的最短邊 6。<br>相似比 $9:6=3:2$，周長比也為 $3:2$。<br>設周長為 $x$：$3:2=60:x\\Rightarrow x=40$（公分）` },
    { id: 'math19-31', src: '模擬學力測驗試題',
      q: `如圖，梯形 ABCD 中，$\\overline{AD}\\parallel\\overline{BC}$，$\\overline{EF}\\parallel\\overline{BC}$，若 $\\overline{AE}:\\overline{BE}=1:2$，$\\overline{AD}=3$，$\\overline{BC}=9$，則 $\\overline{EF}=$？`,
      img: '',
      opts: ['4', '5', '6', '7'], ans: 1,
      exp: `作 $\\overline{AH}\\parallel\\overline{CD}$，交 $\\overline{EF}$ 於 G，交 $\\overline{BC}$ 於 H，則 $\\overline{CH}=\\overline{FG}=\\overline{AD}=3$，$\\overline{BH}=9-3=6$。<br>$\\overline{EG}:\\overline{BH}=\\overline{AE}:\\overline{AB}\\Rightarrow\\overline{EG}:6=1:(1+2)\\Rightarrow\\overline{EG}=2$<br>$\\overline{EF}=\\overline{EG}+\\overline{FG}=2+3=5$<br>（公式：$\\overline{EF}=\\dfrac{2\\times3+1\\times9}{1+2}=5$）` },
    { id: 'math19-32', src: '模擬學力測驗試題',
      q: `$\\triangle ABC$ 中，$\\angle A=90^\\circ$，$\\overline{AB}=9$，$\\overline{AC}=12$，$\\overline{DE}\\parallel\\overline{BC}$ 且 $\\overline{DE}$ 分別交 $\\overline{AB}$、$\\overline{AC}$ 於 D、E 兩點，若 $\\overline{AD}=3$，則四邊形 BDEC 的面積 $=$？`,
      img: '',
      opts: ['34', '36', '48', '64'], ans: 2,
      exp: `$\\because \\overline{DE}\\parallel\\overline{BC}$　$\\therefore \\overline{AD}:\\overline{AB}=\\overline{AE}:\\overline{AC}$，即 $3:9=\\overline{AE}:12\\Rightarrow\\overline{AE}=4$<br>四邊形 BDEC 面積 $=\\triangle ABC-\\triangle ADE=\\dfrac12\\times9\\times12-\\dfrac12\\times3\\times4=54-6=48$` },
    { id: 'math19-33', src: '模擬學力測驗試題',
      q: `如圖，C、O、A 共線，$\\overline{AB}\\perp y$ 軸，$\\overline{CD}\\perp x$ 軸，其中 $A(2y,y)$、$B(0,6)$，若 $\\triangle ABO$ 面積 $=2\\times\\triangle ODC$ 面積，求 C 點坐標。`,
      img: '',
      opts: ['$(-6\\sqrt2,\\,3\\sqrt2)$', '$(-6\\sqrt2,\\,-3\\sqrt2)$', '$(-3\\sqrt2,\\,-6\\sqrt2)$', '$(3\\sqrt2,\\,-6\\sqrt2)$'], ans: 1,
      exp: `$\\because \\overline{AB}\\perp y$ 軸，A 與 B 同高 $\\Rightarrow y=6$，故 $A(12,6)$。<br>$\\overline{AB}=12$，$\\overline{BO}=6$。<br>$\\because \\overline{CD}\\perp x$ 軸，$\\overline{AB}\\parallel\\overline{DO}$，$\\therefore \\triangle ABO\\sim\\triangle ODC$。<br>面積比 $2:1\\Rightarrow$ 相似比 $\\sqrt2:1$，即 $\\dfrac{\\overline{DC}}{\\overline{BO}}=\\dfrac{\\overline{OD}}{\\overline{AB}}=\\dfrac{1}{\\sqrt2}$。<br>$\\overline{DC}=\\dfrac{6}{\\sqrt2}=3\\sqrt2$，$\\overline{OD}=\\dfrac{12}{\\sqrt2}=6\\sqrt2$。<br>C 在第三象限（C、O、A 共線）：$C(-6\\sqrt2,-3\\sqrt2)$，$D(-6\\sqrt2,0)$。` },
    { id: 'math19-34', src: '模擬學力測驗試題',
      q: `在直角坐標平面上，$A(0,0)$、$B(12,0)$、$C(8,8)$，若 $\\triangle ABC\\sim\\triangle AB'C'$，$\\overline{AB}:\\overline{AB'}=1:2$，且 $B'$ 在 x 軸上，則 $B'$ 點坐標為何？`,
      img: '',
      opts: ['$(\\pm22,0)$', '$(\\pm23,0)$', '$(\\pm24,0)$', '$(\\pm25,0)$'], ans: 2,
      exp: `設 $B'(x,0)$。$\\because \\overline{AB}:\\overline{AB'}=1:2$，即 $12:|x|=1:2\\Rightarrow|x|=24$，$x=\\pm24$。<br>$\\therefore B'(24,0)$ 或 $(-24,0)$，即 $(\\pm24,0)$。` },
    { id: 'math19-35', src: '模擬學力測驗試題',
      q: `如圖，$\\triangle ABC$ 中，$\\angle B=90^\\circ$，$\\overline{PQ}\\perp\\overline{AC}$（P 在 $\\overline{AB}$ 上，Q 在 $\\overline{AC}$ 上），$\\overline{AB}=8$ 公分，$\\overline{BC}=6$ 公分，$\\triangle APQ$ 面積為 $\\triangle ABC$ 面積的一半，則 $\\overline{PQ}=$？`,
      img: '',
      opts: ['$\\sqrt2$', '$2\\sqrt2$', '$3\\sqrt2$', '$5\\sqrt2$'], ans: 2,
      exp: `$\\because \\angle A=\\angle A$，$\\angle AQP=\\angle ABC=90^\\circ$　$\\therefore \\triangle APQ\\sim\\triangle ACB$（PQ 對應 CB）<br>面積比 $=\\overline{PQ}^2:\\overline{BC}^2=1:2$，即 $\\overline{PQ}^2:6^2=1:2$<br>$\\overline{PQ}^2=18\\Rightarrow\\overline{PQ}=3\\sqrt2$` },

    /* ========== 進階練習題 ========== */
    { id: 'math19-36', src: '進階練習題',
      q: `如圖所示，$\\triangle ABC$ 的面積是 12 平方公分，$\\angle BAC=30^\\circ$，且 $\\overline{AD}:\\overline{DB}=\\overline{AE}:\\overline{EC}=1:2$，若四邊形 DBCE 的面積是 $a$ 平方公分，請問下列敘述何者正確？`,
      img: '',
      opts: ['$0&lt;a\\le4$', '$4&lt;a\\le6$', '$6&lt;a\\le10$', '$a>10$'], ans: 3,
      exp: `$\\overline{AD}:\\overline{DB}=\\overline{AE}:\\overline{EC}=1:2\\Rightarrow\\overline{AD}:\\overline{AB}=\\overline{AE}:\\overline{AC}=1:3$，故 $\\overline{DE}\\parallel\\overline{BC}$。<br>$\\dfrac{\\triangle ADE}{\\triangle ABC}=\\left(\\dfrac{1}{1+2}\\right)^2=\\dfrac19$<br>$\\triangle ADE=12\\times\\dfrac19=\\dfrac43$<br>$a=12-\\dfrac43=\\dfrac{32}{3}=10\\dfrac23>10$` },
    { id: 'math19-37', src: '進階練習題',
      q: `如圖，$\\triangle ABC$ 中，D 在 $\\overline{AB}$ 上，$\\angle BCD=\\angle A$，$\\overline{AC}=8$，$\\overline{AD}=5$，$\\overline{BD}=4$，則 $\\overline{BC}$ 之長等於？`,
      img: '',
      opts: ['4', '5', '6', '7'], ans: 2,
      exp: `$\\because \\angle BCD=\\angle A$，$\\angle B=\\angle B$　$\\therefore \\triangle ABC\\sim\\triangle CBD$（AA 相似）<br>$\\overline{AB}:\\overline{BC}=\\overline{BC}:\\overline{BD}$，即 $9:\\overline{BC}=\\overline{BC}:4$（$\\overline{AB}=5+4=9$）<br>$\\overline{BC}^2=36\\Rightarrow\\overline{BC}=6$（負不合）` },
    { id: 'math19-38', src: '進階練習題',
      q: `如圖，梯形 ABCD 中，$\\overline{AB}\\parallel\\overline{CD}$，對角線交於 E，$\\triangle DCE:\\triangle DCB=1:3$，則 $\\triangle DCE:\\triangle ABE=$？`,
      img: '',
      opts: ['$1:2$', '$1:4$', '$1:6$', '$1:8$'], ans: 1,
      exp: `$\\triangle DCE$ 與 $\\triangle DCB$ 同底 $\\overline{DC}$，面積比等於高之比，也等於 $\\overline{DE}:\\overline{DB}=1:3$，故 $\\overline{DE}:\\overline{BE}=1:2$。<br>$\\because \\overline{AB}\\parallel\\overline{CD}$　$\\therefore \\triangle DCE\\sim\\triangle BAE$<br>面積比 $=\\overline{DE}^2:\\overline{BE}^2=1:4$` },
    { id: 'math19-39', src: '進階練習題',
      q: `如圖，$\\overline{AD}\\parallel\\overline{BC}$，$\\overline{AB}\\parallel\\overline{DE}$，$\\overline{AF}\\parallel\\overline{CD}$ 且 $\\overline{AF}\\perp\\overline{DE}$，若 $\\overline{AD}=5$，$\\overline{DF}=4$ 且平行四邊形 ABED 的面積是 36，則梯形 ABCD 的面積是？`,
      img: '',
      opts: ['70 平方單位', '80 平方單位', '90 平方單位', '100 平方單位'], ans: 2,
      exp: `$\\triangle ADF$ 為 $3$-$4$-$5$ 直角三角形（$\\overline{AF}\\perp\\overline{DE}$），故 $\\overline{AF}=3$。<br>平行四邊形 ABED 面積 $=\\overline{DE}\\times\\overline{AF}=36\\Rightarrow\\overline{DE}=12$。<br>$\\triangle ADF\\sim\\triangle CED$，對應邊 $\\overline{DF}:\\overline{DE}=4:12=1:3$，面積比 $1:9$。<br>$\\triangle ADF=\\dfrac12\\times4\\times3=6\\Rightarrow\\triangle CED=54$<br>梯形 ABCD 面積 $=36+54=90$（平方單位）` },
    { id: 'math19-40', src: '進階練習題',
      q: `線段 $\\overline{AC}=1$，在 $\\overline{AC}$ 間找一點 B，使得 $\\overline{AC}:\\overline{AB}=\\overline{AB}:\\overline{BC}$，則 $\\dfrac{\\overline{AB}}{\\overline{BC}}=$？`,
      img: '',
      opts: ['$\\dfrac{\\sqrt5-1}{2}$', '$\\dfrac{\\sqrt5+1}{2}$', '$\\dfrac{\\sqrt3-1}{2}$', '$\\dfrac{\\sqrt3+1}{2}$'], ans: 1,
      exp: `設 $\\overline{AB}=x$，則 $\\overline{BC}=1-x$。<br>$\\dfrac{1}{x}=\\dfrac{x}{1-x}\\Rightarrow x^2=1-x\\Rightarrow x^2+x-1=0$<br>$x=\\dfrac{-1\\pm\\sqrt5}{2}$，取正：$x=\\dfrac{\\sqrt5-1}{2}$。<br>$\\dfrac{\\overline{AB}}{\\overline{BC}}=\\dfrac{\\overline{AC}}{\\overline{AB}}=\\dfrac1x=\\dfrac{2}{\\sqrt5-1}=\\dfrac{\\sqrt5+1}{2}$（黃金比例）` },
    { id: 'math19-41', src: '進階練習題',
      q: `每邊長為 6 的正方形與三邊長分別為 6、8、10 的直角三角形相交，斜線部分面積（如圖，正方形的一個頂點恰在直角三角形斜邊的中點 O 上，兩圖形的重疊區域）是？`,
      img: '',
      opts: ['7 平方單位', '8 平方單位', '9 平方單位', '10 平方單位'], ans: 2,
      exp: `由圖形的互補關係（旋轉全等）可知，斜線部分面積恰等於正方形面積的 $\\dfrac14$。<br>所求面積 $=\\dfrac14\\times6^2=9$（平方單位）` },
    { id: 'math19-42', src: '進階練習題',
      q: `設 D、E 分別為 $\\triangle ABC$ 的邊 $\\overline{AB}$ 及 $\\overline{AC}$ 上的點，若 $\\overline{AD}=\\overline{DB}$ 且 $\\overline{AE}=\\dfrac12\\overline{EC}$，則 $\\triangle ADE$ 面積比四邊形 BCED 面積之比值為何？`,
      img: '',
      opts: ['$\\dfrac15$', '$\\dfrac16$', '$\\dfrac12$', '$1$'], ans: 0,
      exp: `$\\overline{AD}:\\overline{AB}=1:2$；$\\overline{AE}=\\dfrac12\\overline{EC}\\Rightarrow\\overline{AE}:\\overline{AC}=1:3$。<br>（兩三角形共用 $\\angle A$，面積比 $=$ 夾角兩邊乘積之比）<br>$\\triangle ADE:\\triangle ABC=\\dfrac12\\times\\dfrac13:1=\\dfrac16:1=1:6$<br>四邊形 BCED 面積 $=\\triangle ABC-\\triangle ADE$，所求 $=\\dfrac{1}{6-1}=\\dfrac15$` },
    { id: 'math19-43', src: '進階練習題',
      q: `測量人員為了測量湖的寬度，將測量資料繪成下圖（$\\overline{AB}$ 為湖寬 $x$，$\\overline{AP}=6$，$\\overline{CP}=4$，$\\overline{CD}=10$，且 $\\triangle ABP\\sim\\triangle CDP$），請算出湖寬 $\\overline{AB}$ 為？`,
      img: '',
      opts: ['15 m', '12 m', '10 m', '8 m'], ans: 0,
      exp: `由 $\\triangle ABP\\sim\\triangle CDP$，對應邊成比例：<br>$\\dfrac{\\overline{AB}}{\\overline{CD}}=\\dfrac{\\overline{AP}}{\\overline{CP}}\\Rightarrow\\dfrac{x}{10}=\\dfrac64\\Rightarrow4x=60\\Rightarrow x=15$（m）` },
    { id: 'math19-44', src: '進階練習題',
      q: `如圖，ABCD 為平行四邊形，F 為 $\\overline{AC}$ 與 $\\overline{BE}$ 之交點（E 在 $\\overline{AD}$ 上），$4\\overline{AE}=3\\overline{DE}$，求 $\\triangle AEF$ 面積 $:$ $\\triangle BCF$ 面積 $=$？`,
      img: '',
      opts: ['$3:7$', '$9:49$', '$16:25$', '$16:49$'], ans: 1,
      exp: `$\\because 4\\overline{AE}=3\\overline{DE}$　$\\therefore \\overline{AE}:\\overline{DE}=3:4\\Rightarrow\\overline{AE}:\\overline{AD}=3:(3+4)=3:7$<br>$\\overline{AD}=\\overline{BC}$，所以 $\\overline{AE}:\\overline{BC}=3:7$。<br>$\\overline{AE}\\parallel\\overline{BC}\\Rightarrow\\triangle AEF\\sim\\triangle CBF$<br>面積比 $=3^2:7^2=9:49$` },
    { id: 'math19-45', src: '進階練習題',
      q: `圖中，ABCD 及 EFGH 均為矩形，ABCD 內接於 EFGH（A 在 $\\overline{FG}$、B 在 $\\overline{GH}$、C 在 $\\overline{HE}$、D 在 $\\overline{EF}$ 上），$\\overline{AB}=\\overline{CD}=15$ cm，$\\overline{DA}=30$ cm，$\\overline{FD}=20$ cm，請問 $\\overline{EC}$ 的長為？`,
      img: '',
      opts: ['15 cm', '12 cm', '10 cm', '$10\\sqrt3$ cm'], ans: 2,
      exp: `由圖形可知 $\\triangle ECD\\sim\\triangle FDA$（$\\angle E=\\angle F=90^\\circ$，且 $\\angle ECD=\\angle FDA$ 皆與 $\\angle EDC$ 互餘）。<br>$\\dfrac{\\overline{EC}}{\\overline{CD}}=\\dfrac{\\overline{FD}}{\\overline{DA}}\\Rightarrow\\dfrac{\\overline{EC}}{15}=\\dfrac{20}{30}\\Rightarrow\\overline{EC}=10$（cm）` }
  ]
};
