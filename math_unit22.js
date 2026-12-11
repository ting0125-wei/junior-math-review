/*
 * Unit 22 統計圖表與機率（資料鍵值：math22）
 *
 * 原講義疑似誤植之處，本檔已修正（各題詳解亦有註明，建議上線前複核）：
 *  1. 四分位距應為 Q3−Q1；講義的 (Q3−Q1)/2 是「四分位差」。講解二、練習二答案改為 13、8.4。
 *  2. 圖書館借書題：總數 20000 本與圖中數據矛盾，改為 18000 本。
 *  3. 即時練習(圖表) 第1題：選項 7600～8200 改為 760～820。
 *  4. 即時練習(圖表) 第4題：「50 到 90 分」改為「50 到 100 分」。
 *  5. 即時練習(PR) 第5題：補上總人數 1000 人。
 *  6. 模擬試題第8題：珮如的「排名 169000～172000」改為「贏過人數 169400～171500」。
 *  7. 進階練習第1題：黃球 3 個改為 4 個（原題共 5 球）。
 *  8. 進階練習第3、7題：修正詳解中的機率數值（答案選項不變）。
 */
window.MATH_DATA = window.MATH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

(function () {
  /* ---------- SVG 繪圖工具 ---------- */
  function svg(w, h, body) {
    return `<svg viewBox="0 0 ${w} ${h}" class="w-full max-w-md mx-auto my-2" fill="currentColor" font-size="11" role="img">${body}</svg>`;
  }
  function txt(x, y, s, anchor) {
    return `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}">${s}</text>`;
  }
  function seg(x1, y1, x2, y2, extra) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" ${extra || ''}/>`;
  }
  /* items: [標籤, 圓心角度數]，由 12 點鐘方向順時針排列 */
  function pie(items, title) {
    var cx = 160, cy = 118, r = 72, a = 0, out = title ? txt(160, 14, title) : '';
    var shade = [0.32, 0.08, 0.22, 0.04, 0.4, 0.14, 0.27];
    function pt(deg, rad) {
      var t = (deg - 90) * Math.PI / 180;
      return [(cx + rad * Math.cos(t)).toFixed(1), (cy + rad * Math.sin(t)).toFixed(1)];
    }
    items.forEach(function (it, i) {
      var p = pt(a, r), q = pt(a + it[1], r), m = pt(a + it[1] / 2, r + 13);
      out += `<path d="M${cx} ${cy}L${p[0]} ${p[1]}A${r} ${r} 0 ${it[1] > 180 ? 1 : 0} 1 ${q[0]} ${q[1]}Z" fill-opacity="${shade[i % 7]}" stroke="currentColor"/>`;
      out += txt(m[0], +m[1] + 4, it[0], Math.abs(m[0] - cx) < 20 ? 'middle' : (m[0] > cx ? 'start' : 'end'));
      a += it[1];
    });
    return svg(320, 220, out);
  }
  /* o: {x:[橫軸標籤], s:[{n,d,dash}], min, max, step, unit, title, type:'line'|'bar'|'hist'} */
  function chart(o) {
    var L = 34, R = 310, T = 30, B = 175, min = o.min || 0, n = o.x.length, w = (R - L) / n;
    function Y(v) { return B - (v - min) / (o.max - min) * (B - T); }
    var out = (o.title ? txt(172, 12, o.title) : '') + (o.unit ? txt(4, 22, o.unit, 'start') : '');
    for (var v = min; v <= o.max; v += o.step) {
      out += seg(L, Y(v), R, Y(v), 'stroke-opacity="0.2"') + txt(L - 4, Y(v) + 4, v, 'end');
    }
    out += seg(L, T, L, B) + seg(L, B, R, B);
    o.x.forEach(function (s, i) { out += txt(L + w * (i + 0.5), B + 14, s); });
    o.s.forEach(function (se, k) {
      if (o.type === 'bar' || o.type === 'hist') {
        var bw = o.type === 'hist' ? w : w * 0.7 / o.s.length;
        se.d.forEach(function (d, i) {
          if (d === null) return;
          var x = L + w * i + (o.type === 'hist' ? 0 : w * 0.15 + bw * k);
          out += `<rect x="${x}" y="${Y(d)}" width="${bw}" height="${B - Y(d)}" fill-opacity="${k ? 0.75 : 0.25}" stroke="currentColor"/>`;
        });
      } else {
        var pts = se.d.map(function (d, i) { return (L + w * (i + 0.5)) + ',' + Y(d); }).join(' ');
        out += `<polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.8" ${se.dash ? 'stroke-dasharray="5 4"' : ''}/>`;
        se.d.forEach(function (d, i) {
          out += `<circle cx="${L + w * (i + 0.5)}" cy="${Y(d)}" r="2.8" ${se.dash ? 'fill-opacity="0.45"' : ''}/>`;
        });
      }
      if (se.n) {
        var lx = 50 + k * 135;
        if (o.type === 'bar') {
          out += `<rect x="${lx}" y="199" width="12" height="9" fill-opacity="${k ? 0.75 : 0.25}" stroke="currentColor"/>`;
        } else {
          out += seg(lx, 204, lx + 22, 204, se.dash ? 'stroke-dasharray="5 4"' : '');
        }
        out += txt(lx + 28, 208, se.n, 'start');
      }
    });
    return svg(320, 215, out);
  }
  function drum(x, name, nums) {
    var out = `<path d="M${x} 20V90A45 10 0 0 0 ${x + 90} 90V20" fill="none" stroke="currentColor"/><ellipse cx="${x + 45}" cy="20" rx="45" ry="10" fill="none" stroke="currentColor"/>`;
    nums.forEach(function (n, i) {
      out += `<circle cx="${x + 20 + i * 25}" cy="80" r="11" fill="none" stroke="currentColor"/>` + txt(x + 20 + i * 25, 84, n);
    });
    return out + txt(x + 45, 118, name);
  }

  /* ---------- 圖形 ---------- */
  var F = {};
  F.ice = pie([['刨冰 30%', 108], ['冰淇淋 18%', 64.8], ['礦泉水', 43.2], ['粉圓 25%', 90], ['汽水 15%', 54]]);
  F.aj = chart({ title: '兩次測驗成績', x: 'ABCDEFGHIJ'.split(''), min: 0, max: 100, step: 20,
    s: [{ n: '第一次測驗', d: [67, 75, 80, 80, 75, 60, 69, 87, 80, 93], dash: true },
        { n: '第二次測驗', d: [81, 90, 90, 74, 81, 76, 97, 80, 72, 100] }] });
  F.lib = pie([['科技 1/12', 30], ['遊記 50°', 50], ['推理小說 25%', 90], ['言情小說', 110], ['傳記 4000本', 80]]);
  F.dice = chart({ type: 'bar', unit: '次數', x: ['一點', '二點', '三點', '四點', '五點', '六點'], max: 12, step: 2,
    s: [{ d: [8, 6, 10, null, 8, 9] }] });
  F.traffic = pie([['步行 25%', 90], ['搭公車 20%', 72], ['腳踏車 10%', 36], ['家長接送 15%', 54], ['捷運', 108]]);
  F.hist = chart({ type: 'hist', unit: '人', x: ['10~', '20~', '30~', '40~', '50~', '60~', '70~', '80~', '90~'], max: 8, step: 1,
    s: [{ d: [1, 3, 4, 7, 5, 7, 6, 4, 2] }] });
  F.shop = pie([['文具 900元', 90], ['漫畫 1200元', 120], ['書籍 1500元', 150]], '營收圓形圖');
  F.two = chart({ unit: '人', x: [5, 15, 25, 35, 45, 55, 65, 75, 85, 95, 105], max: 8, step: 1,
    s: [{ n: '第一次（實線）', d: [0, 2, 4, 2, 3, 4, 5, 8, 6, 7, 0] },
        { n: '第二次（虛線）', d: [0, 1, 3, 4, 8, 5, 7, 6, 4, 2, 0], dash: true }] });
  F.vote = chart({ type: 'bar', unit: '人數', x: ['一班', '二班', '三班', '四班', '五班'], max: 35, step: 5,
    s: [{ n: '長婷（淺）', d: [15, 20, 25, 30, 30] }, { n: '珍昌（深）', d: [25, 20, 15, 10, 10] }] });
  F.money = chart({ unit: '千元', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], min: 10, max: 32, step: 2,
    s: [{ n: '收入（實線）', d: [21, 23, 22, 22, 21, 23, 27, 25, 26, 30, 25, 27] },
        { n: '支出（虛線）', d: [22, 27, 20, 18, 20, 19, 24, 28, 22, 23, 21, 22], dash: true }] });
  F.share = chart({ title: '甲廠牌市場占有率', unit: '%', x: [2000, 2001, 2002, 2003, 2004, 2005], max: 24, step: 4,
    s: [{ d: [2, 9, 12.7, 12, 13.3, 20] }] });
  F.craft = chart({ unit: '人', x: [70, 75, 80, 85, 90, 95], max: 14, step: 2, s: [{ d: [6, 12, 8, 8, 12, 6] }] });
  var months = [6, 7, 8, 9, 10, 11, 12];
  function save(name, data) {
    return chart({ title: name, unit: '元', x: months, max: 350, step: 50, s: [{ d: data }] });
  }
  F.saving = chart({ unit: '元', x: months, max: 600, step: 100,
    s: [{ n: '零用錢', d: [200, 250, 300, 350, 400, 500, 600] }, { n: '支出費用', d: [100, 150, 200, 250, 300, 350, 400], dash: true }] })
    + save('(A)', [350, 300, 250, 200, 150, 100, 50]) + save('(B)', [50, 100, 150, 200, 250, 300, 350])
    + save('(C)', [100, 100, 100, 100, 100, 50, 0]) + save('(D)', [100, 100, 100, 100, 100, 150, 200]);
  F.drums = svg(260, 125, drum(20, '甲', [1, 2, 3]) + drum(150, '乙', [2, 3, 4]));
  F.week = chart({ unit: '分', x: ['一', '二', '三', '四', '五', '六', '七', '八'], max: 100, step: 20,
    s: [{ n: '元元（實線）', d: [75, 82, 56, 78, 72, 60, 68, 61] }, { n: '嘉嘉（虛線）', d: [50, 56, 50, 47, 50, 59, 64, 66], dash: true }] });
  F.job = pie([['士 25%', 90], ['農 10%', 36], ['公 15%', 54], ['商 30%', 108], ['軍 15%', 54], ['失業', 18]]);
  F.exam = chart({ unit: '人', x: [45, 55, 65, 75, 85, 95], max: 20, step: 2,
    s: [{ n: '第一次（虛線）', d: [6, 12, 16, 8, 6, 2], dash: true }, { n: '第二次（實線）', d: [4, 7, 20, 9, 7, 3] }] });
  F.spend = pie([['飲料 14%', 50.4], ['文具 20%', 72], ['網咖 36%', 129.6], ['零食 20%', 72], ['其他', 36]]);
  F.yankee = pie([['和 10%', 36], ['敗 35%', 126], ['勝 55%', 198]]);
  F.fair = pie([['玩偶 20%', 72], ['擺飾 15%', 54], ['木雕 22%', 79.2], ['衣服 13%', 46.8], ['冷飲 30%', 108]], '全班收入')
    + pie([['木瓜牛奶 15%', 54], ['咖啡 10%', 36], ['紅茶 20%', 72], ['珍珠奶茶 25%', 90], ['綠茶 30%', 108]], '冷飲收入');

  /* 筆記用示意圖 */
  F.types = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">`
    + chart({ title: '折線圖', x: [1, 2, 3, 4, 5, 6], max: 8, step: 2, s: [{ d: [2, 3, 4, 5, 6, 2] }] })
    + chart({ title: '直方圖', type: 'hist', x: [1, 2, 3, 4, 5, 6], max: 8, step: 2, s: [{ d: [2, 3, 4, 5, 6, 2] }] })
    + chart({ title: '長條圖', type: 'bar', x: ['甲', '乙', '丙', '丁'], max: 30, step: 10, s: [{ d: [10, 20, 30, 15] }] })
    + pie([['自行車 30%', 108], ['步行 10%', 36], ['接送 20%', 72], ['公車 40%', 144]], '圓形圖') + `</div>`;
  function curve(peak, name, marks) {
    var out = `<path d="M10 90C${peak - 30} 90 ${peak - 30} 15 ${peak} 15S${peak + 30} 90 250 90" fill="none" stroke="currentColor" stroke-width="1.6"/>` + seg(10, 90, 250, 90);
    marks.forEach(function (m, i) {
      out += seg(m[0], 90, m[0], 35 + i * 8, 'stroke-dasharray="3 3"') + txt(m[0], 104 + (i % 2) * 13, m[1]);
    });
    return svg(260, 135, out + txt(130, 132, name));
  }
  F.skew = `<div class="grid grid-cols-1 sm:grid-cols-3 gap-2">`
    + curve(130, '常態：M = Md = Mo', [[130, '三者重合']])
    + curve(80, '正偏態（右尾長）', [[80, 'Mo'], [112, 'Md'], [145, 'M']])
    + curve(180, '負偏態（左尾長）', [[115, 'M'], [148, 'Md'], [180, 'Mo']]) + `</div>`;
  F.quart = svg(300, 120,
    `<path d="M10 85C100 85 100 10 150 10S200 85 290 85" fill="none" stroke="currentColor" stroke-width="1.6"/>`
    + seg(10, 85, 290, 85) + seg(115, 85, 115, 38) + seg(150, 85, 150, 10) + seg(185, 85, 185, 38)
    + txt(80, 78, '25%') + txt(133, 78, '25%') + txt(167, 78, '25%') + txt(220, 78, '25%')
    + txt(115, 99, 'Q1') + txt(150, 99, 'Q2 (Md)') + txt(185, 99, 'Q3')
    + seg(115, 107, 185, 107) + txt(150, 119, '四分位距 = Q3 − Q1'));
  F.tree = (function () {
    var out = '';
    [['人頭', 40], ['數字', 120]].forEach(function (a) {
      out += seg(20, 80, 75, a[1]) + txt(95, a[1] + 4, a[0]);
      [['人頭', -20], ['數字', 20]].forEach(function (b) {
        out += seg(115, a[1], 175, a[1] + b[1]) + txt(195, a[1] + b[1] + 4, b[0]);
      });
    });
    return svg(240, 160, out + txt(14, 76, '硬幣'));
  })();
  F.kids = (function () {
    var out = '', names = ['B', 'G'];
    for (var i = 0; i < 2; i++) {
      var y1 = 50 + i * 100;
      out += seg(15, 100, 60, y1) + txt(70, y1 + 4, names[i]);
      for (var j = 0; j < 2; j++) {
        var y2 = y1 - 25 + j * 50;
        out += seg(80, y1, 130, y2) + txt(140, y2 + 4, names[j]);
        for (var k = 0; k < 2; k++) {
          var y3 = y2 - 12 + k * 24;
          out += seg(150, y2, 200, y3) + txt(210, y3 + 4, names[k]);
        }
      }
    }
    return svg(230, 200, out);
  })();

  /* ---------- 筆記排版工具 ---------- */
  function card(title, body) {
    return `<div class="${BC}"><h3 class="text-lg font-bold mb-2">${title}</h3>${body}</div>`;
  }
  function ex(title, q, sol, fig) {
    return `<div class="mt-3 border-t border-slate-200 dark:border-slate-700 pt-3"><p><b>${title}</b>　${q}</p>${fig || ''}<p class="mt-1"><b>解：</b>${sol}</p></div>`;
  }
  function table(rows) {
    return `<div class="overflow-x-auto"><table class="w-full text-center border-collapse my-2">`
      + rows.map(function (r, i) {
        return '<tr>' + r.map(function (c) {
          return `<td class="border border-slate-300 dark:border-slate-600 p-2 ${i ? '' : 'font-bold'}">${c}</td>`;
        }).join('') + '</tr>';
      }).join('') + `</table></div>`;
  }

  var notes = [
    card('能力指標', `<ul class="list-disc pl-5 space-y-1">
<li>D-4-01：能將原始資料整理成<span class="cloze">次數分配表</span>，並製作統計圖形，顯示資料蘊含的意義。</li>
<li>D-4-02：能認識<span class="cloze">平均數、中位數與眾數</span>均可某種程度表示資料集中的位置。</li>
<li>D-4-03：能認識<span class="cloze">全距</span>，並理解全距大小的意義。</li>
<li>D-4-03：能認識第 1、2、3 四分位數及<span class="cloze">四分位距</span>。</li>
<li>D-4-04：能以具體情境介紹<span class="cloze">機率</span>的概念。</li>
<li>D-4-04：能進行簡單實驗，了解抽樣的<span class="cloze">不確定性、隨機性質</span>。</li></ul>`),

    card('能力一：統計圖表的種類', table([
      ['資料性質', '常用圖表', '功能'],
      ['<span class="cloze">連續資料</span>（分組距）', '<span class="cloze">折線圖、直方圖</span>', '了解各組的分散情形及趨勢'],
      ['<span class="cloze">間斷（類別）資料</span>', '<span class="cloze">長條圖、圓形圖</span>', '比較各類別大小或占總量的百分率']
    ]) + F.types + `<p>二維統計圖的縱軸通常記錄<span class="cloze">次數</span>，橫軸通常記錄<span class="cloze">類別或組距</span>。若改用其他方式呈現，需加以說明，以免造成誤解。</p>
<p class="mt-2">圓形圖：<span class="cloze">$\\text{圓心角}=360^\\circ\\times\\dfrac{\\text{該項數量}}{\\text{總量}}$</span></p>`),

    card('統計圖表的繪製步驟', `<p><b>連續資料：</b><span class="cloze">決定全距（最大值－最小值）</span> → <span class="cloze">決定組距和組數</span> → <span class="cloze">決定組中點</span> → 劃記並計數 → 繪製圖表</p>
<p class="mt-2"><b>類別資料：</b><span class="cloze">分類</span> → <span class="cloze">劃記並計數</span> → 繪製圖表</p>`
      + ex('講解一(1)', '園遊會冰品收入如圓形圖，刨冰收入 1050 元，求總收入與礦泉水收入。',
        `總收入 $=1050\\div30\\%=$ <span class="cloze">3500 元</span>；礦泉水占 $12\\%$，$3500\\times12\\%=$ <span class="cloze">420 元</span>。`, F.ice)
      + ex('講解一(2)', 'A～J 共 10 人的兩次測驗成績如圖，幾人進步？哪次平均較高？',
        `<span class="cloze">7 人</span>進步；<span class="cloze">第二次</span>平均較高。`, F.aj)
      + ex('練習一(1)', '圖書館全年借出 18000 本，傳記圓心角幾度？最多與最少的項目相差幾本？',
        `傳記 $360^\\circ\\times\\dfrac{4000}{18000}=$ <span class="cloze">$80^\\circ$</span>。言情 $=360^\\circ-80^\\circ-30^\\circ-50^\\circ-90^\\circ=110^\\circ$，共 5500 本；科技 1500 本；相差 <span class="cloze">4000 本</span>。`, F.lib)
      + ex('練習一(2)', '公正骰子投 50 次，四點的長條被擦掉。求四點次數、二點的百分比、投 200 次時三點約幾次。',
        `四點 $=50-(8+6+10+8+9)=$ <span class="cloze">9</span>；二點 $\\dfrac{6}{50}=$ <span class="cloze">$12\\%$</span>；三點 $10\\times\\dfrac{200}{50}=$ <span class="cloze">40 次</span>。`, F.dice)),

    card('能力二：集中量數', `<p>用來描述資料集中情形：算術平均數（M）、中位數（Md）、眾數（Mo）。</p>
<p class="mt-2"><b>算術平均數</b>：<span class="cloze">總和除以個數</span> $$M=\\frac{x_1+x_2+\\cdots+x_n}{n}=\\frac{\\sum_{i=1}^{n}x_i}{n}$$</p>
<p><b>中位數</b>：先將資料<span class="cloze">由小到大排列</span>。</p>
<ul class="list-disc pl-5"><li>$N$ 為奇數：第 <span class="cloze">$\\dfrac{N+1}{2}$</span> 個數。</li>
<li>$N$ 為偶數：第 <span class="cloze">$\\dfrac{N}{2}$</span> 個與第 <span class="cloze">$\\dfrac{N}{2}+1$</span> 個數的平均。</li></ul>
<p class="mt-2"><b>眾數</b>：出現<span class="cloze">次數最多</span>的數值。</p>
<p class="mt-2"><b>三者關係</b>：常態分配時三者<span class="cloze">相等</span>；偏態時不同。經驗公式（近似）：$Mo\\approx M-3(M-Md)$。</p>${F.skew}`
      + ex('講解一(1)', '10 次測驗平均 83 分，去掉最低 52 分與最高 98 分後平均幾分？',
        `$\\dfrac{83\\times10-52-98}{8}=$ <span class="cloze">85 分</span>`)
      + ex('講解一(2)', '2、4、6、8、10、12 的平均數 V 與中位數 M 大小關係？',
        `$V=\\dfrac{42}{6}=7$，$M=\\dfrac{6+8}{2}=7$，故 <span class="cloze">$V=M$</span>。`)
      + ex('練習一(1)', '國數生平均 82、國英數 90、國英生 88、英數生 84，求四科平均。',
        `四式相加，每科各算 3 次：$\\dfrac{(82+90+88+84)\\times3}{3\\times4}=$ <span class="cloze">86 分</span>`)
      + ex('練習一(2)', '前四次平均 88 分，第五次要幾分才能使五次平均 90 分？',
        `$(4\\times88+x)\\div5=90$，$x=$ <span class="cloze">98 分</span>`)),

    card('能力二：變異量數', `<p>描述資料分散情形，數值<span class="cloze">愈大愈分散</span>。</p>
<p class="mt-2"><b>全距</b>（range，講義記作 $\\omega$）：<span class="cloze">$\\omega=x_{max}-x_{min}$</span>。容易受<span class="cloze">極端值</span>影響。</p>
<p class="mt-2"><b>四分位數</b>：資料由小到大排列，第 1、2、3 四分位數 $Q_1,Q_2,Q_3$ 約位於第 $\\dfrac{N}{4}$、$\\dfrac{2N}{4}$、$\\dfrac{3N}{4}$ 位；$Q_2$ 就是<span class="cloze">中位數</span>。</p>
<p class="mt-2"><b>四分位距</b>：<span class="cloze">$IQR=Q_3-Q_1$</span>，是中間約 $50\\%$ 資料的範圍，較不受極端值影響。</p>
<p>另有<b>四分位差</b> <span class="cloze">$Q=\\dfrac{Q_3-Q_1}{2}$</span>（原講義將它稱為四分位距，請注意區分）。</p>${F.quart}`
      + ex('講解二', '11 人脈搏：81、77、78、85、90、73、65、82、63、72、92，求四分位距。',
        `排序：63、65、72、73、77、78、81、82、85、90、92。$Q_2=78$，$Q_1=72$，$Q_3=85$，四分位距 $=85-72=$ <span class="cloze">13</span>（四分位差 6.5）。`)
      + ex('練習二', '8 隻老鼠走迷宮秒數：2、6.5、2.5、8.6、9.3、7.2、16.5、18，求四分位距。',
        `排序：2、2.5、6.5、7.2、8.6、9.3、16.5、18。$Q_1=4.5$，$Q_3=12.9$，四分位距 $=$ <span class="cloze">8.4</span> 秒（四分位差 4.2）。`)),

    card('能力三：相對地位量數', `<p>表示某數值在團體中的相對位置，常用百分等級、百分位數、標準分數（國中不介紹標準分數）。</p>
<p class="mt-2"><b>百分等級（PR）</b>：將全體分成 <span class="cloze">100</span> 個等級（PR 值通常取 1～99），表示贏過百分之多少的人。成績單上的 PR5- 表示在 PR5 以下。</p>
<p class="mt-2">$$PR=100-\\frac{100R-50}{N}$$（$R$：名次，$N$：總人數；結果取整數）</p>
<p><b>百分位數（$P_p$）</b>：要達到某百分等級<span class="cloze">所需的分數</span>。例如原始分數 250 分的 PR = 93，則 <span class="cloze">$P_{93}=250$</span>。</p>`
      + ex('講解一', '800 人中，阿匾 PR98、阿貞 PR89，兩人名次最多差幾名？',
        `每級 8 人。阿匾贏過 784 人，約 9～16 名；阿貞贏過 712 人，約 81～88 名；最多差 $88-9=$ <span class="cloze">79 名</span>。`)
      + ex('練習一', '8 萬人參加檢定：(1) PR87 約第幾名？(2) 第 2004 名的 PR？(3) 分數恰為 $P_{30}$ 者贏過幾人？',
        `(1) <span class="cloze">9601～10400 名</span>　(2) $\\dfrac{80000-2004}{80000}\\approx97.5\\%$，<span class="cloze">PR97</span>　(3) $800\\times30=$ <span class="cloze">24000 人</span>`)),

    card('能力四：機率', `<p>一次試驗有 $n$ 種<span class="cloze">機會均等</span>的結果，每種機率為 <span class="cloze">$\\dfrac{1}{n}$</span>。</p>
<ul class="list-disc pl-5"><li><b>試驗</b>：例如擲公正硬幣（2 種結果）、擲公正骰子（6 種結果）。</li>
<li><b>事件</b>：部分結果的組合。</li>
<li><b>事件機率</b>：全部 $m$ 種等可能結果中，事件含 $n$ 種，則 <span class="cloze">$p=\\dfrac{n}{m}$</span>。</li>
<li><b>樹狀圖</b>：逐一列出所有可能。</li></ul>
<p class="mt-2">例：公正硬幣投兩次，皆為人頭的機率為 <span class="cloze">$\\dfrac14$</span>。</p>${F.tree}
<p class="mt-3"><b>擲骰子</b>：$n$ 顆（或 $n$ 次）有 <span class="cloze">$6^n$</span> 種結果。兩顆點數和：</p>`
      + table([['和', 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        ['機率', '$\\frac{1}{36}$', '$\\frac{2}{36}$', '$\\frac{3}{36}$', '$\\frac{4}{36}$', '$\\frac{5}{36}$', '<span class="cloze">$\\frac{6}{36}$</span>', '$\\frac{5}{36}$', '$\\frac{4}{36}$', '$\\frac{3}{36}$', '$\\frac{2}{36}$', '$\\frac{1}{36}$']])
      + `<p><b>丟硬幣</b>：$n$ 枚（或 $n$ 次）有 <span class="cloze">$2^n$</span> 種情形。丟三次：</p>`
      + table([['事件', '三正', '二正一反', '一正二反', '三反'], ['機率', '<span class="cloze">$\\frac18$</span>', '<span class="cloze">$\\frac38$</span>', '$\\frac38$', '$\\frac18$']])
      + `<p><b>摸球</b>：袋中紅 $n$、白 $m$，取後放回：$P(\\text{紅})=$ <span class="cloze">$\\dfrac{n}{n+m}$</span>，$P(\\text{白})=\\dfrac{m}{n+m}$。</p>
<p>A 袋紅 $n$ 白 $m$、B 袋紅 $r$ 白 $s$，各取一球：</p>`
      + table([['事件', '皆紅', '皆白', 'A紅B白', 'A白B紅'],
        ['機率', '$\\frac{n}{n+m}\\times\\frac{r}{r+s}$', '$\\frac{m}{n+m}\\times\\frac{s}{r+s}$', '$\\frac{n}{n+m}\\times\\frac{s}{r+s}$', '$\\frac{m}{n+m}\\times\\frac{r}{r+s}$']])
      + ex('講解一', '1～20 號球任取一球：(1) 3 的倍數；(2) 質數且 $\\ge10$。',
        `(1) $\\dfrac{6}{20}=$ <span class="cloze">$\\dfrac{3}{10}$</span>　(2) 11、13、17、19：<span class="cloze">$\\dfrac15$</span>`)
      + ex('練習一', '三人依序抽籤選一人，誰被抽中的機率最大？',
        `$\\dfrac13$、$\\dfrac23\\times\\dfrac12=\\dfrac13$、$\\dfrac23\\times\\dfrac12\\times1=\\dfrac13$，<span class="cloze">三人相等</span>。`)
      + ex('講解二', '擲骰子一次得 $a$，$x^2+ax+2=0$ 有解的機率？',
        `$D=a^2-8\\ge0$，$a=3,4,5,6$，$p=$ <span class="cloze">$\\dfrac23$</span>`)
      + ex('練習二', '擲兩次得 $a,b$，$x^2+ax+b=0$ 有重根的機率？',
        `$a^2=4b$，$(a,b)=(2,1),(4,4)$，$p=\\dfrac{2}{36}=$ <span class="cloze">$\\dfrac{1}{18}$</span>`)),

    card('能力四：抽樣', `<p>抽樣可節省人力、物力與時間，用來<span class="cloze">推估母群</span>；結果有<span class="cloze">誤差</span>，樣本必須具<span class="cloze">代表性</span>。</p>
<ul class="list-disc pl-5"><li><b>母群體</b>：想調查的全部對象，例如全校同學。</li>
<li><b>樣本</b>：由母群抽出、具代表性的一部分，例如全校座號為質數的同學。</li></ul>
<p class="mt-2"><b>捉放法</b>（例如估計七股黑面琵鷺數量：捉、作記號、放回、混合後再捉）：</p>
$$\\frac{\\text{標記總數}}{\\text{母群總數}}=\\frac{\\text{樣本中的標記數}}{\\text{樣本總數}}$$`
      + ex('講解三', '彩券箱丟入 200 張紅紙片，抓出紅紙 5 張、彩券 10 張，約有幾張彩券？',
        `$\\dfrac{200}{x+200}=\\dfrac{5}{15}$，$x=$ <span class="cloze">400 張</span>`)
      + ex('練習三', '櫻桃 300 箱、每箱 100 顆，抽 15 箱發現 30 顆有蟲。',
        `機率 $\\dfrac{30}{1500}=$ <span class="cloze">$2\\%$</span>，全部約 $30000\\times2\\%=$ <span class="cloze">600 顆</span>。`))
  ].join('');

  var traps = [
    '連續資料用<b>直方圖、折線圖</b>；類別資料用<b>長條圖、圓形圖</b>。直方圖的長條相連，長條圖的長條分開。',
    '看圖先確認縱軸單位、起點是否為 0，以及實線、虛線各代表什麼。',
    '圓形圖的百分比總和是 $100\\%$、圓心角總和是 $360^\\circ$；缺的一項用總量扣掉。已知部分求全體要用「<b>除以</b>百分比」。',
    '求中位數與四分位數前，<b>一定要先排序</b>。',
    '全距容易受極端值影響；四分位距 $Q_3-Q_1$ 較穩定。$\\dfrac{Q_3-Q_1}{2}$ 是四分位<b>差</b>，不要混淆。',
    '合併平均不能直接把兩個平均再平均，要按人數<b>加權</b>：$\\dfrac{a\\bar{x}+b\\bar{y}}{a+b}$。',
    '每筆資料都加 $k$，平均數、中位數、眾數都加 $k$；全距與四分位距<b>不變</b>。',
    '解題偏方：缺漏分數類題目，先把平均換回<b>總分</b>（平均 × 次數）。',
    '百分等級是「贏過多少百分比」，<b>不是分數</b>，也不是名次；PR 愈大名次數字愈小。分數較高者 PR 只能確定「大於或等於」。',
    'PR 換名次時得到的是一個<b>範圍</b>：每一級人數 = 總人數 ÷ 100。',
    '機率介於 0 與 1 之間；公式 $\\dfrac{n}{m}$ 只適用於<b>每個結果機會均等</b>時。',
    '擲兩顆骰子要把 $(1,6)$ 與 $(6,1)$ 視為不同結果，共 36 種。',
    '取後放回、公正骰子：<b>前面的結果不影響下一次</b>。',
    '抽籤不分先後，中籤機率相同。',
    '排二位數時，十位數字<b>不能是 0</b>。',
    '「有解」是 $D\\ge0$，「重根」是 $D=0$，「相異兩根」是 $D\\gt0$。',
    '捉放法中，若記號物是<b>額外加入</b>的（如紅紙片），母群與樣本的總數要想清楚是否包含它。',
    '普查適合範圍小、需要每個人資料的情況；檢驗會破壞物品或母群太大時用抽樣。'
  ].map(function (t) { return `<li class="${TP}">⚠️ ${t}</li>`; }).join('');

  var lab = `<div class="${BC}"><h3 class="text-lg font-bold mb-2">資料分析器</h3>
<label class="block mb-1">輸入數值（用逗號、頓號或空格分隔）</label>
<input class="${IN}" data-m22="data" value="81,77,78,85,90,73,65,82,63,72,92" aria-label="資料數值">
<div data-m22="stats" class="mt-3" aria-live="polite"></div></div>
<div class="${BC}"><h3 class="text-lg font-bold mb-2">兩顆骰子點數和模擬器</h3>
<p class="mb-2">長條是實驗的相對次數，圓點是理論機率。試試 36 次與 36000 次有何不同。</p>
<label class="block mb-1">投擲次數（1～100000）</label>
<input class="${IN}" type="number" min="1" max="100000" value="360" data-m22="times" aria-label="投擲次數">
<button type="button" class="mt-2 rounded border border-slate-300 dark:border-slate-600 px-3 py-1" data-m22="roll">重新投擲</button>
<div data-m22="sim" class="mt-3" aria-live="polite"></div></div>`;

  function labInit(root) {
    function el(k) { return root.querySelector('[data-m22="' + k + '"]'); }
    function fmt(v) { return Math.round(v * 10000) / 10000; }
    /* 國中常用四分位數算法：n×k/4 為整數取該項與下一項平均，否則無條件進位 */
    function quartile(a, k) {
      var pos = a.length * k / 4;
      return Number.isInteger(pos) ? (a[pos - 1] + a[pos]) / 2 : a[Math.ceil(pos) - 1];
    }
    function analyze() {
      var parts = el('data').value.split(/[,，、\s]+/).filter(Boolean);
      var a = parts.map(Number);
      if (!a.length || !a.every(Number.isFinite)) {
        el('stats').textContent = '請輸入至少一個數字，只能使用數字與分隔符號。';
        return;
      }
      a.sort(function (x, y) { return x - y; });
      var n = a.length, sum = a.reduce(function (s, v) { return s + v; }, 0);
      var count = new Map();
      a.forEach(function (v) { count.set(v, (count.get(v) || 0) + 1); });
      var top = Math.max.apply(null, Array.from(count.values()));
      var modes = Array.from(count.keys()).filter(function (v) { return count.get(v) === top; });
      var q1 = quartile(a, 1), q2 = quartile(a, 2), q3 = quartile(a, 3);
      var lo = a[0], hi = a[n - 1];
      function X(v) { return hi === lo ? 160 : 20 + (v - lo) / (hi - lo) * 280; }
      var box = seg(X(lo), 35, X(q1), 35) + seg(X(q3), 35, X(hi), 35)
        + `<rect x="${X(q1)}" y="20" width="${X(q3) - X(q1)}" height="30" fill-opacity="0.15" stroke="currentColor"/>`
        + seg(X(q2), 20, X(q2), 50, 'stroke-width="2.5"') + seg(X(lo), 27, X(lo), 43) + seg(X(hi), 27, X(hi), 43)
        + txt(X(lo), 66, fmt(lo)) + (hi === lo ? '' : txt(X(hi), 66, fmt(hi))) + txt(160, 12, '盒狀圖（中線為中位數）');
      el('stats').innerHTML = `<p>排序：${a.join('、')}</p>
<ul class="list-disc pl-5"><li>個數 ${n}，總和 ${fmt(sum)}，平均數 ${fmt(sum / n)}</li>
<li>中位數 ${fmt(q2)}；眾數 ${top === 1 && n > 1 ? '各數都只出現一次' : modes.join('、')}</li>
<li>全距 ${fmt(hi - lo)}</li>
<li>Q1 = ${fmt(q1)}，Q2 = ${fmt(q2)}，Q3 = ${fmt(q3)}</li>
<li>四分位距 ${fmt(q3 - q1)}（四分位差 ${fmt((q3 - q1) / 2)}）</li></ul>` + svg(320, 75, box);
    }
    function roll() {
      var N = Number(el('times').value);
      if (!Number.isInteger(N) || N < 1 || N > 100000) {
        el('sim').textContent = '請輸入 1 到 100000 之間的整數。';
        return;
      }
      var c = new Array(11).fill(0);
      for (var i = 0; i < N; i++) {
        c[Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6)]++;
      }
      var ymax = Math.max(0.2, Math.ceil(Math.max.apply(null, c) / N * 10) / 10);
      var out = '';
      c.forEach(function (v, i) {
        var x = 22 + i * 27, h = v / N / ymax * 130;
        var theory = (6 - Math.abs(i - 5)) / 36;
        out += `<rect x="${x}" y="${150 - h}" width="19" height="${h}" fill-opacity="0.3" stroke="currentColor"/>`
          + `<circle cx="${x + 9.5}" cy="${150 - theory / ymax * 130}" r="3.5"/>` + txt(x + 9.5, 163, i + 2) + txt(x + 9.5, 176, v);
      });
      el('sim').innerHTML = svg(320, 182, out + seg(18, 150, 316, 150) + txt(4, 12, '最高刻度 ' + Math.round(ymax * 100) + '%', 'start'))
        + `<p>點數和 7：實驗 ${(c[5] / N * 100).toFixed(2)}%，理論 16.67%</p>`;
    }
    el('data').addEventListener('input', analyze);
    el('times').addEventListener('input', roll);
    el('roll').addEventListener('click', roll);
    analyze();
    roll();
  }

  var questions = [
    /* ===== 講解與練習 ===== */
    { id: 'math22-1', src: '講解與練習', q: `園遊會冰品收入如圓形圖。刨冰收入 1050 元，總收入與礦泉水收入各多少元？`, img: F.ice,
      opts: ['3500 元、420 元', '3500 元、360 元', '3150 元、378 元', '4200 元、504 元'], ans: 0,
      exp: `總收入 $=1050\\div30\\%=3500$ 元。礦泉水占 $100\\%-30\\%-15\\%-25\\%-18\\%=12\\%$，收入 $3500\\times12\\%=420$ 元。` },
    { id: 'math22-2', src: '講解與練習', q: `A～J 共 10 位學生兩次測驗成績如圖。有幾位進步？哪一次平均較高？`, img: F.aj,
      opts: ['6 位、第一次', '6 位、第二次', '7 位、第二次', '7 位、第一次'], ans: 2,
      exp: `第二次高於第一次的有 A、B、C、E、F、G、J，共 7 位。進步的總分明顯多於退步的總分，故第二次平均較高。` },
    { id: 'math22-3', src: '講解與練習', q: `圖書館某年共借出 18000 本書。傳記的圓心角幾度？借出最多與最少的項目相差幾本？`, img: F.lib,
      opts: ['$72^\\circ$、4400 本', '$80^\\circ$、4000 本', '$80^\\circ$、3000 本', '$72^\\circ$、4000 本'], ans: 1,
      exp: `傳記 $360^\\circ\\times\\dfrac{4000}{18000}=80^\\circ$。科技 $30^\\circ$、推理 $90^\\circ$，言情 $=360^\\circ-80^\\circ-30^\\circ-50^\\circ-90^\\circ=110^\\circ$。最多：$18000\\times\\dfrac{110}{360}=5500$；最少：$18000\\times\\dfrac{1}{12}=1500$；相差 4000 本。（原講義總數寫 20000 本，與圖中數據矛盾，已修正。）` },
    { id: 'math22-4', src: '講解與練習', q: `公正骰子投 50 次的結果如圖（四點的長條被擦掉）。求：四點次數、二點占的百分比、投 200 次時三點約出現幾次。`, img: F.dice,
      opts: ['9 次、$12\\%$、40 次', '9 次、$6\\%$、40 次', '8 次、$12\\%$、30 次', '10 次、$12\\%$、50 次'], ans: 0,
      exp: `四點 $=50-(8+6+10+8+9)=9$。二點 $\\dfrac{6}{50}=12\\%$。依此結果，三點約 $200\\times\\dfrac{10}{50}=40$ 次。` },
    { id: 'math22-5', src: '講解與練習', q: `育安 10 次測驗平均 83 分，去掉最低分 52 與最高分 98 後，平均幾分？`, img: '',
      opts: ['83', '84', '85', '86'], ans: 2,
      exp: `$\\dfrac{83\\times10-52-98}{8}=\\dfrac{680}{8}=85$ 分。` },
    { id: 'math22-6', src: '講解與練習', q: `2、4、6、8、10、12 的算術平均數為 $V$，中位數為 $M$，何者正確？`, img: '',
      opts: ['$V\\gt M$', '$V=M$', '$V\\lt M$', '無法比較'], ans: 1,
      exp: `$V=\\dfrac{42}{6}=7$，$M=\\dfrac{6+8}{2}=7$。` },
    { id: 'math22-7', src: '講解與練習', q: `國文、數學、生物平均 82；國、英、數平均 90；國、英、生平均 88；英、數、生平均 84。四科平均幾分？`, img: '',
      opts: ['84', '85', '86', '87'], ans: 2,
      exp: `四個三科總分相加 $=(82+90+88+84)\\times3=1032$，其中每科各算 3 次，故四科總分 $=344$，平均 $344\\div4=86$。` },
    { id: 'math22-8', src: '講解與練習', q: `麒仲前四次平均 88 分，第五次要考幾分，五次平均才是 90 分？`, img: '',
      opts: ['92', '94', '96', '98'], ans: 3,
      exp: `$(4\\times88+x)\\div5=90$，$x=450-352=98$。` },
    { id: 'math22-9', src: '講解與練習', q: `11 位同學的脈搏：81、77、78、85、90、73、65、82、63、72、92。四分位距為何？`, img: '',
      opts: ['6.5', '13', '15', '29'], ans: 1,
      exp: `排序：63、65、72、73、77、78、81、82、85、90、92。$Q_1=72$（第 3 個），$Q_3=85$（第 9 個），四分位距 $=85-72=13$。（原講義答 6.5，那是四分位差。）` },
    { id: 'math22-10', src: '講解與練習', q: `8 隻老鼠走迷宮的秒數：2、6.5、2.5、8.6、9.3、7.2、16.5、18。四分位距為何？`, img: '',
      opts: ['4.2', '7.9', '8.4', '16'], ans: 2,
      exp: `排序：2、2.5、6.5、7.2、8.6、9.3、16.5、18。$Q_1=\\dfrac{2.5+6.5}{2}=4.5$，$Q_3=\\dfrac{9.3+16.5}{2}=12.9$，四分位距 $=12.9-4.5=8.4$。（原講義答 4.2，那是四分位差。）` },
    { id: 'math22-11', src: '講解與練習', q: `800 人參加測驗，阿匾 PR=98，阿貞 PR=89。兩人名次最多相差幾名？`, img: '',
      opts: ['65', '72', '79', '80'], ans: 2,
      exp: `每級 8 人。阿匾約 9～16 名，阿貞約 81～88 名，最多相差 $88-9=79$ 名。` },
    { id: 'math22-12', src: '講解與練習', q: `8 萬人參加英檢，育平的 PR=87，他的名次大約在哪個範圍？`, img: '',
      opts: ['8801～9600 名', '9601～10400 名', '10401～11200 名', '69601～70400 名'], ans: 1,
      exp: `每級 800 人，贏過 $800\\times87=69600$ 人，且少於 $69600+800$ 人，故名次約在 9601～10400 名。` },
    { id: 'math22-13', src: '講解與練習', q: `8 萬人參加英檢，育安排第 2004 名，百分等級為多少？`, img: '',
      opts: ['96', '97', '98', '99'], ans: 1,
      exp: `$\\dfrac{80000-2004}{80000}\\times100\\%\\approx97.5\\%$，百分等級為 97。也可用 $PR=100-\\dfrac{100\\times2004-50}{80000}\\approx97.5$。` },
    { id: 'math22-14', src: '講解與練習', q: `8 萬人參加英檢，子恆的分數恰為第 30 百分位數，他約贏過幾人？`, img: '',
      opts: ['2400', '23200', '24000', '56000'], ans: 2,
      exp: `$80000\\div100=800$，$800\\times30=24000$ 人。` },
    { id: 'math22-15', src: '講解與練習', q: `1～20 號球任取一球，抽到 3 的倍數的機率？`, img: '',
      opts: ['$\\dfrac14$', '$\\dfrac{3}{10}$', '$\\dfrac13$', '$\\dfrac{7}{20}$'], ans: 1,
      exp: `3、6、9、12、15、18 共 6 個，$p=\\dfrac{6}{20}=\\dfrac{3}{10}$。` },
    { id: 'math22-16', src: '講解與練習', q: `1～20 號球任取一球，號碼是質數且 $\\ge10$ 的機率？`, img: '',
      opts: ['$\\dfrac15$', '$\\dfrac14$', '$\\dfrac{3}{10}$', '$\\dfrac25$'], ans: 0,
      exp: `11、13、17、19 共 4 個，$p=\\dfrac{4}{20}=\\dfrac15$。` },
    { id: 'math22-17', src: '講解與練習', q: `衍邵、佑鈞、崇賢依序抽籤，選出一人參賽。誰被抽中的機率最大？`, img: '',
      opts: ['衍邵', '佑鈞', '崇賢', '三人相等'], ans: 3,
      exp: `衍邵 $\\dfrac13$；佑鈞 $\\dfrac23\\times\\dfrac12=\\dfrac13$；崇賢 $\\dfrac23\\times\\dfrac12\\times1=\\dfrac13$。` },
    { id: 'math22-18', src: '講解與練習', q: `擲公正骰子一次得 $a$，方程式 $x^2+ax+2=0$ 有解的機率？`, img: '',
      opts: ['$\\dfrac13$', '$\\dfrac12$', '$\\dfrac23$', '$\\dfrac56$'], ans: 2,
      exp: `$D=a^2-8\\ge0$，$a=3,4,5,6$，$p=\\dfrac46=\\dfrac23$。` },
    { id: 'math22-19', src: '講解與練習', q: `擲骰子兩次依序得 $a,b$，方程式 $x^2+ax+b=0$ 有重根的機率？`, img: '',
      opts: ['$\\dfrac{1}{36}$', '$\\dfrac{1}{18}$', '$\\dfrac{1}{12}$', '$\\dfrac19$'], ans: 1,
      exp: `需 $a^2=4b$，$a$ 為偶數：$(2,1)$、$(4,4)$ 符合；$(6,9)$ 不合。$p=\\dfrac{2}{36}=\\dfrac{1}{18}$。` },
    { id: 'math22-20', src: '講解與練習', q: `摸彩箱丟入 200 張紅紙片攪拌後抓一把，有紅紙 5 張、彩券 10 張。箱中約有幾張彩券？`, img: '',
      opts: ['200', '300', '400', '600'], ans: 2,
      exp: `$\\dfrac{200}{x+200}=\\dfrac{5}{15}$，$x+200=600$，$x=400$。` },
    { id: 'math22-21', src: '講解與練習', q: `櫻桃 300 箱、每箱 100 顆，抽驗 15 箱發現 30 顆有蟲。有蟲機率與全部有蟲顆數約為？`, img: '',
      opts: ['$2\\%$、600 顆', '$2\\%$、300 顆', '$3\\%$、900 顆', '$10\\%$、3000 顆'], ans: 0,
      exp: `抽驗 $1500$ 顆，$p=\\dfrac{30}{1500}=2\\%$；全部約 $30000\\times2\\%=600$ 顆。` },

    /* ===== 十分鐘即時練習：統計圖表 ===== */
    { id: 'math22-22', src: '十分鐘即時練習', q: `全校 2600 人的上學交通方式如圖，搭捷運的有幾人？`, img: F.traffic,
      opts: ['760', '780', '800', '820'], ans: 1,
      exp: `捷運占 $100\\%-25\\%-20\\%-10\\%-15\\%=30\\%$，$2600\\times30\\%=780$ 人。（原講義選項多一個 0，已修正。）` },
    { id: 'math22-23', src: '十分鐘即時練習', q: `218 班數學成績直方圖如下，80 分（含）以上約占百分之幾？`, img: F.hist,
      opts: ['$13.4\\%$', '$14.4\\%$', '$15.4\\%$', '$16.4\\%$'], ans: 2,
      exp: `總人數 $1+3+4+7+5+7+6+4+2=39$，80 分以上 $4+2=6$ 人，$\\dfrac{6}{39}\\approx15.4\\%$。` },
    { id: 'math22-24', src: '十分鐘即時練習', q: `書局耶誕節營收如圓形圖，$\\angle BOC$（漫畫）是幾度？`, img: F.shop,
      opts: ['$110^\\circ$', '$115^\\circ$', '$120^\\circ$', '$125^\\circ$'], ans: 2,
      exp: `$\\angle BOC=360^\\circ\\times\\dfrac{1200}{1500+900+1200}=120^\\circ$。` },
    { id: 'math22-25', src: '十分鐘即時練習', q: `兩次段考數學成績折線圖如下（點在各組中點），50 到 100 分之間的人數變化為何？`, img: F.two,
      opts: ['增加 5 人', '減少 5 人', '增加 6 人', '減少 6 人'], ans: 3,
      exp: `第一次：$4+5+8+6+7=30$ 人；第二次：$5+7+6+4+2=24$ 人，減少 6 人。（原題寫「50 到 90 分」，與解答不符，已修正。）` },
    { id: 'math22-26', src: '十分鐘即時練習', q: `模範生選舉各班得票如圖，誰當選？`, img: F.vote,
      opts: ['長婷', '珍昌', '平手', '不能比較'], ans: 0,
      exp: `長婷 $15+20+25+30+30=120$ 票；珍昌 $25+20+15+10+10=80$ 票。` },

    /* ===== 十分鐘即時練習：集中與變異量數 ===== */
    { id: 'math22-27', src: '十分鐘即時練習', q: `60 位員工的禮券如下表，平均價值約幾元？<table class="my-2 text-center"><tr><td class="border px-3">面額（元）</td><td class="border px-3">1000</td><td class="border px-3">1500</td><td class="border px-3">2000</td><td class="border px-3">2500</td></tr><tr><td class="border px-3">人數</td><td class="border px-3">$x$</td><td class="border px-3">10</td><td class="border px-3">20</td><td class="border px-3">15</td></tr></table>`, img: '',
      opts: ['1719.6', '1917.6', '1617.9', '1791.7'], ans: 3,
      exp: `$x=60-10-20-15=15$。平均 $=\\dfrac{1000\\times15+1500\\times10+2000\\times20+2500\\times15}{60}=\\dfrac{107500}{60}\\approx1791.7$ 元。` },
    { id: 'math22-28', src: '十分鐘即時練習', q: `算術平均數屬於哪一類？`, img: '',
      opts: ['離中趨勢量數', '集中趨勢量數', '週期性', '相關性'], ans: 1,
      exp: `平均數、中位數、眾數都是集中趨勢量數。` },
    { id: 'math22-29', src: '十分鐘即時練習', q: `文羽 10 次考試最高 98、最低 52，去掉兩者後平均 80。原平均為何？`, img: '',
      opts: ['77', '78', '79', '80'], ans: 2,
      exp: `$\\dfrac{80\\times8+98+52}{10}=\\dfrac{790}{10}=79$。` },
    { id: 'math22-30', src: '十分鐘即時練習', q: `五人裝訂作業的時間為 12、14、16、11、12 秒，平均為 $a$、中位數為 $b$，則 $a+b=$？`, img: '',
      opts: ['1', '12', '13', '25'], ans: 3,
      exp: `$a=\\dfrac{65}{5}=13$；排序 11、12、12、14、16，$b=12$；$a+b=25$。` },
    { id: 'math22-31', src: '十分鐘即時練習', q: `全班每人成績加 5 分，算術平均數與中位數如何變化？`, img: '',
      opts: ['增加 5、減少 5', '減少 5、增加 5', '增加 5、增加 5', '減少 5、減少 5'], ans: 2,
      exp: `每筆資料都加 5，平均數與中位數也都加 5。` },

    /* ===== 十分鐘即時練習：百分等級 ===== */
    { id: 'math22-32', src: '十分鐘即時練習', q: `芳于總分 200，PR=68；秀慧同一測驗總分 210，PR=$a$。$a$ 可能為？`, img: '',
      opts: ['58', '66', '67', '70'], ans: 3,
      exp: `分數較高，PR 不會較低，故 $a\\ge68$，只有 70 符合。` },
    { id: 'math22-33', src: '十分鐘即時練習', q: `30000 人參加會考，仲寬 PR=94，他贏過的人數在哪個範圍？`, img: '',
      opts: ['28200～28499', '28200～28500', '28200～28501', '28201～28499'], ans: 0,
      exp: `每級 300 人。至少贏過 $30000\\times0.94=28200$ 人，至多 $28200+300-1=28499$ 人。` },
    { id: 'math22-34', src: '十分鐘即時練習', q: `400 人參加測驗，勝峰 PR=90，名次最差是第幾名？`, img: '',
      opts: ['39', '40', '41', '42'], ans: 1,
      exp: `$400\\times(1-90\\%)=40$，名次約在 37～40 名，最差第 40 名。` },
    { id: 'math22-35', src: '十分鐘即時練習', q: `500 人參加技藝競賽，子揚 PR=89，他的名次可能在哪個範圍？`, img: '',
      opts: ['49～55 名', '50～55 名', '51～56 名', '51～55 名'], ans: 3,
      exp: `每級 5 人，$500\\times89\\%=445$，贏過 445～449 人，名次 51～55。` },
    { id: 'math22-36', src: '十分鐘即時練習', q: `路跑競賽共 1000 人，小馬第 75 名，百分等級為多少？`, img: '',
      opts: ['89', '90', '91', '92'], ans: 3,
      exp: `贏過 $1000-75=925$ 人，每級 10 人，$925\\div10=92.5$，PR=92。（原題漏列總人數 1000 人，已補。）` },

    /* ===== 十分鐘即時練習：抽樣 ===== */
    { id: 'math22-37', src: '十分鐘即時練習', q: `下列何種情況較適合普查？`, img: '',
      opts: ['進口奶粉的帶菌程度', '廣播節目的收視率', '市長候選人的支持度', '全校學生的興趣調查'], ans: 3,
      exp: `全校學生範圍有限，且需要每個人的資料，適合普查。奶粉檢驗具破壞性，其餘母群太大，宜用抽樣。` },
    { id: 'math22-38', src: '十分鐘即時練習', q: `奇異果 900 箱、每箱 40 顆，打開 2 箱發現 5 顆損傷。抽樣結果中完好的機率？`, img: '',
      opts: ['$\\dfrac{1}{16}$', '$\\dfrac{15}{16}$', '$\\dfrac{3}{16}$', '$\\dfrac{13}{16}$'], ans: 1,
      exp: `抽驗 $80$ 顆，$\\dfrac{80-5}{80}=\\dfrac{15}{16}$。` },
    { id: 'math22-39', src: '十分鐘即時練習', q: `20 條虱目魚作記號放回池中，一段時間後抓 50 條，有 4 條有記號。池中約有幾條魚？`, img: '',
      opts: ['250', '300', '200', '350'], ans: 0,
      exp: `$\\dfrac{20}{x}=\\dfrac{4}{50}$，$x=250$。` },
    { id: 'math22-40', src: '十分鐘即時練習', q: `從一堆米取 100 粒染紅後放回拌勻，再取 100 粒，有 10 粒紅色。這堆米約有幾粒？`, img: '',
      opts: ['600', '800', '1000', '1200'], ans: 2,
      exp: `$\\dfrac{100}{x}=\\dfrac{10}{100}$，$x=1000$。` },
    { id: 'math22-41', src: '十分鐘即時練習', q: `將 20 隻紅紙鶴放入一堆白紙鶴中拌勻，抓一把有白 62 隻、紅 2 隻。原先白紙鶴約幾隻？`, img: '',
      opts: ['500', '600', '620', '520'], ans: 2,
      exp: `紅白比例 $2:62=20:x$，$x=620$。` },

    /* ===== 基本觀念題 ===== */
    { id: 'math22-42', src: '基本觀念題', q: `每月支出 50000 元，其中衣著 5000 元，圓面積圖中的圓心角幾度？`, img: '',
      opts: ['$45^\\circ$', '$31.5^\\circ$', '$50^\\circ$', '$36^\\circ$'], ans: 3,
      exp: `$360^\\circ\\times\\dfrac{5000}{50000}=36^\\circ$。` },
    { id: 'math22-43', src: '基本觀念題', q: `圓面積圖中交通費扇形的圓心角為 $60^\\circ$，交通費占總預算多少？`, img: '',
      opts: ['$\\dfrac16$', '$\\dfrac15$', '$\\dfrac14$', '$\\dfrac13$'], ans: 0,
      exp: `$\\dfrac{60}{360}=\\dfrac16$。` },
    { id: 'math22-44', src: '基本觀念題', q: `全校分六組繪製圓面積圖，三年級男生圓心角 $45^\\circ$，共 300 人。全校幾人？`, img: '',
      opts: ['1350', '2000', '2400', '4500'], ans: 2,
      exp: `$\\dfrac{300}{x}=\\dfrac{45}{360}=\\dfrac18$，$x=2400$。` },
    { id: 'math22-45', src: '基本觀念題', q: `奧麗薇去年 12 個月收支如圖，何者正確？`, img: F.money,
      opts: ['收入最多的是 8 月', '整年平均收入為 24000 元', '整年平均支出為 20000 元', '有 3 個月收支相抵不夠'], ans: 3,
      exp: `收入最多是 10 月。平均收入 $\\dfrac{292}{12}$ 千元 $\\approx24333$ 元；平均支出 $\\dfrac{266}{12}$ 千元 $\\approx22167$ 元。支出大於收入的是 1、2、8 月，共 3 個月。` },
    { id: 'math22-46', src: '基本觀念題', q: `從 0、1、2、3、4 任取兩個不同數字排成二位數，為偶數的機率？`, img: '',
      opts: ['$\\dfrac85$', '$\\dfrac83$', '$\\dfrac58$', '$\\dfrac38$'], ans: 2,
      exp: `十位不可為 0，共 $4\\times4=16$ 個。偶數有 10、12、14、20、24、30、32、34、40、42 共 10 個，$p=\\dfrac{10}{16}=\\dfrac58$。` },
    { id: 'math22-47', src: '基本觀念題', q: `投一顆骰子兩次，點數和為 7 的機率？`, img: '',
      opts: ['$\\dfrac16$', '$\\dfrac18$', '$\\dfrac{1}{10}$', '$\\dfrac{1}{12}$'], ans: 0,
      exp: `$(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ 共 6 種，$p=\\dfrac{6}{36}=\\dfrac16$。` },
    { id: 'math22-48', src: '基本觀念題', q: `甲、乙各自從 1、2、3、4 任寫一個數字，甲的數字大於乙的機率？`, img: '',
      opts: ['$\\dfrac56$', '$\\dfrac18$', '$\\dfrac38$', '$\\dfrac{1}{12}$'], ans: 2,
      exp: `共 $4\\times4=16$ 種。甲大於乙：$(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)$ 共 6 種，$p=\\dfrac38$。` },
    { id: 'math22-49', src: '基本觀念題', q: `公正骰子連投兩次，點數和小於 6 的機率為 $a$，大於 6 的機率為 $b$，$a+b=$？`, img: '',
      opts: ['$\\dfrac{27}{36}$', '$\\dfrac{31}{36}$', '$\\dfrac{27}{31}$', '$\\dfrac{30}{31}$'], ans: 1,
      exp: `扣掉和等於 6 的 5 種：$(1,5),(2,4),(3,3),(4,2),(5,1)$，$a+b=\\dfrac{36-5}{36}=\\dfrac{31}{36}$。` },
    { id: 'math22-50', src: '基本觀念題', q: `彰化到新竹，走山線有 4 種方法，走海線有 5 種。任選一種，走海線的機率？`, img: '',
      opts: ['$\\dfrac12$', '$\\dfrac49$', '$\\dfrac59$', '$\\dfrac54$'], ans: 2,
      exp: `共 $9$ 種等可能方法，海線 5 種，$p=\\dfrac59$。` },
    { id: 'math22-51', src: '基本觀念題', q: `有三個小孩的家庭，恰為兩男一女的機率？（生男生女機會均等）`, img: '',
      opts: ['$\\dfrac18$', '$\\dfrac14$', '$\\dfrac38$', '$\\dfrac58$'], ans: 2,
      exp: `樹狀圖共 8 種，兩男一女有 BBG、BGB、GBB 共 3 種，$p=\\dfrac38$。${F.kids}` },

    /* ===== 溫故歷屆基測試題 ===== */
    { id: 'math22-52', src: '溫故歷屆基測試題', q: `【95 基測一】甲廠牌 2005 年市場占有率是 2000 年的幾倍？`, img: F.share,
      opts: ['20', '18', '10', '5'], ans: 2,
      exp: `2005 年為 $20\\%$，2000 年為 $2\\%$，$20\\div2=10$ 倍。` },
    { id: 'math22-53', src: '溫故歷屆基測試題', q: `【95 基測一】均勻骰子前兩次都丟出 1 點。第三次丟出 1、3、5 點的機率分別為 $a,b,c$，何者正確？`, img: '',
      opts: ['$a\\gt b\\gt c$', '$a\\lt b=c$', '$a\\lt b\\lt c$', '$a=b=c$'], ans: 3,
      exp: `每次投擲互不影響，$a=b=c=\\dfrac16$。` },
    { id: 'math22-54', src: '溫故歷屆基測試題', q: `【95 基測一】工藝成績折線圖如下，全班平均幾分？`, img: F.craft,
      opts: ['75', '77.5', '82.5', '90'], ans: 2,
      exp: `$\\dfrac{70\\times6+75\\times12+80\\times8+85\\times8+90\\times12+95\\times6}{52}=\\dfrac{4290}{52}=82.5$。圖形左右對稱，平均即中心值。` },
    { id: 'math22-55', src: '溫故歷屆基測試題', q: `【95 基測二】小華 6～12 月的零用錢與支出如第一圖，剩餘全部存起。每月所存金額的折線圖為何？`, img: F.saving,
      opts: ['圖 (A)', '圖 (B)', '圖 (C)', '圖 (D)'], ans: 3,
      exp: `存款 = 零用錢 − 支出。6～12 月依序為 100、100、100、100、100、150、200 元，即圖 (D)。` },
    { id: 'math22-56', src: '溫故歷屆基測試題', q: `【95 基測二】甲筒有 1、2、3 號球，乙筒有 2、3、4 號球。阿友取甲筒、阿哲取乙筒各一球，阿友號碼小於阿哲的機率？`, img: F.drums,
      opts: ['$\\dfrac39$', '$\\dfrac49$', '$\\dfrac59$', '$\\dfrac69$'], ans: 3,
      exp: `共 $3\\times3=9$ 種。符合者：$(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)$ 共 6 種，$p=\\dfrac69$。` },
    { id: 'math22-57', src: '溫故歷屆基測試題', q: `【94 基測二】箱中 48 張折價券：1 元 24 張、5 元 12 張、10 元 6 張、15 元 4 張、20 元 2 張。抽中 15 元券的機率？`, img: '',
      opts: ['$\\dfrac14$', '$\\dfrac15$', '$\\dfrac{1}{12}$', '$\\dfrac{1}{48}$'], ans: 2,
      exp: `$p=\\dfrac{4}{48}=\\dfrac{1}{12}$。` },
    { id: 'math22-58', src: '溫故歷屆基測試題', q: `【94 基測二】元元與嘉嘉八次週考成績如圖，何者正確？`, img: F.week,
      opts: ['兩人每次成績最多相差 60 分', '兩人每次成績最少相差 60 分', '嘉嘉八次平均超過 60 分', '元元八次平均超過 60 分'], ans: 3,
      exp: `兩人每次差距都遠小於 60 分。嘉嘉多數在 60 分以下，平均低於 60。元元只有第三次略低於 60，其餘都在 60 分以上，平均超過 60 分。` },
    { id: 'math22-59', src: '溫故歷屆基測試題', q: `【93 基測一】籤筒有 1～21 號籤，任抽一支，下列敘述何者<b>錯誤</b>？`, img: '',
      opts: ['抽中 2 的倍數機率為 $\\dfrac12$', '抽中 3 的倍數機率為 $\\dfrac13$', '抽中 6 的倍數機率為 $\\dfrac17$', '抽中 7 的倍數機率為 $\\dfrac17$'], ans: 0,
      exp: `2 的倍數有 10 個，機率 $\\dfrac{10}{21}\\ne\\dfrac12$。其餘：3 的倍數 $\\dfrac{7}{21}$、6 的倍數 $\\dfrac{3}{21}$、7 的倍數 $\\dfrac{3}{21}$ 皆正確。` },
    { id: 'math22-60', src: '溫故歷屆基測試題', q: `【93 基測一】男生 $a$ 人平均體重 56 公斤，女生 $b$ 人平均 48 公斤，全班平均 54 公斤。$a,b$ 的關係？`, img: '',
      opts: ['$a=3b$', '$3a=b$', '$7a=6b$', '$6a=7b$'], ans: 0,
      exp: `$\\dfrac{56a+48b}{a+b}=54$，$2a=6b$，$a=3b$。` },
    { id: 'math22-61', src: '溫故歷屆基測試題', q: `【93 基測二】袋中白球 2 個、紅球 3 個，取後放回。前兩次都取出白球，第三次取白球機率 $p$、紅球機率 $q$，何者正確？`, img: '',
      opts: ['$p\\lt q$', '$p=q$', '$p\\gt q$', '無法比較'], ans: 0,
      exp: `取後放回，各次互不影響：$p=\\dfrac25$，$q=\\dfrac35$，$p\\lt q$。` },

    /* ===== 模擬學力基測試題 ===== */
    { id: 'math22-62', src: '模擬學力基測試題', q: `兩人猜拳平手的機率為 $a$，三人猜拳平手的機率為 $b$，$a-b=$？`, img: '',
      opts: ['$\\dfrac16$', '$-\\dfrac16$', '$0$', '$1$'], ans: 2,
      exp: `兩人：$a=\\dfrac39=\\dfrac13$。三人平手為「全相同」3 種或「全不同」6 種：$b=\\dfrac{3+6}{27}=\\dfrac13$。故 $a-b=0$。` },
    { id: 'math22-63', src: '模擬學力基測試題', q: `大、小骰子各一同時投擲，大骰點數作十位、小骰作個位，二位數大於 35 的機率？`, img: '',
      opts: ['$\\dfrac{19}{36}$', '$\\dfrac{17}{36}$', '$\\dfrac{15}{36}$', '$\\dfrac{13}{36}$'], ans: 0,
      exp: `十位 3：只有 36（1 種）；十位 4、5、6：個位任意（18 種）。$p=\\dfrac{19}{36}$。` },
    { id: 'math22-64', src: '模擬學力基測試題', q: `學生家長職業如圓形圖，農人與商人相差 100 人。失業的家長有幾位？`, img: F.job,
      opts: ['10', '15', '20', '25'], ans: 3,
      exp: `商比農多 $30\\%-10\\%=20\\%$，總人數 $100\\div20\\%=500$。失業占 $100\\%-(25+10+15+30+15)\\%=5\\%$，$500\\times5\\%=25$ 人。` },
    { id: 'math22-65', src: '模擬學力基測試題', q: `兩次段考數學成績折線圖如下，哪一次平均較高？`, img: F.exam,
      opts: ['第一次', '第二次', '一樣高', '不能比較'], ans: 1,
      exp: `以組中點計算，兩次各 50 人。第一次 $\\dfrac{3270}{50}=65.4$；第二次 $\\dfrac{3420}{50}=68.4$。` },
    { id: 'math22-66', src: '模擬學力基測試題', q: `家偉一週花 800 元，用途如圖。網咖費節省 $50\\%$、飲料費節省 $10\\%$，約可省幾元？（四捨五入到整數）`, img: F.spend,
      opts: ['152', '153', '154', '155'], ans: 3,
      exp: `網咖 $800\\times36\\%\\times50\\%=144$；飲料 $800\\times14\\%\\times10\\%=11.2$；合計 $155.2\\approx155$ 元。` },
    { id: 'math22-67', src: '模擬學力基測試題', q: `$BMI=\\dfrac{\\text{體重（公斤）}}{\\text{身高（公尺）}^2}$。身高 170 公分、體重 70 公斤者，要使 BMI 降到 20，約需減重幾公斤？`, img: '',
      opts: ['10.2', '11.2', '12.2', '13.2'], ans: 2,
      exp: `設減重 $x$ 公斤：$\\dfrac{70-x}{1.7^2}=20$，$70-x=57.8$，$x=12.2$。` },
    { id: 'math22-68', src: '模擬學力基測試題', q: `某球隊 40 場比賽的勝、敗、和比例如圖。勝率 $=\\dfrac{\\text{勝場數}}{\\text{出賽場數}-\\text{和場數}}$，勝率約百分之幾？`, img: F.yankee,
      opts: ['61.1', '61.2', '61.3', '61.4'], ans: 0,
      exp: `勝 $40\\times55\\%=22$ 場，和 $40\\times10\\%=4$ 場，$\\dfrac{22}{36}\\approx61.1\\%$。` },
    { id: 'math22-69', src: '模擬學力基測試題', q: `22 萬人參加基測，育茹 PR=86，珮如贏過的人數在 169400～171500 人之間。珮如的 PR 值為何？`, img: '',
      opts: ['76', '77', '78', '79'], ans: 1,
      exp: `每級 $220000\\div100=2200$ 人。$169400\\div2200=77$，且 $171500\\lt2200\\times78=171600$，故 PR=77。（原題寫「排名 169000～172000 名」，與解答矛盾，已修正。）` },
    { id: 'math22-70', src: '模擬學力基測試題', q: `七個數由小到大排列，平均 47；前四數平均 42，後四數平均 51。中位數為何？`, img: '',
      opts: ['23', '33', '43', '53'], ans: 2,
      exp: `第 4 個數被重複計算一次：$42\\times4+51\\times4-47\\times7=43$。` },
    { id: 'math22-71', src: '模擬學力基測試題', q: `甲到乙有 3 條路，乙到丙有 $b_1,b_2,b_3,b_4$ 四條路。甲到丙有 $x$ 種走法；朋友在 $b_3$ 路等，遇到朋友的機率為 $y$。$xy=$？`, img: '',
      opts: ['3', '4', '6', '8'], ans: 0,
      exp: `$x=3\\times4=12$，$y=\\dfrac{3\\times1}{12}=\\dfrac14$，$xy=3$。` },

    /* ===== 進階練習題 ===== */
    { id: 'math22-72', src: '進階練習題', q: `袋中有 5 個相同大小的球：黃 4、白 1。再放入黃、白各 2 個，取到白球的機率如何改變？`, img: '',
      opts: ['變大', '變小', '不變', '變為原來的兩倍'], ans: 0,
      exp: `原本 $\\dfrac15$；之後白球 3 個、共 9 個，$\\dfrac39=\\dfrac13$，變大（但不是兩倍）。（原題黃球寫 3 個，與總數 5 不符，已修正。）` },
    { id: 'math22-73', src: '進階練習題', q: `袋中紅、白球共 24 顆，隨機抽 5 球得紅球 3 顆。袋中紅球最可能有幾顆？`, img: '',
      opts: ['13', '14', '15', '16'], ans: 1,
      exp: `估計紅球占 $\\dfrac35$，$24\\times\\dfrac35=14.4$，最接近 14 顆。` },
    { id: 'math22-74', src: '進階練習題', q: `同時投兩顆骰子，下列敘述何者<b>錯誤</b>？`, img: '',
      opts: ['一顆 1 點、一顆 6 點的機率為 $\\dfrac{1}{18}$', '兩顆都是 6 點的機率為 $\\dfrac{1}{36}$', '點數和為 9 的機率為 $\\dfrac19$', '點數和不大於 6 的機率為 $\\dfrac23$'], ans: 3,
      exp: `和為 2～6 共 $1+2+3+4+5=15$ 種，機率 $\\dfrac{15}{36}=\\dfrac{5}{12}$，不是 $\\dfrac23$。` },
    { id: 'math22-75', src: '進階練習題', q: `電聯車有三節車廂，芳琦、詩涵各自任選一節，兩人同車廂的機率？`, img: '',
      opts: ['$\\dfrac19$', '$\\dfrac16$', '$\\dfrac13$', '$\\dfrac12$'], ans: 2,
      exp: `共 $3\\times3=9$ 種，同車廂 3 種，$p=\\dfrac39=\\dfrac13$。` },
    { id: 'math22-76', src: '進階練習題', q: `園遊會收入：可樂 1600 元、玫瑰花 2400 元、愛玉冰 2000 元。圓形圖中可樂的圓心角為？`, img: '',
      opts: ['$90^\\circ$', '$96^\\circ$', '$100^\\circ$', '$120^\\circ$'], ans: 1,
      exp: `$360^\\circ\\times\\dfrac{1600}{6000}=96^\\circ$。` },
    { id: 'math22-77', src: '進階練習題', q: `218 班園遊會收入如圖。木雕比衣服多 1800 元，綠茶與咖啡收入相差幾元？`, img: F.fair,
      opts: ['1200', '1100', '1000', '900'], ans: 0,
      exp: `總收入 $1800\\div(22\\%-13\\%)=20000$；冷飲 $20000\\times30\\%=6000$；相差 $6000\\times(30\\%-10\\%)=1200$ 元。` },
    { id: 'math22-78', src: '進階練習題', q: `公正骰子投兩次，依序得 $x,y$。何者正確？`, img: '',
      opts: ['$(x,y)$ 必落在第一象限', '$x=1$ 的機率為 $\\dfrac12$', '$(x,y)$ 為 $2x+y=6$ 的解的機率為 $\\dfrac16$', '$x\\gt y$ 的機率為 $\\dfrac12$'], ans: 0,
      exp: `$x,y$ 皆為正，故必在第一象限。$P(x=1)=\\dfrac16$；$2x+y=6$ 的解只有 $(1,4),(2,2)$，機率 $\\dfrac{1}{18}$；$P(x\\gt y)=\\dfrac{15}{36}=\\dfrac{5}{12}$。` },
    { id: 'math22-79', src: '進階練習題', q: `公正硬幣連投 3 次：三次正面機率 $a$、兩正一反 $b$、恰一次正面 $c$、至少一次正面 $d$。$a+b+c-d=$？`, img: '',
      opts: ['$0$', '$\\dfrac38$', '$\\dfrac12$', '$\\dfrac78$'], ans: 0,
      exp: `$a=\\dfrac18,\\ b=\\dfrac38,\\ c=\\dfrac38,\\ d=1-\\dfrac18=\\dfrac78$，所以 $a+b+c-d=0$。` },
    { id: 'math22-80', src: '進階練習題', q: `籤筒有 1～10 號，抽出號碼 $a$，使 $a-3$ 為正數且 $a-7$ 為負數的機率？`, img: '',
      opts: ['$\\dfrac{1}{10}$', '$\\dfrac15$', '$\\dfrac25$', '$\\dfrac{3}{10}$'], ans: 3,
      exp: `$3\\lt a\\lt7$，$a=4,5,6$，$p=\\dfrac{3}{10}$。` },
    { id: 'math22-81', src: '進階練習題', q: `從原點出發擲公正硬幣，正面向右 1 單位，反面向上 1 單位。擲四次到達 $(3,1)$ 的機率？`, img: '',
      opts: ['$\\dfrac18$', '$\\dfrac{3}{16}$', '$\\dfrac14$', '$\\dfrac{5}{16}$'], ans: 2,
      exp: `需 3 正 1 反：反面可出現在 4 個位置之一，共 4 種；全部 $2^4=16$ 種，$p=\\dfrac14$。` }
  ];

  window.MATH_DATA.math22 = {
    notes: notes,
    traps: traps,
    lab: lab,
    labInit: labInit,
    questions: questions
  };
})();
