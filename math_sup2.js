/* Unit 2 數線與絕對值・外掛補充包（math_sup2.js）
 * 來源對照：參考書《KO基測數學總複習》第 1 單元〈整數的四則運算與科學記號〉能力一（數線與絕對值部分）
 * 處理說明：
 *  1. 完整萃取數線、比較大小與絕對值相關「解題小偏方 / 小叮嚀」共 4 則。
 *  2. 同步評量 1、實力評量、歷屆基測題、基測趨勢題已與 math_unit2.js 逐題比對，
 *     剔除重複題目後，保留 8 題不重複精選題（並為數線題補繪 SVG 圖形）。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const line = (min, max, pts, step) => {
    const X = v => 20 + (v - min) / (max - min) * 320;
    let s = '<svg viewBox="0 0 370 70" class="w-full max-w-md" fill="currentColor" stroke="currentColor" font-size="11" text-anchor="middle">';
    s += '<line x1="8" y1="35" x2="358" y2="35"/><path d="M366 35l-9-4v8z"/>';
    for (let v = min; v <= max; v += (step || 1)) {
      s += `<line x1="${X(v)}" y1="31" x2="${X(v)}" y2="39"/><text stroke="none" x="${X(v)}" y="54">${v}</text>`;
    }
    (pts || []).forEach(p => {
      s += `<circle cx="${X(p[0])}" cy="35" r="4"/><text stroke="none" x="${X(p[0])}" y="22">${p[1]}</text>`;
    });
    return s + '</svg>';
  };

  // 基測趨勢題第 14 題數線附圖
  const lineQ14 = line(-2, 3, [[-5 / 3, 'A'], [8 / 3, 'B']], 1);

  // 歷屆基測題第 5 題數線示意圖
  const lineBase5 = '<svg viewBox="0 0 340 65" class="w-full max-w-md" fill="currentColor" stroke="currentColor" font-size="12" text-anchor="middle">' +
    '<line x1="15" y1="32" x2="315" y2="32"/><path d="M324 32l-9-4v8z"/>' +
    '<circle cx="50" cy="32" r="4"/><text stroke="none" x="50" y="20">P</text><text stroke="none" x="50" y="50">p</text>' +
    '<circle cx="120" cy="32" r="4"/><text stroke="none" x="120" y="20">Q</text><text stroke="none" x="120" y="50">q</text>' +
    '<circle cx="240" cy="32" r="4"/><text stroke="none" x="240" y="20">R</text><text stroke="none" x="240" y="50">r</text>' +
    '<circle cx="285" cy="32" r="4"/><text stroke="none" x="285" y="20">S</text><text stroke="none" x="285" y="50">s</text>' +
    '</svg>';

  const tips = [
    '<b>遞移律陷阱：</b>若 $A\\gt C$ 且 $B\\gt C$，因為 $A$、$B$ 只知同時大於 $C$，<b>無法比較出 $A$、$B$ 兩數的大小</b>（必須透過反推，例如 $a+3=b+11=c-5=k$ 時，才可改寫為 $a=k-3,\\ b=k-11,\\ c=k+5$ 來比較）。',
    '<b>絕對值雙重不等式：</b>看到 $-4 \\lt |a| \\lt 4$ 這類寫法時，因為任何數的絕對值必大於或等於 $0$（$|a|\\ge 0$），所以條件其實等價於 $0 \\le |a| \\lt 4$，整數解包含 $0$ 以及 $\\pm1, \\pm2, \\pm3$。',
    '<b>兩非負數和為定值：</b>若 $|a|+|b|=k$（$k\\ge 0$），因為 $|a|\\ge 0$ 且 $|b|\\ge 0$，所以 $|a|$ 與 $|b|$ 都不可能超過 $k$，即 $-k \\le a \\le k$ 且 $-k \\le b \\le k$。',
    '<b>異號兩數相加判絕對值大小：</b>若甲數 $\\lt 0$、乙數 $\\gt 0$，且 $\\text{甲數}+\\text{乙數}\\gt 0$，表示正數的「力量」較大，即 $|\\text{甲數}| \\lt |\\text{乙數}|$。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup2-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '若 $a+3 = b+11 = c-5$，則 $a$、$b$、$c$ 三數的大小關係為何？',
      ['$b \\lt a \\lt c$', '$c \\lt a \\lt b$', '$a \\lt b \\lt c$', '$b \\lt c \\lt a$'],
      0,
      '設 $a+3 = b+11 = c-5 = k$，則 $a = k-3$，$b = k-11$，$c = k+5$。因為 $-11 \\lt -3 \\lt +5$，所以 $b \\lt a \\lt c$，選 (A)。'
    ),
    Q(
      '已知 $A$、$B$、$C$ 三實數，且 $|A-0.5| + |B+2| + |C+1.5| = 0$，試求 $A+B+C = ?$',
      ['$-4$', '$-3$', '$4$', '$3$'],
      1,
      '三個絕對值皆大於或等於 $0$，相加為 $0$ 則每一項都必須為 $0$：$A=0.5$、$B=-2$、$C=-1.5$。因此 $A+B+C = 0.5 + (-2) + (-1.5) = -3$，選 (B)。'
    ),
    Q(
      '數線上有 $A$、$B$、$C$、$D$、$E$ 五點，坐標分別為 $-1\\frac{1}{3}$、$-3$、$0$、$2$、$0.5$，則哪兩點間的距離最長？',
      ['$\\overline{AB}$', '$\\overline{BD}$', '$\\overline{CD}$', '$\\overline{CE}$'],
      1,
      '最左邊的點為 $B(-3)$，最右邊的點為 $D(2)$，兩端點距離最長：$\\overline{BD} = |2 - (-3)| = 5$，選 (B)。'
    ),
    Q(
      '如下圖，數線上 $A$、$B$ 兩點的距離為何？',
      ['$4$', '$\\frac{11}{3}$', '$\\frac{13}{3}$', '$\\frac{14}{3}$'],
      2,
      '由圖可知 $-2$ 到 $-1$ 分成 $3$ 等分，$A$ 點坐標為 $-1\\frac{2}{3}$；$2$ 到 $3$ 分成 $3$ 等分，$B$ 點坐標為 $2\\frac{2}{3}$。兩點距離 $\\overline{AB} = \\left|2\\frac{2}{3} - \\left(-1\\frac{2}{3}\\right)\\right| = 4\\frac{1}{3} = \\frac{13}{3}$，選 (C)。',
      lineQ14
    ),
    Q(
      '若甲數 $\\lt 0$，乙數 $\\gt 0$，且 $\\text{甲數} + \\text{乙數} \\gt 0$，則下列何者正確？',
      ['$|\\text{甲數}| \\gt |\\text{乙數}|$', '$|\\text{甲數}| \\lt |\\text{乙數}|$', '$|\\text{甲數}| = |\\text{乙數}|$', '不能確定'],
      1,
      '甲、乙為異號數，相加後結果大於 $0$（為正數），代表正數的絕對值大於負數的絕對值，即 $|\\text{甲數}| \\lt |\\text{乙數}|$，選 (B)。'
    ),
    Q(
      '已知數線上代表四數 $a$、$b$、$a+b$、$a-b$ 的點分別為 $A$、$B$、$C$、$D$。若 $|b| \\gt |a| \\gt 0$，則此四點的關係，下列敘述何者正確？（97 基測二）',
      [
        '$A$ 到 $B$ 的距離與 $C$ 到 $D$ 的距離相等',
        '$A$ 到 $C$ 的距離與 $B$ 到 $D$ 的距離相等',
        '$B$ 到 $C$ 的距離與 $B$ 到原點的距離相等',
        '$A$ 到 $B$ 的距離與 $D$ 到原點的距離相等'
      ],
      3,
      '逐一計算距離：<br>(A) $\\overline{AB}=|a-b|$，$\\overline{CD}=|(a+b)-(a-b)|=|2b|$，不相等；<br>(B) $\\overline{AC}=|(a+b)-a|=|b|$，$\\overline{BD}=|(a-b)-b|=|a-2b|$，不相等；<br>(C) $\\overline{BC}=|(a+b)-b|=|a|$，$B$ 到原點距離 $=|b|$，不相等；<br>(D) $\\overline{AB}=|a-b|$，$D$ 到原點距離 $=|(a-b)-0|=|a-b|$，兩者相等，選 (D)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '小嘉全班在操場上圍坐成一圈。若以班長為第 $1$ 人，依順時針方向算人數，小嘉是第 $17$ 人；若以班長為第 $1$ 人，依逆時針方向算人數，小嘉是第 $21$ 人。求小嘉班上共有多少人？（97 基測一）',
      ['$36$', '$37$', '$38$', '$39$'],
      0,
      '順時針數到小嘉有 $17$ 人，逆時針數到小嘉有 $21$ 人，其中「班長」與「小嘉」兩人都被重複算了 $2$ 次，因此全班共有 $17 + 21 - 2 = 36$ 人，選 (A)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '如圖表示數線上四個點的位置關係，且它們表示的數分別為 $p$、$q$、$r$、$s$。若 $|p-r|=10$，$|p-s|=12$，$|q-s|=9$，則 $|q-r|=?$（97 基測一）',
      ['$7$', '$9$', '$11$', '$13$'],
      0,
      '由圖可知 $\\overline{PR}=|p-r|=10$，$\\overline{PS}=|p-s|=12$，故 $\\overline{RS} = \\overline{PS} - \\overline{PR} = 12 - 10 = 2$。<br>又 $\\overline{QS}=|q-s|=9$，所以 $|q-r| = \\overline{QR} = \\overline{QS} - \\overline{RS} = 9 - 2 = 7$，選 (A)。',
      lineBase5,
      '歷屆基測題'
    )
  ];

  window.MATH_SUP.math2 = { tips, questions };
})();
