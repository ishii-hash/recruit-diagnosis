// 採用サイト診断.ai 紹介カルーセル（4:5 / 1080x1350）を PNG に書き出す
// 使い方: node sns/carousel-01/build.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const BRAND = '採用サイト診断.ai';

const items = [
  { title: ['職種名を', '見出しに入れる'], mark: 0,
    before: '「スタッフ募集」', after: '「法人営業（未経験OK）」と<br>職種名をそのまま書く',
    note: '求職者は、まず「何の仕事か」で<br>読むかどうかを決めます。' },
  { title: ['待遇は', '数字で書く'], mark: 1,
    before: '「福利厚生充実」', after: '「住宅手当 月2万円・<br>年間休日125日」',
    note: '数字があるだけで、<br>比べてもらえる会社になります。' },
  { title: ['1日の流れを', '見せる'], mark: 0,
    before: '「やりがいのある<br>仕事です」', after: '9:00 朝会 → 10:00 商談 →<br>13:00 提案書づくり…',
    note: '働く自分を想像できると、<br>応募の不安が減ります。' },
  { title: ['実績を', '数字で語る'], mark: 1,
    before: '「業界トップクラス」', after: '「取引社数320社・<br>継続率92%」',
    note: '形容詞より数字のほうが、<br>信頼されます。' },
  { title: ['社員の声を', '2人以上のせる'], mark: 0,
    before: '代表メッセージだけ', after: '年次や職種の違う<br>社員インタビューを2人以上',
    note: '「自分に近い人」がいると、<br>入社後が想像しやすくなります。' },
  { title: ['応募ボタンを', '最初の画面に'], mark: 0,
    before: 'ページの一番下に<br>応募ボタン', after: '開いてすぐ見える場所に<br>応募ボタンを置く',
    note: '読み終わる前に、<br>応募したくなる人もいます。' },
  { title: ['「まず話を聞く」', '入口をつくる'], mark: 0,
    before: '入口は<br>「応募する」だけ', after: '「カジュアル面談」<br>「見学する」も選べる',
    note: '応募の一歩手前の人を、<br>取りこぼさずにすみます。' },
  { title: ['スマホで', '読みやすくする'], mark: 0,
    before: 'PC前提の<br>細かい文字と横長の表', after: 'スマホで指1本で<br>読み進められる画面',
    note: '求職者の多くは、<br>スマホで採用サイトを見ています。' },
];
const N = items.length;
const pad = (n) => String(n).padStart(2, '0');

const footer = `<div class="footer"><img src="hr_hacker_mark.png" alt="">${BRAND}</div>`;

const cover = `
<section class="slide cover">
  <div class="tag">採用サイト × 応募</div>
  <h1>応募が集まる<br><span class="mk">採用サイト</span><br>${N}つのチェック</h1>
  <p class="lead">求人を出しても、<br>応募が来ない。<br>原因は「サイトの中身」かも<br>しれません。</p>
  <div class="cover-bottom">
    <div class="swipe">めくって読む →</div>
    <div class="badge"><img src="hr_hacker_mark.png" alt=""></div>
  </div>
</section>`;

const contents = items.map((it, i) => `
<section class="slide content">
  <div class="count">${pad(i + 1)} / ${pad(N)}</div>
  <div class="check">CHECK ${pad(i + 1)}</div>
  <h2>${it.title.map((t, k) => k === it.mark ? `<span class="mk">${t}</span>` : t).join('<br>')}</h2>
  <div class="compare">
    <div class="row before"><div class="lbl">よくある</div><div class="txt">${it.before}</div></div>
    <div class="row after"><div class="lbl">伝わる</div><div class="txt">${it.after}</div></div>
  </div>
  <p class="note">${it.note}</p>
  ${footer}
</section>`).join('');

const summary = `
<section class="slide summary">
  <h2>応募が集まる採用サイト<br><span class="mk">${N}つのチェック</span></h2>
  <ul>
    ${items.map((it, i) => `<li><span class="box"></span><span class="num">${pad(i + 1)}</span>${it.title.join('')}</li>`).join('')}
  </ul>
  <p class="save">保存して、自社サイトで確かめてみてください</p>
  ${footer}
</section>`;

const last = `
<section class="slide last">
  <h2>自社の採用サイトは、<br>自分では見えにくい。</h2>
  <p class="msg">全部を1人で確かめるのは大変です。<br>URLを入れるだけで、<br>どこから直せばいいかが分かります。</p>
  <div class="cta">
    <div class="cta-logo"><img src="hr_hacker_mark.png" alt="">${BRAND}</div>
    <ul class="cta-points"><li>URLを入れるだけ</li><li>無料</li><li>約60秒</li></ul>
    <p class="cta-desc">構造・表現・UXの3つの視点で採点し、<br>優先度つきの改善アクションまで表示します。</p>
    <div class="cta-btn">プロフィールのリンクから無料で診断 →</div>
  </div>
  <p class="by">運営：インビジョン株式会社（HRハッカー）</p>
</section>`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap');
:root{--navy:#070058;--yellow:#FFE34F;--red:#E60012;--text:#1a1a1a;--sub:#5a5a5a;--line:#e1e4ec}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Noto Sans JP',sans-serif;color:var(--text);background:#ccc}
ul{list-style:none}
.slide{width:1080px;height:1350px;background:#fff;position:relative;overflow:hidden;padding:110px 90px;margin-bottom:20px}
.mk{background:linear-gradient(transparent 62%,var(--yellow) 62%);padding:0 4px}
.footer{position:absolute;left:90px;bottom:70px;display:flex;align-items:center;gap:12px;font-size:26px;font-weight:700;color:var(--navy);opacity:.75}
.footer img{height:34px}
/* cover */
.cover .tag{display:inline-block;background:var(--navy);color:#fff;font-weight:700;font-size:34px;padding:12px 28px;border-radius:10px;margin-top:20px}
.cover h1{font-size:110px;font-weight:900;line-height:1.3;margin-top:70px;color:var(--navy);letter-spacing:.01em}
.cover .lead{font-size:40px;line-height:1.75;margin-top:70px;color:var(--text)}
.cover-bottom{position:absolute;left:90px;right:90px;bottom:100px;display:flex;justify-content:space-between;align-items:flex-end}
.swipe{font-size:40px;font-weight:900;color:var(--navy)}
.badge{width:280px;height:280px;border-radius:50%;border:6px solid var(--navy);display:flex;align-items:center;justify-content:center;background:#f5f7fb}
.badge img{width:190px}
/* content */
.count{position:absolute;top:70px;right:90px;font-size:36px;font-weight:900;color:#8a8f9c;letter-spacing:.04em}
.check{display:inline-block;background:var(--yellow);font-weight:900;font-size:40px;padding:6px 22px;border-radius:8px;color:var(--navy);letter-spacing:.06em;margin-top:30px}
.content h2{font-size:96px;font-weight:900;line-height:1.32;margin-top:36px;color:var(--navy)}
.compare{margin-top:110px;display:flex;flex-direction:column;gap:28px}
.row{display:flex;border-radius:22px;overflow:hidden;min-height:180px}
.row .lbl{width:180px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:34px}
.row .txt{flex:1;display:flex;align-items:center;padding:28px 36px;font-size:40px;line-height:1.6}
.before{background:#f2f2f2}
.before .lbl{background:#d6d6d6;color:#6b6b6b}
.before .txt{color:#777}
.after{border:4px solid var(--navy);background:#FFF9D6}
.after .lbl{background:var(--navy);color:var(--yellow)}
.after .txt{font-weight:900;color:var(--navy)}
.note{margin-top:44px;border-left:8px solid var(--yellow);padding:6px 0 6px 30px;font-size:36px;line-height:1.7}
/* summary */
.summary h2{font-size:72px;font-weight:900;line-height:1.35;color:var(--navy)}
.summary ul{margin-top:44px}
.summary li{display:flex;align-items:center;font-size:42px;font-weight:500;padding:16px 0;border-bottom:2px solid var(--line)}
.summary .box{width:46px;height:46px;border:5px solid var(--navy);border-radius:8px;margin-right:28px;flex-shrink:0}
.summary .num{font-weight:900;color:#8a8f9c;width:80px;font-size:38px}
.save{margin-top:28px;font-size:32px;color:var(--sub);font-weight:700}
/* last */
.last{text-align:center;padding-top:110px}
.last h2{font-size:84px;font-weight:900;line-height:1.4;color:var(--navy)}
.last .msg{font-size:40px;line-height:1.8;margin-top:50px}
.cta{margin:56px auto 0;background:var(--navy);color:#fff;border-radius:28px;padding:56px 50px}
.cta-logo{display:flex;align-items:center;justify-content:center;gap:16px;font-size:52px;font-weight:900}
.cta-logo img{height:56px;background:#fff;border-radius:8px;padding:6px}
.cta-points{display:flex;justify-content:center;gap:18px;margin-top:30px}
.cta-points li{background:var(--yellow);color:var(--navy);font-weight:900;font-size:32px;padding:8px 26px;border-radius:999px}
.cta-desc{font-size:30px;line-height:1.7;margin-top:30px;opacity:.9}
.cta-btn{display:inline-block;margin-top:36px;background:var(--red);color:#fff;font-weight:900;font-size:38px;padding:24px 48px;border-radius:999px}
.by{margin-top:36px;font-size:28px;color:var(--sub);font-weight:700}
`;

const html = `<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><style>${css}</style></head><body>${cover}${contents}${summary}${last}</body></html>`;
const htmlPath = join(dir, 'carousel.html');
writeFileSync(htmlPath, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
await page.goto('file://' + htmlPath);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
const slides = await page.$$('.slide');
for (let i = 0; i < slides.length; i++) {
  await slides[i].screenshot({ path: join(dir, `${pad(i + 1)}.png`) });
}
await browser.close();
console.log(`wrote ${slides.length} slides`);
