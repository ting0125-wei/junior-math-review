/* Unit 19 相似形與相似三角形進階・外掛補充包（math_sup19.js）
 * 來源對照：參考書《KO基測數學總複習》第 18 單元〈相似形與相似三角形〉
 * 處理說明：原檔誤掛於 window.MATH_DATA.math_sup19 且含舊版 notes/traps/cloze 標籤，
 *          已全面轉換為新版 window.MATH_SUP.math19 = { tips, questions } 標準外掛格式，並保留全部 SVG 繪圖函式與 11 題題庫。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  var m19SupSvg = function (w, h, shapes, labels) {
    var t = (labels || []).map(function (l) {
      return '<text x="' + l[0] + '" y="' + l[1] + '">' + l[2] + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="w-full max-w-xs mx-auto my-2" role="img" aria-label="幾何圖形">' +
      '<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">' + shapes + '</g>' +
      '<g fill="currentColor" font-size="12" text-anchor="middle">' + t + '</g></svg>';
  };
  var m19SP = function (d) { return '<path d="' + d + '"/>'; };

  const tips = [
    '<b>多條平行線截等比例線段（累積長度先相減！）：</b>若 $L_1 \\parallel L_2 \\parallel L_3 \\parallel L_4$ 截兩直線於 $A,B,C,D$ 與 $E,F,G,H$，則各分段連比相等 $\\overline{AB}:\\overline{BC}:\\overline{CD} = \\overline{EF}:\\overline{FG}:\\overline{GH}$。若題目給累積長度（如 $\\overline{AB}:\\overline{AC}:\\overline{AD} = 5:8:10$），必須先相減還原出每一小段的比（$5:3:2$）才能對應到另一側。',
    '<b>坐標平面上的相似縮放（原點 vs. 非原點）：</b><br>① <b>以原點 $O(0,0)$ 為縮放中心：</b>放大 $k$ 倍後頂點坐標直接乘以 $k$，成為 $(kx, ky)$。<br>② <b>以非原點 $E(x_0, y_0)$ 為基準平移放大：</b>不可直接把原坐標乘 $k$ 倍！必須先求原圖各點相對於基準點 $O$ 的位移 $(\\Delta x, \\Delta y)$，乘以 $k$ 後再加上新基準點 $E$，即 $(x_0 + k\\Delta x,\\ y_0 + k\\Delta y)$。',
    '<b>非平行截線的面積比公式（共用內角）：</b>在 $\\triangle ABC$ 中，$D, E$ 分別在 $\\overline{AB}, \\overline{AC}$ 上（即使 $\\overline{DE}$ 不平行 $\\overline{BC}$），兩三角形共用 $\\angle A$，其面積比等於夾角兩邊乘積之比：$\\dfrac{\\triangle ADE}{\\triangle ABC} = \\dfrac{\\overline{AD} \\times \\overline{AE}}{\\overline{AB} \\times \\overline{AC}}$。',
    '<b>矩形分割相似與雙軌面積比切換：</b><br>① 過矩形 $ABCD$ 內部一點 $P$ 作兩條分別平行於鄰邊的直線分割出四個小矩形，僅當 $P$ 落在<b>對角線 $\\overline{AC}$</b> 上時，對角位置的兩矩形才相似。<br>② <b>等高（同底）兩三角形</b>面積比 $=$ <b>底邊長之比</b>（一次方）；<b>相似兩三角形</b>面積比 $=$ <b>對應邊長的平方比</b>（二次方），同一題中常交替使用，切勿混淆！',
    '<b>固定數量正方形拼相似長方形：</b>用 $4$ 張正方形排成 $4\\times 1$ 長方形，若將邊長放大 $k$ 倍（$k$ 為正整數），長、寬各需 $4k$ 與 $k$ 張，總張數為 $4k^2$（需為 $4$ 的倍數且 $k$ 為正整數）。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup19-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '如圖，已知 $L_1 \\parallel L_2 \\parallel L_3 \\parallel L_4$ 截兩直線於 $A,B,C,D$ 與 $E,F,G,H$，若 $\\overline{AB}:\\overline{AC}:\\overline{AD} = 5:8:10$，且 $\\overline{EH} = 30$，則 $\\overline{FG} =$？',
      ['$6$', '$9$', '$12$', '$15$'],
      1,
      '先將累積長度比換算為各分段連比：$\\overline{AB}:\\overline{BC}:\\overline{CD} = 5:(8-5):(10-8) = 5:3:2$。<br>由平行線截等比例線段性質知 $\\overline{EF}:\\overline{FG}:\\overline{GH} = 5:3:2$。<br>因此 $\\overline{FG} = 30 \\times \\dfrac{3}{5+3+2} = 9$。故選 (B)。',
      m19SupSvg(185, 115,
        m19SP('M15,20 H150 M15,45 H150 M15,72 H150 M15,98 H150 M50,10 L35,108 M110,10 L130,108'),
        [[162,24,'L₁'],[162,49,'L₂'],[162,76,'L₃'],[162,102,'L₄'],[40,17,'A'],[36,42,'B'],[32,69,'C'],[27,95,'D'],[118,17,'E'],[123,42,'F'],[128,69,'G'],[134,95,'H']])
    ),
    Q(
      '如圖，已知 $L_1 \\parallel L_2 \\parallel L_3$，若 $\\overline{AB} = x+1$，$\\overline{BC} = 7-x$，$\\overline{DE} = 3$，$\\overline{EF} = x$，則 $\\overline{AC}:\\overline{AB}:\\overline{BC} =$？',
      ['$2:1:1$', '$3:2:1$', '$3:1:2$', '$4:3:1$'],
      0,
      '由平行線截比例線段得 $\\dfrac{x+1}{7-x} = \\dfrac{3}{x} \\Rightarrow x^2 + x = 21 - 3x \\Rightarrow x^2 + 4x - 21 = 0$。<br>因式分解 $(x-3)(x+7) = 0$，得 $x = 3$（$-7$ 不合）。<br>代回得 $\\overline{AB} = 3+1 = 4$，$\\overline{BC} = 7-3 = 4$，$\\overline{AC} = 4+4 = 8$，故 $\\overline{AC}:\\overline{AB}:\\overline{BC} = 8:4:4 = 2:1:1$。故選 (A)。',
      m19SupSvg(180, 100,
        m19SP('M15,20 H145 M15,52 H145 M15,84 H145 M48,12 L38,92 M112,12 L124,92'),
        [[157,24,'L₁'],[157,56,'L₂'],[157,88,'L₃'],[38,18,'A'],[34,49,'B'],[30,81,'C'],[120,18,'D'],[124,49,'E'],[129,81,'F']])
    ),
    Q(
      '在坐標平面上，$O(0,0)$、$A(2,6)$、$B(4,2)$。若 $\\triangle DEF$ 為 $\\triangle AOB$ 的 $2$ 倍放大圖，且各對應邊均互相平行，已知 $O$ 點的對應點為 $E(7,5)$（$D$ 對應 $A$、$F$ 對應 $B$），則 $D$ 點與 $F$ 點的坐標分別為何？',
      ['$D(4,12),\\ F(8,4)$', '$D(9,11),\\ F(11,7)$', '$D(11,17),\\ F(15,9)$', '$D(14,10),\\ F(15,9)$'],
      2,
      '在原圖 $\\triangle AOB$ 中，$A(2,6)$ 相對於 $O(0,0)$ 右移 $2$、上移 $6$；$B(4,2)$ 相對於 $O(0,0)$ 右移 $4$、上移 $2$。<br>放大 $2$ 倍後，位移量也加倍，再從新基準點 $E(7,5)$ 出發：<br>$D$ 點坐標 $= (7 + 2\\times 2,\\ 5 + 6\\times 2) = (11, 17)$；<br>$F$ 點坐標 $= (7 + 4\\times 2,\\ 5 + 2\\times 2) = (15, 9)$。故選 (C)。',
      m19SupSvg(185, 145,
        m19SP('M15,130 H175 M25,10 V140 M25,130 L42,85 L58,112 Z M80,92 L114,15 L146,68 Z'),
        [[16,138,'O'],[35,80,'A'],[66,122,'B'],[75,104,'E'],[114,11,'D'],[156,70,'F']])
    ),
    Q(
      '如圖，$\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$\\overline{AC} = 12$，$\\overline{BC} = 5$，四邊形 $CDEF$ 為內接矩形（$D$ 在 $\\overline{BC}$、$E$ 在 $\\overline{AB}$、$F$ 在 $\\overline{AC}$ 上），且 $\\overline{FC} = 4\\overline{FE}$，試求矩形 $CDEF$ 的面積為何？',
      ['$\\dfrac{225}{16}$', '$\\dfrac{255}{16}$', '$\\dfrac{225}{8}$', '$\\dfrac{255}{8}$'],
      0,
      '設 $\\overline{FE} = x$，則 $\\overline{FC} = 4x$，且 $\\overline{AF} = 12 - 4x$。<br>因為 $\\overline{EF} \\parallel \\overline{BC}$，所以 $\\triangle AFE \\sim \\triangle ACB$，得 $\\dfrac{\\overline{AF}}{\\overline{AC}} = \\dfrac{\\overline{FE}}{\\overline{BC}}$，即 $\\dfrac{12 - 4x}{12} = \\dfrac{x}{5}$。<br>交叉相乘得 $60 - 20x = 12x \\Rightarrow 32x = 60 \\Rightarrow x = \\dfrac{15}{8}$。<br>故矩形面積 $= x \\times 4x = \\dfrac{15}{8} \\times \\dfrac{15}{2} = \\dfrac{225}{16}$。故選 (A)。',
      m19SupSvg(160, 140,
        m19SP('M130,15 L35,120 H130 Z M86,64 H130 V120 H86 Z'),
        [[130,11,'A'],[26,125,'B'],[138,125,'C'],[86,133,'D'],[77,64,'E'],[139,64,'F']])
    ),
    Q(
      '下列哪一個選項中的線段 $\\overline{PQ}$ 與 $\\overline{BC}$ <b>平行</b>？<br>(A) $\\overline{AP}=17, \\overline{PB}=14, \\overline{AQ}=16, \\overline{QC}=13$<br>(B) $\\overline{AB}=15, \\overline{AC}=17, \\overline{PQ}=3, \\overline{BC}=3$（$P,Q$ 分別在 $\\overline{AB},\\overline{AC}$ 上）<br>(C) $\\overline{AP}=8, \\overline{PB}=4, \\overline{AQ}=6, \\overline{QC}=10$<br>(D) $\\overline{AP}=4, \\overline{AB}=10, \\overline{AQ}=6, \\overline{QC}=9$',
      ['選項 (A)', '選項 (B)', '選項 (C)', '選項 (D)'],
      3,
      '判斷 $\\overline{PQ} \\parallel \\overline{BC}$ 需檢驗兩側邊長比例 $\\dfrac{\\overline{AP}}{\\overline{PB}} = \\dfrac{\\overline{AQ}}{\\overline{QC}}$：<br>(A) $\\frac{17}{14} \\ne \\frac{16}{13}$；(B) 只有底邊資訊，兩側比例未知；(C) $\\frac{8}{4} = 2 \\ne \\frac{6}{10}$；<br>(D) $\\overline{PB} = 10 - 4 = 6$，故 $\\dfrac{\\overline{AP}}{\\overline{PB}} = \\dfrac{4}{6} = \\dfrac{2}{3}$，且 $\\dfrac{\\overline{AQ}}{\\overline{QC}} = \\dfrac{6}{9} = \\dfrac{2}{3}$，兩比相等，故 $\\overline{PQ} \\parallel \\overline{BC}$。選 (D)。'
    ),
    Q(
      '有大小相同的正方形紙片 $200$ 張，先用 $4$ 張正方形紙片排成一個 $4 \\times 1$ 的長方形，若想用剩餘的紙片再排成一個與該長方形相似的較大長方形，則最多可用幾張紙片？',
      ['$108$ 張', '$147$ 張', '$150$ 張', '$196$ 張'],
      3,
      '原長方形長寬比為 $4:1$，若將邊長放大 $k$ 倍（$k$ 為正整數），則新長方形長為 $4k$ 張、寬為 $k$ 張，共需 $4k \\times k = 4k^2$ 張紙片。<br>已知剩餘紙片有 $200 - 4 = 196$ 張，當 $k = 7$ 時，$4 \\times 7^2 = 4 \\times 49 = 196 \\le 196$，剛好全數用完。故最多可用 $196$ 張，選 (D)。',
      m19SupSvg(160, 45,
        m19SP('M20,10 H140 V35 H20 Z M50,10 V35 M80,10 V35 M110,10 V35'),
        [])
    ),
    Q(
      '如圖，$\\triangle ABC$ 中，$\\angle A = 90^\\circ$，$D$ 是 $\\overline{AB}$ 的中點，且 $\\overline{DE} \\perp \\overline{BC}$ 於 $E$，若 $\\overline{AB} = 4$，$\\overline{AC} = 3$，則 $\\overline{DE} =$？',
      ['$\\dfrac{4}{3}$', '$\\dfrac{3}{4}$', '$\\dfrac{6}{5}$', '$\\dfrac{5}{6}$'],
      2,
      '在直角 $\\triangle ABC$ 中，斜邊 $\\overline{BC} = \\sqrt{3^2 + 4^2} = 5$；因為 $D$ 為 $\\overline{AB}$ 中點，所以 $\\overline{BD} = 2$。<br>在 $\\triangle BDE$ 與 $\\triangle BCA$ 中，$\\angle B = \\angle B$ 且 $\\angle BED = \\angle BAC = 90^\\circ$，故 $\\triangle BDE \\sim \\triangle BCA$（AA 相似）。<br>因此 $\\dfrac{\\overline{DE}}{\\overline{AC}} = \\dfrac{\\overline{BD}}{\\overline{BC}} \\Rightarrow \\dfrac{\\overline{DE}}{3} = \\dfrac{2}{5} \\Rightarrow \\overline{DE} = \\dfrac{6}{5}$。故選 (C)。',
      m19SupSvg(190, 100,
        m19SP('M130,15 L25,80 H165 Z M78,48 V80 M124,20 L131,26 L137,20 M78,73 H85 V80'),
        [[130,11,'A'],[16,85,'B'],[173,85,'C'],[72,44,'D'],[78,93,'E']])
    ),
    Q(
      '如圖，$\\triangle ABC$ 中，$D$ 在 $\\overline{AC}$ 上，$P$ 在 $\\overline{BD}$ 上，已知 $\\overline{AD}:\\overline{CD} = 2:3$，$\\overline{BP}:\\overline{PD} = 1:1$，若 $\\triangle ABC$ 面積為 $30$，則 $\\triangle BPC$ 面積為何？',
      ['$6$', '$9$', '$12$', '$15$'],
      1,
      '因為 $\\triangle BCD$ 與 $\\triangle ABC$ 同高，面積比等於底邊比 $\\overline{CD}:\\overline{AC} = 3:(2+3) = 3:5$，故 $\\triangle BCD$ 面積 $= 30 \\times \\dfrac{3}{5} = 18$。<br>又 $\\triangle BPC$ 與 $\\triangle BCD$ 同高且 $\\overline{BP}:\\overline{PD} = 1:1$，故 $\\triangle BPC$ 面積 $= \\dfrac{1}{2} \\times 18 = 9$。故選 (B)。',
      m19SupSvg(185, 115,
        m19SP('M115,12 L25,98 H165 Z M25,98 L140,55 M165,98 L82,77'),
        [[115,9,'A'],[16,102,'B'],[173,102,'C'],[148,54,'D'],[82,69,'P']])
    ),
    Q(
      '如圖，$\\triangle ABC$ 中，$D, E$ 兩點分別在 $\\overline{AB}, \\overline{AC}$ 上，其中 $\\angle ADE = \\angle ACB = 90^\\circ$，且 $\\overline{DE} = 1$，$\\overline{BC} = 2$。若 $\\overline{AD} = x$，$\\overline{AE} = y$，則 $\\overline{CE} =$？（96 基測二）',
      ['$x$', '$y$', '$2x - y$', '$2y - x$'],
      2,
      '在 $\\triangle ADE$ 與 $\\triangle ACB$ 中，$\\angle A = \\angle A$ 且 $\\angle ADE = \\angle ACB = 90^\\circ$，故 $\\triangle ADE \\sim \\triangle ACB$（AA 相似，注意 $D$ 對應 $C$、$E$ 對應 $B$）。<br>對應邊成比例：$\\overline{AD}:\\overline{DE} = \\overline{AC}:\\overline{BC} \\Rightarrow x:1 = (y + \\overline{CE}):2$。<br>整理得 $y + \\overline{CE} = 2x \\Rightarrow \\overline{CE} = 2x - y$。故選 (C)。',
      m19SupSvg(155, 145,
        m19SP('M120,12 L45,128 H120 Z M96,49 L120,64 M96,49 L92,55 L98,59 M113,128 V121 H120'),
        [[120,9,'A'],[36,133,'B'],[128,133,'C'],[88,48,'D'],[128,66,'E'],[105,66,'1'],[82,140,'2']]),
      '歷屆基測題'
    ),
    Q(
      '如圖表示 $E,F,G,H,I,J,M,N$ 八點在長方形 $ABCD$ 四邊上的位置，其中 $\\overline{AE}=\\overline{EF}=\\overline{FB}=\\overline{DG}=\\overline{GH}=\\overline{HC}$，且 $\\overline{AI}=\\overline{IJ}=\\overline{JD}=\\overline{BM}=\\overline{MN}=\\overline{NC}$。若長方形 $ABCD$ 的周長為 $32$，對角線長為 $12$，則 $\\overline{EI}$、$\\overline{FJ}$、$\\overline{BD}$、$\\overline{MG}$、$\\overline{NH}$ 五線段的長度和為何？（96 基測二）',
      ['$28$', '$36$', '$44$', '$48$'],
      1,
      '在 $\\triangle ABD$ 中，因 $E,F$ 與 $I,J$ 分別為兩邊三等分點，由平行線截比例線段性質得 $\\overline{EI} = \\dfrac{1}{3}\\overline{BD}$，$\\overline{FJ} = \\dfrac{2}{3}\\overline{BD}$。<br>同理，在 $\\triangle CBD$ 中，$\\overline{MG} = \\dfrac{2}{3}\\overline{BD}$，$\\overline{NH} = \\dfrac{1}{3}\\overline{BD}$。<br>五線段總和 $= \\left(\\dfrac{1}{3} + \\dfrac{2}{3} + 1 + \\dfrac{2}{3} + \\dfrac{1}{3}\\right)\\overline{BD} = 3\\overline{BD} = 3 \\times 12 = 36$。故選 (B)。',
      m19SupSvg(175, 135,
        m19SP('M35,18 H140 V118 H35 Z M35,51 L70,18 M35,84 L105,18 M35,118 L140,18 M70,118 L140,51 M105,118 L140,84'),
        [[26,18,'A'],[26,123,'B'],[148,123,'C'],[148,18,'D'],[26,53,'E'],[26,86,'F'],[70,12,'I'],[105,12,'J'],[149,53,'G'],[149,86,'H'],[70,131,'M'],[105,131,'N']]),
      '歷屆基測題'
    ),
    Q(
      '如圖，兩正方形 $ABCD$、$GCEF$ 的面積分別為 $1$、$49$，且 $C$ 點在 $\\overline{BE}$ 上。若 $\\overline{AF}$ 與 $\\overline{CG}$ 相交於 $H$ 點，則 $\\overline{DH} =$？（97 基測二）',
      ['$1$', '$\\dfrac{3}{4}$', '$\\dfrac{5}{6}$', '$\\dfrac{7}{8}$'],
      1,
      '由面積分別為 $1$ 與 $49$，得小正方形邊長 $\\overline{AD} = \\overline{CD} = 1$，大正方形邊長 $\\overline{CG} = \\overline{GF} = 7$。<br>設 $\\overline{DH} = x$，則 $\\overline{GH} = 7 - 1 - x = 6 - x$。<br>因為 $\\overline{AD} \\parallel \\overline{GF}$，所以 $\\triangle ADH \\sim \\triangle FGH$（AA 相似），得 $\\dfrac{\\overline{AD}}{\\overline{DH}} = \\dfrac{\\overline{GF}}{\\overline{GH}}$，即 $\\dfrac{1}{x} = \\dfrac{7}{6 - x}$。<br>交叉相乘得 $7x = 6 - x \\Rightarrow 8x = 6 \\Rightarrow x = \\dfrac{3}{4}$。故選 (B)。',
      m19SupSvg(160, 145,
        m19SP('M35,112 H55 V132 H35 Z M55,32 H135 V132 H55 Z M35,112 L135,32'),
        [[26,114,'A'],[26,136,'B'],[55,144,'C'],[55,107,'D'],[143,136,'E'],[143,32,'F'],[47,32,'G'],[64,96,'H']]),
      '歷屆基測題'
    )
  ];

  window.MATH_SUP.math19 = { tips, questions };
})();
