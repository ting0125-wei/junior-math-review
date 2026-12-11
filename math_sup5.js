/* Unit 5 一元一次不等式・外掛補充包（math_sup5.js）
 * 來源對照：參考書《KO基測數學總複習》第 8 單元〈一元一次不等式〉
 * 處理說明：
 *  1. 完整萃取本單元所有「解題小偏方 / 小叮嚀」共 4 則。
 *  2. 同步評量 1～3、實力評量、歷屆基測題、基測趨勢題已與 math_unit5.js 逐題比對，
 *     剔除重複題目後，保留 10 題不重複精選題（並為數線圖示與幾何剪裁題補繪 SVG 圖形）。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const NL = (marks, segs) => {
    let s = '<svg viewBox="0 0 260 46" width="260" style="max-width:100%" fill="currentColor">' +
      '<line x1="8" y1="18" x2="248" y2="18" stroke="currentColor"/><path d="M256 18l-10-5v10z"/>';
    (segs || []).forEach(g => {
      s += `<line x1="${g[0]}" y1="18" x2="${g[1]}" y2="18" stroke="currentColor" stroke-width="4"/>`;
    });
    marks.forEach(m => {
      s += `<line x1="${m[0]}" y1="12" x2="${m[0]}" y2="24" stroke="currentColor"/>`;
      if (m[2] === true) s += `<circle cx="${m[0]}" cy="18" r="5"/>`;
      if (m[2] === false) s += `<circle cx="${m[0]}" cy="18" r="5" class="fill-white dark:fill-slate-800" stroke="currentColor" stroke-width="2"/>`;
      s += `<text x="${m[0]}" y="40" font-size="12" text-anchor="middle">${m[1]}</text>`;
    });
    return s + '</svg>';
  };

  // 實力評量第 15 題幾何三角形附圖
  const triAreaSvg = '<svg viewBox="0 0 250 120" width="250" style="max-width:100%" fill="none" stroke="currentColor" font-size="12">' +
    '<polygon points="30,95 210,95 95,20" stroke-width="1.5"/>' +
    '<polygon points="30,95 210,95 145,53" fill="currentColor" fill-opacity="0.2" stroke-width="1.5"/>' +
    '<line x1="30" y1="20" x2="210" y2="20" stroke-dasharray="4"/>' +
    '<line x1="30" y1="20" x2="30" y2="95" stroke-dasharray="4"/>' +
    '<line x1="145" y1="53" x2="145" y2="95" stroke-dasharray="3"/>' +
    '<path d="M145 87h8v8"/>' +
    '<text x="20" y="62" fill="currentColor" stroke="none" text-anchor="middle">7</text>' +
    '<text x="56" y="54" fill="currentColor" stroke="none" text-anchor="middle">12</text>' +
    '<text x="160" y="50" fill="currentColor" stroke="none" text-anchor="middle">13</text>' +
    '<text x="120" y="112" fill="currentColor" stroke="none" text-anchor="middle">10</text>' +
    '<text x="137" y="80" fill="currentColor" stroke="none" text-anchor="middle">h</text>' +
    '</svg>';

  // 歷屆基測題第 2 題數線選項圖
  const base2Svg = '<div>題幹圖示（$x - 1 \\lt 0$）：' + NL([[80, '0', null], [130, '1', false]], [[8, 125]]) + '</div>' +
    '<div class="mt-2">(A)' + NL([[60, '0', null], [130, '3', false]], [[135, 245]]) + '</div>' +
    '<div>(B)' + NL([[60, '0', null], [180, '12', false]], [[8, 175]]) + '</div>' +
    '<div>(C)' + NL([[60, '0', null], [130, '3', true]], [[130, 245]]) + '</div>' +
    '<div>(D)' + NL([[60, '0', null], [180, '12', false]], [[185, 245]]) + '</div>';

  // 基測趨勢題第 2 題數線選項圖
  const trend2Svg = '<div>(A)' + NL([[60, '0', null], [150, '5', true]], [[150, 245]]) + '</div>' +
    '<div>(B)' + NL([[80, '-5', true], [170, '0', null]], [[80, 245]]) + '</div>' +
    '<div>(C)' + NL([[60, '0', null], [150, '5', false]], [[155, 245]]) + '</div>' +
    '<div>(D)' + NL([[80, '-5', false], [170, '0', null]], [[8, 75]]) + '</div>';

  const tips = [
    '<b>移項與乘除負數規則：</b>單純將項從不等號一側移到另一側（移項）時<b>不需變向</b>；但只要將不等式兩邊同時乘以或除以一個<b>負數</b>（包含未知數係數為負數而將其除過去時），不等號的方向<b>必須立刻變向</b>（$\\gt$ 變 $\\lt$，$\\ge$ 變 $\\le$）。',
    '<b>幾何隱藏上限條件：</b>在圖形面積與邊長的不等式應用題中（例如在高度為 $7$ 的三角形內部剪出高為 $h$ 的小三角形），除了列出面積不等式（如 $\\frac{10h}{2}\\ge 15 \\Rightarrow h\\ge 3$）外，千萬別漏掉圖形本身的<b>物理上限與正數條件</b>（$0 \\lt h \\le 7$）。',
    '<b>選舉篤定當選票數公式：</b>已知有效票總數為 $x$ 票，要選出 $n$ 位當選人。假設 $n$ 位當選人中最低票數為 $a$，則這 $n$ 位當選人的總得票數至少為 $na$，落選人的總得票數至多為 $(x - na)$。要確保自己不被任何落選人追過，必須滿足 $a \\gt x - na$，即 <b>$a \\gt \\frac{x}{n+1}$</b>，因此篤定當選至少需要 <b>$\\lfloor\\frac{x}{n+1}\\rfloor + 1$</b> 票。',
    '<b>帶分數不等式整數解速判：</b>遇到像 $x + \\frac{120}{119} + \\frac{1000}{999} \\le 0$ 這類大數字分數時，不必硬算通分，直接拆成帶分數 $x + 1\\frac{1}{119} + 1\\frac{1}{999} \\le 0 \\Rightarrow x + 2 + (\\text{正小數}) \\le 0$，即可一眼看出 $x$ 必須小於 $-2$，最大整數解為 $-3$。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup5-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '若 $-3 \\lt x \\lt 5$，則 $|x+4| - |x-6| - |2x+7| = ?$',
      ['$2x - 3$', '$3x - 2$', '$9$', '$-9$'],
      3,
      '因為 $-3 \\lt x \\lt 5$，判斷各絕對值內的正負：<br>$x+4 \\gt 0$，$x-6 \\lt 0$，$2x+7 \\gt 0$。<br>去絕對值：$(x+4) - (6-x) - (2x+7) = x + 4 - 6 + x - 2x - 7 = -9$，選 (D)。'
    ),
    Q(
      '下列何者是不等式 $-8.5 \\lt 2.5x + 3.5$ 的解？',
      ['$x \\lt -4.8$', '$x = -4.8$', '$x \\lt -6$', '$x = -2$'],
      3,
      '移項得 $-8.5 - 3.5 \\lt 2.5x \\Rightarrow -12 \\lt 2.5x \\Rightarrow x \\gt -12\\div 2.5 = -4.8$。四個選項中只有 $x = -2$ 大於 $-4.8$，選 (D)。'
    ),
    Q(
      '由原三角形的兩頂點沿虛線剪兩刀，可得一斜線三角形（如圖）。若此斜線三角形的高為 $h$ 公分，且其面積不小於 $15$ 平方公分，求 $h$ 的範圍為何？',
      ['$h \\ge 3$', '$h \\ge 7$', '$3 \\lt h \\le 7$', '$3 \\le h \\le 7$'],
      3,
      '斜線三角形底為 $10$、高為 $h$，面積不小於 $15$：$\\frac{10\\times h}{2} \\ge 15 \\Rightarrow 5h \\ge 15 \\Rightarrow h \\ge 3$。又因為斜線三角形在原三角形內部，其高 $h$ 不能超過原三角形的高 $7$，故 $3 \\le h \\le 7$，選 (D)。',
      triAreaSvg
    ),
    Q(
      '不等式 $ax - 4 \\gt x + 16$ 的解為 $x \\lt -5$，則 $a = ?$',
      ['$-3$', '$-1$', '$1$', '$3$'],
      0,
      '移項整理得 $(a - 1)x \\gt 20$。因為解的不等號變向為 $x \\lt -5$，可知 $a - 1 \\lt 0$ 且 $\\frac{20}{a-1} = -5 \\Rightarrow a - 1 = -4 \\Rightarrow a = -3$，選 (A)。'
    ),
    Q(
      '不等式 $\\frac{3x-5}{5} - \\frac{7x-13}{6} \\gt 3 - \\frac{x+3}{2}$ 的圖形為下列何者？',
      ['圖 (A)', '圖 (B)', '圖 (C)', '圖 (D)'],
      3,
      '不等式兩邊同乘 $30$：$6(3x-5) - 5(7x-13) \\gt 90 - 15(x+3) \\Rightarrow 18x - 30 - 35x + 65 \\gt 90 - 15x - 45 \\Rightarrow -17x + 35 \\gt 45 - 15x \\Rightarrow -2x \\gt 10 \\Rightarrow x \\lt -5$（$-5$ 為空心圓向左畫），對應圖 (D)，選 (D)。',
      trend2Svg
    ),
    Q(
      '若 $x$ 為整數，且滿足不等式 $3x - 7 \\gt 3 - x$，則 $2x + 5$ 之值可能為下列哪一個數？（98 基測二）',
      ['$9$', '$10$', '$12$', '$13$'],
      3,
      '解不等式：$3x - 7 \\gt 3 - x \\Rightarrow 4x \\gt 10 \\Rightarrow x \\gt 2.5$。因為 $x$ 為整數，所以 $x \\ge 3$，則 $2x + 5 \\ge 2(3)+5 = 11$，且 $2x+5$ 必為奇數（或代回驗證：當 $2x+5=12$ 時 $x=3.5$ 非整數；當 $2x+5=13$ 時 $x=4$ 為整數），故選 (D)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '如圖表示數線上不等式 $x - 1 \\lt 0$ 解的範圍，則下列選項中，何者可表示數線上不等式 $3x + 15 \\gt 5x - 9$ 解的範圍？（98 基測一）',
      ['圖 (A)', '圖 (B)', '圖 (C)', '圖 (D)'],
      1,
      '解不等式：$3x + 15 \\gt 5x - 9 \\Rightarrow 24 \\gt 2x \\Rightarrow x \\lt 12$（$12$ 為空心圓向左畫），對應圖 (B)，選 (B)。',
      base2Svg,
      '歷屆基測題'
    ),
    Q(
      '有一益智遊戲分二階段進行，其中第二階段共有 $25$ 題，答對一題得 $3$ 分，答錯一題扣 $2$ 分，不作答得 $0$ 分。若小明已在第一階段得 $50$ 分，且第二階段答對了 $20$ 題，則下列哪一個分數可能是小明在此益智遊戲中所得的總分？（98 基測一）',
      ['$103$', '$106$', '$109$', '$112$'],
      1,
      '第二階段共 $25$ 題，答對 $20$ 題得 $60$ 分，剩餘 $5$ 題中設答錯 $x$ 題（$0 \\le x \\le 5$ 皆為整數），則總分為 $50 + 60 - 2x = 110 - 2x$。因為 $2x$ 為偶數，$110 - 2x$ 必為介於 $100$ 到 $110$ 之間的偶數，只有 $106$ 符合（此時 $x=2$），選 (B)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '解一元一次不等式 $2 - \\frac{2x-3}{5} \\lt \\frac{x+3}{10}$，得其解的範圍為何？（97 基測二）',
      ['$x \\gt \\frac{23}{5}$', '$x \\lt \\frac{23}{5}$', '$x \\gt 10$', '$x \\lt 10$'],
      0,
      '不等式兩邊同乘 $10$：$20 - 2(2x - 3) \\lt x + 3 \\Rightarrow 20 - 4x + 6 \\lt x + 3 \\Rightarrow 23 \\lt 5x \\Rightarrow x \\gt \\frac{23}{5}$，選 (A)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '解不等式 $\\frac{2}{3}x + 1 \\le \\frac{2}{9}x + \\frac{1}{3}$，得其解的範圍為何？（97 基測一）',
      ['$x \\ge \\frac{3}{2}$', '$x \\ge \\frac{2}{3}$', '$x \\le -\\frac{3}{2}$', '$x \\le -\\frac{2}{3}$'],
      2,
      '移項得 $\\frac{2}{3}x - \\frac{2}{9}x \\le \\frac{1}{3} - 1 \\Rightarrow \\frac{4}{9}x \\le -\\frac{2}{3} \\Rightarrow x \\le -\\frac{2}{3}\\times\\frac{9}{4} = -\\frac{3}{2}$，選 (C)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '某段隧道全長 $9$ 公里，有一輛汽車以每小時 $60$ 公里到 $80$ 公里之間的速率通過該隧道。下列何者可能是該車通過隧道所用的時間？（97 基測一）',
      ['$6$ 分鐘', '$8$ 分鐘', '$10$ 分鐘', '$12$ 分鐘'],
      1,
      '設通過時間為 $t$ 分鐘（即 $\\frac{t}{60}$ 小時）。最快速率 $80\\text{ km/h}$ 需 $\\frac{9}{80}\\times 60 = 6.75$ 分鐘；最慢速率 $60\\text{ km/h}$ 需 $\\frac{9}{60}\\times 60 = 9$ 分鐘。故 $6.75 \\le t \\le 9$，選項中只有 $8$ 分鐘符合，選 (B)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '$x = -1$ <b>不是</b>下列哪一個不等式的解？（96 基測一）',
      ['$2x + 1 \\le -3$', '$2x - 1 \\ge -3$', '$-2x + 1 \\ge 3$', '$-2x - 1 \\le 3$'],
      0,
      '將 $x = -1$ 代入各選項：<br>(A) $2(-1) + 1 = -1 \\le -3$（不成立）；<br>(B) $-3 \\ge -3$（成立）；<br>(C) $3 \\ge 3$（成立）；<br>(D) $1 \\le 3$（成立）。故選 (A)。',
      '',
      '歷屆基測題'
    )
  ];

  window.MATH_SUP.math5 = { tips, questions };
})();
