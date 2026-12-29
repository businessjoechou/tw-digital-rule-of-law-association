export const ASSOCIATION_META = {
  fullName: '台灣數位法治與AI教育推廣協會（籌備中）',
  teamName: '台灣數位法治與AI教育推廣協會專案團隊（籌備中）',
  englishName: 'Taiwan Digital Rule of Law and AI Education Promotion Association (In Formation)',
  contactEmail: 'businessjoechou@gmail.com',
  updatedAt: '2026 年 12 月 29 日',
};

export const PUBLIC_WORKS = [
  {
    id: 'first-aid-web',
    category: 'tools',
    categoryLabel: '法治急救與工具',
    badge: '完全免費・純本機運算',
    featured: true,
    title: '台灣法律急救箱（主網站）',
    description:
      '面對車禍、欠薪、租屋扣押金、網購詐騙、本票裁定或法院支付命令時，提供「該做／不該做」黃金自救 SOP、114 年裁判費試算、法定時效計算機與 15 款存證信函草稿。',
    highlights: [
      '30 份台灣生活法律自救指南（附全國法規資料庫直連）',
      '司法院 114 年 1 月 1 日現行民事裁判費與強制執行費試算',
      '全站採瀏覽器本機記憶體計算，表單輸入不留存伺服器',
    ],
    domain: 'choulegal.com',
    url: 'https://choulegal.com/',
    cta: '開啟台灣法律急救箱',
  },
  {
    id: 'courthall',
    category: 'education',
    categoryLabel: '互動教育與專欄',
    badge: '48 宗案卷・支援校園教室模式',
    featured: true,
    title: '模擬法庭（CourtHall）',
    description:
      '台灣互動法律審判學習平台，涵蓋刑事、民事、行政三大審判庭共 48 宗核實台灣情境案卷與 200 條隨身六法，支援生活防身與國考實戰雙模式，並免費開放校園教室投票與公益組織法治專區。',
    highlights: [
      '刑 16 案／民 16 案／行 16 案，每案均標註現行法源與核實日期',
      '免學生註冊教室模式：QR Code 手機即時開庭投票與法理復盤',
      '組織與公益團體免費防詐／合約法治測驗與完訓弱點報表',
    ],
    domain: 'court.choulegal.com',
    url: 'https://court.choulegal.com/',
    cta: '進入模擬法庭大廳',
  },
  {
    id: 'legal-blog',
    category: 'education',
    categoryLabel: '互動教育與專欄',
    badge: '28 篇法源查證文章・RSS 開放',
    featured: false,
    title: '數位法治與生活法律專欄（Blog）',
    description:
      '由台灣數位法治與AI教育推廣協會專案團隊（籌備中・NPO）編輯組持續維護，針對台灣時事修法與民生法律痛點逐條查證全國法規資料庫與司法院公告，直接串聯站內免費工具與範本。',
    highlights: [
      '涵蓋支付命令異議、本票裁定、2027 性平新制、防詐與租屋實務',
      '每篇文章皆經一手法源查證並公開查證日期與官方連結',
      '嚴守台灣《律師法》界線，絕不誇大承諾或取代執業律師',
    ],
    domain: 'choulegal.com/blog',
    url: 'https://choulegal.com/blog',
    cta: '閱讀數位法治專欄',
  },
  {
    id: 'first-aid-ios',
    category: 'mobile',
    categoryLabel: '行動離線應用',
    badge: '原生 SwiftUI・離線可用・籌備期無內購',
    featured: false,
    title: '台灣法律急救箱原生 iOS App',
    description:
      '專為行動現場設計的原生 iOS 離線法律急救箱，即使在沒有網路的車禍現場或調解室也能查閱自保步驟、試算法定金額與檢核定型化契約爭議條款。',
    highlights: [
      '支援離線查閱指南、契約條款本機快篩與存證信函草稿輸出',
      '零廣告、零追蹤器、不收集使用者個人案件輸入資料',
      '依《人民團體法》籌備期規範全面停用內購，永久免費開放',
    ],
    domain: 'apps.apple.com',
    url: 'https://apps.apple.com/tw/app/id6812210187',
    cta: '前往 App Store 查看',
  },
];

export const SUB_PORTALS = [
  {
    title: '勞動權益專題站',
    desc: '加班、資遣、職災與勞資調解',
    url: 'https://labor.choulegal.com/',
  },
  {
    title: '消費爭議專題站',
    desc: '7 日解除權、預付契約與申訴',
    url: 'https://consumer.choulegal.com/',
  },
  {
    title: '租屋權益專題站',
    desc: '113 年電費新制、押金與修繕',
    url: 'https://rental.choulegal.com/',
  },
  {
    title: '民事與財產繼承',
    desc: '應繼分、拋棄繼承與車損折舊',
    url: 'https://inheritance.choulegal.com/',
  },
  {
    title: '數位法治知識頻道',
    desc: '生活法律主題與程序白話索引',
    url: 'https://learn.choulegal.com/',
  },
];

export const FORMATION_ROADMAP = [
  {
    stage: 'STAGE 01 · 已完成',
    status: 'done',
    title: '數位法治成果全面轉型 NPO',
    detail:
      '原公共法律工具、模擬法庭、專欄與 iOS App 全面脫離商業公司，統一歸屬本協會籌備專案團隊完全非營利維運，並停用商業授權與付費內購。',
  },
  {
    stage: 'STAGE 02 · 進行中',
    status: 'active',
    title: '發起人連署、章程草案與籌備整備',
    detail:
      '彙整全國熱心法律、資訊、教育界發起人意願，擬定本協會章程草案與年度公益工作計畫，並持續免費更新公開法治工具與 AI 防詐教材。',
  },
  {
    stage: 'STAGE 03 · 規劃中',
    status: 'planned',
    title: '申請設立許可與召開成立大會',
    detail:
      '依《人民團體法》向主管機關送件申請設立許可、召開籌備會議與成立大會，依法選舉理監事並完成立案程序。',
  },
  {
    stage: 'STAGE 04 · 規劃中',
    status: 'planned',
    title: '社團法人登記與年度公開責信',
    detail:
      '取得正式社團法人登記證書後，建立公開年度工作報告、財務收支明細與法源審閱委員會制度，擴大校園與社區公益推廣。',
  },
];

export const FAQS = [
  {
    q: '「台灣數位法治與AI教育推廣協會」已經正式立案了嗎？',
    a: '尚未完成正式立案，目前正處於依法籌備階段，因此所有公開頁面、工具、專欄與文件皆誠實標註「（籌備中）」。我們在正式取得主管機關核發之社團法人立案證書前，絕不會對外宣稱為已立案法人。',
  },
  {
    q: '協會籌備期間可以捐款或贊助嗎？會開立抵稅收據嗎？',
    a: '不可以。依中華民國《人民團體法》與《公益勸募條例》，本協會於正式完成立案登記並依法取得相關許可前，不接受公眾捐款、不對外公開募款、亦無法開立任何捐款抵稅收據。現階段最歡迎的是法律專業審閱志工、教育現場試用回饋與內容勘誤協作。',
  },
  {
    q: '本協會專案團隊跟營利公司（如弘育企管資訊有限公司或周全科技）是什麼關係？',
    a: '完全獨立、沒有任何從屬或商業關係。原由發起人開發之公共法律工具（原周全法律科技）與《模擬法庭》已全面切割並轉型為本協會籌備專案團隊之完全非營利（NPO）公益成果，不為任何營利公司導流、不販售商業授權、亦不共用使用者資料。',
  },
  {
    q: '為什麼網址還保留 choulegal.com 與 court.choulegal.com？',
    a: '為避免既有的公益指南、28 篇專欄文章、學校課堂連結與 App 離線導向失效，現階段先沿用原有網域維持免費服務不中斷；待協會正式完成立案並取得 .org.tw 公益網域後，將以永久轉址（301 Redirect）平順銜接。',
  },
  {
    q: '本協會提供的法律急救箱與模擬法庭，算是律師諮詢服務嗎？',
    a: '不是。本協會專案團隊不是律師事務所，站內所有指南、試算公式、文書草稿與模擬案卷皆屬一般性公民法治教育與公開資訊整理，不構成針對特定個案之法律意見、訴訟代理或結果保證。如遇真實法律爭議或法定不變期間，請務必洽詢執業律師或財團法人法律扶助基金會（412-8518，手機加 02）。',
  },
];
