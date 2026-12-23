export type LangCode = 'en' | 'zh-CN' | 'zh-TW' | 'es' | 'ko' | 'vi';

export interface LanguageOption {
  code: LangCode;
  shortLabel: string;
  nativeLabel: string;
  htmlLang: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', htmlLang: 'en' },
  { code: 'zh-CN', shortLabel: '简', nativeLabel: '简体中文', htmlLang: 'zh-Hans' },
  { code: 'zh-TW', shortLabel: '繁', nativeLabel: '繁體中文', htmlLang: 'zh-Hant' },
  { code: 'es', shortLabel: 'ES', nativeLabel: 'Español', htmlLang: 'es' },
  { code: 'ko', shortLabel: 'KO', nativeLabel: '한국어', htmlLang: 'ko' },
  { code: 'vi', shortLabel: 'VI', nativeLabel: 'Tiếng Việt', htmlLang: 'vi' },
];

export interface Translations {
  brandTitle: string;
  brandSubtitle: string;
  privacyBar: string;
  textSizeLabel: string;
  textSizeLarger: string;
  textSizeNormal: string;
  nav: {
    home: string;
    check: string;
    nonSmoker: string;
    centers: string;
    quiz: string;
  };
  back: string;
  bottomBar: {
    hotlinePrefix: string;
    hotlineNumber: string;
    shareBtn: string;
    scriptBtn: string;
    scriptTitle: string;
    scriptEnglish: string;
    scriptLocal: string;
    callNow: string;
  };
  toast: {
    shareCopied: string;
    doctorNoteCopied: string;
    copyFailed: string;
  };
  shareMessage: string; // Ultra-short warm message before compact URL
  home: {
    kicker: string;
    headline: string;
    subheadline: string;
    heroAlt: string;
    facts: [
      { title: string; desc: string; alt: string },
      { title: string; desc: string; alt: string },
      { title: string; desc: string; alt: string }
    ];
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
  };
  triage: {
    stepLabel: string;
    headline: string;
    subtext: string;
    branchA: { title: string; subtitle: string };
    branchB: { title: string; subtitle: string };
    skip: { title: string; subtitle: string };
  };
  calc: {
    steps: [string, string, string];
    nextPackYears: string;
    seeResults: string;
    editAnswers: string;
    q1Age: string;
    ageOptions: {
      under50: string;
      '50-77': string;
      '78-80': string;
      over80: string;
    };
    q2Packs: string;
    packsHint: string;
    packPresets: {
      half: string;
      one: string;
      oneHalf: string;
      two: string;
      custom: string;
    };
    customPackPlaceholder: string;
    q3Years: string;
    yearsUnit: string;
    decreaseYears: string;
    increaseYears: string;
    q4Status: string;
    statusCurrent: string;
    statusFormer: string;
    q4bQuitTime: string;
    quitLte15: string;
    quitGt15: string;
    meterTitle: string;
    packYearsUnit: string;
    meterMarkerLabel: string;
    meterRemaining: string; // Uses {diff}
    meterMet: string;
    standardsHeading: string;
    whyToggle: string;
    statusLikelyZero: string;
    statusCallInsurance: string;
    statusNotEligible: string;
    uspstf: {
      name: string;
      shortRule: string;
      detail: string;
    };
    medicare: {
      name: string;
      shortRule: string;
      detail: string;
    };
    acs: {
      name: string;
      shortRule: string;
      detail: string;
      acsOnlyShortWarning: string;
      acsOnlyDetail: string;
    };
    scanPrepTitle: string;
    scanPrepAlt: string;
    scanPrepSteps: [string, string, string];
    doctorCard: {
      headerBadge: string;
      photoAlt: string;
      estimatePrefix: string;
      matchPrefix: string;
      noMatch: string;
      englishLabel: string;
      localLabel: string;
      localTemplate: string; // Uses {packYears}
      copyScriptBtn: string;
      copiedBtn: string;
    };
    ctaCenters: string;
    ctaQuiz: string;
  };
  nonSmoker: {
    stepLabel: string;
    headline: string;
    englishMotto: string;
    photoAlt: string;
    honestNote: string;
    risksHeading: string;
    risks: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string }
    ];
    symptomsHeading: string;
    symptomsChips: [string, string, string, string];
    ctaHotline: string;
    ctaCenters: string;
    ctaQuiz: string;
  };
  quiz: {
    stepLabel: string;
    questionProgress: string; // Uses {current} and {total}
    q1: {
      prompt: string;
      options: [
        { id: string; label: string },
        { id: string; label: string },
        { id: string; label: string }
      ];
      explanation: string;
    };
    q2: {
      prompt: string;
      options: [
        { id: string; label: string },
        { id: string; label: string }
      ];
      explanation: string;
    };
    q3: {
      prompt: string;
      options: [
        { id: string; label: string },
        { id: string; label: string },
        { id: string; label: string }
      ];
    };
    prevQuestion: string;
    thankYouTitle: string;
    thankYouBody: string;
    reviewHeading: string;
    shareBoxTitle: string;
    shareButtonLarge: string;
    goCentersBtn: string;
    retakeBtn: string;
  };
  centers: {
    stepLabel: string;
    headline: string;
    photoAlt: string;
    privacyBody: string;
    zipLabel: string;
    zipPlaceholder: string;
    zipError: string;
    zipReadyPrefix: string;
    googleMapsBtn: string;
    googleMapsSub: string;
    appleMapsBtn: string;
    appleMapsSub: string;
    reminderTitle: string;
    reminderItem1: string;
    reminderItem2: string;
    ctaQuiz: string;
    ctaHome: string;
  };
}

export const DOCTOR_ENGLISH_TEMPLATE =
  'Hi Doctor, I used an educational lung cancer screening self-check tool (about {packYears} pack-years). Could we discuss if I qualify for an annual low-dose CT (LDCT) scan?';

export const HOTLINE_ENGLISH_SCRIPT =
  "Hi, I'm calling to ask if I qualify for a lung cancer screening scan near me.";

export const I18N: Record<LangCode, Translations> = {
  en: {
    brandTitle: 'Lung Screen Check',
    brandSubtitle: 'Free Screening Guide',
    privacyBar: 'No Login · Zero Data Stored · Educational Only',
    textSizeLabel: 'Text Size',
    textSizeLarger: 'A+',
    textSizeNormal: 'A-',
    nav: {
      home: 'Home',
      check: '1-Min Check',
      nonSmoker: 'Non-Smokers',
      centers: 'Find Centers',
      quiz: 'Quick Quiz',
    },
    back: 'Back',
    bottomBar: {
      hotlinePrefix: '24/7 ALCSI Hotline',
      hotlineNumber: '1-844-YES-LUNG',
      shareBtn: 'Copy Share Link',
      scriptBtn: 'Call Script',
      scriptTitle: 'Read this sentence when you call:',
      scriptEnglish: HOTLINE_ENGLISH_SCRIPT,
      scriptLocal: HOTLINE_ENGLISH_SCRIPT,
      callNow: 'Call 1-844-YES-LUNG Now',
    },
    toast: {
      shareCopied: 'Short link copied! Paste in family chat.',
      doctorNoteCopied: 'Doctor script copied.',
      copyFailed: 'Auto-copy blocked. Please select and copy manually.',
    },
    shareMessage: 'Free 1-min $0 lung check (no login):',
    home: {
      kicker: 'ALCSI Free Tool · No Login · Private',
      headline: '$0 lung cancer screening? Check in 1 minute.',
      subheadline: 'Private, zero data saved. Find out if you or family qualify.',
      heroAlt: 'Smiling older couple walking outdoors in morning sunlight',
      facts: [
        {
          title: 'Likely $0 Covered',
          desc: 'Usually $0 with USPSTF or Medicare.',
          alt: 'Friendly doctor discussing screening with an older adult',
        },
        {
          title: '~2 Min • Painless • No Fasting',
          desc: 'Open CT scan. No needles or dye.',
          alt: 'Bright, calm modern low-dose CT scan room',
        },
        {
          title: 'Non-Smokers Matter Too',
          desc: 'Radon, family history & home air.',
          alt: 'Sunlit modern living room with fresh outdoor air',
        },
      ],
      primaryCta: 'Start 1-Min Private Check',
      secondaryCta: 'Find Nearby Centers (ZIP)',
      tertiaryCta: 'Copy Short Link',
    },
    triage: {
      stepLabel: 'Private Guide',
      headline: 'Which option fits best?',
      subtext: '100% anonymous. Skip anytime.',
      branchA: {
        title: 'Current or past smoking history',
        subtitle: 'Check pack-years & $0 eligibility',
      },
      branchB: {
        title: 'No smoking history',
        subtitle: 'Radon, family history & lung tips',
      },
      skip: {
        title: 'Skip and browse general info',
        subtitle: 'Lung health tips & nearby center finder',
      },
    },
    calc: {
      steps: ['1. Age & History', '2. Pack-Years', '3. Results'],
      nextPackYears: 'Next: Pack-Years',
      seeResults: 'See My Results',
      editAnswers: 'Edit Answers',
      q1Age: '1. Select age range',
      ageOptions: {
        under50: 'Under 50',
        '50-77': '50–77 years',
        '78-80': '78–80 years',
        over80: 'Over 80',
      },
      q2Packs: 'Average packs per day?',
      packsHint: '1 pack = 20 cigarettes',
      packPresets: {
        half: 'Half (0.5)',
        one: '1 pack (1.0)',
        oneHalf: '1.5 packs',
        two: '2 packs (2.0)',
        custom: 'Custom',
      },
      customPackPlaceholder: 'e.g. 0.3 or 2.5',
      q3Years: 'Total years smoked?',
      yearsUnit: 'years',
      decreaseYears: 'Decrease by 1 year',
      increaseYears: 'Increase by 1 year',
      q4Status: '2. Current smoking status',
      statusCurrent: 'Still smoking',
      statusFormer: 'Already quit',
      q4bQuitTime: 'How long ago did you quit?',
      quitLte15: '15 years or less (≤15 yrs)',
      quitGt15: 'More than 15 years (>15 yrs)',
      meterTitle: 'Pack-Year Threshold (20+ required)',
      packYearsUnit: 'Pack-Years',
      meterMarkerLabel: '20',
      meterRemaining: '{diff} more to reach 20 pack-year threshold',
      meterMet: '20+ Pack-Year Threshold Met',
      standardsHeading: '3-Guideline Screening Results',
      whyToggle: 'Why?',
      statusLikelyZero: 'Likely $0 Covered',
      statusCallInsurance: 'Call Insurance First',
      statusNotEligible: 'Not Eligible',
      uspstf: {
        name: 'USPSTF (2021)',
        shortRule: 'Ages 50–80 • 20+ pack-years • Current or quit ≤15 yrs',
        detail: 'Grade B: most ACA plans cover annual LDCT at $0 in-network.',
      },
      medicare: {
        name: 'Medicare Part B',
        shortRule: 'Ages 50–77 • 20+ pack-years • Current or quit ≤15 yrs',
        detail: 'Covers ages 50–77 at $0 after a shared decision-making visit.',
      },
      acs: {
        name: 'ACS (2023)',
        shortRule: 'Ages 50–80 • 20+ pack-years • No 15-year quit limit',
        detail: 'Medical recommendation without a 15-year quit limit; does not legally mandate $0 coverage.',
        acsOnlyShortWarning:
          'ACS is a medical guideline, not legally binding for $0 coverage. Call your insurer first.',
        acsOnlyDetail:
          'Quit >15 years meets ACS (2023) only. Verify insurance coverage before booking.',
      },
      scanPrepTitle: 'Prepare for Your Scan',
      scanPrepAlt: 'Bright, calm low-dose CT scan room',
      scanPrepSteps: ['No Fasting', '~2 Minutes', 'Painless • Loose Clothes, No Metal'],
      doctorCard: {
        headerBadge: 'Show This to Your Doctor',
        photoAlt: 'Patient showing screening note on phone to smiling doctor',
        estimatePrefix: 'My estimate:',
        matchPrefix: 'Guideline match:',
        noMatch: 'None met yet',
        englishLabel: 'Script for Your Doctor',
        localLabel: 'Summary',
        localTemplate: DOCTOR_ENGLISH_TEMPLATE,
        copyScriptBtn: 'Copy Script',
        copiedBtn: 'Copied!',
      },
      ctaCenters: 'Find Nearby Centers (ZIP)',
      ctaQuiz: '10-Sec Mini Quiz',
    },
    nonSmoker: {
      stepLabel: 'Non-Smoker Lung Health',
      headline: 'Anyone with lungs can get lung cancer.',
      englishMotto: 'Know hidden risks & early signs.',
      photoAlt: 'Bright living room with open windows and clean fresh air',
      honestNote: 'No routine annual LDCT without smoking history—knowing hidden risks is key.',
      risksHeading: '4 Non-Smoker Risk Factors',
      risks: [
        { title: 'Family History', desc: 'Parents or siblings with lung cancer raise risk.' },
        { title: 'Radon Gas', desc: 'Odorless indoor gas; leading non-smoker cause.' },
        { title: 'Secondhand Smoke', desc: 'Regular exposure at home or work adds risk.' },
        { title: 'Air Pollution', desc: 'Long-term smoke, fumes, or workplace dust.' },
      ],
      symptomsHeading: 'Warning Symptoms',
      symptomsChips: [
        'Persistent cough',
        'Chest pain',
        'Shortness of breath',
        'Unexplained weight loss',
      ],
      ctaHotline: 'Call 1-844-YES-LUNG Hotline',
      ctaCenters: 'Find Nearby Centers (ZIP)',
      ctaQuiz: '10-Sec Mini Quiz',
    },
    quiz: {
      stepLabel: '10-Second Anonymous Quiz',
      questionProgress: 'Question {current} of {total}',
      q1: {
        prompt: 'Usual cost for eligible USPSTF / Medicare screening?',
        options: [
          { id: 'zero', label: 'A.  $0 (Free)' },
          { id: 'over500', label: 'B.  Over $500' },
          { id: 'unsure', label: 'C.  Not sure' },
        ],
        explanation: 'Eligible USPSTF and Medicare Part B scans are typically $0 in-network.',
      },
      q2: {
        prompt: 'Which factors raise lung cancer risk for non-smokers?',
        options: [
          { id: 'hidden_risks', label: 'A.  Radon, secondhand smoke & family history' },
          { id: 'no_risk', label: 'B.  Non-smokers have zero risk' },
        ],
        explanation: 'Radon gas, secondhand smoke, and family history all raise risk.',
      },
      q3: {
        prompt: 'Will you share lung screening info with family or a doctor?',
        options: [
          { id: 'yes', label: 'A.  Yes' },
          { id: 'maybe', label: 'B.  Maybe' },
          { id: 'not_now', label: 'C.  Not right now' },
        ],
      },
      prevQuestion: 'Previous Question',
      thankYouTitle: 'Thank you!',
      thankYouBody: 'Share this quick check with family to spark a life-saving conversation.',
      reviewHeading: 'Quick Recap',
      shareBoxTitle: 'Short Ready-to-Paste Share Message',
      shareButtonLarge: 'Copy Short Share Link',
      goCentersBtn: 'Find Nearby Centers (ZIP)',
      retakeBtn: 'Retake Quiz',
    },
    centers: {
      stepLabel: 'Dual No-Login Map Search',
      headline: 'Find nearby low-dose CT centers',
      photoAlt: 'Welcoming modern community medical imaging clinic entrance',
      privacyBody: 'Your 5-digit ZIP stays on your device—never stored.',
      zipLabel: '5-Digit U.S. ZIP Code',
      zipPlaceholder: 'e.g. 92620',
      zipError: 'Enter a 5-digit U.S. ZIP code (e.g. 92620).',
      zipReadyPrefix: 'Tap a map app for ZIP',
      googleMapsBtn: 'Open in Google Maps',
      googleMapsSub: 'No login • Phone & directions',
      appleMapsBtn: 'Open in Apple Maps',
      appleMapsSub: 'No login • Apple Maps app',
      reminderTitle: 'Quick Pre-Visit Checklist',
      reminderItem1: '① Confirm In-Network insurance',
      reminderItem2: '② Ask if a doctor referral/order is needed',
      ctaQuiz: '10-Sec Mini Quiz',
      ctaHome: 'Back to Home',
    },
  },

  'zh-CN': {
    brandTitle: 'Lung Screen Check',
    brandSubtitle: '肺癌早筛导航',
    privacyBar: '免登录 · 零个人信息收集 · 仅供健康科普',
    textSizeLabel: '字号',
    textSizeLarger: 'A+',
    textSizeNormal: 'A-',
    nav: {
      home: '首页',
      check: '1分钟自测',
      nonSmoker: '非吸烟护肺',
      centers: '查附近中心',
      quiz: '3题测验',
    },
    back: '返回',
    bottomBar: {
      hotlinePrefix: '24/7 免费热线',
      hotlineNumber: '1-844-YES-LUNG',
      shareBtn: '复制短链接',
      scriptBtn: '拨号话术',
      scriptTitle: '照着读这一句就行：',
      scriptEnglish: HOTLINE_ENGLISH_SCRIPT,
      scriptLocal: '“您好，我想咨询一下我是否符合附近肺癌早筛的条件。”',
      callNow: '立即拨打 1-844-YES-LUNG',
    },
    toast: {
      shareCopied: '短链接已复制！快发给家人吧',
      doctorNoteCopied: '双语沟通卡已复制',
      copyFailed: '浏览器限制自动复制，请长按手动复制',
    },
    shareMessage: '免费 1 分钟查美国医保 $0 肺癌早筛（免登录）：',
    home: {
      kicker: 'ALCSI 免费公益 · 免登录 · 零隐私',
      headline: '美国医保 $0 肺癌早筛？1 分钟自测',
      subheadline: '不留隐私，看看自己或家人是否符合免费早筛。',
      heroAlt: '在晨光公园中微笑散步的健康长辈夫妇',
      facts: [
        {
          title: '通常 $0 覆盖',
          desc: '符合 USPSTF 或 Medicare 通常免自付。',
          alt: '微笑的医生正在与长辈查看手机筛查卡片',
        },
        {
          title: '约 2 分钟 • 无痛 • 免空腹',
          desc: '开放式低剂量 CT，不打针不抽血。',
          alt: '明亮舒适的现代低剂量 CT 检查室',
        },
        {
          title: '不抽烟也要护肺',
          desc: '关注室内氡气、家族史与空气健康。',
          alt: '阳光明媚、开窗通风的健康居家客厅',
        },
      ],
      primaryCta: '开始 1 分钟匿名自测',
      secondaryCta: '查附近检查中心 (ZIP)',
      tertiaryCta: '复制短链接分享',
    },
    triage: {
      stepLabel: '匿名分流',
      headline: '您的情况更接近哪一种？',
      subtext: '100% 匿名，随时可跳过。',
      branchA: {
        title: '目前或以前接触过香烟',
        subtitle: '算包年数，对照 $0 筛查标准',
      },
      branchB: {
        title: '平时不抽烟',
        subtitle: '看氡气、家族史与护肺要点',
      },
      skip: {
        title: '跳过，直接看科普与查中心',
        subtitle: '护肺常识与邮编地图搜索',
      },
    },
    calc: {
      steps: ['1. 年龄吸烟史', '2. 包年数', '3. 结果'],
      nextPackYears: '下一步：包年数',
      seeResults: '查看对照结果',
      editAnswers: '修改选项',
      q1Age: '1. 选择年龄段',
      ageOptions: {
        under50: '50岁以下',
        '50-77': '50–77岁',
        '78-80': '78–80岁',
        over80: '80岁以上',
      },
      q2Packs: '平均每天几包？',
      packsHint: '1 包 = 20 支',
      packPresets: {
        half: '半包 (0.5)',
        one: '1 包 (1.0)',
        oneHalf: '1.5 包',
        two: '2 包 (2.0)',
        custom: '自定义',
      },
      customPackPlaceholder: '例如 0.3 或 2.5',
      q3Years: '一共抽了多少年？',
      yearsUnit: '年',
      decreaseYears: '减少一年',
      increaseYears: '增加一年',
      q4Status: '2. 目前状态',
      statusCurrent: '仍在吸烟',
      statusFormer: '已经戒烟',
      q4bQuitTime: '戒烟多久了？',
      quitLte15: '15年以内 (≤15年)',
      quitGt15: '超过15年 (>15年)',
      meterTitle: '包年数门槛（需 20+ 包年）',
      packYearsUnit: '包年',
      meterMarkerLabel: '20',
      meterRemaining: '距 20 包年还差 {diff} 包年',
      meterMet: '已达 20+ 包年门槛',
      standardsHeading: '三套权威标准结果',
      whyToggle: '为什么？',
      statusLikelyZero: '通常 $0 覆盖',
      statusCallInsurance: '请先致电保险公司',
      statusNotEligible: '暂不符合',
      uspstf: {
        name: 'USPSTF（2021）',
        shortRule: '50–80岁 • 20+ 包年 • 仍在吸或戒烟 ≤15年',
        detail: '绝大多数 ACA 商业医保在网络内依法 $0 自付覆盖年度 LDCT。',
      },
      medicare: {
        name: 'Medicare Part B',
        shortRule: '50–77岁 • 20+ 包年 • 仍在吸或戒烟 ≤15年',
        detail: '严格覆盖 50–77 岁，完成医生共同决策咨询后通常 $0 自付。',
      },
      acs: {
        name: 'ACS（2023）',
        shortRule: '50–80岁 • 20+ 包年 • 无 15 年戒烟限制',
        detail: '美国癌症协会医学建议，不具有强制医保免单效力。',
        acsOnlyShortWarning:
          'ACS 是医学建议，不强制保险公司免单。预约前请先致电保险公司确认。',
        acsOnlyDetail:
          '戒烟超 15 年仅符合 ACS（2023），请预约前先向保险公司核实报销。',
      },
      scanPrepTitle: '检查前轻松准备',
      scanPrepAlt: '明亮舒适的低剂量 CT 检查室',
      scanPrepSteps: ['免空腹', '仅约 2 分钟', '无痛 • 宽松衣物，勿带金属'],
      doctorCard: {
        headerBadge: '给医生看这张卡（可截图）',
        photoAlt: '长辈正在向微笑的医生展示手机上的筛查说明卡',
        estimatePrefix: '我的估算：',
        matchPrefix: '匹配标准：',
        noMatch: '暂未匹配',
        englishLabel: '给美国医生看（英文）',
        localLabel: '中文对照',
        localTemplate:
          '医生您好，我做了一个肺癌早筛科普自测（约 {packYears} 包年），想请问我是否符合每年一次低剂量 CT（LDCT）筛查的条件？',
        copyScriptBtn: '复制沟通话术',
        copiedBtn: '已复制',
      },
      ctaCenters: '查附近中心 (ZIP)',
      ctaQuiz: '10 秒迷你测验',
    },
    nonSmoker: {
      stepLabel: '非吸烟者肺部健康',
      headline: '只要有肺，就有可能得肺癌',
      englishMotto: 'Anyone with lungs can get lung cancer.',
      photoAlt: '阳光充足、空气清新的居家客厅环境',
      honestNote: '无吸烟史不推荐常规年度低剂量 CT，了解隐性风险更关键。',
      risksHeading: '不抽烟也要注意的 4 大风险',
      risks: [
        { title: '家族病史', desc: '父母或兄弟姐妹曾患肺癌会增加风险。' },
        { title: '室内氡气', desc: '无色无味气体，美国非吸烟者肺癌主因。' },
        { title: '二手烟', desc: '家庭或职场长期接触显著增加风险。' },
        { title: '空气与油烟', desc: '长期高温油烟、粉尘或职场废气暴露。' },
      ],
      symptomsHeading: '需留意的预警症状',
      symptomsChips: ['持续咳嗽', '胸痛', '呼吸急促', '不明原因消瘦'],
      ctaHotline: '拨打 1-844-YES-LUNG 热线',
      ctaCenters: '查附近中心 (ZIP)',
      ctaQuiz: '10 秒迷你测验',
    },
    quiz: {
      stepLabel: '10 秒匿名小测验',
      questionProgress: '第 {current} / {total} 题',
      q1: {
        prompt: '符合 USPSTF 或 Medicare 条件的首次筛查，通常自付多少？',
        options: [
          { id: 'zero', label: 'A.  $0（免费）' },
          { id: 'over500', label: 'B.  $500 以上' },
          { id: 'unsure', label: 'C.  不确定' },
        ],
        explanation: '符合 USPSTF 或 Medicare Part B 条件且在网络内，通常 $0 自付。',
      },
      q2: {
        prompt: '不抽烟的人，以下哪些因素也会增加肺癌风险？',
        options: [
          { id: 'hidden_risks', label: 'A.  室内氡气、二手烟、家族史' },
          { id: 'no_risk', label: 'B.  不抽烟完全没风险' },
        ],
        explanation: '室内氡气、二手烟和家族史都会增加非吸烟者风险。',
      },
      q3: {
        prompt: '您愿意与家人或医生聊聊肺癌早筛吗？',
        options: [
          { id: 'yes', label: 'A.  愿意' },
          { id: 'maybe', label: 'B.  可能会' },
          { id: 'not_now', label: 'C.  暂时不会' },
        ],
      },
      prevQuestion: '上一题',
      thankYouTitle: '感谢参与！',
      thankYouBody: '转发给家人群，可能带来改变生命的一次早筛。',
      reviewHeading: '要点回顾',
      shareBoxTitle: '精简分享文案',
      shareButtonLarge: '复制短链接发给家人',
      goCentersBtn: '查附近中心 (ZIP)',
      retakeBtn: '再测一次',
    },
    centers: {
      stepLabel: '双地图免登录查中心',
      headline: '输入 5 位美国邮编查附近中心',
      photoAlt: '宽敞明亮的社区医疗检查中心入口',
      privacyBody: '邮编仅在手机本地生成链接，绝不上传或保存。',
      zipLabel: '5 位美国邮编（ZIP Code）',
      zipPlaceholder: '例如 92620',
      zipError: '请输入完整的 5 位美国数字邮编（例如 92620）。',
      zipReadyPrefix: '点击地图查找邮编',
      googleMapsBtn: '在 Google Maps 打开',
      googleMapsSub: '免登录 • 电话与路线',
      appleMapsBtn: '在 Apple Maps 打开',
      appleMapsSub: '免登录 • 苹果自带地图',
      reminderTitle: '预约前 2 项提醒',
      reminderItem1: '① 确认接受您的医保（In-Network）',
      reminderItem2: '② 确认是否需医生检查单（Referral/Order）',
      ctaQuiz: '10 秒迷你测验',
      ctaHome: '返回首页',
    },
  },

  'zh-TW': {
    brandTitle: 'Lung Screen Check',
    brandSubtitle: '肺癌早篩導航',
    privacyBar: '免登入 · 零個人資料蒐集 · 僅供健康科普',
    textSizeLabel: '字級',
    textSizeLarger: 'A+',
    textSizeNormal: 'A-',
    nav: {
      home: '首頁',
      check: '1分鐘自測',
      nonSmoker: '非吸菸護肺',
      centers: '查附近中心',
      quiz: '3題測驗',
    },
    back: '返回',
    bottomBar: {
      hotlinePrefix: '24/7 免費專線',
      hotlineNumber: '1-844-YES-LUNG',
      shareBtn: '複製短連結',
      scriptBtn: '撥號話術',
      scriptTitle: '照著唸這一句就行：',
      scriptEnglish: HOTLINE_ENGLISH_SCRIPT,
      scriptLocal: '「您好，我想諮詢一下我是否符合附近肺癌早篩的條件。」',
      callNow: '立即撥打 1-844-YES-LUNG',
    },
    toast: {
      shareCopied: '短連結已複製！快傳給家人吧',
      doctorNoteCopied: '雙語溝通卡已複製',
      copyFailed: '瀏覽器限制自動複製，請長按手動複製',
    },
    shareMessage: '免費 1 分鐘查美國醫保 $0 肺癌早篩（免登入）：',
    home: {
      kicker: 'ALCSI 免費公益 · 免登入 · 零隱私',
      headline: '美國醫保 $0 肺癌早篩？1 分鐘自測',
      subheadline: '不留隱私，看看自己或家人是否符合免費早篩。',
      heroAlt: '在晨光公園中微笑散步的健康長輩夫婦',
      facts: [
        {
          title: '通常 $0 涵蓋',
          desc: '符合 USPSTF 或 Medicare 通常免自付。',
          alt: '微笑的醫師正在與長輩查看手機篩檢卡片',
        },
        {
          title: '約 2 分鐘 • 無痛 • 免空腹',
          desc: '開放式低劑量 CT，不打針不抽血。',
          alt: '明亮舒適的現代低劑量 CT 檢查室',
        },
        {
          title: '不抽菸也要護肺',
          desc: '關注室內氡氣、家族史與空氣健康。',
          alt: '陽光充足、開窗通風的健康居家客廳',
        },
      ],
      primaryCta: '開始 1 分鐘匿名自測',
      secondaryCta: '查附近檢查中心 (ZIP)',
      tertiaryCta: '複製短連結分享',
    },
    triage: {
      stepLabel: '匿名分流',
      headline: '您的情況更接近哪一種？',
      subtext: '100% 匿名，隨時可跳過。',
      branchA: {
        title: '目前或以前接觸過香菸',
        subtitle: '算包年數，對照 $0 篩檢標準',
      },
      branchB: {
        title: '平時不抽菸',
        subtitle: '看氡氣、家族史與護肺要點',
      },
      skip: {
        title: '跳過，直接看科普與查中心',
        subtitle: '護肺常識與郵編地圖搜尋',
      },
    },
    calc: {
      steps: ['1. 年齡吸菸史', '2. 包年數', '3. 結果'],
      nextPackYears: '下一步：包年數',
      seeResults: '查看對照結果',
      editAnswers: '修改選項',
      q1Age: '1. 選擇年齡層',
      ageOptions: {
        under50: '50歲以下',
        '50-77': '50–77歲',
        '78-80': '78–80歲',
        over80: '80歲以上',
      },
      q2Packs: '平均每天幾包？',
      packsHint: '1 包 = 20 支',
      packPresets: {
        half: '半包 (0.5)',
        one: '1 包 (1.0)',
        oneHalf: '1.5 包',
        two: '2 包 (2.0)',
        custom: '自訂',
      },
      customPackPlaceholder: '例如 0.3 或 2.5',
      q3Years: '一共抽了多少年？',
      yearsUnit: '年',
      decreaseYears: '減少一年',
      increaseYears: '增加一年',
      q4Status: '2. 目前狀態',
      statusCurrent: '仍在吸菸',
      statusFormer: '已經戒菸',
      q4bQuitTime: '戒菸多久了？',
      quitLte15: '15年以內 (≤15年)',
      quitGt15: '超過15年 (>15年)',
      meterTitle: '包年數門檻（需 20+ 包年）',
      packYearsUnit: '包年',
      meterMarkerLabel: '20',
      meterRemaining: '距 20 包年還差 {diff} 包年',
      meterMet: '已達 20+ 包年門檻',
      standardsHeading: '三套權威標準結果',
      whyToggle: '為什麼？',
      statusLikelyZero: '通常 $0 涵蓋',
      statusCallInsurance: '請先致電保險公司',
      statusNotEligible: '暫不符合',
      uspstf: {
        name: 'USPSTF（2021）',
        shortRule: '50–80歲 • 20+ 包年 • 仍在吸或戒菸 ≤15年',
        detail: '絕大多數 ACA 商業醫保在網絡內依法 $0 自付涵蓋年度 LDCT。',
      },
      medicare: {
        name: 'Medicare Part B',
        shortRule: '50–77歲 • 20+ 包年 • 仍在吸或戒菸 ≤15年',
        detail: '嚴格涵蓋 50–77 歲，完成醫師共同決策諮詢後通常 $0 自付。',
      },
      acs: {
        name: 'ACS（2023）',
        shortRule: '50–80歲 • 20+ 包年 • 無 15 年戒菸限制',
        detail: '美國癌症協會醫學建議，不具有強制醫保免單效力。',
        acsOnlyShortWarning:
          'ACS 是醫學建議，不強制保險公司免單。預約前請先致電保險公司確認。',
        acsOnlyDetail:
          '戒菸超 15 年僅符合 ACS（2023），請預約前先向保險公司核實給付。',
      },
      scanPrepTitle: '檢查前輕鬆準備',
      scanPrepAlt: '明亮舒適的低劑量 CT 檢查室',
      scanPrepSteps: ['免空腹', '僅約 2 分鐘', '無痛 • 寬鬆衣物，勿帶金屬'],
      doctorCard: {
        headerBadge: '給醫師看這張卡（可截圖）',
        photoAlt: '長輩正在向微笑的醫師展示手機上的篩檢說明卡',
        estimatePrefix: '我的估算：',
        matchPrefix: '符合標準：',
        noMatch: '暫未符合',
        englishLabel: '給美國醫師看（英文）',
        localLabel: '中文對照',
        localTemplate:
          '醫師您好，我做了一個肺癌早篩科普自測（約 {packYears} 包年），想請問我是否符合每年一次低劑量 CT（LDCT）篩檢的條件？',
        copyScriptBtn: '複製溝通話術',
        copiedBtn: '已複製',
      },
      ctaCenters: '查附近中心 (ZIP)',
      ctaQuiz: '10 秒迷你測驗',
    },
    nonSmoker: {
      stepLabel: '非吸菸者肺部健康',
      headline: '只要有肺，就有可能得肺癌',
      englishMotto: 'Anyone with lungs can get lung cancer.',
      photoAlt: '陽光充足、空氣清新的居家客廳環境',
      honestNote: '無吸菸史不建議常規年度低劑量 CT，了解隱性風險更關鍵。',
      risksHeading: '不抽菸也要注意的 4 大風險',
      risks: [
        { title: '家族病史', desc: '父母或兄弟姊妹曾患肺癌會增加風險。' },
        { title: '室內氡氣', desc: '無色無味氣體，美國非吸菸者肺癌主因。' },
        { title: '二手菸', desc: '家庭或職場長期接觸顯著增加風險。' },
        { title: '空氣與油煙', desc: '長期高溫油煙、粉塵或職場廢氣暴露。' },
      ],
      symptomsHeading: '需留意的預警症狀',
      symptomsChips: ['持續咳嗽', '胸痛', '呼吸急促', '不明原因消瘦'],
      ctaHotline: '撥打 1-844-YES-LUNG 專線',
      ctaCenters: '查附近中心 (ZIP)',
      ctaQuiz: '10 秒迷你測驗',
    },
    quiz: {
      stepLabel: '10 秒匿名小測驗',
      questionProgress: '第 {current} / {total} 題',
      q1: {
        prompt: '符合 USPSTF 或 Medicare 條件的首次篩檢，通常自付多少？',
        options: [
          { id: 'zero', label: 'A.  $0（免費）' },
          { id: 'over500', label: 'B.  $500 以上' },
          { id: 'unsure', label: 'C.  不確定' },
        ],
        explanation: '符合 USPSTF 或 Medicare Part B 條件且在網絡內，通常 $0 自付。',
      },
      q2: {
        prompt: '不抽菸的人，以下哪些因素也會增加肺癌風險？',
        options: [
          { id: 'hidden_risks', label: 'A.  室內氡氣、二手菸、家族史' },
          { id: 'no_risk', label: 'B.  不抽菸完全沒風險' },
        ],
        explanation: '室內氡氣、二手菸和家族史都會增加非吸菸者風險。',
      },
      q3: {
        prompt: '您願意與家人或醫師聊聊肺癌早篩嗎？',
        options: [
          { id: 'yes', label: 'A.  願意' },
          { id: 'maybe', label: 'B.  可能會' },
          { id: 'not_now', label: 'C.  暫時不會' },
        ],
      },
      prevQuestion: '上一題',
      thankYouTitle: '感謝參與！',
      thankYouBody: '轉發給家人群，可能帶來改變生命的一次早篩。',
      reviewHeading: '要點回顧',
      shareBoxTitle: '精簡分享文案',
      shareButtonLarge: '複製短連結傳給家人',
      goCentersBtn: '查附近中心 (ZIP)',
      retakeBtn: '再測一次',
    },
    centers: {
      stepLabel: '雙地圖免登入查中心',
      headline: '輸入 5 位美國郵編查附近中心',
      photoAlt: '寬敞明亮的社區醫療檢查中心入口',
      privacyBody: '郵編僅在手機本機產生連結，絕不上傳或儲存。',
      zipLabel: '5 位美國郵編（ZIP Code）',
      zipPlaceholder: '例如 92620',
      zipError: '請輸入完整的 5 位美國數字郵編（例如 92620）。',
      zipReadyPrefix: '點擊地圖查找郵編',
      googleMapsBtn: '在 Google Maps 開啟',
      googleMapsSub: '免登入 • 電話與路線',
      appleMapsBtn: '在 Apple Maps 開啟',
      appleMapsSub: '免登入 • 蘋果內建地圖',
      reminderTitle: '預約前 2 項提醒',
      reminderItem1: '① 確認接受您的醫保（In-Network）',
      reminderItem2: '② 確認是否需醫師檢查單（Referral/Order）',
      ctaQuiz: '10 秒迷你測驗',
      ctaHome: '返回首頁',
    },
  },

  es: {
    brandTitle: 'Lung Screen Check',
    brandSubtitle: 'Guía Pulmonar',
    privacyBar: 'Sin Registro · Cero Datos · Solo Educativo',
    textSizeLabel: 'Texto',
    textSizeLarger: 'A+',
    textSizeNormal: 'A-',
    nav: {
      home: 'Inicio',
      check: 'Guía 1 Min',
      nonSmoker: 'No Fumadores',
      centers: 'Centros',
      quiz: 'Mini Test',
    },
    back: 'Volver',
    bottomBar: {
      hotlinePrefix: 'Línea 24/7 ALCSI',
      hotlineNumber: '1-844-YES-LUNG',
      shareBtn: 'Copiar Enlace',
      scriptBtn: 'Guion',
      scriptTitle: 'Lee esta frase al llamar:',
      scriptEnglish: HOTLINE_ENGLISH_SCRIPT,
      scriptLocal: '“Hola, llamo para preguntar si califico para una detección pulmonar cerca de mí.”',
      callNow: 'Llamar al 1-844-YES-LUNG',
    },
    toast: {
      shareCopied: '¡Enlace corto copiado! Pégalo en tu chat.',
      doctorNoteCopied: 'Guion para tu médico copiado.',
      copyFailed: 'Copia automática bloqueada. Copia manualmente.',
    },
    shareMessage: 'Revisión pulmonar gratis ($0 con seguro, 1 min):',
    home: {
      kicker: 'Herramienta ALCSI · Sin Registro · Privada',
      headline: '¿Detección pulmonar a $0? Revisa en 1 minuto.',
      subheadline: 'Privado y sin guardar datos. Mira si tú o tu familia califican.',
      heroAlt: 'Pareja mayor sonriente caminando en un parque soleado',
      facts: [
        {
          title: 'Usualmente $0 Cubierto',
          desc: 'Suele ser $0 con USPSTF o Medicare.',
          alt: 'Médico amable conversando con un adulto mayor',
        },
        {
          title: '~2 Min • Indolora • Sin Ayuno',
          desc: 'Tomografía abierta, sin agujas.',
          alt: 'Sala moderna y luminosa de tomografía de baja dosis',
        },
        {
          title: 'No Fumadores También',
          desc: 'Radón, historial familiar y aire en casa.',
          alt: 'Sala soleada con ventanas abiertas y aire fresco',
        },
      ],
      primaryCta: 'Iniciar Revisión (1 Min)',
      secondaryCta: 'Buscar Centros (ZIP)',
      tertiaryCta: 'Copiar Enlace Corto',
    },
    triage: {
      stepLabel: 'Guía Privada',
      headline: '¿Qué opción describe mejor tu caso?',
      subtext: '100% anónimo. Salta cuando quieras.',
      branchA: {
        title: 'Fumo ahora o fumé antes',
        subtitle: 'Calcula paquetes-año y elegibilidad $0',
      },
      branchB: {
        title: 'Sin historial de tabaco',
        subtitle: 'Radón, historial familiar y consejos',
      },
      skip: {
        title: 'Saltar y ver información general',
        subtitle: 'Consejos pulmonares y buscador por ZIP',
      },
    },
    calc: {
      steps: ['1. Edad', '2. Paquetes-Año', '3. Resultados'],
      nextPackYears: 'Siguiente: Paquetes-Año',
      seeResults: 'Ver Mis Resultados',
      editAnswers: 'Editar Respuestas',
      q1Age: '1. Rango de edad',
      ageOptions: {
        under50: 'Menor de 50',
        '50-77': '50–77 años',
        '78-80': '78–80 años',
        over80: 'Mayor de 80',
      },
      q2Packs: '¿Paquetes al día?',
      packsHint: '1 paquete = 20 cigarrillos',
      packPresets: {
        half: 'Medio (0.5)',
        one: '1 paq. (1.0)',
        oneHalf: '1.5 paq.',
        two: '2 paq. (2.0)',
        custom: 'Otro',
      },
      customPackPlaceholder: 'ej. 0.3 o 2.5',
      q3Years: '¿Total de años fumados?',
      yearsUnit: 'años',
      decreaseYears: 'Restar 1 año',
      increaseYears: 'Sumar 1 año',
      q4Status: '2. Estado actual',
      statusCurrent: 'Aún fumo',
      statusFormer: 'Ya dejé de fumar',
      q4bQuitTime: '¿Hace cuánto dejaste?',
      quitLte15: '15 años o menos (≤15)',
      quitGt15: 'Más de 15 años (>15)',
      meterTitle: 'Meta de Paquetes-Año (20+)',
      packYearsUnit: 'Paquetes-Año',
      meterMarkerLabel: '20',
      meterRemaining: 'Faltan {diff} para el umbral de 20',
      meterMet: 'Umbral de 20+ Cumplido',
      standardsHeading: 'Resultados en 3 Guías',
      whyToggle: '¿Por qué?',
      statusLikelyZero: 'Usualmente $0 Cubierto',
      statusCallInsurance: 'Llama a tu Seguro Primero',
      statusNotEligible: 'No Elegible',
      uspstf: {
        name: 'USPSTF (2021)',
        shortRule: '50–80 años • 20+ paq-año • Fuma o dejó ≤15 años',
        detail: 'La mayoría de seguros ACA cubren LDCT anual a $0 dentro de la red.',
      },
      medicare: {
        name: 'Medicare Part B',
        shortRule: '50–77 años • 20+ paq-año • Fuma o dejó ≤15 años',
        detail: 'Cubre estrictamente 50–77 años a $0 tras consulta con tu médico.',
      },
      acs: {
        name: 'ACS (2023)',
        shortRule: '50–80 años • 20+ paq-año • Sin límite de 15 años',
        detail: 'Recomendación médica; no obliga legalmente al seguro a cubrir $0.',
        acsOnlyShortWarning:
          'ACS es una guía médica y no obliga cobertura $0. Llama a tu seguro primero.',
        acsOnlyDetail:
          'Dejaste hace >15 años (solo ACS 2023). Confirma con tu aseguradora antes.',
      },
      scanPrepTitle: 'Prepárate para tu Examen',
      scanPrepAlt: 'Sala moderna y luminosa de tomografía de baja dosis',
      scanPrepSteps: ['Sin Ayuno', '~2 Minutos', 'Indolora • Ropa Cómoda, Sin Metal'],
      doctorCard: {
        headerBadge: 'Muestra Esto a tu Médico',
        photoAlt: 'Paciente mostrando su teléfono a una médica sonriente',
        estimatePrefix: 'Mi cálculo:',
        matchPrefix: 'Guías:',
        noMatch: 'Ninguna aún',
        englishLabel: 'En Inglés (para tu médico)',
        localLabel: 'En Español',
        localTemplate:
          'Hola Doctor, usé una guía educativa de detección pulmonar (aprox. {packYears} paquetes-año). ¿Podemos ver si califico para una LDCT anual?',
        copyScriptBtn: 'Copiar Guion',
        copiedBtn: '¡Copiado!',
      },
      ctaCenters: 'Buscar Centros (ZIP)',
      ctaQuiz: 'Mini Test (10 seg)',
    },
    nonSmoker: {
      stepLabel: 'Salud Pulmonar sin Fumar',
      headline: 'Cualquier persona con pulmones puede tener cáncer de pulmón.',
      englishMotto: 'Anyone with lungs can get lung cancer.',
      photoAlt: 'Sala limpia y luminosa con ventanas abiertas',
      honestNote: 'Sin historial de tabaco no se recomienda LDCT rutinaria; conoce los riesgos ocultos.',
      risksHeading: '4 Riesgos en No Fumadores',
      risks: [
        { title: 'Historial Familiar', desc: 'Padres o hermanos con cáncer pulmonar suben riesgo.' },
        { title: 'Gas Radón', desc: 'Gas inodoro en casa; causa #1 en no fumadores.' },
        { title: 'Humo Ajeno', desc: 'Exposición frecuente en casa o trabajo suma riesgo.' },
        { title: 'Contaminación', desc: 'Humos prolongados, smog o polvo laboral.' },
      ],
      symptomsHeading: 'Síntomas de Alerta',
      symptomsChips: ['Tos persistente', 'Dolor de pecho', 'Falta de aire', 'Pérdida de peso'],
      ctaHotline: 'Llamar al 1-844-YES-LUNG',
      ctaCenters: 'Buscar Centros (ZIP)',
      ctaQuiz: 'Mini Test (10 seg)',
    },
    quiz: {
      stepLabel: 'Mini Test Anónimo (10 seg)',
      questionProgress: 'Pregunta {current} de {total}',
      q1: {
        prompt: '¿Costo habitual si cumples USPSTF o Medicare?',
        options: [
          { id: 'zero', label: 'A.  $0 (Gratis)' },
          { id: 'over500', label: 'B.  Más de $500' },
          { id: 'unsure', label: 'C.  No estoy seguro' },
        ],
        explanation: 'Con USPSTF o Medicare Part B dentro de la red, suele ser $0.',
      },
      q2: {
        prompt: '¿Qué aumenta el riesgo si nunca fumaste?',
        options: [
          { id: 'hidden_risks', label: 'A.  Radón, humo ajeno e historial familiar' },
          { id: 'no_risk', label: 'B.  Cero riesgo si no fumas' },
        ],
        explanation: 'Radón, humo ajeno e historial familiar también aumentan el riesgo.',
      },
      q3: {
        prompt: '¿Compartirás esto con tu familia o médico?',
        options: [
          { id: 'yes', label: 'A.  Sí' },
          { id: 'maybe', label: 'B.  Tal vez' },
          { id: 'not_now', label: 'C.  Ahora no' },
        ],
      },
      prevQuestion: 'Pregunta Anterior',
      thankYouTitle: '¡Gracias!',
      thankYouBody: 'Comparte este enlace corto con tu familia.',
      reviewHeading: 'Resumen Rápido',
      shareBoxTitle: 'Enlace Corto para Compartir',
      shareButtonLarge: 'Copiar Enlace Corto',
      goCentersBtn: 'Buscar Centros (ZIP)',
      retakeBtn: 'Repetir Test',
    },
    centers: {
      stepLabel: 'Mapas Sin Registro',
      headline: 'Busca centros LDCT cercanos',
      photoAlt: 'Entrada luminosa de centro médico comunitario',
      privacyBody: 'Tu código ZIP queda solo en tu dispositivo.',
      zipLabel: 'Código Postal (5 dígitos)',
      zipPlaceholder: 'ej. 92620',
      zipError: 'Ingresa 5 dígitos de código ZIP (ej. 92620).',
      zipReadyPrefix: 'Abre un mapa para el ZIP',
      googleMapsBtn: 'Abrir en Google Maps',
      googleMapsSub: 'Sin registro • Teléfono y rutas',
      appleMapsBtn: 'Abrir en Apple Maps',
      appleMapsSub: 'Sin registro • App Apple Maps',
      reminderTitle: 'Recordatorio Breve',
      reminderItem1: '① Confirma seguro In-Network',
      reminderItem2: '② Pregunta si necesitas orden médica (Referral/Order)',
      ctaQuiz: 'Mini Test (10 seg)',
      ctaHome: 'Inicio',
    },
  },

  ko: {
    brandTitle: 'Lung Screen Check',
    brandSubtitle: '폐암 검진 안내',
    privacyBar: '로그인 없음 · 개인정보 무수집 · 건강 참고용',
    textSizeLabel: '글자',
    textSizeLarger: 'A+',
    textSizeNormal: 'A-',
    nav: {
      home: '홈',
      check: '1분 확인',
      nonSmoker: '비흡연자',
      centers: '센터 찾기',
      quiz: '3문항 퀴즈',
    },
    back: '뒤로',
    bottomBar: {
      hotlinePrefix: '24/7 무료 핫라인',
      hotlineNumber: '1-844-YES-LUNG',
      shareBtn: '짧은 링크 복사',
      scriptBtn: '통화 문구',
      scriptTitle: '전화할 때 이 문장을 읽어보세요:',
      scriptEnglish: HOTLINE_ENGLISH_SCRIPT,
      scriptLocal: '“안녕하세요, 가까운 곳에서 폐암 검진 대상인지 문의드립니다.”',
      callNow: '1-844-YES-LUNG 전화하기',
    },
    toast: {
      shareCopied: '짧은 링크가 복사되었습니다! 가족에게 보내보세요.',
      doctorNoteCopied: '의사 상담 메모가 복사되었습니다.',
      copyFailed: '자동 복사가 제한되었습니다. 직접 복사해 주세요.',
    },
    shareMessage: '미국 보험 $0 폐암 조기검진 1분 익명 확인:',
    home: {
      kicker: 'ALCSI 무료 도구 · 로그인 없음 · 익명',
      headline: '$0 폐암 조기검진? 1분 만에 확인하세요.',
      subheadline: '개인정보 무저장. 본인이나 가족 해당 여부를 바로 확인하세요.',
      heroAlt: '아침 햇살 아래 공원을 함께 걷는 건강한 시니어 부부',
      facts: [
        {
          title: '보통 $0 보장',
          desc: 'USPSTF·Medicare 기준 충족 시 보통 $0.',
          alt: '환자와 미소 지으며 상담하는 의사',
        },
        {
          title: '약 2분 • 무통증 • 금식 불필요',
          desc: '개방형 저선량 CT, 주사 없음.',
          alt: '밝고 편안한 현대식 저선량 CT 검사실',
        },
        {
          title: '비흡연자도 중요합니다',
          desc: '라돈, 가족력 및 실내 공기 관리.',
          alt: '햇살이 들어오는 쾌적한 가정 거실',
        },
      ],
      primaryCta: '1분 익명 확인 시작',
      secondaryCta: '근처 센터 찾기 (ZIP)',
      tertiaryCta: '짧은 링크 복사',
    },
    triage: {
      stepLabel: '익명 안내',
      headline: '어떤 상황에 가까우신가요?',
      subtext: '100% 익명입니다. 언제든 건너뛸 수 있어요.',
      branchA: {
        title: '현재 또는 과거 흡연 경험 있음',
        subtitle: '갑년 계산 및 $0 검진 기준 확인',
      },
      branchB: {
        title: '흡연 경험 없음',
        subtitle: '라돈, 가족력 및 폐 건강 팁',
      },
      skip: {
        title: '건너뛰고 일반 정보 보기',
        subtitle: '폐 건강 팁과 근처 센터 찾기',
      },
    },
    calc: {
      steps: ['1. 나이·흡연력', '2. 갑년', '3. 결과'],
      nextPackYears: '다음: 갑년 계산',
      seeResults: '내 결과 보기',
      editAnswers: '입력 수정',
      q1Age: '1. 연령대 선택',
      ageOptions: {
        under50: '50세 미만',
        '50-77': '50–77세',
        '78-80': '78–80세',
        over80: '80세 초과',
      },
      q2Packs: '하루 평균 몇 갑?',
      packsHint: '1갑 = 20개비',
      packPresets: {
        half: '반 갑 (0.5)',
        one: '1갑 (1.0)',
        oneHalf: '1.5갑',
        two: '2갑 (2.0)',
        custom: '직접 입력',
      },
      customPackPlaceholder: '예: 0.3 또는 2.5',
      q3Years: '총 흡연 기간은?',
      yearsUnit: '년',
      decreaseYears: '1년 줄이기',
      increaseYears: '1년 늘리기',
      q4Status: '2. 현재 상태',
      statusCurrent: '현재 흡연 중',
      statusFormer: '이미 금연함',
      q4bQuitTime: '금연 기간은?',
      quitLte15: '15년 이하 (≤15년)',
      quitGt15: '15년 초과 (>15년)',
      meterTitle: '갑년 기준선 (20+ 필요)',
      packYearsUnit: '갑년',
      meterMarkerLabel: '20',
      meterRemaining: '20갑년까지 {diff}갑년 남음',
      meterMet: '20+ 갑년 기준 충족',
      standardsHeading: '3대 공식 기준 결과',
      whyToggle: '이유 보기',
      statusLikelyZero: '보통 $0 보장',
      statusCallInsurance: '보험사 먼저 확인',
      statusNotEligible: '해당 없음',
      uspstf: {
        name: 'USPSTF (2021)',
        shortRule: '50–80세 • 20+ 갑년 • 현재 흡연 또는 금연 ≤15년',
        detail: '대부분 ACA 민간보험 네트워크 내에서 연례 LDCT를 $0 보장.',
      },
      medicare: {
        name: 'Medicare Part B',
        shortRule: '50–77세 • 20+ 갑년 • 현재 흡연 또는 금연 ≤15년',
        detail: '엄격히 50–77세 대상, 의사 상담 후 보통 $0 보장.',
      },
      acs: {
        name: 'ACS (2023)',
        shortRule: '50–80세 • 20+ 갑년 • 금연 15년 제한 없음',
        detail: '의학 권고이나 보험사의 $0 보장을 법적으로 강제하지 않습니다.',
        acsOnlyShortWarning:
          'ACS는 의학 권고이며 $0 보장을 강제하지 않습니다. 예약 전 보험사에 확인하세요.',
        acsOnlyDetail:
          '금연 15년 초과로 ACS(2023)만 해당합니다. 예약 전 보험사에 꼭 문의하세요.',
      },
      scanPrepTitle: '검사 전 3단계 준비',
      scanPrepAlt: '밝고 편안한 저선량 CT 검사실',
      scanPrepSteps: ['금식 불필요', '약 2분 소요', '무통증 • 편한 옷, 금속 제외'],
      doctorCard: {
        headerBadge: '의사에게 보여주세요 (캡처 가능)',
        photoAlt: '의사에게 스마트폰 화면을 보여주는 환자',
        estimatePrefix: '내 계산:',
        matchPrefix: '해당 기준:',
        noMatch: '아직 없음',
        englishLabel: '미국 의사에게 보여줄 영어 문구',
        localLabel: '한국어 뜻',
        localTemplate:
          '선생님, 폐암 조기검진 자가 확인(약 {packYears}갑년)을 해봤습니다. 연례 저선량 CT(LDCT) 대상인지 상담할 수 있을까요?',
        copyScriptBtn: '문구 복사',
        copiedBtn: '복사됨!',
      },
      ctaCenters: '근처 센터 찾기 (ZIP)',
      ctaQuiz: '10초 미니 퀴즈',
    },
    nonSmoker: {
      stepLabel: '비흡연자 폐 건강',
      headline: '폐가 있는 누구나 폐암에 걸릴 수 있습니다.',
      englishMotto: 'Anyone with lungs can get lung cancer.',
      photoAlt: '맑은 공기와 햇살이 가득한 거실',
      honestNote: '흡연력이 없으면 정기 LDCT는 권고되지 않으므로 숨은 위험을 아는 것이 중요합니다.',
      risksHeading: '비흡연자 4대 위험 요인',
      risks: [
        { title: '가족력', desc: '부모·형제 폐암 병력이 있으면 위험 증가.' },
        { title: '라돈 가스', desc: '무취 실내 가스; 비흡연자 폐암 1위 원인.' },
        { title: '간접흡연', desc: '가정·직장 내 지속 노출 시 위험 상승.' },
        { title: '대기·연기', desc: '장기간 조리 연기·미세먼지·작업장 분진.' },
      ],
      symptomsHeading: '경고 증상',
      symptomsChips: ['지속되는 기침', '가슴 통증', '호흡 곤란', '원인 모를 체중 감소'],
      ctaHotline: '1-844-YES-LUNG 전화 상담',
      ctaCenters: '근처 센터 찾기 (ZIP)',
      ctaQuiz: '10초 미니 퀴즈',
    },
    quiz: {
      stepLabel: '10초 익명 퀴즈',
      questionProgress: '문항 {current} / {total}',
      q1: {
        prompt: 'USPSTF 또는 Medicare 기준 충족 시 첫 검진 비용은?',
        options: [
          { id: 'zero', label: 'A.  $0 (무료)' },
          { id: 'over500', label: 'B.  $500 이상' },
          { id: 'unsure', label: 'C.  잘 모르겠음' },
        ],
        explanation: '네트워크 내 기준 충족 시 보통 $0입니다.',
      },
      q2: {
        prompt: '비흡연자도 폐암 위험을 높일 수 있는 요인은?',
        options: [
          { id: 'hidden_risks', label: 'A.  라돈, 간접흡연, 가족력' },
          { id: 'no_risk', label: 'B.  비흡연자는 위험 0%' },
        ],
        explanation: '실내 라돈, 간접흡연, 가족력은 비흡연자에게도 중요한 위험 요인입니다.',
      },
      q3: {
        prompt: '가족이나 의사와 폐암 조기검진을 이야기해 보시겠어요?',
        options: [
          { id: 'yes', label: 'A.  예' },
          { id: 'maybe', label: 'B.  아마도요' },
          { id: 'not_now', label: 'C.  지금은 아님' },
        ],
      },
      prevQuestion: '이전 문항',
      thankYouTitle: '감사합니다!',
      thankYouBody: '짧은 링크를 가족 방에 공유해 보세요.',
      reviewHeading: '핵심 요약',
      shareBoxTitle: '짧은 공유 메시지',
      shareButtonLarge: '짧은 링크 복사하기',
      goCentersBtn: '근처 센터 찾기 (ZIP)',
      retakeBtn: '다시 풀기',
    },
    centers: {
      stepLabel: '무로그인 지도 검색',
      headline: '우편번호로 근처 센터 찾기',
      photoAlt: '쾌적한 지역 의료 검진센터 입구',
      privacyBody: '우편번호는 기기 내에서만 쓰이며 저장되지 않습니다.',
      zipLabel: '미국 5자리 우편번호 (ZIP)',
      zipPlaceholder: '예: 92620',
      zipError: '미국 5자리 숫자 우편번호를 입력해 주세요 (예: 92620).',
      zipReadyPrefix: '우편번호 지도 바로 열기:',
      googleMapsBtn: 'Google Maps에서 열기',
      googleMapsSub: '로그인 없음 • 전화·길찾기',
      appleMapsBtn: 'Apple Maps에서 열기',
      appleMapsSub: '로그인 없음 • Apple 지도',
      reminderTitle: '방문 전 2가지 확인',
      reminderItem1: '① 보험 In-Network 확인',
      reminderItem2: '② 의사 의뢰서(Order/Referral) 필요 여부 문의',
      ctaQuiz: '10초 미니 퀴즈',
      ctaHome: '홈으로',
    },
  },

  vi: {
    brandTitle: 'Lung Screen Check',
    brandSubtitle: 'Tầm Soát Phổi',
    privacyBar: 'Không Đăng Nhập · Không Lưu Dữ Liệu · Giáo Dục',
    textSizeLabel: 'Cỡ Chữ',
    textSizeLarger: 'A+',
    textSizeNormal: 'A-',
    nav: {
      home: 'Trang Chủ',
      check: 'Kiểm Tra 1p',
      nonSmoker: 'Không Hút',
      centers: 'Tìm Trung Tâm',
      quiz: 'Trắc Nghiệm',
    },
    back: 'Quay Lại',
    bottomBar: {
      hotlinePrefix: 'Đường Dây 24/7',
      hotlineNumber: '1-844-YES-LUNG',
      shareBtn: 'Chép Link Ngắn',
      scriptBtn: 'Câu Nói',
      scriptTitle: 'Đọc câu này khi gọi:',
      scriptEnglish: HOTLINE_ENGLISH_SCRIPT,
      scriptLocal: '“Xin chào, tôi gọi hỏi xem mình có đủ điều kiện chụp tầm soát phổi gần nhà không.”',
      callNow: 'Gọi 1-844-YES-LUNG Ngay',
    },
    toast: {
      shareCopied: 'Đã chép link ngắn! Dán gửi gia đình ngay.',
      doctorNoteCopied: 'Đã chép thẻ cho bác sĩ.',
      copyFailed: 'Trình duyệt chặn tự chép. Hãy chọn chép thủ công.',
    },
    shareMessage: 'Kiểm tra tầm soát phổi $0 miễn phí (1 phút, không đăng nhập):',
    home: {
      kicker: 'Công Cụ ALCSI · Không Đăng Nhập · Riêng Tư',
      headline: 'Tầm soát ung thư phổi $0? Kiểm tra trong 1 phút.',
      subheadline: 'Riêng tư, không lưu thông tin. Xem bạn hay người thân có đủ điều kiện không.',
      heroAlt: 'Cặp vợ chồng lớn tuổi vui vẻ đi dạo dưới nắng sớm',
      facts: [
        {
          title: 'Thường Chi Trả $0',
          desc: 'Thường $0 với USPSTF hoặc Medicare.',
          alt: 'Bác sĩ thân thiện trao đổi với người lớn tuổi',
        },
        {
          title: '~2 Phút • Không Đau • Không Nhịn Ăn',
          desc: 'Máy CT mở, không tiêm chích.',
          alt: 'Phòng chụp CT liều thấp hiện đại, sáng sủa',
        },
        {
          title: 'Không Hút Thuốc Cũng Cần Biết',
          desc: 'Khí Radon, gia đình & không khí trong nhà.',
          alt: 'Phòng khách ngập nắng mở cửa đón gió trong lành',
        },
      ],
      primaryCta: 'Kiểm Tra Riêng Tư (1 Phút)',
      secondaryCta: 'Tìm Trung Tâm (ZIP)',
      tertiaryCta: 'Chép Link Ngắn',
    },
    triage: {
      stepLabel: 'Hướng Dẫn Riêng Tư',
      headline: 'Trường hợp nào gần với bạn nhất?',
      subtext: '100% ẩn danh. Bỏ qua bất cứ lúc nào.',
      branchA: {
        title: 'Đang hút hoặc từng hút thuốc',
        subtitle: 'Tính gói-năm & kiểm tra tiêu chuẩn $0',
      },
      branchB: {
        title: 'Không có tiền sử hút thuốc',
        subtitle: 'Khí Radon, gia đình & mẹo bảo vệ phổi',
      },
      skip: {
        title: 'Bỏ qua và xem thông tin chung',
        subtitle: 'Mẹo bảo vệ phổi & tìm trung tâm theo ZIP',
      },
    },
    calc: {
      steps: ['1. Tuổi & Tiền Sử', '2. Gói-Năm', '3. Kết Quả'],
      nextPackYears: 'Tiếp: Gói-Năm',
      seeResults: 'Xem Kết Quả',
      editAnswers: 'Sửa Lựa Chọn',
      q1Age: '1. Chọn nhóm tuổi',
      ageOptions: {
        under50: 'Dưới 50 tuổi',
        '50-77': '50–77 tuổi',
        '78-80': '78–80 tuổi',
        over80: 'Trên 80 tuổi',
      },
      q2Packs: 'Mỗi ngày mấy gói?',
      packsHint: '1 gói = 20 điếu',
      packPresets: {
        half: 'Nửa (0.5)',
        one: '1 gói (1.0)',
        oneHalf: '1.5 gói',
        two: '2 gói (2.0)',
        custom: 'Khác',
      },
      customPackPlaceholder: 'VD: 0.3 hoặc 2.5',
      q3Years: 'Hút bao nhiêu năm?',
      yearsUnit: 'năm',
      decreaseYears: 'Giảm 1 năm',
      increaseYears: 'Tăng 1 năm',
      q4Status: '2. Tình trạng hiện tại',
      statusCurrent: 'Vẫn đang hút',
      statusFormer: 'Đã bỏ thuốc',
      q4bQuitTime: 'Bỏ thuốc bao lâu rồi?',
      quitLte15: '15 năm trở xuống (≤15)',
      quitGt15: 'Hơn 15 năm (>15)',
      meterTitle: 'Mốc Gói-Năm (Cần 20+)',
      packYearsUnit: 'Gói-Năm',
      meterMarkerLabel: '20',
      meterRemaining: 'Cần thêm {diff} để đạt mốc 20',
      meterMet: 'Đã Đạt Mốc 20+ Gói-Năm',
      standardsHeading: 'Kết Quả 3 Tiêu Chuẩn',
      whyToggle: 'Vì sao?',
      statusLikelyZero: 'Thường Chi Trả $0',
      statusCallInsurance: 'Gọi Bảo Hiểm Trước',
      statusNotEligible: 'Chưa Đạt',
      uspstf: {
        name: 'USPSTF (2021)',
        shortRule: '50–80 tuổi • 20+ gói-năm • Đang hút hoặc bỏ ≤15 năm',
        detail: 'Hầu hết bảo hiểm ACA chi trả $0 chụp LDCT hằng năm trong mạng lưới.',
      },
      medicare: {
        name: 'Medicare Part B',
        shortRule: '50–77 tuổi • 20+ gói-năm • Đang hút hoặc bỏ ≤15 năm',
        detail: 'Áp dụng nghiêm ngặt 50–77 tuổi với $0 tự trả sau khi trao đổi với bác sĩ.',
      },
      acs: {
        name: 'ACS (2023)',
        shortRule: '50–80 tuổi • 20+ gói-năm • Không giới hạn 15 năm',
        detail: 'Khuyến nghị y khoa, không bắt buộc bảo hiểm miễn phí $0.',
        acsOnlyShortWarning:
          'ACS là khuyến nghị y khoa, không bắt buộc bảo hiểm trả $0. Gọi bảo hiểm trước.',
        acsOnlyDetail:
          'Bỏ thuốc >15 năm chỉ đạt ACS (2023). Xác nhận với bảo hiểm trước khi đặt lịch.',
      },
      scanPrepTitle: 'Chuẩn Bị Chụp (3 Bước)',
      scanPrepAlt: 'Phòng chụp CT liều thấp hiện đại, thoáng sáng',
      scanPrepSteps: ['Không Nhịn Ăn', '~2 Phút', 'Không Đau • Đồ Rộng, Không Kim Loại'],
      doctorCard: {
        headerBadge: 'Đưa Thẻ Này Cho Bác Sĩ',
        photoAlt: 'Bệnh nhân đưa điện thoại cho bác sĩ đang mỉm cười xem',
        estimatePrefix: 'Ước tính:',
        matchPrefix: 'Đạt tiêu chuẩn:',
        noMatch: 'Chưa đạt',
        englishLabel: 'Tiếng Anh (đưa bác sĩ xem)',
        localLabel: 'Tiếng Việt',
        localTemplate:
          'Thưa bác sĩ, tôi đã tự kiểm tra tầm soát phổi (khoảng {packYears} gói-năm). Chúng ta có thể xem tôi có đủ điều kiện chụp LDCT hằng năm không?',
        copyScriptBtn: 'Sao Chép',
        copiedBtn: 'Đã Chép!',
      },
      ctaCenters: 'Tìm Trung Tâm (ZIP)',
      ctaQuiz: 'Trắc Nghiệm 10 Giây',
    },
    nonSmoker: {
      stepLabel: 'Sức Khỏe Phổi Không Hút Thuốc',
      headline: 'Bất kỳ ai có phổi đều có thể mắc ung thư phổi.',
      englishMotto: 'Anyone with lungs can get lung cancer.',
      photoAlt: 'Phòng khách sáng sủa mở cửa đón không khí sạch',
      honestNote: 'Không hút thuốc không khuyến nghị LDCT định kỳ; hiểu nguy cơ ẩn rất quan trọng.',
      risksHeading: '4 Nguy Cơ Ở Người Không Hút Thuốc',
      risks: [
        { title: 'Tiền Sử Gia Đình', desc: 'Cha mẹ hoặc anh chị em mắc bệnh làm tăng nguy cơ.' },
        { title: 'Khí Radon', desc: 'Khí không mùi trong nhà; nguyên nhân hàng đầu.' },
        { title: 'Khói Thụ Động', desc: 'Tiếp xúc thường xuyên ở nhà hay chỗ làm tăng nguy cơ.' },
        { title: 'Ô Nhiễm Khí', desc: 'Khói dầu lâu ngày, bụi mịn hoặc bụi công nghiệp.' },
      ],
      symptomsHeading: 'Dấu Hiệu Cảnh Báo',
      symptomsChips: ['Ho kéo dài', 'Đau ngực', 'Khó thở', 'Sụt cân không rõ lý do'],
      ctaHotline: 'Gọi 1-844-YES-LUNG',
      ctaCenters: 'Tìm Trung Tâm (ZIP)',
      ctaQuiz: 'Trắc Nghiệm 10 Giây',
    },
    quiz: {
      stepLabel: 'Trắc Nghiệm Ẩn Danh 10 Giây',
      questionProgress: 'Câu {current} / {total}',
      q1: {
        prompt: 'Chi phí tự trả nếu đủ điều kiện USPSTF / Medicare?',
        options: [
          { id: 'zero', label: 'A.  $0 (Miễn phí)' },
          { id: 'over500', label: 'B.  Trên $500' },
          { id: 'unsure', label: 'C.  Không chắc' },
        ],
        explanation: 'Thường $0 khi đủ điều kiện USPSTF hoặc Medicare Part B trong mạng lưới.',
      },
      q2: {
        prompt: 'Yếu tố nào tăng nguy cơ ở người không hút thuốc?',
        options: [
          { id: 'hidden_risks', label: 'A.  Khí Radon, khói thụ động & tiền sử gia đình' },
          { id: 'no_risk', label: 'B.  Không hút thuốc thì 0% nguy cơ' },
        ],
        explanation: 'Khí Radon, khói thuốc thụ động và tiền sử gia đình đều tăng nguy cơ.',
      },
      q3: {
        prompt: 'Bạn sẽ chia sẻ thông tin này với gia đình hoặc bác sĩ chứ?',
        options: [
          { id: 'yes', label: 'A.  Có' },
          { id: 'maybe', label: 'B.  Có thể' },
          { id: 'not_now', label: 'C.  Chưa lúc này' },
        ],
      },
      prevQuestion: 'Câu Trước',
      thankYouTitle: 'Cảm ơn bạn!',
      thankYouBody: 'Gửi link ngắn này cho gia đình để mọi người cùng biết.',
      reviewHeading: 'Tóm Tắt Nhanh',
      shareBoxTitle: 'Tin Nhắn Ngắn Để Chia Sẻ',
      shareButtonLarge: 'Chép Link Ngắn Chia Sẻ',
      goCentersBtn: 'Tìm Trung Tâm (ZIP)',
      retakeBtn: 'Làm Lại',
    },
    centers: {
      stepLabel: 'Bản Đồ Không Cần Đăng Nhập',
      headline: 'Tìm trung tâm LDCT gần nhà',
      photoAlt: 'Lối vào khang trang của trung tâm y tế cộng đồng',
      privacyBody: 'Mã ZIP 5 số chỉ dùng trên máy bạn, không lưu.',
      zipLabel: 'Mã ZIP Hoa Kỳ (5 chữ số)',
      zipPlaceholder: 'VD: 92620',
      zipError: 'Nhập đủ 5 chữ số mã ZIP Hoa Kỳ (VD: 92620).',
      zipReadyPrefix: 'Mở bản đồ cho mã ZIP',
      googleMapsBtn: 'Mở Google Maps',
      googleMapsSub: 'Không đăng nhập • Chỉ đường',
      appleMapsBtn: 'Mở Apple Maps',
      appleMapsSub: 'Không đăng nhập • Apple Maps',
      reminderTitle: 'Lưu Ý Ngắn Trước Khi Đến',
      reminderItem1: '① Xác nhận bảo hiểm In-Network',
      reminderItem2: '② Hỏi có cần giấy giới thiệu (Order/Referral) không',
      ctaQuiz: 'Trắc Nghiệm 10 Giây',
      ctaHome: 'Trang Chủ',
    },
  },
};

const LANG_STORAGE_KEY = 'lsc_ui_lang_v1';

/**
 * Default landing language is strictly English ('en') on first load,
 * honoring explicit `?lang=` URL param or a user's previously saved language choice.
 */
export function detectInitialLanguage(): LangCode {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang && urlLang in I18N) {
    return urlLang as LangCode;
  }

  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && saved in I18N) {
      return saved as LangCode;
    }
  } catch {
    // Ignore storage issues
  }

  return 'en';
}

export function persistLanguagePreference(lang: LangCode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore
  }
}
