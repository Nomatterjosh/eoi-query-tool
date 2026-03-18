# 澳大利亚 SkillSelect EOI 查询工具

[English](#english) | [中文](#中文)

---

## 📋 项目简介

一个基于 Web 的澳大利亚技术移民 EOI（Expression of Interest）查询工具，帮助您快速查询各职业的获邀分数、竞争情况和短缺状态。

### 主要功能

- 🔍 **职业搜索** - 支持中英文职业名称搜索
- 📊 **EOI数据查询** - 查看189/190/491/482/186签证的最低获邀分数
- 📈 **分数分布饼图** - 可视化展示各分数段人数分布
- 🗺️ **短缺等级** - 结合 Jobs and Skills Australia 职业短缺列表
- 🏆 **统计排行** - 查看各维度Top 10职业排行

### 数据来源

- [SkillSelect EOI Data](https://api.dynamic.reports.employment.gov.au/anonap/extensions/hSKLS02_SkillSelect_EOI_Data/) - 澳大利亚内政部
- [Occupation Shortage List](https://www.jobsandskills.gov.au/data/occupation-shortage/occupation-shortage-list) - Jobs and Skills Australia

---

## 🚀 快速开始

### 方法一：直接打开

双击 `index.html` 文件直接在浏览器中打开。

### 方法二：本地服务器

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js
npx serve .
```

然后访问 http://localhost:8000

### 方法三：部署到 GitHub Pages

1. Fork 本仓库
2. 进入 Settings → Pages
3. Source 选择 "Deploy from a branch"
4. Branch 选择 "main"，目录选择 "/ (root)"
5. 保存后即可通过 `https://yourusername.github.io/eoi-query-tool` 访问

---

## 📁 项目结构

```
eoi-query-tool/
├── index.html          # 主页面
├── data.js             # 职业数据
├── README.md           # 项目说明
└── LICENSE             # MIT 许可证
```

---

## 🔧 自定义数据

编辑 `data.js` 文件可以更新职业数据。数据格式如下：

```javascript
{
    name: "职业英文名",
    nameCN: "职业中文名",
    anzsco: "ANZSCO职业代码",
    category: "行业类别",
    assessmentAuthority: "评估机构",
    skillLevel: "技能等级",
    description: "职业描述",
    duties: ["职责1", "职责2"],
    latest189: "85",      // 189最低分数
    latest190: "80",     // 190最低分数
    latest491: "70",     // 491最低分数
    latest482: "无需分数",
    latest186: "无需分数",
    lastInvite: "2026-02-20",
    poolCount: "28,532",
    pointsDistribution: { "100+": 12, "95-100": 18, ... },
    shortage: "S",        // 短缺等级: S/M/R/NS
    stateData: { "NSW": "S", "VIC": "S", ... },
    notes: "备注信息"
}
```

---

## 📱 界面预览

### 职业查询
![Search](https://via.placeholder.com/800x400?text=Occupation+Search)

### 统计概览
![Stats](https://via.placeholder.com/800x400?text=Statistics+Overview)

### 分数排行
![Ranking](https://via.placeholder.com/800x400?text=Points+Ranking)

---

## ⚠️ 免责声明

- 本工具仅供信息参考，不构成移民建议
- 数据可能存在延迟，请以官方最新数据为准
- 使用本工具即表示同意承担相关风险

---

## 📄 许可证

MIT License - see [LICENSE](LICENSE) for details.

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## English

### About

A web-based Australian SkillSelect EOI (Expression of Interest) query tool that helps you quickly check invitation scores, competition status, and shortage information for various occupations.

### Features

- 🔍 **Occupation Search** - Search by English or Chinese occupation names
- 📊 **EOI Data Query** - Check minimum invitation scores for 189/190/491/482/186 visas
- 📈 **Points Distribution** - Visual pie chart of score distribution
- 🗺️ **Shortage Levels** - Combined with Jobs and Skills Australia Occupation Shortage List
- 🏆 **Statistics** - Top 10 occupations by various dimensions

### Quick Start

Simply open `index.html` in your browser, or deploy to GitHub Pages.

---

Made with ❤️ for Australian immigration applicants
