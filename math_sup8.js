/* Unit 8 比與比例式・外掛補充包（math_sup8.js）
 * 來源對照：參考書《KO基測數學總複習》第 7 單元〈比與比例式・正反比・線型函數〉
 * 處理說明：已轉換為新版 window.MATH_SUP.math8 = { tips, questions } 標準外掛格式，並保留全部 SVG 圖形。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const tips = [
    '<b>連比分配公式：</b>若 $a:b:c=m:n:p$ 且 $a+b+c=S$，則 $a=\\dfrac{m}{m+n+p}S$、$b=\\dfrac{n}{m+n+p}S$、$c=\\dfrac{p}{m+n+p}S$。',
    '<b>比例式的等式設 $k$ 技巧：</b>遇到分數連等式 $\\dfrac{x}{a}=\\dfrac{y}{b}=\\dfrac{z}{c}=k$，直接設 $x=ak,\\ y=bk,\\ z=ck$；遇到積連等式 $ax=by=cz=k$，設 $x=\\dfrac{k}{a},\\ y=\\dfrac{k}{b},\\ z=\\dfrac{k}{c}$。',
    '<b>正比與反比的式子判別：</b><br>① <b>正比：</b>$y=kx$（$k\\neq 0$），圖形為通過原點的斜直線；注意 $y=2x+3=2\\left(x+\\dfrac{3}{2}\\right)$ 代表 $y$ 與 $\\left(x+\\dfrac{3}{2}\\right)$ 成正比，而非 $y$ 與 $x$ 成正比。<br>② <b>反比：</b>$xy=k$（$k\\neq 0$），如 $3xy+5=0\\Rightarrow xy=-\\dfrac{5}{3}$、$2xy-3=0\\Rightarrow xy=\\dfrac{3}{2}$ 皆為反比關係。',
    '<b>速率與正反比關係（$s=v\\times t$）：</b><br>① 距離 $s$ 固定 $\\Rightarrow$ 速率 $v$ 與時間 $t$ 成<b>反比</b>（$v_1:v_2=t_2:t_1$）。<br>② 速率 $v$ 固定 $\\Rightarrow$ 距離 $s$ 與時間 $t$ 成<b>正比</b>。<br>③ 時間 $t$ 固定 $\\Rightarrow$ 距離 $s$ 與速率 $v$ 成<b>正比</b>。',
    '<b>函數的概念與線型函數補充：</b><br>① <b>函數定義：</b>給定一個 $x$ 值，<b>恰有一個</b> $y$ 值與之對應（一對一或多對一皆為函數；一對多或一對無則<b>不是</b>函數）。<br>② <b>圖形判別（鉛直線檢驗）：</b>任作一條平行 $y$ 軸的鉛直線，若與圖形交點<b>不超過 1 個</b>即為函數圖形；若有 2 個以上交點則非函數（如圓形、開口向左／右的拋物線、鉛直線本身）。<br>③ <b>線型函數 $f(x)=ax+b$：</b>$a\\neq 0$ 為一次函數（斜直線）；$a=0$ 為常數函數（水平線，$b=0$ 時為零函數即 $x$ 軸）。',
    '<b>正比常數項陷阱：</b>正比必須滿足 $y=kx$（無常數項）；若 $y=2x+3$，則 $y$ 不是與 $x$ 成正比，而是與 $\\left(x+\\dfrac{3}{2}\\right)$ 成正比。',
    '<b>正反比增減方向陷阱：</b>$x,y$ 成正比時，$x$ 愈大 $y$ <b>不一定</b>愈大（例如 $y=-x$，$x$ 愈大 $y$ 反而愈小）；同理 $xy=-1$ 成反比時，$x$ 愈大 $y$ <b>不一定</b>愈小。',
    '<b>「$y$ 是否為 $x$ 的函數」速判：</b>看到 $y^2=\\dots$（如 $x^2+y^2=2$、$y^2=5x$、$\\dfrac{x^2}{3}+\\dfrac{y^2}{4}=1$），開根號後 $y=\\pm\\sqrt{\\dots}$ 會出現一對二，<b>不是</b> $x$ 的函數！反之 $y=x^2$ 或 $y=|x|$ 一個 $x$ 只對到一個 $y$，<b>是</b>函數。',
    '<b>鉛直線與水平線函數判別：</b>鉛直線（如 $x=3$）與 $x$ 軸垂直，一個 $x$ 對應無限多個 $y$，<b>不是</b>函數圖形；水平線（$y=b$）則是常數函數圖形。',
    '<b>函數圖形通過原點條件：</b>函數圖形通過原點 $(0,0)$ 的條件是代入 $x=0$ 得 $y=0$，且 $x=0$ 必須有意義（如 $y=\\dfrac{500}{x}$ 在 $x=0$ 無意義，不通過原點）。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup8-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '已知 $\\triangle ABC$ 的 $\\angle A:\\angle B:\\angle C=2:2:5$，則 $\\triangle ABC$ 為哪一種三角形？',
      ['直角三角形', '鈍角三角形', '銳角三角形', '正三角形'],
      1,
      '最大角 $\\angle C=180^\\circ\\times\\dfrac{5}{2+2+5}=180^\\circ\\times\\dfrac{5}{9}=100^\\circ>90^\\circ$，故 $\\triangle ABC$ 為鈍角三角形。'
    ),
    Q(
      '若 $8(y+z)=6(z+x)=4(x+y)$，則 $x:y:z=$？',
      ['$5:7:1$', '$5:1:7$', '$7:5:1$', '$7:1:5$'],
      2,
      '同除以 $[8,6,4]=24$ 得 $\\dfrac{y+z}{3}=\\dfrac{z+x}{4}=\\dfrac{x+y}{6}=r$。三式相加 $2(x+y+z)=13r\\Rightarrow x+y+z=\\dfrac{13}{2}r$。分別減去三式得 $x=\\dfrac{7}{2}r,\\ y=\\dfrac{5}{2}r,\\ z=\\dfrac{1}{2}r$，故 $x:y:z=7:5:1$。'
    ),
    Q(
      '下列何式表示 $x$ 與 $y$ 成反比？',
      ['$2x-4y=7$', '$x-5y=0$', '$\\dfrac{y}{x}=5$', '$3xy+5=0$'],
      3,
      '反比關係式為 $xy=k$（$k\\neq 0$）。(D) $3xy+5=0\\Rightarrow xy=-\\dfrac{5}{3}$，符合反比關係；(B)(C) 為正比關係；(A) 非正比亦非反比。'
    ),
    Q(
      '若 $y$ 與 $(x+a)$ 成反比，當 $x=2$ 時，$y=3$；且當 $y=2$ 時，$x=1$，求 $a$ 之值為何？',
      ['$-4$', '$-2$', '$2$', '$4$'],
      0,
      '設 $(x+a)y=k$。將 $(2,3)$ 與 $(1,2)$ 分別代入得 $(2+a)\\times 3=(1+a)\\times 2\\Rightarrow 6+3a=2+2a\\Rightarrow a=-4$。'
    ),
    Q(
      '若 $x$ 與 $y$ 是兩個變數，且滿足 $y=2x+3$，則下列敘述何者正確？',
      ['$y$ 與 $x$ 成正比', '$y$ 與 $x$ 成反比', '$y$ 與 $\\left(x+\\dfrac{3}{2}\\right)$ 成正比', '$y$ 與 $(x+3)$ 成正比'],
      2,
      '將右式提出公因數 $2$：$y=2x+3=2\\left(x+\\dfrac{3}{2}\\right)$，符合 $y=k\\cdot X$（$k=2$）的形式，故 $y$ 與 $\\left(x+\\dfrac{3}{2}\\right)$ 成正比。'
    ),
    Q(
      '高鐵列車從臺中烏日站出發，若時速 $270$ 公里，則 $45$ 分鐘可到達臺北站。但因列車延誤 $15$ 分鐘出發，請問駕駛應將時速提升為多少公里，才能如期到達臺北站呢？（假設高鐵極速可達 $450$ 公里）',
      ['$400$', '$405$', '$410$', '$415$'],
      1,
      '距離固定，時速與行駛時間成反比：$270\\times 45=x\\times(45-15)\\Rightarrow 30x=270\\times 45\\Rightarrow x=9\\times 45=405$（公里）。'
    ),
    Q(
      '試求 $\\dfrac{4}{3}:\\dfrac{3x}{2}=4:6$ 的 $x$ 為何？',
      ['$\\dfrac{3}{4}$', '$\\dfrac{4}{3}$', '$1\\dfrac{1}{4}$', '$1\\dfrac{2}{3}$'],
      1,
      '內項乘積等於外項乘積：$\\dfrac{3x}{2}\\times 4=\\dfrac{4}{3}\\times 6\\Rightarrow 6x=8\\Rightarrow x=\\dfrac{8}{6}=\\dfrac{4}{3}$。'
    ),
    Q(
      '若 $x$ 與 $y$ 不為零，且 $3x=4y$，求 $(x^2+y^2):(x^2-y^2)$ 之比值為何？',
      ['$\\dfrac{7}{25}$', '$-\\dfrac{7}{25}$', '$\\dfrac{25}{7}$', '$-\\dfrac{25}{7}$'],
      2,
      '由 $3x=4y$ 得 $x:y=4:3$，設 $x=4r,\\ y=3r$（$r\\neq 0$）。所求比值 $=\\dfrac{16r^2+9r^2}{16r^2-9r^2}=\\dfrac{25r^2}{7r^2}=\\dfrac{25}{7}$。'
    ),
    Q(
      '若 $\\dfrac{3x-4}{y+15}=k$，當 $x=2$ 時，則 $y=3$，若當 $y=12$，則 $x$ 為何？',
      ['$-\\dfrac{5}{3}$', '$-\\dfrac{7}{3}$', '$\\dfrac{5}{3}$', '$\\dfrac{7}{3}$'],
      3,
      '將 $x=2,y=3$ 代入得 $k=\\dfrac{3\\times 2-4}{3+15}=\\dfrac{2}{18}=\\dfrac{1}{9}$。當 $y=12$ 時，$\\dfrac{3x-4}{12+15}=\\dfrac{1}{9}\\Rightarrow \\dfrac{3x-4}{27}=\\dfrac{1}{9}\\Rightarrow 3x-4=3\\Rightarrow x=\\dfrac{7}{3}$。'
    ),
    Q(
      '已知 $x$、$y$ 滿足反比關係：當 $x=1$ 時 $y=12$，$x=2$ 時 $y=6$，$x=3$ 時 $y=4$，$x=4$ 時 $y=3$，則當 $x=9$ 時，$y$ 為下列何者？',
      ['$\\dfrac{3}{4}$', '$\\dfrac{4}{3}$', '$\\dfrac{2}{5}$', '$\\dfrac{5}{2}$'],
      1,
      '觀察對應值乘積 $xy=1\\times 12=2\\times 6=3\\times 4=12$，當 $x=9$ 時，$9y=12\\Rightarrow y=\\dfrac{12}{9}=\\dfrac{4}{3}$。'
    ),
    Q(
      '設 $a$、$b$ 兩正數的差、和與積之比為 $1:4:15$，求此兩數之和為多少？',
      ['$12$', '$14$', '$16$', '$18$'],
      2,
      '設 $a-b=r,\\ a+b=4r,\\ ab=15r$（$r\\neq 0$）。由前兩式解得 $a=\\dfrac{5}{2}r,\\ b=\\dfrac{3}{2}r$，代入第三式得 $\\dfrac{15}{4}r^2=15r\\Rightarrow r=4$。故兩數之和 $a+b=4r=16$。'
    ),
    Q(
      '若 $10(b+c)=12(c+a)=15(a+b)$，求 $a:b:c=$？',
      ['$2:5:8$', '$3:7:8$', '$2:7:9$', '$3:5:7$'],
      3,
      '令 $10(b+c)=12(c+a)=15(a+b)=60k$，則 $b+c=6k,\\ c+a=5k,\\ a+b=4k$。三式相加 $2(a+b+c)=15k\\Rightarrow a+b+c=7.5k$，分別相減得 $a=1.5k,\\ b=2.5k,\\ c=3.5k$，故 $a:b:c=3:5:7$。'
    ),
    Q(
      '$10$ 公斤的蘋果含鉀 $1120$ 毫克，含鈉 $7$ 毫克，則 $10$ 磅的蘋果中，鉀和鈉的重量比值為何？（$1$ 磅 $=0.45$ 公斤）',
      ['$160$', '$72$', '$356$', '$270$'],
      0,
      '同一種蘋果無論重量多少（$10$ 公斤或 $10$ 磅），內部成分的重量比例不變，故鉀與鈉的比值 $=\\dfrac{1120}{7}=160$。'
    ),
    Q(
      '過年時，爸媽要粉刷牆壁，爸爸用 $9$ 罐白漆與 $6$ 罐紅漆調和，媽媽用 $14$ 罐白漆與 $10$ 罐紅漆調和，試問誰調和的漆比較淺呢？',
      ['爸爸', '媽媽', '一樣深淺', '要實際調和才知，無法用算的'],
      0,
      '比較紅漆對白漆的比值（紅漆比例愈低愈淺）：爸爸為 $\\dfrac{6}{9}=\\dfrac{2}{3}=\\dfrac{14}{21}$，媽媽為 $\\dfrac{10}{14}=\\dfrac{5}{7}=\\dfrac{15}{21}$。因為 $\\dfrac{2}{3}<\\dfrac{5}{7}$，爸爸紅漆比例較低，調的漆比較淺。'
    ),
    Q(
      '有甲、乙、丙三數，其中 $\\text{甲}\\times\\text{乙}=108$，$\\text{甲}\\times\\text{丙}=270$，求 $2\\times\\text{乙}:5\\times\\text{丙}=$？（98 基測二）',
      ['$2:3$', '$3:5$', '$5:3$', '$4:25$'],
      3,
      '由已知得 $\\text{乙}=\\dfrac{108}{\\text{甲}}$，$\\text{丙}=\\dfrac{270}{\\text{甲}}$，故 $\\text{乙}:\\text{丙}=108:270=2:5$。所求 $2\\times\\text{乙}:5\\times\\text{丙}=(2\\times 2):(5\\times 5)=4:25$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '某校一年級有 $64$ 人，分成甲、乙、丙三隊，其人數比為 $4:5:7$。若由外校轉入 $1$ 人加入乙隊，則後來乙與丙的人數比為何？（98 基測一）',
      ['$3:4$', '$4:5$', '$5:6$', '$6:7$'],
      0,
      '設原有甲 $4r$ 人、乙 $5r$ 人、丙 $7r$ 人，$4r+5r+7r=16r=64\\Rightarrow r=4$。原來乙有 $20$ 人、丙有 $28$ 人；轉入 $1$ 人後乙為 $21$ 人，後來乙：丙 $=21:28=3:4$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '二年級學生共有 $540$ 人，某次露營有 $81$ 人沒有參加，則沒參加露營人數和全部二年級學生人數的比值為何？（97 基測一）',
      ['$\\dfrac{3}{20}$', '$\\dfrac{20}{17}$', '$\\dfrac{17}{20}$', '$\\dfrac{3}{17}$'],
      0,
      '比值 $=\\dfrac{81}{540}=\\dfrac{9}{60}=\\dfrac{3}{20}$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '如圖為甲、乙兩個長方體，依圖中所給的邊長長度（單位：公分）：甲長 $6$、寬 $3$、高 $4$；乙長 $2$、寬 $3$、高 $8$，計算甲體積與乙體積的比值為何？（96 基測二）',
      ['$1$', '$1.5$', '$2$', '$2.5$'],
      1,
      '$\\dfrac{\\text{甲體積}}{\\text{乙體積}}=\\dfrac{6\\times 3\\times 4}{2\\times 3\\times 8}=\\dfrac{72}{48}=\\dfrac{3}{2}=1.5$。',
      "<svg viewBox='0 0 260 120' width='260' height='120' xmlns='http://www.w3.org/2000/svg'><rect x='20' y='45' width='70' height='50' fill='#dbeafe' stroke='#1d4ed8'/><polygon points='20,45 40,28 110,28 90,45' fill='#bfdbfe' stroke='#1d4ed8'/><polygon points='90,45 110,28 110,78 90,95' fill='#93c5fd' stroke='#1d4ed8'/><text x='50' y='110' font-size='11' fill='currentColor'>6</text><text x='104' y='40' font-size='11' fill='currentColor'>3</text><text x='95' y='75' font-size='11' fill='currentColor'>4</text><text x='48' y='73' font-size='12' font-weight='bold' fill='#1e3a8a'>甲</text><rect x='160' y='20' width='32' height='80' fill='#fef3c7' stroke='#b45309'/><polygon points='160,20 180,6 212,6 192,20' fill='#fde68a' stroke='#b45309'/><polygon points='192,20 212,6 212,86 192,100' fill='#fcd34d' stroke='#b45309'/><text x='172' y='114' font-size='11' fill='currentColor'>2</text><text x='205' y='18' font-size='11' fill='currentColor'>3</text><text x='216' y='58' font-size='11' fill='currentColor'>8</text><text x='170' y='63' font-size='12' font-weight='bold' fill='#78350f'>乙</text></svg>",
      '歷屆基測題'
    ),
    Q(
      '已知圖中一個大長方形被十字線分割成四塊小長方形，面積分別是左上 $x$、右上 $y$、左下 $5$、右下 $10$，試求出 $\\dfrac{y-x}{y+x}$ 為何呢？',
      ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{5}$'],
      1,
      '上下兩列高相同時，左右面積比等於底邊比，故 $x:y=5:10=1:2$，即 $y=2x$。代入得 $\\dfrac{y-x}{y+x}=\\dfrac{2x-x}{2x+x}=\\dfrac{x}{3x}=\\dfrac{1}{3}$。',
      "<svg viewBox='0 0 180 110' width='180' height='110' xmlns='http://www.w3.org/2000/svg'><rect x='20' y='15' width='140' height='80' fill='none' stroke='currentColor' stroke-width='1.5'/><line x1='70' y1='15' x2='70' y2='95' stroke='currentColor' stroke-width='1.5'/><line x1='20' y1='55' x2='160' y2='55' stroke='currentColor' stroke-width='1.5'/><text x='42' y='39' font-size='13' fill='currentColor'>x</text><text x='110' y='39' font-size='13' fill='currentColor'>y</text><text x='42' y='80' font-size='13' fill='currentColor'>5</text><text x='106' y='80' font-size='13' fill='currentColor'>10</text></svg>"
    ),
    Q(
      '下列哪一個式子<b>不可</b>用來表示 $y$ 是 $x$ 的函數呢？',
      ['$y=5$', '$2x-3=y$', '$\\dfrac{x^2}{3}+\\dfrac{y^2}{4}=1$', '$y=3x^2-1$'],
      2,
      '(C) $\\dfrac{x^2}{3}+\\dfrac{y^2}{4}=1\\Rightarrow y=\\pm\\sqrt{4-\\dfrac{4}{3}x^2}$，當 $x=0$ 時 $y=\\pm 2$（一對二），不符合函數定義。'
    ),
    Q(
      '下列各圖中，何者為「$y$ 是 $x$ 的函數」之圖形？',
      ['(A) 斜直線', '(B) 圓形', '(C) 鉛直線', '(D) 折線（向右開口）'],
      0,
      '作平行 $y$ 軸的鉛直線檢驗：只有 (A) 與任一條鉛直線恰交於 $1$ 點，為函數圖形；(B)(D) 會有 $2$ 個以上交點，(C) 鉛直線本身有無窮多個交點。',
      "<svg viewBox='0 0 360 100' width='360' height='100' xmlns='http://www.w3.org/2000/svg'><g transform='translate(5,5)'><text x='2' y='12' font-size='11' fill='currentColor'>(A)</text><line x1='10' y1='75' x2='75' y2='75' stroke='currentColor'/><line x1='30' y1='10' x2='30' y2='85' stroke='currentColor'/><line x1='15' y1='65' x2='70' y2='20' stroke='#2563eb' stroke-width='2'/></g><g transform='translate(95,5)'><text x='2' y='12' font-size='11' fill='currentColor'>(B)</text><line x1='10' y1='75' x2='75' y2='75' stroke='currentColor'/><line x1='25' y1='10' x2='25' y2='85' stroke='currentColor'/><circle cx='48' cy='45' r='20' fill='none' stroke='#2563eb' stroke-width='2'/></g><g transform='translate(185,5)'><text x='2' y='12' font-size='11' fill='currentColor'>(C)</text><line x1='10' y1='75' x2='75' y2='75' stroke='currentColor'/><line x1='25' y1='10' x2='25' y2='85' stroke='currentColor'/><line x1='50' y1='15' x2='50' y2='82' stroke='#2563eb' stroke-width='2'/></g><g transform='translate(275,5)'><text x='2' y='12' font-size='11' fill='currentColor'>(D)</text><line x1='10' y1='75' x2='75' y2='75' stroke='currentColor'/><line x1='25' y1='10' x2='25' y2='85' stroke='currentColor'/><polyline points='60,15 35,35 60,50 35,68' fill='none' stroke='#2563eb' stroke-width='2'/></g></svg>"
    ),
    Q(
      '坐標平面上三個一次函數圖形：$f(x)=ax+b$ 交 $y$ 軸於原點 $(0,0)$，$g(x)=cx+d$ 交 $y$ 軸於正半軸，$h(x)=ex+k$ 交 $y$ 軸於原點上方、$g(x)$ 下方，則 $b$、$d$、$k$ 的大小關係為何？',
      ['$b>d>k$', '$b>k>d$', '$d>b>k$', '$d>k>b$'],
      3,
      '線型函數與 $y$ 軸交點的 $y$ 坐標即為常數項（$x=0$ 時的函數值）：$g(0)=d$ 在最上方，$h(0)=k$ 次之，$f(0)=b=0$ 在原點，故 $d>k>b$。',
      "<svg viewBox='0 0 180 140' width='180' height='140' xmlns='http://www.w3.org/2000/svg'><line x1='20' y1='100' x2='160' y2='100' stroke='currentColor'/><line x1='70' y1='15' x2='70' y2='130' stroke='currentColor'/><line x1='30' y1='125' x2='130' y2='25' stroke='#2563eb' stroke-width='1.8'/><line x1='25' y1='25' x2='150' y2='115' stroke='#dc2626' stroke-width='1.8'/><line x1='25' y1='50' x2='145' y2='125' stroke='#16a34a' stroke-width='1.8'/><text x='125' y='23' font-size='11' fill='#2563eb'>f(x)</text><text x='138' y='98' font-size='11' fill='#dc2626'>g(x)</text><text x='135' y='132' font-size='11' fill='#16a34a'>h(x)</text></svg>"
    ),
    Q(
      '甲：$y=\\dfrac{500}{x}$，乙：$3x-9y=0$，丙：$y=x$，丁：$y=2x^2$，戊：$y=3x+1$，上述五個函數中，函數圖形通過原點 $(0,0)$ 的有幾個？',
      ['$1$', '$2$', '$3$', '$4$'],
      2,
      '將 $x=0$ 代入檢查是否得 $y=0$：甲分母不可為 $0$（不通過）；乙得 $0=0$（通過）；丙得 $y=0$（通過）；丁得 $y=0$（通過）；戊得 $y=1$（不通過）。共乙、丙、丁 $3$ 個。'
    ),
    Q(
      '根據自然課本所提到的溫度變化，由地面算起，每升高 $100$ 公尺，氣溫下降 $0.6^\\circ\\text{C}$，若目前地面上的溫度是 $26^\\circ\\text{C}$，海拔 $x$ 公尺的高山上是 $y^\\circ\\text{C}$。請寫出 $y$ 與 $x$ 的關係並求出在海拔 $3000$ 公尺的高山上氣溫多少 $^\\circ\\text{C}$？',
      ['$y=26+0.006x$，$18^\\circ\\text{C}$', '$y=26-0.006x$，$8^\\circ\\text{C}$', '$y=26+0.06x$，$18^\\circ\\text{C}$', '$y=26-0.06x$，$8^\\circ\\text{C}$'],
      1,
      '每升高 $1$ 公尺下降 $\\dfrac{0.6}{100}=0.006^\\circ\\text{C}$，故 $y=26-0.006x$。將 $x=3000$ 代入得 $y=26-0.006\\times 3000=26-18=8\\ (^\\circ\\text{C})$。'
    ),
    Q(
      '喜樂國中第二次段考數學成績低落，史老師利用線型函數 $y=ax+b$ 來提高全班的數學成績（$x$ 為原分數，$y$ 為調整後分數），小樂原本考 $85$ 分，提高後變成 $100$ 分，大宏原本考 $51$ 分提高後成為 $64$ 分，請問：詩涵提高後分數是 $46$ 分，詩涵原本考幾分？',
      ['$32$', '$33$', '$34$', '$35$'],
      2,
      '代入 $(85,100)$ 與 $(51,64)$ 得 $\\begin{cases}85a+b=100\\\\51a+b=64\\end{cases}$，兩式相減 $34a=36\\Rightarrow a=\\dfrac{18}{17}$，代回得 $b=10$，故 $y=\\dfrac{18}{17}x+10$。令 $y=46\\Rightarrow \\dfrac{18}{17}x+10=46\\Rightarrow \\dfrac{18}{17}x=36\\Rightarrow x=34$（分）。'
    )
  ];

  window.MATH_SUP.math8 = { tips, questions };
})();
