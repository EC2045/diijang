import { lexicon } from './lexicon.js';
import { articleSections } from './articles.js';
import { symbolPages } from './symbol-records.js';

// Each entry has a front page and two independently addressable publications.
const catalog = `
waon.sl|和温陣国 政府広報|政府|civic|jp|#277466|和温陣国の行政窓口と生活のお知らせ。|hours~窓口の受付時間~住民向けの窓口は WST±0 の08:00から19:00まで。申請の控えは来庁時にお持ちください。|languages~窓口の使用言語~シェルヴァイル語を使用できます。日本語・英語での案内を希望する場合は、受付でお伝えください。|weather.sl,post.sl
onva.ov|ONVA 王国公報|政府|civic|jp|#394d7c|ONVA王国の行政・言語・生活案内。|foundation~1928年の建国~ONVA王国は東暦1928年に建国されました。王国で用いられる !anbyam は18音素を持ちます。|residents~住民情報の利用~住民名簿の公開欄では、氏名・職業・使用言語から公開プロフィールを探せます。|citizen.ov,archive.wac
citizen.ov|ONVA 市民名簿|百科事典|civic|jp|#70487e|ONVA市民の公開プロフィール。|rittzu~りっつー・アルバルス~公開プロフィール。ウォーウルフとウォーキャットのハーフ。記号を使った作品は Artist R の展示から閲覧できます。|shuren~シュレン~公開プロフィール。解説者。市民名簿では職業からも公開プロフィールをたどれます。|artist.ov,onva.ov
monsanpas.sl|モンサンパス|企業|product|jp|#31478a|大紗機山 · mò shá pá sú。和温陣国のIT企業群。|revolutio~Revolutio~Lunade OS を搭載するPC。モンサンパス企業群はPC、通信環、OSを開発し、東暦IT産業の49％を担っています。ウェブを閲覧する Diijang（学日 · dhí ján）の製品名は、シェルヴァイル語の deiiz jangl（知識に行く）に由来します。|satellite~衛星通信と通信環~衛星通信が主流の東暦で、通信環は携帯端末として使われます。屋内でつながりにくい場合は、窓際で接続表示を確認してください。|lunade.sl,womiz.org
lunade.sl|Lunade 配布センター|ソフトウェア配布|product|jp|#484fba|Lunade OS の更新情報と公開配布物。|release~Lunade OS 更新情報~衛星リンクが途切れた場合に更新を再開できるよう改善しました。更新前に作業中の文書を保存してください。|shortcuts~Diijang 操作早見表~Ctrl+L または ⌘+L でアドレス欄に移動できます。タブで別ページを開いたまま、検索や資料の閲覧を続けられます。|monsanpas.sl,signal.net
womiz.org|Womiz Community|ソフトウェア配布|terminal|en|#93d9a2|Community-maintained Womiz OS releases and documentation.|getting-started~Getting started~Womiz OS development is independent. Read the release notes and back up your local files before upgrading a workstation.|packages~Package mirror status~The package index is available. On unreliable satellite connections, wait for the transfer to finish before verifying the package manifest.|signal.net,lunade.sl
usso.usso|USSO 公開情報|標準化|civic|jp|#526bba|世界記号統一団体の標準化資料。|history~団体の設立~USSOは東暦1998年に発足しました。地域や組織によって意味が異なる記号について、用例の収集と整理を進めています。|reading~記号資料の読み方~記号の形だけで判断せず、由来と使用文脈を確認してください。公開用例は記号百科で参照できます。|symbols.usso,archive.wac
symbols.usso|記号百科|百科事典|paper|jp|#615c9d|記号の由来と用例を調べる公開資料。|signs~公共案内の記号~交通や窓口の案内に付く記号は、同じ形でも地域により使い方が異なることがあります。初めて見る案内では併記された文を確認してください。|cataloguing~用例の記録方法~記号の写真や文字列と一緒に、観測した場所と用途を記録します。似た形を同一の記号として扱う前に出典を照合します。|usso.usso,kinome.org
archive.wac|WAC 公開年表|アーカイブ|paper|jp|#af6d3b|一般閲覧向けの歴史年表。|early~1912年から1998年まで~1912年は「記録の壁」と呼ばれる年代。1928年にはONVAが建国され、1998年には世界記号統一団体が発足しました。|modern~2026年以降の記録~東暦2026年の年表には、特異エネルギーに関するCEDの記録があります。関連する団体資料は発行元から閲覧できます。|usso.usso,ced.org
ced.org|CED財団|研究|civic|jp|#277a75|Contribution Energy Discovery の公開情報。|energy~特異エネルギーの社会利用~CEDは特異現象から得られるエネルギーの社会利用を研究し、その成果を関連事業へ供給しています。|partners~供給先の公開情報~NODE LABはCEDから供給されたエネルギーを技術開発に用いています。利用者向けの窓口はNODE LABが案内しています。|node-lab.com,archive.wac
node-lab.com|NODE LAB|企業|terminal|en|#6cdbdf|Public information on consciousness transfer and digital identity.|research~Transfer research~CED energy supports the company’s research into transferring consciousness, memory and personality into digital environments.|enquiries~Public enquiries~The information desk answers general questions about the research programme. Individual records cannot be accessed from this service.|ced.org,bib.org
bib.org|Biological Identity Base|組織|paper|en|#8e6247|Public statements on biological identity and bodily continuity.|manifesto~Bodily continuity~BIB advocates preserving the physical body and biological existence in debates about consciousness digitisation.|discussion~Questions for public discussion~When memories and personality can be transferred, what makes continuity meaningful? Read the public material from the organisations involved before the discussion.|node-lab.com,archive.wac
weather.sl|和温陣国 気象庁|気象情報|weather|jp|#52bfce|和温陣国の観測と中氏（Midius）予報。|forecast~首都圏の予報~東暦2045年11月28日。朝は曇り、昼は晴れ間。気温は112.2〜117.4 °M。放射冷却で明け方の気温は数値が大きくなります。|midius~中氏（°M）の読み方~水の凍結は127 °M、沸騰は53 °M。気温が高いほど中氏の値は小さくなります。|time.net,waon.sl
time.net|WST-TIME|時刻・暦|terminal|en|#8ed6ed|East Calendar Standard Time and calendar reference.|standard~Standard time~A day contains 29 hours; each hour contains 145 minutes, and each minute contains 145 seconds. Waon Jinkoku uses WST±0 and Japan uses WST−2.|calendar~Calendar and weekdays~The months have 35 days, except the sixth month, which has 34. The weekday sequence is 天, 知, 人, 和, 駿, 律, 水.|weather.sl,archive.wac
exchange.ov|!abyaren Exchange|為替情報|market|jp|#4e9367|ONVA通貨 !abyaren の参考レートと換算。|rates~参考レート~東暦2045年11月28日掲示。参考値は 1 !abyaren = 153 円。取引時の受取額は窓口の提示額をご確認ください。|denominations~!abyang の換算~!abyang は !abyaren の0.55倍。円から計算する場合は、!abyaren への換算値を0.55で割ります。|onva.ov,harbor.jp
press.sl|和温日報|ニュース|paper|jp|#bd512f|生活面・交通・技術を伝える朝刊。|relay~衛星通信の中継局、夜間点検へ~東暦2045年11月28日。中継局は今夜、一部区間を順番に点検する。通信環の再接続に時間がかかる場合は、数分空けて再試行するとよい。|market~広場の朝市、冬の出店募集~パン、温かい食事、杖の手入れ用品を扱う店が出店する。応募用紙は日曜までに市場案内所へ。|signal.net,table.sl
harbor.jp|港町通信|ニュース|paper|jp|#236b93|日本の港町から、交通と地域の話題を配信。|reading-room~港の読書室、夕方の開館を延長~貸出窓口の受付を WST−2 の19:00まで延ばす。船の待ち時間に利用する人から延長の希望が寄せられていた。|ferry~週末便は乗り場を変更~港東側の点検に伴い、週末便は西側の桟橋を使用する。乗り場まで徒歩約5分。|ferry.sl,tide.net
circle.sl|ひと巡り|SNS|social|jp|#a34d72|近所の出来事や日々の写真を共有。|lunch~@ao · 昼休みの一皿~食堂で豆と根菜のスープ。12 eriasでパンがついてきた。明日も同じ献立ならまた行く。|evening~@mado · 夕方の空~雲が切れたところに、細い光の帯が見えた。通信環で撮ったら色の境目まで残ってた。|table.sl,weather.sl
square.ch|家年広場|SNS|social|ch|#aa4338|家年語と日本語の公開投稿。|student~学人 · dhí soú~吏 文 学人。 chashu chi dhí soú. 日本語訳「私は学生です」。|apple~赤食 · rúnga~吏 接吸 赤食。 chashu chubóre rúnga. 日本語訳「私はりんごを食べる」。|lexicon.ch,hengonsha.ch
board.ov|ONVA 掲示板|掲示板|terminal|jp|#97caaa|質問、譲渡、趣味の公開スレッド。|repair~【相談】古い端末の画面が暗い~kiro「電源は入るけど表示が暗い」／sena「外で確認する前に、輝度設定と省電力モードを見てみて」。|books~【交換】読み終わった本を交換したい~mio「記号の入門書を一冊持っています。図の多い自然観察の本があれば交換したいです」。|womiz.org,kinome.org
porch.sl|窓際のノート|個人ブログ|paper|jp|#996240|街歩きと家のことを書き留めた日記。|bread~帰り道にパンを買う~角の店で丸パンを3 eriasで買った。外はさくっとしているのに中がまだ温かくて、家まで待てずに半分食べてしまった。|staff~杖の布を替えた~テクトニクスの持ち手を包む布を新しくした。何度か巻き直すと、握ったときの段差が消えた。|market.sl,staff.sl
artist.ov|Artist R · 展示室|個人ブログ|terminal|jp|#c9afff|記号を使った作品の公開展示。|grid~格子に置いた記号~同じ記号をずらしながら配置した習作。視線を左から右へ動かすと、空白の部分が別の形として見えてくる。|margin~余白のスケッチ~濃い線と薄い線を区別せずに見ると、一枚の図に複数の読み方が残る。今回はその状態を残した。|symbols.usso,citizen.ov
market.sl|環市マーケット|通販|market|jp|#be6135|食料品と生活雑貨の店。価格は erias 表示。|bread~朝焼き丸パン~4 erias。小麦の丸パン1個。受け取りは午前中の店頭窓口。|coat~撥水の通学上着~128 erias。袖口は二段階に調整可能。生成り・濃紺の2色。|post.sl,table.sl
staff.sl|杖工房の店先|通販|market|jp|#947342|杖の手入れ用品と交換用の布。|wrap~握り布・藍~16 erias。洗って繰り返し使える平織りの布。テクトニクスの持ち手にも使用できます。|case~杖用の携帯袋~46 erias。雨のための撥水仕上げ。杖の全長を確認してからサイズを選んでください。|market.sl,porch.sl
school.sl|和温陣国 通学案内|学校|civic|jp|#4b8186|生徒向けの授業予定と図書室からのお知らせ。|library~図書室からのお知らせ~来週の返却期限は水曜日。授業の後にも返却できます。館内端末から百科事典と辞書を利用できます。|math~放課後の数学相談~方眼上の2次元数のかけ算を扱います。ノートと筆記具を持参してください。参加受付は授業後に図書室前で行います。|kinome.org,shellvail.sl
school.ch|家年 通学掲示|学校|civic|ch|#a5523d|学中杯 · dhí lan chò。家年語の学習案内。|reading~知的 · nàe jú~日本語の意味は「知識」。今週の読書課題では、見出し語と拼音を一緒に記録します。|students~学人 · dhí soú~日本語の意味は「学生」。発音を確かめるときは辞書で各漢字の拼音を確認できます。|lexicon.ch,square.ch
kinome.org|木の目百科|百科事典|paper|jp|#567743|暮らしの道具、単位、生物を調べる百科事典。|measure~銀（ga）~長さの単位。1銀は約5.39626 cm。1天銀は100銀で、約5.396 mにあたります。|midius~中氏温度~中氏（Midius）では水の凝固点を127 °M、沸点を53 °Mとします。36.6 °Cはおよそ100 °Mです。|weather.sl,eco.sl
eco.sl|和温陣国 生態観測所|研究|civic|jp|#477d62|生き物の記録と野外観察の案内。|notes~河辺で観察するとき~水辺では足元から距離を取って観察します。時刻、天候、見かけた位置を一緒に記録してください。|form~目撃記録の書き方~見かけた生物の体色、移動方向、群れの数を記録します。種が分からないときは見た特徴をそのまま書いてください。|kinome.org,weather.sl
pulse.com|Pulse 音楽|音楽配信|media|jp|#ca9cf5|短い試聴音源と、演奏者からの便り。|return~帰りの環~電子鍵盤と低音の小曲。夕方の連絡船で、窓の外の灯りが一列に続いていくところから書き始めました。|path~水曜日の小径~音を一つずつ重ねた短いピアノ曲。帰宅後にも弾けるよう、速すぎないテンポにしています。|frame.com,tide.net
frame.com|Frame 動画|動画配信|media|jp|#f2af8d|街の短編や記録映像を配信。|sky~雲が切れるまで~夕空を描いた短編アニメーション。低い雲の間を横切る光を定点から描いています。|crossing~桟橋から対岸へ~連絡船の窓から見る対岸を描いた短編アニメーション。海面が揺れるなか、岸の窓に少しずつ灯りがともります。|pulse.com,ferry.sl
signal.net|衛星回線案内|ネットワーク|terminal|jp|#85d9bd|衛星通信の状況と接続ガイド。|maintenance~中継局の点検予定~東暦2045年11月28日、WST±0 の23:30から順次点検。通信環で回線を選び直すと再接続できる場合があります。|tips~室内で接続が不安定なとき~窓の近くで接続を確かめ、端末の再接続操作を行います。更新ファイルは接続が安定してから取得してください。|monsanpas.sl,press.sl
lexicon.ch|家年語辞書|辞書|paper|ch|#ad4c40|家年語 · chìu chin gá。漢字、拼音、日本語の語義を収録。|spelling~拼音の表記~各漢字の読みをスペースで区切ります。例として「学人」は dhí soú、「学中杯」は dhí lan chò と表します。|computer~機人便 · pá sa má~日本語の意味は「パソコン」。辞書では声調の記号付きの拼音と漢字表記を確認できます。|school.ch,square.ch
shellvail.sl|Shellvail · 語彙と用例|辞書|paper|sv|#5866a3|シェルヴァイル語の語彙・例文。|greetings~Ja’t / No’t~Ja’t は「はい」、No’t は「いいえ」。短い返答に使います。|examples~Je si aet Apke.~「私はりんごを食べる」。読み書きの例として、Je si no ren.（私は行かない）も参照できます。|waon.sl,lexicon.ch
post.sl|和温ウェブメール|メール|civic|jp|#567ba3|受信箱と、この端末に保存した下書き。|delivery~受取窓口からのお知らせ~差出人：環市マーケット。丸パンの受け取りは午前中の窓口へお越しください。|library~図書室からのお知らせ~差出人：通学案内。借りた本の返却期限は水曜日です。閉室後は入口の返却箱をご利用ください。|market.sl,school.sl
ferry.sl|連絡船運航案内|交通|civic|jp|#438491|連絡船の時刻と乗り場案内。|departures~東桟橋の出発時刻~WST±0 の08:30、13:15、19:00に出発。乗船受付は出発の10分前に終了します。|changes~点検日の乗り場~桟橋の点検中は西側から出発します。入口の表示に従い、荷物は乗船前に預けてください。|harbor.jp,weather.sl
table.sl|街角食堂|生活|market|jp|#aa5744|今日の献立と持ち帰りのお知らせ。|menu~豆と根菜のスープ~パン付きで12 erias。温かい豆と根菜のスープに、朝焼きのパンを添えます。|takeout~夕方の持ち帰り~焼き野菜と穀物の弁当は18 erias。夕方の受取分は昼のうちに店頭で取り置きを承ります。|circle.sl,market.sl
tide.net|Tide Public Radio|ニュース|media|en|#a9c0ff|Local broadcasts, harbour bulletins and programme notes.|harbour~Harbour bulletin~Weekend ferry passengers should check the pier signs before boarding. The east pier is due for an inspection.|evening~Evening programme~Tonight’s programme includes a short keyboard piece and a conversation about how players arrange familiar themes for a small room.|pulse.com,harbor.jp
hengonsha.ch|恒宮紗|検索|paper|ch|#7655c6|Hengonsha · héi gòn shá。ウェブ全文検索。|about~恒宮紗の名前~恒宮紗（つねみやさ）は家年で生まれた検索サービスです。名前は「恒河沙」を打ち間違えたことに由来します。|help~検索の使い方~ページ名のほか、本文や拼音からも検索できます。たとえば「学人」や「dhí soú」で検索できます。|lexicon.ch,monsanpas.sl
`;

export const locale = { jp: '日本語', en: 'English', ch: '家年語', sv: 'シェルヴァイル語' };
export const htmlLang = { jp: 'ja', en: 'en', ch: 'art-x-chiuchin', sv: 'art-x-shellvail' };
export const sites = catalog.trim().split('\n').map(line => {
  const [host, name, category, layout, language, accent, description, first, second, links] = line.split('|');
  return { host, name, category, layout, language, accent, description, links: links.split(','), pages: [first, second].map(row => {
    const [slug, title, body] = row.split('~');
    return { slug, title, body, sections: articleSections.get(host + '/' + slug) };
  }) };
});

export const dns = new Map(sites.map(site => [site.host, site]));
dns.get('symbols.usso').pages.push(...symbolPages);
const dictionary = dns.get('lexicon.ch');
dictionary.pages.push(...lexicon.map(([word, reading, meaning], index) => ({
  slug: 'word-' + (index + 1), title: word, body: reading + ' — ' + meaning
})));

export const HOME = 'diijang://newtab';
export const SEARCH = 'https://hengonsha.ch/';
export const urlFor = (host, slug = '') => 'https://' + host + '/' + slug;
export const searchUrl = query => SEARCH + '?q=' + encodeURIComponent(query);

export function resolve(address) {
  if (address.startsWith('diijang://')) return { special: address };
  try {
    const url = new URL(address);
    if (!['https:', 'http:'].includes(url.protocol)) return {};
    const host = url.hostname.replace(/^www\./, '');
    const site = dns.get(host);
    if (!site || url.username || url.password || url.port) return {};
    const path = url.pathname.replace(/\/$/, '').slice(1);
    const page = path && site.pages.find(entry => entry.slug === path);
    return { site, page, missing: Boolean(path && !page), query: url.searchParams.get('q') };
  } catch {
    return {};
  }
}

export function inputAddress(input) {
  const value = input.trim();
  if (!value) return HOME;
  if (/^diijang:\/\/(newtab|history|bookmarks|settings)$/.test(value)) return value;
  if (!/^https?:\/\//i.test(value) && !/^[^\s/.]+(?:\.[^\s/.]+)+(?:[/?#]\S*)?$/u.test(value)) return searchUrl(value);
  try {
    return new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value).href;
  } catch {
    return searchUrl(value);
  }
}

export const index = sites.flatMap(site => [
  { site, title: site.name, body: site.description, address: urlFor(site.host) },
  ...site.pages.map(page => ({ ...page, site, address: urlFor(site.host, page.slug) }))
]);

function normalize(value) {
  return value.normalize('NFKD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1').normalize('NFC').toLocaleLowerCase().replace(/[’‘]/g, "'").trim();
}

const searchable = index.map(entry => {
  const heading = normalize(entry.title);
  const passages = [entry.body, ...(entry.sections || []).map(([title, body]) => title + ' — ' + body)];
  if (entry.symbol) {
    const { id, credit, reading, example } = entry.symbol;
    passages.push([id, reading, credit, example?.replace('{mark}', ' ')].filter(Boolean).join(' · '));
  }
  return {
    entry, heading,
    passages: passages.map(body => ({ body, text: normalize(body) })),
    text: normalize([entry.title, ...passages, entry.site.name, entry.site.category, entry.address].join(' '))
  };
});

export function search(query, { language = '', category = '', limit = Infinity } = {}) {
  const normalized = normalize(query);
  if (!normalized) return [];
  const terms = normalized.split(/\s+/);
  return searchable
    .filter(({ entry, text }) => (!language || entry.site.language === language) &&
      (!category || entry.site.category === category) && terms.every(term => text.includes(term)))
    .map(({ entry, heading, text, passages }) => ({
      entry: { ...entry, snippet: passages.find(passage => terms.every(term => passage.text.includes(term)))?.body || entry.body },
      score: (heading === normalized ? 100 : 0) + (heading.includes(normalized) ? 25 : 0) +
        (text.includes(normalized) ? 8 : 0) + terms.filter(term => heading.includes(term)).length
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry);
}
