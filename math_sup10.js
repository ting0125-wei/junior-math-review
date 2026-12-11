/* Unit 10 乘法公式與多項式・外掛補充包（math_sup10.js）
 * 來源對照：參考書《KO基測數學總複習》第 9 單元〈乘法公式與多項式〉
 * 處理說明：已轉換為新版 window.MATH_SUP.math10 = { tips, questions } 標準外掛格式。
 */
window.MATH_SUP = window.MATH_SUP || {};

(function () {
  const tips = [
    '<b>四大乘法公式與常用變形</b>（$A\\times B=C$ 時，$C$ 為 $A、B$ 的倍式；$A、B$ 為 $C$ 的因式）：' +
    '<div class="overflow-x-auto my-2">' +
    '<table class="w-full text-sm border-collapse">' +
    '<thead><tr><th class="border border-slate-300 dark:border-slate-600 p-1.5">公式名稱</th><th class="border border-slate-300 dark:border-slate-600 p-1.5">展開式與求值變形</th></tr></thead>' +
    '<tbody>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1.5">分配律公式</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">$(a+b)(c+d)=ac+ad+bc+bd$</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1.5">和與差的平方</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">$(a\\pm b)^2=a^2\\pm 2ab+b^2$；<br>$a^2+b^2=(a+b)^2-2ab=(a-b)^2+2ab$；<br>$(a+b)^2-(a-b)^2=4ab$；$(a+b)^2+(a-b)^2=2(a^2+b^2)$</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1.5">平方差公式</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">$(a+b)(a-b)=a^2-b^2$</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1.5">三項和的平方</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$；<br>若 $a+b+c=0$，則 $a^2+b^2+c^2=-2(ab+bc+ca)$</td></tr>' +
    '<tr><td class="border border-slate-300 dark:border-slate-600 p-1.5">倒數和／差平方</td><td class="border border-slate-300 dark:border-slate-600 p-1.5">$x^2+\\dfrac{1}{x^2}=\\left(x+\\dfrac{1}{x}\\right)^2-2=\\left(x-\\dfrac{1}{x}\\right)^2+2$</td></tr>' +
    '</tbody></table></div>',
    '<b>多項式辨識補充（雙變數與負指數陷阱）：</b><br>① 判斷「是否為 $x$ 的多項式」時，只看 $x$ 是否在分母、根號或絕對值內；若出現 $\\dfrac{1}{y}+x^2+1$（$y$ 在分母，但 $x$ 沒有在分母），仍可視為 <b>$x$ 的二次多項式</b>。<br>② 方程式（含有等號，如 $x^3+x+3=0$）不是多項式；$x^{-1}=\\dfrac{1}{x}$ 代表 $x$ 在分母，亦非多項式。',
    '<b>缺項消去技巧（高次項為 0）：</b>若某多項式整理後降次（例如原為五次式卻指定為二次多項式），則<b>所有高於目標次數的項，其係數皆必須等於 0</b>，且目標最高次項係數不可為 0。',
    '<b>變數名稱看仔細：</b>判別「$x$ 的多項式」時要看清變數名稱：$\\dfrac{1}{x}+x^2$ 不是 $x$ 的多項式，但 $\\dfrac{1}{y}+x^2$ 是 $x$ 的二次多項式；此外，含有「$=$」號的式子（如 $x^2+3x+1=0$）是方程式，不是多項式。',
    '<b>近似數平方切勿漏掉交叉項：</b>使用 $(a+b)^2=a^2+2ab+b^2$ 計算近似數平方時（如 $9.94^2=(10-0.06)^2$ 或 $(102\\dfrac{1}{4})^2=(102+\\dfrac{1}{4})^2$），千萬不可漏掉中間的交叉項 $\\pm 2ab$！',
    '<b>一元二次式轉倒數和求值：</b>遇到「$x^2-x+1=0$ 求 $x^2+\\dfrac{1}{x^2}$」：先確認 $x\\neq 0$，兩邊同除以 $x$ 得 $x-1+\\dfrac{1}{x}=0\\Rightarrow x+\\dfrac{1}{x}=1$，再平方減 $2$ 得 $1^2-2=-1$（注意實數中無解但代數求值為 $-1$）。',
    '<b>共軛根式高次方乘積陷阱：</b>如 $(\\sqrt{13}+\\sqrt{12})^{101}(\\sqrt{12}-\\sqrt{13})^{101}$，先利用指數律 $a^n b^n=(ab)^n$ 合併底數，且平方差順序必須看清「誰減誰」，$(\\sqrt{12})^2-(\\sqrt{13})^2=12-13=-1$，奇數次方仍為 $-1$。',
    '<b>平均數基準拆項用平方差：</b>分數或整數拆項用平方差時，要找兩數的<b>平均數</b>當基準（如 $69\\dfrac{17}{23}\\times 70\\dfrac{6}{23}=\\left(70-\\dfrac{6}{23}\\right)\\left(70+\\dfrac{6}{23}\\right)=70^2-\\left(\\dfrac{6}{23}\\right)^2$）。'
  ];

  let id = 0;
  const Q = (q, opts, ans, exp, img = '', src = '參考書精選') => ({
    id: 'sup10-' + String(++id).padStart(3, '0'),
    src,
    q,
    img,
    opts,
    ans,
    exp
  });

  const questions = [
    Q(
      '小於 $(9.94)^2$ 的最大整數是多少？',
      ['$97$', '$98$', '$99$', '$100$'],
      1,
      '利用差的平方公式：$(9.94)^2=(10-0.06)^2=10^2-2\\times 10\\times 0.06+(0.06)^2=100-1.2+0.0036=98.8036$。因為 $98<98.8036<99$，所以小於 $(9.94)^2$ 的最大整數為 $98$。'
    ),
    Q(
      '試求 $\\dfrac{197^2-103^2}{94\\times 50}=?$',
      ['$3$', '$4$', '$6$', '$8$'],
      2,
      '分子利用平方差公式分解：$\\dfrac{(197+103)(197-103)}{94\\times 50}=\\dfrac{300\\times 94}{94\\times 50}=\\dfrac{300}{50}=6$。'
    ),
    Q(
      '試求 $-\\left(\\dfrac{125^2-190^2}{70\\times 65}\\right)=?$',
      ['$\\dfrac{7}{2}$', '$\\dfrac{9}{2}$', '$-\\dfrac{9}{2}$', '$\\dfrac{11}{2}$'],
      1,
      '將負號移入分子變號：$\\dfrac{190^2-125^2}{70\\times 65}=\\dfrac{(190-125)(190+125)}{70\\times 65}=\\dfrac{65\\times 315}{70\\times 65}=\\dfrac{315}{70}=\\dfrac{9}{2}$。'
    ),
    Q(
      '若 $a=12345678\\times 12345678-12345679\\times 12345677$，請問 $a=?$',
      ['$-1$', '$0$', '$1$', '$2$'],
      2,
      '令 $b=12345678$，則 $a=b^2-(b+1)(b-1)=b^2-(b^2-1)=1$。'
    ),
    Q(
      '若 $x^2-x+1=0$，則 $x^2+\\dfrac{1}{x^2}=?$',
      ['$-1$', '$0$', '$1$', '$3$'],
      0,
      '顯然 $x\\neq 0$，將 $x^2-x+1=0$ 兩邊同除以 $x$ 得 $x-1+\\dfrac{1}{x}=0\\Rightarrow x+\\dfrac{1}{x}=1$。兩邊平方：$\\left(x+\\dfrac{1}{x}\\right)^2=x^2+2+\\dfrac{1}{x^2}=1^2=1\\Rightarrow x^2+\\dfrac{1}{x^2}=1-2=-1$。'
    ),
    Q(
      '若 $x-\\dfrac{1}{x}=4$，則 $x^2+\\dfrac{1}{x^2}=?$',
      ['$14$', '$16$', '$18$', '$20$'],
      2,
      '利用差的平方公式：$x^2+\\dfrac{1}{x^2}=\\left(x-\\dfrac{1}{x}\\right)^2+2=4^2+2=16+2=18$。'
    ),
    Q(
      '展開 $(-3-9x)(-3+9x)$ 的結果為下列何者？',
      ['$-81x^2+9$', '$-9-81x^2$', '$81x^2-9$', '$9+81x^2$'],
      0,
      '視同 $(-3)^2-(9x)^2=9-81x^2=-81x^2+9$。'
    ),
    Q(
      '利用分配律求 $2008\\times 2007\\times\\left(\\dfrac{2007}{2008}-\\dfrac{2008}{2007}\\right)=?$',
      ['$0$', '$1$', '$4015$', '$-4015$'],
      3,
      '將 $2008\\times 2007$ 乘入括號內得 $2007^2-2008^2=(2007+2008)(2007-2008)=4015\\times(-1)=-4015$。'
    ),
    Q(
      '展開 $(a^2+a+2)(a^2-a+2)$ 為下列何者？',
      ['$a^4-3a^2-4$', '$a^4+3a^2+4$', '$a^4+3a^2-4$', '$a^4-3a^2+4$'],
      1,
      '將相同符號的 $(a^2+2)$ 視為一組：$[(a^2+2)+a][(a^2+2)-a]=(a^2+2)^2-a^2=(a^4+4a^2+4)-a^2=a^4+3a^2+4$。'
    ),
    Q(
      '請用平方差公式，求 $(2-1)(2+1)(2^2+1)(2^4+1)(2^8+1)$ 的個位數為多少？',
      ['$1$', '$3$', '$5$', '$7$'],
      2,
      '由左至右連續使用平方差：$(2^2-1)(2^2+1)(2^4+1)(2^8+1)=(2^4-1)(2^4+1)(2^8+1)=(2^8-1)(2^8+1)=2^{16}-1$。觀察 $2^n$ 個位數規律：$2,4,8,6$ 四個一循環，$16\\div 4$ 整除，故 $2^{16}$ 個位數為 $6$，減 $1$ 後個位數為 $5$。'
    ),
    Q(
      '如圖，大正方形邊長為 $25\\dfrac{1}{3}$，內部挖去一個邊長為 $22\\dfrac{1}{3}$ 的小正方形，試求斜線部分的面積為多少平方單位？',
      ['$141$', '$143$', '$145$', '$147$'],
      1,
      '斜線面積 $=\\left(25\\dfrac{1}{3}\\right)^2-\\left(22\\dfrac{1}{3}\\right)^2=\\left(25\\dfrac{1}{3}-22\\dfrac{1}{3}\\right)\\left(25\\dfrac{1}{3}+22\\dfrac{1}{3}\\right)=3\\times 47\\dfrac{2}{3}=3\\times\\dfrac{143}{3}=143$。',
      '<svg viewBox="0 0 180 175" width="180" height="175" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="20" width="120" height="120" fill="rgba(59,130,246,0.22)" stroke="currentColor" stroke-width="1.5"/><rect x="48" y="43" width="74" height="74" fill="#ffffff" stroke="currentColor" stroke-width="1.5"/><text x="72" y="14" font-size="11" fill="currentColor">25⅓</text><text x="2" y="84" font-size="11" fill="currentColor">25⅓</text><text x="74" y="132" font-size="10" fill="currentColor">22⅓</text><text x="125" y="84" font-size="10" fill="currentColor">22⅓</text></svg>'
    ),
    Q(
      '請用乘法公式計算 $1002^2-1009\\times 1001=?$',
      ['$6005$', '$-6005$', '$6055$', '$-6055$'],
      1,
      '令 $x=1005$，則原式 $=(x-3)^2-(x+4)(x-4)=(x^2-6x+9)-(x^2-16)=-6x+25=-6\\times 1005+25=-6030+25=-6005$。'
    ),
    Q(
      '若 $x-y+1=0$，求 $x^2-2xy+y^2-4x+4y+3$ 之值為何？',
      ['$0$', '$4$', '$6$', '$8$'],
      3,
      '由 $x-y+1=0$ 得 $x-y=-1$。原式 $=(x^2-2xy+y^2)-4(x-y)+3=(x-y)^2-4(x-y)+3=(-1)^2-4(-1)+3=1+4+3=8$。'
    ),
    Q(
      '試求 $\\dfrac{1}{(\\sqrt{7}+\\sqrt{6})^{200}}\\times\\dfrac{3}{(\\sqrt{7}-\\sqrt{6})^{200}}$ 之值為何呢？',
      ['$1$', '$2$', '$3$', '$4$'],
      2,
      '分母合併為 $[(\\sqrt{7}+\\sqrt{6})(\\sqrt{7}-\\sqrt{6})]^{200}=(7-6)^{200}=1^{200}=1$，故原式 $=\\dfrac{3}{1}=3$。'
    ),
    Q(
      '試求 $(\\sqrt{13}+\\sqrt{12})^{101}(\\sqrt{12}-\\sqrt{13})^{101}$ 之值為何呢？',
      ['$-1$', '$0$', '$1$', '$2$'],
      0,
      '利用指數律合併底數：$[(\\sqrt{12}+\\sqrt{13})(\\sqrt{12}-\\sqrt{13})]^{101}=(12-13)^{101}=(-1)^{101}=-1$。'
    ),
    Q(
      '化簡 $(4x^2-5x+7)-(-2x^2+x-4)$ 之後，可得下列哪一個結果？（98 基測二）',
      ['$2x^2-4x+3$', '$2x^2-6x+11$', '$6x^2-4x+3$', '$6x^2-6x+11$'],
      3,
      '去括號變號：$4x^2-5x+7+2x^2-x+4=(4+2)x^2+(-5-1)x+(7+4)=6x^2-6x+11$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '將一多項式 $[(17x^2-3x+4)-(ax^2+bx+c)]$，除以 $(5x+6)$ 後，得商式為 $(2x+1)$，餘式為 $0$。求 $a-b-c=?$（98 基測一）',
      ['$3$', '$23$', '$25$', '$29$'],
      3,
      '由整除得 $(17x^2-3x+4)-(ax^2+bx+c)=(5x+6)(2x+1)=10x^2+17x+6$。移項得 $ax^2+bx+c=(17x^2-3x+4)-(10x^2+17x+6)=7x^2-20x-2$，故 $a=7,\\ b=-20,\\ c=-2$。所求 $a-b-c=7-(-20)-(-2)=7+20+2=29$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '計算 $(320^2-160^2)\\times\\dfrac{1}{160}$ 之值為何？（97 基測二）',
      ['$3$', '$160$', '$320$', '$480$'],
      3,
      '利用平方差公式：$(320+160)(320-160)\\times\\dfrac{1}{160}=480\\times 160\\times\\dfrac{1}{160}=480$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '如圖，阿倉用一張邊長為 $27.6$ 公分的正方形厚紙板，剪下邊長皆為 $3.8$ 公分的四個正方形，形成一個有眼、鼻、口的面具。求此面具的面積為多少平方公分？（97 基測一）',
      ['$552$', '$566.44$', '$656.88$', '$704$'],
      3,
      '面具面積 $=(27.6)^2-4\\times(3.8)^2=(27.6)^2-(2\\times 3.8)^2=(27.6)^2-(7.6)^2=(27.6-7.6)(27.6+7.6)=20\\times 35.2=704$（平方公分）。',
      '<svg viewBox="0 0 160 165" width="160" height="165" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="20" width="110" height="110" fill="rgba(59,130,246,0.12)" stroke="currentColor" stroke-width="1.5"/><polygon points="52,42 63,53 52,64 41,53" fill="#ffffff" stroke="currentColor"/><polygon points="108,42 119,53 108,64 97,53" fill="#ffffff" stroke="currentColor"/><polygon points="80,68 91,79 80,90 69,79" fill="#ffffff" stroke="currentColor"/><polygon points="80,98 91,109 80,120 69,109" fill="#ffffff" stroke="currentColor"/><text x="68" y="14" font-size="11" fill="currentColor">27.6</text><text x="44" y="38" font-size="9" fill="currentColor">3.8</text><text x="45" y="148" font-size="10" fill="currentColor">（單位：公分）</text></svg>',
      '歷屆基測題'
    ),
    Q(
      '已知 $119\\times 21=2499$，求 $119\\times 21^3-2498\\times 21^2=?$（96 基測一）',
      ['$431$', '$441$', '$451$', '$461$'],
      1,
      '提出公因式 $21^2$：$21^2\\times(119\\times 21-2498)=441\\times(2499-2498)=441\\times 1=441$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '計算 $\\left(69\\dfrac{17}{23}\\right)\\times\\left(70\\dfrac{6}{23}\\right)=a+b$，若 $a$ 為正整數且 $0<b<1$，則 $a=?$（95 基測一）',
      ['$3583$', '$3584$', '$4899$', '$4900$'],
      2,
      '原式 $=\\left(70-\\dfrac{6}{23}\\right)\\left(70+\\dfrac{6}{23}\\right)=70^2-\\left(\\dfrac{6}{23}\\right)^2=4900-\\dfrac{36}{529}=4899+\\dfrac{493}{529}$。因為 $0<\\dfrac{493}{529}<1$，所以正整數部分 $a=4899$。',
      '',
      '歷屆基測題'
    ),
    Q(
      '如圖，將長方形 $ABCD$ 分成四個小長方形，其面積分別為 $mp、mn、pq、nq$，則 $\\overline{AD}+\\overline{AB}=?$',
      ['$m-q-p-n$', '$m+q-p+n$', '$m-q+p-n$', '$m+q+p+n$'],
      3,
      '四邊形 $ABCD$ 面積 $=mp+pq+mn+nq=p(m+q)+n(m+q)=(m+q)(p+n)=\\overline{AD}\\times\\overline{AB}$，故 $\\overline{AD}+\\overline{AB}=(m+q)+(p+n)=m+q+p+n$。',
      '<svg viewBox="0 0 210 130" width="210" height="130" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="20" width="150" height="90" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="115" y1="20" x2="115" y2="110" stroke="currentColor" stroke-width="1.5"/><line x1="30" y1="68" x2="180" y2="68" stroke="currentColor" stroke-width="1.5"/><text x="16" y="22" font-size="11" fill="currentColor">A</text><text x="184" y="22" font-size="11" fill="currentColor">D</text><text x="16" y="115" font-size="11" fill="currentColor">B</text><text x="184" y="115" font-size="11" fill="currentColor">C</text><text x="64" y="48" font-size="12" fill="currentColor">mp</text><text x="140" y="48" font-size="12" fill="currentColor">pq</text><text x="64" y="93" font-size="12" fill="currentColor">mn</text><text x="140" y="93" font-size="12" fill="currentColor">nq</text></svg>'
    ),
    Q(
      '若 $a-\\dfrac{1}{b}=9$，$ab+\\dfrac{1}{ab}=83$，求 $b-\\dfrac{1}{a}=?$',
      ['$9$', '$18$', '$33$', '$81$'],
      0,
      '將兩式相乘：$\\left(a-\\dfrac{1}{b}\\right)\\left(b-\\dfrac{1}{a}\\right)=ab-1-1+\\dfrac{1}{ab}=\\left(ab+\\dfrac{1}{ab}\\right)-2=83-2=81$。已知 $a-\\dfrac{1}{b}=9$，故 $b-\\dfrac{1}{a}=81\\div 9=9$。'
    ),
    Q(
      '如圖，大平行四邊形的底為 $89$、高為 $\\dfrac{89}{2}$，內部挖去一個底為 $11$、高為 $11$ 的三角形，求灰色部分的面積為何？',
      ['$2990$', '$3900$', '$7800$', '$8700$'],
      1,
      '灰色面積 $=89\\times\\dfrac{89}{2}-\\dfrac{1}{2}\\times 11\\times 11=\\dfrac{1}{2}(89^2-11^2)=\\dfrac{1}{2}(89+11)(89-11)=\\dfrac{1}{2}\\times 100\\times 78=3900$（平方單位）。',
      '<svg viewBox="0 0 230 115" width="230" height="115" xmlns="http://www.w3.org/2000/svg"><polygon points="45,20 215,20 185,95 15,95" fill="rgba(59,130,246,0.22)" stroke="currentColor" stroke-width="1.5"/><line x1="65" y1="20" x2="65" y2="95" stroke="currentColor" stroke-dasharray="3,2"/><polygon points="175,42 150,58 175,74" fill="#ffffff" stroke="currentColor" stroke-width="1.3"/><text x="120" y="15" font-size="11" fill="currentColor">89</text><text x="70" y="62" font-size="10" fill="currentColor">89/2</text><text x="178" y="62" font-size="10" fill="currentColor">11</text><text x="156" y="44" font-size="10" fill="currentColor">11</text></svg>'
    ),
    Q(
      '已知 $9.9^2=98.01$，$10.1^2=102.01$，試問 $10.1^2+9.9\\times 10.1-9.9^2=?$',
      ['$103.99$', '$104.01$', '$105.99$', '$106.01$'],
      0,
      '分組利用平方差公式：$(10.1^2-9.9^2)+(9.9\\times 10.1)=(10.1-9.9)(10.1+9.9)+(10-0.1)(10+0.1)=0.2\\times 20+(100-0.01)=4+99.99=103.99$。'
    )
  ];

  window.MATH_SUP.math10 = { tips, questions };
})();
