/* Unit 14 平面圖形與立體圖形・外掛補充包（math_sup14.js）
 * 來源對照：參考書《KO基測數學總複習》第 13 單元〈平面圖形與立體圖形〉
 * 處理說明：原檔誤掛於 window.MATH_DATA.math_sup14 且含舊版 notes/traps 欄位，
 *          已全面轉換為新版 window.MATH_SUP.math14 = { tips, questions } 標準外掛格式，並保留全部表格與 SVG 圖形。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const tips = [
    '<b>立體圖形（柱體、錐體、展開圖）總表：</b>' +
    '<div class="overflow-x-auto my-2">' +
    '<table class="w-full text-xs border-collapse text-center">' +
    '<thead><tr><th class="border border-slate-300 dark:border-slate-600 p-1">立體名稱</th><th class="border border-slate-300 dark:border-slate-600 p-1">頂點、邊、面數</th><th class="border border-slate-300 dark:border-slate-600 p-1">體積與表面積公式</th></tr></thead>' +
    '<tbody>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1"><b>$n$ 角柱</b></td><td class="border border-slate-300 dark:border-slate-600 p-1">頂點 $2n$、邊 $3n$、面 $n+2$<br>（尤拉公式 $V-E+F=2$）</td><td class="border border-slate-300 dark:border-slate-600 p-1">體積 $V=$ 底面積 $\\times$ 高<br>表面積 $=2\\times$ 底面積 $+$ 底面周長 $\\times$ 高</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1"><b>圓柱體</b></td><td class="border border-slate-300 dark:border-slate-600 p-1">兩底面為全等圓<br>側面展開為長方形（長 $=2\\pi r$）</td><td class="border border-slate-300 dark:border-slate-600 p-1">體積 $V=\\pi r^2 h$<br>表面積 $A=2\\pi r^2+2\\pi rh$</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1"><b>$n$ 角錐</b></td><td class="border border-slate-300 dark:border-slate-600 p-1">頂點 $n+1$、邊 $2n$、面 $n+1$</td><td class="border border-slate-300 dark:border-slate-600 p-1">體積 $V=\\dfrac{1}{3}\\times$ 底面積 $\\times$ 高<br>側面為 $n$ 個等腰三角形</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1"><b>圓錐體</b></td><td class="border border-slate-300 dark:border-slate-600 p-1">側面展開為扇形<br>（半徑 $R=\\sqrt{h^2+r^2}$，弧長 $=2\\pi r$）</td><td class="border border-slate-300 dark:border-slate-600 p-1">體積 $V=\\dfrac{1}{3}\\pi r^2 h$<br>表面積 $=\\pi r^2+\\pi rR$</td></tr>' +
    '</tbody></table></div>',
    '<b>旋轉體與積木表面積口訣：</b><br>① <b>旋轉體：</b>長方形繞一邊旋轉一周得<b>圓柱</b>（旋轉軸為高 $h$，另一邊為半徑 $r$）；直角三角形繞一股旋轉一周得<b>圓錐</b>（旋轉軸為高 $h$，另一股為半徑 $r$）。<br>② <b>無凹陷積木表面積：</b>全部表面積 $=2\\times(\\text{正視圖面積}+\\text{上視圖面積}+\\text{側視圖面積})$（若中間有凹洞則需額外加上凹洞側壁面積）。',
    '<b>立體表面最短路徑（螞蟻爬行問題）：</b>將相鄰兩個面攤平在同一平面上（例如正方體表面 $A$ 到 $B$ 攤成長方形），利用<b>兩點之間線段最短</b>與<b>畢氏定理</b>求斜邊長，切勿走立體對角線穿過內部！',
    '<b>容積、容量單位換算與排水法：</b><br>① $1\\text{ 公秉 (kL)}=1\\text{ m}^3=1000\\text{ 公升 (L)}=1\\text{ 度水}$；$1\\text{ 公升 (L)}=1000\\text{ mL}=1000\\text{ cm}^3$。<br>② <b>不規則物體排水法：</b>完全沒入水中且未溢出時，<b>物體體積 $=$ 容器內部底面積 $\\times$ 水面上升高度</b>。',
    '<b>有厚度的容器容積（無蓋高度只減 1 倍厚度！）：</b><br>① <b>有蓋：</b>內部(長、寬、高) $=$ 外部(長、寬、高) $-\\ 2\\times\\text{厚度}$。<br>② <b>無蓋：</b>內部(長、寬) $=$ 外部(長、寬) $-\\ 2\\times\\text{厚度}$；<b>內部高 $=$ 外部高 $-\\ 1\\times\\text{厚度}$</b>（上方無蓋）。<br>③ <b>容器材料體積</b> $=$ 外部體積 $-$ 內部容積。',
    '<b>柱體與錐體體積的「$\\dfrac{1}{3}$」別弄混：</b>柱體體積 $=$ 底面積 $\\times$ 高（不乘 $\\frac{1}{3}$）；錐體體積 $=\\dfrac{1}{3}\\times$ 底面積 $\\times$ 高（一定要乘 $\\frac{1}{3}$）。',
    '<b>長方形捲成圓柱，邊長是「圓周長」不是半徑：</b>將長 $80\\text{ cm}$ 的邊捲成圓柱底面時，$2\\pi r=80\\Rightarrow r=\\dfrac{40}{\\pi}$，而非 $r=80$ 或 $r=40$！',
    '<b>補角與餘角的比例列式要加括號：</b>若 $\\angle A=3x^\\circ,\\ \\angle B=x^\\circ$，補角為 $(180-3x)^\\circ$ 與 $(180-x)^\\circ$，交叉相乘時 $5(180-3x)=3(180-x)$ 要記得分配律展開。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup14-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '設有 $A、B$ 兩角，其度數比為 $3:1$，且此兩角的補角度數比為 $3:5$，求此 $A、B$ 兩角的度數分別為何？',
      ['$\\angle A=75^\\circ,\\ \\angle B=25^\\circ$', '$\\angle A=90^\\circ,\\ \\angle B=30^\\circ$', '$\\angle A=105^\\circ,\\ \\angle B=35^\\circ$', '$\\angle A=120^\\circ,\\ \\angle B=40^\\circ$'],
      1,
      '設 $\\angle A=3x^\\circ,\\ \\angle B=x^\\circ$，兩角補角分別為 $(180-3x)^\\circ$ 與 $(180-x)^\\circ$。<br>由 $(180-3x):(180-x)=3:5\\Rightarrow 5(180-3x)=3(180-x)\\Rightarrow 900-15x=540-3x$<br>$12x=360\\Rightarrow x=30$，故 $\\angle A=90^\\circ,\\ \\angle B=30^\\circ$，選 (B)。'
    ),
    Q(
      '若 $\\angle B=70^\\circ$，且 $2\\angle B$ 與 $5\\angle A$ 互為補角，則 $\\angle A$ 的對頂角是多少度？',
      ['$6^\\circ$', '$8^\\circ$', '$10^\\circ$', '$12^\\circ$'],
      1,
      '互補兩角和為 $180^\\circ$：$2\\angle B+5\\angle A=180^\\circ\\Rightarrow 2\\times 70^\\circ+5\\angle A=180^\\circ\\Rightarrow 5\\angle A=40^\\circ\\Rightarrow \\angle A=8^\\circ$。<br>對頂角相等，故 $\\angle A$ 的對頂角為 $8^\\circ$，選 (B)。'
    ),
    Q(
      '如圖，在 $\\triangle ABC$ 中，$D$ 在 $\\overline{AB}$ 上，且 $\\overline{AD}$ 為 $\\overline{BD}$ 的 $\\dfrac{1}{6}$，若 $\\triangle ABC$ 的面積為 $14$，求 $\\triangle ADC$ 的面積？',
      ['$1$', '$2$', '$3$', '$4$'],
      1,
      '因為 $\\overline{AD}=\\dfrac{1}{6}\\overline{BD}$，所以 $\\overline{AD}:\\overline{BD}=1:6\\Rightarrow \\overline{AD}=\\dfrac{1}{7}\\overline{AB}$。<br>$\\triangle ADC$ 與 $\\triangle ABC$ 同高，面積比等於底邊比：$\\triangle ADC=\\dfrac{1}{7}\\times 14=2$，選 (B)。',
      '<svg viewBox="0 0 220 120" width="220" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同高三角形面積比圖"><polygon points="105,18 25,100 195,100" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="88" y1="35" x2="195" y2="100" stroke="currentColor" stroke-width="1.3"/><text x="103" y="13" fill="currentColor" font-size="12">A</text><text x="12" y="105" fill="currentColor" font-size="12">B</text><text x="200" y="105" fill="currentColor" font-size="12">C</text><text x="75" y="33" fill="currentColor" font-size="12">D</text></svg>'
    ),
    Q(
      '如圖，在 $\\triangle ABC$ 中，$\\angle ABC=60^\\circ,\\ \\angle ACB=45^\\circ$，$\\overline{AD}$ 與 $\\overline{CF}$ 為高，且相交於 $P$，$\\angle ABC$ 的平分線 $\\overline{BE}$ 分別交 $\\overline{AD}、\\overline{CF}、\\overline{AC}$ 於 $Q、S、E$，則圖中的等腰三角形有多少個？',
      ['$3$ 個', '$4$ 個', '$5$ 個', '$6$ 個'],
      2,
      '逐一算出各角角度：<br>① $\\triangle QAB$：$\\angle QAB=30^\\circ,\\ \\angle QBA=30^\\circ$（兩底角 $30^\\circ$）；<br>② $\\triangle SBC$：$\\angle SBC=30^\\circ,\\ \\angle SCB=30^\\circ$（兩底角 $30^\\circ$）；<br>③ $\\triangle BAE$：$\\angle BAE=75^\\circ,\\ \\angle BEA=75^\\circ$（兩底角 $75^\\circ$）；<br>④ $\\triangle PQS$：三個內角皆為 $60^\\circ$（正三角形亦為等腰三角形）；<br>⑤ $\\triangle DAC$：$\\angle DAC=45^\\circ,\\ \\angle DCA=45^\\circ$（等腰直角三角形）。<br>共 $5$ 個，選 (C)。',
      '<svg viewBox="0 0 220 155" width="220" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高與角平分線交錯等腰三角形圖"><polygon points="85,18 25,135 195,135" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="85" y1="18" x2="85" y2="135" stroke="currentColor"/><line x1="195" y1="135" x2="55" y2="76" stroke="currentColor"/><line x1="25" y1="135" x2="148" y2="85" stroke="currentColor"/><text x="82" y="13" fill="currentColor" font-size="12">A</text><text x="12" y="140" fill="currentColor" font-size="12">B</text><text x="200" y="140" fill="currentColor" font-size="12">C</text><text x="82" y="150" fill="currentColor" font-size="12">D</text><text x="153" y="85" fill="currentColor" font-size="12">E</text><text x="41" y="76" fill="currentColor" font-size="12">F</text><text x="90" y="83" fill="currentColor" font-size="11">P</text><text x="72" y="114" fill="currentColor" font-size="11">Q</text><text x="108" y="106" fill="currentColor" font-size="11">S</text></svg>'
    ),
    Q(
      '如圖，南二高斜張橋，橋面上 $\\overline{BC}=\\overline{CD}=\\overline{DE}=\\overline{EF}$，主塔頂 $A$ 處 $\\angle BAF=90^\\circ$ 且 $A$ 在 $\\overline{BF}$ 的中垂線上（$\\overline{AD}\\perp\\overline{BF}$），則圖中「鈍角三角形、銳角三角形、直角三角形」各有幾個？（只考慮以 $A$ 為頂點的三角形）',
      ['鈍角 $2$ 個、銳角 $3$ 個、直角 $5$ 個', '鈍角 $3$ 個、銳角 $2$ 個、直角 $5$ 個', '鈍角 $2$ 個、銳角 $4$ 個、直角 $4$ 個', '鈍角 $4$ 個、銳角 $2$ 個、直角 $4$ 個'],
      0,
      '共有 $C^5_2=10$ 個以 $A$ 為頂點的三角形：<br>① <b>鈍角三角形（$2$ 個）</b>：$\\triangle ABC$（$\\angle ACB>90^\\circ$）、$\\triangle AFE$（$\\angle AEF>90^\\circ$）；<br>② <b>銳角三角形（$3$ 個）</b>：$\\triangle ABE$、$\\triangle ACE$、$\\triangle AFC$；<br>③ <b>直角三角形（$5$ 個）</b>：$\\triangle BAF$（$\\angle BAF=90^\\circ$），以及以 $\\angle ADB=90^\\circ$ 或 $\\angle ADF=90^\\circ$ 為直角的 $\\triangle ABD、\\triangle ACD、\\triangle AED、\\triangle AFD$。選 (A)。',
      '<svg viewBox="0 0 280 115" width="280" height="115" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="斜張橋三角形分類計數圖"><line x1="20" y1="95" x2="260" y2="95" stroke="currentColor" stroke-width="2"/><line x1="140" y1="20" x2="140" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="140" y1="20" x2="30" y2="95" stroke="currentColor"/><line x1="140" y1="20" x2="85" y2="95" stroke="currentColor"/><line x1="140" y1="20" x2="195" y2="95" stroke="currentColor"/><line x1="140" y1="20" x2="250" y2="95" stroke="currentColor"/><text x="136" y="14" fill="currentColor" font-size="12">A</text><text x="18" y="109" fill="currentColor" font-size="11">B</text><text x="81" y="109" fill="currentColor" font-size="11">C</text><text x="136" y="109" fill="currentColor" font-size="11">D</text><text x="191" y="109" fill="currentColor" font-size="11">E</text><text x="247" y="109" fill="currentColor" font-size="11">F</text></svg>'
    ),
    Q(
      '若 $\\angle A$ 的補角是 $65^\\circ$，$\\angle B$ 的餘角是 $75^\\circ$，求 $\\angle A-\\angle B=?$',
      ['$90^\\circ$', '$100^\\circ$', '$110^\\circ$', '$115^\\circ$'],
      1,
      '$\\angle A=180^\\circ-65^\\circ=115^\\circ$；$\\angle B=90^\\circ-75^\\circ=15^\\circ$。<br>故 $\\angle A-\\angle B=115^\\circ-15^\\circ=100^\\circ$，選 (B)。'
    ),
    Q(
      '有一個十二角柱有 $a$ 個頂點、$b$ 個邊、$c$ 個面。請問：$(a+c)-b=?$',
      ['$0$', '$1$', '$2$', '$4$'],
      2,
      '十二角柱有 $a=2\\times 12=24$ 個頂點、$b=3\\times 12=36$ 個邊、$c=12+2=14$ 個面。<br>故 $(a+c)-b=(24+14)-36=2$（符合尤拉公式 $V+F-E=2$），選 (C)。'
    ),
    Q(
      '有一個五角錐形的巧克力，今天在角錐上平行於底面橫切一刀（不可切到頂點也不可切到底面），可將巧克力分成上下兩個部分，請問：這兩部分的立體圖形<b>合計</b>共有多少個頂點、面與邊呢？',
      ['$15$ 個頂點、$12$ 個面、$25$ 個邊', '$16$ 個頂點、$13$ 個面、$25$ 個邊', '$16$ 個頂點、$12$ 個面、$20$ 個邊', '$15$ 個頂點、$13$ 個面、$20$ 個邊'],
      1,
      '上半部為小五角錐：頂點 $5+1=6$ 個、面 $5+1=6$ 個、邊 $2\\times 5=10$ 個；<br>下半部為五角柱台（結構同五角柱）：頂點 $10$ 個、面 $7$ 個、邊 $15$ 個。<br>兩部分總計：頂點 $6+10=16$ 個、面 $6+7=13$ 個、邊 $10+15=25$ 個，選 (B)。'
    ),
    Q(
      '有一個底面為圓心角 $120^\\circ$、半徑 $6$ 的扇形柱體，柱高為 $20$，則此柱體的體積為多少立方單位？',
      ['$120\\pi$', '$180\\pi$', '$240\\pi$', '$360\\pi$'],
      2,
      '柱體體積 $=$ 底面積 $\\times$ 高 $=\\left(\\dfrac{120^\\circ}{360^\\circ}\\times\\pi\\times 6^2\\right)\\times 20=12\\pi\\times 20=240\\pi$，選 (C)。'
    ),
    Q(
      '將 $8$ 個相同的圓心角 $45^\\circ$、半徑 $8$ 公分的扇形柱體緊密拼成一個大圓柱（柱高亦為 $8$ 公分），求此立體圖形的總體積為多少立方公分？',
      ['$256\\pi$', '$384\\pi$', '$512\\pi$', '$640\\pi$'],
      2,
      '$8$ 個 $45^\\circ$ 扇形剛好拼成一個半徑 $8$ 公分的完整圓，底面積 $=\\pi\\times 8^2=64\\pi$。<br>體積 $=64\\pi\\times 8=512\\pi\\ (\\text{cm}^3)$，選 (C)。'
    ),
    Q(
      '如圖，一個底面為「邊長 $4$ 的正方形挖去一個半徑 $2$ 的四分之一圓」的柱體，柱高為 $10$，求此柱體的體積為何？',
      ['$160-10\\pi$', '$160-20\\pi$', '$160-40\\pi$', '$80-10\\pi$'],
      0,
      '底面積 $=4\\times 4-\\dfrac{1}{4}\\times\\pi\\times 2^2=16-\\pi$。<br>體積 $=$ 底面積 $\\times$ 高 $=(16-\\pi)\\times 10=160-10\\pi$，選 (A)。',
      '<svg viewBox="0 0 210 130" width="210" height="130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正方形挖去四分之一圓柱體"><rect x="20" y="45" width="60" height="60" fill="rgba(59,130,246,0.18)" stroke="currentColor" stroke-width="1.5"/><path d="M 80 75 A 30 30 0 0 1 50 45 L 80 45 Z" fill="#ffffff" stroke="currentColor" stroke-width="1.3"/><line x1="20" y1="45" x2="110" y2="18" stroke="currentColor"/><line x1="80" y1="105" x2="170" y2="78" stroke="currentColor"/><line x1="110" y1="18" x2="170" y2="18" stroke="currentColor"/><line x1="170" y1="18" x2="170" y2="78" stroke="currentColor"/><text x="50" y="118" text-anchor="middle" fill="currentColor" font-size="11">4</text><text x="12" y="78" fill="currentColor" font-size="11">4</text><text x="64" y="65" fill="currentColor" font-size="10">r=2</text><text x="60" y="28" fill="currentColor" font-size="11">柱高 10</text></svg>'
    ),
    Q(
      '如圖，直角 $\\triangle ABC$ 中，高 $\\overline{AD}=14$、底邊 $\\overline{BC}=30$，若以直線 $BC$ 為旋轉軸將 $\\triangle ABC$ 旋轉一周，所得立體圖形的體積為多少立方單位？',
      ['$980\\pi$', '$1470\\pi$', '$1960\\pi$', '$5880\\pi$'],
      2,
      '旋轉一周形成上下兩個同底圓錐（底半徑 $r=\\overline{AD}=14$，兩圓錐高之和 $=\\overline{BD}+\\overline{CD}=\\overline{BC}=30$）。<br>總體積 $=\\dfrac{1}{3}\\pi r^2\\cdot\\overline{BD}+\\dfrac{1}{3}\\pi r^2\\cdot\\overline{CD}=\\dfrac{1}{3}\\pi\\times 14^2\\times 30=1960\\pi$，選 (C)。',
      '<svg viewBox="0 0 170 155" width="170" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形繞底邊旋轉成雙圓錐"><line x1="65" y1="10" x2="65" y2="145" stroke="currentColor" stroke-dasharray="4 3"/><polygon points="65,25 65,130 135,65" fill="rgba(59,130,246,0.18)" stroke="currentColor" stroke-width="1.5"/><line x1="65" y1="65" x2="135" y2="65" stroke="currentColor" stroke-dasharray="3 2"/><text x="52" y="28" fill="currentColor" font-size="12">B</text><text x="52" y="69" fill="currentColor" font-size="12">D</text><text x="52" y="133" fill="currentColor" font-size="12">C</text><text x="140" y="69" fill="currentColor" font-size="12">A</text><text x="98" y="60" fill="currentColor" font-size="11">14</text></svg>'
    ),
    Q(
      '小華用黏土捏了一個圓柱，但是他覺得柱高太高了，於是把柱高變為原柱高的 $\\dfrac{1}{4}$，如果使體積不變，則新底圓半徑應為原半徑的多少倍？',
      ['$2$ 倍', '$\\dfrac{1}{2}$ 倍', '$4$ 倍', '$\\dfrac{1}{4}$ 倍'],
      0,
      '設原半徑 $r$、原高 $h$，新半徑 $R$：$\\pi R^2\\cdot\\left(\\dfrac{1}{4}h\\right)=\\pi r^2 h\\Rightarrow R^2=4r^2\\Rightarrow R=2r$，需為原半徑的 $2$ 倍，選 (A)。'
    ),
    Q(
      '有兩張相同的長方形厚紙板（長 $80\\text{ cm}$、寬 $20\\text{ cm}$），甲將長邊捲成圓周（高 $20\\text{ cm}$），乙將寬邊捲成圓周（高 $80\\text{ cm}$），分別圍成兩個無底空心圓柱，則甲、乙兩圓柱體哪一個體積較大？',
      ['甲較大（甲為乙的 $4$ 倍）', '乙較大（乙為甲的 $4$ 倍）', '甲、乙一樣大', '甲較大（甲為乙的 $2$ 倍）'],
      0,
      '甲：$2\\pi r_1=80\\Rightarrow r_1=\\dfrac{40}{\\pi}$，體積 $=\\pi\\left(\\dfrac{40}{\\pi}\\right)^2\\times 20=\\dfrac{32000}{\\pi}\\ (\\text{cm}^3)$；<br>乙：$2\\pi r_2=20\\Rightarrow r_2=\\dfrac{10}{\\pi}$，體積 $=\\pi\\left(\\dfrac{10}{\\pi}\\right)^2\\times 80=\\dfrac{8000}{\\pi}\\ (\\text{cm}^3)$。<br>故甲較大（甲為乙的 $4$ 倍），選 (A)。'
    ),
    Q(
      '用 $1$ 公分厚的玻璃做成一個有底無蓋的長方體水箱，從水箱外面量得長、寬、高分別為 $102$ 公分、$52$ 公分、$46$ 公分，請問水箱本身的玻璃體積是多少立方公分？',
      ['$18984$ 立方公分', '$23984$ 立方公分', '$225000$ 立方公分', '$243984$ 立方公分'],
      0,
      '外部體積 $=102\\times 52\\times 46=243984\\ (\\text{cm}^3)$；<br>有底無蓋，內部高只減 $1$ 倍厚度：內部容積 $=(102-2)\\times(52-2)\\times(46-1)=100\\times 50\\times 45=225000\\ (\\text{cm}^3)$。<br>玻璃體積 $=243984-225000=18984\\ (\\text{cm}^3)$，選 (A)。'
    ),
    Q(
      '甲、乙、丙均是每邊長 $20$ 公分的正方形厚紙板，分別將其四個角各剪去一個每邊長為 $5$ 公分、$4$ 公分、$2$ 公分大小一樣的正方形後，摺成沒有蓋子的紙盒，請問做出來的紙盒哪一個容量最大呢？',
      ['甲最大', '乙最大', '丙最大', '三個一樣大'],
      1,
      '無蓋紙盒底面邊長 $=20-2x$，高 $=x$：<br>甲（$x=5$）：$(20-10)^2\\times 5=500\\ (\\text{cm}^3)$；<br>乙（$x=4$）：$(20-8)^2\\times 4=576\\ (\\text{cm}^3)$；<br>丙（$x=2$）：$(20-4)^2\\times 2=512\\ (\\text{cm}^3)$。<br>故乙的容量最大，選 (B)。'
    ),
    Q(
      '有一圓柱形塑膠瓶子，正放時裝了 $60\\text{ c.c.}$ 的優酪乳，高度為 $6\\text{ cm}$；若將此瓶子倒立（瓶嘴部分不能裝優酪乳），此時優酪乳液面距離瓶底（頂端）$4\\text{ cm}$，求此瓶子最多可裝優酪乳多少 $\\text{c.c.}$ 呢？',
      ['$90$', '$100$', '$110$', '$120$'],
      1,
      '正放時液體高度 $6\\text{ cm}$ 體積 $60\\text{ c.c.}$，故圓柱底面積 $A=60\\div 6=10\\ (\\text{cm}^2)$。<br>倒立時上方空出部分亦為底面積 $10\\text{ cm}^2$、高 $4\\text{ cm}$ 的圓柱，空出容積 $=10\\times 4=40\\text{ c.c.}$。<br>瓶子總容積 $=60+40=100\\text{ c.c.}$，選 (B)。',
      '<svg viewBox="0 0 210 135" width="210" height="135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正放與倒立圓柱瓶子容積圖"><rect x="35" y="35" width="40" height="80" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="47" y="20" width="16" height="15" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="35" y="67" width="40" height="48" fill="rgba(59,130,246,0.28)" stroke="currentColor"/><text x="82" y="95" fill="currentColor" font-size="11">6 cm</text><rect x="135" y="20" width="40" height="80" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="147" y="100" width="16" height="15" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="135" y="52" width="40" height="48" fill="rgba(59,130,246,0.28)" stroke="currentColor"/><text x="182" y="40" fill="currentColor" font-size="11">4 cm</text></svg>'
    ),
    Q(
      '有一個正四角錐，底面為邊長 $10$ 公分的正方形，側面為四個底邊 $10$ 公分、高 $6$ 公分的等腰三角形，則其表面積為多少平方公分？',
      ['$190$', '$200$', '$220$', '$240$'],
      2,
      '正四角錐表面積 $=$ 底正方形面積 $+\\ 4\\times$ 側面三角形面積<br>$=(10\\times 10)+4\\times\\left(10\\times 6\\times\\dfrac{1}{2}\\right)=100+120=220$（平方公分），選 (C)。'
    ),
    Q(
      '有一圓柱體的半徑增加 $6\\text{ cm}$ 時，其體積增加 $y$ 立方公分；若改將高增加 $6\\text{ cm}$ 時，其體積亦增加 $y$ 立方公分。已知原高為 $2\\text{ cm}$，則原半徑為多少公分呢？',
      ['$6$', '$7$', '$8$', '$9$'],
      0,
      '設原半徑為 $r\\text{ cm}$，兩種改變後的總體積相等：<br>$\\pi(r+6)^2\\times 2=\\pi r^2\\times(2+6)\\Rightarrow 2(r^2+12r+36)=8r^2$<br>$r^2+12r+36=4r^2\\Rightarrow 3r^2-12r-36=0\\Rightarrow r^2-4r-12=0$<br>$(r-6)(r+2)=0\\Rightarrow r=6$（$-2$ 不合），選 (A)。'
    ),
    Q(
      '在圓柱形容器內裝有 $2$ 公分深的水，若其底面圓形半徑 $5$ 公分，柱高 $4$ 公分，將容器橫放（豎立成圓形側面著地）後，液面 $\\overline{AB}$ 寬多少公分呢？',
      ['$2.5$', '$5$', '$7.5$', '$10$'],
      3,
      '水深 $2$ 公分剛好是柱高 $4$ 公分的一半，因此水的體積剛好佔整個圓柱容器容積的一半。<br>將圓柱橫放時，水面必通過圓心，液面寬度 $\\overline{AB}$ 即為底圓直徑 $=2\\times 5=10$（公分），選 (D)。'
    ),
    Q(
      '有甲、乙、丙三個大小相同的圓柱形杯子，杯深 $20$ 公分，且各裝有 $15$ 公分高的水。將大小相同的彈珠丟入三個杯中（甲杯 $2$ 顆，乙杯 $4$ 顆，丙杯 $6$ 顆），結果甲的水位上升到 $18$ 公分，乙、丙兩杯水滿溢出。求丙溢出的水量是乙溢出的幾倍？（98 基測二）',
      ['$1.5$', '$2$', '$3$', '$4$'],
      3,
      '由甲杯可知，$2$ 顆彈珠讓水位上升 $18-15=3$ 公分，故 $1$ 顆彈珠可使水位上升 $1.5$ 公分。<br>乙杯（$4$ 顆）：總上升等效高度 $4\\times 1.5=6$ 公分，扣除距離杯口 $20-15=5$ 公分，溢出 $6-5=1$ 公分水位的水量；<br>丙杯（$6$ 顆）：總上升等效高度 $6\\times 1.5=9$ 公分，溢出 $9-5=4$ 公分水位的水量。<br>故丙溢出的水量是乙的 $4\\div 1=4$ 倍，選 (D)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '在水平桌面上有甲、乙兩個內部呈圓柱形的容器，內部底面積分別為 $80\\text{ cm}^2$、$100\\text{ cm}^2$，且甲容器裝滿水，乙容器是空的。若將甲中的水全部倒入乙中，則乙中的水位高度比原先甲的水位高度低了 $8\\text{ cm}$，求甲的容積為何？（98 基測一）',
      ['$1280\\text{ cm}^3$', '$2560\\text{ cm}^3$', '$3200\\text{ cm}^3$', '$4000\\text{ cm}^3$'],
      2,
      '設甲容器的高為 $x\\text{ cm}$，倒入乙中後乙的水深為 $(x-8)\\text{ cm}$，水量不變：<br>$80x=100(x-8)\\Rightarrow 20x=800\\Rightarrow x=40$。<br>甲的容積 $=80\\times 40=3200\\ (\\text{cm}^3)$，選 (C)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '平行四邊形 $ABCD$ 中，$\\overline{BC}=12$，$M$ 為 $\\overline{BC}$ 中點，$M$ 到 $\\overline{AD}$ 的距離為 $8$。若分別以 $B、C$ 為圓心，$\\overline{BM}$ 長為半徑畫弧，交 $\\overline{AB}、\\overline{CD}$ 於 $E、F$ 兩點，則圖中平行四邊形扣除兩扇形後的灰色區域面積為何？（96 基測一）',
      ['$96-12\\pi$', '$96-18\\pi$', '$96-24\\pi$', '$96-27\\pi$'],
      1,
      '平行四邊形面積 $=12\\times 8=96$；<br>兩扇形半徑皆為 $\\overline{BM}=6$，且平行四邊形鄰角互補（$\\angle B+\\angle C=180^\\circ$），故兩扇形合起來剛好是一個半徑 $6$ 的半圓，面積 $=\\dfrac{1}{2}\\pi\\times 6^2=18\\pi$。<br>灰色面積 $=96-18\\pi$，選 (B)。',
      '<svg viewBox="0 0 240 120" width="240" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行四邊形內兩扇形灰色面積"><polygon points="55,20 215,20 185,100 25,100" fill="rgba(59,130,246,0.22)" stroke="currentColor" stroke-width="1.5"/><path d="M 41 58 A 42 42 0 0 1 105 100 L 25 100 Z" fill="#ffffff" stroke="currentColor"/><path d="M 105 100 A 42 42 0 0 1 199 62 L 185 100 Z" fill="#ffffff" stroke="currentColor"/><circle cx="105" cy="100" r="2.5" fill="currentColor"/><text x="45" y="15" fill="currentColor" font-size="12">A</text><text x="218" y="15" fill="currentColor" font-size="12">D</text><text x="12" y="105" fill="currentColor" font-size="12">B</text><text x="102" y="114" fill="currentColor" font-size="12">M</text><text x="190" y="105" fill="currentColor" font-size="12">C</text><text x="27" y="58" fill="currentColor" font-size="11">E</text><text x="203" y="64" fill="currentColor" font-size="11">F</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '如圖，是圓錐的展開圖，扇形的半徑為 $8$ 公分，圓心角為 $90^\\circ$，求這個圓錐的表面積為多少平方公分？',
      ['$12\\pi$', '$16\\pi$', '$20\\pi$', '$22\\pi$'],
      2,
      '扇形弧長等於底圓周長：$2\\pi r=\\dfrac{90^\\circ}{360^\\circ}\\times 2\\pi\\times 8=4\\pi\\Rightarrow r=2\\text{ cm}$。<br>圓錐表面積 $=$ 扇形面積 $+$ 底圓面積 $=\\dfrac{1}{4}(\\pi\\times 8^2)+\\pi\\times 2^2=16\\pi+4\\pi=20\\pi\\ (\\text{cm}^2)$，選 (C)。',
      '<svg viewBox="0 0 190 155" width="190" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓錐展開圖表面積"><path d="M 55 25 L 145 25 A 90 90 0 0 1 55 115 Z" fill="rgba(59,130,246,0.16)" stroke="currentColor" stroke-width="1.5"/><circle cx="136" cy="106" r="22.5" fill="rgba(59,130,246,0.16)" stroke="currentColor" stroke-width="1.5"/><text x="64" y="45" fill="currentColor" font-size="11">90°</text><text x="98" y="19" fill="currentColor" font-size="11">8 cm</text><text x="136" y="142" text-anchor="middle" fill="currentColor" font-size="11">底圓半徑 r</text></svg>'
    ),
    Q(
      '如圖，邊長為 $2$ 的正方體，如果螞蟻只能在正方體表面移動，從頂點 $A$ 走到對角頂點 $B$，請問最短的距離為何？',
      ['$\\sqrt{5}$', '$2\\sqrt{5}$', '$3\\sqrt{5}$', '$4\\sqrt{5}$'],
      1,
      '將正方體的前面與上面（或前面與右面）攤平在同一平面上，形成一個長為 $2+2=4$、寬為 $2$ 的長方形。<br>由兩點之間線段最短，最短距離 $\\overline{AB}=\\sqrt{4^2+2^2}=\\sqrt{20}=2\\sqrt{5}$，選 (B)。',
      '<svg viewBox="0 0 175 140" width="175" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正方體表面最短路徑問題"><rect x="30" y="50" width="65" height="65" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="30,50 62,25 127,25 95,50" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="95,50 127,25 127,90 95,115" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="30" cy="115" r="3" fill="currentColor"/><circle cx="127" cy="25" r="3" fill="currentColor"/><text x="16" y="122" fill="currentColor" font-size="12">A</text><text x="132" y="25" fill="currentColor" font-size="12">B</text><text x="18" y="85" fill="currentColor" font-size="11">2</text></svg>'
    )
  ];

  window.MATH_SUP.math14 = { tips, questions };
})();
