/* Unit 20 圓心角、圓周角、弦切角與圓內外角・外掛補充包（math_sup20.js）
 * 來源對照：參考書《KO基測數學總複習》第 19 單元〈圓形〉
 * 處理說明：原檔誤掛於 window.MATH_DATA.math_sup20 且含舊版 notes/traps/cloze 標籤，
 *          已全面轉換為新版 window.MATH_SUP.math20 = { tips, questions } 標準外掛格式，並保留全部 SVG 繪圖函式、表格與 17 題題庫。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  var m20SupSvg = function (w, h, shapes, labels) {
    var t = (labels || []).map(function (l) {
      return '<text x="' + l[0] + '" y="' + l[1] + '">' + l[2] + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="w-full max-w-xs mx-auto my-2" role="img" aria-label="幾何圖形">' +
      '<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">' + shapes + '</g>' +
      '<g fill="currentColor" font-size="12" text-anchor="middle">' + t + '</g></svg>';
  };
  var m20SP = function (d) { return '<path d="' + d + '"/>'; };
  var m20SC = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; };

  const tips = [
    '<b>圓心角、圓周角與弧的度數／長度關係：</b><br>① <b>弧長與圓心角（弧度）成正比：</b>同圓或等圓中，$\\widehat{AB}\\text{ 長} : \\widehat{CD}\\text{ 長} = \\angle AOB : \\angle COD$。<br>② <b>圓周角定理：</b>圓周角等於所對弧度數的<b>一半</b>（切勿忘記乘以 $\\frac{1}{2}$ 或乘以 $2$ 還原弧度）；同弧或等弧所對圓周角相等；<b>半圓上的圓周角必為 $90^\\circ$</b>。',
    '<b>弦切角、圓內角與圓外角三大公式總表：</b>' +
    '<div class="overflow-x-auto my-2">' +
    '<table class="w-full text-xs border-collapse text-center">' +
    '<thead><tr><th class="border border-slate-300 dark:border-slate-600 p-1">名稱</th><th class="border border-slate-300 dark:border-slate-600 p-1">頂點位置與構成</th><th class="border border-slate-300 dark:border-slate-600 p-1">度數公式</th></tr></thead>' +
    '<tbody>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1 font-semibold">弦切角</td><td class="border border-slate-300 dark:border-slate-600 p-1">頂點在圓周，一邊切線、一邊弦</td><td class="border border-slate-300 dark:border-slate-600 p-1">$\\angle ACB = \\dfrac{1}{2}\\widehat{AC}$（夾弧的一半）</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1 font-semibold">圓內角</td><td class="border border-slate-300 dark:border-slate-600 p-1">頂點在圓內，兩弦交於 $P$</td><td class="border border-slate-300 dark:border-slate-600 p-1">$\\angle APB = \\dfrac{1}{2}(\\widehat{AB} + \\widehat{CD})$（兩對弧和的一半）</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1 font-semibold">圓外角</td><td class="border border-slate-300 dark:border-slate-600 p-1">頂點在圓外，兩割線／切線交於 $P$</td><td class="border border-slate-300 dark:border-slate-600 p-1">$\\angle APB = \\dfrac{1}{2}(\\widehat{AB} - \\widehat{CD})$（兩夾弧差的一半）</td></tr>' +
    '</tbody></table></div>',
    '<b>圓外兩切線夾角 $\\angle P$ 與圓周角位置陷阱：</b>因切點連線垂直切線，故劣弧 $\\widehat{AB} = \\angle AOB = 180^\\circ - \\angle P$；若求圓周角 $\\angle ACB$，當 $C$ 在<b>優弧</b>上時為 $90^\\circ - \\dfrac{1}{2}\\angle P$，當 $C$ 在<b>劣弧</b>上時對準優弧，度數為 $90^\\circ + \\dfrac{1}{2}\\angle P$，看清 $C$ 點位置再算！',
    '<b>直線與圓相切於 $(x_0, y_0)$ 的對稱軸技巧：</b>若圓與水平線 $y = k$ 相切於 $(x_0, k)$，則鉛直線 $x = x_0$ 必通過圓心，為圓上任一條水平弦的垂直平分線（對稱軸），可直接利用橫坐標差求半弦長。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup20-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '如圖，$O$ 為圓心，$\\overline{AB}$、$\\overline{CD}$、$\\overline{EF}$ 皆為直徑，若弧度比 $\\widehat{AC} : \\widehat{CF} : \\widehat{FB} = 1 : 2 : 3$，則 $\\angle DOB =$？',
      ['$20^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$'],
      1,
      '因為 $\\overline{AB}$ 為直徑，所以半圓弧 $\\widehat{AFB} = 180^\\circ$。<br>依比例分配得 $\\widehat{AC} = 180^\\circ \\times \\dfrac{1}{1+2+3} = 30^\\circ$。<br>又 $\\overline{AB}$ 與 $\\overline{CD}$ 交於圓心 $O$，對頂角 $\\angle DOB = \\angle AOC = \\widehat{AC} = 30^\\circ$。故選 (B)。',
      m20SupSvg(140, 140,
        m20SC(70,70,52) + m20SP('M70,18 V122 M44,25 L96,115 M115,44 L25,96'),
        [[70,13,'A'],[70,134,'B'],[102,26,'C'],[38,118,'D'],[18,98,'E'],[123,44,'F'],[62,68,'O']])
    ),
    Q(
      '如圖，圓 $O$ 中 $\\widehat{AB}$ 與 $\\widehat{CD}$ 的弧長比為 $5 : 6$，且圓心角 $\\angle COD = 120^\\circ$，則 $\\angle AOB =$？',
      ['$90^\\circ$', '$100^\\circ$', '$110^\\circ$', '$144^\\circ$'],
      1,
      '同圓中，兩弧的弧長比等於所對圓心角的度數比：<br>$\\widehat{AB}\\text{ 長} : \\widehat{CD}\\text{ 長} = \\angle AOB : \\angle COD \\Rightarrow 5 : 6 = \\angle AOB : 120^\\circ$。<br>解得 $\\angle AOB = 120^\\circ \\times \\dfrac{5}{6} = 100^\\circ$。故選 (B)。',
      m20SupSvg(140, 140,
        m20SC(70,70,52) + m20SP('M18,70 L70,70 L70,122 M44,25 L70,70 L122,70'),
        [[11,74,'A'],[70,134,'B'],[40,21,'C'],[129,74,'D'],[62,82,'O']])
    ),
    Q(
      '如圖，圓周上有 $A, B, C, D, E, F$ 六點，若圓周角 $\\angle AFB = 21^\\circ$，$\\angle AEC = 49^\\circ$，試求 $\\angle BDC =$？',
      ['$24^\\circ$', '$28^\\circ$', '$32^\\circ$', '$35^\\circ$'],
      1,
      '由圓周角為所對弧的一半可知：<br>$\\angle AFB = \\dfrac{1}{2}\\widehat{AB} = 21^\\circ \\Rightarrow \\widehat{AB} = 42^\\circ$；<br>$\\angle AEC = \\dfrac{1}{2}\\widehat{ABC} = 49^\\circ \\Rightarrow \\widehat{ABC} = 98^\\circ$。<br>因此 $\\widehat{BC} = \\widehat{ABC} - \\widehat{AB} = 98^\\circ - 42^\\circ = 56^\\circ$，故 $\\angle BDC = \\dfrac{1}{2}\\widehat{BC} = 28^\\circ$。選 (B)。',
      m20SupSvg(140, 140,
        m20SC(70,70,52) + m20SP('M25,96 L32,34 L70,122 M32,34 L115,96 M70,122 L106,32 L115,96'),
        [[17,100,'A'],[70,134,'B'],[122,100,'C'],[112,28,'D'],[70,13,'E'],[25,31,'F']])
    ),
    Q(
      '如圖，$\\overleftrightarrow{EF}$ 與 $\\overleftrightarrow{BD}$ 為圓的切線，$A$、$B$ 分別為其切點，若 $\\angle CBD = 38^\\circ$，$\\angle D = 44^\\circ$，請問 $\\angle FAC$ 的度數為何？',
      ['$52^\\circ$', '$56^\\circ$', '$60^\\circ$', '$64^\\circ$'],
      2,
      '在 $\\triangle BCD$ 中，利用外角定理得 $\\angle ACB = \\angle CBD + \\angle D = 38^\\circ + 44^\\circ = 82^\\circ$。<br>因為 $\\angle ACB$ 為圓周角，所對弧 $\\widehat{AB} = 2\\angle ACB = 164^\\circ$。<br>弦切角 $\\angle EAB = \\dfrac{1}{2}\\widehat{AB} = 82^\\circ$，且弦切角 $\\angle BAC = \\dfrac{1}{2}\\widehat{BC} = \\angle CBD = 38^\\circ$。<br>利用平角得 $\\angle FAC = 180^\\circ - 82^\\circ - 38^\\circ = 60^\\circ$。故選 (C)。',
      m20SupSvg(175, 135,
        m20SC(75,70,44) + m20SP('M15,114 H165 M75,114 L160,114 L52,33 L95,88 Z M22,48 L92,14'),
        [[46,29,'A'],[75,127,'B'],[104,88,'C'],[165,127,'D'],[18,54,'E'],[98,14,'F']])
    ),
    Q(
      '如圖，$A$ 為圓外一點，$\\overrightarrow{AE}$ 與 $\\overrightarrow{AF}$ 分別切圓 $O$ 於 $C$、$B$ 兩點，$D$ 為優弧 $\\widehat{BC}$ 上一點。若 $\\angle A = 66^\\circ$，則 $\\angle ECD + \\angle DBF =$？',
      ['$114^\\circ$', '$120^\\circ$', '$123^\\circ$', '$132^\\circ$'],
      2,
      '連接 $\\overline{OC}$、$\\overline{OB}$，因為切線垂直半徑，所以 $\\angle OCA = \\angle OBA = 90^\\circ$，得劣弧 $\\widehat{BC} = \\angle BOC = 180^\\circ - 66^\\circ = 114^\\circ$。<br>由弦切角公式知 $\\angle ECD = \\dfrac{1}{2}\\widehat{CD}$、$\\angle DBF = \\dfrac{1}{2}\\widehat{BD}$。<br>兩角相加 $= \\dfrac{1}{2}(\\widehat{CD} + \\widehat{BD}) = \\dfrac{1}{2}(360^\\circ - \\widehat{BC}) = \\dfrac{1}{2}(360^\\circ - 114^\\circ) = 123^\\circ$。故選 (C)。',
      m20SupSvg(175, 130,
        m20SC(95,65,42) + m20SP('M18,65 L128,15 M18,65 L128,115 M75,30 L137,65 L75,100'),
        [[10,69,'A'],[72,24,'C'],[72,112,'B'],[145,69,'D'],[134,15,'E'],[134,118,'F']])
    ),
    Q(
      '如圖，弦 $\\overline{AB}$ 與 $\\overline{CD}$ 的延長線交於圓外一點 $P$，兩弦 $\\overline{AC}$、$\\overline{BD}$ 交於圓內一點 $Q$。若 $\\angle APD = 45^\\circ$，且弧度比 $\\widehat{AD} : \\widehat{BC} = 5 : 2$，求圓周角 $\\angle ACD =$？',
      ['$60^\\circ$', '$70^\\circ$', '$75^\\circ$', '$80^\\circ$'],
      2,
      '設 $\\widehat{AD} = 5r$，$\\widehat{BC} = 2r$。<br>由圓外角公式得 $\\angle APD = \\dfrac{1}{2}(\\widehat{AD} - \\widehat{BC}) = 45^\\circ \\Rightarrow \\dfrac{1}{2}(5r - 2r) = 45^\\circ \\Rightarrow 3r = 90^\\circ \\Rightarrow r = 30^\\circ$。<br>故 $\\widehat{AD} = 5 \\times 30^\\circ = 150^\\circ$，圓周角 $\\angle ACD = \\dfrac{1}{2}\\widehat{AD} = 75^\\circ$。選 (C)。',
      m20SupSvg(170, 125,
        m20SC(68,62,46) + m20SP('M45,22 L152,62 L45,102 M45,22 L95,98 M45,102 L95,26'),
        [[40,18,'A'],[98,22,'B'],[98,107,'C'],[40,112,'D'],[75,66,'Q'],[159,66,'P']])
    ),
    Q(
      '如圖，圓 $O$ 中，若圓心角 $\\angle AOC = 122^\\circ$，$B$ 為劣弧 $\\widehat{AC}$ 上一點，則 $\\angle BAO + \\angle BCO =$？',
      ['$110^\\circ$', '$119^\\circ$', '$101^\\circ$', '$191^\\circ$'],
      1,
      '連接 $\\overline{AC}$。因為 $\\angle AOC = 122^\\circ$，所以劣弧 $\\widehat{AC} = 122^\\circ$，而優弧 $\\widehat{ADC} = 360^\\circ - 122^\\circ = 238^\\circ$。<br>在 $\\triangle ABC$ 中，圓周角 $\\angle ABC = \\dfrac{1}{2}\\widehat{ADC} = 119^\\circ$，故 $\\angle BAC + \\angle BCA = 180^\\circ - 119^\\circ = 61^\\circ$。<br>在 $\\triangle OAC$ 中，$\\angle OAC + \\angle OCA = 180^\\circ - 122^\\circ = 58^\\circ$。<br>兩式相加得 $\\angle BAO + \\angle BCO = 61^\\circ + 58^\\circ = 119^\\circ$。故選 (B)。',
      m20SupSvg(140, 130,
        m20SC(70,65,48) + m20SP('M26,46 L70,22 L114,46 L70,65 Z'),
        [[18,46,'A'],[70,13,'B'],[122,46,'C'],[70,79,'O']])
    ),
    Q(
      '如圖，$\\overline{PA}$ 為圓 $O$ 之切線，$A$ 為切點，$\\overline{BC}$ 為直徑，若 $\\widehat{AC} : \\widehat{AB} = 3 : 1$，求弦切角 $\\angle PAB =$？',
      ['$20^\\circ$', '$22.5^\\circ$', '$30^\\circ$', '$32.5^\\circ$'],
      1,
      '因為 $\\overline{BC}$ 為直徑，所以半圓弧 $\\widehat{CAB} = 180^\\circ$。<br>依比例 $\\widehat{AC} : \\widehat{AB} = 3 : 1$，得 $\\widehat{AB} = 180^\\circ \\times \\dfrac{1}{3+1} = 45^\\circ$。<br>弦切角 $\\angle PAB = \\dfrac{1}{2}\\widehat{AB} = \\dfrac{1}{2} \\times 45^\\circ = 22.5^\\circ$。故選 (B)。',
      m20SupSvg(175, 120,
        m20SC(68,65,44) + m20SP('M24,65 H158 M88,26 L158,65 M88,26 L112,65'),
        [[88,20,'A'],[115,78,'B'],[16,69,'C'],[65,78,'O'],[164,69,'P']])
    ),
    Q(
      '如圖，$\\overline{AD}$ 是半圓的直徑，弦 $\\overline{AB}$ 與 $\\overline{CD}$ 的延長線交於半圓外一點 $P$。若 $\\angle P = 25^\\circ$，圓周角 $\\angle BAC = 45^\\circ$，求 $\\angle ACB =$？',
      ['$25^\\circ$', '$30^\\circ$', '$35^\\circ$', '$40^\\circ$'],
      2,
      '由圓周角 $\\angle BAC = 45^\\circ$ 得 $\\widehat{BC} = 90^\\circ$；又半圓弧 $\\widehat{ABCD} = 180^\\circ$，故 $\\widehat{AB} + \\widehat{CD} = 180^\\circ - 90^\\circ = 90^\\circ$。<br>由圓外角公式得 $\\angle P = \\dfrac{1}{2}(\\widehat{AB} - \\widehat{CD}) = 25^\\circ \\Rightarrow \\widehat{AB} - \\widehat{CD} = 50^\\circ$。<br>聯立解得 $\\widehat{AB} = 70^\\circ$，因此圓周角 $\\angle ACB = \\dfrac{1}{2}\\widehat{AB} = 35^\\circ$。故選 (C)。',
      m20SupSvg(185, 105,
        m20SC(75,85,55) + m20SP('M20,85 H175 M20,85 L52,35 L175,85 M20,85 L108,42'),
        [[13,88,'A'],[50,30,'B'],[112,38,'C'],[130,98,'D'],[75,98,'O'],[180,88,'P']])
    ),
    Q(
      '如圖，圓上四點 $A, B, C, D$ 將圓周分成四弧，若 $\\widehat{AB} : \\widehat{BC} : \\widehat{CD} : \\widehat{AD} = 4 : 2 : 5 : 7$，兩弦 $\\overline{AC}$ 與 $\\overline{BD}$ 交於 $P$ 點，則圓內角 $\\angle APD =$？',
      ['$90^\\circ$', '$85^\\circ$', '$80^\\circ$', '$75^\\circ$'],
      0,
      '總份數 $= 4 + 2 + 5 + 7 = 18$，每份對應 $360^\\circ \\div 18 = 20^\\circ$。<br>因此 $\\widehat{BC} = 2 \\times 20^\\circ = 40^\\circ$，$\\widehat{AD} = 7 \\times 20^\\circ = 140^\\circ$。<br>由圓內角公式得 $\\angle APD = \\dfrac{1}{2}(\\widehat{BC} + \\widehat{AD}) = \\dfrac{1}{2}(40^\\circ + 140^\\circ) = 90^\\circ$。故選 (A)。',
      m20SupSvg(135, 135,
        m20SC(68,68,48) + m20SP('M35,34 L106,96 M35,98 L108,42'),
        [[29,30,'A'],[29,104,'B'],[112,102,'C'],[114,39,'D'],[68,56,'P']])
    ),
    Q(
      '如圖，已知 $\\overline{PA}$、$\\overline{PB}$ 切圓 $O$ 於 $A$、$B$ 兩點，$C$ 為優弧 $\\widehat{ACB}$ 上一點，若 $\\angle APB = 75^\\circ$，則優弧 $\\widehat{ACB}$ 的度數為何？',
      ['$250^\\circ$', '$255^\\circ$', '$260^\\circ$', '$265^\\circ$'],
      1,
      '利用圓外角公式 $\\angle APB = \\dfrac{1}{2}(\\widehat{ACB} - \\widehat{AB}) = 75^\\circ \\Rightarrow \\widehat{ACB} - \\widehat{AB} = 150^\\circ$。<br>又全圓周 $\\widehat{ACB} + \\widehat{AB} = 360^\\circ$，兩式相加除以 $2$ 得 $\\widehat{ACB} = \\dfrac{360^\\circ + 150^\\circ}{2} = 255^\\circ$。故選 (B)。',
      m20SupSvg(165, 125,
        m20SC(65,62,42) + m20SP('M152,62 L85,25 M152,62 L85,99'),
        [[85,20,'A'],[85,112,'B'],[16,66,'C'],[159,66,'P']])
    ),
    Q(
      '如圖，坐標平面上，一圓與方程式 $y = 4$ 的直線相切於點 $(-3, 4)$，且交 $y$ 軸於 $A$ 點。若 $B$ 點在圓上，且 $\\overline{AB} \\perp y$ 軸，則 $\\overline{AB} =$？（96 基測二）',
      ['$3$', '$4$', '$5$', '$6$'],
      3,
      '因為圓與水平線 $y = 4$ 相切於 $(-3, 4)$，所以過切點且垂直切線的鉛直線 $x = -3$ 必通過圓心，即直線 $x = -3$ 為此圓的對稱軸。<br>又 $\\overline{AB} \\perp y$ 軸為水平弦，直線 $x = -3$ 垂直平分 $\\overline{AB}$。已知 $A$ 點在 $y$ 軸（$x = 0$）上，則半弦長 $= 0 - (-3) = 3$，故 $\\overline{AB} = 2 \\times 3 = 6$。選 (D)。',
      m20SupSvg(155, 145,
        m20SC(75,55,40) + m20SP('M15,95 H145 M108,10 V135 M42,35 H108'),
        [[115,13,'y'],[148,131,'x'],[100,132,'O'],[116,38,'A'],[34,38,'B'],[75,109,'(-3,4)'],[134,90,'y=4']]),
      '歷屆基測題'
    ),
    Q(
      '如圖為正十二邊形，其頂點依序為 $A_1, A_2, \\dots, A_{12}$。若連接 $\\overline{A_3A_7}$、$\\overline{A_7A_{10}}$，則 $\\angle A_3A_7A_{10} =$？（96 基測二）',
      ['$45^\\circ$', '$60^\\circ$', '$75^\\circ$', '$90^\\circ$'],
      2,
      '畫出正十二邊形的外接圓，十二個頂點將圓周 $360^\\circ$ 平分成 $12$ 等分，每一段弧為 $\\dfrac{360^\\circ}{12} = 30^\\circ$。<br>圓周角 $\\angle A_3A_7A_{10}$ 所對的弧為 $\\widehat{A_{10}A_{11}A_{12}A_1A_2A_3}$，共佔 $5$ 等分（$5 \\times 30^\\circ = 150^\\circ$）。<br>故 $\\angle A_3A_7A_{10} = \\dfrac{1}{2} \\times 150^\\circ = 75^\\circ$。選 (C)。',
      m20SupSvg(140, 140,
        m20SC(70,70,50) + m20SP('M120,70 L70,120 L27,95'),
        [[70,15,'A₁'],[128,74,'A₄'],[118,102,'A₅'],[96,122,'A₆'],[70,133,'A₇'],[42,122,'A₈'],[18,100,'A₉'],[14,74,'A₁₀'],[122,46,'A₃']]),
      '歷屆基測題'
    ),
    Q(
      '如圖有 $\\overline{AB}$ 與 $\\overline{AC}$ 兩線段。若一圓 $O$ 過 $A$、$B$ 兩點，且與直線 $AC$ 相切，則下列哪一條直線會通過圓心 $O$？（96 基測二）',
      ['$\\angle CAB$ 的角平分線', '$\\overline{AC}$ 的中垂線', '過 $C$ 點與 $\\overline{AC}$ 垂直的直線', '過 $A$ 點與 $\\overline{AC}$ 垂直的直線'],
      3,
      '因為圓 $O$ 過 $A$ 點且與直線 $AC$ 相切，所以 $A$ 點即為切點。<br>根據切線性質「圓心與切點的連線必垂直於切線」，可知過 $A$ 點且與 $\\overline{AC}$ 垂直的直線一定會通過圓心 $O$。故選 (D)。',
      m20SupSvg(175, 95,
        m20SP('M20,65 L75,35 L155,60'),
        [[75,28,'A'],[12,70,'B'],[163,64,'C']]),
      '歷屆基測題'
    ),
    Q(
      '如圖，圓上有 $A, B, C, D$ 四點，其中圓周角 $\\angle BAD = 80^\\circ$。若弧長 $\\widehat{ABC}$、$\\widehat{ADC}$ 的長度分別為 $7\\pi$、$11\\pi$，則弧長 $\\widehat{BAD}$ 的長度為何？（98 基測一）',
      ['$4\\pi$', '$8\\pi$', '$10\\pi$', '$15\\pi$'],
      2,
      '全圓周長 $= \\widehat{ABC}\\text{ 長} + \\widehat{ADC}\\text{ 長} = 7\\pi + 11\\pi = 18\\pi$。<br>由圓周角 $\\angle BAD = 80^\\circ$ 得弧度 $\\widehat{BCD} = 2 \\times 80^\\circ = 160^\\circ$，故優弧 $\\widehat{BAD}$ 的度數 $= 360^\\circ - 160^\\circ = 200^\\circ$。<br>因此 $\\widehat{BAD}$ 的長度 $= 18\\pi \\times \\dfrac{200^\\circ}{360^\\circ} = 10\\pi$。故選 (C)。',
      m20SupSvg(140, 140,
        m20SC(70,70,50) + m20SP('M70,20 L22,82 L75,120 L118,82 Z'),
        [[70,15,'A'],[14,85,'B'],[75,133,'C'],[126,85,'D']]),
      '歷屆基測題'
    ),
    Q(
      '如圖，$\\overline{AB}$ 是一圓的直徑，$C, D$ 是圓周上的兩點（分別在 $\\overline{AB}$ 兩側）。已知 $\\overline{AC} = 7$，$\\overline{BC} = 24$，$\\overline{AD} = 15$，求 $\\overline{BD} =$？（98 基測一）',
      ['$16$', '$20$', '$\\dfrac{35}{8}$', '$\\dfrac{56}{5}$'],
      1,
      '因為 $\\overline{AB}$ 為直徑，半圓上的圓周角為直角，故 $\\angle ACB = \\angle ADB = 90^\\circ$。<br>在直角 $\\triangle ABC$ 中，直徑 $\\overline{AB} = \\sqrt{7^2 + 24^2} = 25$。<br>在直角 $\\triangle ABD$ 中，$\\overline{BD} = \\sqrt{25^2 - 15^2} = 20$。故選 (B)。',
      m20SupSvg(160, 120,
        m20SC(80,60,48) + m20SP('M32,60 H128 M32,60 L48,25 L128,60 M32,60 L72,107 L128,60'),
        [[24,64,'A'],[136,64,'B'],[44,21,'C'],[72,119,'D']]),
      '歷屆基測題'
    ),
    Q(
      '如圖，已知圓 $O$ 為正 $\\triangle ABC$ 的外接圓，$\\overline{AD}$ 是直徑，弦 $\\overline{AB}$ 與 $\\overline{CD}$ 的延長線交於圓外一點 $E$，求 $\\angle AED =$？',
      ['$25^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$'],
      1,
      '因為 $\\triangle ABC$ 為正三角形，所以圓周角 $\\angle BAC = 60^\\circ \\Rightarrow \\widehat{BC} = 120^\\circ$，且 $\\widehat{AC} = 120^\\circ$。<br>又 $\\overline{AD}$ 為直徑，半圓弧 $\\widehat{ACD} = 180^\\circ$，故 $\\widehat{CD} = 180^\\circ - 120^\\circ = 60^\\circ$，進而 $\\widehat{BD} = \\widehat{BC} - \\widehat{CD} = 120^\\circ - 60^\\circ = 60^\\circ$。<br>由圓外角公式得 $\\angle AED = \\dfrac{1}{2}(\\widehat{AC} - \\widehat{BD}) = \\dfrac{1}{2}(120^\\circ - 60^\\circ) = 30^\\circ$。故選 (B)。',
      m20SupSvg(185, 130,
        m20SC(115,62,46) + m20SP('M115,16 L80,88 L150,88 Z M115,16 V108 M80,88 L22,108 H150'),
        [[115,12,'A'],[72,88,'B'],[158,92,'C'],[115,121,'D'],[14,112,'E'],[123,60,'O']])
    )
  ];

  window.MATH_SUP.math20 = { tips, questions };
})();
