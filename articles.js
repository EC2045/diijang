// Additional sections for the public articles. Addresses match the virtual DNS.
const articles = `
waon.sl/hours|どの窓口へ行くか~住所の手続きは住民窓口、通学については学校の案内、船の運航に関する連絡は桟橋の受付で扱います。住所を届け出るときは新しい住所を書いたものを、申請中の手続きについて問い合わせるときは控えをお持ちください。|来庁が間に合わない場合~19:00より後に発行が必要な書類は、次の開庁時間を確認してください。船を利用する場合は、便の出発時刻より先に窓口の受付終了時刻を確かめておくと、行き帰りの予定を立てやすくなります。
waon.sl/languages|案内の受け取り方~書面の意味が取りづらいときは、案内を希望する言語と、確認したい箇所を受付に伝えてください。申請書に記入する氏名や住所は、持参した書類と同じ表記で照合します。
onva.ov/foundation|年表と用語を読む~建国時の記録と、現在の窓口で使われる用語には表記の差が見られます。年代で探すならWACの公開年表、現行の記号やその用例を確認するならUSSOの公開資料を参照してください。
onva.ov/residents|名簿での探し方~職業や使用言語から候補を絞り、同じ名前があるときはプロフィールに掲載された活動分野を見比べます。公開プロフィールへの掲載内容については、各本人の公開資料も併せて確認できます。
citizen.ov/rittzu|公開作品のたどり方~市民名簿から展示室を開くと、Artist Rの作品を見られます。作品名から記号百科を検索すると、図版と記録番号を使って別の資料からも同じ記号を探せます。
citizen.ov/shuren|名簿の職業欄~解説者を探すときは職業欄を使えます。読み方に迷う名前は、そのプロフィールに掲載された表記で検索すると、別の表記の人物と混同しにくくなります。
monsanpas.sl/revolutio|端末を選ぶとき~通信環で受け取った連絡を確認し、まとまった文書の編集はRevolutioで行う使い方があります。移動先へ持ち出す前には、必要な資料をローカルに保存しておくと、接続が不安定な区間でも作業を続けられます。|Lunade OSの資料~配布センターでは更新の変更点やDiijangの操作早見表を確認できます。複数の資料を読むときはタブを使い、あとで読み返すページはブックマークに登録できます。
monsanpas.sl/satellite|電波の入り方を確認する~同じ部屋でも、奥の席と窓のそばで接続表示が変わることがあります。文章の送信は比較的短時間で終わるため、先に接続を試し、大きなファイルは表示が安定してから送ってください。
lunade.sl/release|更新の前後に確認すること~作業中の文書を保存し、ダウンロードの途中で端末の電源を切らないでください。再開時は取得済みの分から進む場合があります。更新後に通信が不安定になったときは、端末の接続表示と衛星回線案内を確認してください。
lunade.sl/shortcuts|並行して資料を読む~リンクを Ctrl または ⌘ を押しながら開くと、今のページを表示したまま別のタブを作れます。タブごとに移動の記録があり、途中で別の作業を挟んでも戻るボタンでそのタブの前のページへ戻れます。
womiz.org/getting-started|Choosing a release~Read the package notes for the edition you plan to install. If you keep project files on a second drive, make a backup there and open one of the copies before starting the update. A backup you can verify is easier to use when troubleshooting.
womiz.org/packages|Checking a stalled transfer~Save the package name and the time of the interruption. Consult the network status page before retrying. When the transfer completes, compare the package manifest with the release notes for the same package version.
usso.usso/history|公開記録の引き方~同じ形でも、掲載年や用途が違えば記録番号が異なることがあります。資料を引用する場合は、記号の名前と番号を併記すると、資料を読む人も該当する版を特定できます。
usso.usso/reading|文中と文末の違い~読点和疑問符は、文章を続けたまま確認を挟む使い方が記録されています。句点和疑問符はそこで問いを区切る使い方が中心です。読み方を比較するときは、記号のあとの語句が前に続いているかも見ます。
symbols.usso/signs|形と場所を照らし合わせる~たとえば桟橋の入口にある案内記号を読むときは、売店の壁に掲示されたものと、乗船口の足元に置かれたものを区別します。場所や文字の併記を確認すると、人が進む方向と、物品の置き場所を混同しにくくなります。
symbols.usso/cataloguing|一つの観測に残すもの~撮影時刻と媒体を記し、手書きの場合は筆記具も分かる範囲で記録します。似ている記号が複数あるときは、線の始点、下の点や輪、字の置かれた位置を比べます。判断が付かない場合には候補の記録番号を併記します。
archive.wac/early|年表の使い方~「記録の壁」から建国までを続けて読むときは、それぞれの年代に付いた資料の所蔵先も確認できます。1928年の建国についてはONVAの王国公報、1998年の団体設立についてはUSSOの公開情報に当たれます。
archive.wac/modern|財団と応用機関~CED財団の記録はエネルギーの研究と供給を追う手掛かりです。応用に関する案内はNODE LABが公開しており、身体や生物としての連続性に関する議論はBIBの公開資料から探せます。
ced.org/energy|公開資料の範囲~研究・供給の概要を読めるほか、供給先での利用については各事業体の窓口を調べられます。報告を読むときは、エネルギーを調べる工程と、それを使った技術の検討を区別して参照してください。
ced.org/partners|問い合わせ窓口~エネルギーの供給についてはCED財団、意識や記憶に関する研究の概要についてはNODE LABへお問い合わせください。公開記録を探す場合は発行元と日付を先に控えておくと照合できます。
node-lab.com/research|Reading the programme notes~The public notes describe what the team means by consciousness, memory and personality in this programme. They also identify where CED provides the energy supply, so readers can distinguish the transfer work from the upstream energy research.
node-lab.com/enquiries|Preparing a question~Include the name of the publication or the section you are asking about. Use the general information desk for questions about the programme, and keep personal medical or identity records out of the message.
bib.org/manifesto|Questions about continuity~A transfer can be discussed in terms of which memories are retained, how a person describes their identity, and what happens to the body through the process. The public statement treats bodily continuity as part of the discussion about personal identity.
bib.org/discussion|Before a public meeting~Bring the title and publication date of the note you want to discuss. The energy and technology papers answer different questions from the statements on identity, so the discussion can refer to both without attributing either one to the wrong organisation.
weather.sl/forecast|時間帯別の見通し~08:00は曇りで117.4 °M、14:00は晴れ間が広がり112.2 °M、20:00は雲が戻り115.6 °Mの見込みです。船を利用する人は、運航案内で桟橋の変更も確認してください。|服装・洗濯の目安~日中に外へ出るなら日差しのある時間を狙えます。夕方は雲が増えるので、洗濯物は明るいうちに取り込むと安心です。
weather.sl/midius|気温の変化を読む~117 °Mから112 °Mへ変わった場合は気温が上がっています。暮らしの目安として、体温36.6 °Cは約100 °Mです。気温を比較するときは観測時刻と地点をそろえてください。
time.net/standard|Comparing local schedules~A notice issued at 19:00 WST±0 corresponds to 17:00 in Japan at WST−2. When planning a trip across midnight, check the date as well as the displayed hour. Published notices indicate their time zone beside the departure or opening time.
time.net/calendar|The last day of a month~For notices that say the end of the month, look for day 35 in an ordinary month and day 34 in month six. Weekday labels in local notices follow the printed sequence from 天 through 水.
exchange.ov/rates|両替するときの計算例~2 !abyarenの参考額は306円、10 !abyarenなら1,530円です。逆向きは円の額を153で割ります。端数の処理は窓口によって変わるので、両替する前に受取額を確認してください。
exchange.ov/denominations|小額の換算~この掲示の参考値では、1 !abyang は84.15円、4 !abyang は336.60円です。通貨名の似た二つの単位を混同しないよう、金額と通貨を一緒に控えてください。
press.sl/relay|点検中に影響を受けるもの~23:30以降は通信環の接続が一時途切れ、届く予定の通知が遅れる場合がある。配布ファイルなど時間のかかる通信は、早めに済ませるか点検区間の作業が落ち着くのを待つとよい。|編集部の確認先~回線の点検予定は衛星回線案内が掲載している。複数の場所で同様の現象が起きているときは、接続機器を交換する前に回線側の掲示を確認してほしい。
press.sl/market|出店の申し込み~食品の店は販売予定の品と持ち帰り方法を書き、道具の店は当日に持ち込む台の大きさを記入する。受付では会場の配置図と、搬入に使う通路を確認できる。
harbor.jp/reading-room|夕方にできること~閲覧席で本を読めるほか、返却本を窓口へ持ち込める。船に乗る予定がある人は、図書室を出る前に乗り場の掲示を確認すると移動時間を見積もりやすい。
harbor.jp/ferry|道順~待合室を出て港に向かい、海を右手にして進む。誘導看板を曲がった先が西側の桟橋。東側に車を置く場合は歩く時間を長めに取り、乗船受付の終了までに引き換えを済ませる。
circle.sl/lunch|返信~@mado「パンが付くなら行ってみたい。持ち帰りもある？」　@ao「夕方は弁当の取り置きだって。食堂のページに出てたよ。」
circle.sl/evening|返信~@umi「こっちは桟橋の先から見えた。光が水にも映ってたね。」　@mado「写真を撮る前のほうが色が薄くて、少しの間でずいぶん変わった。」
square.ch/student|拼音と日本語訳~吏は「私」、文はこの文で「〜は」に当たる語、学人は「学生」。拼音をひと続きに読むときも、学人の表記は dhí soú と分けて書きます。
square.ch/apple|語の順番~この文では「私」を指す吏のあとに、食べるという動作を示す接吸が来ます。食べるものの赤食は最後です。各語の日本語での意味は家年語辞書で確認できます。
board.ov/repair|その後~kiro「明るさを上げたら読めるようになった。省電力モードでは下がってたみたい。」　sena「外で使うときだけ明るめにして、移動の途中で暗い場所に入ったら戻すと電池がもつよ。」
board.ov/books|追記~mio「受け渡しは公共の閲覧室で。記号の本は文末記号から始まる薄い本で、書き込みはありません。図鑑は水辺の鳥や草の図があるものだとうれしいです。」
porch.sl/bread|帰ってから~残りの半分は翌朝のスープに浸した。温め直すと皮は少し柔らかくなったけど、角に残った硬いところがちょうどいい。次は最初から二つ買って、一つは袋を開けずに持ち帰る。
porch.sl/staff|巻き始めのしるし~前の布を外す前に、下端の位置を紙に写しておいた。机で巻くと手を乗せたときの感触が分からないので、最後は立って杖を持ち、指が当たるところだけ巻き直した。
artist.ov/grid|展示の見方~まず左の記号とその隣を見比べてから、線の間を横に追います。文字の行を読むときと同じ順に視線を動かすと、離れた線の間に続いている形が見えてきます。
artist.ov/margin|関連作品~ゼット サンドは、考え続けても同じ出発点へ戻る感覚をZ字の形で表した作品です。字形を追うときは、視線がどの位置へ戻るのかを比べてください。
market.sl/bread|商品情報~その日の朝に焼きます。小麦を含みます。受け取った日のうちに食べると皮の食感が残ります。店で紙袋に入れるので、複数注文する場合は個数を確認してからかごに追加してください。
market.sl/coat|試着と手入れ~制服の上に着る場合は、肩が動かせるかと、手を前に伸ばしたときの袖の長さを確認してください。濡れた後は風通しのよい場所に掛けて乾かします。袖口の留め具は二段階で留められます。
staff.sl/wrap|布を巻く前に~古い布を外したら、握りの部分を乾いた布で軽く拭きます。少しずつ重ねながら巻き、指の付け根が当たる部分に布の端が来ないよう調整します。
staff.sl/case|長さの測り方~杖は先端から反対側の端まで測り、金具や飾りの出っ張りも含めます。測った長さと袋の内側の長さを比べてから選択してください。雨に濡れたまま入れた場合は、帰宅後に袋から出して乾かします。
school.sl/library|返す場所と借りられる資料~開室中は貸出カウンター、閉室後は入口の返却箱を利用できます。記号の読み方を調べるときは記号百科の図版を、言語の例文が必要なときは辞書を使えます。
school.sl/math|今回の例題~座標で表した2次元数 (2, 1) に (0, 1) をかけてみます。積は (−1, 2)。方眼に二つの点を書き込むと、元の位置から直角に回転したことを図として確かめられます。
school.ch/reading|記録する順番~ノートには見出しを先に書いて、次の行に拼音、そのあとに日本語での意味を書きます。例えば「知的」の拼音は nàe jú で、意味は「知識」です。
school.ch/students|例文の読み方~吏 文 学人と並べると「私は学生です」という意味になります。単語ごとに声に出してから、よくつかえる箇所を辞書で見直します。
kinome.org/measure|身の回りで量る~長さ54 cmほどなら約10銀です。銀と天銀を併記するときは単位記号を省かず、数字の桁と単位の取り違えを防ぎます。
kinome.org/midius|ものさしを比べる~中氏の目盛りでは、摂氏の温度が10 °C上がると値は7.4 °M下がります。0 °Cは127 °M、20 °Cは112.2 °Mです。気象庁のページで両方向を換算できます。
eco.sl/notes|持ち帰るのは観測記録~同じ場所を繰り返し訪れると、水位や日差しが変わったときの様子を比べられます。生き物を追いかけず、見えた範囲で群れと周囲の環境を記録してください。
eco.sl/form|記録例~「11月28日、昼、曇り。河岸の浅いところに小さな影が三つ。水面近くを上流へ移動した。」種類に確信がない場合でも、日時・場所・動きがあれば後日の記録と照合できます。
pulse.com/return|試聴の聴きどころ~短い上行の旋律に低い音が重なります。曲の後半では底の音が少し下がり、連絡船から見える灯りが遠ざかるときの感じを表しています。
pulse.com/path|試聴の聴きどころ~高い音へ移ってから、坂を下りるように元の高さへ戻るフレーズです。音と音の間の余韻に耳を向けると、後半で音が重なる場所が分かります。
frame.com/sky|映像について~横に流れる雲の奥に夕日が残る、約10秒の短編です。雲が速く見えるところと、遠い太陽がゆっくり移るところの差を使って奥行きを描いています。
frame.com/crossing|映像について~手前は波、奥には連絡船から見える岸辺の建物を配置しています。波は速く動き、灯りのある岸はゆっくり移ります。約10秒の短編です。
signal.net/maintenance|WST−2地域からの確認~開始は和温陣国の23:30、日本時間帯では21:30です。全区間が同時に止まる予定ではありません。通知が遅れたときは、端末の接続表示の変化を確認してください。
signal.net/tips|再接続の切り分け~窓際に移動して改善する場合は場所の影響が考えられます。同行者の端末でも同時に途切れている場合は、回線の点検予定を調べてから端末の設定を変更してください。
lexicon.ch/spelling|検索の例~声調記号を含む dhí soú と省略した dhi sou の両方で「学人」を探せます。表示される見出しでは声調記号を残しています。
lexicon.ch/computer|関連する用語~機人便はパソコンを指します。ここでの「人」は「学人」の「人」と同じ字ですが、辞書の拼音では機人便の中で sa、学人の中で soú と記録されています。単語全体の拼音を参照してください。
shellvail.sl/greetings|答えるとき~Ja’t と No’t は質問への短い返事です。相手に聞き返したいときは、一語で答えたあとに聞き取れなかった語を確認すると会話を続けやすくなります。
shellvail.sl/examples|例文の語順~Je si aet Apke. では、行動する人の Je が先に、りんごを表す Apke が後ろに現れます。否定の例 Je si no ren. では no が動詞 ren の前に来ます。
post.sl/delivery|受取の控え~注文品は丸パンです。午前中に店頭の受取口へお越しください。店の入口で列が分かれている場合は、当日購入の列と受取の列の表示をご確認ください。
post.sl/library|返却窓口~複数冊を借りている場合は、返す本をまとめてお持ちください。入口の返却箱を使うときは、ノートやしおりなどの私物が挟まっていないか確認してください。
ferry.sl/departures|受付締切~08:30便は08:20、13:15便は13:05、19:00便は18:135に乗船受付を閉めます。東暦では1時間が145分のため、19:00の10分前は18:135です。|港へ向かう前に~点検日には乗り場が変わります。現地の誘導掲示で、便の出る桟橋と荷物の受付位置を確かめてください。
ferry.sl/changes|待合室からの経路~いつも使っている側の入口が閉まっているときは、待合室の外にある誘導札に沿って移動します。岸壁は濡れやすいため、荷物をまとめて早めに受付へお越しください。
table.sl/menu|昼の献立~丸パンと相性のよい、とろみのあるスープです。豆がつぶれないよう、煮てから根菜に合わせています。パンは一皿に一個付きます。
table.sl/takeout|受取までの流れ~昼のうちに窓口で個数と受取予定をお伝えください。夕方の受取り口は昼に食券を扱う場所と同じです。穀物の弁当と焼き野菜は一箱でお渡しします。
tide.net/harbour|Before departure~Follow the harbour signs to the west pier. You can check the local ferry page for the scheduled departure and the end of boarding. Leave time for the walk from the waiting room while the east pier is under inspection.
tide.net/evening|Programme notes~The keyboard piece opens with a rising figure over a low note. The interview that follows asks how the same tune changes when a player shortens the gaps between phrases for a small room.
hengonsha.ch/about|読み方・拼音~家年語での拼音は héi gòn shá、日本語では「つねみやさ」、国際名称は Hengonsha です。この名前で検索すると、サイトの使い方や表記を確認できます。
hengonsha.ch/help|検索語を組み合わせる~「気温 112.2」のように空白で区切ると、両方の語を含むページが見つかります。結果を絞る場合は検索欄の下にある言語やカテゴリを選び、もう一度検索してください。
`;

export const articleSections = new Map(articles.trim().split('\n').map(line => {
  const [address, ...sections] = line.split('|');
  return [address, sections.map(section => section.split('~'))];
}));
