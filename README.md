# ホリダイブ

押している間は眠って空を落ち、はなすと「ビクッ」と起きるゲーム。次の床を「ぬける確率」を見て、起きるか、落ち続けるかを選ぶ。遊ぶ：https://gunhana.com/hori-dive/ （`index.html` をダブルクリックでも遊べる）
平面の版は `../hori-dive-mihon/`。

- `scenes.js`：調整する数字とことば ／ `core.js`：遊びの決まり ／ `world.js`：空・雲・6種類の床 ／ `worlds.js`：ホリダッシュ・ホリダイス・ぐんはなゲームズの床 ／ `hori.js`：配信部屋・ギター・油絵・喫茶店・設計図の床 ／ `party.js`：お祝いの紙ふぶき・花火・虹・金貨 ／ `fx.js`：床についた時の「ため」の絵（ルーレット・円の板・数字・顔・ひび・心臓・スクラッチ） ／ `episode.js`：来たら熱い演出（目覚まし・ふとん）とプレミアの立体の場面 ／ `cut3.js`：床をぬける瞬間（いまの画面を立体で割る・燃やす など） ／ `game.js`：進行・主人公・カメラ・音
- `pack.js`・`body.js` は `python tools/pack.py` が作る（three.js と主人公をまとめた物。手で直さない）
- 確かめる道具：`tools/bot.py`（難しさ）、`tools/look.py`（場面）、`tools/fuzz.py`（でたらめ操作と重さ）
- `sounds.js`・`assets/font.woff2` は `python tools/build_assets.py` が作る（元の音と書体は `素材_音/`・`素材_書体/`。公開しない）。**画面のことばを足したら、もう一度実行する**（書体は、使う字だけにしぼってあるため）
- `pics.js` は `python tools/pics.py` が作る（公開ずみゲームの画面を入口サイトの画像からまとめた物。新しいゲームが増えたら作り直す）
- 演出を1つずつ見る：`演出を見る.html` を開く（公開しない）。並べて撮る：`python tools/fx.py 保存先.png judge|sure|hit|pass|cheer|super|zone|touch|number|upset|hot|ep|ep2`。演出ごとの出やすさ・割合・長さ：`python tools/kinds.py [段] [二度寝なら1]`。虹・復活・プレミアの出やすさ：`python tools/rare.py`。数字と色ごとの本当の割合：`python tools/number.py`。スクラッチをマウス・指で動かす：`python tools/scratch.py 保存先.png pc|phone`。指をはなした後の「タップ」：`python tools/tap.py 保存先.png pc|phone`。はなすのが遅れた時の判定：`python tools/late.py`。復活・見える時間・色ごとの当たる割合：`python tools/revive.py`。音が出るか：`python tools/sound.py`
- 新しい世界・落ち方・派手さ・違和感・判定を並べて見る：`python tools/hot.py 保存先.png worlds|ways|heat|odd|judge|stop`。落ち方は `FALLS`、違和感は `ODDITY`、派手さの段は `HEAT`（どれも `scenes.js`）
- `extra.js`・`extra2.js`：月額メンバーの夢の床8種と着せかえ。`episode2.js`：月額メンバーの演出6つ（おやつ3・二度寝3）。演出の劇場は `game.js` の `theatre()`（見ている間は `TH` が立ち、記録は残らない）、確認は `python tools/theatre.py 段 幅 高さ 保存先.png`。文字や服の色は `scenes.js` の後ろ半分
- **「朝が来ない夜」（エンドレス）の鍵**：`scenes.js` の `GATE`。目標をクリアした人（解析の `clear_dive` の総ユーザー数）と、イベントの応援の合計（円）を手で書きかえて公開し直すと、画面の数字が進み、両方とどくと全員に開く。`open: 1` ですぐ開く。`index.html` をじかに開いた時はいつでも遊べる。鍵の見た目は `index.html#kagi`
- 目標の深さ（`GOAL`、寝落ち3回の合計）・エンドレス（`ENDLESS`、力と値段は `POWER`）は `scenes.js`。むずかしさは `python tools/rank.py`（目標を並べると試せる）と `python tools/endless.py`、3回勝負→エンディング→エンドレスの通しは `python tools/clear.py 保存先.png 幅 高さ 段 部分(1〜4)`
- 二度寝の難しさは `python tools/bot.py 2`、おまけの確認は `tools/member.py 保存先.png 段(0〜2) 幅 高さ`
- 図鑑の絵は `tools/dreams.py`。通しの確認は `tools/end.py`、起きた瞬間と写真は `tools/wake.py`
- 「遊び方とコツ」の文章は `../tools/howto/texts/hori-dive.txt`。数字を変えたら直して `python ../tools/howto/add.py hori-dive`

## 軽くするための決まり

- 最初の画面を先に出し、世界と演出の準備は、遊んでいない間に1つずつ進める（`game.js` の `jobs`）。準備の前に押されたら、済むまで「読みこみ中」を出す。
- `sounds.js` は最初の画面が出たあとに読む（`index.html` には読みこみの行を書かない）。
- 床の小さい物は、遠い時だけ、かんたんな形で描く（`world.js` の `lite`・`lod`）。同じ材料の面は、まとめて描く（`pack`）。
- 動きが遅い端末では、画面の細かさを自動で下げる（`game.js` の `pace`）。下げても速くならなければ、元に戻す。

## 素材

| 素材 | 作者 | ライセンス | 出どころ |
|---|---|---|---|
| 主人公の立体・顔の絵 | 自作（ホリダッシュと同じ物） | 自作 | 顔は、実在の人の写真を見本に画像生成AIで描いた絵。写真は入れていない |
| 落ちている間の曲（fall.mp3） | 自作（ホリダッシュの ride.mp3） | 自作 | 音楽生成AI「ACE-Step 1.5」 |
| 部屋の曲「4 Music Box Tracks」より cute tune | Aureolus_Omicron | CC0 | https://opengameart.org/content/4-music-box-tracks |
| いびき・布団・ひつじ・すずめ・目覚まし・歓声・花火・きらっ・ガラス・紙・ひび・ドラムロール・硬貨・風切り ほか | 効果音ラボ | 商用無料・表示不要。素材そのものの再配布は禁止（公開する時は、まとめたファイルにして元の mp3 は出さない） | https://soundeffect-lab.info/ |
| 効果音「85 Short music jingles」から3個（jingles_HIT09／HIT11／HIT15） | Kenney（www.kenney.nl） | CC0 | https://opengameart.org/content/85-short-music-jingles |
| 効果音「Sci-fi sounds」（explosionCrunch_000／lowFrequency_explosion_000・001／forceField_000／impactMetal_001〜003） | Kenney | CC0 | https://opengameart.org/content/sci-fi-sounds |
| 効果音「50 RPG sound effects」（metalPot3／handleCoins／handleCoins2） | Kenney | CC0 | https://opengameart.org/content/50-rpg-sound-effects |
| 効果音「54 Casino sound effects」（chips-handle-3） | Kenney | CC0 | https://opengameart.org/content/54-casino-sound-effects-cards-dice-chips |
| 効果音「Interface Sounds」（glass_001・004／pluck_002／drop_002・003／maximize_007／bong_001／error_004／scroll_002・003／click_002・003／confirmation_002・003） | Kenney | CC0 | https://opengameart.org/content/interface-sounds |
| 効果音「63 Digital sound effects」（powerUp12／lowDown／zapThreeToneUp） | Kenney | CC0 | https://opengameart.org/content/63-digital-sound-effects-lasers-phasers-space-etc |
| 効果音「Level up, power up, Coin get (13 Sounds)」（Alarm／Coin01／Downer01／Rise02／Rise05／Upper01） | wobbleboxx | CC0 | https://opengameart.org/content/level-up-power-up-coin-get-13-sounds |
| 効果音「25 CC0 bang / firework SFX」（bang_03／fw_02／cannon_02） | rubberduck | CC0 | https://opengameart.org/content/25-cc0-bang-firework-sfx |
| 効果音「100 CC0 metal and wood SFX」（metal_hit_01／metal_slam_01） | rubberduck | CC0 | https://opengameart.org/content/100-cc0-metal-and-wood-sfx |
| 効果音「100 CC0 SFX」（bell_02／gong_01／splash_01／plop_02／hit_03／hit_04／slam_01） | rubberduck | CC0 | https://opengameart.org/content/100-cc0-sfx |
| 効果音「75 CC0 breaking / falling / hit sfx」（bfh1_glass_breaking_02） | rubberduck | CC0 | https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx |
| 効果音「Glass Break」 | Till | CC0 | https://opengameart.org/content/glass-break |
| 効果音「Hyper-Ultra-Fanfare」（大当たり） | Zane Little Music | CC0 | https://opengameart.org/content/hyper-ultra-fanfare |
| 書体 Dela Gothic One | The Dela Gothic Project Authors | SIL OFL 1.1 | https://fonts.google.com/specimen/Dela+Gothic+One |
| three.js 0.187.0 | three.js authors | MIT | https://threejs.org/ |
