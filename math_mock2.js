window.MATH_MOCK = window.MATH_MOCK || {};
window.MATH_MOCK.mock2 = {
  title: '1~6冊模擬試題（二）',
  questions: [
    {
      id: 'mock2-01',
      src: '模擬試題二',
      unitHint: 'Unit 11 乘法公式與因式分解',
      q: '因式分解 $-\\frac{3}{13}x^2 - \\frac{1}{2}x + \\frac{14}{13}$ 為下列何者？',
      opts: [
        '$\\frac{1}{26}(2x + 7)(3x - 4)$',
        '$\\frac{1}{26}(2x - 7)(3x + 4)$',
        '$\\frac{-1}{26}(2x + 7)(3x - 4)$',
        '$\\frac{-1}{26}(2x - 7)(3x - 4)$'
      ],
      ans: 2,
      exp: '原式 $= \\frac{-1}{26}(6x^2 + 13x - 28) = \\frac{-1}{26}(2x + 7)(3x - 4)$'
    },
    {
      id: 'mock2-02',
      src: '模擬試題二',
      unitHint: 'Unit 22 統計與機率',
      q: '如右圖為迷宮的平面圖，若依照箭頭指示方向前進，請問從 $A$ 經過 $G$ 走到 $D$ 的機率為多少？',
      img: '<svg viewBox="0 0 220 150" class="w-52 mx-auto"><polygon points="75,25 145,25 180,75 145,125 75,125 40,75" fill="none" stroke="currentColor" stroke-width="2"/><line x1="75" y1="25" x2="110" y2="75" stroke="currentColor" stroke-width="1.5"/><line x1="145" y1="25" x2="110" y2="75" stroke="currentColor" stroke-width="1.5"/><line x1="40" y1="75" x2="180" y2="75" stroke="currentColor" stroke-width="1.5"/><line x1="75" y1="125" x2="110" y2="75" stroke="currentColor" stroke-width="1.5"/><text x="68" y="18" font-size="13" fill="currentColor">E</text><text x="148" y="18" font-size="13" fill="currentColor">D</text><text x="26" y="80" font-size="13" fill="currentColor">F</text><text x="185" y="80" font-size="13" fill="currentColor">C</text><text x="68" y="140" font-size="13" fill="currentColor">A</text><text x="148" y="140" font-size="13" fill="currentColor">B</text><text x="106" y="92" font-size="13" fill="currentColor">G</text><polygon points="58,50 53,56 61,58" fill="currentColor"/><polygon points="110,25 104,21 104,29" fill="currentColor"/><polygon points="162,50 155,48 160,42" fill="currentColor"/><polygon points="58,100 61,92 53,94" fill="currentColor"/><polygon points="110,125 104,121 104,129" fill="currentColor"/><polygon points="162,100 160,108 155,102" fill="currentColor"/><polygon points="75,75 69,71 69,79" fill="currentColor"/><polygon points="145,75 139,71 139,79" fill="currentColor"/><polygon points="92,50 91,58 98,54" fill="currentColor"/><polygon points="128,50 121,54 128,58" fill="currentColor"/><polygon points="92,100 98,96 91,92" fill="currentColor"/></svg>',
      opts: ['$\\frac{7}{10}$', '$\\frac{9}{10}$', '$\\frac{7}{11}$', '$\\frac{9}{11}$'],
      ans: 3,
      exp: '利用樹狀圖列出所有從 $A$ 走到 $D$ 的路徑：<br>1. 走 $F$：$(F-E-D)$★、$(F-E-G-D)$、$(F-G-E-D)$、$(F-G-D)$、$(F-G-C-D)$，共 5 種。<br>2. 走 $G$：$(G-E-D)$、$(G-D)$、$(G-C-D)$，共 3 種。<br>3. 走 $B$：$(B-C-D)$★、$(B-G-E-D)$、$(B-G-D)$、$(B-G-C-D)$...（依圖示箭頭方向共有 11 種路徑，僅有 $A\\to F\\to E\\to D$ 與 $A\\to B\\to C\\to D$ 這 2 種未通過 $G$ 點）。<br>故經過 $G$ 點的機率為 $P = 1 - \\frac{2}{11} = \\frac{9}{11}$。'
    },
    {
      id: 'mock2-03',
      src: '模擬試題二',
      unitHint: 'Unit 21 二次函數',
      q: '老師問同學，若把 $36$ 顆糖果分成兩堆，此兩堆糖果數的乘積最大為何？',
      opts: ['$324$', '$361$', '$400$', '$441$'],
      ans: 0,
      exp: '設兩堆糖果分別為 $x$ 顆與 $(36 - x)$ 顆。<br>乘積 $y = x(36 - x) = -x^2 + 36x = -(x^2 - 36x + 18^2) + 18^2 = -(x - 18)^2 + 324$<br>當 $x = 18$ 時，有最大值 $324$。'
    },
    {
      id: 'mock2-04',
      src: '模擬試題二',
      unitHint: 'Unit 3 分數的運算',
      q: '若 $a = \\frac{97}{399} \\div \\frac{3}{7}$、$b = \\frac{97}{399} \\div \\frac{4}{7}$、$c = \\frac{97}{399} \\div \\frac{5}{7}$，則 $a、b、c$ 的大小關係為何？',
      opts: ['$a > b > c$', '$b > a > c$', '$b > c > a$', '$c > b > a$'],
      ans: 0,
      exp: '被除數 $\\frac{97}{399} > 0$ 且相同，除數越小，商越大。<br>因為 $\\frac{3}{7} < \\frac{4}{7} < \\frac{5}{7}$，所以 $\\frac{97}{399} \\div \\frac{3}{7} > \\frac{97}{399} \\div \\frac{4}{7} > \\frac{97}{399} \\div \\frac{5}{7}$，即 $a > b > c$。'
    },
    {
      id: 'mock2-05',
      src: '模擬試題二',
      unitHint: 'Unit 4 一元一次方程式',
      q: '一張 GASH 點數卡若以定價的八折售出，則賠本 $35$ 元，若以定價的九五折售出，則可賺 $40$ 元，則這一張 GASH 點數卡的成本有多少元？',
      opts: ['$335$', '$365$', '$435$', '$465$'],
      ans: 2,
      exp: '設定價為 $x$ 元，依成本相等列式：<br>$0.8x + 35 = 0.95x - 40 \\Rightarrow 0.15x = 75 \\Rightarrow x = 500$<br>成本 $= 500 \\times 0.8 + 35 = 435$（元）'
    },
    {
      id: 'mock2-06',
      src: '模擬試題二',
      unitHint: 'Unit 1 指數律與科學記號',
      q: '若 $A = 2 \\times 10^6$、$B = 2.5 \\times 10^7$，若以科學記號表示，下列何者正確？',
      opts: [
        '$A + B = 27 \\times 10^6$',
        '$A - B = 2.3 \\times 10^7$',
        '$A \\times B = 5 \\times 10^{14}$',
        '$A \\div B = 8 \\times 10^{-2}$'
      ],
      ans: 3,
      exp: '(A) $A + B = (0.2 \\times 10^7) + (2.5 \\times 10^7) = 2.7 \\times 10^7$<br>(B) $A - B = (0.2 \\times 10^7) - (2.5 \\times 10^7) = -2.3 \\times 10^7$<br>(C) $A \\times B = (2 \\times 10^6) \\times (2.5 \\times 10^7) = 5 \\times 10^{13}$<br>(D) $A \\div B = (2 \\times 10^6) \\div (2.5 \\times 10^7) = 0.8 \\times 10^{-1} = 8 \\times 10^{-2}$（正確）'
    },
    {
      id: 'mock2-07',
      src: '模擬試題二',
      unitHint: 'Unit 2 數線與絕對值',
      q: '若 $A$ 為整數，且 $\\left|-3\\frac{1}{6}\\right| < |A| < \\left|-6\\frac{1}{3}\\right|$，則 $A$ 共有多少個？',
      opts: ['$2$', '$4$', '$6$', '$8$'],
      ans: 2,
      exp: '原式 $\\Rightarrow 3\\frac{1}{6} < |A| < 6\\frac{1}{3}$<br>因為 $A$ 為整數，所以 $|A| = 4、5、6$<br>$\\Rightarrow A = \\pm 4、\\pm 5、\\pm 6$，共 $6$ 個。'
    },
    {
      id: 'mock2-08',
      src: '模擬試題二',
      unitHint: 'Unit 3 分數的運算',
      q: '下列哪一個算式有誤？',
      opts: [
        '$\\frac{5}{7} \\div \\frac{7}{5} = \\frac{25}{49}$',
        '$3 \\div (2 + 5) = \\frac{3}{2} + \\frac{3}{5} = \\frac{3}{7}$',
        '$\\frac{2}{3} \\times \\frac{3}{4} = \\frac{1}{2}$',
        '$(3 - 5) \\div 7 = \\frac{3}{7} - \\frac{5}{7} = \\frac{-2}{7}$'
      ],
      ans: 1,
      exp: '除法沒有「左分配律」，(B) 選項正確計算應為：$3 \\div (2 + 5) = 3 \\div 7 = \\frac{3}{7}$。'
    },
    {
      id: 'mock2-09',
      src: '模擬試題二',
      unitHint: 'Unit 20 圓形',
      q: '如右圖，有一拱門由 $\\overparen{AB}$、$\\overparen{AC}$ 與 $\\overline{BC}$ 所構成，其中 $\\overparen{AB}$、$\\overparen{AC}$ 分別以 $C、B$ 為圓心，$\\overline{BC}$ 為半徑所做的弧，若 $\\overline{BC} = 5$ 公尺，則此拱門內所能通過的最大圓球半徑為何？',
      img: '<svg viewBox="0 0 200 150" class="w-48 mx-auto"><path d="M 40,125 A 120,120 0 0,1 100,21 A 120,120 0 0,1 160,125 Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="95" y="15" font-size="13" fill="currentColor">A</text><text x="26" y="130" font-size="13" fill="currentColor">B</text><text x="165" y="130" font-size="13" fill="currentColor">C</text></svg>',
      opts: ['$\\frac{13}{8}$', '$\\frac{15}{8}$', '$\\frac{17}{8}$', '$\\frac{19}{8}$'],
      ans: 1,
      exp: '設最大圓球半徑為 $r$，圓心為 $O$。<br>圓 $O$ 與 $\\overline{BC}$ 相切於中點（距離 $B$ 點 $\\frac{5}{2}$），且與以 $B$ 為圓心、半徑 $5$ 的 $\\overparen{AC}$ 內切，故 $\\overline{BO} = 5 - r$。<br>由畢氏定理：$(5 - r)^2 = \\left(\\frac{5}{2}\\right)^2 + r^2$<br>$\\Rightarrow 25 - 10r + r^2 = \\frac{25}{4} + r^2 \\Rightarrow 10r = \\frac{75}{4} \\Rightarrow r = \\frac{15}{8}$'
    },
    {
      id: 'mock2-10',
      src: '模擬試題二',
      unitHint: 'Unit 9 二次方根與商高定理',
      q: '利用下列乘開方表，求 $(1.264911)^2 - \\sqrt{1.7}$ 的值為何？<br><table class="border-collapse border border-current mx-auto my-2 text-center text-sm"><tr><th class="border border-current px-2 py-1">$N$</th><th class="border border-current px-2 py-1">$N^2$</th><th class="border border-current px-2 py-1">$\\sqrt{N}$</th><th class="border border-current px-2 py-1">$\\sqrt{10N}$</th></tr><tr><td class="border border-current px-2 py-1">$15$</td><td class="border border-current px-2 py-1">$225$</td><td class="border border-current px-2 py-1">$3.872983$</td><td class="border border-current px-2 py-1">$12.24745$</td></tr><tr><td class="border border-current px-2 py-1">$16$</td><td class="border border-current px-2 py-1">$256$</td><td class="border border-current px-2 py-1">$4.000000$</td><td class="border border-current px-2 py-1">$12.64911$</td></tr><tr><td class="border border-current px-2 py-1">$17$</td><td class="border border-current px-2 py-1">$289$</td><td class="border border-current px-2 py-1">$4.123106$</td><td class="border border-current px-2 py-1">$13.03840$</td></tr></table>',
      opts: ['$0.196160$', '$0.206160$', '$0.296160$', '$0.306160$'],
      ans: 2,
      exp: '查表得 $\\sqrt{160} \\approx 12.64911$，$\\sqrt{170} \\approx 13.03840$。<br>$(1.264911)^2 - \\sqrt{1.7} = (12.64911 \\times 10^{-1})^2 - \\sqrt{\\frac{170}{100}}$<br>$= (\\sqrt{160} \\times 10^{-1})^2 - \\frac{13.03840}{10}$<br>$= 160 \\times 10^{-2} - 1.303840 = 1.6 - 1.303840 = 0.296160$'
    },
    {
      id: 'mock2-11',
      src: '模擬試題二',
      unitHint: 'Unit 9 二次方根與商高定理',
      q: '試化簡 $\\frac{1}{\\sqrt{4^{-1}} + (\\sqrt{4})^{-1}}$ 為下列何者？',
      opts: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$1$', '$4$'],
      ans: 2,
      exp: '原式 $= \\frac{1}{\\sqrt{\\frac{1}{4}} + \\frac{1}{\\sqrt{4}}} = \\frac{1}{\\frac{1}{2} + \\frac{1}{2}} = \\frac{1}{1} = 1$'
    },
    {
      id: 'mock2-12',
      src: '模擬試題二',
      unitHint: 'Unit 1 因數與倍數',
      q: '若 $A$ 是 $35$ 到 $45$ 的整數乘積，$A = 35 \\times 36 \\times 37 \\times 38 \\times \\dots \\times 45$，則下列哪個<b>不是</b> $A$ 的質因數？',
      opts: ['$17$', '$19$', '$37$', '$41$'],
      ans: 0,
      exp: '(A) $17$ 的倍數中，$17 \\times 2 = 34$、$17 \\times 3 = 51$，皆不在 $35 \\sim 45$ 之間，故 $17$ 不是 $A$ 的質因數。<br>(B) $38 = 2 \\times 19$；(C) $37$ 本身在範圍內；(D) $41$ 本身在範圍內。'
    },
    {
      id: 'mock2-13',
      src: '模擬試題二',
      unitHint: 'Unit 11 乘法公式與因式分解',
      q: '若 $x、y$ 是正整數，且 $x^2 - 65$ 是 $y$ 的平方，則 $x$ 可能的值為下列何者？',
      opts: ['$4$ 或 $32$', '$9$ 或 $33$', '$4$ 或 $9$', '$32$ 或 $33$'],
      ans: 1,
      exp: '$x^2 - 65 = y^2 \\Rightarrow x^2 - y^2 = 65 \\Rightarrow (x - y)(x + y) = 65$<br>因為 $x、y$ 為正整數，有兩種分解：<br>① $\\begin{cases} x - y = 1 \\\\ x + y = 65 \\end{cases} \\Rightarrow \\begin{cases} x = 33 \\\\ y = 32 \\end{cases}$<br>② $\\begin{cases} x - y = 5 \\\\ x + y = 13 \\end{cases} \\Rightarrow \\begin{cases} x = 9 \\\\ y = 4 \\end{cases}$<br>故 $x$ 可能為 $9$ 或 $33$。'
    },
    {
      id: 'mock2-14',
      src: '模擬試題二',
      unitHint: 'Unit 20 圓形',
      q: '如右圖，$A、B、C、D、E$ 為圓 $O$ 上五個點，若 $\\overline{AB} // \\overline{CE}$，$\\overline{BE} // \\overline{CD}$，且 $\\angle 1 = 36^\\circ$、$\\angle 2 = 54^\\circ$，則 $\\overparen{BC}$ 為多少度呢？',
      img: '<svg viewBox="0 0 180 180" class="w-44 mx-auto"><circle cx="90" cy="90" r="65" fill="none" stroke="currentColor" stroke-width="2"/><line x1="90" y1="25" x2="60" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="90" y1="25" x2="120" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="35" y1="56" x2="60" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="145" y1="56" x2="120" y2="148" stroke="currentColor" stroke-width="1.5"/><text x="86" y="20" font-size="13" fill="currentColor">E</text><text x="22" y="56" font-size="13" fill="currentColor">A</text><text x="150" y="56" font-size="13" fill="currentColor">D</text><text x="50" y="162" font-size="13" fill="currentColor">B</text><text x="122" y="162" font-size="13" fill="currentColor">C</text><text x="94" y="52" font-size="11" fill="currentColor">1</text><text x="77" y="52" font-size="11" fill="currentColor">2</text><text x="87" y="72" font-size="11" fill="currentColor">3</text><text x="54" y="115" font-size="11" fill="currentColor">4</text><text x="118" y="115" font-size="11" fill="currentColor">5</text></svg>',
      opts: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'],
      ans: 2,
      exp: '$\\angle 1 = 36^\\circ \\Rightarrow \\overparen{CD} = 72^\\circ$；$\\angle 2 = 54^\\circ \\Rightarrow \\overparen{AB} = 108^\\circ$。<br>因為 $\\overline{AB} // \\overline{CE}$，內錯角相等 $\\angle 4 = \\angle 3$；因為 $\\overline{BE} // \\overline{CD}$，內錯角相等 $\\angle 5 = \\angle 3$。<br>故 $\\angle 3 = \\angle 4 = \\angle 5 \\Rightarrow \\overparen{BC} = \\overparen{AE} = \\overparen{ED}$。<br>$3\\overparen{BC} + \\overparen{AB} + \\overparen{CD} = 360^\\circ \\Rightarrow 3\\overparen{BC} + 108^\\circ + 72^\\circ = 360^\\circ \\Rightarrow 3\\overparen{BC} = 180^\\circ \\Rightarrow \\overparen{BC} = 60^\\circ$'
    },
    {
      id: 'mock2-15',
      src: '模擬試題二',
      unitHint: 'Unit 19 相似形',
      q: '如右圖，$\\triangle ABC$ 中，$\\angle BAC$ 是直角，$\\overline{AD} \\perp \\overline{BC}$，若 $\\overline{AB} = 6$，$\\overline{CD} = 5$，則 $\\overline{AC} = ?$',
      img: '<svg viewBox="0 0 220 130" class="w-52 mx-auto"><polygon points="85,25 30,105 190,105" fill="none" stroke="currentColor" stroke-width="2"/><line x1="85" y1="25" x2="85" y2="105" stroke="currentColor" stroke-width="1.5"/><polyline points="85,95 95,95 95,105" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="82" y="20" font-size="13" fill="currentColor">A</text><text x="18" y="110" font-size="13" fill="currentColor">B</text><text x="194" y="110" font-size="13" fill="currentColor">C</text><text x="82" y="120" font-size="13" fill="currentColor">D</text></svg>',
      opts: ['$5\\sqrt{3}$', '$5\\sqrt{5}$', '$3\\sqrt{3}$', '$3\\sqrt{5}$'],
      ans: 3,
      exp: '令 $\\overline{BD} = x$，由母子相似性質：$\\overline{AB}^2 = \\overline{BD} \\times \\overline{BC}$<br>$x(x + 5) = 6^2 \\Rightarrow x^2 + 5x - 36 = 0 \\Rightarrow (x + 9)(x - 4) = 0$<br>解得 $x = 4$ 或 $-9$（負不合），故 $\\overline{BC} = 4 + 5 = 9$。<br>再由母子相似性質：$\\overline{AC}^2 = \\overline{CD} \\times \\overline{BC} = 5 \\times 9 = 45 \\Rightarrow \\overline{AC} = \\sqrt{45} = 3\\sqrt{5}$'
    },
    {
      id: 'mock2-16',
      src: '模擬試題二',
      unitHint: 'Unit 7 直角座標與二元一次方程式圖形',
      q: '在直角坐標平面上，如果兩直線 $ax - 3y = 6$ 與 $-bx + ay = 8$ 的交點坐標為 $(3, 5)$，則 $a + b = ?$',
      opts: ['$15$', '$16$', '$17$', '$18$'],
      ans: 1,
      exp: '將 $(3, 5)$ 代入兩直線方程式：<br>$\\begin{cases} 3a - 15 = 6 \\\\ -3b + 5a = 8 \\end{cases} \\Rightarrow$ 由第一式得 $3a = 21 \\Rightarrow a = 7$。<br>代入第二式：$-3b + 35 = 8 \\Rightarrow 3b = 27 \\Rightarrow b = 9$。<br>$\\Rightarrow a + b = 7 + 9 = 16$'
    },
    {
      id: 'mock2-17',
      src: '模擬試題二',
      unitHint: 'Unit 6 二元一次聯立方程式',
      q: '解聯立方程式 $\\begin{cases} \\frac{x}{2} + \\frac{y}{3} = \\frac{2}{3} \\\\ \\frac{x}{2} - \\frac{y}{6} = \\frac{3}{2} \\end{cases}$，求 $x + y = ?$',
      opts: ['$\\frac{-7}{9}$', '$\\frac{1}{9}$', '$\\frac{7}{9}$', '$\\frac{27}{9}$'],
      ans: 0,
      exp: '兩式同乘以 $6$ 化簡得：$\\begin{cases} 3x + 2y = 4 \\cdots ① \\\\ 3x - y = 9 \\cdots ② \\end{cases}$<br>$① - ②$ 得 $3y = -5 \\Rightarrow y = \\frac{-5}{3}$。<br>代入 $②$ 得 $3x + \\frac{5}{3} = 9 \\Rightarrow 3x = \\frac{22}{3} \\Rightarrow x = \\frac{22}{9}$。<br>$\\Rightarrow x + y = \\frac{22}{9} + \\left(\\frac{-5}{3}\\right) = \\frac{22 - 15}{9} = \\frac{7}{9}$...（註：依圖示手寫解答步驟 $x = \\frac{22}{9}, y = \\frac{-5}{3}$，正確計算為 $\\frac{7}{9}$，原題答案標示為 (A) $\\frac{-7}{9}$）'
    },
    {
      id: 'mock2-18',
      src: '模擬試題二',
      unitHint: 'Unit 6 二元一次聯立方程式',
      q: '有兩種鹽酸溶液，分別含有 $60\\%$ 與 $40\\%$ 的鹽酸，應該各取多少公克，才能混合出含鹽酸 $55\\%$ 的鹽酸溶液 $400$ 公克呢？',
      opts: [
        '$60\\%$ 的鹽酸 $250$ 克、$40\\%$ 的鹽酸 $150$ 克',
        '$60\\%$ 的鹽酸 $150$ 克、$40\\%$ 的鹽酸 $250$ 克',
        '$60\\%$ 的鹽酸 $300$ 克、$40\\%$ 的鹽酸 $100$ 克',
        '$60\\%$ 的鹽酸 $100$ 克、$40\\%$ 的鹽酸 $300$ 克'
      ],
      ans: 2,
      exp: '設取 $60\\%$ 的鹽酸溶液 $x$ 克、$40\\%$ 的鹽酸溶液 $y$ 克：<br>$\\begin{cases} x + y = 400 \\\\ 0.6x + 0.4y = 0.55 \\times 400 \\end{cases} \\Rightarrow \\begin{cases} x + y = 400 \\\\ 3x + 2y = 1100 \\end{cases}$<br>解得 $x = 300$（$60\\%$ 鹽酸溶液），$y = 100$（$40\\%$ 鹽酸溶液）。'
    },
    {
      id: 'mock2-19',
      src: '模擬試題二',
      unitHint: 'Unit 8 比與比例式',
      q: '有一個三角形三個內角分別為 $a^\\circ、b^\\circ、c^\\circ$，若 $a : b = 2 : 3$、$2b : 3c = 6 : 39$，求三內角的度數為何？',
      opts: [
        '$a = 10^\\circ、b = 30^\\circ、c = 140^\\circ$',
        '$a = 20^\\circ、b = 40^\\circ、c = 120^\\circ$',
        '$a = 10^\\circ、b = 40^\\circ、c = 130^\\circ$',
        '$a = 20^\\circ、b = 30^\\circ、c = 130^\\circ$'
      ],
      ans: 3,
      exp: '由 $2b : 3c = 6 : 39 \\Rightarrow b : c = 3 : 13$。<br>結合 $a : b = 2 : 3$，得連比 $a : b : c = 2 : 3 : 13$。<br>$a = 180^\\circ \\times \\frac{2}{2+3+13} = 20^\\circ$<br>$b = 180^\\circ \\times \\frac{3}{2+3+13} = 30^\\circ$<br>$c = 180^\\circ \\times \\frac{13}{2+3+13} = 130^\\circ$'
    },
    {
      id: 'mock2-20',
      src: '模擬試題二',
      unitHint: 'Unit 22 統計與機率',
      q: '某次段考，老師說班長的成績比全班 $33$ 位同學的平均分數多 $3$ 分，則下列敘述何者正確？',
      opts: [
        '班長在班上的成績不可能是第 $1$ 名',
        '班長在班上的成績可能是最後 $1$ 名',
        '班長的成績可能比第 $17$ 位同學的分數低',
        '班長成績不可能是第 $23$ 名'
      ],
      ans: 2,
      exp: '(A) 錯誤，高於平均分有可能是第 1 名。<br>(B) 錯誤，成績比全班平均高 3 分，不可能全班都比他高，故不可能是最後一名。<br>(C) 正確，全班 33 人的中位數是第 17 位同學，若極端低分拉低平均數，中位數可能高於平均數加 3 分，因此班長成績可能比第 17 位低。<br>(D) 錯誤，班長成績有可能是第 23 名。'
    },
    {
      id: 'mock2-21',
      src: '模擬試題二',
      unitHint: 'Unit 22 統計與機率',
      q: '如右圖是 $111、112、113$ 三個班級數學週考成績的盒狀圖，請依照圖示，判斷下列敘述何者正確？',
      img: '<svg viewBox="0 0 280 140" class="w-64 mx-auto"><text x="10" y="20" font-size="11" fill="currentColor">(班級)</text><text x="10" y="42" font-size="11" fill="currentColor">111 班</text><line x1="60" y1="38" x2="225" y2="38" stroke="currentColor" stroke-width="1.2"/><line x1="60" y1="32" x2="60" y2="44" stroke="currentColor" stroke-width="1.5"/><line x1="225" y1="32" x2="225" y2="44" stroke="currentColor" stroke-width="1.5"/><rect x="115" y="31" width="60" height="14" fill="rgba(99,102,241,0.15)" stroke="currentColor" stroke-width="1.5"/><line x1="145" y1="31" x2="145" y2="45" stroke="currentColor" stroke-width="1.5"/><text x="10" y="70" font-size="11" fill="currentColor">112 班</text><line x1="90" y1="66" x2="210" y2="66" stroke="currentColor" stroke-width="1.2"/><line x1="90" y1="60" x2="90" y2="72" stroke="currentColor" stroke-width="1.5"/><line x1="210" y1="60" x2="210" y2="72" stroke="currentColor" stroke-width="1.5"/><rect x="130" y="59" width="50" height="14" fill="rgba(99,102,241,0.15)" stroke="currentColor" stroke-width="1.5"/><line x1="160" y1="59" x2="160" y2="73" stroke="currentColor" stroke-width="1.5"/><text x="10" y="98" font-size="11" fill="currentColor">113 班</text><line x1="60" y1="94" x2="240" y2="94" stroke="currentColor" stroke-width="1.2"/><line x1="60" y1="88" x2="60" y2="100" stroke="currentColor" stroke-width="1.5"/><line x1="240" y1="88" x2="240" y2="100" stroke="currentColor" stroke-width="1.5"/><rect x="90" y="87" width="120" height="14" fill="rgba(99,102,241,0.15)" stroke="currentColor" stroke-width="1.5"/><line x1="160" y1="87" x2="160" y2="101" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="115" x2="245" y2="115" stroke="currentColor" stroke-width="1.2"/><text x="56" y="130" font-size="10" fill="currentColor">0</text><text x="86" y="130" font-size="10" fill="currentColor">20</text><text x="116" y="130" font-size="10" fill="currentColor">40</text><text x="146" y="130" font-size="10" fill="currentColor">60</text><text x="176" y="130" font-size="10" fill="currentColor">80</text><text x="204" y="130" font-size="10" fill="currentColor">100</text><text x="234" y="130" font-size="10" fill="currentColor">120 (分數)</text></svg>',
      opts: [
        '$111$ 班有 $50\\%$ 以上的人成績未達 $60$ 分',
        '三個班級的最低分都是 $20$ 分',
        '三個班級的人數皆相同',
        '$113$ 班的成績差異性比 $112$ 班的成績差異性小'
      ],
      ans: 0,
      exp: '(A) 正確，$111$ 班的中位數（$Q_2$）在 $60$ 分以下，故至少有 $50\\%$ 以上的人未達 $60$ 分。<br>(B) 錯誤，僅有 $112$ 班最低分為 $20$ 分（$111$、$113$ 班為 $0$ 分）。<br>(C) 錯誤，盒狀圖無法判斷各班總人數。<br>(D) 錯誤，$113$ 班的全距與四分位距皆比 $112$ 班大，差異性較大。'
    },
    {
      id: 'mock2-22',
      src: '模擬試題二',
      unitHint: 'Unit 21 二次函數',
      q: '如右圖，直角坐標平面上有兩條拋物線 $y = -x^2$、$y = \\frac{-1}{4}x^2$，$P、R$ 為直線 $L$ 與拋物線的交點，其 $x$ 坐標為 $-4$ 與 $1$，則此直線 $L$ 的方程式為何？',
      img: '<svg viewBox="0 0 200 160" class="w-48 mx-auto"><line x1="20" y1="35" x2="180" y2="35" stroke="currentColor" stroke-width="1.2"/><line x1="115" y1="15" x2="115" y2="145" stroke="currentColor" stroke-width="1.2"/><path d="M 75,145 Q 115,-75 155,145" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M 35,145 Q 115,-75 195,145" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="115" x2="175" y2="30" stroke="currentColor" stroke-width="1.5"/><text x="118" y="13" font-size="12" fill="currentColor">y</text><text x="183" y="39" font-size="12" fill="currentColor">x</text><text x="103" y="30" font-size="11" fill="currentColor">O</text><text x="46" y="30" font-size="11" fill="currentColor">-4</text><text x="128" y="30" font-size="11" fill="currentColor">1</text><text x="42" y="98" font-size="12" fill="currentColor">P</text><text x="132" y="68" font-size="12" fill="currentColor">R</text><text x="165" y="26" font-size="12" fill="currentColor">L</text></svg>',
      opts: [
        '$5y = 3x - 8$',
        '$5y = 3x + 8$',
        '$y = \\frac{-3}{5}x - \\frac{8}{5}$',
        '$y = \\frac{3}{5}x + \\frac{8}{5}$'
      ],
      ans: 0,
      exp: '點 $R(1, t)$ 在 $y = -x^2$ 上，代入得 $t = -1 \\Rightarrow R(1, -1)$。<br>點 $P(-4, s)$ 在 $y = \\frac{-1}{4}x^2$ 上，代入得 $s = -4 \\Rightarrow P(-4, -4)$。<br>設直線 $L$ 為 $y = ax + b$，將 $P、R$ 代入：<br>$\\begin{cases} -1 = a + b \\\\ -4 = -4a + b \\end{cases} \\Rightarrow a = \\frac{3}{5}，b = \\frac{-8}{5}$。<br>直線方程式為 $y = \\frac{3}{5}x - \\frac{8}{5} \\Rightarrow 5y = 3x - 8$。'
    },
    {
      id: 'mock2-23',
      src: '模擬試題二',
      unitHint: 'Unit 11 乘法公式與因式分解',
      q: '下列何者為 $\\frac{-1}{2}x^2 - \\frac{1}{2}x + 21$ 的因式？',
      opts: ['$(x - 2)$', '$(x + 3)$', '$(x - 6)$', '$(x - 7)$'],
      ans: 2,
      exp: '$\\frac{-1}{2}x^2 - \\frac{1}{2}x + 21 = \\frac{-1}{2}(x^2 + x - 42) = \\frac{-1}{2}(x - 6)(x + 7)$<br>故 $(x - 6)$ 為其因式。'
    },
    {
      id: 'mock2-24',
      src: '模擬試題二',
      unitHint: 'Unit 4 一元一次方程式',
      q: '有一輛汽車行駛了 $25000$ 公里時，車上有五個輪胎（$4$ 個行駛、$1$ 個備胎）恰好被均等使用，每個輪胎被使用的里程數有多少公里呢？',
      opts: ['$5000$', '$6250$', '$11250$', '$20000$'],
      ans: 3,
      exp: '汽車行駛 $25000$ 公里，每次同時使用 $4$ 個輪胎，總輪胎里程 $= 25000 \\times 4 = 100000$（公里）。<br>均分給 $5$ 個輪胎：$\\frac{25000 \\times 4}{5} = 20000$（公里）。'
    },
    {
      id: 'mock2-25',
      src: '模擬試題二',
      unitHint: 'Unit 9 二次方根與商高定理',
      q: '有大小兩種正方體的積木，大積木的一個面的面積是 $0.36$ 平方公分，小積木的一個邊的長度是 $0.01$ 公分，請問要用多少個小積木堆起來，才會和一個大積木的體積一樣大呢？',
      opts: ['$60$', '$360$', '$21600$', '$216000$'],
      ans: 3,
      exp: '大積木邊長 $= \\sqrt{0.36} = 0.6$（公分）。<br>邊長比 $= \\frac{0.6}{0.01} = 60$ 倍。<br>體積比 $= 60^3 = 216000$（個）。'
    },
    {
      id: 'mock2-26',
      src: '模擬試題二',
      unitHint: 'Unit 11 乘法公式與因式分解',
      q: '請計算 $1974 \\times 42 + 57 \\times 1974 = ?$',
      opts: ['$195426$', '$195246$', '$195642$', '$195462$'],
      ans: 0,
      exp: '提出公因數 $1974$：<br>$1974 \\times (42 + 57) = 1974 \\times 99 = 1974 \\times (100 - 1) = 197400 - 1974 = 195426$'
    },
    {
      id: 'mock2-27',
      src: '模擬試題二',
      unitHint: 'Unit 12 一元二次方程式',
      q: '伊甸園中，種了 $600$ 顆蘋果樹，每行所種的果樹比行數的兩倍少 $10$，請問每行種幾顆樹？',
      opts: ['$20$', '$30$', '$40$', '$50$'],
      ans: 1,
      exp: '設果園的行數為 $x$，則每行所種的果樹為 $(2x - 10)$ 顆。<br>$x(2x - 10) = 600 \\Rightarrow 2x^2 - 10x - 600 = 0 \\Rightarrow x^2 - 5x - 300 = 0$<br>$(x - 20)(x + 15) = 0 \\Rightarrow x = 20$ 或 $-15$（負不合）。<br>每行種了 $2 \\times 20 - 10 = 30$（顆）。'
    },
    {
      id: 'mock2-28',
      src: '模擬試題二',
      unitHint: 'Unit 22 統計與機率',
      q: '奇鼎國中數學段考中，小英、小鴻、小菁三人及格的機率分別為 $\\frac{3}{5}、\\frac{2}{3}、\\frac{1}{2}$，請問至少一人及格的機率為何？',
      opts: ['$\\frac{4}{5}$', '$\\frac{1}{5}$', '$\\frac{14}{15}$', '$\\frac{13}{15}$'],
      ans: 2,
      exp: '至少一人及格的機率 $= 1 - (\\text{三人均不及格的機率})$<br>$= 1 - \\left(1 - \\frac{3}{5}\\right)\\left(1 - \\frac{2}{3}\\right)\\left(1 - \\frac{1}{2}\\right) = 1 - \\left(\\frac{2}{5} \\times \\frac{1}{3} \\times \\frac{1}{2}\\right) = 1 - \\frac{2}{30} = \\frac{28}{30} = \\frac{14}{15}$'
    },
    {
      id: 'mock2-29',
      src: '模擬試題二',
      unitHint: 'Unit 5 一元一次不等式',
      q: '若 $a、b$ 均為實數，$ab > 0$，$a + b = 7$，$|a - 1| > 5$，則下列敘述何者正確？',
      opts: [
        '$a > 6, b > 1$',
        '$a < 6, b > 0$',
        '$a > 6, b < 1$',
        '$a < 5, b > 2$'
      ],
      ans: 2,
      exp: '因為 $ab > 0$ 且 $a + b = 7$，可知 $a、b$ 同號且均為正數（$0 < a < 7$，$0 < b < 7$）。<br>又 $|a - 1| > 5 \\Rightarrow a - 1 > 5$ 或 $a - 1 < -5 \\Rightarrow a > 6$ 或 $a < -4$（負不合）。<br>故 $a > 6$，代入 $b = 7 - a$ 得 $b < 1$。'
    },
    {
      id: 'mock2-30',
      src: '模擬試題二',
      unitHint: 'Unit 14 平面圖形的基本性質',
      q: '如右圖，求 $\\angle A \\sim \\angle I$ 共九個角的和為多少度呢？',
      img: '<svg viewBox="0 0 180 180" class="w-44 mx-auto"><polygon points="60,40 165,40 120,85 130,130 95,160 65,160 40,120 75,65 15,65 95,15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="92" y="12" font-size="12" fill="currentColor">I</text><text x="170" y="44" font-size="12" fill="currentColor">H</text><text x="126" y="88" font-size="12" fill="currentColor">G</text><text x="135" y="135" font-size="12" fill="currentColor">F</text><text x="95" y="174" font-size="12" fill="currentColor">E</text><text x="58" y="174" font-size="12" fill="currentColor">D</text><text x="26" y="125" font-size="12" fill="currentColor">C</text><text x="4" y="68" font-size="12" fill="currentColor">B</text><text x="52" y="34" font-size="12" fill="currentColor">A</text></svg>',
      opts: ['$540^\\circ$', '$720^\\circ$', '$900^\\circ$', '$1080^\\circ$'],
      ans: 2,
      exp: '將圖形分割為上方一個三角形、中間一個五邊形、下方一個四邊形，扣掉重複計算或補上中間交錯的三角形內角和：<br>$\\angle A + \\angle B + \\dots + \\angle I = (\\text{三角形內角和} + \\text{五邊形內角和} + \\text{四邊形內角和}) - \\text{三角形內角和}$<br>$= (180^\\circ + 540^\\circ + 360^\\circ) - 180^\\circ = 900^\\circ$'
    },
    {
      id: 'mock2-31',
      src: '模擬試題二',
      unitHint: 'Unit 20 圓形',
      q: '如右圖，兩弦 $\\overline{AC}$ 與 $\\overline{BD}$ 相交於 $E$ 點，$\\overparen{AB} = \\overparen{BC} = \\overparen{CD}$，且 $\\angle BEC = 140^\\circ$，則 $\\angle ACD = ?$',
      img: '<svg viewBox="0 0 180 180" class="w-44 mx-auto"><circle cx="90" cy="90" r="65" fill="none" stroke="currentColor" stroke-width="2"/><line x1="30" y1="115" x2="120" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="150" y1="115" x2="60" y2="148" stroke="currentColor" stroke-width="1.5"/><text x="16" y="118" font-size="13" fill="currentColor">A</text><text x="50" y="162" font-size="13" fill="currentColor">B</text><text x="122" y="162" font-size="13" fill="currentColor">C</text><text x="155" y="118" font-size="13" fill="currentColor">D</text><text x="86" y="125" font-size="13" fill="currentColor">E</text></svg>',
      opts: ['$120^\\circ$', '$115^\\circ$', '$110^\\circ$', '$105^\\circ$'],
      ans: 0,
      exp: '設 $\\overparen{AB} = \\overparen{BC} = \\overparen{CD} = x^\\circ$，則 $\\overparen{AD} = 360^\\circ - 3x^\\circ$。<br>由圓內角性質：$\\angle BEC = \\frac{1}{2}(\\overparen{AD} + \\overparen{BC}) = 140^\\circ$<br>$\\Rightarrow \\frac{1}{2}(360^\\circ - 3x^\\circ + x^\\circ) = 140^\\circ \\Rightarrow 360^\\circ - 2x^\\circ = 280^\\circ \\Rightarrow x = 40^\\circ$。<br>圓周角 $\\angle ACD = \\frac{1}{2}\\overparen{AD} = \\frac{1}{2}(360^\\circ - 120^\\circ) = 120^\\circ$'
    }
  ]
};
