/* Unit 7 直角座標與二元一次方程式圖形・外掛補充包（math_sup7.js）
 * 來源對照：參考書《KO基測數學總複習》第 6 單元〈二元一次方程式的圖形〉
 * 處理說明：
 *  1. 完整萃取本單元所有「小叮嚀 / 解題速判技巧」共 5 則。
 *  2. 同步評量 1～3、實力評量、歷屆基測題、基測趨勢題已與 math_unit7.js 逐題比對，
 *     剔除重複題目後，保留 15 題不重複精選題（並為直線與象限圖形題補繪 SVG 圖形）。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const SV = (inner, w, h) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="max-width:100%">${inner}</svg>`;
  const MINI = (lines, ox = 55, oy = 55, extra = '') => {
    let s = `<g stroke="currentColor" fill="currentColor"><line x1="5" y1="${oy}" x2="105" y2="${oy}"/><line x1="${ox}" y1="105" x2="${ox}" y2="5"/></g><g font-size="10" fill="currentColor"><text x="104" y="${oy + 11}">x</text><text x="${ox + 4}" y="12">y</text></g>`;
    (lines || []).forEach(l => {
      s += `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#2563eb" stroke-width="2"/>`;
    });
    return s + extra;
  };
  const FOUR = items => {
    let s = '';
    items.forEach((it, i) => {
      s += `<g transform="translate(${i * 120 + 5},20)">${it}<text x="45" y="-6" font-size="12" fill="currentColor">(${'ABCD'.charAt(i)})</text></g>`;
    });
    return SV(s, 490, 140);
  };

  // 同步評量 3 第 2 題梯形面積附圖
  const trapAdcoSvg = SV(
    '<line x1="15" y1="45" x2="175" y2="45" stroke="currentColor"/>' +
    '<line x1="125" y1="15" x2="125" y2="145" stroke="currentColor"/>' +
    '<polygon points="45,45 125,45 125,85 75,85" fill="#cbd5e1" fill-opacity="0.6"/>' +
    '<line x1="25" y1="18" x2="150" y2="120" stroke="#2563eb" stroke-width="2"/>' +
    '<line x1="75" y1="85" x2="125" y2="85" stroke="currentColor" stroke-width="1.5"/>' +
    '<path d="M118 85v-7h7" fill="none" stroke="currentColor"/>' +
    '<g font-size="12" fill="currentColor">' +
    '<text x="35" y="38">A</text><text x="130" y="38">O</text>' +
    '<text x="60" y="92">D</text><text x="130" y="90">C</text>' +
    '<text x="130" y="122">B</text><text x="178" y="49">x</text><text x="129" y="16">y</text>' +
    '</g>',
    200, 150
  );

  // 實力評量第 10 題四條直線交點附圖
  const fourLinesSvg = SV(
    '<line x1="15" y1="80" x2="185" y2="80" stroke="currentColor"/>' +
    '<line x1="100" y1="15" x2="100" y2="145" stroke="currentColor"/>' +
    '<line x1="35" y1="20" x2="145" y2="130" stroke="#2563eb" stroke-width="1.8"/>' +
    '<line x1="55" y1="125" x2="165" y2="15" stroke="#16a34a" stroke-width="1.8"/>' +
    '<line x1="55" y1="35" x2="165" y2="145" stroke="#dc2626" stroke-width="1.8"/>' +
    '<line x1="35" y1="145" x2="145" y2="35" stroke="#d97706" stroke-width="1.8"/>' +
    '<g font-size="11" fill="currentColor">' +
    '<text x="105" y="42">(0,1)</text><text x="32" y="75">(−1,0)</text>' +
    '<text x="136" y="94">(1,0)</text><text x="66" y="124">(0,−1)</text>' +
    '<text x="148" y="132" fill="#2563eb">L₁</text>' +
    '<text x="168" y="22" fill="#16a34a">L₂</text>' +
    '<text x="168" y="146" fill="#dc2626">L₃</text>' +
    '<text x="112" y="144" fill="#d97706">L₄</text>' +
    '<text x="188" y="84">x</text><text x="104" y="16">y</text>' +
    '</g>',
    210, 160
  );

  // 歷屆基測題第 3 題取球問題四個圖形
  const ballGraphSvg = FOUR([
    MINI([[25, 25, 85, 85]], 20, 90),
    MINI([[25, 85, 85, 25]], 20, 90),
    MINI([], 20, 90, '<circle cx="30" cy="40" r="2.5" fill="#2563eb"/><circle cx="42" cy="52" r="2.5" fill="#2563eb"/><circle cx="54" cy="64" r="2.5" fill="#2563eb"/><circle cx="66" cy="76" r="2.5" fill="#2563eb"/><circle cx="78" cy="88" r="2.5" fill="#2563eb"/>'),
    MINI([], 20, 90, '<circle cx="30" cy="60" r="2.5" fill="#2563eb"/><circle cx="44" cy="60" r="2.5" fill="#2563eb"/><circle cx="58" cy="60" r="2.5" fill="#2563eb"/><circle cx="72" cy="60" r="2.5" fill="#2563eb"/><circle cx="86" cy="60" r="2.5" fill="#2563eb"/>')
  ]);

  // 歷屆基測題第 4 題路徑圖
  const pathAbcdefSvg = SV(
    '<line x1="15" y1="100" x2="215" y2="100" stroke="currentColor"/>' +
    '<line x1="45" y1="15" x2="45" y2="140" stroke="currentColor"/>' +
    '<polyline points="30,120 165,120 165,30 85,30 85,75 112,75" fill="none" stroke="#2563eb" stroke-width="2"/>' +
    '<circle cx="112" cy="75" r="3" fill="#dc2626"/>' +
    '<g font-size="11" fill="currentColor">' +
    '<text x="10" y="135">A(−1,−2)</text><text x="155" y="135">B(9,−2)</text>' +
    '<text x="170" y="32">C</text><text x="72" y="32">D</text>' +
    '<text x="72" y="80">E</text><text x="116" y="72">F(終點)</text>' +
    '<text x="95" y="116">10</text><text x="170" y="78">8</text>' +
    '<text x="122" y="25">6</text><text x="73" y="56">4</text><text x="95" y="69">2</text>' +
    '<text x="218" y="104">x</text><text x="49" y="16">y</text>' +
    '</g>',
    240, 150
  );

  // 基測趨勢題第 9 題國道3號平移示意圖
  const hwy3Svg = SV(
    '<line x1="15" y1="90" x2="185" y2="90" stroke="currentColor"/>' +
    '<line x1="65" y1="15" x2="65" y2="135" stroke="currentColor"/>' +
    '<line x1="25" y1="115" x2="165" y2="25" stroke="#2563eb" stroke-width="2"/>' +
    '<circle cx="105" cy="110" r="3.5" fill="#dc2626"/>' +
    '<line x1="105" y1="110" x2="105" y2="68" stroke="#16a34a" stroke-dasharray="3"/>' +
    '<path d="M102 72l3-6 3 6" fill="none" stroke="#16a34a"/>' +
    '<g font-size="11" fill="currentColor">' +
    '<text x="112" y="114">(3,−1) 小華</text>' +
    '<text x="110" y="28" fill="#2563eb">國道3號 3y=x+a</text>' +
    '<text x="188" y="94">x</text><text x="69" y="16">y</text>' +
    '</g>',
    220, 145
  );

  const tips = [
    '<b>坐標軸上的點不屬於任何象限：</b>只要 $x$ 坐標或 $y$ 坐標為 $0$（例如 $(5,0)$ 或 $(0,13)$），該點就落在 $x$ 軸或 $y$ 軸上，<b>不屬於第一～第四任一象限</b>。',
    '<b>斜截式 $y = ax + b$ 快速看圖法則：</b><br>① <b>傾斜方向與陡峭度（看 $a$）：</b>$a \\gt 0$ 由左下向右上傾斜（$/$）；$a \\lt 0$ 由左上向右下傾斜（$\\backslash$）；$|a|$ 愈大，直線愈陡（愈靠近 $y$ 軸）。<br>② <b>與 $y$ 軸交點上下（看 $b$）：</b>$b \\gt 0$ 交於原點上方；$b = 0$ 通過原點；$b \\lt 0$ 交於原點下方。',
    '<b>直線不通過某象限的判別技巧：</b>先分別令 $x=0$ 與 $y=0$ 求出直線與兩軸的交點坐標（即 $x$ 截距與 $y$ 截距），在草圖上標出兩交點並連成直線，即可一眼看出直線通過哪三個象限、不通過哪一個象限。',
    '<b>直線左右／上下平移口訣：</b><br>① <b>左右平移（改 $x$）：</b>向右平移 $h$ 單位，將原式中的 $x$ 換成 $(x - h)$；向左平移 $h$ 單位，將 $x$ 換成 $(x + h)$（口訣：左加右減）。<br>② <b>上下平移（改 $y$ 或常數）：</b>向上平移 $k$ 單位，將 $y$ 換成 $(y - k)$（或直接在 $y = ax + b$ 右側 $+k$）；向下平移 $k$ 單位，將 $y$ 換成 $(y + k)$。',
    '<b>參數式求直線方程式技巧：</b>若直線上任一點坐標皆可寫成 $(1+a,\\ 3a-2)$ 的形式，只需令 $x = 1+a$、$y = 3a-2$，從第一式解出 $a = x - 1$ 再代入第二式消去參數 $a$，即可立刻得到該直線的方程式。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup7-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '下列哪一點與 $y$ 軸的距離比到 $x$ 軸的距離小？',
      ['$(-2, 1)$', '$(3, -1)$', '$(-2, -2)$', '$(-1, 2)$'],
      3,
      '點 $(x, y)$ 到 $y$ 軸距離為 $|x|$，到 $x$ 軸距離為 $|y|$，題目要求 $|x| \\lt |y|$。只有 (D) $(-1, 2)$ 到 $y$ 軸距離 $|-1|=1$ 小於到 $x$ 軸距離 $|2|=2$，選 (D)。'
    ),
    Q(
      '若 $a, b \\neq 0$，且 $|a - b| = a - b$，$|a| = -a$，則 $(-a, b)$ 在第幾象限內呢？',
      ['一', '二', '三', '四'],
      3,
      '由 $|a| = -a$ 且 $a \\neq 0$ 可知 $a \\lt 0$；由 $|a - b| = a - b$ 可知 $a - b \\ge 0 \\Rightarrow a \\gt b$（因 $a, b$ 相異不影響符號，實際上 $b \\lt a \\lt 0$）。因此 $-a \\gt 0$、$b \\lt 0$，點 $(-a, b)$ 為 $(+, -)$，在第四象限，選 (D)。'
    ),
    Q(
      '將點 $A(3, -7)$ 向下平移 $a$ 單位，再向左平移 $4$ 單位後，會落在直線 $3y = 2x + 5$ 上，試求 $a = ?$',
      ['$8$', '$3$', '$-3$', '$-8$'],
      3,
      '$A(3, -7)$ 向下平移 $a$ 單位、向左平移 $4$ 單位後的新坐標為 $(3 - 4,\\ -7 - a) = (-1,\\ -7 - a)$。代入 $3y = 2x + 5$ 得 $3(-7 - a) = 2(-1) + 5 \\Rightarrow -21 - 3a = 3 \\Rightarrow -3a = 24 \\Rightarrow a = -8$，選 (D)。'
    ),
    Q(
      '如圖，直線 $3x + y + 8 = 0$ 通過 $A$ 點與 $B$ 點，如果 $\\overline{CD} \\perp y$ 軸且 $\\overline{CD} = 2$，求梯形 $ADCO$ 面積為何？',
      ['$4$', '$\\frac{14}{3}$', '$5$', '$\\frac{16}{3}$'],
      1,
      '因為 $\\overline{CD} = 2$ 且 $D$ 在第三象限，故 $D$ 點的 $x$ 坐標為 $-2$，代入 $3x + y + 8 = 0$ 得 $y = -2$，即 $D(-2, -2)$、$C(0, -2)$。又 $A$ 在 $x$ 軸上，令 $y = 0$ 代入得 $x = -\\frac{8}{3}$，即 $A\\left(-\\frac{8}{3}, 0\\right)$。梯形 $ADCO$ 面積 $= \\frac{1}{2}(\\overline{AO} + \\overline{DC})\\times \\overline{CO} = \\frac{1}{2}\\left(\\frac{8}{3} + 2\\right)\\times 2 = \\frac{14}{3}$，選 (B)。',
      trapAdcoSvg
    ),
    Q(
      '坐標平面上，已知兩相異直線 $3x - 4y = 7$ 與 $ax - by = -3$ 不相交，則 $a : b = ?$',
      ['$(-3) : 7$', '$(-3) : 4$', '$3 : (-4)$', '$3 : 4$'],
      3,
      '兩相異直線不相交代表兩直線平行，故 $x, y$ 係數成比例：$\\frac{3}{a} = \\frac{-4}{-b} = \\frac{4}{b} \\Rightarrow 4a = 3b \\Rightarrow a : b = 3 : 4$，選 (D)。'
    ),
    Q(
      '若 $ab \\lt 0$，$a \\gt 0$，則 $(b - a,\\ -a^2)$ 在第幾象限？',
      ['一', '二', '三', '四'],
      2,
      '因為 $a \\gt 0$ 且 $ab \\lt 0$，所以 $b \\lt 0$。則 $b - a = (\\text{負}) - (\\text{正}) \\lt 0$，且 $-a^2 \\lt 0$，點 $(b - a,\\ -a^2)$ 為 $(-, -)$，在第三象限，選 (C)。'
    ),
    Q(
      '設 $a, b \\neq 0$，坐標平面上點 $A(a - 3,\\ b + 2)$ 在第二象限，則點 $B(b + 3,\\ a - 4)$ 在第幾象限？',
      ['一', '二', '三', '四'],
      3,
      '$A(a - 3,\\ b + 2)$ 在第二象限 $(-, +)$，故 $a - 3 \\lt 0 \\Rightarrow a \\lt 3 \\lt 4$（即 $a - 4 \\lt 0$），且 $b + 2 \\gt 0 \\Rightarrow b \\gt -2 \\gt -3$（即 $b + 3 \\gt 0$）。因此 $B(b + 3,\\ a - 4)$ 為 $(+, -)$，在第四象限，選 (D)。'
    ),
    Q(
      '下列何者與直線 $y = \\frac{1}{2}x - 2$ <b>不是</b>相互平行的？',
      ['$y = 2x - 2$', '$y = \\frac{1}{2}x + 2$', '$2y = x + 1$', '$2y = x - 2$'],
      0,
      '與 $y = \\frac{1}{2}x - 2$ 平行的直線，其斜率必須為 $\\frac{1}{2}$。(B)、(C) $y = \\frac{1}{2}x + \\frac{1}{2}$、(D) $y = \\frac{1}{2}x - 1$ 斜率皆為 $\\frac{1}{2}$；只有 (A) $y = 2x - 2$ 斜率為 $2$，兩線相交於一點，選 (A)。'
    ),
    Q(
      '如圖，哪一條直線為 $y = x - 1$ 的圖形？',
      ['$L_1$', '$L_2$', '$L_3$', '$L_4$'],
      1,
      '直線 $y = x - 1$ 通過 $(1, 0)$ 與 $(0, -1)$ 兩點，對照附圖即為直線 $L_2$，選 (B)。',
      fourLinesSvg
    ),
    Q(
      '在坐標平面上，將直線 $x + 2y = 0$ 往右平行移動兩個單位後，該直線方程式為何？',
      ['$x + 2y - 2 = 0$', '$x + 2y = -2$', '$(x + 2) + 2y = 0$', '$y = \\frac{x-2}{2}$'],
      0,
      '直線向右平移 $2$ 個單位，將原方程式中的 $x$ 改寫為 $(x - 2)$，得 $(x - 2) + 2y = 0 \\Rightarrow x + 2y - 2 = 0$，選 (A)。'
    ),
    Q(
      '若 $\\begin{cases}2x + ny = 1 \\ mx - 6y - m = -2\\end{cases}$ 有無限多組解，則 $\\frac{1}{2}m - \\frac{1}{3}n = ?$',
      ['$1$', '$2$', '$3$', '$4$'],
      2,
      '將第二式常數項移至右側：$mx - 6y = m - 2$。無限多組解代表對應係數比例相等：$\\frac{2}{m} = \\frac{n}{-6} = \\frac{1}{m - 2}$。由 $\\frac{2}{m} = \\frac{1}{m - 2}$ 得 $2m - 4 = m \\Rightarrow m = 4$；代回 $\\frac{2}{4} = \\frac{n}{-6} \\Rightarrow n = -3$。故 $\\frac{1}{2}(4) - \\frac{1}{3}(-3) = 2 + 1 = 3$，選 (C)。'
    ),
    Q(
      '設 $a, b$ 為實數，且 $ab \\neq 0$，若方程式 $\\frac{x}{a} + \\frac{y}{b} = 1$ 所表示的圖形不通過第四象限，請問：$(a - b,\\ ab)$ 在第幾象限呢？',
      ['一', '二', '三', '四'],
      2,
      '直線 $\\frac{x}{a} + \\frac{y}{b} = 1$ 與 $x$ 軸交於 $(a, 0)$、與 $y$ 軸交於 $(0, b)$。圖形不通過第四象限，代表通過第一、二、三象限，故 $x$ 截距 $a \\lt 0$ 且 $y$ 截距 $b \\gt 0$。因此 $a - b \\lt 0$、$ab \\lt 0$，點 $(a - b,\\ ab)$ 在第三象限，選 (C)。'
    ),
    Q(
      '如圖，小華所在位置為 $(3, -1)$，已知小華往上平移 $6$ 個單位後，會到達國道 $3$ 號，且國道 $3$ 號的直線方程式為 $3y = x + a$，則 $a = ?$',
      ['$-12$', '$12$', '$-18$', '$18$'],
      1,
      '$(3, -1)$ 向上平移 $6$ 個單位後的坐標為 $(3, -1 + 6) = (3, 5)$。將 $(3, 5)$ 代入 $3y = x + a$ 得 $3(5) = 3 + a \\Rightarrow a = 12$，選 (B)。',
      hwy3Svg
    ),
    Q(
      '已知一直線上任一點的坐標為 $(1 + a,\\ 3a - 2)$，則下列何者為此直線方程式呢？',
      ['$y = 3x + 5$', '$3y = x - 5$', '$3x - y = 5$', '$3x + y = 5$'],
      2,
      '令 $x = 1 + a$、$y = 3a - 2$，由第一式得 $a = x - 1$，代入第二式：$y = 3(x - 1) - 2 = 3x - 5$，移項整理得 $3x - y = 5$，選 (C)。'
    ),
    Q(
      '已知坐標平面上有一點 $A$，坐標為 $(1, 2)$。若有一點 $B$ 在第二象限，且 $B$ 點到 $x$ 軸的距離與 $A$ 點到 $x$ 軸的距離相等，則直線 $AB$ 的方程式為何？（98 基測二）',
      ['$x = 1$', '$x = 2$', '$y = 2$', '$x + y = 2$'],
      2,
      '$A(1, 2)$ 到 $x$ 軸距離為 $2$；$B$ 點在第二象限（$y \\gt 0$）且到 $x$ 軸距離也是 $2$，故 $B$ 點的 $y$ 坐標必為 $2$。因為 $A$、$B$ 兩點的 $y$ 坐標皆為 $2$，所以直線 $AB$ 為水平線 $y = 2$，選 (C)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '坐標平面上，點 $P(2, 3)$ 在直線 $L$ 上，其中直線 $L$ 的方程式為 $2x + by = 7$，求 $b = ?$（98 基測一）',
      ['$1$', '$3$', '$\\frac{1}{2}$', '$\\frac{1}{3}$'],
      0,
      '將 $P(2, 3)$ 代入 $2x + by = 7$：$2(2) + b(3) = 7 \\Rightarrow 4 + 3b = 7 \\Rightarrow b = 1$，選 (A)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '阿美自一袋中取球，以每次取出數球且取後放回的方式，任取 $5$ 次。若某次取出的球數以 $x$ 表示；該次取球未放回前，袋內所剩的球數以 $y$ 表示，且將每次的取球情況寫成數對 $(x, y)$ 並畫在坐標平面上，則此圖可能是下列哪一圖形？（97 基測二）',
      ['圖 (A)', '圖 (B)', '圖 (C)', '圖 (D)'],
      2,
      '設袋中原有 $a$ 顆球（定值），每次取出 $x$ 顆後袋內剩 $y$ 顆，滿足 $x + y = a$，即 $y = -x + a$（$x$ 愈大、$y$ 愈小，斜率為 $-1$ 的右下斜線），且球數只能為正整數，任取 $5$ 次會得到 $5$ 個共線的離散點，對應圖 (C)，選 (C)。',
      ballGraphSvg,
      '歷屆基測題'
    ),
    Q(
      '小華從如圖的 $A$ 點出發，沿 $ABCDEF$ 路線行走。已知 $A$、$B$ 兩點坐標分別為 $(-1, -2)$、$(9, -2)$，且 $\\overline{AB}=10$，$\\overline{BC}=8$，$\\overline{CD}=6$，$\\overline{DE}=4$，$\\overline{EF}=2$，則終點 $F$ 坐標為何？（97 基測二）',
      ['$(6, 4)$', '$(5, 2)$', '$(4, 1)$', '$(2, 1)$'],
      1,
      '依序追蹤各轉折點坐標：$B(9, -2)$ 向上走 $8$ 單位到 $C(9, 6)$；向左走 $6$ 單位到 $D(3, 6)$；向下走 $4$ 單位到 $E(3, 2)$；向右走 $2$ 單位到終點 $F(5, 2)$，選 (B)。',
      pathAbcdefSvg,
      '歷屆基測題'
    )
  ];

  window.MATH_SUP.math7 = { tips, questions };
})();
