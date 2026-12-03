import type { Dictionary } from "./th";

const zh: Dictionary = {
  meta: {
    title: "OneChinese — 自信地学中文",
    description: "OneChinese Academy 一站式中文学习平台，从零基础到 HSK 6，随时随地学习。",
  },
  nav: {
    home: "首页",
    courses: "课程",
    pricing: "价格",
    about: "关于我们",
    cta: "免费开始",
    language: "语言",
    menu: "菜单",
  },
  draftNotice: "网站建设中 — 课程、价格和联系方式均为示例内容",
  home: {
    hero: {
      badge: "在线学中文",
      title: "真正开口说中文，从 OneChinese 开始",
      subtitle: "循序渐进的课程，从拼音到 HSK 6。听、说、读、写全面练习，练习题根据你的水平自动调整。",
      primaryCta: "免费开始",
      secondaryCta: "查看全部课程",
    },
    features: {
      title: "为什么选择 OneChinese",
      items: [
        {
          title: "以 HSK 标准为基础",
          desc: "内容按 HSK 1–6 级编排，清楚知道自己的水平和下一步方向。",
        },
        {
          title: "跟母语者练发音",
          desc: "听真人发音，反复练习声调，自信开口。",
        },
        {
          title: "随时随地学习",
          desc: "手机和电脑都能用，学习进度自动同步。",
        },
        {
          title: "讲解清楚易懂",
          desc: "语法和词汇讲解简单明了，专为学习者设计。",
        },
      ],
    },
    steps: {
      title: "三步轻松开始",
      items: [
        { title: "注册账号", desc: "几秒钟即可免费注册" },
        { title: "水平测试", desc: "简短测试，找到最适合你的起点" },
        { title: "每天学一点", desc: "每天 15 分钟，看见真正的进步" },
      ],
    },
    ctaBanner: {
      title: "准备好开始学中文了吗？",
      subtitle: "第一课免费体验，无需信用卡",
      button: "免费开始",
    },
  },
  courses: {
    title: "课程",
    subtitle: "选择适合你的级别，从零基础到高级",
    lessons: "课",
    words: "词汇",
    levels: {
      beginner: "初级",
      intermediate: "中级",
      advanced: "高级",
    },
    items: [
      { code: "HSK 1", name: "中文入门", desc: "拼音、声调和日常基础句子" },
      { code: "HSK 2", name: "日常交流", desc: "自我介绍、购物、问路和简单对话" },
      { code: "HSK 3", name: "中级中文", desc: "讲述经历、表达观点、阅读短文" },
      { code: "HSK 4", name: "流利对话", desc: "与母语者自然地讨论各种话题" },
      { code: "HSK 5", name: "高级中文", desc: "看新闻、看节目、写文章" },
      { code: "HSK 6", name: "精通中文", desc: "在工作和学习中自信地使用中文" },
    ],
  },
  pricing: {
    title: "价格与套餐",
    subtitle: "选择适合你目标的套餐，随时可以取消。",
    popular: "最受欢迎",
    periods: {
      free: "永久",
      month: "/ 月",
      year: "/ 年",
    },
    plans: {
      free: {
        name: "免费版",
        desc: "先体验再决定",
        features: ["部分 HSK 1 课程", "水平测试", "拼音和声调练习"],
        cta: "免费开始",
      },
      monthly: {
        name: "月度会员",
        desc: "全部课程，灵活学习",
        features: ["HSK 1–6 全部课程", "无限练习", "发音练习及反馈", "学习进度追踪"],
        cta: "开通月度会员",
      },
      yearly: {
        name: "年度会员",
        desc: "认真学习者的最佳选择",
        features: ["包含月度会员全部内容", "比按月付费更划算", "HSK 模拟考试", "结业证书"],
        cta: "开通年度会员",
      },
    },
    faqTitle: "常见问题",
    faq: [
      {
        q: "完全没有中文基础，可以学吗？",
        a: "当然可以。HSK 1 课程从拼音和声调开始，专为零基础学习者设计。",
      },
      {
        q: "可以取消订阅吗？",
        a: "可以随时取消，并可使用至当前计费周期结束。",
      },
      {
        q: "支持哪些付款方式？",
        a: "支持信用卡/借记卡和 PromptPay。",
      },
    ],
  },
  about: {
    title: "关于我们",
    intro:
      "OneChinese Academy 致力于让每个人都能轻松愉快地学习中文。我们将有效的教学方法与科技相结合，让你按照自己的节奏学习。",
    missionTitle: "我们的使命",
    mission: "帮助每一位学习者自信地用中文交流，在学习和工作中开启新的机会。",
    valuesTitle: "我们的理念",
    values: [
      { title: "简单易懂", desc: "讲解清楚，学了就能用" },
      { title: "坚持不懈", desc: "每天学一点，胜过一次学很多" },
      { title: "以学习者为中心", desc: "倾听反馈，不断改进课程" },
    ],
    contactTitle: "联系我们",
    contactSubtitle: "有任何问题或建议，欢迎通过以下方式联系我们。",
    email: "电子邮件",
    line: "LINE",
    facebook: "Facebook",
  },
  footer: {
    tagline: "自信地学中文",
    rights: "版权所有",
  },
};

export default zh;
