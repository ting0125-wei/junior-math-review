/* Unit 17 特殊四邊形面積分解與中線比例・外掛補充包（math_sup17.js）
 * 來源對照：參考書《KO基測數學總複習》第 17 單元（p.204～212）能力二與能力三
 * 處理說明：原檔誤掛於 window.MATH_DATA.math_sup17 且含舊版 notes/traps/cloze 標籤，
 *          已全面轉換為新版 window.MATH_SUP.math17 = { tips, questions } 標準外掛格式，並保留全部 SVG 圖形。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const tips = [
    '<b>特殊角（$30^\\circ, 45^\\circ, 60^\\circ$）平行四邊形面積公式：</b><br>① <b>含 $45^\\circ$ 夾角：</b>相鄰兩邊長為 $a, b$ 且夾角 $45^\\circ$ 時，高 $h = \\dfrac{\\sqrt{2}}{2}a$，面積 $= \\dfrac{\\sqrt{2}}{2}ab$。<br>② <b>含 $30^\\circ$ 或 $60^\\circ$ 夾角：</b>高 $h = \\dfrac{1}{2}a$（對 $30^\\circ$）或 $\\dfrac{\\sqrt{3}}{2}a$（對 $60^\\circ$）。',
    '<b>菱形面積雙公式：</b><br>① <b>對角線公式：</b>$\\text{面積} = \\dfrac{1}{2} \\times d_1 \\times d_2$。<br>② <b>底高公式：</b>菱形也是平行四邊形，故 $\\text{面積} = \\text{邊長} \\times \\text{高}$（可用來反求任一頂點或邊上點到對邊的垂直距離，不需作複雜輔助線）。',
    '<b>平行四邊形邊上分點與角落三角形面積：</b><br>① 若 $E$ 在 $\\overline{AD}$ 上且 $\\overline{AE} : \\overline{AD} = m : n$，則 $\\triangle ABE$ 面積為平行四邊形的 $\\dfrac{m}{2n}$（<b>千萬別忘記三角形有 $\\dfrac{1}{2}$</b>）。<br>② 若 $E$ 在 $\\overline{AD}$ 上佔 $\\dfrac{p}{q}$、$F$ 在 $\\overline{CD}$ 上佔 $\\dfrac{r}{s}$，則角落 $\\triangle DEF$ 的面積為平行四邊形的 $\\dfrac{1}{2} \\times \\dfrac{p}{q} \\times \\dfrac{r}{s}$。',
    '<b>梯形對角線與中線連動公式：</b>若梯形 $ABCD$（$\\overline{AD} \\parallel \\overline{BC}$）被對角線 $\\overline{BD}$ 分成兩三角形面積比為 $a : b$，因兩三角形<b>等高</b>，故 $\\overline{AD} : \\overline{BC} = a : b$；中線 $\\overline{EF} = \\dfrac{a+b}{2}r$，上、下兩小梯形面積比為 <b>$(3a+b) : (a+3b)$</b>（例如上、下底比 $3:7$，兩小梯形面積比為 $2:3$，不是 $3:7$！）。',
    '<b>五邊形平移重疊角度技巧：</b>五邊形沿一邊平移使 $B\'$ 與 $C$ 重合時，$A\'B\'$ 與原 $AB$ 平行，可利用同側內角互補快速求出 $\\angle A\'CB = 180^\\circ - \\angle B$，切勿直接把 $\\angle A\'CB$ 當成 $\\angle B$。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup17-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '如圖，梯形 $ABCD$ 的面積被對角線 $\\overline{BD}$ 分成 $3 : 7$ 之兩部分，則梯形 $ABCD$ 被兩腰中點連線 $\\overline{EF}$ 所截之兩梯形 $AEFD$ 與 $EBCF$ 面積比為何？',
      ['$2 : 3$', '$3 : 4$', '$3 : 7$', '$4 : 5$'],
      0,
      '因為 $\\triangle ADB$ 與 $\\triangle BCD$ 等高，面積比 $= 3 : 7 \\Rightarrow \\overline{AD} : \\overline{BC} = 3 : 7$。<br>設 $\\overline{AD} = 3r$、$\\overline{BC} = 7r$（$r \\ne 0$），則中線 $\\overline{EF} = \\dfrac{1}{2}(3r + 7r) = 5r$。<br>上、下兩梯形等高，故面積比 $= \\dfrac{1}{2}(3r + 5r) : \\dfrac{1}{2}(5r + 7r) = 8r : 12r = 2 : 3$。故選 (A)。',
      '<svg viewBox="0 0 200 115" width="200" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="60,20 130,20 175,95 20,95"/><line x1="60" y1="20" x2="175" y2="95"/><line x1="40" y1="57.5" x2="152.5" y2="57.5" stroke-dasharray="4 3"/></g><text x="53" y="16" font-size="11" fill="currentColor">A</text><text x="132" y="16" font-size="11" fill="currentColor">D</text><text x="10" y="106" font-size="11" fill="currentColor">B</text><text x="178" y="106" font-size="11" fill="currentColor">C</text><text x="27" y="61" font-size="11" fill="currentColor">E</text><text x="157" y="61" font-size="11" fill="currentColor">F</text></svg>'
    ),
    Q(
      '如圖，四邊形 $OABC$ 為菱形，且 $A$、$B$、$C$ 三點皆在以 $O$ 為圓心、半徑為 $6$ 的圓上，則此菱形 $OABC$ 的面積為多少？',
      ['$6\\sqrt{3}$', '$6$', '$18\\sqrt{3}$', '$31$'],
      2,
      '因為 $A, B, C$ 在圓 $O$ 上且 $OABC$ 為菱形，所以 $\\overline{OA} = \\overline{OB} = \\overline{OC} = \\overline{AB} = \\overline{BC} = 6$（半徑）。<br>兩對角線互相垂直平分於 $D$，則 $\\overline{OD} = \\dfrac{1}{2}\\overline{OB} = 3$，$\\overline{AD} = \\sqrt{6^2 - 3^2} = 3\\sqrt{3} \\Rightarrow \\overline{AC} = 6\\sqrt{3}$。<br>菱形面積 $= \\dfrac{1}{2} \\times \\overline{AC} \\times \\overline{OB} = \\dfrac{1}{2} \\times 6\\sqrt{3} \\times 6 = 18\\sqrt{3}$。故選 (C)。',
      '<svg viewBox="0 0 150 140" width="150" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><circle cx="75" cy="70" r="55"/><polygon points="75,15 122.6,42.5 75,70 27.4,42.5"/><line x1="27.4" y1="42.5" x2="122.6" y2="42.5" stroke-dasharray="3 3"/><line x1="75" y1="15" x2="75" y2="70" stroke-dasharray="3 3"/></g><text x="72" y="11" font-size="11" fill="currentColor">B</text><text x="15" y="45" font-size="11" fill="currentColor">A</text><text x="126" y="45" font-size="11" fill="currentColor">C</text><text x="71" y="83" font-size="11" fill="currentColor">O</text><text x="78" y="53" font-size="10" fill="currentColor">D</text></svg>'
    ),
    Q(
      '如圖，$ABCD$ 是一平行四邊形，其面積是 $180$，已知 $\\overline{CF} = \\overline{DF}$，且 $\\overline{AE} = 2\\overline{ED}$，則 $\\triangle BEF$ 之面積是多少平方單位？',
      ['$30$', '$40$', '$50$', '$60$'],
      3,
      '利用全部扣掉周圍三個三角形面積：<br>$\\triangle AEB = \\dfrac{1}{2} \\times \\dfrac{2}{3} \\times 180 = 60$；<br>$\\triangle DEF = \\dfrac{1}{2} \\times \\dfrac{1}{3} \\times \\dfrac{1}{2} \\times 180 = 15$；<br>$\\triangle BCF = \\dfrac{1}{2} \\times \\dfrac{1}{2} \\times 180 = 45$。<br>$\\triangle BEF = 180 - 60 - 15 - 45 = 60$。故選 (D)。',
      '<svg viewBox="0 0 210 110" width="210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="55,20 190,20 155,95 20,95"/><polygon points="20,95 145,20 172.5,57.5" fill="currentColor" fill-opacity="0.18"/></g><text x="48" y="16" font-size="11" fill="currentColor">A</text><text x="142" y="16" font-size="11" fill="currentColor">E</text><text x="193" y="16" font-size="11" fill="currentColor">D</text><text x="10" y="106" font-size="11" fill="currentColor">B</text><text x="157" y="106" font-size="11" fill="currentColor">C</text><text x="177" y="61" font-size="11" fill="currentColor">F</text></svg>'
    ),
    Q(
      '如圖，有一菱形 $ABCD$，$\\overline{AB} = 4$，面積為 $2\\sqrt{2}$。若 $\\overline{AD}$ 上有一點 $M$，則 $M$ 到直線 $BC$ 的距離為何？（98 基測二）',
      ['$\\dfrac{\\sqrt{2}}{4}$', '$\\dfrac{\\sqrt{2}}{2}$', '$2\\sqrt{2}$', '$8\\sqrt{2}$'],
      1,
      '菱形也是平行四邊形，兩對邊 $\\overline{AD} \\parallel \\overline{BC}$，故 $\\overline{AD}$ 上任一點 $M$ 到直線 $BC$ 的距離，即為底邊 $\\overline{BC}$ 上的高 $h$。<br>因為 $\\overline{BC} = \\overline{AB} = 4$，所以 $4 \\times h = 2\\sqrt{2} \\Rightarrow h = \\dfrac{2\\sqrt{2}}{4} = \\dfrac{\\sqrt{2}}{2}$。故選 (B)。',
      '<svg viewBox="0 0 130 150" width="130" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="65,15 100,75 65,135 30,75"/><circle cx="79" cy="39" r="2.5" fill="currentColor"/></g><text x="62" y="11" font-size="11" fill="currentColor">A</text><text x="17" y="79" font-size="11" fill="currentColor">B</text><text x="62" y="148" font-size="11" fill="currentColor">C</text><text x="104" y="79" font-size="11" fill="currentColor">D</text><text x="84" y="38" font-size="11" fill="currentColor">M</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '如圖中有直線 $L$ 截過兩直線 $L_1$、$L_2$ 後所形成的八個角。由下列哪一個選項中的條件可判斷 $L_1 \\parallel L_2$？（98 基測一）',
      ['$\\angle 2 + \\angle 4 = 180^\\circ$', '$\\angle 3 + \\angle 8 = 180^\\circ$', '$\\angle 5 + \\angle 6 = 180^\\circ$', '$\\angle 7 + \\angle 8 = 180^\\circ$'],
      1,
      '因為 $\\angle 4 + \\angle 8 = 180^\\circ$（平角），若 $\\angle 3 + \\angle 8 = 180^\\circ$，則可推得 $\\angle 3 = \\angle 4$（內錯角相等），進而確定 $L_1 \\parallel L_2$；其餘選項皆為鄰補角（如 $\\angle 2 + \\angle 4 = 180^\\circ$），不論是否平行永遠成立。故選 (B)。',
      '<svg viewBox="0 0 200 115" width="200" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><line x1="25" y1="35" x2="165" y2="35"/><line x1="25" y1="80" x2="165" y2="80"/><line x1="105" y1="10" x2="80" y2="105"/></g><text x="170" y="39" font-size="10" fill="currentColor">L1</text><text x="170" y="84" font-size="10" fill="currentColor">L2</text><text x="108" y="14" font-size="10" fill="currentColor">L</text><text x="88" y="30" font-size="10" fill="currentColor">7</text><text x="105" y="30" font-size="10" fill="currentColor">5</text><text x="83" y="47" font-size="10" fill="currentColor">3</text><text x="100" y="47" font-size="10" fill="currentColor">1</text><text x="76" y="75" font-size="10" fill="currentColor">2</text><text x="93" y="75" font-size="10" fill="currentColor">4</text><text x="71" y="92" font-size="10" fill="currentColor">6</text><text x="88" y="92" font-size="10" fill="currentColor">8</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '圖(一)、圖(二)、圖(三)分別表示甲、乙、丙三人由 $A$ 地到 $B$ 地的路線圖。已知：<br>甲的路線為：$A \\to C \\to B$（$\\angle A=50^\\circ, \\angle B=60^\\circ, \\angle C=70^\\circ$）。<br>乙的路線為：$A \\to D \\to E \\to F \\to B$，其中 $E$ 為 $\\overline{AB}$ 中點，形成兩個內角為 $50^\\circ, 60^\\circ, 70^\\circ$ 的三角形。<br>丙的路線為：$A \\to I \\to J \\to K \\to B$，其中 $J$ 在 $\\overline{AB}$ 上且 $\\overline{AJ} > \\overline{JB}$，形成兩個內角為 $50^\\circ, 60^\\circ, 70^\\circ$ 的三角形。<br>判斷三人行進路線長度的大小關係為何？（98 基測一）',
      ['$\\text{甲} = \\text{乙} = \\text{丙}$', '$\\text{甲} < \\text{乙} < \\text{丙}$', '$\\text{乙} < \\text{丙} < \\text{甲}$', '$\\text{丙} < \\text{乙} < \\text{甲}$'],
      0,
      '在圖(二)中，延長 $\\overline{AD}$、$\\overline{BF}$ 交於 $C$ 點，因為同位角相等（$50^\\circ$ 與 $60^\\circ$），四邊形 $CDEF$ 兩組對邊平行，為平行四邊形，故 $\\overline{DE} = \\overline{CF}$、$\\overline{EF} = \\overline{CD}$，乙路線長 $= \\overline{AD} + \\overline{DC} + \\overline{CF} + \\overline{FB} = \\overline{AC} + \\overline{CB}$。<br>同理，圖(三)中的四邊形 $CIJK$ 也是平行四邊形，丙路線長亦等於 $\\overline{AC} + \\overline{CB}$。故三人路線等長，選 (A)。',
      '<svg viewBox="0 0 360 95" width="360" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.3"><polyline points="15,75 60,20 105,75"/><line x1="15" y1="75" x2="105" y2="75" stroke-dasharray="3 2"/><text x="6" y="78" font-size="9" fill="currentColor" stroke="none">A</text><text x="108" y="78" font-size="9" fill="currentColor" stroke="none">B</text><text x="57" y="16" font-size="9" fill="currentColor" stroke="none">C</text><text x="48" y="90" font-size="9" fill="currentColor" stroke="none">圖(一)</text><polyline points="135,75 157.5,47.5 180,75 202.5,47.5 225,75"/><line x1="135" y1="75" x2="225" y2="75" stroke-dasharray="3 2"/><text x="126" y="78" font-size="9" fill="currentColor" stroke="none">A</text><text x="228" y="78" font-size="9" fill="currentColor" stroke="none">B</text><text x="153" y="43" font-size="9" fill="currentColor" stroke="none">D</text><text x="177" y="85" font-size="9" fill="currentColor" stroke="none">E</text><text x="200" y="43" font-size="9" fill="currentColor" stroke="none">F</text><text x="168" y="93" font-size="9" fill="currentColor" stroke="none">圖(二)</text><polyline points="255,75 282,42 309,75 327,53 345,75"/><line x1="255" y1="75" x2="345" y2="75" stroke-dasharray="3 2"/><text x="246" y="78" font-size="9" fill="currentColor" stroke="none">A</text><text x="348" y="78" font-size="9" fill="currentColor" stroke="none">B</text><text x="278" y="38" font-size="9" fill="currentColor" stroke="none">I</text><text x="306" y="85" font-size="9" fill="currentColor" stroke="none">J</text><text x="325" y="49" font-size="9" fill="currentColor" stroke="none">K</text><text x="290" y="93" font-size="9" fill="currentColor" stroke="none">圖(三)</text></g></svg>',
      '歷屆基測題'
    ),
    Q(
      '如圖，將長方形 $ABCD$ 分為甲、乙、丙、丁四個全等的小長方形，其中 $E, F, G$ 在 $\\overline{BC}$ 上，且 $\\overline{BE} = \\overline{EF} = \\overline{FG} = \\overline{GC} = 4$，$\\overline{AB} = 8$。若在此四個小長方形內找一點 $H$，使得 $\\overline{EH} = 3$，$\\overline{GH} = 6$，則 $H$ 在下列哪一個長方形內？（97 基測二）',
      ['甲', '乙', '丙', '丁'],
      1,
      '因為 $\\overline{EH} = 3 < 4 = \\overline{EF}$，所以 $H$ 點在以 $E$ 為圓心、半徑 $3$ 的圓上，該圓只會落在「甲」與「乙」的範圍內（到不了 $F$ 點）。<br>又因為 $\\overline{EG} = 4 + 4 = 8$，且 $\\overline{EH} + \\overline{GH} = 3 + 6 = 9 > 8$（滿足三角形兩邊和大於第三邊），$H$ 到 $G$ 距離為 $6$，在「甲」中最靠近 $G$ 的點是 $E$（距離 $8 > 6$），故 $H$ 不可能在「甲」，一定落在「乙」長方形內。選 (B)。',
      '<svg viewBox="0 0 180 105" width="180" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><rect x="20" y="15" width="140" height="70"/><line x1="55" y1="15" x2="55" y2="85"/><line x1="90" y1="15" x2="90" y2="85"/><line x1="125" y1="15" x2="125" y2="85"/></g><text x="12" y="14" font-size="10" fill="currentColor">A</text><text x="163" y="14" font-size="10" fill="currentColor">D</text><text x="12" y="95" font-size="10" fill="currentColor">B</text><text x="52" y="96" font-size="10" fill="currentColor">E</text><text x="87" y="96" font-size="10" fill="currentColor">F</text><text x="122" y="96" font-size="10" fill="currentColor">G</text><text x="163" y="95" font-size="10" fill="currentColor">C</text><text x="33" y="53" font-size="10" fill="currentColor">甲</text><text x="68" y="53" font-size="10" fill="currentColor">乙</text><text x="103" y="53" font-size="10" fill="currentColor">丙</text><text x="138" y="53" font-size="10" fill="currentColor">丁</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '如圖，在梯形 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$，$\\angle A = 90^\\circ$，$\\overline{AD} = 5$，$\\overline{BC} = 13$。若作 $\\overline{CD}$ 的中垂線恰可通過 $B$ 點，則 $\\overline{AB} = ?$（97 基測二）',
      ['$8$', '$9$', '$12$', '$18$'],
      2,
      '因為 $B$ 點在 $\\overline{CD}$ 的中垂線上，由中垂線性質得 $\\overline{BD} = \\overline{BC} = 13$。<br>在直角 $\\triangle ABD$ 中，$\\overline{AB} = \\sqrt{\\overline{BD}^2 - \\overline{AD}^2} = \\sqrt{13^2 - 5^2} = 12$。故選 (C)。',
      '<svg viewBox="0 0 180 115" width="180" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="30,20 75,20 155,95 30,95"/><line x1="30" y1="95" x2="75" y2="20"/><line x1="20" y1="102" x2="145" y2="35" stroke-dasharray="4 3"/><polyline points="30,27 37,27 37,20"/></g><text x="20" y="18" font-size="10" fill="currentColor">A</text><text x="77" y="18" font-size="10" fill="currentColor">D</text><text x="20" y="106" font-size="10" fill="currentColor">B</text><text x="158" y="102" font-size="10" fill="currentColor">C</text><text x="50" y="15" font-size="10" fill="currentColor">5</text><text x="88" y="108" font-size="10" fill="currentColor">13</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '如圖，長方形 $ABCD$ 中，$M$、$N$ 兩點分別是 $\\overline{AB}$、$\\overline{CD}$ 的中點，且長方形 $AMND$ 分成甲、乙兩長方形，長方形 $MBCN$ 分成丙、丁兩長方形。若面積比 $\\text{甲} : \\text{乙} = 7 : 3$，$\\text{丙} : \\text{丁} = 5 : 9$，則 $\\text{乙} : \\text{丙} = ?$（97 基測二）',
      ['$1 : 1$', '$3 : 5$', '$21 : 25$', '$27 : 35$'],
      2,
      '因為 $M$、$N$ 為中點，長方形 $AMND$ 與 $MBCN$ 各占 $ABCD$ 面積的 $\\dfrac{1}{2}$。<br>乙的面積 $= \\dfrac{3}{7+3} \\times \\dfrac{1}{2} = \\dfrac{3}{20}$；丙的面積 $= \\dfrac{5}{5+9} \\times \\dfrac{1}{2} = \\dfrac{5}{28}$。<br>故 $\\text{乙} : \\text{丙} = \\dfrac{3}{20} : \\dfrac{5}{28} = 84 : 100 = 21 : 25$。選 (C)。',
      '<svg viewBox="0 0 180 105" width="180" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><rect x="20" y="15" width="140" height="70"/><line x1="20" y1="50" x2="160" y2="50"/><line x1="115" y1="15" x2="115" y2="50"/><line x1="70" y1="50" x2="70" y2="85"/></g><text x="12" y="14" font-size="10" fill="currentColor">A</text><text x="163" y="14" font-size="10" fill="currentColor">D</text><text x="10" y="54" font-size="10" fill="currentColor">M</text><text x="163" y="54" font-size="10" fill="currentColor">N</text><text x="12" y="95" font-size="10" fill="currentColor">B</text><text x="163" y="95" font-size="10" fill="currentColor">C</text><text x="65" y="36" font-size="10" fill="currentColor">甲</text><text x="135" y="36" font-size="10" fill="currentColor">乙</text><text x="42" y="71" font-size="10" fill="currentColor">丙</text><text x="112" y="71" font-size="10" fill="currentColor">丁</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '如圖，將五邊形 $ABCDE$ 沿直線 $BC$ 往下平移，使得新五邊形 $A\'B\'C\'D\'E\'$ 的頂點 $B\'$ 與 $C$ 點重合。若 $\\angle A = 103^\\circ$，$\\angle E = 110^\\circ$，$\\angle D = 113^\\circ$，$\\angle B = 115^\\circ$，則 $\\angle A\'CD = ?$（97 基測二）',
      ['$30^\\circ$', '$32^\\circ$', '$34^\\circ$', '$36^\\circ$'],
      2,
      '五邊形內角和 $= (5 - 2) \\times 180^\\circ = 540^\\circ$，故 $\\angle BCD = 540^\\circ - (103^\\circ + 110^\\circ + 113^\\circ + 115^\\circ) = 99^\\circ$。<br>平移後 $\\overline{A\'C} \\parallel \\overline{AB}$，同側內角互補得 $\\angle A\'CB = 180^\\circ - \\angle B = 180^\\circ - 115^\\circ = 65^\\circ$。<br>因此 $\\angle A\'CD = \\angle BCD - \\angle A\'CB = 99^\\circ - 65^\\circ = 34^\\circ$。故選 (C)。',
      '<svg viewBox="0 0 160 140" width="160" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.4"><polygon points="75,15 35,38 50,82 100,82 115,38"/><polygon points="90,59 50,82 65,126 115,126 130,82" stroke-dasharray="4 3"/></g><text x="72" y="12" font-size="10" fill="currentColor">A</text><text x="24" y="40" font-size="10" fill="currentColor">B</text><text x="30" y="86" font-size="10" fill="currentColor">(B\')C</text><text x="103" y="84" font-size="10" fill="currentColor">D</text><text x="118" y="40" font-size="10" fill="currentColor">E</text><text x="87" y="55" font-size="10" fill="currentColor">A\'</text><text x="56" y="135" font-size="10" fill="currentColor">C\'</text><text x="118" y="135" font-size="10" fill="currentColor">D\'</text><text x="133" y="85" font-size="10" fill="currentColor">E\'</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '如圖，四邊形 $ABCD$ 為矩形，$\\overline{BC} = 18$，$\\overline{AB} = 8\\sqrt{3}$，$E$ 點在 $\\overline{BC}$ 上，且 $\\overline{BE} = 6$。以 $E$ 為圓心，$12$ 為半徑畫弧，交 $\\overline{AB}$ 於 $F$，求圖中灰色部分面積（$\\triangle FBE$ 與扇形 $FEC$ 面積和）為何？（97 基測二）',
      ['$48\\pi + 18\\sqrt{3}$', '$72\\pi - 18\\sqrt{3}$', '$120\\pi + 9\\sqrt{3}$', '$36\\pi$'],
      0,
      '在直角 $\\triangle FBE$ 中，$\\overline{EF} = 12$、$\\overline{BE} = 6$，邊長比 $1 : \\sqrt{3} : 2$，故 $\\overline{FB} = 6\\sqrt{3}$，且 $\\angle FEB = 60^\\circ$。<br>$\\triangle FBE$ 面積 $= \\dfrac{1}{2} \\times 6 \\times 6\\sqrt{3} = 18\\sqrt{3}$。<br>扇形 $FEC$ 圓心角 $= 180^\\circ - 60^\\circ = 120^\\circ$，半徑 $\\overline{EC} = 18 - 6 = 12$，扇形面積 $= 12^2 \\pi \\times \\dfrac{120^\\circ}{360^\\circ} = 48\\pi$。<br>灰色總面積 $= 48\\pi + 18\\sqrt{3}$。故選 (A)。',
      '<svg viewBox="0 0 180 130" width="180" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.4"><rect x="30" y="20" width="110" height="90"/><path d="M55,20 L140,50 L140,110 A60,60 0 0 1 80,50 Z" fill="currentColor" fill-opacity="0.18"/></g><text x="20" y="20" font-size="10" fill="currentColor">A</text><text x="52" y="16" font-size="10" fill="currentColor">F</text><text x="144" y="20" font-size="10" fill="currentColor">B</text><text x="144" y="53" font-size="10" fill="currentColor">E</text><text x="144" y="116" font-size="10" fill="currentColor">C</text><text x="20" y="116" font-size="10" fill="currentColor">D</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '若平行四邊形相鄰兩邊長為 $28$ 與 $30$，且此兩邊之夾角為 $45^\\circ$，其面積為多少平方單位？',
      ['$420\\sqrt{2}$', '$320\\sqrt{2}$', '$240\\sqrt{2}$', '$230\\sqrt{2}$'],
      0,
      '過頂點作高 $x$，形成 $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ 等腰直角三角形（邊長比 $1 : 1 : \\sqrt{2}$）：<br>$x = \\dfrac{28}{\\sqrt{2}} = 14\\sqrt{2}$。<br>平行四邊形面積 $= \\text{底} \\times \\text{高} = 30 \\times 14\\sqrt{2} = 420\\sqrt{2}$。故選 (A)。',
      '<svg viewBox="0 0 190 100" width="190" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="60,20 170,20 130,80 20,80"/><line x1="60" y1="20" x2="60" y2="80" stroke-dasharray="4 3"/><polyline points="60,73 67,73 67,80"/></g><text x="28" y="48" font-size="10" fill="currentColor">28</text><text x="110" y="15" font-size="10" fill="currentColor">30</text><text x="35" y="76" font-size="10" fill="currentColor">45°</text><text x="64" y="54" font-size="10" fill="currentColor">x</text></svg>'
    ),
    Q(
      '如圖，平行四邊形 $ABCD$ 中，$\\overline{DE} \\perp \\overline{AC}$，$\\overline{BF} \\perp \\overline{AC}$，若 $\\overline{AF} : \\overline{EF} = 1 : 6$，且 $\\triangle ABF$ 面積 $= 16\\text{ cm}^2$，則平行四邊形 $ABCD$ 面積為多少 $\\text{cm}^2$？',
      ['$144$', '$196$', '$256$', '$265$'],
      2,
      '設 $\\overline{AF} = k$，則 $\\overline{EF} = 6k$。由對稱性知 $O$ 為 $\\overline{EF}$ 中點，故 $\\overline{OF} = 3k$，進而 $\\overline{OA} = \\overline{AF} + \\overline{OF} = 4k$。<br>$\\triangle ABF$ 與 $\\triangle ABO$ 等高（皆為 $\\overline{BF}$），底邊比 $\\overline{AF} : \\overline{OA} = 1 : 4$，故 $\\triangle ABO = 4 \\times 16 = 64\\text{ cm}^2$。<br>平行四邊形 $ABCD = 4 \\times \\triangle ABO = 4 \\times 64 = 256\\text{ cm}^2$。故選 (C)。',
      '<svg viewBox="0 0 210 105" width="210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="55,15 190,15 155,90 20,90"/><line x1="55" y1="15" x2="155" y2="90"/><line x1="20" y1="90" x2="190" y2="15"/><line x1="20" y1="90" x2="80" y2="33.75"/><line x1="190" y1="15" x2="130" y2="71.25"/></g><text x="48" y="13" font-size="10" fill="currentColor">A</text><text x="193" y="14" font-size="10" fill="currentColor">D</text><text x="10" y="98" font-size="10" fill="currentColor">B</text><text x="157" y="98" font-size="10" fill="currentColor">C</text><text x="82" y="31" font-size="10" fill="currentColor">F</text><text x="103" y="47" font-size="10" fill="currentColor">O</text><text x="122" y="80" font-size="10" fill="currentColor">E</text></svg>'
    )
  ];

  window.MATH_SUP.math17 = { tips, questions };
})();
