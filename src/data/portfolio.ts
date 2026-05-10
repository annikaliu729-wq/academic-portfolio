export const personalInfo = {
  name: "刘静雯",
  role: "科研助理 | 香港中文大学",
  bio: "我毕业于青岛科技大学。我的主要研究方向为水系锌离子电池负极保护及锂电池固体电解质。在科研期间，我在 Adv. Energy Mater. 、Matter等期刊发表多篇SCI学术论文，并申请了多项国家发明专利。我熟练掌握各类电化学测试与材料表征技术，致力于通过材料创新解决储能领域的关键问题。",
  email: "liujingwen_0729@163.com",
  avatar: "/avatar.png",
  github: "",
  twitter: "",
  linkedin: "",
};

export const education = [
  {
    institution: "青岛科技大学",
    location: "山东青岛",
    degree: "复合材料（本科）",
    period: "2018.9 - 2022.6"
  },
  {
    institution: "青岛科技大学",
    location: "山东青岛",
    degree: "化学（研究生）",
    period: "2022.9 - 2025.6"
  },
  {
    institution: "湖北航天化学技术研究所",
    location: "湖北襄阳",
    degree: "科研助理",
    period: "2025.7 - 2026.3"
  }
];

export const skills = [
  { name: "数据处理与分析 (Origin)", level: 95 },
  { name: "电化学测试 (工作站/蓝电系统)", level: 95 },
  { name: "科研绘图 (PS/AI/3ds MAX/ChemDraw)", level: 90 },
  { name: "材料表征 (SEM/原位红外/拉曼等)", level: 85 },
  { name: "晶体结构分析 (VESTA/Diamond)", level: 85 },
  { name: "外语能力 (英语/德语)", level: 80 },
];

export const projects = [
  {
    id: "1",
    title: "Reconstruction of Electric Double Layer on the Anode Interface...",
    description: "发表于 Advanced Energy Materials (Adv. Energy Mater. 2024, 2401118)。提出通过局部电子结构工程重构双电层(EDL)，促进均匀的锌沉积，从而显著提升锌离子电池的循环寿命。",
    techStack: ["Adv. Energy Mater.", "双电层重构", "锌离子电池"],
    imageUrl: "/paper-aem.png",
    link: "https://doi.org/10.1002/aenm.202401118",
  },
  {
    id: "2",
    title: "Controllable Solid Electrolyte Interphase by Ionic Environment Regulation...",
    description: "发表于 Small (Small 2023, 2309057)。通过离子环境调控，自发构筑致密且超薄的固体电解质界面（SEI），有效抑制副反应并稳定锌负极。",
    techStack: ["Small", "SEI界面", "离子调控"],
    imageUrl: "/paper-small.png",
    link: "https://doi.org/10.1002/smll.202309057",
  },
  {
    id: "3",
    title: "Construction of ultrathin solid electrolyte interface on Zn anode...",
    description: "发表于 Journal of Colloid and Interface Science。利用氨基三亚甲基膦酸在1分钟内快速构筑超薄SEI，使其适应高电流密度运行工况。",
    techStack: ["J. Colloid Interface Sci.", "快速构筑", "高电流密度"],
    imageUrl: "/paper-jcis.png",
    link: "https://doi.org/10.1016/j.jcis.2024.06.053",
  },
  {
    id: "4",
    title: "国际学术会议特邀报告与口头报告",
    description: "受邀在首届世界能源材料大会作题为《Constructing artificial SEI on Zn anode via acid treatment》的特邀学术报告；受邀参加 2024 EcoEnergy 绿色能源与可持续发展国际学术会议并作口头报告。",
    techStack: ["特邀报告", "口头报告", "学术交流"],
    imageUrl: "/cert-ecoenergy.png",
  }
];