/* Unit 16 尺規作圖、對稱與平行線應用・外掛補充包（math_sup16.js）
 * 來源對照：參考書《KO基測數學總複習》第 15、17 單元
 * 處理說明：原檔誤掛於 window.MATH_DATA.math_sup16 且含舊版 notes/traps/cloze 標籤，
 *          已全面轉換為新版 window.MATH_SUP.math16 = { tips, questions } 標準外掛格式，並保留全部 SVG 圖形。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const tips = [
    '<b>垂足與線段差作圖（$a - b$）：</b><br>① <b>垂足定義：</b>兩直線或線段相交成直角（$90^\\circ$）時，其交點稱為<b>垂足</b>。<br>② <b>作線段差 $a - b$：</b>先在直線上任取一點 $D$，以 $D$ 為圓心、$a$ 為半徑向右畫弧交直線於 $E$；再以 $E$ 為圓心、$b$ 為半徑<b>向左</b>畫弧交直線於 $F$，則 $\\overline{DF} = a - b$。',
    '<b>中垂線與角平分線作圖常見錯誤診斷：</b><br>① <b>中垂線作圖：</b>若寫「適當長為半徑畫弧」為<b>錯誤</b>，半徑必須<b>大於線段長的一半</b>。<br>② <b>角平分線作圖：</b>第一步以頂點 $A$ 為圓心畫弧時，半徑僅需<b>適當長</b>（若寫「大於 $\\frac{1}{2}\\overline{BC}$」則邏輯倒果為因，畫弧前尚無 $B, C$ 兩點）；第二步以 $B, C$ 為圓心畫弧時，半徑才必須<b>大於 $\\frac{1}{2}\\overline{BC}$</b>。',
    '<b>過直線外一點作垂線（或鈍角三角形的高）：</b>若高落在底邊延長線上，必須先「延長底邊」，且圓規半徑必須<b>大於頂點到底邊延長線的垂直距離</b>，才能確保與直線交出兩點 $D, E$。',
    '<b>多線平行判別與截角綜合推理：</b>在同一平面上，若兩直線被一截線所截，滿足「<b>同位角相等</b>」、「<b>內錯角相等</b>」或「<b>同側內角互補</b>」其中之一，即可確定該兩直線平行（切勿憑肉眼看起來平行就直接推論）。',
    '<b>平行線間等積變形：</b>若 $L \\parallel M$，則頂點在 $L$ 上、底邊在 $M$ 上的三角形皆<b>等高</b>，面積比等於<b>底邊長之比</b>（例如 $\\triangle ABC$ 與 $\\triangle DBC$ 共底 $\\overline{BC}$ 時面積相等，扣掉重疊部分後，兩側三角形面積亦相等）。',
    '<b>平行線與光線反射：</b>光線遇鏡面反射時，入射角＝反射角；若入射線與二次反射後的出射線平行，利用同側內角互補（$180^\\circ$）可推得兩鏡面夾角必為 $90^\\circ$。',
    '<b>水面倒影的對稱軸計數：</b>圖形與其水面倒影合併後，除了原本圖形的鉛直對稱軸外，「<b>水面本身（水平線）</b>」也是對稱軸，計數時切勿漏算水平軸。',
    '<b>多層對角線對摺剪紙還原：</b>正方形多次沿對角線對摺後剪去一角，展開時必須依「逆向摺疊順序」逐次鏡射還原（對摺 $k$ 次共 $2^k$ 層）。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup16-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '已知兩線段 $a$、$b$（其中 $a > b$），求作一線段使其長等於 $a - b$，作法如下：<br>(a) 以 $D$ 為圓心，$a$ 為半徑向右畫弧，交直線 $L$ 於 $E$ 點。<br>(b) 畫一直線 $L$，並在 $L$ 上任意取一點 $D$。<br>(c) 以 $E$ 為圓心，$b$ 為半徑向左畫弧，交直線 $L$ 於 $F$ 點。<br>(d) 則 $\\overline{DF}$ 即為所求。<br>請將上面作法按照正確作圖順序排列出來：',
      ['(b) $\\to$ (a) $\\to$ (c) $\\to$ (d)', '(a) $\\to$ (b) $\\to$ (c) $\\to$ (d)', '(b) $\\to$ (c) $\\to$ (a) $\\to$ (d)', '(c) $\\to$ (a) $\\to$ (b) $\\to$ (d)'],
      0,
      '必須先畫直線 $L$ 並定基準點 $D$（步驟 b），接著以 $D$ 為圓心向右截取長為 $a$ 的線段 $\\overline{DE}$（步驟 a），再從 $E$ 點向左扣掉長為 $b$ 的線段 $\\overline{EF}$（步驟 c），剩下的 $\\overline{DF}$ 即為 $a - b$（步驟 d）。故選 (A)。',
      '<svg viewBox="0 0 260 85" width="260" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><line x1="20" y1="20" x2="110" y2="20"/><line x1="140" y1="20" x2="195" y2="20"/><line x1="20" y1="60" x2="230" y2="60"/><circle cx="40" cy="60" r="2" fill="currentColor"/><path d="M127 52 A12 12 0 0 1 127 68"/><path d="M188 52 A12 12 0 0 1 188 68"/></g><text x="62" y="14" font-size="11" fill="currentColor">a</text><text x="164" y="14" font-size="11" fill="currentColor">b</text><text x="234" y="64" font-size="11" fill="currentColor">L</text><text x="36" y="76" font-size="11" fill="currentColor">D</text><text x="124" y="76" font-size="11" fill="currentColor">F</text><text x="184" y="76" font-size="11" fill="currentColor">E</text></svg>'
    ),
    Q(
      '如圖，利用等角作圖方式在 $\\overline{BC}$ 上找一點 $P$，使得 $\\angle PAB = \\angle PBA$，作法如下：<br>(a) 連接 $\\overline{AG}$ 並延長，交 $\\overline{BC}$ 於 $P$ 點，則 $\\angle PAB = \\angle PBA$。<br>(b) 以 $A$ 點為圓心，$\\overline{BD}$ 長為半徑畫弧，交 $\\overline{AB}$ 於 $F$ 點。<br>(c) 以 $F$ 為圓心，$\\overline{DE}$ 長為半徑畫弧，交前弧於 $G$ 點。<br>(d) 以 $B$ 點為圓心，適當長為半徑畫弧，交 $\\angle B$ 的兩邊於 $D$、$E$ 兩點。<br>請將作法按照正確順序排列出來：',
      ['(d) $\\to$ (c) $\\to$ (b) $\\to$ (a)', '(b) $\\to$ (c) $\\to$ (d) $\\to$ (a)', '(d) $\\to$ (b) $\\to$ (c) $\\to$ (a)', '(b) $\\to$ (d) $\\to$ (c) $\\to$ (a)'],
      2,
      '複製 $\\angle B$ 到頂點 $A$：先以 $B$ 為圓心畫弧定出 $D$、$E$（步驟 d），再以 $A$ 為圓心取相同半徑畫弧定出 $F$（步驟 b），接著量取弦長 $\\overline{DE}$ 畫弧交出 $G$（步驟 c），最後連接 $\\overrightarrow{AG}$ 交 $\\overline{BC}$ 於 $P$（步驟 a）。故選 (C)。',
      '<svg viewBox="0 0 210 115" width="210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="30,95 180,95 105,25"/><line x1="30" y1="95" x2="128" y2="46"/><path d="M148 95 A32 32 0 0 1 157 73"/><path d="M62 95 A32 32 0 0 0 53 73"/><path d="M77 62 A24 24 0 0 1 86 76"/></g><text x="18" y="99" font-size="11" fill="currentColor">A</text><text x="184" y="99" font-size="11" fill="currentColor">B</text><text x="102" y="19" font-size="11" fill="currentColor">C</text><text x="145" y="108" font-size="11" fill="currentColor">D</text><text x="160" y="72" font-size="11" fill="currentColor">E</text><text x="60" y="108" font-size="11" fill="currentColor">F</text><text x="72" y="60" font-size="11" fill="currentColor">G</text><text x="131" y="45" font-size="11" fill="currentColor">P</text></svg>'
    ),
    Q(
      '已知 $\\triangle ABC$，小宇想在 $\\overline{BC}$ 上找一點 $M$，使得 $\\triangle ABM$ 與 $\\triangle ACM$ 的面積相等，他的作法如下：<br>(a) 分別以 $B$、$C$ 兩點為圓心。<br>(b) 適當長為半徑畫弧。<br>(c) 此兩弧交於 $D$、$E$ 兩點。<br>(d) 連接 $\\overline{DE}$ 交 $\\overline{BC}$ 於 $M$，即為所求。<br>請問上述作法哪一個步驟有誤？',
      ['步驟 (a) 有誤', '步驟 (b) 有誤，應改為「以大於 $\\frac{1}{2}\\overline{BC}$ 長為半徑畫弧」', '步驟 (c) 有誤，兩弧只會交於一點', '步驟 (d) 有誤，應連接 $\\overline{AM}$ 才對'],
      1,
      '欲使 $\\triangle ABM$ 與 $\\triangle ACM$ 面積相等（同高），$M$ 必須是 $\\overline{BC}$ 的中點，因此要作 $\\overline{BC}$ 的中垂線。中垂線畫弧的半徑必須「大於 $\\frac{1}{2}\\overline{BC}$」，不可僅寫「適當長」，否則兩弧可能不相交。故選 (B)。'
    ),
    Q(
      '已知 $\\angle A$，小妍求作 $\\angle A$ 的角平分線，作法如下：<br>(a) 以 $A$ 為圓心，大於 $\\frac{1}{2}\\overline{BC}$ 為半徑畫弧，交 $\\angle A$ 的兩邊於 $B$、$C$ 兩點。<br>(b) 分別以 $B$、$C$ 為圓心，適當長為半徑畫弧，兩弧交於 $P$ 點。<br>(c) 連接 $P$、$A$ 兩點，$\\overrightarrow{PA}$ 即為所求。<br>關於上述作法，下列判斷何者正確？',
      ['步驟 (a) 正確，步驟 (b) 有誤', '步驟 (a) 有誤，步驟 (b) 正確', '步驟 (a) 與 (b) 均有誤', '全部步驟均正確'],
      2,
      '步驟 (a) 畫弧前 $B$、$C$ 兩點尚未產生，無法以 $\\frac{1}{2}\\overline{BC}$ 當基準，應改為「適當長為半徑畫弧」；步驟 (b) 分別以 $B$、$C$ 為圓心畫弧時，半徑才必須「大於 $\\frac{1}{2}\\overline{BC}$」以確保兩弧相交。故 (a) 與 (b) 均有誤，選 (C)。'
    ),
    Q(
      '已知線段 $\\overline{AB}$，求作過 $A$ 點且垂直於 $\\overline{AB}$ 之垂線，作法如下：<br>(1) 向左側延長 $\\overline{AB}$。<br>(2) 以 $A$ 點為圓心，適當長為半徑畫弧，交直線於 $C$、$D$ 兩點。<br>(3) 分別以 $C$、$D$ 為圓心，以「甲」為半徑畫弧，兩弧交於 $E$ 點。<br>(4) 連接 $E$、$A$ 兩點，則 $\\overrightarrow{EA}$ 即為所求。<br>請問步驟 (3) 中的「甲」應填入下列何者？',
      ['$\\frac{1}{2}\\overline{CD}$', '大於 $\\frac{1}{2}\\overline{CD}$ 的長', '小於 $\\frac{1}{2}\\overline{CD}$ 的長', '任意長'],
      1,
      '過直線上一點 $A$ 作垂線，其實就是先在直線上截出以 $A$ 為中點的線段 $\\overline{CD}$，再作 $\\overline{CD}$ 的中垂線，因此步驟 (3) 畫弧的半徑必須「大於 $\\frac{1}{2}\\overline{CD}$ 的長」。故選 (B)。'
    ),
    Q(
      '如圖，鈍角 $\\triangle ABC$ 中（$\\angle B$ 為鈍角），求作 $\\overline{BC}$ 邊上的高，作法如下：<br>(1) 向左側延長 $\\overline{BC}$。<br>(2) 以 $A$ 為圓心，「甲」為半徑畫弧，交 $\\overline{BC}$ 延長線於 $D$、$E$ 兩點。<br>(3) 分別以 $D$、$E$ 為圓心，大於 $\\frac{1}{2}\\overline{DE}$ 的長為半徑畫弧，兩弧交於 $F$ 點。<br>(4) 連接 $A$、$F$ 兩點，交 $\\overline{BC}$ 延長線於 $H$ 點，則 $\\overline{AH}$ 即為所求。<br>請問步驟 (2) 中的「甲」應填入下列何者？',
      ['小於 $A$ 到 $\\overline{BC}$ 延長線垂直距離的長', '等於 $A$ 到 $\\overline{BC}$ 延長線垂直距離的長', '大於 $A$ 到 $\\overline{BC}$ 延長線垂直距離的長', '等於 $\\overline{BC}$ 的長'],
      2,
      '過直線外一點 $A$ 畫弧要與直線交出兩點 $D$、$E$，半徑必須「大於 $A$ 到直線的垂直距離」；若等於垂直距離只會相切於一點，小於則無交點。故選 (C)。',
      '<svg viewBox="0 0 210 110" width="210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="60,20 100,75 185,75"/><line x1="25" y1="75" x2="100" y2="75" stroke-dasharray="4 3"/><line x1="60" y1="20" x2="60" y2="95"/><path d="M35 70 A35 35 0 0 0 43 80"/><path d="M85 70 A35 35 0 0 1 77 80"/><path d="M52 88 A25 25 0 0 0 68 88"/></g><text x="56" y="15" font-size="11" fill="currentColor">A</text><text x="102" y="88" font-size="11" fill="currentColor">B</text><text x="188" y="80" font-size="11" fill="currentColor">C</text><text x="30" y="88" font-size="11" fill="currentColor">E</text><text x="80" y="88" font-size="11" fill="currentColor">D</text><text x="64" y="71" font-size="11" fill="currentColor">H</text><text x="65" y="102" font-size="11" fill="currentColor">F</text></svg>'
    ),
    Q(
      '如圖，$\\triangle ABC$ 中，直線 $L$ 為 $\\overline{AB}$ 的中垂線，直線 $M$ 為 $\\angle BAC$ 的平分線，兩直線相交於 $O$ 點，則下列敘述何者一定正確？',
      ['$\\overline{OA} = \\overline{OC}$', '$\\overline{OA} = \\overline{OB}$', '$\\overline{OB} = \\overline{OC}$', '$\\overline{OD} = \\overline{OE}$'],
      1,
      '因為 $O$ 點在 $\\overline{AB}$ 的中垂線 $L$ 上，根據中垂線性質，中垂線上任一點到線段兩端點等距離，所以 $\\overline{OA} = \\overline{OB}$。故選 (B)。',
      '<svg viewBox="0 0 190 120" width="190" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="25,65 135,20 155,100"/><line x1="95" y1="95" x2="175" y2="35" stroke-dasharray="4 3"/><line x1="15" y1="68" x2="170" y2="25" stroke-dasharray="4 3"/><line x1="112" y1="41" x2="155" y2="100"/></g><text x="157" y="106" font-size="11" fill="currentColor">A</text><text x="135" y="16" font-size="11" fill="currentColor">B</text><text x="13" y="66" font-size="11" fill="currentColor">C</text><text x="148" y="66" font-size="11" fill="currentColor">D</text><text x="82" y="42" font-size="11" fill="currentColor">E</text><text x="112" y="55" font-size="11" fill="currentColor">O</text><text x="176" y="36" font-size="11" fill="currentColor">L</text><text x="172" y="26" font-size="11" fill="currentColor">M</text></svg>'
    ),
    Q(
      '下列哪一種四邊形有四條對稱軸？',
      ['菱形', '箏形（鳶形）', '長方形', '正方形'],
      3,
      '正方形除了兩條對角線外，兩組對邊中點連線也是對稱軸，共有 $4$ 條對稱軸（菱形與長方形各有 $2$ 條，箏形只有 $1$ 條）。故選 (D)。'
    ),
    Q(
      '下列關於幾何基本概念的敘述，何者正確？',
      ['只有鈍角才有角平分線', '一條線段有很多條垂線', '一條線段有 $2$ 條中垂線', '過直線外一點，不只有一直線垂直於此直線'],
      1,
      '(A) 任何角都有角平分線；(B) 過線段上任一點皆可作垂線，故有無限多條垂線，正確；(C) 一條線段恰有 $1$ 條中垂線；(D) 同一平面上過線外一點恰有 $1$ 條垂線。故選 (B)。'
    ),
    Q(
      '在線段 $\\overline{AB}$ 的兩端點，分別以 $A$、$B$ 為圓心，$\\overline{AB}$ 為半徑畫兩弧交於 $C$ 點，則 $\\triangle ABC$ 為何種三角形？',
      ['鈍角三角形', '等腰直角三角形', '直角三角形', '正三角形'],
      3,
      '因為兩弧皆以 $\\overline{AB}$ 為半徑，所以 $\\overline{AC} = \\overline{AB}$ 且 $\\overline{BC} = \\overline{AB}$，三邊等長，故 $\\triangle ABC$ 為正三角形。故選 (D)。'
    ),
    Q(
      '下列哪一個是 $\\triangle ABC$ 中 $\\angle A$ 的角平分線作圖痕跡？',
      ['圖 (A)', '圖 (B)', '圖 (C)', '圖 (D)'],
      0,
      '圖 (A) 先以頂點 $A$ 為圓心畫弧交兩邊，再分別以兩交點為圓心畫弧交於下方，連線即為 $\\angle A$ 的角平分線；圖 (B)(D) 為 $\\overline{BC}$ 中垂線（中線），圖 (C) 為過 $A$ 作 $\\overline{BC}$ 的垂線。故選 (A)。',
      '<svg viewBox="0 0 380 100" width="380" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.3"><polygon points="45,15 15,75 75,75"/><line x1="45" y1="15" x2="45" y2="85"/><path d="M35 35 A22 22 0 0 0 55 35"/><path d="M40 80 A12 12 0 0 0 50 80"/><text x="10" y="95" font-size="11" fill="currentColor" stroke="none">(A)</text><polygon points="140,15 110,75 170,75"/><line x1="140" y1="15" x2="140" y2="85"/><path d="M135 35 A12 12 0 0 1 145 35"/><path d="M135 55 A12 12 0 0 0 145 55"/><path d="M135 80 A12 12 0 0 0 145 80"/><text x="105" y="95" font-size="11" fill="currentColor" stroke="none">(B)</text><polygon points="235,15 205,75 265,75"/><line x1="235" y1="15" x2="235" y2="85"/><path d="M222 65 A25 25 0 0 0 248 65"/><path d="M230 80 A12 12 0 0 0 240 80"/><text x="200" y="95" font-size="11" fill="currentColor" stroke="none">(C)</text><polygon points="330,15 300,75 360,75"/><line x1="330" y1="15" x2="330" y2="85"/><path d="M322 45 A25 25 0 0 1 322 70"/><path d="M338 45 A25 25 0 0 0 338 70"/><text x="295" y="95" font-size="11" fill="currentColor" stroke="none">(D)</text></g></svg>'
    ),
    Q(
      '將一張正方形色紙依序：(1) 左右對摺；(2) 上下對摺成小正方形；(3) 沿左上到右下的對角線對摺成等腰直角三角形；(4) 沿平行於斜邊的直線剪去直角頂點一角。請問展開後的圖形為何？',
      ['圖 (A)', '圖 (B)', '圖 (C)', '圖 (D)'],
      3,
      '三次對摺後共 $2^3 = 8$ 層，直角頂點恰好是原正方形的中心點。剪去直角頂點一角，展開後會在正中央形成一個對稱於水平、垂直與兩條對角線的正八邊形孔洞，即圖 (D)。故選 (D)。',
      '<svg viewBox="0 0 360 85" width="360" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.3"><rect x="10" y="10" width="65" height="65"/><line x1="10" y1="10" x2="75" y2="75"/><line x1="75" y1="10" x2="10" y2="75"/><line x1="42.5" y1="10" x2="42.5" y2="75"/><line x1="10" y1="42.5" x2="75" y2="42.5"/><polygon points="28,28 57,28 57,57 28,57" fill="currentColor" fill-opacity="0.2"/><text x="5" y="83" font-size="10" fill="currentColor" stroke="none">(A)</text><rect x="100" y="10" width="65" height="65"/><polygon points="132.5,25 150,42.5 132.5,60 115,42.5" fill="currentColor" fill-opacity="0.2"/><text x="95" y="83" font-size="10" fill="currentColor" stroke="none">(B)</text><rect x="190" y="10" width="65" height="65"/><polygon points="222.5,20 228,36 245,42.5 228,49 222.5,65 217,49 200,42.5 217,36" fill="currentColor" fill-opacity="0.2"/><text x="185" y="83" font-size="10" fill="currentColor" stroke="none">(C)</text><rect x="280" y="10" width="65" height="65"/><polygon points="312.5,22 325,30 333,42.5 325,55 312.5,63 300,55 292,42.5 300,30" fill="currentColor" fill-opacity="0.2"/><text x="275" y="83" font-size="10" fill="currentColor" stroke="none">(D)</text></g></svg>'
    ),
    Q(
      '如圖，一個左右對稱的拱門招牌矗立在平靜的水面上，形成上下對稱的倒影（$I, J, K$ 為鉛直線，$L$ 為水面線），請問這個「招牌與倒影」合併後的圖形共有多少條對稱軸？',
      ['$1$ 條', '$2$ 條', '$3$ 條', '$4$ 條'],
      1,
      '招牌本身左右對稱（過正中央的鉛直線 $J$ 為一條對稱軸），加上水面倒影後，上下也完全對稱（水面線 $L$ 為第二條對稱軸），因此共有 $2$ 條對稱軸。故選 (B)。',
      '<svg viewBox="0 0 180 120" width="180" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.4"><ellipse cx="70" cy="40" rx="14" ry="24"/><ellipse cx="98" cy="40" rx="14" ry="24"/><ellipse cx="70" cy="88" rx="14" ry="24"/><ellipse cx="98" cy="88" rx="14" ry="24"/><line x1="25" y1="64" x2="145" y2="64" stroke-width="1.8"/><line x1="84" y1="10" x2="84" y2="115" stroke-dasharray="4 3"/></g><text x="148" y="68" font-size="10" fill="currentColor">L(水面)</text><text x="87" y="16" font-size="10" fill="currentColor">J</text></svg>'
    ),
    Q(
      '如圖，有四條直線 $L_1, L_2, L_3, L_4$ 相交，已知 $\\angle 1 = 80^\\circ$，上方 $L_1$ 截角為 $80^\\circ$，右側 $L_2$ 截角為 $84^\\circ$，左側截角分別為 $120^\\circ$ 與 $60^\\circ$。請問哪幾條直線互相平行？且 $\\angle x, \\angle y, \\angle z$ 的度數分別為何？',
      [
        '$L_1 \\parallel L_4$ 且 $L_2 \\parallel L_3$；$\\angle x = 104^\\circ, \\angle y = 96^\\circ, \\angle z = 104^\\circ$',
        '$L_1 \\parallel L_4$ 且 $L_2 \\parallel L_3$；$\\angle x = 96^\\circ, \\angle y = 104^\\circ, \\angle z = 96^\\circ$',
        '四條線皆平行；$\\angle x = 100^\\circ, \\angle y = 100^\\circ, \\angle z = 100^\\circ$',
        '$L_1 \\parallel L_2$ 且 $L_3 \\parallel L_4$；$\\angle x = 104^\\circ, \\angle y = 96^\\circ, \\angle z = 104^\\circ$'
      ],
      0,
      '(1) 由左側截線可知 $L_1$ 與 $L_4$ 的同位角皆為 $80^\\circ$，故 $L_1 \\parallel L_4$；$L_2$ 與 $L_3$ 的同側內角為 $120^\\circ + 60^\\circ = 180^\\circ$，故 $L_2 \\parallel L_3$。<br>(2) 因為 $L_2 \\parallel L_3$，內錯角 $\\angle y = 180^\\circ - 84^\\circ = 96^\\circ$；中間四邊形內角和 $360^\\circ$，可求得 $L_1$ 與右側截線左下內角為 $360^\\circ - 100^\\circ - 60^\\circ - 96^\\circ = 104^\\circ$，故對頂角 $\\angle x = 104^\\circ$，又因 $L_1 \\parallel L_4$，同位角 $\\angle z = \\angle x = 104^\\circ$。故選 (A)。',
      '<svg viewBox="0 0 210 135" width="210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.4"><line x1="20" y1="28" x2="175" y2="28"/><line x1="20" y1="56" x2="175" y2="48"/><line x1="20" y1="86" x2="175" y2="78"/><line x1="20" y1="115" x2="175" y2="115"/><line x1="78" y1="12" x2="45" y2="130"/><line x1="122" y1="12" x2="155" y2="130"/></g><text x="180" y="31" font-size="10" fill="currentColor">L1</text><text x="180" y="51" font-size="10" fill="currentColor">L2</text><text x="180" y="81" font-size="10" fill="currentColor">L3</text><text x="180" y="118" font-size="10" fill="currentColor">L4</text><text x="80" y="24" font-size="10" fill="currentColor">80°</text><text x="112" y="24" font-size="10" fill="currentColor">x</text><text x="115" y="45" font-size="10" fill="currentColor">84°</text><text x="128" y="75" font-size="10" fill="currentColor">y</text><text x="140" y="111" font-size="10" fill="currentColor">z</text><text x="32" y="55" font-size="10" fill="currentColor">120°</text><text x="58" y="83" font-size="10" fill="currentColor">60°</text><text x="53" y="111" font-size="10" fill="currentColor">1</text><text x="32" y="128" font-size="10" fill="currentColor">80°</text></svg>'
    )
  ];

  window.MATH_SUP.math16 = { tips, questions };
})();
