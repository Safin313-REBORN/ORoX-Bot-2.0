import type { TranslationDictionary } from "../types";

export const ja: TranslationDictionary = {
  nav: {
    experience: "体験",
    features: "機能",
    shop: "ショップ",
    about: "概要",
    updates: "最新情報",
    account: "アカウント",
    viewOnly: "閲覧のみ",
    cart: "カート",
    joinWaitlist: "ウェイトリスト",
    featureDemos: "機能デモ",
    howItWorks: "仕組み",
    faq: "よくある質問",
    accountSignIn: "アカウント / ログイン",
    accountViewOnly: "アカウント（閲覧のみ）",
    languageLabel: "言語を選択",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    openCart: "カートを開く",
  },
  hero: {
    badge: "デスクコンパニオン · バージョン 1",
    titlePrefix: "デスクが、",
    titleAccent: "生きている。",
    subtitle:
      "ORoXはタッチやシェイク、動きに豊かな表情で反応します。時間と天気を表示し、あなたの代わりに話し、オンラインでもオフラインでも寄り添います。",
    ctaPrimary: "先行アクセスに登録",
    ctaSecondary: "反応を見る",
  },
  marquee: {
    row1: ["タッチ", "シェイク", "話す", "バイブ", "光る"],
    row2: ["遊ぶ", "リマインド", "オンライン", "オフライン"],
  },
  showcase: {
    intro:
      "ORoXは、生き生きとした表情と触覚的な個性を持つ新しいデスクコンパニオンです。タッチに反応し、ボディをワンタッチで着せ替え、数秒でペアリングしてデスクに温もりを届けます。",
    items: [
      {
        tag: "01 · 豊かな表情",
        title: "多彩な感情表現",
        desc: "鮮やかな1.3″ RGBディスプレイに、穏やかなまばたきや笑顔、キラキラと輝くワクワクした表情まで一日の気分が映し出されます。",
        alt: "オレンジ色の豊かな表情を見せる7体のORoXデスクロボット",
      },
      {
        tag: "02 · 静電タッチ",
        title: "タッチに反応",
        desc: "頭を優しくなでると嬉しそうに反応。タップや長押しのたびに自然な感情や心地よい振動、かわいらしい鳴き声を返してくれます。",
        alt: "笑顔のORoXの頭を優しくなでる手",
      },
      {
        tag: "03 · モジュラー設計",
        title: "ボディを着せ替え",
        desc: "ベースを回してカチッと交換。定番のチャコールからテーマ別シェルまで、ORoXアプリと合わせて自由にスタイルを楽しめます。",
        alt: "ハワイ・カウボーイ・ドラキュラの交換用ボディとORoXアプリの横で頭部を装着する様子",
      },
      {
        tag: "04 · かんたん設定",
        title: "QRスキャンですぐ接続",
        desc: "ORoXの画面に表示されるQRコードにスマホをかざすだけで、Wi-FiとBluetooth 5 (BLE)に数秒でペアリングできます。",
        alt: "2台目のORoXの隣で画面のQRコードをスマホでスキャンする様子",
      },
      {
        tag: "05 · 電源・USB-C",
        title: "60分急速充電＆物理スイッチ",
        desc: "背面のUSB-Cポートで60分の急速充電に対応。アプリでバッテリー残量を確認でき、席を離れる時は背面のON/OFFスイッチで手軽に切り替えられます。",
        alt: "USB-C充電中のORoX背面とON/OFFスイッチ、98% 60分急速充電のアプリ表示",
      },
    ],
  },
  manual: {
    badge: "ユーザーマニュアル · V1.0",
    heading: "ORoX Bot マニュアル",
    subtitle:
      "全10ページの図解ガイドをここで閲覧するか、オフライン閲覧用のPDFをダウンロードできます。",
    downloadPdf: "マニュアルをダウンロード (PDF)",
    openPdf: "PDFを開く",
    metaInfo: "PDF · 全10ページ · V1.0",
    prev: "前へ",
    next: "次へ",
    pageLabel: "ページ",
    chapters: [
      {
        title: "表紙 · V1.0",
        summary: "ORoX Bot V1.0 公式クイックスタート＆ユーザーマニュアル。",
      },
      {
        title: "同梱物",
        summary: "ORoX Bot本体×1、ユーザーマニュアル×1、USB-Cケーブル×1。",
      },
      {
        title: "1.2 ボディとボタン",
        summary:
          "正面・背面図：タッチセンサー、左右スピーカー、RGB画面、Wi-Fi/BLE 5、交換ボディ、モーションセンサー、マイク、USB-C、バッテリー、振動モーター、ON/OFFスイッチ。",
      },
      {
        title: "通常＆テーマボディ",
        summary:
          "定番ボディに加え、カウボーイ、ドラキュラ、ベビー、ハワイに着せ替え可能。",
      },
      {
        title: "モード表示",
        summary:
          "通常状態、オンラインチャット、カップルID QRペアリングの見分け方。",
      },
      {
        title: "2.1 インタラクション",
        summary: "タップ、プレス、シェイク、連続なでなでの4つのジェスチャー。",
      },
      {
        title: "2.2 感情スイッチ",
        summary:
          "短押し(1×)、タップ(2×)、連続なでで表情が変化し、無操作時は自動でスリープ。",
      },
      {
        title: "3.1 オフライン音声",
        summary:
          "電源ON時に「Hi ORoX」と話しかけると起動し、10秒以内の音声操作に対応。",
      },
      {
        title: "音声コマンド一覧",
        summary: "スリープ、音量、消音、リアクション、ネット設定など16のコマンド。",
      },
      {
        title: "4. 安全と充電",
        summary:
          "60分のUSB-C急速充電(5V 600mA)、電池残量警告(<20%、<10%)、オンライン/USB更新。",
      },
    ],
  },
  dayStory: {
    eyebrow: "デスクでの一日",
    chapters: [
      {
        time: "07:30",
        title: "おはよう",
        desc: "朝の柔らかな光がデスクに差し込みます。ORoXが目覚めて天気をチェックし、一日のはじまりに挨拶します。",
      },
      {
        time: "09:00",
        title: "集中タイム",
        desc: "フォーカスモード開始。すっきりした光と真剣なまなざし、25分ごとの優しいポモドーロ通知。",
      },
      {
        time: "12:30",
        title: "会議の合間にひと撫で",
        desc: "頭に触れると気分転換。うれしいジャンプと心地よいバイブ、浮かぶハートで応えます。",
      },
      {
        time: "15:00",
        title: "代わりに伝えて",
        desc: "アプリに短いメモを入力すると、ORoXが声に出して読み上げます（v1はマイク不要）。",
      },
      {
        time: "18:30",
        title: "一日の疲れをリセット",
        desc: "持ち上げて軽く振ってみてください。モーションセンサーが目が回るコミカルな動きを見せます。",
      },
      {
        time: "22:30",
        title: "おやすみモード",
        desc: "部屋の明かりが落ちるとナイトモードへ。オレンジ色の瞳が静かに眠りにつきます。",
      },
    ],
  },
  bento: {
    eyebrow: "1台に9つの魅力",
    headingLine1: "小さなボディ。",
    headingLine2: "大きな個性。",
    subtitle: "タイルに触れたりホバーしてみてください。すべてライブで動きます。",
    moods: {
      idle: "待機",
      happy: "うれしい",
      love: "ラブ",
      dizzy: "くらくら",
      sleepy: "ねむい",
      angry: "ぷんぷん",
      wink: "ウィンク",
      purr: "ごろごろ",
    },
    tiles: {
      emotions: {
        title: "生き生きとした感情",
        desc: "タッチ・シェイク・動きで多彩な表情に変化。",
      },
      display: {
        title: "1.3″ RGBディスプレイ",
        desc: "鮮やかな発色とコンパクトなサイズ。",
      },
      sound: {
        title: "サウンド",
        desc: "かわいい鳴き声やトーン、音声出力。",
      },
      speak: {
        title: "あなたの代わりに話す",
        desc: "スマホで入力すると、ORoXが読み上げます。",
        typedQuote: "「みんな、あと5分で始めるよ。」",
      },
      vibration: {
        title: "バイブレーション",
        desc: "心地よい振動で通知やリマインド。",
      },
      timeWeather: {
        title: "時間と天気",
        desc: "ひと目で確認できます。",
      },
      phoneApp: {
        title: "スマホアプリ",
        desc: "ポケットから手軽に操作。",
        appRows: {
          mood: "気分",
          happy: "ハッピー",
          speak: "話す",
          focus: "集中",
          sync: "同期",
        },
      },
      modes: {
        title: "オンライン / オフライン",
        desc: "Wi-Fiが切れても頼れる相棒。",
        online: "オンライン",
        offline: "オフライン",
        onlineItems: ["リアルタイム天気", "スマホ音声送信", "アップデート"],
        offlineItems: ["すべての表情", "時計とタイマー", "タッチと振動"],
      },
      buddy: {
        title: "デスクバディ",
        desc: "毎日のリマインダーと相棒。",
        todos: {
          stretch: "立ち上がってストレッチ",
          water: "お水を飲む",
          focus: "集中セッション · 25:00",
        },
      },
    },
  },
  speak: {
    eyebrow: "スマホから音声出力",
    headingLine1: "入力するだけ。",
    headingLine2: "ORoXが話す。",
    desc: "アプリから送った言葉をORoXが声に出します。音声入力は次のバージョンで登場予定。",
    defaultMessage: "あと5分でミーティングが始まります。",
    ariaLabel: "メッセージ",
    button: "話す",
  },
  anatomy: {
    eyebrow: "ボディとボタン · 内部構造",
    heading: "ORoXの内部構造",
    frontView: "正面ビュー",
    backView: "背面ビュー",
    frontBadge: "正面",
    backBadge: "背面",
    xray: "透視",
    solid: "ソリッド",
    disclaimer:
      "イラストです。内部配置と各パーツは最終ハードウェア完成までのデザインコンセプトです。",
    xraySliderLabel: "X線シェルの透明度",
    parts: {
      touch: {
        label: "タッチセンサー",
        status: "上部 · 搭載",
        desc: "上部の静電容量センサーがタップや長押しを検知し、ハートや振動で反応します。",
      },
      speaker: {
        label: "スピーカー",
        status: "デュアル · 耳ポッド",
        desc: "左右のオレンジの耳ポッドに内蔵されたデュアルスピーカーでクリアな音声を再生。",
      },
      display: {
        label: "ディスプレイ",
        status: "1.3″ RGB",
        desc: "オレンジに光るフレーム付きの鮮やかな画面で、表情や時計・天気を表示。",
      },
      wireless: {
        label: "Wi-Fi, Bluetooth 5 (BLE)",
        status: "オンライン + オフライン",
        desc: "Wi-FiとBLE 5でアプリと連携しつつ、表情や時計はオフラインでも動作。",
      },
      body: {
        label: "交換式ボディ",
        status: "モジュラー",
        desc: "着脱できる下部ボディで、エディション交換やカスタマイズが簡単。",
      },
      motion: {
        label: "モーションセンサー",
        status: "IMU · 搭載",
        desc: "シェイクや傾き、素早い動きを検知してユニークなアニメーションを再生。",
      },
      mic: {
        label: "マイク",
        status: "背面スロット",
        desc: "将来の音声入力アップグレード向けに背面左へ配置されたマイク開口部。",
      },
      usbc: {
        label: "USB-C",
        status: "充電 + データ",
        desc: "急速充電、常時給電、ファームウェア更新に対応する背面USB-Cポート。",
      },
      battery: {
        label: "バッテリー + 充電ボード",
        status: "600mAh · 2時間以上",
        desc: "充電ボード一体型の600mAhバッテリーで、コードレスでも2時間以上動作。",
      },
      motor: {
        label: "振動モーター",
        status: "ハプティック",
        desc: "優しい鼓動感やタップのフィードバック、集中タイマーの通知を実現。",
      },
      power: {
        label: "電源 ON/OFF",
        status: "物理スイッチ",
        desc: "使わない時にすぐ切り替えられる背面のスライド式電源スイッチ。",
      },
    },
  },
  specs: {
    eyebrow: "仕様",
    heading: "基本スペック。",
    rows: [
      ["ディスプレイ", "1.3″ RGB"],
      ["操作", "タッチ・シェイク・モーション"],
      ["フィードバック", "スピーカー・ハプティック振動"],
      ["接続", "スマホアプリ連携IoT · オンライン / オフライン"],
      ["音声", "アプリ入力の読み上げ · 今後拡張予定"],
      ["バッテリー", "600mAh · 2時間以上"],
    ],
  },
  waitlist: {
    eyebrow: "先行アクセス",
    heading: "いち早く出会おう。",
    desc: "発売ニュースや先行価格をメールでお届けします。",
    placeholder: "your@email.com",
    button: "ウェイトリスト",
    emailAriaLabel: "メールアドレス",
    joiningLabel: "登録中",
    invalidEmail: "有効なメールアドレスを入力してください。",
    successFallback: "ありがとうございます！ORoXより。",
    networkError: "通信エラーです。もう一度お試しください。",
  },
  footer: {
    taglinePrefix: "デスクが、",
    taglineAccent: "生きている。",
    desc: "1.3″ RGBディスプレイ、豊かな感情、触覚フィードバック、オフライン重視のプライバシーを備えたデスクロボット。",
    inquiries: "サポート・取材・製品お問い合わせ · @oroxrobot",
    productHeading: "製品",
    companyHeading: "企業情報",
    legalHeading: "規約・ライセンス",
    links: {
      shopOrox: "ORoX v1を購入",
      features: "機能",
      howItWorks: "仕組み",
      companionApp: "コンパニオンアプリ",
      joinWaitlist: "ウェイトリスト",
      trackOrder: "注文追跡",
      aboutOrox: "ORoXについて",
      updatesBlog: "最新情報・ブログ",
      faq: "よくある質問",
      contactUs: "お問い合わせ",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      license: "ハードウェア・ソフトライセンス",
      cookies: "クッキーポリシー",
      refund: "返金ポリシー",
      shipping: "配送ポリシー",
      warranty: "保証ポリシー",
    },
    copyright: "© 2026 ORoX Robotics. All rights reserved.",
    architectureNote:
      "ORoX v1 ハードウェア＆ファームウェアライセンス · オフラインファースト設計",
  },
  cookie: {
    text: "テーマ設定のための必須ストレージと、許可された場合のみ任意の分析を使用します。",
    noticeLink: "クッキー通知",
    essentialOnly: "必須のみ",
    accept: "同意する",
  },
  chatbot: {
    askLabel: "ORoXに聞く",
    closeChat: "チャットを閉じる",
    welcome:
      "ピポッ！ORoXアシスタントです。ORoX v1や価格、オフラインモードなど気軽に聞いてくださいね！",
    placeholder: "ORoXについて質問...",
    suggestions: [
      "ORoXとは？",
      "オフラインで動く？",
      "価格とカラーは？",
      "連絡先は？",
    ],
  },
  shop: {
    eyebrow: "ORoX · バージョン 1",
    tagline: "ほんとうに感じる、小さなデスクの相棒。",
    priceLabel: "仮価格 · 出荷時期は後日発表",
    highlights: [
      "タッチやシェイク、動きに反応する多彩な表情",
      "サウンドと触覚振動を備えた1.3″ RGBディスプレイ",
      "時間・天気表示とスマホからの音声読み上げ",
      "オンラインでもオフラインでも使えるデスクバディ",
    ],
    colour: "カラー",
    edition: "エディション",
    quantity: "数量",
    buyNow: "今すぐ購入",
    trust: [
      ["安全な決済", "決済方法は順次確定"],
      ["保証", "90日間"],
      ["返品", "返品不可"],
    ],
    accordions: {
      whatItDoes: "できること",
      whatItDoesItems: [
        "タッチ・シェイク・動きで豊かな表情",
        "1.3″ RGBディスプレイ",
        "サウンドとバイブレーション",
        "スマホのテキストを読み上げ（音声入力は今後対応）",
        "時間と天気",
        "スマホアプリ",
        "オンライン / オフラインモード",
        "デスクバディ＆日々のサポート",
      ],
      specs: "仕様",
      specsRows: [
        ["ディスプレイ", "1.3″ RGB"],
        ["操作", "タッチ・シェイク・モーション"],
        ["フィードバック", "スピーカー・ハプティック振動"],
        ["接続", "IoT・アプリ・オンライン/オフライン"],
        ["バッテリー", "600mAh · 2時間以上"],
      ],
      inTheBox: "同梱物",
      inTheBoxItems: [
        "ORoX本体（ヘッド／ボディ／コンボ）",
        "キーリング",
        "ユーザーマニュアル",
        "充電ケーブル",
        "サプライズステッカー",
      ],
      shipping: "配送と返品",
      shippingItems: [
        { label: "ダッカ市内：", value: "2〜3営業日" },
        { label: "ダッカ市外：", value: "7日" },
        { label: "海外配送：", value: "準備中（近日対応）" },
        { label: "返品・保証：", value: "返品不可 · 90日間保証" },
      ],
    },
  },
};
