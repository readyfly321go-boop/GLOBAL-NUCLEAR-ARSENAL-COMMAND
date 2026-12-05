// 全球核武庫資料庫 - 靜態資料與雙語字典
// 1. 全向量 SVG 國旗庫（確保跨平台完美顯示）
export const FLAGS = {
  RU: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="30" height="6.67" fill="#FFFFFF"/><rect y="6.67" width="30" height="6.67" fill="#0039A6"/><rect y="13.33" width="30" height="6.67" fill="#D52B1E"/></svg>`,
  US: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="30" height="20" fill="#B22234"/><path d="M0,2.3H30M0,5.4H30M0,8.5H30M0,11.5H30M0,14.6H30M0,17.7H30" stroke="#FFFFFF" stroke-width="1.5"/><rect width="13" height="10.8" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="3" cy="2.5" r="0.7"/><circle cx="6.5" cy="2.5" r="0.7"/><circle cx="10" cy="2.5" r="0.7"/><circle cx="4.8" cy="5.4" r="0.7"/><circle cx="8.2" cy="5.4" r="0.7"/><circle cx="3" cy="8.2" r="0.7"/><circle cx="6.5" cy="8.2" r="0.7"/><circle cx="10" cy="8.2" r="0.7"/></g></svg>`,
  CN: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="30" height="20" fill="#DE2910"/><polygon points="5,2 6.1,5.4 3.2,3.3 6.8,3.3 3.9,5.4" fill="#FFDE00"/><circle cx="9.5" cy="2" r="0.6" fill="#FFDE00"/><circle cx="11" cy="4" r="0.6" fill="#FFDE00"/><circle cx="11" cy="6.5" r="0.6" fill="#FFDE00"/><circle cx="9.5" cy="8.5" r="0.6" fill="#FFDE00"/></svg>`,
  FR: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="10" height="20" fill="#002395"/><rect x="10" width="10" height="20" fill="#FFFFFF"/><rect x="20" width="10" height="20" fill="#ED2939"/></svg>`,
  UK: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="30" height="20" fill="#012169"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" stroke-width="3.5"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" stroke-width="2"/><path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" stroke-width="5.5"/><path d="M15,0 V20 M0,10 H30" stroke="#C8102E" stroke-width="3.3"/></svg>`,
  IN: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="30" height="6.67" fill="#FF9933"/><rect y="6.67" width="30" height="6.67" fill="#FFFFFF"/><rect y="13.33" width="30" height="6.67" fill="#138808"/><circle cx="15" cy="10" r="2.5" fill="none" stroke="#000080" stroke-width="0.8"/><circle cx="15" cy="10" r="0.6" fill="#000080"/></svg>`,
  PK: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="30" height="20" fill="#01411C"/><rect width="7.5" height="20" fill="#FFFFFF"/><circle cx="19" cy="10" r="5" fill="#FFFFFF"/><circle cx="20.5" cy="8.8" r="4.2" fill="#01411C"/><polygon points="21,6.5 21.6,8.2 23.3,8.2 21.9,9.2 22.4,10.8 21,9.8 19.6,10.8 20.1,9.2 18.7,8.2 20.4,8.2" fill="#FFFFFF"/></svg>`,
  IL: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="30" height="20" fill="#FFFFFF"/><rect y="2.2" width="30" height="2.6" fill="#0038B8"/><rect y="15.2" width="30" height="2.6" fill="#0038B8"/><polygon points="15,6.2 18.2,11.8 11.8,11.8" fill="none" stroke="#0038B8" stroke-width="1.1"/><polygon points="15,13.8 18.2,8.2 11.8,8.2" fill="none" stroke="#0038B8" stroke-width="1.1"/></svg>`,
  KP: `<svg viewBox="0 0 30 20" class="w-full h-full object-cover"><rect width="30" height="20" fill="#024FA2"/><rect y="3.5" width="30" height="13" fill="#FFFFFF"/><rect y="4.3" width="30" height="11.4" fill="#ED1C27"/><circle cx="10.5" cy="10" r="3.8" fill="#FFFFFF"/><polygon points="10.5,6.5 11.4,9.2 14.2,9.2 11.9,10.8 12.8,13.5 10.5,11.8 8.2,13.5 9.1,10.8 6.8,9.2 9.6,9.2" fill="#ED1C27"/></svg>`
};

// 2. 對應你製作的 8 款 3D 戰術模型圖片路徑 (assets/ 資料夾)
export const WEAPON_ASSETS = {
  icbm: { src: 'assets/icbm-thumb.webp', fullSrc: 'assets/icbm.jpg', label: 'ICBM 洲際飛彈' },
  slbm: { src: 'assets/slbm-thumb.webp', fullSrc: 'assets/slbm.jpg', label: 'SLBM 潛射飛彈' },
  stealth_bomber: { src: 'assets/stealth_bomber-thumb.webp', fullSrc: 'assets/stealth_bomber.jpg', label: '隱形戰略轟炸機' },
  supersonic_bomber: { src: 'assets/supersonic_bomber-thumb.webp', fullSrc: 'assets/supersonic_bomber.jpg', label: '超音速轟炸機' },
  alcm: { src: 'assets/alcm-thumb.webp', fullSrc: 'assets/alcm.jpg', label: '核巡弋飛彈' },
  gravity_bomb: { src: 'assets/gravity_bomb-thumb.webp', fullSrc: 'assets/gravity_bomb.jpg', label: '戰術重力核彈' },
  mirv: { src: 'assets/mirv-thumb.webp', fullSrc: 'assets/mirv.jpg', label: 'MIRV 多彈頭載具' },
  uuv: { src: 'assets/uuv-thumb.webp', fullSrc: 'assets/uuv.jpg', label: '核動力無人潛航器' }
};

// 3. 全球 9 大擁核國完整資料庫（已精準配對 8 款 3D 圖片）
export const NUCLEAR_DATA = [
  {
    id: 'RU',
    name: '俄羅斯',
    en: 'RUSSIAN FEDERATION',
    stockpile: '~4,400',
    total: '~5,420',
    deployed: '~1,796',
    triadStatus: '完整核三位一體',
    triad: [
      { domain: '陸基 (ICBM)', active: true, desc: '324 具洲際飛彈發射器（亞爾斯、白楊-M、沃耶沃達；薩爾馬特尚未形成戰力）' },
      { domain: '海基 (SSBN)', active: true, desc: '約 13 艘戰略核潛艦（北風之神級、德爾塔 IV 級）' },
      { domain: '空基 (BOMBER)', active: true, desc: 'Tu-160 白天鵝與 Tu-95MS 戰略轟炸機隊' }
    ],
    summary: '擁有全球最大規模核武庫，並保留約 1,800 枚非戰略（戰術）核彈頭。近年積極換裝「亞爾斯」機動飛彈與「北風之神」核潛艦；「薩爾馬特」重型飛彈與「波塞冬」核魚雷仍在研發測試階段。',
    weapons: [
      { name: 'RS-28 薩爾馬特 (Sarmat)', category: 'icbm', asset: 'mirv', yieldText: '500 – 800 kt (×10 MIRV，設計值)', yieldKt: 750, range: '18,000 km', platform: '陸基重型井射洲際飛彈（研發嚴重延宕、試射多次失敗，尚未列入現役）' },
      { name: 'RS-24 亞爾斯 (Yars)', category: 'icbm', asset: 'icbm', yieldText: '250 kt (1–3 枚 MIRV)', yieldKt: 250, range: '11,000 km', platform: '陸基公路機動 / 井射主力洲際彈道飛彈' },
      { name: 'RSM-56 布拉瓦 (Bulava)', category: 'slbm', asset: 'slbm', yieldText: '150 kt (4–6 枚 MIRV)', yieldKt: 150, range: '9,300 km', platform: '北風之神級戰略核潛艦潛射彈道飛彈' },
      { name: 'Kh-102 空射隱形巡弋飛彈', category: 'bomber', asset: 'supersonic_bomber', yieldText: '250 kt (可調當量)', yieldKt: 250, range: '4,500 km', platform: 'Tu-160 白天鵝 / Tu-95MS 戰略轟炸機掛載' },
      { name: '波塞冬 (Poseidon) 核魚雷', category: 'slbm', asset: 'uuv', yieldText: '2,000 kt (2 Mt 級)', yieldKt: 2000, range: '10,000 km', platform: '核動力無人潛航器（2025 年宣稱試射；專用載艦「哈巴羅夫斯克號」尚未服役）' }
    ]
  },
  {
    id: 'US',
    name: '美國',
    en: 'UNITED STATES OF AMERICA',
    stockpile: '~3,700',
    total: '~5,042',
    deployed: '~1,770',
    triadStatus: '完整核三位一體',
    triad: [
      { domain: '陸基 (ICBM)', active: true, desc: '400 座地下發射井（義勇兵三型 Minuteman III）' },
      { domain: '海基 (SSBN)', active: true, desc: '14 艘俄亥俄級戰略核潛艦（配備三叉戟 II D5）' },
      { domain: '空基 (BOMBER)', active: true, desc: 'B-2A 幽靈隱形轟炸機、B-52H 與北約戰術核共享機隊' }
    ],
    summary: '核武庫高度標準化與現代化，約 55%（約 970 枚）的已部署彈頭配置於隱蔽性極高的俄亥俄級核潛艦上。另有約 100–120 枚 B61-12 戰術核彈部署於歐洲 6–7 座空軍基地（5–6 個北約國家）。',
    weapons: [
      { name: 'W88 潛射熱核彈頭', category: 'slbm', asset: 'mirv', yieldText: '455 – 475 kt', yieldKt: 475, range: '12,000 km', platform: '俄亥俄級核潛艦 / 三叉戟 II D5 飛彈（主力高當量彈頭）' },
      { name: 'W76-1 / W76-2 潛射彈頭', category: 'slbm', asset: 'slbm', yieldText: '90 kt / 8 kt (低當量)', yieldKt: 90, range: '12,000 km', platform: '三叉戟 II D5 飛彈（W76-1 約 1,500 枚為美軍數量最多）' },
      { name: 'W78 / W87 陸基洲際彈頭', category: 'icbm', asset: 'icbm', yieldText: '300 – 350 kt', yieldKt: 335, range: '13,000 km', platform: 'LGM-30G 義勇兵三型 (Minuteman III) 地下井射飛彈' },
      { name: 'B61-12 精準導引核炸彈', category: 'bomber', asset: 'gravity_bomb', yieldText: '0.3 – 50 kt (可調)', yieldKt: 50, range: '戰機投擲', platform: 'B-2A 隱形轟炸機、F-35A、F-15E 掛載之最新導引重力核彈' },
      { name: 'B83-1 大型戰略重力核彈', category: 'bomber', asset: 'stealth_bomber', yieldText: '1,200 kt (1.2 Mt)', yieldKt: 1200, range: '轟炸機投擲', platform: 'B-2A 掛載；SIPRI 認為已退出現役、除役中（新型 B61-13 高當量炸彈已開始生產）' }
    ]
  },
  {
    id: 'CN',
    name: '中國',
    en: "PEOPLE'S REPUBLIC OF CHINA",
    stockpile: '~620',
    total: '~620',
    deployed: '~34',
    triadStatus: '完整核三位一體',
    triad: [
      { domain: '陸基 (ICBM)', active: true, desc: 'DF-41、DF-31AG 機動發射車與北部新建三大發射井區（約 320 座 DF-31B 井）' },
      { domain: '海基 (SSBN)', active: true, desc: '6 艘 094 型（晉級）核潛艦配備巨浪-3 飛彈' },
      { domain: '空基 (BOMBER)', active: true, desc: '轟-6N (H-6N) 戰略轟炸機掛載空射彈道飛彈' }
    ],
    summary: '奉行「不首先使用核武」政策，目前正處於核武庫快速現代化與擴張階段。平時多數彈頭與飛彈分離儲存，但部分新型陸基與海基單位已進入戰備值班。',
    weapons: [
      { name: 'DF-5A / DF-5B 洲際飛彈', category: 'icbm', asset: 'icbm', yieldText: '當量不公開（舊型為百萬噸級）', yieldKt: 4000, range: '13,000 km', platform: '井射液體洲際飛彈（DF-5B 具 MIRV，最多約 5 枚；當量為推估）' },
      { name: 'DF-41 東風-41 洲際飛彈', category: 'icbm', asset: 'mirv', yieldText: '當量不公開（推估數百 kt，最多約 3 枚 MIRV）', yieldKt: 250, range: '14,000 km', platform: '公路機動 / 井射固體燃料飛彈（具備分導多彈頭能力）' },
      { name: 'JL-3 巨浪-3 潛射洲際飛彈', category: 'slbm', asset: 'slbm', yieldText: '150 – 300 kt (MIRV)', yieldKt: 200, range: '10,000+ km', platform: '094 型核動力彈道飛彈潛艦（可自近海覆蓋北美目標）' },
      { name: '轟-6N 空射核彈道飛彈', category: 'bomber', asset: 'stealth_bomber', yieldText: '200 – 300 kt (推估)', yieldKt: 250, range: '3,000+ km', platform: '轟-6N 轟炸機機腹半埋式掛載（補齊空基三位一體拼圖）' }
    ]
  },
  {
    id: 'FR',
    name: '法國',
    en: 'FRENCH REPUBLIC',
    stockpile: '~290',
    total: '~370',
    deployed: '~280',
    triadStatus: '海空雙位一體',
    triad: [
      { domain: '陸基 (ICBM)', active: false, desc: '已於 1996 年主動全面裁撤所有陸基核飛彈' },
      { domain: '海基 (SSBN)', active: true, desc: '4 艘凱旋級戰略核潛艦（永遠保持至少 1 艘在深海巡弋）' },
      { domain: '空基 (BOMBER)', active: true, desc: '陣風戰機（含戴高樂號航母艦載機）掛載核巡弋飛彈' }
    ],
    summary: '歐盟唯一擁核國，具備完全獨立的核武研發與生產體系。維持「嚴格足夠」原則，依靠高度隱蔽的凱旋級核潛艦與陣風戰機形成海空雙重威懾。2026 年 3 月宣布將增加彈頭並不再公布數量，並與英國簽署《諾斯伍德宣言》協調核威懾。',
    weapons: [
      { name: 'TNO 海洋核彈頭 (M51 飛彈)', category: 'slbm', asset: 'slbm', yieldText: '100 – 150 kt (×6 MIRV)', yieldKt: 150, range: '9,000+ km', platform: '凱旋級戰略核潛艦 / M51.2 與 M51.3 潛射洲際飛彈' },
      { name: 'TNA 空射核彈頭 (ASMP-A)', category: 'bomber', asset: 'alcm', yieldText: '≤300 kt（實際當量不明）', yieldKt: 300, range: '約 500–600 km', platform: '陣風戰鬥機 (Rafale) 掛載之超音速衝壓核巡弋飛彈' }
    ]
  },
  {
    id: 'UK',
    name: '英國',
    en: 'UNITED KINGDOM',
    stockpile: '~225',
    total: '~225',
    deployed: '~120',
    triadStatus: '單一海基威懾',
    triad: [
      { domain: '陸基 (ICBM)', active: false, desc: '無陸基核飛彈部隊' },
      { domain: '海基 (SSBN)', active: true, desc: '4 艘先鋒級核潛艦（全年 365 天不間斷海底威懾巡邏）' },
      { domain: '空基 (BOMBER)', active: false, desc: '已於 1998 年退役所有空投核炸彈（2025 年宣布購買 12 架 F-35A，預計 2030 年代初重返北約核分享任務）' }
    ],
    summary: '全球唯一將 100% 核威懾力量集中於潛艦部隊的國家（連續海上威懾 CASD）。雖向美國租借三叉戟飛彈載具，但核彈頭完全由英國自主設計製造與控制。英國已不再公布彈頭數量，上限提高至 260 枚。',
    weapons: [
      { name: 'Holbrook 潛射熱核彈頭', category: 'slbm', asset: 'slbm', yieldText: '100 kt（或有較低當量選項）', yieldKt: 100, range: '12,000 km', platform: '先鋒級 (Vanguard-class) 核潛艦 / 三叉戟 II D5 飛彈' }
    ]
  },
  {
    id: 'IN',
    name: '印度',
    en: 'REPUBLIC OF INDIA',
    stockpile: '~190',
    total: '~190',
    deployed: '~12',
    triadStatus: '初具核三位一體',
    triad: [
      { domain: '陸基 (ICBM)', active: true, desc: '烈火系列 (Agni-I 至 Agni-V) 機動彈道飛彈' },
      { domain: '海基 (SSBN)', active: true, desc: '3 艘殲敵者級 (Arihant-class) 核動力彈道飛彈潛艦（Arihant、Arighaat、Aridhaman）' },
      { domain: '空基 (BOMBER)', active: true, desc: '美洲虎與幻象 2000H 戰機投擲核重力炸彈' }
    ],
    summary: '奉行「不首先使用核武」政策，傳統威懾重心針對巴基斯坦，但近年「烈火-5」中遠程飛彈與「殲敵者級」核潛艦服役後，已將戰略威懾範圍擴大至中國全境。',
    weapons: [
      { name: '烈火-5 (Agni-V) 中遠程彈道飛彈', category: 'icbm', asset: 'mirv', yieldText: '20 – 40 kt (測試 MIRV)', yieldKt: 40, range: '5,000+ km', platform: '筒裝公路機動中遠程飛彈（SIPRI 歸類為 IRBM，具 MIRV 能力，射程覆蓋中國全境）' },
      { name: 'K-15 / K-4 潛射彈道飛彈', category: 'slbm', asset: 'slbm', yieldText: '12 – 40 kt (推估)', yieldKt: 30, range: '750 / 3,500 km', platform: '殲敵者級 (INS Arihant) 核動力彈道飛彈潛艦' },
      { name: '空投戰術核重力炸彈', category: 'bomber', asset: 'gravity_bomb', yieldText: '12 – 40 kt', yieldKt: 25, range: '戰機投擲', platform: '美洲虎、幻象 2000H 戰鬥轟炸機掛載' }
    ]
  },
  {
    id: 'PK',
    name: '巴基斯坦',
    en: 'ISLAMIC REPUBLIC OF PAKISTAN',
    stockpile: '~170',
    total: '~170',
    deployed: '0 (分離儲存)',
    triadStatus: '陸空為主 / 海基測試',
    triad: [
      { domain: '陸基 (ICBM)', active: true, desc: '沙欣 (Shaheen)、高里與納斯爾戰術核飛彈' },
      { domain: '海基 (SSBN)', active: false, desc: '無核潛艦，但已在柴電潛艦測試巴布爾-3 潛射核巡弋飛彈' },
      { domain: '空基 (BOMBER)', active: true, desc: '以幻象 III/V 戰機為主（JF-17 與 Raad 空射巡弋飛彈的核任務屬推估）' }
    ],
    summary: '為抗衡印度常規軍力優勢，採取「全譜系威懾」與「不排除率先使用」策略，特別發展射程僅 70 公里的低當量戰術核飛彈以阻止印軍裝甲部隊推進。',
    weapons: [
      { name: '沙欣-3 / 阿巴比爾中程飛彈', category: 'icbm', asset: 'mirv', yieldText: '10 – 40 kt (MIRV)', yieldKt: 35, range: '2,750 km', platform: '公路機動中程彈道飛彈（覆蓋印度全境；Shaheen-III 尚未部署、Ababeel 尚未服役）' },
      { name: '納斯爾 (Nasr) 戰術核飛彈', category: 'icbm', asset: 'icbm', yieldText: '0.5 – 5 kt (極低當量)', yieldKt: 5, range: '70 km', platform: '多管機動發射車（專為戰場反裝甲作戰設計）' },
      { name: 'Raad / 巴布爾-3 核巡弋飛彈', category: 'bomber', asset: 'alcm', yieldText: '10 – 35 kt', yieldKt: 20, range: '450 – 600 km', platform: 'JF-17 戰機空射（推估）；巴布爾-3 潛射型預計 2027 年前後' }
    ]
  },
  {
    id: 'IL',
    name: '以色列',
    en: 'STATE OF ISRAEL',
    stockpile: '~90',
    total: '~90',
    deployed: '0 (核模糊政策)',
    triadStatus: '推估具備三位一體',
    triad: [
      { domain: '陸基 (ICBM)', active: true, desc: '傑里科-2 與傑里科-3 遠程/洲際彈道飛彈（洞庫部署）' },
      { domain: '海基 (SSBN)', active: true, desc: '德製海豚級柴電潛艦配備大力水手潛射核巡弋飛彈' },
      { domain: '空基 (BOMBER)', active: true, desc: 'F-15I 與 F-16I 戰鬥轟炸機投擲核重力炸彈' }
    ],
    summary: '官方長期奉行「既不承認也不否認」的核模糊政策。國際情報界普遍認定其擁有約 90 枚精密熱核彈頭，並透過海豚級潛艦確保中東地區的二次核打擊能力。',
    weapons: [
      { name: '傑里科-3 (Jericho III) 洲際飛彈', category: 'icbm', asset: 'icbm', yieldText: '100 – 400 kt (推估)', yieldKt: 250, range: '4,800 – 6,500 km', platform: '地下洞庫機動發射車（三級固體燃料彈道飛彈）' },
      { name: '大力水手 (Popeye Turbo) 潛射飛彈', category: 'slbm', asset: 'alcm', yieldText: '200 kt (推估)', yieldKt: 200, range: '1,500 km', platform: '海豚級 (Dolphin-class) 柴電潛艦 650mm 魚雷管發射' },
      { name: '戰術空投核重力炸彈', category: 'bomber', asset: 'gravity_bomb', yieldText: '10 – 100 kt (可調)', yieldKt: 50, range: '戰機投擲', platform: 'F-15I 雷霆式 / F-16I 風暴式戰鬥轟炸機掛載' }
    ]
  },
  {
    id: 'KP',
    name: '北韓',
    en: 'DEMOCRATIC PEOPLE’S REPUBLIC OF KOREA',
    stockpile: '~60',
    total: '~60（裂變材料或可造 ≥90 枚）',
    deployed: '0 (平時分離儲存)',
    triadStatus: '陸基為主 / 海基追趕',
    triad: [
      { domain: '陸基 (ICBM)', active: true, desc: '火星-15、火星-17、火星-18/19 洲際彈道飛彈' },
      { domain: '海基 (SSBN)', active: false, desc: '新浦級與金君玉英雄號潛艦測試北極星潛射飛彈（驗證中）' },
      { domain: '空基 (BOMBER)', active: false, desc: '無現代化戰略轟炸機，不具備空基投射能力' }
    ],
    summary: '唯一退出《不擴散核武器條約》並持續試射的國家。近年公開標準化小型彈頭「火山-31」，朝向多彈種通用化與洲際打擊能力快速推進。',
    weapons: [
      { name: '火星-18 / 火星-19 洲際飛彈', category: 'icbm', asset: 'icbm', yieldText: '不明（多為低當量裂變彈頭，少數為熱核）', yieldKt: 200, range: '15,000 km', platform: '固體燃料重型機動發射車（射程理論可覆蓋美國本土；尚無公開證據顯示已有可由洲際飛彈投射的實用彈頭）' },
      { name: '火山-31 (Hwasan-31) 戰術核彈頭', category: 'icbm', asset: 'gravity_bomb', yieldText: '10 – 20 kt', yieldKt: 15, range: '350 – 800 km', platform: '標準化小型彈頭，通用於 KN-23 短程飛彈與巡弋飛彈' },
      { name: '北極星潛射飛彈 / 海嘯核魚雷', category: 'slbm', asset: 'uuv', yieldText: '10 – 20 kt (推估)', yieldKt: 15, range: '近海至中程', platform: '金君玉英雄號戰術核攻擊潛艦與「海嘯」無人潛航器' }
    ]
  }
];

export const SIM_PRESETS = [
  { g: '歷史基準', label: '廣島「小男孩」(15 kt)', kt: 15 },
  { g: '歷史基準', label: '長崎「胖子」(約 21 kt)', kt: 21 },
  { g: '歷史基準', label: '蘇聯「沙皇炸彈」實測 (50 Mt)', kt: 50000 },
  { g: '各國彈頭', label: '巴基斯坦：納斯爾戰術核飛彈（推估 5 kt）', kt: 5 },
  { g: '各國彈頭', label: '北韓：火山-31 戰術核彈頭（推估 15 kt）', kt: 15 },
  { g: '各國彈頭', label: '印度：烈火-5 彈頭 (40 kt)', kt: 40 },
  { g: '各國彈頭', label: '美國：B61-12 精準導引核炸彈 (50 kt)', kt: 50 },
  { g: '各國彈頭', label: '英國：Holbrook 潛射彈頭 (100 kt)', kt: 100 },
  { g: '各國彈頭', label: '法國：TNO 海洋潛射彈頭 (150 kt)', kt: 150 },
  { g: '各國彈頭', label: '北韓：火星-18 彈頭（推估 200 kt，實用性未證實）', kt: 200 },
  { g: '各國彈頭', label: '中國：DF-41 單枚彈頭（推估 250 kt）', kt: 250 },
  { g: '各國彈頭', label: '美國：W88 潛射主力熱核彈頭 (475 kt)', kt: 475 },
  { g: '各國彈頭', label: '俄羅斯：RS-28 薩爾馬特單枚彈頭（設計值 750 kt，研發中）', kt: 750 },
  { g: '各國彈頭', label: '美國：B83-1 戰略重力核炸彈 (1.2 Mt，除役中)', kt: 1200 },
  { g: '各國彈頭', label: '俄羅斯：波塞冬核動力魚雷（宣稱 2.0 Mt，研發中）', kt: 2000 },
  { g: '各國彈頭', label: '中國：DF-5 系列（推估 4.0 Mt）', kt: 4000 }
];
// 效應半徑（km），Y 為 kt；由外到內排列。係數依公開 NUKEMAP 輸出（100 kt、3.8 Mt 最佳爆高空爆）校正
export const FX = [
  { k: 'p1', n: '1 psi 玻璃破碎', d: '窗戶破裂、輕微傷害，範圍最廣。', f: y => 1.98 * Math.cbrt(y), sw: 1.2, da: '1.5 3', fo: 0.05 },
  { k: 'th', n: '三度灼傷', d: '暴露皮膚嚴重燒傷，受能見度與天候影響大。', f: y => 0.559 * Math.pow(y, 0.447), sw: 1.5, da: '5 3', fo: 0.07 },
  { k: 'p5', n: '5 psi 建築倒塌', d: '多數住宅倒塌，常用作中度破壞基準。', f: y => 0.70 * Math.cbrt(y), sw: 1.6, da: '', fo: 0.12 },
  { k: 'p20', n: '20 psi 重度摧毀', d: '堅固混凝土建築嚴重損毀或倒塌。', f: y => 0.282 * Math.cbrt(y), sw: 2.2, da: '', fo: 0.2 },
  { k: 'fire', n: '火球', d: '火球範圍內一切物質瞬間氣化。', f: y => 0.0602 * Math.pow(y, 0.4), sw: 1.5, da: '', fo: 0.45 }
];
// 地爆概估係數（相對最佳爆高空爆）：衝擊波半徑縮小、熱輻射受地形遮蔽；火球視為相同。僅為概估
export const BURST_MOD = { air: { p1: 1, th: 1, p5: 1, p20: 1, fire: 1 }, gnd: { p1: 0.85, th: 0.7, p5: 0.75, p20: 0.65, fire: 1 } };
export const SIM_COL = { a: '#3FD8EA', b: '#FF7A2B' };

export const SITE_VERSION = 'v1.2.0';
export const SITE_UPDATED = '2026-11-28';
export const SPONSOR_AD_URL = 'https://uplcm.com/4/12128613';

// 武器補充欄位：類型 / 狀態 / 可信度
export const ST = { ok: ['現役', 'text-[#3FD8EA] border-[#3FD8EA]/40'], dev: ['研發／測試中', 'text-[#F2A154] border-[#F2A154]/50'], ret: ['除役中', 'text-[#93A3AF] border-[#475569]'] };
export const META = [['RS-28','洲際彈道飛彈','dev','est'],['RS-24','洲際彈道飛彈','ok','off'],['RSM-56','潛射彈道飛彈','ok','off'],['Kh-102','空射巡弋飛彈','ok','est'],['波塞冬','核動力無人潛航器（魚雷）','dev','est'],['W88','彈頭（三叉戟 II）','ok','off'],['W76','彈頭（三叉戟 II）','ok','off'],['W78','彈頭（義勇兵 III）','ok','off'],['B61-12','重力炸彈','ok','off'],['B83','重力炸彈','ret','off'],['DF-5','洲際彈道飛彈','ok','est'],['DF-41','洲際彈道飛彈','ok','est'],['JL-3','潛射彈道飛彈','ok','est'],['轟-6N','空射彈道飛彈','ok','est'],['TNO','彈頭（M51 飛彈）','ok','off'],['TNA','彈頭（空射巡弋飛彈）','ok','est'],['Holbrook','彈頭（三叉戟 II）','ok','off'],['烈火-5','中遠程彈道飛彈','ok','est'],['K-15','潛射彈道飛彈','ok','est'],['空投戰術','重力炸彈','ok','est'],['沙欣-3','中程彈道飛彈','dev','est'],['納斯爾','短程戰術飛彈','ok','est'],['Raad','空射／潛射巡弋飛彈','ok','est'],['傑里科-3','中遠程彈道飛彈','ok','est'],['大力水手','潛射巡弋飛彈','ok','est'],['戰術空投','重力炸彈','ok','est'],['火星-18','洲際彈道飛彈','ok','est'],['火山-31','彈頭（短程飛彈用）','ok','est'],['北極星','潛射飛彈／核魚雷','dev','est']];
NUCLEAR_DATA.forEach(c => c.weapons.forEach(w => { const m = META.find(x => w.name.startsWith(x[0])); if (m) { w.type = m[1]; w.status = m[2]; w.conf = m[3]; } }));
// 各國：首次核試 / NPT 地位 / 核使用政策
export const CMETA = { RU:[1949,'NPT 承認核武國','未宣示 NFU'], US:[1945,'NPT 承認核武國','未宣示 NFU'], CN:[1964,'NPT 承認核武國','宣示 NFU'], FR:[1960,'NPT 承認核武國','未宣示 NFU'], UK:[1952,'NPT 承認核武國','未宣示 NFU'], IN:[1974,'未加入 NPT','宣示 NFU（附條件）'], PK:[1998,'未加入 NPT','不排除率先使用'], IL:['無公開核試','未加入 NPT','核模糊政策'], KP:[2006,'2003 年宣布退出 NPT','未宣示 NFU'] };
// 庫存數字：[軍事庫存, 已部署, 總庫存]（SIPRI 2026）
export const NUM = { RU:[4400,1796,5420], US:[3700,1770,5042], CN:[620,34,620], FR:[290,280,370], UK:[225,120,225], IN:[190,12,190], PK:[170,0,170], IL:[90,0,90], KP:[60,0,60] };

export const EN = {
"全球核武庫資料庫｜九個擁核國家庫存、載具與當量對比（SIPRI 2026）":"Global Nuclear Arsenal Database | Stockpiles, Delivery Systems and Yields of the Nine Nuclear States (SIPRI 2026)",
"依 SIPRI Yearbook 2026（2026 年 1 月估計）整理九個擁核國家的核彈頭庫存、核三位一體與載具，並提供當量與效應半徑對比模擬器。":"Warhead stockpiles, nuclear triads and delivery systems of the nine nuclear-armed states based on SIPRI Yearbook 2026 (January 2026 estimates), with a yield and effects-radius comparison simulator.",
"全球核武庫資料庫（SIPRI 2026）":"Global Nuclear Arsenal Database (SIPRI 2026)",
"九個擁核國家庫存、載具圖鑑與當量對比模擬器；數據為公開估計值。":"Stockpiles and delivery-system catalog for nine nuclear states, plus a yield comparison simulator. Figures are public estimates.",
"數據截至":"Data as of",
"全球擁核國家戰略威懾資料庫與當量對比模擬（公開估計值，僅供教育參考）":"Strategic deterrence database of nuclear-armed states with yield comparison simulation (public estimates, for educational reference only)",
"擁核國家數":"Nuclear states","軍事庫存（可用）":"Military stockpile (usable)","彈頭":"warheads",
"全球總庫存(含退役)":"Global total (incl. retired)","總庫存(含退役)":"Total (incl. retired)","戰備已部署":"Deployed (operational)",
"美俄 New START 條約已於 2026 年 2 月到期，目前沒有雙邊限制，也不再有官方公布的部署數據；以下皆為研究機構估計值，不確定性高。":"The US–Russia New START treaty expired in February 2026. There are no bilateral limits now and no more official deployment figures; everything below is a research-institute estimate with high uncertainty.",
"名詞說明：軍事庫存、已部署、退役有何不同？":"Terms: how do military stockpile, deployed and retired differ?",
"已部署：":"Deployed:","已裝在飛彈上或位於作戰基地的彈頭。":"Warheads mounted on missiles or located at operational bases.",
"軍事庫存：":"Military stockpile:","已部署＋集中儲存、稍作準備即可使用的彈頭。":"Deployed warheads plus those in central storage that can be readied quickly.",
"總庫存：":"Total stockpile:","軍事庫存＋已退役但尚未拆解的彈頭。":"Military stockpile plus retired warheads not yet dismantled.",
"單枚飛彈載多枚可分別瞄準的彈頭。":"A single missile carrying several independently targetable warheads.",
"kt／Mt：":"kt / Mt: ","千噸／百萬噸 TNT 當量。":"Kilotons / megatons of TNT equivalent.",
"全球總庫存佔比分析":"Share of global total stockpile","美俄兩國合計佔全球總核武庫約":"The US and Russia together hold about",
"點選擁核國家檢視情報":"Select a nuclear state to view its profile",
"數據來源：SIPRI Yearbook 2026（2026 年 1 月估計）":"Source: SIPRI Yearbook 2026 (January 2026 estimates)",
"核三位一體投射能力":"Delivery capability","完整具備":"Complete","戰略態勢摘要":"Strategic posture summary",
"現役主力核彈頭與投射載具圖鑑":"Active warheads and delivery systems catalog",
"點擊下方載具分類篩選器，或直接將型號代入底部「威力模擬器」":"Filter by delivery type below, or load a model straight into the yield simulator at the bottom",
"全部載具":"All systems","陸基飛彈":"Land-based","潛艦水下":"Submarine","空基投射":"Air-delivered",
"核爆當量與效應半徑對比模擬器":"Nuclear Yield & Effects Radius Comparison Simulator",
"選兩枚彈頭或拖曳自訂當量，對比火球、衝擊波與熱輻射的影響範圍（基準：廣島 15 kt；最佳爆高空爆）":"Pick two warheads or drag a custom yield to compare fireball, blast-wave and thermal-radiation ranges (baseline: Hiroshima 15 kt; optimal-height air burst)",
"⇄ 對調 A／B":"⇄ Swap A / B","🔗 複製分享連結":"🔗 Copy share link","↺ 重設":"↺ Reset","顯示圖層":"Layers","3D 立體":"3D view","2D 雷達":"2D radar",
"核爆效應半徑 3D 立體對比圖，可拖曳旋轉、滾輪縮放、方向鍵調整視角":"3D comparison of nuclear effect radii; drag to rotate, scroll to zoom, arrow keys to adjust the view",
"拖曳旋轉・滾輪縮放・雙擊重設視角｜地面圓盤＝效應半徑，半球＝火球與 20 psi 範圍（示意）":"Drag to rotate · scroll to zoom · double-click to reset | Ground discs = effect radii, hemispheres = fireball and 20 psi range (illustrative)",
"兩枚核彈頭效應半徑的同心圓對比圖":"Concentric-circle comparison of two warheads’ effect radii",
"● 彈頭 A":"● Warhead A","● 彈頭 B":"● Warhead B","┄ 廣島 5 psi 基準圈":"┄ Hiroshima 5 psi reference ring",
"⚠ 簡化模型：半徑依公開的 NUKEMAP 輸出校正並以立方根（衝擊波）與 0.447 次方（熱輻射）縮放，預設為最佳爆高空爆（可切換地爆概估）、晴天、平坦地形，僅為概估；實際效應受爆高、天候、地形與建物影響。半徑只呈現部分物理效應，輻射落塵、長期健康與環境影響遠超這些範圍。本工具刻意不提供城市標定或傷亡估算。":"⚠ Simplified model: radii are calibrated to public NUKEMAP output and scaled by the cube root (blast) and the 0.447 power (thermal radiation). It assumes an optimal-height air burst by default (surface burst can be toggled as a rough estimate), clear weather and flat terrain, so treat it as an approximation; real effects depend on burst height, weather, terrain and buildings. The radii show only some physical effects; fallout, long-term health and environmental impacts reach far beyond them. This tool deliberately offers no city targeting or casualty estimates.",
"AD 贊助":"AD Sponsored","喜歡這個模擬器？點擊精選推薦，支持網站免費營運":"Like this simulator? Check out our picks and help keep the site free",
"前往看看 ↗":"Visit ↗","前往看看":"Visit","推薦資源":"Recommended","國際安全與熱門精選內容推薦":"Featured picks on international security and trending topics",
"本站由獨立開發者免費維護，點擊右側探索精選合作夥伴內容以支持網站持續營運。":"This site is maintained for free by an independent developer. Explore our partners’ picks on the right to help support it.",
"立即前往探索 ↗":"Explore now ↗","全球核武庫資料庫 ｜ 版權所有":"Global Nuclear Arsenal Database | All rights reserved",
"數據來源：":"Source: ","（第 8 章 World nuclear forces，2026 年 1 月估計）。各國核武數量與當量多為研究機構依公開資訊推估，存在相當不確定性，僅供教育與研究參考。載具圖片為示意圖，非實物照片。":" (Chapter 8, World nuclear forces, January 2026 estimates). Warhead counts and yields are mostly research-institute estimates from public information and carry considerable uncertainty; for educational and research reference only. Vehicle images are illustrations, not photographs.",
"🔥 點擊查看熱門精選推薦｜支持全球核武庫資料庫免費營運":"🔥 See trending picks | Support the free Global Nuclear Arsenal Database","關閉廣告橫幅":"Close ad banner",
"網站版本":"Site version","｜網站更新":" | Updated","網站更新日期：":"Last updated: ","　｜　網站更新日期":" | Last updated","　｜　數據基準 SIPRI 2026（2026.01）":" | Data baseline: SIPRI 2026 (2026.01)","數據視覺化工作室":"Data Visualization Studio","技術支援與授權聯繫：":"Technical support & licensing: ","網站到訪人次：":"Site visits: ",
"ICBM 洲際飛彈":"ICBM","SLBM 潛射飛彈":"SLBM","隱形戰略轟炸機":"Stealth strategic bomber","超音速轟炸機":"Supersonic bomber","核巡弋飛彈":"Nuclear cruise missile","戰術重力核彈":"Tactical gravity bomb","MIRV 多彈頭載具":"MIRV multi-warhead vehicle","核動力無人潛航器（魚雷）":"Nuclear-powered UUV (torpedo)","核動力無人潛航器":"Nuclear-powered UUV",
"俄羅斯":"Russia","美國":"United States","中國":"China","法國":"France","英國":"United Kingdom","印度":"India","巴基斯坦":"Pakistan","以色列":"Israel","北韓":"North Korea","印度/巴基斯坦/以色列/北韓":"India/Pakistan/Israel/North Korea",
"完整核三位一體":"Full nuclear triad","海空雙位一體":"Sea & air dyad","單一海基威懾":"Sea-based only","初具核三位一體":"Emerging triad","陸空為主 / 海基測試":"Land & air; sea-based testing","推估具備三位一體":"Estimated triad","陸基為主 / 海基追趕":"Mainly land-based; sea leg catching up",
"陸基 (ICBM)":"Land (ICBM)","海基 (SSBN)":"Sea (SSBN)","空基 (BOMBER)":"Air (BOMBER)","具備能力":"Capable","無部署":"Not deployed",
"324 具洲際飛彈發射器（亞爾斯、白楊-M、沃耶沃達；薩爾馬特尚未形成戰力）":"324 ICBM launchers (Yars, Topol-M, Voyevoda; Sarmat not yet operational)",
"約 13 艘戰略核潛艦（北風之神級、德爾塔 IV 級）":"About 13 strategic submarines (Borei- and Delta IV-class)",
"Tu-160 白天鵝與 Tu-95MS 戰略轟炸機隊":"Tu-160 “White Swan” and Tu-95MS strategic bomber fleet",
"擁有全球最大規模核武庫，並保留約 1,800 枚非戰略（戰術）核彈頭。近年積極換裝「亞爾斯」機動飛彈與「北風之神」核潛艦；「薩爾馬特」重型飛彈與「波塞冬」核魚雷仍在研發測試階段。":"Holds the world’s largest nuclear arsenal, including about 1,800 non-strategic (tactical) warheads. It has been actively replacing older systems with Yars mobile missiles and Borei submarines; the Sarmat heavy missile and Poseidon nuclear torpedo are still in development and testing.",
"薩爾馬特 (Sarmat)":"Sarmat","亞爾斯 (Yars)":"Yars","布拉瓦 (Bulava)":"Bulava","，設計值":", design value",
"陸基重型井射洲際飛彈（研發嚴重延宕、試射多次失敗，尚未列入現役）":"Heavy silo-based ICBM (development badly delayed, multiple failed test launches; not yet in active service)",
"250 kt (1–3 枚 MIRV)":"250 kt (1–3 MIRV warheads)","150 kt (4–6 枚 MIRV)":"150 kt (4–6 MIRV warheads)",
"陸基公路機動 / 井射主力洲際彈道飛彈":"Road-mobile / silo-based main ICBM","北風之神級戰略核潛艦潛射彈道飛彈":"SLBM for Borei-class strategic submarines",
"Kh-102 空射隱形巡弋飛彈":"Kh-102 air-launched stealth cruise missile","(可調當量)":"(variable yield)","可調當量":"variable yield","(可調)":"(variable)",
"Tu-160 白天鵝 / Tu-95MS 戰略轟炸機掛載":"Carried by Tu-160 “White Swan” / Tu-95MS strategic bombers",
"波塞冬 (Poseidon) 核魚雷":"Poseidon nuclear torpedo","(2 Mt 級)":"(~2 Mt class)",
"核動力無人潛航器（2025 年宣稱試射；專用載艦「哈巴羅夫斯克號」尚未服役）":"Nuclear-powered unmanned submersible (test claimed in 2025; dedicated carrier “Khabarovsk” not yet in service)",
"400 座地下發射井（義勇兵三型 Minuteman III）":"400 underground silos (Minuteman III)",
"14 艘俄亥俄級戰略核潛艦（配備三叉戟 II D5）":"14 Ohio-class strategic submarines (armed with Trident II D5)",
"B-2A 幽靈隱形轟炸機、B-52H 與北約戰術核共享機隊":"B-2A Spirit stealth bombers, B-52H and NATO nuclear-sharing aircraft",
"核武庫高度標準化與現代化，約 55%（約 970 枚）的已部署彈頭配置於隱蔽性極高的俄亥俄級核潛艦上。另有約 100–120 枚 B61-12 戰術核彈部署於歐洲 6–7 座空軍基地（5–6 個北約國家）。":"A highly standardized and modernized arsenal; about 55% (roughly 970) of deployed warheads sit on the highly concealed Ohio-class submarines. Another 100–120 B61-12 tactical bombs are deployed at 6–7 air bases in Europe (5–6 NATO countries).",
"W88 潛射熱核彈頭":"W88 SLBM thermonuclear warhead","俄亥俄級核潛艦 / 三叉戟 II D5 飛彈（主力高當量彈頭）":"Ohio-class submarines / Trident II D5 missile (main high-yield warhead)",
"W76-1 / W76-2 潛射彈頭":"W76-1 / W76-2 SLBM warheads","(低當量)":"(low yield)",
"三叉戟 II D5 飛彈（W76-1 約 1,500 枚為美軍數量最多）":"Trident II D5 missile (W76-1, about 1,500, is the most numerous in the US arsenal)",
"W78 / W87 陸基洲際彈頭":"W78 / W87 ICBM warheads","義勇兵三型 (Minuteman III) 地下井射飛彈":"Minuteman III silo-launched missile",
"B61-12 精準導引核炸彈":"B61-12 precision-guided nuclear bomb","戰機投擲":"Aircraft-delivered",
"B-2A 隱形轟炸機、F-35A、F-15E 掛載之最新導引重力核彈":"Latest guided gravity bomb carried by B-2A stealth bombers, F-35A and F-15E",
"B83-1 大型戰略重力核彈":"B83-1 large strategic gravity bomb","轟炸機投擲":"Bomber-delivered",
"B-2A 掛載；SIPRI 認為已退出現役、除役中（新型 B61-13 高當量炸彈已開始生產）":"Carried by B-2A; SIPRI regards it as withdrawn from active service and being retired (the new high-yield B61-13 has entered production)",
"奉行「不首先使用核武」政策，目前正處於核武庫快速現代化與擴張階段。平時多數彈頭與飛彈分離儲存，但部分新型陸基與海基單位已進入戰備值班。":"Follows a “no first use” policy and is in a phase of rapid arsenal modernization and expansion. Most warheads are stored separately from missiles in peacetime, but some new land- and sea-based units are on alert duty.",
"DF-41、DF-31AG 機動發射車與北部新建三大發射井區（約 320 座 DF-31B 井）":"DF-41 and DF-31AG road-mobile launchers plus three new silo fields in the north (about 320 DF-31B silos)",
"6 艘 094 型（晉級）核潛艦配備巨浪-3 飛彈":"6 Type 094 (Jin-class) submarines armed with JL-3 missiles",
"轟-6N (H-6N) 戰略轟炸機掛載空射彈道飛彈":"H-6N strategic bombers carrying air-launched ballistic missiles",
"DF-5A / DF-5B 洲際飛彈":"DF-5A / DF-5B ICBM","當量不公開（舊型為百萬噸級）":"Yield undisclosed (older type in the megaton class)",
"井射液體洲際飛彈（DF-5B 具 MIRV，最多約 5 枚；當量為推估）":"Silo-launched liquid-fuel ICBM (DF-5B has MIRV, up to ~5 warheads; yield estimated)",
"DF-41 東風-41 洲際飛彈":"DF-41 ICBM","當量不公開（推估數百 kt，最多約 3 枚 MIRV）":"Yield undisclosed (est. several hundred kt, up to ~3 MIRV warheads)",
"公路機動 / 井射固體燃料飛彈（具備分導多彈頭能力）":"Road-mobile / silo-launched solid-fuel missile (MIRV capable)","JL-3 巨浪-3 潛射洲際飛彈":"JL-3 SLBM",
"094 型核動力彈道飛彈潛艦（可自近海覆蓋北美目標）":"Type 094 nuclear ballistic-missile submarine (can cover North American targets from nearby seas)",
"轟-6N 空射核彈道飛彈":"H-6N air-launched nuclear ballistic missile","轟-6N 轟炸機機腹半埋式掛載（補齊空基三位一體拼圖）":"Semi-recessed under the belly of the H-6N bomber (completing the air leg of the triad)",
"(推估)":"(est.)","推估":"est.",
"已於 1996 年主動全面裁撤所有陸基核飛彈":"All land-based nuclear missiles were deliberately and fully retired in 1996",
"4 艘凱旋級戰略核潛艦（永遠保持至少 1 艘在深海巡弋）":"4 Triomphant-class strategic submarines (at least 1 always on deep-sea patrol)",
"陣風戰機（含戴高樂號航母艦載機）掛載核巡弋飛彈":"Rafale fighters (including carrier-based aircraft on the Charles de Gaulle) carrying nuclear cruise missiles",
"歐盟唯一擁核國，具備完全獨立的核武研發與生產體系。維持「嚴格足夠」原則，依靠高度隱蔽的凱旋級核潛艦與陣風戰機形成海空雙重威懾。2026 年 3 月宣布將增加彈頭並不再公布數量，並與英國簽署《諾斯伍德宣言》協調核威懾。":"The EU’s only nuclear state, with a fully independent nuclear development and production base. It keeps to a “strict sufficiency” principle, combining highly concealed Triomphant-class submarines and Rafale fighters for sea and air deterrence. In March 2026 it announced it would add warheads, stop publishing numbers, and coordinate nuclear deterrence with the UK under the Northwood Declaration.",
"TNO 海洋核彈頭 (M51 飛彈)":"TNO oceanic warhead (M51 missile)","凱旋級戰略核潛艦 / M51.2 與 M51.3 潛射洲際飛彈":"Triomphant-class submarines / M51.2 and M51.3 SLBMs",
"TNA 空射核彈頭 (ASMP-A)":"TNA air-launched warhead (ASMP-A)","≤300 kt（實際當量不明）":"≤300 kt (actual yield unknown)","約 500–600 km":"~500–600 km",
"陣風戰鬥機 (Rafale) 掛載之超音速衝壓核巡弋飛彈":"Supersonic ramjet nuclear cruise missile carried by Rafale fighters",
"無陸基核飛彈部隊":"No land-based nuclear missile forces","4 艘先鋒級核潛艦（全年 365 天不間斷海底威懾巡邏）":"4 Vanguard-class submarines (continuous at-sea deterrent patrols, 365 days a year)",
"已於 1998 年退役所有空投核炸彈（2025 年宣布購買 12 架 F-35A，預計 2030 年代初重返北約核分享任務）":"All air-dropped nuclear bombs were retired in 1998 (in 2025 the UK announced the purchase of 12 F-35A aircraft, expected to rejoin the NATO nuclear-sharing mission in the early 2030s)",
"全球唯一將 100% 核威懾力量集中於潛艦部隊的國家（連續海上威懾 CASD）。雖向美國租借三叉戟飛彈載具，但核彈頭完全由英國自主設計製造與控制。英國已不再公布彈頭數量，上限提高至 260 枚。":"The only country that concentrates 100% of its nuclear deterrent in its submarine force (Continuous At-Sea Deterrence, CASD). It leases Trident missiles from the US, but the warheads are entirely designed, built and controlled by the UK. The UK no longer publishes warhead numbers; its ceiling has been raised to 260.",
"Holbrook 潛射熱核彈頭":"Holbrook SLBM thermonuclear warhead","100 kt（或有較低當量選項）":"100 kt (a lower-yield option may exist)","先鋒級 (Vanguard-class) 核潛艦 / 三叉戟 II D5 飛彈":"Vanguard-class submarines / Trident II D5 missile",
"烈火系列 (Agni-I 至 Agni-V) 機動彈道飛彈":"Agni series (Agni-I to Agni-V) mobile ballistic missiles",
"3 艘殲敵者級 (Arihant-class) 核動力彈道飛彈潛艦（Arihant、Arighaat、Aridhaman）":"3 Arihant-class nuclear ballistic-missile submarines (Arihant, Arighaat, Aridhaman)",
"美洲虎與幻象 2000H 戰機投擲核重力炸彈":"Jaguar and Mirage 2000H aircraft delivering nuclear gravity bombs",
"奉行「不首先使用核武」政策，傳統威懾重心針對巴基斯坦，但近年「烈火-5」中遠程飛彈與「殲敵者級」核潛艦服役後，已將戰略威懾範圍擴大至中國全境。":"Follows a “no first use” policy. Its traditional deterrence focus is Pakistan, but with the Agni-V intermediate/long-range missile and the Arihant-class submarines now in service, its strategic deterrence reaches all of China.",
"烈火-5 (Agni-V) 中遠程彈道飛彈":"Agni-V intermediate/long-range ballistic missile","(測試 MIRV)":"(MIRV tested)",
"筒裝公路機動中遠程飛彈（SIPRI 歸類為 IRBM，具 MIRV 能力，射程覆蓋中國全境）":"Canisterized road-mobile intermediate/long-range missile (SIPRI classifies it as an IRBM; MIRV capable; range covers all of China)",
"K-15 / K-4 潛射彈道飛彈":"K-15 / K-4 SLBMs","殲敵者級 (INS Arihant) 核動力彈道飛彈潛艦":"Arihant-class (INS Arihant) nuclear ballistic-missile submarine",
"空投戰術核重力炸彈":"Air-dropped tactical nuclear gravity bomb","美洲虎、幻象 2000H 戰鬥轟炸機掛載":"Carried by Jaguar and Mirage 2000H strike aircraft",
"(分離儲存)":"(stored separately)","沙欣 (Shaheen)、高里與納斯爾戰術核飛彈":"Shaheen, Ghauri and Nasr tactical nuclear missiles",
"無核潛艦，但已在柴電潛艦測試巴布爾-3 潛射核巡弋飛彈":"No nuclear submarines, but the Babur-3 sub-launched nuclear cruise missile has been tested from a diesel-electric submarine",
"以幻象 III/V 戰機為主（JF-17 與 Raad 空射巡弋飛彈的核任務屬推估）":"Mainly Mirage III/V aircraft (nuclear roles for the JF-17 and the Raad air-launched cruise missile are estimated)",
"為抗衡印度常規軍力優勢，採取「全譜系威懾」與「不排除率先使用」策略，特別發展射程僅 70 公里的低當量戰術核飛彈以阻止印軍裝甲部隊推進。":"To offset India’s conventional-force advantage, it adopts “full-spectrum deterrence” and does not rule out first use, and has developed a low-yield tactical nuclear missile with a range of only 70 km to stop advancing Indian armored forces.",
"沙欣-3 / 阿巴比爾中程飛彈":"Shaheen-III / Ababeel medium-range missile",
"公路機動中程彈道飛彈（覆蓋印度全境；Shaheen-III 尚未部署、Ababeel 尚未服役）":"Road-mobile medium-range ballistic missile (covers all of India; Shaheen-III not yet deployed, Ababeel not yet in service)",
"納斯爾 (Nasr) 戰術核飛彈":"Nasr tactical nuclear missile","(極低當量)":"(very low yield)","多管機動發射車（專為戰場反裝甲作戰設計）":"Multi-tube mobile launcher (designed for battlefield anti-armor use)",
"Raad / 巴布爾-3 核巡弋飛彈":"Raad / Babur-3 nuclear cruise missiles","JF-17 戰機空射（推估）；巴布爾-3 潛射型預計 2027 年前後":"Air-launched from JF-17 (estimated); the sub-launched Babur-3 is expected around 2027",
"傑里科-2 與傑里科-3 遠程/洲際彈道飛彈（洞庫部署）":"Jericho II and Jericho III long-range / intercontinental ballistic missiles (cave-based deployment)",
"德製海豚級柴電潛艦配備大力水手潛射核巡弋飛彈":"German-built Dolphin-class diesel-electric submarines armed with Popeye Turbo sub-launched nuclear cruise missiles",
"F-15I 與 F-16I 戰鬥轟炸機投擲核重力炸彈":"F-15I and F-16I strike aircraft delivering nuclear gravity bombs",
"官方長期奉行「既不承認也不否認」的核模糊政策。國際情報界普遍認定其擁有約 90 枚精密熱核彈頭，並透過海豚級潛艦確保中東地區的二次核打擊能力。":"Officially maintains a long-standing policy of nuclear ambiguity, neither confirming nor denying. The international intelligence community widely assesses that it holds about 90 sophisticated thermonuclear warheads, and it secures a second-strike capability in the Middle East through its Dolphin-class submarines.",
"傑里科-3 (Jericho III) 洲際飛彈":"Jericho III ICBM","地下洞庫機動發射車（三級固體燃料彈道飛彈）":"Underground-cave mobile launcher (three-stage solid-fuel ballistic missile)",
"大力水手 (Popeye Turbo) 潛射飛彈":"Popeye Turbo sub-launched missile","海豚級 (Dolphin-class) 柴電潛艦 650mm 魚雷管發射":"Dolphin-class diesel-electric submarine, fired from 650 mm torpedo tubes",
"戰術空投核重力炸彈":"Tactical air-dropped nuclear gravity bomb","F-15I 雷霆式 / F-16I 風暴式戰鬥轟炸機掛載":"Carried by F-15I Ra’am / F-16I Sufa strike aircraft","(核模糊政策)":"(policy of ambiguity)","核模糊政策":"Policy of nuclear ambiguity",
"~60（裂變材料或可造 ≥90 枚）":"~60 (fissile material may suffice for ≥90)","(平時分離儲存)":"(stored separately in peacetime)",
"火星-15、火星-17、火星-18/19 洲際彈道飛彈":"Hwasong-15, Hwasong-17 and Hwasong-18/19 ICBMs","新浦級與金君玉英雄號潛艦測試北極星潛射飛彈（驗證中）":"Sinpo-class and Hero Kim Kun Ok submarines testing the Pukguksong SLBM (under validation)",
"無現代化戰略轟炸機，不具備空基投射能力":"No modern strategic bombers; no air-delivery capability",
"唯一退出《不擴散核武器條約》並持續試射的國家。近年公開標準化小型彈頭「火山-31」，朝向多彈種通用化與洲際打擊能力快速推進。":"The only state to have withdrawn from the Treaty on the Non-Proliferation of Nuclear Weapons and kept testing. It recently unveiled the standardized small warhead Hwasan-31 and is moving quickly toward common warheads across missile types and intercontinental strike capability.",
"火星-18 / 火星-19 洲際飛彈":"Hwasong-18 / Hwasong-19 ICBM","不明（多為低當量裂變彈頭，少數為熱核）":"Unknown (mostly low-yield fission warheads, a few thermonuclear)",
"固體燃料重型機動發射車（射程理論可覆蓋美國本土；尚無公開證據顯示已有可由洲際飛彈投射的實用彈頭）":"Solid-fuel heavy mobile launcher (range could theoretically cover the US mainland; no public evidence yet of a usable warhead deliverable by ICBM)",
"火山-31 (Hwasan-31) 戰術核彈頭":"Hwasan-31 tactical nuclear warhead","標準化小型彈頭，通用於 KN-23 短程飛彈與巡弋飛彈":"Standardized small warhead usable on the KN-23 short-range missile and cruise missiles",
"北極星潛射飛彈 / 海嘯核魚雷":"Pukguksong SLBM / Haeil (“Tsunami”) nuclear torpedo","近海至中程":"Coastal to medium range","金君玉英雄號戰術核攻擊潛艦與「海嘯」無人潛航器":"Hero Kim Kun Ok tactical nuclear attack submarine and the “Haeil” unmanned underwater vehicle",
"洲際彈道飛彈":"ICBM","潛射彈道飛彈":"SLBM","空射巡弋飛彈":"Air-launched cruise missile","彈頭（三叉戟 II）":"Warhead (Trident II)","彈頭（義勇兵 III）":"Warhead (Minuteman III)","重力炸彈":"Gravity bomb","空射彈道飛彈":"Air-launched ballistic missile","彈頭（M51 飛彈）":"Warhead (M51 missile)","彈頭（空射巡弋飛彈）":"Warhead (air-launched cruise missile)","中遠程彈道飛彈":"Intermediate/long-range ballistic missile","中程彈道飛彈":"Medium-range ballistic missile","短程戰術飛彈":"Short-range tactical missile","空射／潛射巡弋飛彈":"Air/sub-launched cruise missile","潛射巡弋飛彈":"Sub-launched cruise missile","彈頭（短程飛彈用）":"Warhead (for short-range missiles)","潛射飛彈／核魚雷":"SLBM / nuclear torpedo",
"該國目前無此類別核載具部署記錄":"No nuclear delivery systems of this category are recorded for this country",
"現役":"Active","研發／測試中":"In development / testing","除役中":"Being retired",
"NPT 承認核武國":"NPT-recognized nuclear state","未宣示 NFU":"No NFU pledge","宣示 NFU（附條件）":"NFU pledge (conditional)","宣示 NFU":"NFU pledge","未加入 NPT":"Not an NPT member","不排除率先使用":"First use not ruled out","無公開核試":"No public test","2003 年宣布退出 NPT":"Announced NPT withdrawal in 2003","首次核試：":"First test: ",
"射程":"Range","數據較可靠":"More reliable","推估值":"Estimate","當量:":"Yield:","代入":"Load into","示意圖":"Illustration","（示意圖）":" (illustration)","廣島":"Hiroshima","約":"~",
"歷史基準":"Historical references","各國彈頭":"Warheads by country","廣島「小男孩」(15 kt)":"Hiroshima “Little Boy” (15 kt)","長崎「胖子」(約 21 kt)":"Nagasaki “Fat Man” (~21 kt)","蘇聯「沙皇炸彈」實測 (50 Mt)":"Soviet “Tsar Bomba” test (50 Mt)",
"巴基斯坦：納斯爾戰術核飛彈（推估 5 kt）":"Pakistan: Nasr tactical nuclear missile (est. 5 kt)","北韓：火山-31 戰術核彈頭（推估 15 kt）":"North Korea: Hwasan-31 tactical warhead (est. 15 kt)","印度：烈火-5 彈頭 (40 kt)":"India: Agni-V warhead (40 kt)","美國：B61-12 精準導引核炸彈 (50 kt)":"US: B61-12 precision-guided nuclear bomb (50 kt)","英國：Holbrook 潛射彈頭 (100 kt)":"UK: Holbrook SLBM warhead (100 kt)","法國：TNO 海洋潛射彈頭 (150 kt)":"France: TNO sea-launched warhead (150 kt)","北韓：火星-18 彈頭（推估 200 kt，實用性未證實）":"North Korea: Hwasong-18 warhead (est. 200 kt, practicality unconfirmed)","中國：DF-41 單枚彈頭（推估 250 kt）":"China: DF-41 single warhead (est. 250 kt)","美國：W88 潛射主力熱核彈頭 (475 kt)":"US: W88 main SLBM thermonuclear warhead (475 kt)","俄羅斯：RS-28 薩爾馬特單枚彈頭（設計值 750 kt，研發中）":"Russia: RS-28 Sarmat single warhead (design value 750 kt, in development)","美國：B83-1 戰略重力核炸彈 (1.2 Mt，除役中)":"US: B83-1 strategic gravity bomb (1.2 Mt, being retired)","俄羅斯：波塞冬核動力魚雷（宣稱 2.0 Mt，研發中）":"Russia: Poseidon nuclear-powered torpedo (claimed 2.0 Mt, in development)","中國：DF-5 系列（推估 4.0 Mt）":"China: DF-5 series (est. 4.0 Mt)",
"1 psi 玻璃破碎":"1 psi glass breakage","窗戶破裂、輕微傷害，範圍最廣。":"Windows shatter and minor injuries; the widest range.","三度灼傷":"Third-degree burns","暴露皮膚嚴重燒傷，受能見度與天候影響大。":"Severe burns on exposed skin; strongly affected by visibility and weather.","5 psi 建築倒塌":"5 psi building collapse","多數住宅倒塌，常用作中度破壞基準。":"Most houses collapse; commonly used as the moderate-damage benchmark.","20 psi 重度摧毀":"20 psi heavy destruction","堅固混凝土建築嚴重損毀或倒塌。":"Sturdy concrete buildings are severely damaged or collapse.","火球":"Fireball","火球範圍內一切物質瞬間氣化。":"Everything inside the fireball is vaporized instantly.",
"自訂當量":"Custom yield","自訂":"Custom ","平方根縮放：圓圈間距不代表等比例距離":"Square-root scaling: ring spacing is not proportional to distance","※ 過小的圓圈已放大以便辨識":"※ Very small circles were enlarged for visibility",
"效應":"Effect","（半徑／面積）":" (radius / area)","廣島基準圈":"Hiroshima reference ring","爆高：地爆（地表爆炸）":"Burst height: surface burst","爆高：最佳空爆":"Burst height: optimal air burst","平方根縮放（同時看清小與大當量）":"Square-root scale (see small and large yields together)",
"基準彈頭（青）":"Baseline warhead (cyan)","對比彈頭（橘）":"Comparison warhead (orange)"
};
