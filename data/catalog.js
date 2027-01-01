// 自動生成（node tools/sync-catalog.mjs）。直接は直さない。元は Ksan1333/KsanHub の catalog.json
window.KSANHUB_CATALOG = {
 "groups": [
  {
   "id": "desktop",
   "title": "Desktop（Windows）"
  },
  {
   "id": "android",
   "title": "Android"
  },
  {
   "id": "web",
   "title": "Web"
  },
  {
   "id": "pages",
   "title": "Web（GitHub Pages）"
  }
 ],
 "apps": [
  {
   "id": "mediashelf",
   "name": "MediaShelf",
   "tagline": "作品単位のローカルメディア棚。サイトからの収集と、画像・動画の生成も（MediaPick・Kiln を統合）",
   "kind": "velopack",
   "group": "desktop",
   "color": "#6A48F5",
   "features": [
    "音声作品・動画・マンガ・ゲーム・画像を「作品＋関連ファイル」で管理",
    "フォルダ走査で作品を自動判定、内蔵の再生・閲覧",
    "集める：登録したサイトで選んでまとめて保存。保存した作品は再走査なしでライブラリと新着の整理へ。YouTube の再生リストから未保存の動画だけを yt-dlp で保存",
    "作者別：サイトのアカウントと手元の作品を同じ作者としてまとめ、全部保存・サイトの新着まで 1 画面で",
    "作る（Kiln を統合）：ローカルの ComfyUI で画像・動画を生成し、採用したものをライブラリに入れる。Civitai・Hugging Face からモデルを探して正しいフォルダへ置く。GPU が熱いときは待つ",
    "画像の簡単な編集：切り抜き・回転・左右反転・明るさと色・大きさ。元の画像は変えず、別のファイルに保存",
    "音声の画面：台本と字幕を再生に合わせて送り、行を押すとそこから流す。字幕のない曲は PC で文字に起こす。作品の情報は DLsite から入れられる",
    "イベント：即売会のサークルを、カット・地図・お品書きで見て、印とメモを付ける。登録した作者が出る回も分かる。撮影会の日程と、会場のお役立ち情報も",
    "整理計画とジャーナル。元のファイルは変更しない",
    "スマホから見る（MediaRelay を統合）：常駐のサーバーで、iPhone のブラウザー（MediaShelf Go）と MediaShelf Pocket から棚の漫画を読む。公開したフォルダーの中も見られる。巻をシリーズにまとめ、保存して外でも読める"
   ],
   "stack": [
    ".NET 10",
    "WPF",
    "SQLite",
    "libmpv",
    "WebView2",
    "yt-dlp",
    "Rust（生成エンジン）",
    "ComfyUI",
    "Civitai",
    "Hugging Face",
    "Velopack"
   ],
   "details": [
    "インストーラーは Velopack（%LOCALAPPDATA%\\MediaShelf に入る）。MediaPick は 2026-11-12 に「集める」「作者別」として、Kiln は 2026-12-16（4.0.0）に「作る」として取り込んだ。",
    "作るは、生成エンジン（インストーラーに入っている別のプログラム）を必要なときだけ起動し、生成は ComfyUI に任せる。MediaShelf を開いただけでは GPU を使わない。Kiln を開いている間は、生成エンジンを起動しない。",
    "リポジトリ：Ksan1333/MediaShelf（非公開）"
   ],
   "icon": "icons/mediashelf.png",
   "spec": {
    "env": "Windows 11（64 ビット）",
    "need": ".NET 10 デスクトップランタイム（インストーラーが入れる）。WebView2 Runtime（Windows 11 は標準）",
    "optional": "yt-dlp・ffmpeg（集める・YouTube の保存。設定のボタンで入れる）。作る（画像・動画の生成）には ComfyUI（「準備」の画面で公式のポータブル版を入れられる）と、言葉で直すときなどに Ollama か LM Studio",
    "guide": "メモリ 8 GB 以上。作品を置くドライブに、作品の分の空き。動画の再生は GPU の動画支援があると軽い。作るには NVIDIA の GPU で VRAM 8 GB 以上、メモリ 16 GB 以上、モデルを置く SSD に数十 GB の空き"
   }
  },
  {
   "id": "altair",
   "name": "Altair",
   "tagline": "自宅の PC に常駐する、自分専用の AI アシスタント（開発中）",
   "kind": "nsis",
   "group": "desktop",
   "color": "#0F6E56",
   "features": [
    "声で会話する（ホットキーか起動語「アルタイル」）",
    "開発を手伝う：会話で頼むと、コードの編集を OpenCode に任せ、差分・承認を窓で見る",
    "先回りして知らせる・覚えている・KsanHub のアプリの様子とバックアップを道具で扱う",
    "AI の支出を円で見せ、上限で止める（普段のモデルは DeepSeek）",
    "くらし：予定（早見盤に星で出す）・家計簿・日記・リスト・作品感想ノート・工程記録・天気・ひとりごと（自分だけの SNS）を、夜空の見た目のまま 1 か所で記録する",
    "完全ローカルの会話 Deneb・習慣の記録 Kurashi・工程記録 ReviewInsight（いずれも旧アプリ）を中に持つ。内蔵サーバーは 127.0.0.1 だけで待ち、インターネットには公開しない"
   ],
   "stack": [
    "Tauri 2",
    "Rust",
    "React",
    "Vite",
    "TypeScript",
    "SQLite",
    "OpenCode",
    "DeepSeek",
    "Ollama"
   ],
   "details": [
    "今は M1（土台）を作っている（0.1.0）。Release はまだない。",
    "データは %USERPROFILE%\\.ksanhub\\Altair。",
    "リポジトリ：Ksan1333/Altair（非公開）"
   ],
   "icon": "icons/altair.png",
   "spec": {
    "env": "Windows 11（64 ビット）",
    "need": "WebView2 Runtime（Windows 11 は標準）",
    "optional": "OpenCode（コードの編集）・VOICEVOX エンジン（読み上げ）・Ollama（Deneb の会話）",
    "guide": "常駐するので、PC を付けたままにしておく。API の鍵は Windows の資格情報マネージャーに置く"
   }
  },
  {
   "id": "notoha",
   "name": "Notoha",
   "tagline": "ローカルファーストのノート・Webクリップ・Instagram の保存",
   "kind": "nsis",
   "group": "desktop",
   "color": "#D85A30",
   "features": [
    "本文はMarkdown／テキストで保存し、SQLiteは再構築できる索引",
    "内部リンク・バックリンク、Notion風のノートDB表",
    "Webクリップ（画像ローカル保存）、X投稿保存、Ollamaで要約",
    "許可を得た Instagram アカウントの投稿・コメント・画像・動画を保存し、Windows のサインイン時に新着だけを自動で確認（旧 InstaVault。投稿は AI の要約・整理の対象にしない）"
   ],
   "stack": [
    "Tauri 2",
    "React",
    "Rust",
    "SQLite FTS5"
   ],
   "details": [
    "インストーラー（Notoha_版_x64-setup.exe）で入る。",
    "2026-12-13 に InstaVault を統合した。保存した Instagram の投稿は、2.0.1 から Notoha のデータの中（instagram フォルダー）に置く。InstaVault のデータは、起動したときに自動で移す。",
    "リポジトリ：Ksan1333/Notoha（非公開）"
   ],
   "icon": "icons/notoha.png",
   "spec": {
    "env": "Windows 11（64 ビット）",
    "need": "WebView2 Runtime（Windows 11 は標準）",
    "optional": "Ollama（AI 要約・AI タグ。設定の「Ollama を入れる」で入れられる）",
    "guide": "メモリ 8 GB 以上。データは %USERPROFILE%\\.ksanhub\\Notoha（2.0.1 までは %USERPROFILE%\\.ksanhub-local\\Notoha）に置くので、そこが SSD だと速い。AI を使うならモデルの分の空き（数 GB）と GPU があると速い"
   }
  },
  {
   "id": "amanogawa",
   "name": "Amanogawa（天の川）",
   "tagline": "七夕と天の川の世界を足す Minecraft の MOD",
   "kind": "concept",
   "statusLabel": "Minecraft の MOD",
   "group": "desktop",
   "color": "#16204A",
   "features": [
    "竹の枠に水を張り、五色の短冊で作った笹飾りを使うと、天の川の世界への入口が開く",
    "星の水が流れる川、機織りの里、月の竹林、竜門の滝など 8 つの地域がある決まった地図。夜は空に天の川の帯と流れ星",
    "仕掛けで倒すボスが 7 体。倒すと、カササギの橋を架ける角笛・滑空する羽衣などの道具が手に入り、先へ進める",
    "7 日ごとの夜の七夕祭り、毎朝 3 件の依頼板、お守り、乗れる星牛や連れ歩けるカササギなどの寄り道"
   ],
   "stack": [
    "Java 21",
    "NeoForge",
    "Gradle"
   ],
   "details": [
    "「起動」で、開発用のフォルダーから MOD 入りの Minecraft がそのまま開く。試すときはチートを許可したワールドで /amanogawa kit（入口の材料）・go（すぐ行く）・gyuki（最初のボスの前へ）・festival（祭りの夜へ）・back（帰る）。前の版で作ったワールドには新しい建物が出ないので、新しいワールドで遊ぶ。",
    "開発中で、まだ配っていない。",
    "リポジトリ：Ksan1333/Amanogawa（非公開）"
   ],
   "icon": "icons/amanogawa.png",
   "spec": {
    "env": "Windows 11（64 ビット）。Minecraft Java 版 1.21.1・NeoForge 21.1",
    "need": "JDK 17 以上（ゲームに使う Java 21 と Minecraft は、初めて起動したときに自動で入る）",
    "guide": "メモリ 8 GB 以上"
   }
  },
  {
   "id": "mendedsky",
   "name": "Mended Sky（空は直りました）",
   "tagline": "裂けた空と、それを縫う手の世界を足す Minecraft の MOD",
   "kind": "concept",
   "statusLabel": "Minecraft の MOD",
   "group": "desktop",
   "color": "#4A1F2B",
   "features": [
    "地上に立つ「天の杭」の根元で眠ると、空の裂けた天空の世界へ昇る",
    "66 の島をれんがの橋でつないだ世界。10 の地域に、それぞれの決まりがある",
    "裂け目は日ごとに縫われて減っていく。残りの数で、地上の様子も変わる"
   ],
   "stack": [
    "Java 21",
    "NeoForge",
    "Gradle"
   ],
   "details": [
    "「起動」で、開発用のフォルダーから MOD 入りの Minecraft がそのまま開く。試すときはチートを許可したワールドで /mendedsky rise（すぐ昇る）・wake（戻る）・region（地域へ行く）。",
    "開発中で、まだ配っていない。",
    "リポジトリ：Ksan1333/MendedSky（非公開）"
   ],
   "icon": "icons/mendedsky.png",
   "spec": {
    "env": "Windows 11（64 ビット）。Minecraft Java 版 1.21.1・NeoForge 21.1",
    "need": "JDK 17 以上（ゲームに使う Java 21 と Minecraft は、初めて起動したときに自動で入る）",
    "guide": "メモリ 8 GB 以上"
   }
  },
  {
   "id": "cablecheck",
   "name": "CableCheck",
   "tagline": "ケーブル・充電器の性能チェックと断捨離の記録",
   "kind": "android",
   "group": "android",
   "color": "#1E3A5F",
   "features": [
    "充電テスト：電流の中央値・ばらつき・合意電圧を測り、基準ケーブル比で残す／処分を自動判定",
    "データ転送テスト：OTG の USB ストレージや PC（adb）への転送速度で USB 3.x かを判定",
    "ケーブル・充電器・モバブに番号を付けて一覧、判定別のサマリーと CSV 出力"
   ],
   "stack": [
    "Kotlin",
    "Jetpack Compose",
    "Room"
   ],
   "details": [
    "APK は公開の Ksan1333/CableCheck-releases（ソースは非公開）。",
    "リポジトリ：Ksan1333/CableCheck（非公開）"
   ],
   "icon": "icons/cablecheck.png",
   "spec": {
    "env": "Android 10 以上（USB-C の端末）",
    "optional": "基準にするケーブル・充電器。データ転送テストには OTG の USB ストレージか、adb でつないだ PC",
    "guide": "充電の電流をどこまで細かく読めるかは端末による"
   }
  },
  {
   "id": "mediashelf-pocket",
   "name": "MediaShelf Pocket",
   "tagline": "MediaShelf の Android 版（旧 PixVault）",
   "kind": "android",
   "group": "android",
   "color": "#9A5CF2",
   "features": [
    "画像・GIF・動画を2〜28列で一覧、検索・フィルタ・範囲選択",
    "AIでタグ・年齢区分・特徴ベクトルを分析、類似メディア表示",
    "フォルダ・ゴミ箱・一括編集、Xからのメディア保存、ZIP/PDFの本",
    "PC の MediaShelf の棚を読む・保存して外で読む、写真・動画を撮影日時を変えずに PC とやり取り（開発中。MediaRelay の Android 版を統合）"
   ],
   "stack": [
    "Kotlin",
    "Jetpack Compose",
    "Room",
    "Media3",
    "ONNX Runtime"
   ],
   "details": [
    "APK は公開の Ksan1333/MediaShelfPocket-releases。アプリ内の更新を確かめるのはボタンを押したときだけ。",
    "リポジトリ：Ksan1333/MediaShelfPocket（非公開）"
   ],
   "icon": "icons/mediashelf-pocket.png",
   "spec": {
    "env": "Android 7.0 以上、64 ビットの ARM（arm64-v8a）の端末",
    "need": "写真・動画へのアクセスの許可",
    "guide": "メモリ 4 GB 以上（AI 分析を裏で回すとき）"
   }
  },
  {
   "id": "exitinterview",
   "name": "Exit Interview",
   "tagline": "通話しながら遊ぶ、2人専用の脱出ゲーム",
   "kind": "android",
   "group": "android",
   "color": "#2E4A49",
   "features": [
    "2人専用。別々のスマホから同じ部屋に入り、通話しながら手分けして探して解く（横画面、3ステージ、目安は 90〜120 分）",
    "見えるものと持ち物は2人で共通。相手が見ている場所へ1タップで移動できる",
    "段階ヒントと救済スキップつき。途中でやめても、同じ合言葉で続きから再開できる"
   ],
   "stack": [
    "Kotlin",
    "Jetpack Compose"
   ],
   "details": [
    "APK は公開の Ksan1333/ExitInterview-releases に置き、KsanHub の Android 版で入れる・更新する。2 人は「遊ぶ」で同じ合言葉を入れてつながる。部屋サーバーは ap-northeast-1（東京）に配置し、KsanHub の「AWS に配置」で更新する（初めての配置も同じ）。",
    "リポジトリ：Ksan1333/ExitInterview（非公開）"
   ],
   "icon": "icons/exitinterview.png",
   "spec": {
    "env": "Android 8.0 以上（横画面）",
    "need": "一緒に遊ぶ相手（Android のスマホがもう 1 台）と通話（LINE など）。AWS に配置した部屋サーバー（アドレスは APK に入っているので設定は要らない）",
    "guide": "1 回の通しで 90〜120 分。通信は 1 秒ごとの小さなやり取りだけ"
   }
  },
  {
   "id": "ksanhub-android",
   "name": "KsanHub（Android 版）",
   "tagline": "スマホから自作アプリの APK を入れる・更新する、Web アプリの配置が最新かを見る、Basho をバックアップする",
   "kind": "android",
   "group": "android",
   "color": "#253049",
   "features": [
    "アプリ一覧・バックアップ・設定の 3 画面。一覧は PC 版と同じ catalog.json を GitHub から読む（終了したプロジェクトは一覧のいちばん下）",
    "Android アプリの APK を GitHub の Release から取り、SHA-256 を照合してインストール・更新（KsanHub 自身も）",
    "Web アプリの配置が最新かを確かめる（配置先の build.json と GitHub を比べる。配置そのものは PC の KsanHub で行う）",
    "Basho（Web版）の AWS のデータをスマホのフォルダーに写す・AWS に戻す"
   ],
   "stack": [
    "Kotlin",
    "Jetpack Compose",
    "OkHttp"
   ],
   "details": [
    "APK は公開の Ksan1333/KsanHubAndroid-releases。自身の更新を確かめるのはボタンを押したときだけ。トークンと鍵は端末の Keystore で暗号化して保存する。",
    "リポジトリ：Ksan1333/KsanHubAndroid（非公開）"
   ],
   "icon": "icons/ksanhub-android.png",
   "spec": {
    "env": "Android 8.0 以上",
    "need": "GitHub のトークン（classic・repo）。KsanHub に「この提供元のアプリを許可」",
    "optional": "Basho（Web版）のバックアップにはオーナーの鍵と端末の保存先のフォルダー、配置が最新かを見るには各サイトの URL",
    "guide": "軽いアプリで、ふつうのスマホで足りる"
   }
  },
  {
   "id": "basho-web",
   "name": "Basho（Web版）",
   "tagline": "旅行の計画・写真・支出をブラウザで記録し、仲間と共有",
   "kind": "web",
   "group": "web",
   "color": "#F2C230",
   "features": [
    "旅行に招待で参加して、計画・タイムライン・支出と割り勘・旅メモ・実際の地図と制覇マップを記録・閲覧。年ごとの統計と書き出し",
    "写真は端末で縮小版を作って追加（原本は送らない）。電波なしでも閲覧・記録でき、ホーム画面に追加するとアプリのように開く",
    "旅行を作れるのは管理者だけで、仲間は招待された旅行に「編集」か「見るだけ」で入る（仲間が旅行を作る・共同オーナーになる機能は 2026-12-14 にやめた）",
    "管理者の鍵（配置のときに作ったオーナーの鍵）か、管理者の端末の QR コードで端末を登録すると、管理者として使える（旅行と仲間の管理）。AWS のデータは KsanHub（PC 版・スマホ版）で必要なときにバックアップ（自動では取らない）"
   ],
   "stack": [
    "Svelte 5",
    "SvelteKit（静的出力）",
    "Service Worker",
    "AWS CDK",
    "Lambda",
    "DynamoDB",
    "S3",
    "CloudFront"
   ],
   "details": [
    "ap-northeast-1（東京）に配置し、KsanHub の「AWS に配置」で更新する。バックアップは KsanHub が API から取る。",
    "ブログ（はてなブログへの投稿）とローカル AI（Ollama のブログ作成・レシートの読み取り）は 2026-11-28 になくした。画面では、配置した人を「管理者」と呼ぶ（鍵の名前は今もオーナーの鍵）。",
    "リポジトリ：Ksan1333/Basho（非公開）"
   ],
   "icon": "icons/basho.png",
   "spec": {
    "env": "スマホ・PC のブラウザー（Mac・iPhone・Android もこれで使う）",
    "need": "旅行への招待（管理者は鍵で端末を登録する）"
   }
  },
  {
   "id": "mediashelf-go",
   "name": "MediaShelf Go",
   "tagline": "MediaShelf の iPhone 向けの画面（ブラウザーで開く PWA。MediaShelf が配るので、入れるものはない）",
   "kind": "concept",
   "statusLabel": "MediaShelf の画面",
   "group": "web",
   "color": "#D85A30",
   "features": [
    "PC の棚の漫画を、登録したフォルダーからたどって読む。シリーズと巻をまとめ、巻ごとに読んで、端で隣の巻へ移る。続きから・しおり",
    "端末にダウンロードして、外でも PC なしで読む（長押しのメニューから）",
    "フォルダー：PC の公開フォルダーをたどり、写真・動画・漫画・PDF・音声を見る・保存する。転送：スマホから PC へ撮影日時を変えずに送る（MediaRelay の Web の画面を移した）",
    "動画・音声・画像も見る・保存する。音声は、台本を再生に合わせて送り、行を押すとそこから流す。保存は途中で止まっても続きから",
    "集める・作るを PC に頼み、できたものを端末で受け取る",
    "即売会とお役立ち情報：サークル・地図・お品書き・会場のガイドを見る。端末に保存して、電波がなくても見られる"
   ],
   "stack": [
    "HTML",
    "JavaScript",
    "PWA",
    "Service Worker",
    "ASP.NET Core（MediaShelf の中のサーバー）",
    "Tailscale"
   ],
   "details": [
    "使うには、PC の MediaShelf の「ツール › スマホから見る」でサーバーを動かし、iPhone の Safari で開いてペアリングする。",
    "画面とサーバーは MediaShelf のリポジトリの中にある（MediaShelf と一緒に更新される）。",
    "リポジトリ：Ksan1333/MediaShelf（非公開）"
   ],
   "icon": "icons/mediashelf-go.png",
   "spec": {
    "env": "iPhone の Safari（ホーム画面に置く PWA）。PC のブラウザーでも開ける",
    "need": "PC で動いている MediaShelf（スマホから見るのサーバー）と、スマホと PC の両方の Tailscale",
    "guide": "PC を付けたままにしておく（保存した作品は、PC が止まっていても読める）"
   }
  },
  {
   "id": "exitinterview-server",
   "name": "Exit Interview（部屋サーバー）",
   "tagline": "2人用脱出ゲーム Exit Interview の部屋サーバー",
   "kind": "web",
   "group": "web",
   "partOf": "exitinterview",
   "color": "#2E4A49",
   "features": [
    "2人用脱出ゲーム Exit Interview（Android）の部屋サーバー。2人が同じ合言葉を入れると同じ部屋に入れ、2台の進み具合をそろえる",
    "部屋の状態を預かるだけで、謎の中身は持たない。30日操作のない部屋は自動で消える",
    "ゲーム（0.1.3 から）はアプリに入っているアドレスでつなぐので、URL を貼り付けなくてよい"
   ],
   "stack": [
    "Lambda (Python 3.12)",
    "関数URL",
    "DynamoDB"
   ],
   "icon": "icons/exitinterview.png"
  },
  {
   "id": "kardashev-map",
   "name": "カルダシェフ文明マップ",
   "tagline": "宇宙誕生から Type III 文明まで、時代スライダーで世界を描くインタラクティブ・ガイドブック",
   "kind": "pages",
   "group": "pages",
   "color": "#0A0F1F",
   "features": [
    "上部のカルダシェフ・スライダーで、すべてのタブがその時代の姿に切り替わる",
    "全体マップ・年表・宇宙／地球／ミクロ・系統樹・宇宙の法則・地球大全の6タブと 3D の場面",
    "全体検索（/ か Ctrl+K）で出来事・国・元素・生き物・天体を横断して移動"
   ],
   "stack": [
    "HTML",
    "JavaScript",
    "three.js",
    "GitHub Pages"
   ],
   "details": [
    "公開リポジトリ。https://map.ksan1333.com/ で公開し、KsanHub の「サイトを開く」で開く。",
    "リポジトリ：Ksan1333/kardashev-map（公開）"
   ],
   "icon": "icons/kardashev-map.png",
   "url": "https://map.ksan1333.com/",
   "spec": {
    "env": "PC・スマホのブラウザー（WebGL が使えるもの）",
    "need": "なし（公開ページ）",
    "guide": "3D の場面は PC か新しめのスマホが快適"
   }
  },
  {
   "id": "ap-lab",
   "name": "応用情報 実験室",
   "tagline": "応用情報技術者試験の出題範囲（23 分野・96 小分類）を、毎日 20 問と復習で進めながら、教科書で読み、動かして確かめる学習サイト",
   "kind": "pages",
   "group": "pages",
   "color": "#2556C8",
   "features": [
    "ホームを開くと、今日の問題（20 問。10〜40 問に変えられる）がすぐ解ける。新しい問題は過去 7 回の出題比率に合わせて選び、まちがえた問題は翌日・その 3 日後・さらに 7 日後にもう一度出る。解答数のリング・継続日数・復習待ち・試験までの日数も出る",
    "進捗は 23 分野ごとに、カバー率（1 回でも解いた問題の割合）と正答率（復習での正解は数えない）を 2 本のバーで見られ、そのまま分野の演習・教科書・実験室へ進める。わからないことは質問メモに残し、問題・正解・解説を入れた「AI に聞く文」をコピーできる（サイトから AI へは送らない）",
    "教科書（シラバス Ver.7.2 の 23 分野・96 小分類すべて）で読み、実験室（37 種類）で仕組みをボタンやスライダーで 1 ステップずつ動かして確かめる。実験室は左に一覧（進み具合の印と手順のチェックリスト）、中央に図、右にステップの詳細、下に再生の操作。インターネット実験室は DHCP から HTTP までを、機器を斜め上から見た図とシーケンス図で追い、パケットの中身と機器の表がその場で変わる",
    "演習（オリジナル 178 問と過去問 560 問を、分野・出題元・頻出の論点で選ぶ）と過去問（IPA 公表の午前問題、R4 秋〜R7 秋の 7 回・560 問。全問に解説・論点・頻出度）。過去問は 1 問ずつか本番形式（80 問・150 分）で解いて自動採点",
    "頻出の論点（過去 7 回で 3 問以上の 68 論点・266 問）と自分の正答状況、見直し（復習待ち・ブックマーク）、日ごとの記録（正答率・分野別・まちがえた問題・履歴カレンダー）。上の帯の検索（Ctrl+K）で実験室・教科書・論点を探せる。要点は赤シートで隠せる",
    "Wi-Fi でダウンロードしておけば、外ではデータ通信なしで使える（本体 約 2.5MB・過去問の画像 約 21MB。更新は変わった分だけ。ホーム画面に追加できる）"
   ],
   "stack": [
    "HTML",
    "JavaScript",
    "GitHub Pages"
   ],
   "details": [
    "公開リポジトリ。https://ap.ksan1333.com/ で公開し、KsanHub の「サイトを開く」で開く。ビルドなしの静的なページ。",
    "過去問は IPA が公表している問題冊子・解答例を使い、各問に出典を出す（IPA は許諾・使用料を不要としている）。教科書・解説・オリジナル問題・分野と論点の分類・頻出度はこのサイトが作ったもの。",
    "オフライン用のファイル一覧（offline.json・version.json）と、サイトで使う文字だけに減らしたフォントは、内容を変えたらコミットの前に tools/build_offline.py で作り直す（Actions は使わない）。",
    "リポジトリ：Ksan1333/ap-lab（公開）"
   ],
   "icon": "icons/ap-lab.png",
   "url": "https://ap.ksan1333.com/",
   "spec": {
    "env": "PC・スマホのブラウザー",
    "need": "なし（公開ページ）",
    "guide": "記録・ブックマーク・質問メモはそのブラウザーにだけ残る（端末を変えるときは JSON で書き出して読み込む）。外で使うときは、Wi-Fi のときに「オフラインで使う」からダウンロードしておく"
   }
  },
  {
   "id": "ksanhub-web",
   "name": "KsanHub（Web 版）",
   "tagline": "アプリ一覧と画面の例を、ブラウザーで見るだけのページ",
   "kind": "pages",
   "group": "pages",
   "color": "#253049",
   "features": [
    "一覧の並び・行・開いたカードは PC 版の「アプリ」タブと同じ作り。インストール・更新のボタンはなく、見るだけ",
    "カードを開くと、そのアプリの画面の例（本物の画面か、作りをもとに再現した画面。データは架空）が出て、押すと大きく見られる",
    "#アプリの id を付けた URL で、そのアプリを開いた状態で見せられる"
   ],
   "stack": [
    "HTML",
    "JavaScript",
    "GitHub Pages"
   ],
   "details": [
    "公開リポジトリ。https://ksan1333.com/ で公開し、KsanHub の「サイトを開く」で開く。",
    "一覧（data/catalog.js・icons）は、この catalog.json と icons/ から node tools/sync-catalog.mjs で写す（直接は直さない）。新しいアプリには画面の例（data/screens.js）も足す。",
    "リポジトリ：Ksan1333/KsanHubWeb（公開）"
   ],
   "icon": "icons/ksanhub-web.png",
   "url": "https://ksan1333.com/",
   "spec": {
    "env": "PC・スマホのブラウザー",
    "need": "なし（公開ページ）"
   }
  },
  {
   "id": "ksanhub",
   "name": "KsanHub（PC 版）",
   "tagline": "自作アプリの親ソフト（導入・更新・削除・AWS 配置）",
   "kind": "self",
   "group": "desktop",
   "color": "#253049",
   "features": [
    "KsanHub-<版>-Setup.exe で入れる（管理者権限なし）。新しい PC では GitHub CLI の用意とログインまで画面の案内で進む",
    "非公開リポジトリの Release のインストーラーで Windows アプリを入れる・更新する・消す・起動する。KsanHub 自身も同じ方法で更新",
    "Basho（Web版）・Exit Interview（部屋サーバー）をこの PC の裏で AWS に配置し、配置が最新か確認。各アプリのデータを、アプリごとに必要なときだけバックアップ（自動では取らない）。プロジェクト一覧も内蔵"
   ],
   "stack": [
    ".NET 10",
    "WPF",
    "WebView2",
    "GitHub CLI",
    "NSIS"
   ],
   "details": [
    "Release のインストーラー（KsanHub-版-Setup.exe）で %LOCALAPPDATA%\\Programs\\KsanHub に入る（管理者権限は不要）。知り合いに配る「配布版」では、Web（AWS）のアプリとこの一覧を出さない。",
    "リポジトリ：Ksan1333/KsanHub（非公開）"
   ],
   "icon": "icons/hub.png",
   "spec": {
    "env": "Windows 11（64 ビット）",
    "need": "GitHub のアカウントと、使うアプリの非公開リポジトリを読める権限（GitHub CLI は「準備する」で KsanHub が入れる）。WebView2 Runtime（Windows 11 は標準）",
    "optional": "AWS に配置するとき：AWS CLI・Git for Windows・Node.js 22 以上と、「AWS の鍵を設定」で作る配置専用の鍵",
    "guide": "軽いアプリで、ふつうの PC で足りる。.NET は exe に同梱（別に入れなくてよい）"
   }
  }
 ],
 "ended": [
  {
   "id": "kiln",
   "name": "Kiln",
   "tagline": "ローカル ComfyUI 向け画像生成の出力支援",
   "status": "MediaShelf に統合",
   "version": "v2.6.2",
   "endedOn": "2026-12-16",
   "color": "#B8673F",
   "features": [
    "依頼文からプロンプトを作り、品質タグとネガティブをベースモデル別に補う。目標枚数そろうまで自動で生成し、破綻した画像は除外。GPU が熱いときやメモリが足りないときは待つ",
    "Civitai・Hugging Face からモデルを探して ComfyUI の正しいフォルダへ自動配置",
    "2026-12-16 に MediaShelf 4.0.0 の「作る」として統合した。生成の記録・画像・設定は MediaShelf のデータの中（.ksanhub の MediaShelf\\create。4.0.0 までは Kiln）に置き、バックアップは MediaShelf の項目で取る"
   ],
   "stack": [
    "Tauri 2",
    "React",
    "Rust",
    "SQLite",
    "ComfyUI",
    "Civitai",
    "Hugging Face"
   ],
   "repo": "Ksan1333/Kiln",
   "icon": "icons/kiln.png"
  },
  {
   "id": "circleroute",
   "name": "CircleRoute",
   "tagline": "同人誌即売会の会場を、通路に沿った巡回ルートで効率よく回る（自分用）",
   "status": "終了",
   "version": "0.7.0",
   "endedOn": "2026-12-13",
   "color": "#2E1E2A",
   "features": [
    "お気に入りと優先度（金・銀・銅）、Webカタログ・コミケラボの一覧の貼り付け、X のアカウントからの登録、配置図の上の点と島、通路に沿った巡回ルート（ホールの間の移動の分も入る）、お品書きの画像、電波なしでの利用（PWA）",
    "2026-12-13 に終了した。全サークルのデータ・配置図・お品書きを無料で規約どおりに自動で取る手段がなく、手で入れる手間を埋められなかったため。イベントに何度か参加してノウハウを得てから、改めて作り直す"
   ],
   "stack": [
    "HTML",
    "JavaScript",
    "Service Worker",
    "IndexedDB",
    "S3",
    "CloudFront"
   ],
   "repo": "Ksan1333/CircleRoute",
   "icon": "icons/circleroute.png"
  },
  {
   "id": "instavault",
   "name": "InstaVault",
   "tagline": "許可を得た Instagram アカウントの投稿をローカルに保存・閲覧",
   "status": "Notoha に統合",
   "version": "v2.8.1",
   "endedOn": "2026-12-13",
   "color": "#111419",
   "features": [
    "ウィンドウ内で Instagram にログインし、投稿・コメント（返信つき）・画像・動画・プロフィールを保存",
    "本文検索、ユーザー・種別・期間で絞り込み、並べ替え、ブックマーク。Windows ログイン時に保存済みユーザーの新着だけを自動で確認・保存",
    "2026-12-13 に Notoha へ統合した（Notoha の左の一覧の Instagram から開く）。保存した投稿は Notoha のデータの中に移り（2.0.1 から）、画面は Notoha の見た目にそろえた"
   ],
   "stack": [
    ".NET 10",
    "WPF",
    "WebView2",
    "SQLite"
   ],
   "repo": "Ksan1333/InstaVault",
   "icon": "icons/instavault.png"
  },
  {
   "id": "reviewinsight",
   "name": "ReviewInsight",
   "tagline": "作業実績とレビュー指摘の記録・分析",
   "status": "Altair に統合",
   "endedOn": "2026-12-13",
   "color": "#2F75E8",
   "features": [
    "年度・案件・工程ごとの作業時間とステップ数、人日・人月換算。レビュー指摘を記録し、次回の確認観点に活かす",
    "2026-12-13 に Altair へ統合した（Altair の「くらし」の工程記録とリストから使う）。工程は押すだけで記録し、案件は名前だけ・任意。レビュー指摘はやめて、くり返しのチェックリスト（引っかかった回数つき）にした"
   ],
   "stack": [
    "Tauri 2",
    "Rust",
    "JavaScript",
    "SQLite（sql.js）"
   ],
   "repo": "Ksan1333/ReviewInsight",
   "icon": "icons/reviewinsight.png"
  },
  {
   "id": "kurashi",
   "name": "Kurashi",
   "tagline": "食事と運動の習慣を毎日記録（旧 習慣ログ）",
   "status": "Altair に統合",
   "endedOn": "2026-12-07",
   "color": "#2F7D5B",
   "features": [
    "時間帯ごとの習慣チェック（連続日数・数値の記録）、運動日の自動配置、チートデイ、体重グラフ、食事写真",
    "5週間カレンダー・達成率・AI の週まとめ、Claude との相談と編集できるガイド。Web Push の通知、オフラインでも記録。スマホ・PC のブラウザーで同じ記録（PWA）",
    "2026-12-07 に Altair へ統合した（Altair の窓の左の Kurashi から開く）。記録と食事の写真はこの PC（Altair のデータの kurashi）に置き、AI は Altair の Claude の鍵、リマインドは Altair のお知らせと声で出す"
   ],
   "stack": [
    "Lambda (Node.js 22)",
    "DynamoDB",
    "S3",
    "EventBridge",
    "PWA"
   ],
   "repo": "Ksan1333/Kurashi",
   "icon": "icons/kurashi.png"
  },
  {
   "id": "taghunt",
   "name": "TagHunt",
   "tagline": "中古品・オタクグッズの新着を自宅の PC が巡回して、PC と iPhone に知らせる",
   "status": "終了",
   "version": "v1.1.2",
   "endedOn": "2026-12-07",
   "color": "#1C2B45",
   "features": [
    "フリマ・オークション・中古ショップなど 16 サイトを、条件ごとに 1 時間以上の間隔で巡回し、新着・値下げ・入荷を PC と iPhone にプッシュ通知",
    "オタクグッズ向けの絞り込み（状態・グッズの種類・まとめ売り・作品名やキャラ名の別名）と、任意のローカル AI による条件作り・新着の評価"
   ],
   "stack": [
    "Node.js",
    "Playwright（Edge）",
    "SQLite",
    ".NET 10",
    "NSIS"
   ],
   "repo": "Ksan1333/TagHunt",
   "icon": "icons/taghunt.png"
  },
  {
   "id": "iori",
   "name": "Deneb",
   "tagline": "ローカル LLM を選ぶ・比べる・残すデスクトップチャット（旧 Iori）",
   "status": "Altair に統合",
   "endedOn": "2026-12-07",
   "color": "#E8A44A",
   "features": [
    "Hugging Face の GGUF を検索し、自分の GPU で動くかを判定してから導入。会話は手元の SQLite にだけ保存（検索・タグ・分岐・書き出し）。分岐は会話の星図で見て切り替える",
    "同じ入力を 2 つのモデルへ送って並べて比べ、評価を記録。日本語の問題を自動で解かせて点数と速度を記録",
    "2026-12-07 に Altair へ統合した（Altair の窓のサイドバーの Deneb から開く）。データは Altair のデータの中（%USERPROFILE%\\.ksanhub\\Altair\\deneb。Altair 0.9.0 までは .ksanhub\\Deneb）に置き、Altair の機能とは混ぜない"
   ],
   "stack": [
    "Tauri 2",
    "React",
    "Rust",
    "SQLite",
    "Ollama",
    "llama.cpp",
    "Hugging Face"
   ],
   "repo": "Ksan1333/Deneb",
   "icon": "icons/deneb.png"
  },
  {
   "id": "mediarelay",
   "name": "MediaRelay",
   "tagline": "自宅の PC とスマホ・iPhone の間で、写真・動画を撮影日時を変えずにやり取り（PC 版・Android 版・ブラウザー）",
   "status": "MediaShelf に統合",
   "version": "v0.2.1",
   "endedOn": "2026-11-30",
   "color": "#111111",
   "features": [
    "PC は窓とタスクトレイを持ち、中で HTTP サーバーを動かす。スマホは Android 版、iPhone や別の PC はブラウザーで同じ画面",
    "転送しても撮影日時・作成日時・更新日時が変わらない（中身はバイト列のまま送り、受け取った側で日時を書き戻す）。撮った写真の自動送信、家の外からは Tailscale",
    "2026-11-30 に MediaShelf への統合を決めた。PC のサーバーは MediaShelf に、Android 版は MediaShelf Pocket に、ブラウザーの画面は iPhone 向けの MediaShelf Go に移す（移し終えるまでは今のアプリを使う）"
   ],
   "stack": [
    "Tauri 2",
    "Rust",
    "Kotlin"
   ],
   "repo": "Ksan1333/MediaRelay",
   "icon": "icons/mediarelay.png"
  },
  {
   "id": "utsushi",
   "name": "Utsushi",
   "tagline": "写真や台本から動画を作るデスクトップアプリ",
   "status": "終了",
   "version": "v0.4.0",
   "endedOn": "2026-11-18",
   "color": "#C2542D",
   "features": [
    "写真・動画・音・文字・キャラの声を 1 本のタイムラインに並べて動画を作る Windows のアプリ",
    "作り方は 3 つ：AI が写真を選んでテロップとセリフを書く「構成」、手で並べる「タイムライン編集」、配役と台本から声・字幕・立ち絵（口パク）を並べる「台本（掛け合い）」",
    "声は VOICEVOX・VOICEPEAK・AquesTalkPlayer・CoeFont・録音した声。書き出しは MP4（H.264／H.265）・WebM・GIF・MP3・WAV・字幕（SRT）で、GPU で速く作れる"
   ],
   "stack": [
    "Tauri 2"
   ],
   "repo": "Ksan1333/Utsushi",
   "icon": "icons/utsushi.png"
  },
  {
   "id": "basho-desktop",
   "name": "Basho（ソフト版）",
   "tagline": "旅行の記録をローカル AI でブログに（Windows アプリ）",
   "status": "Web版に統合",
   "version": "v0.1.61",
   "endedOn": "2026-11-10",
   "color": "#2F7D6B",
   "features": [
    "旅行の写真と記録をまとめ、この PC のローカル AI（Ollama）でブログの下書きを作る Windows のアプリ",
    "2026-11-10 に Basho（Web版）へ統合した。旅行の記録は Web版で続けている。ブログ作成（ローカル AI）は、Web版からも 2026-11-28 になくした"
   ],
   "stack": [
    "Tauri 2",
    "Svelte"
   ],
   "repo": "Ksan1333/Basho",
   "icon": "icons/basho.png"
  },
  {
   "id": "mediapick",
   "name": "MediaPick",
   "tagline": "毎日のメディア収集・選別（旧 Hiroi・Glean・MediaDesk）",
   "status": "MediaShelf に統合",
   "version": "v2.6.0",
   "endedOn": "2026-11-12",
   "color": "#C8442F",
   "features": [
    "毎日の確認を「候補を開く → 欲しいものにチェック → 確定」の 3 操作にまとめた Windows のアプリ",
    "登録したサイトのサムネイルに保存・選択のボタンを出し、確認済み・保存済みには印を付ける。ダウンロードは常設のパネルで見守る",
    "2026-11-12 に MediaShelf の「集める」「作者別」として取り込んだ（MediaShelf で前のデータを引き継げる）"
   ],
   "stack": [
    ".NET 10",
    "WPF"
   ],
   "repo": "Ksan1333/MediaPick",
   "icon": "icons/mediapick.png"
  },
  {
   "id": "galleryweb",
   "name": "GalleryWeb",
   "tagline": "PixVault（今の MediaShelf Pocket）の Windows 版",
   "status": "終了",
   "version": "v0.8.0",
   "color": "#3B6FD8",
   "features": [
    "Android の PixVault（今の MediaShelf Pocket）の Windows 10／11 版。手元の写真・動画を一覧・整理し、AI 分析・ascii2d 検索・X のメディア保存もできた",
    "Android 版とはソースを分け、版の付いた移行用のアーカイブでデータを受け渡す"
   ],
   "stack": [
    "Tauri 2",
    "React",
    "Rust",
    "SQLite"
   ],
   "repo": "Ksan1333/GalleryWeb"
  },
  {
   "id": "mitsukebell",
   "name": "MitsukeBell",
   "tagline": "商品の在庫・再入荷の監視（対応店舗と実機での確認の途中で止めた）",
   "status": "終了",
   "version": "v0.8.6",
   "color": "#275AD4",
   "features": [
    "欲しい商品の在庫・再入荷を見張る。PC の Tauri アプリが監視のサーバーを動かし、スマホはブラウザーで同じ商品リストを使う",
    "登録した URL を 1 日 3 回（8・14・20 時）確認し、初めての発見・再入荷を知らせる（メール・LINE。実際の送信は未確認）。Brave Search API で販売先の候補を探し、Ollama で画像から検索語を作る",
    "アニメイト・BOOTH・メロンブックス以外の店舗への対応と、実機・実サービスでの確認の途中で止めた"
   ],
   "stack": [
    "Tauri 2",
    "Python"
   ],
   "repo": "Ksan1333/MitsukeBell",
   "icon": "icons/mitsukebell.png"
  },
  {
   "id": "tsukishirube",
   "name": "TsukiShirube",
   "tagline": "月末残高の見通し",
   "status": "終了",
   "version": "v0.10.0",
   "color": "#24483B",
   "features": [
    "買い物を一件ずつ付けなくても、予定の収入・固定費・サブスク・カードの請求・ローン・分割払い・積立から、月末に残る見込みを出すローカル完結のアプリ（画面名は「月しるべ」）",
    "土日に当たる予定日を前後の平日にずらす、カード請求を毎月に広げる、目的別の積立を取り分ける。近い月の見通しをグラフで見る（説明に Ollama を使える。任意）"
   ],
   "stack": [
    "Tauri 2",
    "React",
    "Rust",
    "SQLite"
   ],
   "repo": "Ksan1333/TsukiShirube",
   "icon": "icons/tsukishirube.png"
  },
  {
   "id": "googlemapex",
   "name": "GoogleMapEx",
   "tagline": "訪問履歴の地図管理",
   "status": "終了",
   "version": "v0.2.0",
   "color": "#D8692F",
   "features": [
    "行った場所・お気に入り・行きたい場所・移動の履歴を PC で管理する地図のアプリ（Google Maps か、キーの要らない MapLibre＋OpenFreeMap）",
    "日付ごとのタイムラインと、その取り込み（取り込む前に確かめられる）。統計は同梱の境界データで国・都道府県を判定し、Google の API を呼ばない"
   ],
   "stack": [
    "Tauri 2"
   ],
   "repo": "Ksan1333/GoogleMapEX",
   "icon": "icons/googlemapex.png"
  },
  {
   "id": "driftmap",
   "name": "DriftMap",
   "tagline": "Terraform の JSON から AWS の構成図を作る",
   "status": "終了",
   "version": "v0.1.0",
   "color": "#6A4FC8",
   "features": [
    "Terraform の JSON 出力から AWS のリソースと依存関係を取り出し、構成図にするローカル完結のアプリ",
    "図の元は「意味のあるリソースのつながり」として持ち、自動で並べた図を手直しして DriftMap JSON と draw.io の XML に書き出す"
   ],
   "stack": [
    "Tauri 2"
   ],
   "repo": "Ksan1333/DriftMap",
   "icon": "icons/driftmap.png"
  },
  {
   "id": "cloudcyberdojo",
   "name": "CloudCyber Dojo",
   "tagline": "合成データで学ぶ AWS とセキュリティ",
   "status": "終了",
   "version": "v0.1.0",
   "color": "#1F6F8B",
   "features": [
    "AWS の代表的な仕組みと、マルウェアに見られる典型的な動き・痕跡・対応を、作り物のデータだけで学ぶローカルの学習アプリ",
    "本物のマルウェア・AWS・コマンドは扱わず、演習はアプリの中の仮想の状態だけで進む。AWS 編 4 本（イベントの連携・IAM の Deny・SQS の再試行と DLQ・API の原因調べ）とセキュリティ編 4 本"
   ],
   "stack": [
    "Tauri 2"
   ],
   "repo": "Ksan1333/CloudCyberDojo",
   "icon": "icons/cloudcyberdojo.png"
  }
 ]
};
