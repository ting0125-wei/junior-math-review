/* Unit 15 尺規作圖、對稱圖形與立體進階・外掛補充包（math_sup15.js）
 * 來源對照：參考書《KO基測數學總複習》第 14、15 單元
 * 處理說明：原檔誤掛於 window.MATH_DATA.math_sup15 且含舊版 notes/traps/cloze 標籤，
 *          已全面轉換為新版 window.MATH_SUP.math15 = { tips, questions } 標準外掛格式，並保留全部 SVG 與表格。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const tips = [
    '<b>尺規作圖定義與七大基本作圖：</b><br>① <b>定義：</b>僅運用<b>沒有刻度的直尺</b>與<b>圓規</b>繪製幾何圖形。<br>② <b>七大基本作圖：</b>等線段作圖、等角作圖、中垂線作圖、角平分線作圖、直線上一點作垂線、直線外一點作垂線、直線外一點作平行線。',
    '<b>中垂線（垂直平分線）與角平分線性質：</b><br>① <b>中垂線：</b>中垂線上任一點到線段兩端點<b>等距離</b>；分別以兩端點為圓心畫弧時，半徑必須<b>嚴格大於線段長的一半</b>（例如 $\\overline{AB}=10$，半徑不可取 $5$，否則兩弧只相切於一點，無法決定直線）。<br>② <b>角平分線：</b>角平分線上任一點到角的兩邊<b>垂直距離相等</b>；第一步以頂點為圓心畫弧時，半徑<b>無最短限制</b>，第二步分別以兩交點為圓心畫弧時，半徑才<b>需大於兩交點距離的一半</b>。',
    '<b>$2^n$ 等分作圖次數公式：</b>將一線段或一角平分為 $2^n$ 等分，最少需作中垂線或角平分線 $2^n - 1$ 次（例如 $8 = 2^3$ 等分需作 $7$ 次；分成比例 $1:31$ 即 $32 = 2^5$ 等分，最少需作 $5$ 次）。',
    '<b>線對稱與點對稱圖形總表：</b>' +
    '<div class="overflow-x-auto my-2">' +
    '<table class="w-full text-xs border-collapse">' +
    '<thead><tr><th class="border border-slate-300 dark:border-slate-600 p-1.5">類型</th><th class="border border-slate-300 dark:border-slate-600 p-1.5">定義與性質</th><th class="border border-slate-300 dark:border-slate-600 p-1.5">常見圖形判別</th></tr></thead>' +
    '<tbody>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1.5 font-semibold">線對稱圖形</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">沿對稱軸對摺後兩側完全重合；對稱軸<b>垂直平分</b>兩對稱點的連線段。</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">正 $n$ 邊形皆有 $n$ 條對稱軸；等腰三角形（$1$ 條）、等腰梯形（$1$ 條）、長方形（$2$ 條）、菱形（$2$ 條）、正方形（$4$ 條）、圓形（無限多條）。</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1.5 font-semibold">點對稱圖形</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">繞對稱中心旋轉 $180^\\circ$ 後與原圖形完全重合；對稱中心平分兩對稱點連線段。</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">凡是<b>平行四邊形</b>（含矩形、菱形、正方形）皆為點對稱；正 $n$ 邊形中，<b>$n$ 為偶數</b>才是點對稱（如正六邊形），$n$ 為奇數則否。</td></tr>' +
    '</tbody></table></div>',
    '<b>平行四邊形與梯形的對稱性陷阱：</b>一般平行四邊形是「點對稱」但「非線對稱」；等腰梯形是「線對稱（$1$ 條）」但「非點對稱」。',
    '<b>對摺剪紙還原技巧：</b>長方形先上下對摺、再左右對摺（共摺 $2$ 次變 $4$ 層），在邊角剪洞展開後，孔洞會同時對稱於水平與垂直兩條摺線；若對摺 $k$ 次，層數為 $2^k$。',
    '<b>同一平面兩角邊互相平行：</b>若一角的兩邊分別平行於另一角的兩邊，這兩角可能<b>「相等」或「互補」</b>（例如 $60^\\circ$ 與 $60^\\circ$，或 $60^\\circ$ 與 $120^\\circ$），切勿只選相等。',
    '<b>平面旋轉成體與立體表面最短路徑：</b><br>① <b>長方形繞一邊旋轉：</b>繞高 $h$ 旋轉一周，形成半徑 $r$、高 $h$ 的<b>圓柱體</b>，$V = \\pi r^2 h$。<br>② <b>直角三角形繞股旋轉：</b>繞高 $h$ 旋轉一周，形成<b>圓錐體</b>，$V = \\dfrac{1}{3}\\pi r^2 h$。<br>③ <b>正方體表面最短距離：</b>從正方體一頂點走到對角頂點，沿表面走需將相鄰兩面展開成 $2a \\times a$ 的長方形，最短距離為 $\\sqrt{(2a)^2 + a^2} = \\sqrt{5}a$，不是空間對角線 $\\sqrt{3}a$！',
    '<b>積木堆疊表面積陷阱：</b>若積木有內凹處，不能只算「$2 \\times (\\text{上視} + \\text{前視} + \\text{側視})$」，必須額外加上凹槽內部左右或前後多出來的面數。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup15-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '如圖，一個長方形紙板（寬 $3$、長 $9$）繞著長邊所在的直線 $L$ 旋轉一周，得到一個圓柱，則其體積與表面積分別為何？',
      ['體積 $81\\pi$、表面積 $72\\pi$', '體積 $81\\pi$、表面積 $63\\pi$', '體積 $243\\pi$、表面積 $72\\pi$', '體積 $243\\pi$、表面積 $180\\pi$'],
      0,
      '繞長邊（$9$）旋轉一周，得底面半徑 $r = 3$、高 $h = 9$ 的圓柱。<br>體積 $V = \\pi \\times 3^2 \\times 9 = 81\\pi$（立方單位）。<br>表面積 $S = 2 \\times (\\pi \\times 3^2) + (2\\pi \\times 3) \\times 9 = 18\\pi + 54\\pi = 72\\pi$（平方單位）。故選 (A)。',
      '<svg viewBox="0 0 180 120" width="180" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><line x1="70" y1="10" x2="70" y2="110" stroke-dasharray="4 3"/><rect x="70" y="25" width="35" height="70"/><path d="M55 18 A18 6 0 1 1 85 18" /><polyline points="82,15 85,18 81,20"/></g><text x="82" y="22" font-size="11" fill="currentColor">3</text><text x="110" y="65" font-size="11" fill="currentColor">9</text><text x="58" y="18" font-size="11" fill="currentColor">L</text></svg>'
    ),
    Q(
      '如圖，$\\triangle ABC$ 中，$\\overline{BC} = 30$，$BC$ 邊上的高 $\\overline{AD} = 14$。若以 $\\overleftrightarrow{BC}$ 為軸，將 $\\triangle ABC$ 旋轉一圈，所得立體圖形的體積為何？',
      ['$1960\\pi$', '$2940\\pi$', '$5880\\pi$', '$980\\pi$'],
      0,
      '旋轉後為上、下兩個同底圓錐（底半徑 $r = \\overline{AD} = 14$，高分別為 $\\overline{BD}$ 與 $\\overline{CD}$，且 $\\overline{BD} + \\overline{CD} = \\overline{BC} = 30$）。<br>總體積 $= \\dfrac{1}{3}\\pi r^2 \\cdot \\overline{BD} + \\dfrac{1}{3}\\pi r^2 \\cdot \\overline{CD} = \\dfrac{1}{3}\\pi \\times 14^2 \\times 30 = 1960\\pi$（立方單位）。故選 (A)。',
      '<svg viewBox="0 0 180 120" width="180" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><line x1="60" y1="10" x2="60" y2="110" stroke-dasharray="4 3"/><polygon points="60,20 130,50 60,100"/><line x1="60" y1="50" x2="130" y2="50" stroke-dasharray="3 3"/><polyline points="60,44 66,44 66,50"/></g><text x="48" y="24" font-size="11" fill="currentColor">B</text><text x="48" y="102" font-size="11" fill="currentColor">C</text><text x="48" y="54" font-size="11" fill="currentColor">D</text><text x="134" y="54" font-size="11" fill="currentColor">A</text></svg>'
    ),
    Q(
      '如圖是一個無蓋長方體粉筆盒，外部長 $20$ 公分、寬 $10$ 公分、高 $8$ 公分，其四周與底部厚度皆為 $2$ 公分，求此粉筆盒本身材料的體積為多少立方公分？',
      ['$1216$', '$1024$', '$1020$', '$1018$'],
      1,
      '無蓋容器：內部空心長 $= 20 - 2\\times 2 = 16$，內寬 $= 10 - 2\\times 2 = 6$，內高 $= 8 - 2 = 6$。<br>材料體積 $= \\text{外體積} - \\text{內容積} = (20 \\times 10 \\times 8) - (16 \\times 6 \\times 6) = 1600 - 576 = 1024$（立方公分）。故選 (B)。',
      '<svg viewBox="0 0 200 110" width="200" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="20,40 120,40 155,20 55,20"/><polyline points="20,40 20,90 120,90 120,40"/><polyline points="120,90 155,70 155,20"/><polygon points="34,37 114,37 141,23 61,23"/></g><text x="65" y="104" font-size="11" fill="currentColor">20</text><text x="142" y="85" font-size="11" fill="currentColor">10</text><text x="160" y="50" font-size="11" fill="currentColor">8</text></svg>'
    ),
    Q(
      '一支空心圓柱形原子筆筆管，長 $10$ 公分，外直徑 $0.8$ 公分，管壁厚度 $0.1$ 公分，其筆管本身的體積為多少立方公分？',
      ['$0.5\\pi$', '$0.6\\pi$', '$0.7\\pi$', '$0.8\\pi$'],
      2,
      '外半徑 $R = 0.8 \\div 2 = 0.4$ 公分，內半徑 $r = 0.4 - 0.1 = 0.3$ 公分。<br>空心圓柱體積 $= \\pi (R^2 - r^2) h = \\pi (0.4^2 - 0.3^2) \\times 10 = (0.16 - 0.09) \\times 10\\pi = 0.7\\pi$（立方公分）。故選 (C)。'
    ),
    Q(
      '有一個正四角錐，底面為邊長 $10$ 公分的正方形，四個側面皆為底邊 $10$ 公分、斜高（側面三角形的高）$6$ 公分的等腰三角形，求此正四角錐的表面積為多少平方公分？',
      ['$190$', '$200$', '$220$', '$240$'],
      2,
      '底面積 $= 10 \\times 10 = 100$ 平方公分。<br>四個側面等腰三角形面積和 $= 4 \\times \\left(10 \\times 6 \\times \\dfrac{1}{2}\\right) = 120$ 平方公分。<br>表面積 $= 100 + 120 = 220$ 平方公分。故選 (C)。'
    ),
    Q(
      '如圖，一個長 $16$、寬 $8$、高 $2$ 的長方體木塊，切去一個直角三角形柱體（兩股長為 $10$ 與 $6$、高 $2$）後，剩下的五角柱「甲」體積為何？',
      ['$196$', '$169$', '$154$', '$136$'],
      0,
      '底面積 $= \\text{長方形面積} - \\text{直角三角形面積} = (16 \\times 8) - \\left(\\dfrac{1}{2} \\times 10 \\times 6\\right) = 128 - 30 = 98$。<br>五角柱體積 $= 98 \\times 2 = 196$（立方單位）。故選 (A)。',
      '<svg viewBox="0 0 210 110" width="210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="20,30 100,30 160,65 160,85 20,85"/><polyline points="20,85 20,100 160,100 160,85"/><polyline points="100,30 160,30 160,65" stroke-dasharray="4 3"/></g><text x="6" y="62" font-size="11" fill="currentColor">8</text><text x="85" y="110" font-size="11" fill="currentColor">16</text><text x="165" y="96" font-size="11" fill="currentColor">2</text><text x="128" y="25" font-size="11" fill="currentColor">6</text><text x="165" y="52" font-size="11" fill="currentColor">10</text></svg>'
    ),
    Q(
      '如圖為一個邊長為 $1$ 的正方體，連接頂面與側面相鄰的三條面對角線形成 $\\triangle ABC$，求 $\\angle ABC$ 的度數為何？',
      ['$45^\\circ$', '$60^\\circ$', '$85^\\circ$', '$90^\\circ$'],
      1,
      '$\\overline{AB}$、$\\overline{BC}$、$\\overline{AC}$ 皆為邊長 $1$ 的正方形對角線，故 $\\overline{AB} = \\overline{BC} = \\overline{AC} = \\sqrt{1^2+1^2} = \\sqrt{2}$。<br>$\\triangle ABC$ 為正三角形，因此 $\\angle ABC = 60^\\circ$。故選 (B)。',
      '<svg viewBox="0 0 140 130" width="140" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><rect x="30" y="40" width="60" height="60"/><polyline points="30,40 55,20 115,20 90,40"/><polyline points="115,20 115,80 90,100"/><line x1="55" y1="20" x2="90" y2="40" stroke-width="2"/><line x1="90" y1="40" x2="30" y2="100" stroke-width="2"/><line x1="55" y1="20" x2="30" y2="100" stroke-width="2" stroke-dasharray="3 3"/></g><text x="50" y="15" font-size="11" fill="currentColor">A</text><text x="94" y="42" font-size="11" fill="currentColor">B</text><text x="18" y="105" font-size="11" fill="currentColor">C</text></svg>'
    ),
    Q(
      '有甲、乙、丙三個大小相同的圓柱形杯子，杯深 $20$ 公分，且各裝有 $15$ 公分高的水。將大小相同的彈珠丟入三個杯中（甲杯 $2$ 顆，乙杯 $4$ 顆，丙杯 $6$ 顆），結果甲的水位上升到 $18$ 公分，乙、丙兩杯水滿溢出。求丙溢出的水量是乙溢出的幾倍？（98 基測二）',
      ['$1.5$', '$2$', '$3$', '$4$'],
      3,
      '由甲杯可知：$2$ 顆彈珠使水位上升 $18 - 15 = 3$ 公分，故 $1$ 顆彈珠可使水位上升 $1.5$ 公分。<br>乙杯距離杯口剩 $20 - 15 = 5$ 公分，放入 $4$ 顆彈珠等效上升 $4 \\times 1.5 = 6$ 公分，溢出水位 $= 6 - 5 = 1$ 公分。<br>丙杯放入 $6$ 顆彈珠等效上升 $6 \\times 1.5 = 9$ 公分，溢出水位 $= 9 - 5 = 4$ 公分。<br>底面積相同，故丙溢出的水量是乙的 $4 \\div 1 = 4$ 倍。故選 (D)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '在水平桌面上有甲、乙兩個內部呈圓柱形的容器，內部底面積分別為 $80\\text{ cm}^2$、$100\\text{ cm}^2$，且甲容器裝滿水，乙容器是空的。若將甲中的水全部倒入乙中，則乙中的水位高度比原先甲的水位高度低了 $8\\text{ cm}$，求甲的容積為何？（98 基測一）',
      ['$1280\\text{ cm}^3$', '$2560\\text{ cm}^3$', '$3200\\text{ cm}^3$', '$4000\\text{ cm}^3$'],
      2,
      '設甲容器的高為 $x\\text{ cm}$，水的體積不變：<br>$80x = 100(x - 8) \\Rightarrow 80x = 100x - 800 \\Rightarrow 20x = 800 \\Rightarrow x = 40$。<br>甲的容積 $= 80 \\times 40 = 3200\\text{ cm}^3$。故選 (C)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '邊長為 $2$ 的正方體，如果只能在正方體表面移動，從頂點 $A$ 走到對角頂點 $B$（中間經過一條稜線），請問最短的距離為何？',
      ['$\\sqrt{5}$', '$2\\sqrt{5}$', '$3\\sqrt{5}$', '$4\\sqrt{5}$'],
      1,
      '將正方體相鄰的兩個正方形面攤平成一個長 $2 + 2 = 4$、寬 $2$ 的長方形，連接 $A$、$B$ 的直線段即為最短路徑：<br>$\\overline{AB} = \\sqrt{4^2 + 2^2} = \\sqrt{20} = 2\\sqrt{5}$。故選 (B)。',
      '<svg viewBox="0 0 130 120" width="130" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><rect x="25" y="40" width="55" height="55"/><polyline points="25,40 50,20 105,20 80,40"/><polyline points="105,20 105,75 80,95"/></g><text x="14" y="100" font-size="11" fill="currentColor">A</text><text x="108" y="22" font-size="11" fill="currentColor">B</text><text x="14" y="72" font-size="11" fill="currentColor">2</text></svg>'
    ),
    Q(
      '已知線段 $\\overline{AB}$，以 $A$ 點為圓心，$a$ 為半徑畫一弧，然後以 $B$ 點為圓心，$b$ 為半徑畫一弧（設 $a \\ne b$），若此兩弧交於 $C$、$D$ 二點，請問直線 $CD$ 與線段 $\\overline{AB}$ 的關係為何？',
      ['$\\overleftrightarrow{CD}$ 垂直平分 $\\overline{AB}$', '$\\overleftrightarrow{CD} \\perp \\overline{AB}$，但 $\\overleftrightarrow{CD}$ 不平分 $\\overline{AB}$', '$\\overleftrightarrow{CD}$ 平分 $\\overline{AB}$，但不垂直 $\\overline{AB}$', '$\\overleftrightarrow{CD}$ 與 $\\overline{AB}$ 既不垂直也不平分'],
      1,
      '因為 $\\overline{AC} = \\overline{AD} = a$ 且 $\\overline{BC} = \\overline{BD} = b$，四邊形 $ACBD$ 為鳶形（箏形）。<br>鳶形的兩對角線互相垂直（$\\overleftrightarrow{CD} \\perp \\overline{AB}$），但因 $a \\ne b$，交點不會是 $\\overline{AB}$ 中點，故不平分。故選 (B)。'
    ),
    Q(
      '若要利用中垂線作圖將已知線段分成兩段，且兩段長度比例為 $1 : 31$，請問最少要做幾次（條）中垂線？',
      ['$4$ 次', '$5$ 次', '$6$ 次', '$31$ 次'],
      1,
      '比例 $1 : 31$ 代表需將線段平分為 $1 + 31 = 32$ 等分。<br>因為 $32 = 2^5$，每次取一半逐步逼近第 $1$ 份位置（$32 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1$），最少需作 $5$ 次中垂線。故選 (B)。'
    ),
    Q(
      '以尺規作圖，$P$ 點為直線 $L$ 外的一點，若要畫一直線通過 $P$ 點，且與 $L$ 垂直，以下是作圖的步驟，請依照正確順序排列出來：<br>甲：作 $\\overleftrightarrow{PQ}$，即為所求的直線。<br>乙：以 $P$ 點為圓心，適當長為半徑畫弧，交 $L$ 於 $A$、$B$ 兩點。<br>丙：分別以 $A$、$B$ 為圓心，大於 $\\dfrac{1}{2}\\overline{AB}$ 為半徑畫弧，兩弧交於 $Q$ 點。',
      ['乙 $\\to$ 甲 $\\to$ 丙', '甲 $\\to$ 乙 $\\to$ 丙', '丙 $\\to$ 乙 $\\to$ 甲', '乙 $\\to$ 丙 $\\to$ 甲'],
      3,
      '過直線外一點作垂線，必須先在直線 $L$ 上截出與 $P$ 等距的兩點 $A$、$B$（步驟乙），再作 $\\overline{AB}$ 的中垂線交點 $Q$（步驟丙），最後連線 $\\overleftrightarrow{PQ}$（步驟甲）。故順序為 乙 $\\to$ 丙 $\\to$ 甲，選 (D)。'
    ),
    Q(
      '已知 $\\angle ABC$，要作其角平分線，步驟如下：<br>甲：以 $B$ 點為圓心，以 $x$ 為半徑畫弧，交 $\\overline{BA}$、$\\overline{BC}$ 於 $D$、$E$ 兩點。<br>乙：分別以 $D$、$E$ 兩點為圓心，以 $y$ 為半徑畫弧，設兩弧交於 $P$ 點。<br>丙：連接 $\\overrightarrow{BP}$，則 $\\overrightarrow{BP}$ 即為所求。<br>下列有關 $x$、$y$ 的敘述何者正確？',
      ['$x$、$y$ 均有最短的限制', '$x$、$y$ 均無長度限制', '$x$ 無長度限制、$y$ 需有最短的限制', '$x$ 需有最短的限制、$y$ 無長度限制'],
      2,
      '第一步畫弧（半徑 $x$）只要能交角的兩邊即可，無最短長度限制；第二步分別以 $D$、$E$ 為圓心畫弧（半徑 $y$），為了讓兩弧能相交，半徑 $y$ 必須大於 $\\dfrac{1}{2}\\overline{DE}$，故 $y$ 有最短限制。選 (C)。'
    ),
    Q(
      '如圖，$\\overline{AB} \\perp \\overline{BC}$，$\\overrightarrow{BD}$ 為 $\\angle ABC$ 內部的一射線，若 $\\overrightarrow{BE}$ 平分 $\\angle ABD$，$\\overrightarrow{BF}$ 平分 $\\angle CBD$，求 $\\angle EBF = ?$',
      ['$35^\\circ$', '$45^\\circ$', '$55^\\circ$', '$65^\\circ$'],
      1,
      '$\\angle EBF = \\angle EBD + \\angle FBD = \\dfrac{1}{2}\\angle ABD + \\dfrac{1}{2}\\angle CBD = \\dfrac{1}{2}(\\angle ABD + \\angle CBD) = \\dfrac{1}{2} \\times 90^\\circ = 45^\\circ$。故選 (B)。',
      '<svg viewBox="0 0 160 130" width="160" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polyline points="35,20 35,105 135,105"/><line x1="35" y1="105" x2="115" y2="35"/><line x1="35" y1="105" x2="72" y2="25" stroke-dasharray="4 3"/><line x1="35" y1="105" x2="130" y2="75" stroke-dasharray="4 3"/></g><text x="22" y="24" font-size="11" fill="currentColor">A</text><text x="22" y="112" font-size="11" fill="currentColor">B</text><text x="138" y="110" font-size="11" fill="currentColor">C</text><text x="118" y="34" font-size="11" fill="currentColor">D</text><text x="72" y="22" font-size="11" fill="currentColor">E</text><text x="133" y="75" font-size="11" fill="currentColor">F</text></svg>'
    ),
    Q(
      '秀蓮要在矩形 $ABCD$ 內部正中央剪出一個一內角為 $80^\\circ$ 的菱形，她將 $ABCD$ 先上下對摺，再左右對摺（摺痕交點在右下角 $Q$），然後在右下角沿著斜線 $\\overline{PQ}$ 剪下（$P$ 在右邊界、$Q$ 在下邊界），則 $\\angle QPC$（即 $\\angle 1$）可為多少度？',
      ['$140^\\circ$ 或 $130^\\circ$', '$100^\\circ$ 或 $80^\\circ$', '$140^\\circ$ 或 $100^\\circ$', '$130^\\circ$ 或 $80^\\circ$'],
      0,
      '對摺兩次後，剪下的直角三角形 $\\triangle PQC$ 展開成菱形的四分之一，菱形兩條對角線互相垂直平分且平分內角。<br>菱形一內角為 $80^\\circ$，則另一鄰角為 $180^\\circ - 80^\\circ = 100^\\circ$，對角線將內角平分為 $40^\\circ$ 與 $50^\\circ$。<br>若 $\\angle QPC$ 內側角為 $40^\\circ$，則外補角 $\\angle 1 = 180^\\circ - 40^\\circ = 140^\\circ$；若內側角為 $50^\\circ$，則 $\\angle 1 = 180^\\circ - 50^\\circ = 130^\\circ$。故選 (A)。'
    ),
    Q(
      '有一張長 $256$ 公分、寬 $256$ 公分的正方形紙，每次對摺使長或寬減半（先對摺成 $256 \\times 128$，再對摺成 $128 \\times 128$，依此類推）。請問此張紙要對摺幾次才會變成長 $1$ 公分、寬 $1$ 公分的正方形？',
      ['$8$ 次', '$12$ 次', '$16$ 次', '$32$ 次'],
      2,
      '因為 $256 = 2^8$，長邊從 $256$ 公分折成 $1$ 公分需要對摺 $8$ 次，寬邊從 $256$ 公分折成 $1$ 公分也需要對摺 $8$ 次。<br>總共需要對摺 $8 + 8 = 16$ 次。故選 (C)。'
    ),
    Q(
      '在坐標平面上，等腰梯形 $ABCD$ 為圓 $O$ 的內接四邊形，且兩底 $\\overline{BC} \\parallel \\overline{AD} \\parallel x$ 軸，$y$ 軸為其對稱軸。若 $A$ 點坐標為 $(5, 0)$，$C$ 點坐標為 $(-3, 4)$，請問 $\\overline{BC}$ 的長度為何？',
      ['$4$', '$5$', '$6$', '$7$'],
      2,
      '因為 $y$ 軸為線對稱圖形的對稱軸，$B$ 與 $C(-3, 4)$ 關於 $y$ 軸對稱，故 $B$ 點坐標為 $(3, 4)$。<br>$\\overline{BC} = |3 - (-3)| = 6$。故選 (C)。'
    ),
    Q(
      '下列四個等腰三角形的頂角，哪一種等腰三角形「無法」用繞頂點旋轉複製的方式來拼出一個完整的正多邊形？',
      ['$35^\\circ$', '$40^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      0,
      '若能繞頂點旋轉拼出完整正多邊形，頂角度數必須能整除 $360^\\circ$（$360^\\circ \\div 40^\\circ = 9$ 邊形、$360^\\circ \\div 60^\\circ = 6$ 邊形、$360^\\circ \\div 90^\\circ = 4$ 邊形）。<br>只有 $35^\\circ$ 無法整除 $360^\\circ$，故選 (A)。'
    ),
    Q(
      '有一個線對稱圖形，$A$、$B$ 兩點是對稱點，$C$、$D$ 兩點也是對稱點（皆不在對稱軸上）。<br>甲說：$\\overline{AB}$ 平行於 $\\overline{CD}$。<br>乙說：$\\overline{AB}$ 垂直於對稱軸。<br>丙說：$\\overline{AC}$ 和 $\\overline{BD}$ 的長度相等。<br>丁說：對稱軸會經過 $\\overline{AB}$ 的中點，也會經過 $\\overline{CD}$ 的中點。<br>請問誰的說法是正確的？',
      ['只有甲、乙的說法正確', '只有甲、丁的說法正確', '只有甲的說法正確', '四個人的說法都正確'],
      3,
      '對稱軸垂直平分對稱點連線段，故 $\\overline{AB}$ 與 $\\overline{CD}$ 皆垂直於對稱軸（乙正確），同一平面垂直於同一直線的兩線段互相平行（甲正確），且對稱軸必過兩線段中點（丁正確）；又四邊形 $ABDC$ 為等腰梯形（或矩形），兩腰 $\\overline{AC} = \\overline{BD}$（丙正確）。四人都正確，選 (D)。'
    ),
    Q(
      '已知 $\\overline{AB} = 10$，要用尺規作圖畫出 $\\overline{AB}$ 的中垂線時，分別以 $A$、$B$ 為圓心畫弧，試問下列哪一個「不可能」為其半徑？',
      ['$5$', '$6$', '$7$', '$8$'],
      0,
      '作中垂線時，所取半徑必須大於 $\\dfrac{1}{2}\\overline{AB} = 5$，兩弧才會有兩個交點；若取半徑為 $5$，兩弧僅相切於一點，無法決定直線。故選 (A)。'
    ),
    Q(
      '已知 $C$ 為 $\\overline{AB}$ 的中點，$D$ 為 $\\overline{AC}$ 的中點，$E$ 為 $\\overline{CD}$ 的中點，$F$ 為 $\\overline{BC}$ 的中點，則 $\\overline{EF} : \\overline{AB} = ?$',
      ['$\\dfrac{1}{6}$', '$\\dfrac{3}{4}$', '$\\dfrac{3}{8}$', '$\\dfrac{4}{9}$'],
      2,
      '設 $\\overline{AB} = 1$：$\\overline{AC} = \\overline{CB} = \\dfrac{1}{2}$；$\\overline{CD} = \\dfrac{1}{4}$；$\\overline{EC} = \\dfrac{1}{8}$；$\\overline{CF} = \\dfrac{1}{4}$。<br>$\\overline{EF} = \\overline{EC} + \\overline{CF} = \\dfrac{1}{8} + \\dfrac{1}{4} = \\dfrac{3}{8}$，故 $\\overline{EF} : \\overline{AB} = \\dfrac{3}{8}$。選 (C)。'
    ),
    Q(
      '如圖，等腰梯形 $ABCD$ 中，$\\overline{AD} = 5$，$\\overline{AB} = \\overline{CD} = 7$，$\\overline{BC} = 13$，且 $\\overline{CD}$ 之中垂線 $L$ 交 $\\overline{BC}$ 於 $P$ 點，連接 $\\overline{PD}$。求四邊形 $ABPD$ 的周長為何？（95 基測一）',
      ['$24$', '$25$', '$26$', '$27$'],
      1,
      '因為 $L$ 為 $\\overline{CD}$ 的中垂線，且 $P$ 在 $L$ 上，所以 $\\overline{PD} = \\overline{PC}$。<br>四邊形 $ABPD$ 周長 $= \\overline{AB} + \\overline{BP} + \\overline{PD} + \\overline{AD} = \\overline{AB} + (\\overline{BP} + \\overline{PC}) + \\overline{AD} = 7 + 13 + 5 = 25$。故選 (B)。',
      '<svg viewBox="0 0 200 100" width="200" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="1.5"><polygon points="60,25 130,25 170,80 20,80"/><line x1="115" y1="80" x2="130" y2="25"/><line x1="95" y1="92" x2="165" y2="35" stroke-dasharray="4 3"/></g><text x="50" y="22" font-size="11" fill="currentColor">A</text><text x="132" y="22" font-size="11" fill="currentColor">D</text><text x="10" y="85" font-size="11" fill="currentColor">B</text><text x="174" y="85" font-size="11" fill="currentColor">C</text><text x="110" y="94" font-size="11" fill="currentColor">P</text><text x="168" y="36" font-size="11" fill="currentColor">L</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '$\\angle A$ 的兩邊分別與圓相切於 $B$、$C$ 兩點。以下是甲、乙兩人找出圓心的作法：<br>甲：(1) 過 $B$ 點作一直線 $L$ 垂直直線 $AB$。(2) 連接 $\\overline{BC}$，作 $\\overline{BC}$ 中垂線交 $L$ 於 $O$ 點，$O$ 點即為所求。<br>乙：(1) 作 $\\angle A$ 的平分線 $L$。(2) 以 $A$ 為圓心，$\\overline{AB}$ 長為半徑畫弧交 $L$ 於 $O$ 點，$O$ 點即為所求。<br>對於兩人的做法，下列哪一個判斷是正確的？（97 基測二）',
      ['兩人都正確', '兩人都錯誤', '甲正確，乙錯誤', '甲錯誤，乙正確'],
      2,
      '過切點垂直切線的直線必過圓心，弦的中垂線也必過圓心，兩直線交點即為圓心，故甲正確。<br>$\\triangle OAB$ 為直角三角形（$\\angle OBA = 90^\\circ$），斜邊 $\\overline{OA} > \\overline{AB}$，故以 $A$ 為圓心、$\\overline{AB}$ 為半徑畫弧不會交到圓心 $O$，乙錯誤。選 (C)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '$\\overline{AD}$ 為圓 $O$ 的直徑。甲、乙兩人想在圓上找 $B$、$C$ 兩點，作一個正三角形 $ABC$，其作法如下：<br>甲：(1) 作 $\\overline{OD}$ 中垂線，交圓於 $B$、$C$ 兩點。(2) 連 $\\overline{AB}$、$\\overline{AC}$，$\\triangle ABC$ 即為所求。<br>乙：(1) 以 $D$ 為圓心，$\\overline{OD}$ 長為半徑畫弧，交圓於 $B$、$C$ 兩點。(2) 連 $\\overline{AB}$、$\\overline{BC}$、$\\overline{CA}$，$\\triangle ABC$ 即為所求。<br>對於甲、乙兩人的作法，下列判斷何者正確？（97 基測一）',
      ['甲、乙皆正確', '甲、乙皆錯誤', '甲正確、乙錯誤', '甲錯誤、乙正確'],
      0,
      '甲的作法中，$\\overline{BC}$ 為 $\\overline{OD}$ 中垂線，故 $\\overline{BO} = \\overline{BD} = \\overline{OD}$（半徑），$\\triangle OBD$ 與 $\\triangle OCD$ 皆為正三角形；乙直接以 $D$ 為圓心、半徑 $\\overline{OD}$ 畫弧，同樣得到 $\\overline{BD} = \\overline{DO} = \\overline{BO}$。<br>兩者皆使 $\\angle BOC = 120^\\circ$，圓周角 $\\angle BAC = 60^\\circ$，且 $\\overline{AB} = \\overline{AC}$，故 $\\triangle ABC$ 皆為正三角形。甲、乙皆正確，選 (A)。',
      '',
      '歷屆基測題'
    ),
    Q(
      '在同一平面上，一角的兩邊分別平行於另一角之兩邊，則此兩角角度的關係為下列何者？',
      ['相等', '互補或互餘', '相等或互餘', '相等或互補'],
      3,
      '同一平面上，兩角的兩邊分別互相平行時，若方向相同（或皆相反）則兩角相等；若一邊同向、另一邊反向，則兩角互補。故選 (D)。'
    ),
    Q(
      '在 $\\triangle ABC$ 中，已知直線 $L$ 為 $\\overline{BC}$ 之垂直平分線交 $\\overline{BC}$ 於 $D$，直線 $M$ 為 $\\overline{BD}$ 之垂直平分線交 $\\overline{BD}$ 於 $E$ 點，則 $\\triangle ABE$ 面積 $: \\triangle ACD$ 面積之比為何？',
      ['$1 : 4$', '$1 : 3$', '$1 : 2$', '$1 : 1$'],
      2,
      '$D$ 為 $\\overline{BC}$ 中點，故 $\\overline{BD} = \\overline{CD}$；$E$ 為 $\\overline{BD}$ 中點，令 $\\overline{BE} = \\overline{ED} = k$，則 $\\overline{CD} = 2k$。<br>$\\triangle ABE$ 與 $\\triangle ACD$ 同高（皆為 $A$ 到 $\\overline{BC}$ 的距離），面積比等於底邊比 $= k : 2k = 1 : 2$。故選 (C)。'
    ),
    Q(
      '已知直線 $CE$ 為 $\\overline{AB}$ 的中垂線，且交 $\\overline{AB}$ 於 $D$ 點（$C$ 在 $\\overline{AB}$ 上方），則下列敘述有幾個是正確的？<br>(甲) 以 $A$ 點為圓心，$\\overline{AB}$ 為半徑畫圓，則圓必通過 $C$ 點。<br>(乙) 以 $B$ 點為圓心，$\\overline{AC}$ 為半徑畫圓，則圓必通過 $C$ 點。<br>(丙) 以 $C$ 點為圓心，$\\overline{BC}$ 為半徑畫圓，則圓必通過 $A$ 點。<br>(丁) 以 $D$ 點為圓心，$\\overline{AD}$ 為半徑畫圓，則圓必通過 $B$ 點。',
      ['甲、乙', '乙、丙', '甲、丙、丁', '乙、丙、丁'],
      3,
      '因為 $C$ 在 $\\overline{AB}$ 中垂線上，所以 $\\overline{AC} = \\overline{BC}$；又 $D$ 為 $\\overline{AB}$ 中點，所以 $\\overline{AD} = \\overline{BD}$。<br>(甲) $\\overline{AC}$ 不一定等於 $\\overline{AB}$，故不一定通過 $C$ 點；(乙) $\\overline{BC} = \\overline{AC}$，必通過；(丙) $\\overline{CA} = \\overline{CB}$，必通過；(丁) $\\overline{DB} = \\overline{DA}$，必通過。共乙、丙、丁正確，選 (D)。'
    ),
    Q(
      '已知 $A$、$B$ 兩點在直線 $L$ 的兩側，且 $\\overline{AB}$ 中點不在 $L$ 上，則最多可在直線 $L$ 上找到幾個交點 $C$，使 $\\triangle ABC$ 為等腰三角形？',
      ['$2$', '$3$', '$5$', '$6$'],
      2,
      '分類討論等腰三角形的頂點：<br>(1) 以 $C$ 為頂點（$\\overline{CA} = \\overline{CB}$）：作 $\\overline{AB}$ 中垂線交 $L$ 於 $1$ 點。<br>(2) 以 $A$ 為頂點（$\\overline{AB} = \\overline{AC}$）：以 $A$ 為圓心、$\\overline{AB}$ 為半徑畫圓，交 $L$ 於 $2$ 點。<br>(3) 以 $B$ 為頂點（$\\overline{BA} = \\overline{BC}$）：以 $B$ 為圓心、$\\overline{AB}$ 為半徑畫圓，交 $L$ 於 $2$ 點。<br>因為 $\\overline{AB}$ 中點不在 $L$ 上，上述交點均不共線且不重合，最多共 $1 + 2 + 2 = 5$ 個。故選 (C)。'
    ),
    Q(
      '在正方形 $ABCD$ 中，作 $\\overline{AD}$ 之中垂線 $L$ 交 $\\overline{BC}$ 於 $E$ 點，連接 $\\overline{AE}$，再作 $\\overline{AE}$ 之中垂線 $M$，若 $M$ 與 $L$ 交於 $P$ 點，請問下列敘述何者「錯誤」？',
      ['$\\overline{PA} = \\overline{PD}$', '$\\overline{PA} = \\overline{PE}$', '$\\overline{PD} = \\overline{PC}$', '$\\overline{PE} = \\overline{PD}$'],
      2,
      '$P$ 在 $\\overline{AD}$ 中垂線 $L$ 上，故 $\\overline{PA} = \\overline{PD}$；又 $P$ 在 $\\overline{AE}$ 中垂線 $M$ 上，故 $\\overline{PA} = \\overline{PE}$。<br>因此 $\\overline{PA} = \\overline{PD} = \\overline{PE}$（(A)、(B)、(D) 皆正確），但 $P$ 不在 $\\overline{CD}$ 中垂線上，$\\overline{PD} \\ne \\overline{PC}$。故錯誤的是 (C)。'
    )
  ];

  window.MATH_SUP.math15 = { tips, questions };
})();
