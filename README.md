# P1_ZhLang · H3 链引擎 / RefPacks 中文化包

把这两个插件的中文界面上线，**不改任何第三方插件的文件**，删掉本目录即完全恢复英文。

| 插件（需另装） | 被翻译的节点 |
|---|---|
| `ComfyUI-MiniMaxH3-Contex-Loop`（链引擎 / 生产计划 / 循环 / 审核 / 合成） | 17 种 |
| `BExplains_RefPacks` + `BExplains_H3_RefPacks`（资产包） | 10 种 |

## 装法

1. 把整个 `P1_ZhLang` 目录放进 `ComfyUI/custom_nodes/`；
2. **重启 ComfyUI**（`locales/` 只在启动时读；之后改 JSON 也要重启）；
3. 打开任意含 H3 链引擎节点的工作流即可看到中文。

恢复英文：把 `P1_ZhLang` 目录移出 `custom_nodes/` 再重启。

## 三层结构（为什么不是一个 JS）

| 层 | 文件 | 管什么 | 生效条件 |
|---|---|---|---|
| 词表 | `locales/zh/nodeDefs.json` | 唯一的中文对照表（27 类 / 184 个字段） | 官方 `GET /i18n` 读取 |
| 投递 | `web/p1_zh_chain.js` | 界面语言不是中文、或节点没有自定义标题时，用**同一份词表**补上节点标题和参数名 | 装了就跑，不看语言设置 |
| 面板 | `web/p1_zh_dom.js` | 生产计划 / 导演台 / 镜头提示词编辑器 / **片段审核门（H3 Segment Review）** 这类**插件自绘 HTML 面板**内部文字 | 装了就跑 |

为什么不能只留官方那一层（本机实测，ComfyUI 0.48.2 / 前端 1.61.13）：

- 官方通道确实会把节点名和**连线标签**变成中文，但这两套插件的**控件标签（参数名）**官方没翻到，仍然是 `run_name`、`trim_frames` 这种英文键名；
- 面板型节点（`MiniMaxH3ChainPlanModern` / `PlanStudio` / `ScenePromptEditor`）内部是插件自己画的 DOM，官方机制完全碰不到。

所以：词表只维护 `locales/zh/nodeDefs.json` 一份，JS 层不再内联任何中文；新增/修改翻译只改这一个 JSON。

## 已知边界

- **下拉选项值不翻**（`Visual continuity`、`Generate audio` 这类）：翻了会让已存工作流的取值失效，只翻显示名。
- 工作流 JSON 里**写死的节点标题**（`nodes[].title`）会盖住官方显示名，所以交付的工作流里标题已直接写成中文；JS 层只补“没有自定义标题”的节点，不覆盖用户自己改的名字。
- 核心节点（`UNETLoader`、`VAEDecode` 等）刻意不翻，避免和 AIGODLIKE / DD-Translation 互相覆盖。

## 自检

```bash
curl -s --noproxy '*' http://127.0.0.1:8188/i18n | python -c "import json,sys;d=json.load(sys.stdin);print(json.dumps(d['zh']['nodeDefs'].get('MiniMaxH3ChainPlanModern'),ensure_ascii=False)[:200])"
```

浏览器里 `F12 → Console` 输入 `window.__P1_ZH` 应为 `v4`（投递层已加载）、`window.__P1_ZH_DOM` 应为 `v1`（面板层已加载）。

## 安装（给收到压缩包的人）

1. 把 `P1_ZhLang` 整个文件夹放进 `ComfyUI\custom_nodes\`
2. 重启 ComfyUI
3. 浏览器 `Ctrl+F5` 强制刷新一次

不用改界面语言设置，也不需要其它翻译插件。想恢复英文：删掉该目录即可（插件源码零改动）。

## 中文覆盖范围

| 层 | 管什么 |
|---|---|
| 词表（`locales/zh/nodeDefs.json`） | 27 类节点、184 个字段的节点标题与参数名（MiniMax H3 链引擎全家桶） |
| 投递层（`web/p1_zh_chain.js`） | 界面语言不是中文、或节点没有自定义标题时补上翻译 |
| 面板层（`web/p1_zh_dom.js`） | 插件自绘 HTML 面板：生产计划 / 导演台 / 镜头提示词编辑器 / **片段审核门 H3 Segment Review** |

## 已知边界

- 需要 `ComfyUI-MiniMaxH3-Contex-Loop` 配合；没装它也能装本包，只是看不到效果。
- 上游插件若改了英文原句，对应翻译会退回英文（不影响使用），补词条只改 `locales/zh/nodeDefs.json` 或 `p1_zh_dom.js`。
- 核心节点（`UNETLoader`、`VAEDecode` 等）刻意不翻，避免与 AIGODLIKE / DD-Translation 互相覆盖。
- 面板层只做“整串完全一致”的替换，不碰任何输入值。

## 自检

浏览器 `F12 → Console`：`window.__P1_ZH` 应为 `v4`，`window.__P1_ZH_DOM` 应为 `v1`。
