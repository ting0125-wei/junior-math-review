/* Unit 18 三角形內外角、邊角不等式與旋轉全等・外掛補充包（math_sup18.js）
 * 來源對照：參考書《KO基測數學總複習》第 16 單元〈三角形〉
 * 處理說明：原檔誤掛於 window.MATH_DATA.math_sup18 且含舊版 notes/traps/cloze 標籤，
 *          已全面轉換為新版 window.MATH_SUP.math18 = { tips, questions } 標準外掛格式，並保留全部 SVG 圖形。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  var m18SupSvg = function (w, h, shapes, labels) {
    var t = (labels || []).map(function (l) {
      return '<text x="' + l[0] + '" y="' + l[1] + '">' + l[2] + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="w-full max-w-xs mx-auto my-2" role="img" aria-label="幾何圖形">' +
      '<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">' + shapes + '</g>' +
      '<g fill="currentColor" font-size="12" text-anchor="middle">' + t + '</g></svg>';
  };
  var m18SP = function (d) { return '<path d="' + d + '"/>'; };

  const tips = [
    '<b>飛鏢型與八字型角度模型：</b><br>① <b>凹四邊形（飛鏢型）：</b>凹處外角等於三個內角之和，即 $\\angle ADC = \\angle A + \\angle B + \\angle C$。<br>② <b>八字型（蝴蝶結型）：</b>對頂角相等，故兩側兩角和相等，即 $\\angle A + \\angle B = \\angle C + \\angle D$。',
    '<b>角平分線夾角三公式（切勿混淆！）：</b>在 $\\triangle ABC$ 中：<br>① 兩<b>內角</b>平分線交於 $I$：$\\angle BIC = 90^\\circ + \\dfrac{1}{2}\\angle A$（鈍角）。<br>② 兩<b>外角</b>平分線交於 $P$：$\\angle BPC = 90^\\circ - \\dfrac{1}{2}\\angle A$（銳角）。<br>③ 一<b>內角</b>與一<b>外角</b>平分線交於 $O$：$\\angle BOC = \\dfrac{1}{2}\\angle A$。',
    '<b>多邊形內外角、對角線與四邊形直角陷阱：</b><br>① $n$ 邊形內角和 $= (n-2)\\times 180^\\circ$，外角和恆為 $360^\\circ$，對角線總數 $= \\dfrac{n(n-3)}{2}$ 條。<br>② 四邊形內角和為 $360^\\circ$，最多只會有 $3$ 個鈍角，且<b>不可能「剛好」有 $3$ 個直角</b>（若已有 $3$ 個直角則第 $4$ 個角必為 $90^\\circ$）。',
    '<b>三角形三邊關係與鈍角三角形第三邊範圍：</b><br>① 已知兩邊 $a, b$，第三邊 $c$ 必滿足 $|a - b| < c < a + b$。<br>② <b>大邊對大角、大角對大邊</b>；設最長邊為 $c$，若 $c^2 > a^2 + b^2$ 為<b>鈍角</b>三角形，$c^2 = a^2 + b^2$ 為直角，$c^2 < a^2 + b^2$ 為<b>銳角</b>。<br>③ 若已知 $\\angle B$ 為鈍角，除兩邊和差 $|a-c| < b < a+c$ 外，還必須加上 $b > \\sqrt{a^2 + c^2}$。',
    '<b>共頂點雙正多邊形旋轉全等（SAS）與角平分線求面積：</b><br>① 兩個正方形（或正三角形）共用頂點 $A$ 時，利用「$90^\\circ - \\text{重疊角}$」或「$90^\\circ + \\text{夾角}$」可證兩組邊夾等角，必形成 <b>SAS 全等三角形</b>。<br>② 遇到角平分線上一點 $E$ 時，從 $E$ 向另一邊作高，利用角平分線性質直接得「高＝已知垂線段長」求面積。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup18-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '如圖，$\\overline{AD}$ 為直角 $\\triangle ABC$ 斜邊 $\\overline{BC}$ 上的高，又 $\\angle B$ 的平分線交 $\\overline{AC}$ 於 $E$，交 $\\overline{AD}$ 於 $F$。若 $\\angle C = 50^\\circ$，則 $\\angle AEF =$？',
      ['$60^\\circ$', '$65^\\circ$', '$70^\\circ$', '$75^\\circ$'],
      2,
      '因為 $\\triangle ABC$ 為直角三角形（$\\angle BAC = 90^\\circ$）且 $\\angle C = 50^\\circ$，所以 $\\angle ABC = 90^\\circ - 50^\\circ = 40^\\circ$。<br>又 $\\overline{BE}$ 平分 $\\angle ABC$，故 $\\angle ABE = 40^\\circ \\div 2 = 20^\\circ$。<br>在直角 $\\triangle ABE$ 中，$\\angle AEF = 90^\\circ - 20^\\circ = 70^\\circ$。故選 (C)。',
      m18SupSvg(210, 115,
        m18SP('M25,95 L185,95 L135,20 Z M135,20 L135,95 M25,95 L155,50'),
        [[135,14,'A'],[16,102,'B'],[192,102,'C'],[135,109,'D'],[163,48,'E'],[127,54,'F']])
    ),
    Q(
      '如圖，銳角 $\\triangle ABC$ 中，$\\angle A = 50^\\circ$，$D$、$E$ 分別為 $\\overline{AB}$、$\\overline{AC}$ 上的點，若以 $\\overline{DE}$ 為對稱軸，將 $A$ 點折向 $A\'$，則 $\\angle 1 + \\angle 2 + \\angle B + \\angle C =$？',
      ['$210^\\circ$', '$220^\\circ$', '$230^\\circ$', '$240^\\circ$'],
      2,
      '在四邊形 $BCED$ 中，內角和為 $360^\\circ$，而 $\\angle BDE + \\angle CED = (180^\\circ - \\angle ADE) + (180^\\circ - \\angle AED) = 360^\\circ - (180^\\circ - 50^\\circ) = 230^\\circ$。<br>將 $A$ 沿 $\\overline{DE}$ 摺疊後，由對稱性知 $\\angle A\'DE = \\angle ADE$、$\\angle A\'ED = \\angle AED$，故 $\\angle 1 + \\angle 2 = 230^\\circ - 130^\\circ = 100^\\circ$。<br>又 $\\angle B + \\angle C = 180^\\circ - 50^\\circ = 130^\\circ$，因此 $\\angle 1 + \\angle 2 + \\angle B + \\angle C = 100^\\circ + 130^\\circ = 230^\\circ$。故選 (C)。',
      m18SupSvg(190, 130,
        m18SP('M95,12 L30,108 L160,108 Z M62,60 L128,60 L95,102 Z'),
        [[95,9,'A'],[22,115,'B'],[168,115,'C'],[52,62,'D'],[138,62,'E'],[95,116,"A'"],[55,75,'1'],[135,75,'2']])
    ),
    Q(
      '如圖（八字型交叉線段），若 $\\angle A = 56^\\circ$，$\\angle B = 64^\\circ$，$\\angle C = 18^\\circ$，$\\angle D = 22^\\circ$，試求 $\\angle CFD =$？',
      ['$80^\\circ$', '$90^\\circ$', '$100^\\circ$', '$110^\\circ$'],
      2,
      '在 $\\triangle ABE$ 與 $\\triangle DCE$ 中，對頂角 $\\angle AEB = \\angle DEC$，故 $\\angle A + \\angle B = \\angle EDC + \\angle ECD$。<br>即 $56^\\circ + 64^\\circ = (22^\\circ + \\angle FDC) + (18^\\circ + \\angle FCD)$，得 $\\angle FDC + \\angle FCD = 120^\\circ - 40^\\circ = 80^\\circ$。<br>在 $\\triangle CFD$ 中，$\\angle CFD = 180^\\circ - 80^\\circ = 100^\\circ$。故選 (C)。',
      m18SupSvg(190, 125,
        m18SP('M45,20 L145,20 L35,108 L155,108 Z M45,20 L155,108 M145,20 L35,108'),
        [[36,22,'A'],[154,22,'B'],[26,112,'D'],[164,112,'C'],[95,48,'E'],[95,78,'F']])
    ),
    Q(
      '如圖，$\\triangle ABC$ 中，$\\angle C = 80^\\circ$，$\\angle A$ 的角平分線 $\\overline{AD}$ 與 $\\angle B$ 的外角平分線 $\\overline{BD}$ 交於 $D$ 點，求 $\\angle ADB =$？',
      ['$30^\\circ$', '$35^\\circ$', '$40^\\circ$', '$45^\\circ$'],
      2,
      '設 $\\angle DAB = a$、$\\angle CBD = b$。由外角定理知 $\\angle CBE = \\angle BAC + \\angle C$，即 $2b = 2a + 80^\\circ \\Rightarrow b - a = 40^\\circ$。<br>又 $\\angle DBE$ 為 $\\triangle ABD$ 的外角，故 $b = a + \\angle ADB \\Rightarrow \\angle ADB = b - a = 40^\\circ$（即 $\\frac{1}{2}\\angle C$）。故選 (C)。',
      m18SupSvg(190, 130,
        m18SP('M80,15 L55,85 L125,85 Z M55,85 L38,118 M80,15 L72,118 L55,85'),
        [[80,11,'A'],[45,84,'B'],[134,88,'C'],[30,122,'E'],[72,129,'D'],[106,80,'80°']])
    ),
    Q(
      '如圖，自 $P$ 點出發，若依照逆時針方向沿著三角形的各邊行走，經過 $Q$ 點轉彎後再繼續前進，則其轉角的順序何者正確？',
      ['$\\angle 2 \\to \\angle 6$', '$\\angle 2 \\to \\angle 7$', '$\\angle 3 \\to \\angle 8$', '$\\angle 3 \\to \\angle 7$'],
      3,
      '從 $P$ 點出發往右沿底邊前進，到右下頂點時向左上方轉彎，偏轉的角度為外角 $\\angle 3$；到達頂點 $A$ 後向左下方轉彎，偏轉的角度為外角 $\\angle 7$（再到 $Q$ 點轉 $\\angle 11$）。故轉角順序為 $\\angle 3 \\to \\angle 7$，選 (D)。',
      m18SupSvg(190, 130,
        m18SP('M95,12 L95,115 M95,18 L30,115 M95,18 L160,115 M20,98 L170,98'),
        [[95,9,'A'],[46,93,'Q'],[115,112,'P'],[88,28,'6'],[86,44,'7'],[104,44,'5'],[95,60,'8'],[135,93,'4'],[154,93,'3'],[154,110,'2'],[135,110,'1'],[35,93,'10'],[54,93,'9'],[35,110,'11'],[54,110,'12']])
    ),
    Q(
      '如圖（六角星形三三角形交疊），求 $\\angle A + \\angle B + \\angle C + \\angle D + \\angle E + \\angle F =$？',
      ['$180^\\circ$', '$270^\\circ$', '$360^\\circ$', '$540^\\circ$'],
      2,
      '利用外角定理，中間小三角形的三個外角分別為 $\\angle 1 = \\angle A + \\angle B$、$\\angle 2 = \\angle C + \\angle D$、$\\angle 3 = \\angle E + \\angle F$。<br>因為任意三角形的一組外角和為 $360^\\circ$，所以 $\\angle A + \\angle B + \\angle C + \\angle D + \\angle E + \\angle F = \\angle 1 + \\angle 2 + \\angle 3 = 360^\\circ$。故選 (C)。',
      m18SupSvg(190, 135,
        m18SP('M75,15 L105,15 L55,80 Z M35,55 L155,75 L125,115 Z M65,65 L50,105 L95,90 Z'),
        [[68,14,'A'],[112,14,'B'],[163,76,'C'],[128,126,'D'],[42,110,'E'],[27,54,'F'],[68,46,'1'],[115,76,'2'],[64,84,'3']])
    ),
    Q(
      '如圖，在 $\\triangle ABD$ 與 $\\triangle BCD$ 中，$\\overline{AB} = 21$，$\\overline{AD} = 19$，$\\overline{CD} = 22$，$\\overline{BC} = 27$，$\\overline{BD} = x$，試求 $x$ 的範圍為何？',
      ['$2 < x < 49$', '$5 < x < 40$', '$2 < x < 40$', '$5 < x < 49$'],
      1,
      '在 $\\triangle ABD$ 中，$|21 - 19| < x < 21 + 19 \\Rightarrow 2 < x < 40$；<br>在 $\\triangle BCD$ 中，$|22 - 27| < x < 22 + 27 \\Rightarrow 5 < x < 49$。<br>取兩者交集（大大取大、小小取小），得 $5 < x < 40$。故選 (B)。',
      m18SupSvg(200, 110,
        m18SP('M25,55 L95,18 L175,55 L105,92 Z M95,18 L105,92'),
        [[16,58,'A'],[95,13,'B'],[184,58,'C'],[105,105,'D'],[56,32,'21'],[56,82,'19'],[138,32,'27'],[142,82,'22']])
    ),
    Q(
      '如圖，連接四邊形 $ABCD$ 的對角線 $\\overline{BD}$，若 $\\angle ADB = \\angle CDB = 60^\\circ$，$\\angle DAB = 70^\\circ$，$\\angle DBC = 65^\\circ$，則四邊長 $a, b, c, d$（分別為 $\\overline{AD}, \\overline{AB}, \\overline{BC}, \\overline{CD}$）的大小關係為何？',
      ['$d > c > b > a$', '$c > d > b > a$', '$d > c > a > b$', '$b > a > d > c$'],
      0,
      '在 $\\triangle ABD$ 中，$\\angle DBA = 180^\\circ - 60^\\circ - 70^\\circ = 50^\\circ$，由大角對大邊得 $\\overline{BD} > b > a$。<br>在 $\\triangle BDC$ 中，$\\angle DCB = 180^\\circ - 60^\\circ - 65^\\circ = 55^\\circ$，由大角對大邊得 $d > c > \\overline{BD}$。<br>串接兩式可得 $d > c > \\overline{BD} > b > a$。故選 (A)。',
      m18SupSvg(200, 115,
        m18SP('M45,25 L165,20 L135,95 L25,95 Z M45,25 L135,95'),
        [[18,98,'A'],[142,98,'B'],[173,20,'C'],[38,22,'D'],[27,60,'a'],[80,107,'b'],[158,62,'c'],[105,16,'d'],[42,88,'70°'],[53,50,'60°'],[72,36,'60°'],[133,76,'65°']])
    ),
    Q(
      '等腰三角形的三邊長都是整數，周長為 $15$，則此種等腰三角形共有幾個？',
      ['$2$ 個', '$3$ 個', '$4$ 個', '$5$ 個'],
      2,
      '設腰長為 $a$、底邊為 $b$，則 $2a + b = 15$。由兩邊之和大於第三邊知 $2a > b$，故 $2a > 7.5 \\Rightarrow a \\ge 4$。<br>列舉所有整數解 $(a, a, b)$：$(4, 4, 7)$、$(5, 5, 5)$、$(6, 6, 3)$、$(7, 7, 1)$，共 $4$ 個。故選 (C)。'
    ),
    Q(
      '如圖，$\\overline{AD}$ 為 $\\angle BAC$ 的角平分線，若 $\\overline{AB} > \\overline{AC}$，則 $\\overline{BD}$ 與 $\\overline{CD}$ 的大小關係為何？',
      ['$\\overline{BD} < \\overline{CD}$', '$\\overline{BD} = \\overline{CD}$', '$\\overline{BD} > \\overline{CD}$', '$\\overline{BD} \\le \\overline{CD}$'],
      2,
      '因為 $\\overline{AD}$ 為 $\\angle BAC$ 的角平分線，所以 $D$ 點到 $\\overline{AB}$ 與 $\\overline{AC}$ 的距離（高 $h$）相等。<br>又 $\\overline{AB} > \\overline{AC}$，故 $\\triangle ABD$ 面積（$\\frac{1}{2}\\overline{AB}\\cdot h$）$>$ $\\triangle ACD$ 面積（$\\frac{1}{2}\\overline{AC}\\cdot h$）。<br>由於 $\\triangle ABD$ 與 $\\triangle ACD$ 同高，面積比等於底邊比，因此 $\\overline{BD} > \\overline{CD}$。故選 (C)。',
      m18SupSvg(200, 120,
        m18SP('M90,15 L25,105 L175,105 Z M90,15 L110,105'),
        [[90,11,'A'],[16,108,'B'],[184,108,'C'],[110,118,'D']])
    ),
    Q(
      '如圖，若小華由 $S$ 點出發，只准前進不准後退，依照 $S \\to B \\to C \\to A \\to P$ 的順序走到 $P$ 點（$\\angle ABC = 50^\\circ, \\angle BAC = 70^\\circ$），小華共轉了幾度？',
      ['$125^\\circ$', '$150^\\circ$', '$250^\\circ$', '$280^\\circ$'],
      3,
      '小華每次轉彎的角度皆為「前進方向的偏轉角（外角）」：<br>在 $B$ 點轉了 $50^\\circ$（對頂角）；在 $C$ 點轉了 $180^\\circ - (180^\\circ - 50^\\circ - 70^\\circ) = 120^\\circ$；在 $A$ 點轉了 $180^\\circ - 70^\\circ = 110^\\circ$。<br>總轉角 $= 50^\\circ + 120^\\circ + 110^\\circ = 280^\\circ$。故選 (D)。',
      m18SupSvg(190, 125,
        m18SP('M35,112 L115,20 L165,100 L46,100'),
        [[115,15,'A'],[38,100,'B'],[173,103,'C'],[28,118,'S'],[88,45,'P'],[62,96,'50°'],[113,38,'70°']])
    ),
    Q(
      '如圖為兩正方形 $ABCD$、$EFGH$ 與正三角形 $IJK$ 的位置圖，其中 $D$、$E$、$J$ 三點分別在 $\\overline{IJ}$、$\\overline{CD}$、$\\overline{EH}$ 上。若 $\\angle CEF = 55^\\circ$，則 $\\angle IDA$ 與 $\\angle KJH$ 的角度和為何？（95 基測二）',
      ['$55^\\circ$', '$60^\\circ$', '$65^\\circ$', '$70^\\circ$'],
      2,
      '在直角 $\\triangle ECF$ 中，$\\angle CEF = 55^\\circ$，故 $\\angle EFC = 35^\\circ$，進而得 $\\angle DEH = 180^\\circ - 90^\\circ - 55^\\circ = 35^\\circ$。<br>在 $\\triangle DEJ$ 中，$\\angle EDJ + \\angle EJD = 180^\\circ - 35^\\circ = 145^\\circ$。<br>利用平角 $180^\\circ$ 可得：$\\angle IDA + \\angle KJH = (180^\\circ - 90^\\circ - \\angle EDJ) + (180^\\circ - 60^\\circ - \\angle EJD) = 210^\\circ - 145^\\circ = 65^\\circ$。故選 (C)。',
      m18SupSvg(200, 155,
        m18SP('M30,65 L95,65 L95,130 L30,130 Z M95,105 L145,135 L175,85 L125,55 Z M65,45 L135,20 L115,95 Z'),
        [[22,65,'A'],[22,135,'B'],[95,143,'C'],[103,62,'D'],[86,105,'E'],[148,147,'F'],[183,85,'G'],[125,49,'H'],[57,45,'I'],[142,18,'K'],[124,98,'J'],[104,116,'55°']]),
      '歷屆基測題'
    ),
    Q(
      '若 $\\triangle ABC$ 中，$\\angle B$ 為鈍角，且 $\\overline{AB} = 8$，$\\overline{BC} = 6$，則下列何者可能為 $\\overline{AC}$ 之長度？（96 基測一）',
      ['$5$', '$8$', '$11$', '$14$'],
      2,
      '若 $\\angle B = 90^\\circ$，則 $\\overline{AC} = \\sqrt{8^2 + 6^2} = 10$；因為 $\\angle B$ 為鈍角（$> 90^\\circ$），所以 $\\overline{AC} > 10$。<br>又由三角形兩邊之和大於第三邊知 $\\overline{AC} < 8 + 6 = 14$。<br>綜合得 $10 < \\overline{AC} < 14$，選項中僅 $11$ 符合。故選 (C)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '如圖，長方形 $ABCD$ 中，$E$ 點在 $\\overline{BC}$ 上，且 $\\overline{AE}$ 平分 $\\angle BAC$。若 $\\overline{BE} = 4$，$\\overline{AC} = 15$，則 $\\triangle AEC$ 面積為何？（96 基測一）',
      ['$15$', '$30$', '$45$', '$60$'],
      1,
      '因為 $\\overline{AE}$ 為 $\\angle BAC$ 的角平分線，根據角平分線性質，$E$ 點到 $\\overline{AC}$ 的距離等於 $E$ 點到 $\\overline{AB}$ 的距離（即 $\\overline{BE} = 4$）。<br>因此 $\\triangle AEC$ 以 $\\overline{AC} = 15$ 為底時，高為 $4$，面積 $= \\frac{1}{2} \\times 15 \\times 4 = 30$。故選 (B)。',
      m18SupSvg(185, 115,
        m18SP('M30,20 L155,20 L155,95 L30,95 Z M30,20 L155,95 M30,20 L75,95'),
        [[22,18,'A'],[22,105,'B'],[163,105,'C'],[163,18,'D'],[75,108,'E']]),
      '歷屆基測題'
    ),
    Q(
      '如圖，四邊形 $ABCD$ 與 $AEFG$ 皆為正方形，$\\overline{DG}$ 交 $\\overline{EF}$ 於 $P$，已知 $\\angle AEB = 75^\\circ$，求 $\\angle DPE =$？',
      ['$105^\\circ$', '$95^\\circ$', '$75^\\circ$', '$65^\\circ$'],
      2,
      '在 $\\triangle ABE$ 與 $\\triangle ADG$ 中，$\\overline{AB} = \\overline{AD}$、$\\overline{AE} = \\overline{AG}$，且 $\\angle BAE = 90^\\circ - \\angle DAE = \\angle DAG$，故 $\\triangle ABE \\cong \\triangle ADG$（SAS）。<br>因此 $\\angle AGD = \\angle AEB = 75^\\circ$。在直角 $\\triangle FGP$ 中，$\\angle FGP = 90^\\circ - 75^\\circ = 15^\\circ$，故對頂角 $\\angle DPE = \\angle FPG = 180^\\circ - 90^\\circ - 15^\\circ = 75^\\circ$。故選 (C)。',
      m18SupSvg(180, 145,
        m18SP('M35,55 L95,55 L95,115 L35,115 Z M95,115 L60,65 L110,30 L145,80 Z M95,55 L145,80 M35,115 L60,65'),
        [[95,128,'A'],[26,118,'B'],[26,55,'C'],[95,48,'D'],[52,65,'E'],[112,24,'F'],[154,82,'G'],[114,57,'P']])
    )
  ];

  window.MATH_SUP.math18 = { tips, questions };
})();
