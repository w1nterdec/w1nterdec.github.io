// 站点共享数据：项目、主题、联系方式（联系方式来自旧博客关于页）
export const contact = {
  github: 'https://github.com/w1nterdec',
  x: 'https://x.com/chencz08',
  xHandle: '@chencz08',
  email: 'zhixing0810cz@gmail.com',
};

export const projects = [
  {
    name: 'guimian 归眠',
    url: 'https://github.com/w1nterdec/guimian',
    desc: 'CBT-I 睡眠教练，本地优先的失眠认知行为治疗应用',
  },
  {
    name: 'Lumen',
    url: 'https://github.com/w1nterdec/lumen',
    desc: 'LLM 对话应用，个人 AI 后端与移动端探索',
  },
  {
    name: 'FortressLife',
    // TODO: 换成仓库直达链接
    url: 'https://github.com/w1nterdec',
    desc: '离线优先的健康习惯养成，温和的游戏化打卡',
  },
  {
    name: 'OpenNutriTracker 二开',
    // TODO: fork 仓库建好后换链接
    url: 'https://github.com/w1nterdec',
    desc: '纯本地食物库 + 多模态 AI 识别的营养分析（进行中）',
  },
];

export const themes = [
  { slug: 'llm', name: 'LLM 应用', desc: '模型评估、微调与把 LLM 做成能用的产品' },
  { slug: 'local-first', name: '本地优先软件', desc: '数据留在自己设备上，能本地的就不上云' },
  { slug: 'agent', name: '个人 Agent', desc: '让 Agent 真正跑日程、日常与生活事务' },
  { slug: 'devlog', name: '开发复盘', desc: '项目里踩过的坑、做过的取舍与学到的东西' },
];

export const themeName = (slug: string) =>
  themes.find((t) => t.slug === slug)?.name ?? slug;
