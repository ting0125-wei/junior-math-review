window.MATH_MOCK = window.MATH_MOCK || {};
window.MATH_MOCK.mock1 = {
  title: '1~4冊模擬試題（一）',
  questions: [
    {
      id: 'mock1-01',
      src: '模擬試題一',
      unitHint: 'Unit 1 因數與倍數',
      q: '已知 $a \\times d = 299$，$b \\times c = 323$，而且 $a、b、c、d$ 是四個連續質數，求 $(a + d) - (b + c) = ?$',
      opts: ['$0$', '$8$', '$12$', '$13$'],
      ans: 0,
      exp: '將兩數質因數分解：$13 \\times 23 = 299$，$17 \\times 19 = 323$。<br>四個連續質數依序為 $13、17、19、23$。<br>$\\Rightarrow (13 + 23) - (17 + 19) = 36 - 36 = 0$'
    },
    {
      id: 'mock1-02',
      src: '模擬試題一',
      unitHint: 'Unit 1 因數與倍數',
      q: '將 $7788$ 作質因數分解，可得最大質因數為 $a$，且此數的相異質因數個數為 $b$，則 $a - b = ?$',
      opts: ['$7$', '$34$', '$54$', '$55$'],
      ans: 3,
      exp: '$7788 = 2^2 \\times 3 \\times 11 \\times 59$<br>最大質因數 $a = 59$，相異質因數有 $2、3、11、59$ 共 $4$ 個（$b = 4$）。<br>$\\Rightarrow a - b = 59 - 4 = 55$'
    },
    {
      id: 'mock1-03',
      src: '模擬試題一',
      unitHint: 'Unit 1 因數與倍數',
      q: '育平要用 $54$ 塊邊長為 $1$ 的正方形貼紙，緊密地貼滿面積為 $54$ 的海綿寶寶，若海綿寶寶的長為 $a$、寬為 $b$，已知 $a > b > 1$，且 $a$ 與 $b$ 的最大公因數為 $1$，試問：長方形的周長可能為下列何者？',
      opts: ['$54$', '$56$', '$58$', '$60$'],
      ans: 2,
      exp: '將 $54$ 拆成兩正整數相乘（$a > b > 1$ 且互質）：<br>$54 = 1 \\times 54$（不合，$b=1$）<br>$54 = 2 \\times 27$（合，$2$ 與 $27$ 互質）<br>$54 = 3 \\times 18$（不合，公因數為 $3$）<br>$54 = 6 \\times 9$（不合，公因數為 $3$）<br>故長為 $27$、寬為 $2$，周長 $= 2 \\times (2 + 27) = 58$'
    },
    {
      id: 'mock1-04',
      src: '模擬試題一',
      unitHint: 'Unit 13 數形關係、等差數列與級數',
      q: '已知 $a、b$ 為正整數且 $a < b$，若記號「$a @ b$」代表從 $a$ 到 $b$ 中所有整數之和，例如：$1 @ 5 = 1 + 2 + 3 + 4 + 5 = 15$，求 $(16 @ 97) - (17 @ 96) = ?$',
      opts: ['$111$', '$113$', '$222$', '$226$'],
      ans: 1,
      exp: '方法一（觀察法）：<br>$(16 + 17 + \\dots + 96 + 97) - (17 + \\dots + 96) = 16 + 97 = 113$<br>方法二（等差級數公式）：<br>原式 $= \\frac{(97+16)\\times(97-16+1)}{2} - \\frac{(96+17)\\times(96-17+1)}{2} = \\frac{113 \\times 82 - 113 \\times 80}{2} = \\frac{113 \\times 2}{2} = 113$'
    },
    {
      id: 'mock1-05',
      src: '模擬試題一',
      unitHint: 'Unit 4 一元一次方程式',
      q: '有 $5$ 個連續偶數，其中最大的數是 $a$，另有 $5$ 個連續奇數，其中最小的數是 $b$，則這 $10$ 個數的總和為下列何者？',
      opts: ['$5a + 5b + 40$', '$5a + b$', '$5(a + b) - 40$', '$5(a + b)$'],
      ans: 3,
      exp: '5 個連續偶數由小到大為：$a-8, a-6, a-4, a-2, a$，總和為 $5a - 20$。<br>5 個連續奇數由小到大為：$b, b+2, b+4, b+6, b+8$，總和為 $5b + 20$。<br>兩者相加 $= (5a - 20) + (5b + 20) = 5a + 5b = 5(a + b)$'
    },
    {
      id: 'mock1-06',
      src: '模擬試題一',
      unitHint: 'Unit 11 乘法公式與因式分解',
      q: '下列何者是 $-2x^2 - 4x + (x^2 + 2x)^2 - 3$ 因式分解後的結果？',
      opts: ['$(x + 3)(x + 1)(x - 1)^2$', '$(x + 3)(x - 1)(x + 1)^2$', '$(x - 3)(x + 1)(x - 1)^2$', '$(x - 3)(x - 1)(x + 1)^2$'],
      ans: 1,
      exp: '原式 $= (x^2 + 2x)^2 - 2(x^2 + 2x) - 3$<br>將 $(x^2 + 2x)$ 視為一體作十字交乘：<br>$= (x^2 + 2x - 3)(x^2 + 2x + 1)$<br>$= (x + 3)(x - 1)(x + 1)^2$'
    },
    {
      id: 'mock1-07',
      src: '模擬試題一',
      unitHint: 'Unit 12 一元二次方程式',
      q: '利用公式解解方程式 $2x^2 - 5x + c = 0$，得 $x = \\frac{m \\pm \\sqrt{41}}{4}$，則下列何者正確？',
      opts: ['$m = -5$', '$c = -4$', '$c = 2$', '$m = 5$'],
      ans: 3,
      exp: '判別式 $D = b^2 - 4ac \\Rightarrow 41 = (-5)^2 - 4(2)c \\Rightarrow 41 = 25 - 8c \\Rightarrow c = -2$。<br>又公式解分子為 $-b \\pm \\sqrt{D}$，故 $m = -(-5) = 5$。'
    },
    {
      id: 'mock1-08',
      src: '模擬試題一',
      unitHint: 'Unit 9 二次方根與商高定理',
      q: '已知 $a = \\frac{1}{\\sqrt{13} - \\sqrt{12}}$、$b = \\frac{1}{\\sqrt{14} - \\sqrt{13}}$、$c = \\frac{1}{\\sqrt{15} - \\sqrt{14}}$，下列有關於 $a、b、c$ 三數的大小關係，何者正確？',
      opts: ['$a < b < c$', '$a = b = c$', '$a > b > c$', '$b > c > a$'],
      ans: 0,
      exp: '將各數分母有理化：<br>$a = \\frac{\\sqrt{13} + \\sqrt{12}}{13 - 12} = \\sqrt{13} + \\sqrt{12}$<br>$b = \\frac{\\sqrt{14} + \\sqrt{13}}{14 - 13} = \\sqrt{14} + \\sqrt{13}$<br>$c = \\frac{\\sqrt{15} + \\sqrt{14}}{15 - 14} = \\sqrt{15} + \\sqrt{14}$<br>因為 $\\sqrt{15} > \\sqrt{14} > \\sqrt{13} > \\sqrt{12}$，所以 $c > b > a$，即 $a < b < c$。'
    },
    {
      id: 'mock1-09',
      src: '模擬試題一',
      unitHint: 'Unit 9 二次方根與商高定理',
      q: '如右圖，$\\triangle ABC$ 中，$\\angle B = 90^\\circ$，分別以 $\\overline{AC}、\\overline{BC}$ 為邊長向外分別作出兩個正方形，若兩個正方形面積分別為 $49$ 與 $10$，則 $\\overline{AB}$ 的長度為何？',
      img: '<svg viewBox="0 0 220 180" class="w-48 mx-auto"><polygon points="80,140 130,140 130,90" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="120,140 120,130 130,130" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="80,140 130,90 80,40 30,90" fill="rgba(99,102,241,0.1)" stroke="currentColor" stroke-width="2"/><polygon points="130,140 180,140 180,90 130,90" fill="rgba(99,102,241,0.1)" stroke="currentColor" stroke-width="2"/><text x="72" y="155" font-size="14" fill="currentColor">A</text><text x="128" y="155" font-size="14" fill="currentColor">B</text><text x="132" y="85" font-size="14" fill="currentColor">C</text><text x="72" y="95" font-size="15" font-weight="bold" fill="currentColor">49</text><text x="146" y="120" font-size="15" font-weight="bold" fill="currentColor">10</text></svg>',
      opts: ['$3\\sqrt{13}$', '$2\\sqrt{13}$', '$\\sqrt{39}$', '$\\sqrt{29}$'],
      ans: 2,
      exp: '由畢氏定理（商高定理）：$\\overline{AB}^2 + \\overline{BC}^2 = \\overline{AC}^2$<br>以 $\\overline{AB}$ 為邊長做出的正方形面積 $= 49 - 10 = 39$<br>$\\overline{AB}^2 = 39 \\Rightarrow \\overline{AB} = \\sqrt{39}$（負不合）'
    },
    {
      id: 'mock1-10',
      src: '模擬試題一',
      unitHint: 'Unit 13 數形關係、等差數列與級數',
      q: '有一等差數列 $a_1, a_2, \\dots, a_{111}$ 中，$a_2 = 13$，$a_{15} = 91$，試求 $a_{100} = ?$',
      opts: ['$562$', '$575$', '$588$', '$601$'],
      ans: 3,
      exp: '$a_{15} = a_2 + (15 - 2) \\times d$<br>$91 = 13 + 13d \\Rightarrow 13d = 78 \\Rightarrow d = 6$<br>$a_{100} = a_2 + (100 - 2) \\times d = 13 + 98 \\times 6 = 13 + 588 = 601$'
    },
    {
      id: 'mock1-11',
      src: '模擬試題一',
      unitHint: 'Unit 2 數線與絕對值',
      q: '已知 $\\left| a - \\frac{2}{7} \\right| = \\left| b - \\frac{5}{7} \\right| = \\frac{3}{14}$，試問 $|a - b|$ 之值<b>不可能</b>為下列哪一個數？',
      opts: ['$0$', '$\\frac{3}{7}$', '$\\frac{4}{7}$', '$\\frac{6}{7}$'],
      ans: 2,
      exp: '$\\left| a - \\frac{2}{7} \\right| = \\frac{3}{14} \\Rightarrow a = \\frac{2}{7} \\pm \\frac{3}{14} = \\frac{1}{2}$ 或 $\\frac{1}{14}$<br>$\\left| b - \\frac{5}{7} \\right| = \\frac{3}{14} \\Rightarrow b = \\frac{5}{7} \\pm \\frac{3}{14} = \\frac{13}{14}$ 或 $\\frac{1}{2}$<br>兩兩相減取絕對值：<br>$\\left| \\frac{1}{2} - \\frac{13}{14} \\right| = \\frac{6}{14} = \\frac{3}{7}$；$\\left| \\frac{1}{2} - \\frac{1}{2} \\right| = 0$；<br>$\\left| \\frac{1}{14} - \\frac{13}{14} \\right| = \\frac{12}{14} = \\frac{6}{7}$；$\\left| \\frac{1}{14} - \\frac{1}{2} \\right| = \\frac{6}{14} = \\frac{3}{7}$。<br>故不可能為 $\\frac{4}{7}$。'
    },
    {
      id: 'mock1-12',
      src: '模擬試題一',
      unitHint: 'Unit 8 比與比例式',
      q: '若長方形鉛筆盒的長寬比為 $\\frac{1}{3} : \\frac{1}{7}$，課本的長寬比為 $\\frac{1}{7} : \\frac{1}{9}$，且鉛筆盒與課本的周長相同，則鉛筆盒與課本的面積比值為何？',
      opts: ['$\\frac{64}{63}$', '$\\frac{64}{75}$', '$\\frac{63}{64}$', '$\\frac{75}{64}$'],
      ans: 1,
      exp: '鉛筆盒長寬比 $= \\frac{1}{3} : \\frac{1}{7} = 7 : 3$，設長 $= 7r$、寬 $= 3r$。<br>課本長寬比 $= \\frac{1}{7} : \\frac{1}{9} = 9 : 7$，設長 $= 9k$、寬 $= 7k$。<br>周長相同 $\\Rightarrow 2(7r + 3r) = 2(9k + 7k) \\Rightarrow 10r = 16k \\Rightarrow \\frac{r}{k} = \\frac{8}{5}$。<br>面積比值 $= \\frac{7r \\times 3r}{9k \\times 7k} = \\frac{21r^2}{63k^2} = \\frac{1}{3} \\left(\\frac{r}{k}\\right)^2 = \\frac{1}{3} \\times \\left(\\frac{8}{5}\\right)^2 = \\frac{64}{75}$'
    },
    {
      id: 'mock1-13',
      src: '模擬試題一',
      unitHint: 'Unit 7 直角座標與二元一次方程式圖形',
      q: '若直線 $L : x - ay + b = 0$，通過 $A(3, -2)$、$B(-5, m)$，且直線 $L$ 與 $y$ 軸交於 $C\\left(0, \\frac{5}{2}\\right)$，求 $m + 3a = ?$',
      opts: ['$0$', '$2$', '$4$', '$8$'],
      ans: 3,
      exp: '將 $A(3, -2)$ 與 $C\\left(0, \\frac{5}{2}\\right)$ 代入 $x - ay + b = 0$：<br>$\\begin{cases} 3 + 2a + b = 0 \\\\ -\\frac{5}{2}a + b = 0 \\end{cases} \\Rightarrow \\begin{cases} 2a + b = -3 \\\\ -5a + 2b = 0 \\end{cases}$<br>解得 $a = -\\frac{2}{3}$，$b = -\\frac{5}{3}$。<br>直線方程式為 $x + \\frac{2}{3}y - \\frac{5}{3} = 0 \\Rightarrow 3x + 2y - 5 = 0$。<br>將 $B(-5, m)$ 代入：$3(-5) + 2m - 5 = 0 \\Rightarrow m = 10$。<br>$\\Rightarrow m + 3a = 10 + 3\\left(-\\frac{2}{3}\\right) = 8$'
    },
    {
      id: 'mock1-14',
      src: '模擬試題一',
      unitHint: 'Unit 7 直角座標與二元一次方程式圖形',
      q: '直線 $3x = y + a$ 經過點 $(6, -2)$，直線 $2x + y = b$ 經過點 $(-2, -6)$，則直線 $ax + by = 40$ <b>不經過</b>第幾象限？',
      opts: ['一', '二', '三', '四'],
      ans: 1,
      exp: '將 $(6, -2)$ 代入 $3x = y + a \\Rightarrow 18 = -2 + a \\Rightarrow a = 20$。<br>將 $(-2, -6)$ 代入 $2x + y = b \\Rightarrow -4 - 6 = b \\Rightarrow b = -10$。<br>直線為 $20x - 10y = 40 \\Rightarrow 2x - y = 4$。<br>求兩軸交點：當 $x=0, y=-4$；當 $y=0, x=2$。<br>圖形通過第一、三、四象限，不經過第二象限。'
    },
    {
      id: 'mock1-15',
      src: '模擬試題一',
      unitHint: 'Unit 4 一元一次方程式',
      q: '白馬里全部居民共有 $1500$ 人，有投票權的占全里居民 $70\\%$，此次里長選舉有 $3$ 位候選人，開票結果顯示，投票率是 $80\\%$，有 $30$ 張廢票，且當選人得票數等於其他兩位落選人得票數之和，請問當選人所有得票數為多少票呢？',
      opts: ['$405$', '$415$', '$425$', '$435$'],
      ans: 0,
      exp: '有效票數 $= 1500 \\times 70\\% \\times 80\\% - 30 = 840 - 30 = 810$（票）。<br>設當選人得 $x$ 票，則兩位落選人共得 $x$ 票。<br>$x + x = 810 \\Rightarrow x = 405$（票）。'
    },
    {
      id: 'mock1-16',
      src: '模擬試題一',
      unitHint: 'Unit 8 比與比例式',
      q: '某次數學段考 A 班平均成績為 $56$ 分，B 班平均成績為 $65$ 分，如果兩班合併計算得平均成績為 $60$ 分，若 A 班有 $x$ 人參加段考，B 班有 $y$ 人參加段考，求 $x$ 與 $y$ 之比值為何？',
      opts: ['$\\frac{3}{5}$', '$\\frac{5}{3}$', '$\\frac{4}{5}$', '$\\frac{5}{4}$'],
      ans: 3,
      exp: '兩班總分相等：$56x + 65y = 60(x + y)$<br>$56x + 65y = 60x + 60y \\Rightarrow 5y = 4x \\Rightarrow \\frac{x}{y} = \\frac{5}{4}$'
    },
    {
      id: 'mock1-17',
      src: '模擬試題一',
      unitHint: 'Unit 8 比與比例式',
      q: '設 $a : b : c = 5 : 2 : 3$，且 $a + b + c = 300$，求 $(a + 1) : (b + 1) : (c + 1)$ 之比為何？',
      opts: ['$151 : 91 : 61$', '$151 : 61 : 91$', '$149 : 59 : 89$', '$149 : 89 : 59$'],
      ans: 1,
      exp: '設 $a = 5r, b = 2r, c = 3r$（$r \\neq 0$）。<br>代入 $a + b + c = 300 \\Rightarrow 10r = 300 \\Rightarrow r = 30$。<br>得 $a = 150, b = 60, c = 90$。<br>$\\Rightarrow (a + 1) : (b + 1) : (c + 1) = 151 : 61 : 91$'
    },
    {
      id: 'mock1-18',
      src: '模擬試題一',
      unitHint: 'Unit 6 二元一次聯立方程式',
      q: '設 $a、b$ 為整數，若 $\\sqrt{(a + b - 3)^2} + \\sqrt{(2a + b - 5)^2} = 0$，求 $4a + b$ 之平方根為何？',
      opts: ['$-3$', '$3$', '$\\pm 3$', '$\\pm 9$'],
      ans: 2,
      exp: '原式 $= |a + b - 3| + |2a + b - 5| = 0$<br>因為絕對值恆大於等於 $0$，所以：<br>$\\begin{cases} a + b - 3 = 0 \\\\ 2a + b - 5 = 0 \\end{cases} \\Rightarrow$ 解得 $a = 2, b = 1$。<br>$4a + b = 4(2) + 1 = 9$，$9$ 的平方根為 $\\pm 3$。'
    },
    {
      id: 'mock1-19',
      src: '模擬試題一',
      unitHint: 'Unit 9 二次方根與商高定理',
      q: '若 $\\sqrt{150a}$ 為正整數，求 $a$ 的最小正整數為何？',
      opts: ['$2$', '$3$', '$6$', '$12$'],
      ans: 2,
      exp: '$\\sqrt{150a} = \\sqrt{2 \\times 3 \\times 5^2 \\times a}$ 為正整數。<br>根號內需為完全平方數，故 $a$ 至少須補上 $2 \\times 3 = 6$。'
    },
    {
      id: 'mock1-20',
      src: '模擬試題一',
      unitHint: 'Unit 9 二次方根與商高定理',
      q: '設 $a_{n+1} = \\sqrt{1 + a_n^2}$，且 $a_1 = \\sqrt{10}$，則 $a_1, a_2, a_3, \\dots, a_{1000}$ 當中是整數的有多少個？',
      opts: ['$27$', '$28$', '$29$', '$30$'],
      ans: 1,
      exp: '$a_1 = \\sqrt{10}$<br>$a_2 = \\sqrt{1 + 10} = \\sqrt{11}$<br>$a_3 = \\sqrt{1 + 11} = \\sqrt{12}$<br>$\\dots$<br>$a_{1000} = \\sqrt{1009}$<br>介於 $\\sqrt{10}$ 到 $\\sqrt{1009}$ 之間的完全平方數有 $4^2=16, 5^2=25, \\dots, 31^2=961$（$32^2=1024$ 超過）。<br>共有 $31 - 4 + 1 = 28$（個）。'
    },
    {
      id: 'mock1-21',
      src: '模擬試題一',
      unitHint: 'Unit 18 三角形的幾何推理',
      q: '若 $a、b、c$ 為一個三角形的三邊長，下列敘述中，只有一項<b>可能有錯誤</b>出現，請問為何者？',
      opts: ['$a - b < c$', '$a + b > c$', '$a^2 + b^2 > c^2$', '$a$ 恆為正數'],
      ans: 2,
      exp: '因為 $a、b、c$ 為三角形的三邊長，故 $a>0, b>0, c>0$，且兩邊和大於第三邊、兩邊差小於第三邊，因此 (A)(B)(D) 必成立。<br>但 $a^2 + b^2 > c^2$ 僅在 $c$ 邊所對的角為「銳角」時才成立，若為直角或鈍角則不成立，故 (C) 可能有誤。'
    },
    {
      id: 'mock1-22',
      src: '模擬試題一',
      unitHint: 'Unit 10 多項式',
      q: '若多項式 $A$ 除以 $x^2 + x + 1$ 之商式為 $3x^2 + 2x + 1$，餘式為 $2x - 3$，則 $A$ 除以 $x^2 + 1$ 之商式為下列何者？',
      opts: ['$3x^2 - 5x - 3$', '$3x^2 - 5x + 3$', '$3x^2 + 5x - 3$', '$3x^2 + 5x + 3$'],
      ans: 3,
      exp: '$A = (x^2 + x + 1)(3x^2 + 2x + 1) + (2x - 3)$<br>$= (3x^4 + 2x^3 + x^2 + 3x^3 + 2x^2 + x + 3x^2 + 2x + 1) + 2x - 3$<br>$= 3x^4 + 5x^3 + 6x^2 + 5x - 2$<br>將 $A$ 除以 $x^2 + 1$：<br>$3x^4 + 5x^3 + 6x^2 + 5x - 2 = (x^2 + 1)(3x^2 + 5x + 3) - 5$<br>故商式為 $3x^2 + 5x + 3$。'
    },
    {
      id: 'mock1-23',
      src: '模擬試題一',
      unitHint: 'Unit 18 三角形的幾何推理',
      q: '如右圖，在 $\\triangle ABC$ 與 $\\triangle DEF$ 中，已知 $\\overline{AB} = \\overline{DE}$， $\\overline{AC} = \\overline{DF}$， $\\angle ABC = \\angle DEF$，且 $\\overline{BC} < \\overline{EF}$，則下列何者成立？',
      img: '<svg viewBox="0 0 280 110" class="w-64 mx-auto"><polygon points="20,90 80,90 95,30" fill="none" stroke="currentColor" stroke-width="2"/><text x="92" y="24" font-size="13" fill="currentColor">A</text><text x="10" y="95" font-size="13" fill="currentColor">B</text><text x="82" y="95" font-size="13" fill="currentColor">C</text><polygon points="130,90 250,90 205,30" fill="none" stroke="currentColor" stroke-width="2"/><text x="202" y="24" font-size="13" fill="currentColor">D</text><text x="120" y="95" font-size="13" fill="currentColor">E</text><text x="252" y="95" font-size="13" fill="currentColor">F</text></svg>',
      opts: ['$\\angle BCA + \\angle EFD = 180^\\circ$', '$\\angle BCA + \\angle EFD = 90^\\circ$', '$\\angle BCA > \\angle EDF$', '$\\angle BCA = \\angle DFE$'],
      ans: 0,
      exp: '此為 $SSA$ 不全等的情況。將 $\\triangle ABC$ 移動使 $\\overline{AB}$ 與 $\\overline{DE}$ 重合，點 $C$ 落在 $\\overline{EF}$ 上的 $G$ 點。<br>此時 $\\overline{DG} = \\overline{AC} = \\overline{DF}$，故 $\\triangle DGF$ 為等腰三角形，$\\angle DGF = \\angle EFD$。<br>又 $\\angle BCA = \\angle DGE$，且 $\\angle DGE + \\angle DGF = 180^\\circ$，<br>因此 $\\angle BCA + \\angle EFD = 180^\\circ$。'
    },
    {
      id: 'mock1-24',
      src: '模擬試題一',
      unitHint: 'Unit 9 二次方根與商高定理',
      q: '如右圖，有一個梯形上底為 $4$、下底為 $8$，兩底角分別是 $45^\\circ$ 與 $30^\\circ$，求梯形面積為何？',
      img: '<svg viewBox="0 0 260 110" class="w-60 mx-auto"><polygon points="75,30 145,30 235,85 20,85" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="26" font-size="13" fill="currentColor">A</text><text x="148" y="26" font-size="13" fill="currentColor">D</text><text x="10" y="90" font-size="13" fill="currentColor">B</text><text x="238" y="90" font-size="13" fill="currentColor">C</text><text x="106" y="24" font-size="13" fill="currentColor">4</text><text x="120" y="102" font-size="13" fill="currentColor">8</text><text x="42" y="80" font-size="12" fill="currentColor">45°</text><text x="195" y="80" font-size="12" fill="currentColor">30°</text></svg>',
      opts: ['$2(\\sqrt{3} - 1)$', '$6(\\sqrt{3} + 1)$', '$12(\\sqrt{3} - 1)$', '$12(\\sqrt{3} + 1)$'],
      ans: 2,
      exp: '從上底兩端點向下底作兩條高，設高為 $x$。<br>左側為 $45^\\circ-45^\\circ-90^\\circ$ 等腰直角三角形，底邊長 $= x$。<br>右側為 $30^\\circ-60^\\circ-90^\\circ$ 直角三角形，底邊長 $= \\sqrt{3}x$。<br>下底總長：$x + 4 + \\sqrt{3}x = 8 \\Rightarrow (\\sqrt{3} + 1)x = 4 \\Rightarrow x = \\frac{4}{\\sqrt{3} + 1} = 2(\\sqrt{3} - 1)$。<br>梯形面積 $= \\frac{(4 + 8) \\times 2(\\sqrt{3} - 1)}{2} = 12(\\sqrt{3} - 1)$'
    },
    {
      id: 'mock1-25',
      src: '模擬試題一',
      unitHint: 'Unit 18 三角形的幾何推理',
      q: '如右圖，在 $\\triangle ABC$ 中，$\\overline{AB} = \\overline{AC}$，$\\overline{AD} = \\overline{AE}$，$\\angle BAD = 30^\\circ$，求 $\\angle 1 = ?$',
      img: '<svg viewBox="0 0 220 140" class="w-52 mx-auto"><polygon points="105,20 40,115 180,115" fill="none" stroke="currentColor" stroke-width="2"/><line x1="105" y1="20" x2="115" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="115" y1="115" x2="155" y2="82" stroke="currentColor" stroke-width="1.5"/><text x="102" y="15" font-size="13" fill="currentColor">A</text><text x="28" y="120" font-size="13" fill="currentColor">B</text><text x="184" y="120" font-size="13" fill="currentColor">C</text><text x="112" y="130" font-size="13" fill="currentColor">D</text><text x="160" y="82" font-size="13" fill="currentColor">E</text><text x="94" y="55" font-size="11" fill="currentColor">30°</text><text x="142" y="110" font-size="12" fill="currentColor">1</text></svg>',
      opts: ['$15^\\circ$', '$18^\\circ$', '$20^\\circ$', '$25^\\circ$'],
      ans: 0,
      exp: '由外角定理：<br>$\\angle AED = \\angle C + \\angle 1$<br>$\\angle ADC = \\angle ADE + \\angle 1 = \\angle B + 30^\\circ$<br>因為 $\\overline{AD} = \\overline{AE}$，所以 $\\angle AED = \\angle ADE$；<br>因為 $\\overline{AB} = \\overline{AC}$，所以 $\\angle B = \\angle C$。<br>將兩式等量代換：$\\angle C + \\angle 1 + \\angle 1 = \\angle C + 30^\\circ \\Rightarrow 2\\angle 1 = 30^\\circ \\Rightarrow \\angle 1 = 15^\\circ$'
    },
    {
      id: 'mock1-26',
      src: '模擬試題一',
      unitHint: 'Unit 15 立體圖形的基本性質',
      q: '有一長方體的長為 $4$ 單位、高為 $2$ 單位、表面積是 $52$ 平方單位，則其體積為多少立方單位？',
      opts: ['$16$', '$24$', '$32$', '$49$'],
      ans: 1,
      exp: '設長方體的寬為 $x$ 單位。<br>表面積 $= 2 \\times (4 \\times 2 + 2x + 4x) = 52$<br>$\\Rightarrow 2(8 + 6x) = 52 \\Rightarrow 6x + 8 = 26 \\Rightarrow 6x = 18 \\Rightarrow x = 3$。<br>體積 $= 4 \\times 3 \\times 2 = 24$（立方單位）。'
    },
    {
      id: 'mock1-27',
      src: '模擬試題一',
      unitHint: 'Unit 17 四邊形的幾何推理',
      q: '如右圖，$ABCD$ 為正方形、$EACF$ 為矩形、$ABGC$ 為平行四邊形，其中 $D$ 在 $\\overline{EF}$ 上，若上述三種四邊形面積依序為 $a、b、c$，則 $a、b、c$ 的大小關係為何？',
      img: '<svg viewBox="0 0 200 180" class="w-48 mx-auto"><rect x="60" y="55" width="60" height="60" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="90,25 150,85 120,115 60,55" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 2"/><polygon points="60,55 60,115 120,165 120,115" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="55" x2="120" y2="115" stroke="currentColor" stroke-width="1.5"/><text x="45" y="58" font-size="13" fill="currentColor">A</text><text x="45" y="120" font-size="13" fill="currentColor">B</text><text x="125" y="120" font-size="13" fill="currentColor">C</text><text x="124" y="53" font-size="13" fill="currentColor">D</text><text x="86" y="20" font-size="13" fill="currentColor">E</text><text x="154" y="88" font-size="13" fill="currentColor">F</text><text x="118" y="178" font-size="13" fill="currentColor">G</text></svg>',
      opts: ['$a < b < c$', '$a = b = c$', '$a > b = c$', '$a > b > c$'],
      ans: 1,
      exp: '1. 正方形 $ABCD$ 與平行四邊形 $ABGC$ 同底（$\\overline{AB}$）等高（$\\overline{BC}$），故面積 $a = c$。<br>2. 正方形 $ABCD$ 對角線將其平分為兩個全等直角三角形，$\\triangle ACD$ 面積為正方形的一半；同時 $\\triangle ACD$ 與矩形 $EACF$ 同底（$\\overline{AC}$）等高，面積為矩形 $EACF$ 的一半，故面積 $a = b$。<br>綜上所述，$a = b = c$。'
    },
    {
      id: 'mock1-28',
      src: '模擬試題一',
      unitHint: 'Unit 14 平面圖形的基本性質',
      q: '如右圖，$\\triangle ABC$ 與平行四邊形 $FBGD$ 中，$\\overline{AC}$ 與 $\\overline{DF}、\\overline{DG}$ 分別交於 $E、H$ 兩點，若 $\\angle FEH + \\angle DHC = 200^\\circ$，求 $\\angle BFD = ?$',
      img: '<svg viewBox="0 0 220 140" class="w-52 mx-auto"><polygon points="105,20 40,120 170,120" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="72,70 40,120 145,120 177,70" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="102" y="15" font-size="13" fill="currentColor">A</text><text x="28" y="125" font-size="13" fill="currentColor">B</text><text x="174" y="125" font-size="13" fill="currentColor">C</text><text x="180" y="72" font-size="13" fill="currentColor">D</text><text x="132" y="65" font-size="13" fill="currentColor">E</text><text x="58" y="72" font-size="13" fill="currentColor">F</text><text x="142" y="134" font-size="13" fill="currentColor">G</text><text x="163" y="96" font-size="13" fill="currentColor">H</text></svg>',
      opts: ['$135^\\circ$', '$140^\\circ$', '$155^\\circ$', '$160^\\circ$'],
      ans: 3,
      exp: '設 $\\angle BFD = x^\\circ$，因為 $FBGD$ 是平行四邊形，所以 $\\angle BGH = x^\\circ$，且 $\\angle B = 180^\\circ - x^\\circ$。<br>對頂角相等：$\\angle EHG = \\angle DHC$，故 $\\angle FEH + \\angle EHG = 200^\\circ$。<br>五邊形 $FBGHE$ 內角和為 $(5-2) \\times 180^\\circ = 540^\\circ$：<br>$\\angle B + \\angle BFE + \\angle FEH + \\angle EHG + \\angle HGB = 540^\\circ$<br>$(180^\\circ - x^\\circ) + x^\\circ + 200^\\circ + x^\\circ = 540^\\circ \\Rightarrow 380^\\circ + x^\\circ = 540^\\circ \\Rightarrow x = 160^\\circ$'
    },
    {
      id: 'mock1-29',
      src: '模擬試題一',
      unitHint: 'Unit 16 垂直、平分與平行',
      q: '如右圖，$\\triangle ABC$ 為正三角形，直線 $L // M$，則 $\\angle 1 + \\angle 2 = ?$',
      img: '<svg viewBox="0 0 220 140" class="w-52 mx-auto"><polygon points="105,20 45,120 165,120" fill="none" stroke="currentColor" stroke-width="2"/><line x1="75" y1="30" x2="145" y2="130" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="65" x2="95" y2="130" stroke="currentColor" stroke-width="1.5"/><text x="102" y="15" font-size="13" fill="currentColor">A</text><text x="33" y="125" font-size="13" fill="currentColor">B</text><text x="169" y="125" font-size="13" fill="currentColor">C</text><text x="65" y="32" font-size="13" fill="currentColor">L</text><text x="20" y="68" font-size="13" fill="currentColor">M</text><text x="64" y="102" font-size="12" fill="currentColor">1</text><text x="136" y="88" font-size="12" fill="currentColor">2</text></svg>',
      opts: ['$240^\\circ$', '$250^\\circ$', '$260^\\circ$', '$270^\\circ$'],
      ans: 0,
      exp: '設直線 $L$ 交 $\\overline{AC}$ 於 $E$、交 $\\overline{BC}$ 於 $G$；直線 $M$ 交 $\\overline{AB}$ 於 $F$、交 $\\overline{AC}$ 於 $D$。<br>由外角定理：$\\angle 2 = \\angle A + \\angle AED$。<br>因為 $L // M$，同位角相等：$\\angle 1 = \\angle FED = \\angle A + \\angle ADE$。<br>$\\angle 1 + \\angle 2 = (\\angle A + \\angle ADE + \\angle AED) + \\angle A = 180^\\circ + 60^\\circ = 240^\\circ$'
    },
    {
      id: 'mock1-30',
      src: '模擬試題一',
      unitHint: 'Unit 18 三角形的幾何推理',
      q: '如右圖，$\\triangle ABC$ 中，已知 $\\overline{AC} > \\overline{AB}$，要說明 $\\angle B > \\angle C$，則下列說明<b>何者有誤</b>？',
      img: '<svg viewBox="0 0 240 110" class="w-56 mx-auto"><polygon points="75,25 35,90 205,90" fill="none" stroke="currentColor" stroke-width="2"/><line x1="35" y1="90" x2="125" y2="55" stroke="currentColor" stroke-width="1.5"/><text x="72" y="20" font-size="13" fill="currentColor">A</text><text x="23" y="95" font-size="13" fill="currentColor">B</text><text x="209" y="95" font-size="13" fill="currentColor">C</text><text x="128" y="52" font-size="13" fill="currentColor">D</text><text x="58" y="75" font-size="11" fill="currentColor">1</text><text x="108" y="56" font-size="11" fill="currentColor">2</text><text x="78" y="85" font-size="11" fill="currentColor">3</text></svg>',
      opts: [
        '$\\because \\overline{AC} > \\overline{AB}$，在 $\\overline{AC}$ 取一點 $D$，使得 $\\overline{AB} = \\overline{AD}$',
        '$\\because \\overline{AB} = \\overline{AD}$，$\\therefore \\angle 1 = \\angle 2$',
        '$\\angle 2 = \\angle 3 + \\angle C$，$\\angle 2 < \\angle C$',
        '$\\angle ABC = \\angle 3 + \\angle 1 > \\angle 2$，則 $\\angle ABC > \\angle C$'
      ],
      ans: 2,
      exp: '由 $\\triangle BDC$ 的外角定理可知 $\\angle 2 = \\angle 3 + \\angle C$。<br>因為 $\\angle 3 > 0$，所以 $\\angle 2$ 應該「大於」$\\angle C$（$\\angle 2 > \\angle C$），故選項 (C) 敘述有誤。'
    },
    {
      id: 'mock1-31',
      src: '模擬試題一',
      unitHint: 'Unit 13 數形關係、等差數列與級數',
      q: '若一等差級數 $1 + 3 + 5 + \\dots + a$ 的總和為 $25^2$，則 $a$ 值為何？',
      opts: ['$39$', '$49$', '$59$', '$69$'],
      ans: 1,
      exp: '首項 $a_1 = 1$，公差 $d = 2$，設共有 $n$ 項，則末項 $a = 1 + (n - 1) \\times 2 = 2n - 1$。<br>級數和 $= \\frac{n(1 + 2n - 1)}{2} = n^2 = 25^2 \\Rightarrow n = 25$。<br>$\\Rightarrow a = 2(25) - 1 = 49$'
    },
    {
      id: 'mock1-32',
      src: '模擬試題一',
      unitHint: 'Unit 15 立體圖形的基本性質',
      q: '如右圖，正四角錐的側面等腰三角形中線長（斜高）為 $15$，底面正方形邊長為 $12$，則此錐體的表面積為多少平方公分？',
      img: '<svg viewBox="0 0 200 160" class="w-48 mx-auto"><polygon points="100,20 45,115 115,135 165,105" fill="none" stroke="currentColor" stroke-width="2"/><line x1="100" y1="20" x2="115" y2="135" stroke="currentColor" stroke-width="2"/><line x1="45" y1="115" x2="95" y2="90" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="165" y1="105" x2="95" y2="90" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="100" y1="20" x2="95" y2="90" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="100" y1="20" x2="140" y2="120" stroke="currentColor" stroke-width="1.5"/><text x="96" y="15" font-size="13" fill="currentColor">E</text><text x="33" y="120" font-size="13" fill="currentColor">A</text><text x="112" y="148" font-size="13" fill="currentColor">B</text><text x="169" y="108" font-size="13" fill="currentColor">C</text><text x="86" y="86" font-size="13" fill="currentColor">D</text><text x="142" y="128" font-size="12" fill="currentColor">F</text><text x="68" y="135" font-size="12" fill="currentColor">12</text><text x="145" y="122" font-size="12" fill="currentColor">12</text></svg>',
      opts: ['$306$', '$360$', '$504$', '$540$'],
      ans: 2,
      exp: '正四角錐表面積 $=$ 底面正方形面積 $+ 4$ 個側面等腰三角形面積<br>$= 12 \\times 12 + 4 \\times \\left(12 \\times 15 \\times \\frac{1}{2}\\right)$<br>$= 144 + 360 = 504$（平方公分）'
    },
    {
      id: 'mock1-33',
      src: '模擬試題一',
      unitHint: 'Unit 14 平面圖形的基本性質',
      q: '如右圖，良成從 $P_1$ 點出發，直線前進 $1$ 公尺到 $P_2$ 點，向右轉 $72^\\circ$，繼續直線前進 $1$ 公尺到 $P_3$ 點後，再向右轉 $72^\\circ$，依此順序下去，請問良成走到下列哪一點時，通過 $P_1$ 點達 $3$ 次？（不含出發時的第一次）',
      img: '<svg viewBox="0 0 200 150" class="w-48 mx-auto"><polygon points="75,125 60,75 105,45 150,75 135,125" fill="none" stroke="currentColor" stroke-width="2"/><line x1="60" y1="75" x2="50" y2="45" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2"/><line x1="105" y1="45" x2="132" y2="28" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2"/><text x="68" y="140" font-size="12" fill="currentColor">P₁</text><text x="42" y="80" font-size="12" fill="currentColor">P₂</text><text x="100" y="38" font-size="12" fill="currentColor">P₃</text><text x="155" y="80" font-size="12" fill="currentColor">P₄</text><text x="64" y="55" font-size="11" fill="currentColor">72°</text><text x="122" y="45" font-size="11" fill="currentColor">72°</text></svg>',
      opts: ['$P_{11}$ 點', '$P_{15}$ 點', '$P_{17}$ 點', '$P_{22}$ 點'],
      ans: 2,
      exp: '外角和為 $360^\\circ$，每次轉 $72^\\circ$，$360^\\circ \\div 72^\\circ = 5$，故路徑為一個正五邊形。<br>出發點為 $P_1$，每走 $5$ 步會回到 $P_1$ 一次：<br>第 1 次回到 $P_1$：$P_{1+5} = P_6$<br>第 2 次回到 $P_1$：$P_{6+5} = P_{11}$<br>第 3 次回到 $P_1$：$P_{11+5} = P_{16}$<br>走到 $P_{17}$ 點時已經過 $P_{16}$（即通過 $P_1$ 達 3 次），而 $P_{15}$ 僅通過 2 次。'
    }
  ]
};
