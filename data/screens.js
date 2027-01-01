// 画面の例（アプリの id ごと）。src は screens/ の画像、frame は枠（bare：そのまま・window：Windows の窓・browser：ブラウザー・phone：スマホ・land：横持ちのスマホ）
// real: true は本物のアプリを見本のデータで撮ったもの、ないものは screens/src/ の HTML で再現したもの（node tools/shoot.mjs で画像にする）
window.KSANHUB_SCREENS = {
 "reviewinsight": [
  {
   "title": "ホーム",
   "src": "screens/reviewinsight-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://reviewinsight.example/",
   "note": "確認用のサーバーと見本データで撮った本物の画面です"
  },
  {
   "title": "指摘",
   "src": "screens/reviewinsight-2.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://reviewinsight.example/#/issues",
   "note": "確認用のサーバーと見本データで撮った本物の画面です"
  },
  {
   "title": "スマホ",
   "src": "screens/reviewinsight-3.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "同じ画面をスマホの幅で見たところです"
  }
 ],
 "kurashi": [
  {
   "title": "今日",
   "src": "screens/kurashi-1.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "本物の画面に、架空の記録と習慣を入れて撮りました"
  },
  {
   "title": "記録",
   "src": "screens/kurashi-2.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "本物の画面に、架空の記録と習慣を入れて撮りました"
  }
 ],
 "basho-web": [
  {
   "title": "旅の記録",
   "src": "screens/basho-web-1.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone"
  },
  {
   "title": "旅行の記録",
   "src": "screens/basho-web-2.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone"
  }
 ],
 "circleroute": [
  {
   "title": "一覧",
   "src": "screens/circleroute-1.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "本物の画面に、見本の架空のデータを入れて撮りました"
  },
  {
   "title": "地図とルート",
   "src": "screens/circleroute-2.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "島（机の列）をよけて通路を通る巡回ルート。本物の画面に、見本の架空のデータを入れて撮りました"
  },
  {
   "title": "ルート",
   "src": "screens/circleroute-3.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "訪問済み・売り切れを押すと残りを組み直します。本物の画面に、見本の架空のデータを入れて撮りました"
  }
 ],
 "exitinterview-server": [
  {
   "title": "しくみ",
   "src": "screens/exitinterview-server-1.webp",
   "w": 1600,
   "h": 900,
   "frame": "bare",
   "note": "画面のないサーバーなので、しくみを図にしました"
  }
 ],
 "kardashev-map": [
  {
   "title": "全体マップ",
   "src": "screens/kardashev-map-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://ksan1333.github.io/kardashev-map/",
   "note": "公開しているページそのものです"
  },
  {
   "title": "年表",
   "src": "screens/kardashev-map-2.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://ksan1333.github.io/kardashev-map/",
   "note": "公開しているページそのものです"
  },
  {
   "title": "スマホ",
   "src": "screens/kardashev-map-3.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "公開しているページをスマホの幅で見たところです"
  }
 ],
 "ap-lab": [
  {
   "title": "今日の問題",
   "src": "screens/ap-lab-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://ap.ksan1333.com/",
   "note": "公開しているページに、見本の記録（架空）を入れて撮りました。番号の赤い点は、前にまちがえた問題の復習です"
  },
  {
   "title": "進捗",
   "src": "screens/ap-lab-5.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://ap.ksan1333.com/#/?tab=progress",
   "note": "23 分野ごとに、上のバーがカバー率、下のバーが正答率です（見本の記録）"
  },
  {
   "title": "インターネット実験室",
   "src": "screens/ap-lab-2.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://ap.ksan1333.com/#/lab/network",
   "note": "「次へ」でパケットを 1 つずつ進めたところです。左に実験室の一覧と手順、右にステップの詳細（公開しているページそのもの）"
  },
  {
   "title": "インターネット実験室（シーケンス）",
   "src": "screens/ap-lab-4.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://ap.ksan1333.com/#/lab/network",
   "note": "ここまでのやり取りを時間の順に並べた図に切り替えたところです（公開しているページそのもの）"
  },
  {
   "title": "スマホ（進捗）",
   "src": "screens/ap-lab-6.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "スマホの幅では、メニューが画面の下に並びます（見本の記録）"
  },
  {
   "title": "スマホ（インターネット実験室）",
   "src": "screens/ap-lab-3.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "公開しているページをスマホの幅で見たところです（再生の操作は画面の下に残ります）"
  }
 ],
 "ksanhub-web": [
  {
   "title": "一覧（カードを開いたところ）",
   "src": "screens/ksanhub-web-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "https://ksan1333.github.io/KsanHubWeb/",
   "note": "このページそのものです（応用情報 実験室のカードを開いたところ）"
  },
  {
   "title": "スマホ（一覧）",
   "src": "screens/ksanhub-web-2.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "このページをスマホの幅で見たところです"
  }
 ],
 "mediashelf": [
  {
   "title": "メディア別",
   "src": "screens/mediashelf-1.webp",
   "w": 1280,
   "h": 800,
   "frame": "bare",
   "real": true,
   "note": "アプリの見本のライブラリ（架空）で描いた本物の画面です"
  },
  {
   "title": "マンガを読む",
   "src": "screens/mediashelf-2.webp",
   "w": 1280,
   "h": 800,
   "frame": "bare",
   "real": true,
   "note": "アプリの見本のライブラリ（架空）で描いた本物の画面です"
  },
  {
   "title": "音声を聴く",
   "src": "screens/mediashelf-3.webp",
   "w": 1280,
   "h": 800,
   "frame": "bare",
   "real": true,
   "note": "アプリの見本のライブラリ（架空）で描いた本物の画面です"
  },
  {
   "title": "作る（生成）",
   "src": "screens/mediashelf-4.webp",
   "w": 1280,
   "h": 800,
   "frame": "bare",
   "real": true,
   "note": "アプリの見本のライブラリ（架空）で描いた本物の画面です"
  }
 ],
 "instavault": [
  {
   "title": "投稿の一覧",
   "src": "screens/instavault-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "window",
   "theme": "dark"
  }
 ],
 "notoha": [
  {
   "title": "メモ",
   "src": "screens/notoha-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "window",
   "real": true,
   "note": "ブラウザデモに架空のメモを入れて撮った本物の画面です"
  },
  {
   "title": "データベース",
   "src": "screens/notoha-2.webp",
   "w": 1600,
   "h": 1000,
   "frame": "window",
   "real": true,
   "note": "ブラウザデモに架空のメモを入れて撮った本物の画面です"
  }
 ],
 "kiln": [
  {
   "title": "焼成",
   "src": "screens/kiln-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "bare",
   "real": true,
   "note": "本物の画面（ComfyUI につなぐ前）に、架空の依頼文を入れて撮りました"
  },
  {
   "title": "ガイド",
   "src": "screens/kiln-2.webp",
   "w": 1600,
   "h": 1000,
   "frame": "bare",
   "real": true,
   "note": "アプリの中のガイドの画面です"
  }
 ],
 "iori": [
  {
   "title": "チャット",
   "src": "screens/iori-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "window",
   "real": true,
   "note": "本物の画面に、架空の会話とモデルを入れて撮りました（アイコンは似た形で代用）"
  },
  {
   "title": "比較",
   "src": "screens/iori-2.webp",
   "w": 1600,
   "h": 1000,
   "frame": "window",
   "real": true,
   "note": "本物の画面に、架空の会話とモデルを入れて撮りました（アイコンは似た形で代用）"
  },
  {
   "title": "モデル",
   "src": "screens/iori-3.webp",
   "w": 1600,
   "h": 1000,
   "frame": "window",
   "real": true,
   "note": "本物の画面に、架空のモデルと GPU を入れて撮りました（アイコンは似た形で代用）"
  }
 ],
 "taghunt": [
  {
   "title": "新着",
   "src": "screens/taghunt-1.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "http://127.0.0.1:8787/#/feed",
   "note": "本物の画面に、架空の作品・条件・出品を入れて撮りました（商品の写真は図形で代用）"
  },
  {
   "title": "条件",
   "src": "screens/taghunt-2.webp",
   "w": 1600,
   "h": 1000,
   "frame": "browser",
   "real": true,
   "url": "http://127.0.0.1:8787/#/watches",
   "note": "本物の画面に、架空の作品・条件を入れて撮りました"
  },
  {
   "title": "iPhone",
   "src": "screens/taghunt-3.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "同じ画面をスマホの幅で見たところです（iPhone からは Tailscale で開く）"
  }
 ],
 "mediashelf-go": [
  {
   "title": "ギャラリー",
   "src": "screens/mediashelf-go-1.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone",
   "real": true,
   "note": "本物の画面を、架空の棚を返す確認用のサーバーで撮りました"
  }
 ],
 "mediashelf-pocket": [
  {
   "title": "ホーム",
   "src": "screens/mediashelf-pocket-1.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone"
  }
 ],
 "cablecheck": [
  {
   "title": "一覧",
   "src": "screens/cablecheck-1.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone"
  }
 ],
 "ksanhub-android": [
  {
   "title": "アプリ一覧",
   "src": "screens/ksanhub-android-1.webp",
   "w": 780,
   "h": 1688,
   "frame": "phone"
  }
 ],
 "exitinterview": [
  {
   "title": "タイトル",
   "src": "screens/exitinterview-1.webp",
   "w": 1600,
   "h": 739,
   "frame": "land"
  },
  {
   "title": "合言葉",
   "src": "screens/exitinterview-2.webp",
   "w": 1600,
   "h": 739,
   "frame": "land",
   "note": "実際の画面の作りをもとに描いた画面です（謎やステージは出していません）"
  }
 ],
 "ksanhub": [
  {
   "title": "アプリ",
   "src": "screens/ksanhub-1.webp",
   "w": 1600,
   "h": 1143,
   "frame": "window",
   "windowTitle": "KsanHub"
  }
 ],
 "altair": [
  {
   "title": "今日の空",
   "src": "screens/altair-1.webp",
   "w": 1280,
   "h": 800,
   "frame": "bare",
   "note": "開発中のため、設計の試作品を架空のデータで描いた画面です"
  }
 ],
 "vega": [
  {
   "title": "作業",
   "src": "screens/vega-1.webp",
   "w": 390,
   "h": 844,
   "frame": "phone",
   "note": "開発中のため、設計の試作品を架空のデータで描いた画面です"
  }
 ],
 "amanogawa": [
  {
   "title": "到着の社",
   "src": "screens/amanogawa-1.webp",
   "w": 854,
   "h": 480,
   "frame": "window",
   "windowTitle": "Minecraft",
   "real": true,
   "note": "自動プレイで撮った本物の画面です"
  },
  {
   "title": "モブ",
   "src": "screens/amanogawa-2.webp",
   "w": 854,
   "h": 480,
   "frame": "window",
   "windowTitle": "Minecraft",
   "real": true,
   "note": "自動プレイで撮った本物の画面です（見やすいように並べています）"
  },
  {
   "title": "夜の星の川",
   "src": "screens/amanogawa-3.webp",
   "w": 854,
   "h": 480,
   "frame": "window",
   "windowTitle": "Minecraft",
   "real": true,
   "note": "自動プレイで撮った本物の画面です"
  }
 ],
 "mendedsky": [
  {
   "title": "天空の世界",
   "src": "screens/mendedsky-1.webp",
   "w": 1280,
   "h": 720,
   "frame": "bare",
   "note": "開発中のため、設計の3Dの絵です（ゲームの画面ではありません）"
  }
 ]
};
