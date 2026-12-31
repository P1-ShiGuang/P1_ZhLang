// P1 中文化 · 面板文字层
// 有些节点（生产计划 / 导演台 / 镜头提示词编辑器）的界面不是 ComfyUI 控件，
// 而是插件自己用 JS 画出来的 HTML 面板。改控件标签对它们无效，
// 所以这里在 DOM 层做「整串精确替换」：只换完全相同的整段文字，不碰任何输入值。

const STRICT = {
  // ===== 顶部 / 折叠 =====
  "MiniMax H3 Modern Plan": "MiniMax H3 生产计划",
  "MiniMax H3 Plan Studio": "MiniMax H3 导演台",
  "MiniMax H3 Scene Plan": "MiniMax H3 场景计划",
  "MiniMax H3 Scene Prompt Editor": "MiniMax H3 镜头提示词编辑器",
  "Plan settings": "计划设置",
  "Hide settings": "收起设置",
  "Show advanced": "展开高级",
  "Hide advanced": "收起高级",
  "Continuity and audio live in Generation Profile.": "衔接方式与音频在「生成策略」节点里设置。",
  "Generation Profile connected": "已连接生成策略",
  "Generation Profile required": "需要先连接生成策略",
  "Generation Profile": "生成策略",
  "Output": "输出",
  "Raw JSON": "原始 JSON",
  "Hide raw JSON": "收起原始 JSON",
  "Raw JSON escape hatch": "原始 JSON 应急编辑",
  "Apply JSON": "应用 JSON",
  "Apply repaired JSON": "应用修复后的 JSON",
  "Apply anyway…": "仍然应用…",
  "Copy plan JSON": "复制计划 JSON",
  "Download this plan as JSON": "下载计划 JSON",
  "Load .json": "载入 .json",
  "Save .json": "保存 .json",
  "Load a plan JSON file": "载入计划 JSON 文件",
  "Collapse all": "全部收起",
  "Expand all": "全部展开",
  "Collapse all scene cards": "收起所有场景卡",
  "Expand all scene cards": "展开所有场景卡",
  "Collapse chapter": "收起章节",
  "Expand chapter": "展开章节",
  "Collapse global prompt": "收起全局提示词",
  "Expand global prompt": "展开全局提示词",
  "Collapse scene": "收起场景",
  "Expand scene": "展开场景",
  "Scroll to bottom": "↓ 滚到底部",
  "↓ Scroll to bottom": "↓ 滚到底部",
  "Upgrade to Modern Plan…": "升级到新版计划…",

  // ===== 四个分区标题 =====
  "Project": "项目",
  "Run identity and canvas": "运行标识与画布",
  "Canvas & context fitting": "画布与上下文",
  "Generation defaults": "生成默认值",
  "Delivery": "交付",
  "Plan-wide scene defaults": "全计划通用默认值",
  "Shared prompt": "共享提示词",
  "No shared prompt": "没有共享提示词",
  "Shared prompt active (unchanged)": "共享提示词已启用（未改动）",

  // ===== 字段名 =====
  "Run name": "运行名",
  "Generation fingerprint": "版本指纹",
  "Width": "宽",
  "Height": "高",
  "Context encoding": "上下文编码",
  "Context fit": "上下文适配",
  "Default seconds": "默认每段秒数",
  "Default steps": "默认步数",
  "Base seed": "基础种子",
  "Scene MP4 quality (CRF)": "场景 MP4 画质（CRF）",
  "Segment CRF": "片段画质（CRF）",
  "Default crossfade frames": "默认交叉淡化帧数",
  "Default blend frames": "默认混合帧数",
  "Final assembly crossfade frames": "最终合成交叉淡化帧数",
  "Duration (s)": "时长（秒）",
  "Seconds": "秒",
  "Length": "帧数",
  "Exact frames": "精确帧数",
  "Seed": "种子",
  "Scene seed": "场景种子",
  "Fixed scene seed": "固定场景种子",
  "Scene prompt seed": "场景提示词种子",
  "Prompt seed": "提示词种子",
  "Scene ID": "场景编号",
  "Scene prompt": "场景提示词",
  "Scene prompt take": "场景提示词版本",
  "Scene LoRA route": "场景 LoRA 路线",
  "LoRA route": "LoRA 路线",
  "Prompt alternatives": "备选提示词",
  "Alternate prompt": "备选提示词",
  "Source reference": "源参考",
  "Generated audio": "生成的音频",
  "Generated continuity": "生成的衔接",
  "Source + generated continuity": "源 + 生成的衔接",
  "Chain continuity": "链条衔接",
  "Incoming transition": "入场过渡",
  "Visual context": "画面上下文",
  "Visual context source": "画面上下文来源",
  "Context block 1 source": "上下文块 1 来源",
  "Audio context": "音频上下文",
  "Audio context extract": "音频上下文片段",
  "Audio context total": "音频上下文总量",
  "Audio mode": "音频模式",
  "Audio file start (seconds)": "音频起始位置（秒）",
  "Lock source audio": "锁定源音频",
  "Lip-sync": "对口型",
  "Lip-sync source · this scene only": "对口型来源 · 仅本场景",
  "Boundary spatial proxy": "接缝空间代理",
  "Boundary implementation": "接缝实现方式",
  "Continuation implementation": "续接实现方式",
  "Advanced implementation": "高级实现",
  "Advanced visual context": "高级画面上下文",
  "Advanced audio context": "高级音频上下文",
  "Composed total / split": "合成总量 / 切分",
  "Dual extract split": "双向提取切分",
  "Anchor placement": "锚定位置",
  "Picture context": "图片上下文",
  "Picture context total": "图片上下文总量",
  "Picture blocks": "图片块",
  "Editorial start": "剪辑起点",
  "Timeline offset (s)": "时间轴偏移（秒）",
  "Label": "标签",
  "Sections": "分区",
  "Settings": "设置",
  "Resolution": "分辨率",

  // ===== 场景卡 =====
  "Basic prompt (plain language)": "基础提示词（大白话）",
  "Basic prompt (plain language, optimized separately)": "基础提示词（大白话，另行优化）",
  "Scene prompt (optional with shared prompt)": "场景提示词（有共享提示词时可留空）",
  "Plan default": "用计划默认",
  "Inherit from Plan": "继承计划",
  "Uses the Plan node default.": "使用计划节点的默认值。",
  "Steps override (blank = Plan default)": "步数覆盖（留空＝计划默认）",
  "Use default steps for all scenes": "所有场景都用默认步数",
  "Blank = stable derived seed": "留空 = 稳定的派生种子",
  "Stable derived": "稳定派生",
  "Stable derived seed": "稳定派生种子",
  "Use derived": "使用派生值",
  "New random": "换一个随机",
  "Randomize each queue": "每次排队随机",
  "Add": "添加",
  "Duplicate": "复制一份",
  "Delete": "删除",
  "Copy": "复制",
  "Archive": "归档",
  "Restore": "恢复",
  "Archived": "已归档",
  "Hide archived": "隐藏已归档",
  "Active": "使用中",
  "Inactive": "未启用",
  "Used in final cut": "已用于成片",
  "Original": "原始",
  "Draft": "草稿",
  "Applied": "已应用",
  "Copied": "已复制",
  "Restore local draft": "恢复本地草稿",
  "Discard": "放弃",
  "Fork here": "从这里分叉",
  "Lock scene": "锁定场景",
  "Unlock scene": "解锁场景",
  "Save branch": "保存分支",
  "Update active branch": "更新当前分支",
  "Make project default": "设为项目默认",

  // ===== 增删场景 / 章节 =====
  "+ Add scene": "+ 添加场景",
  "+ Scene": "+ 场景",
  "+ Chapter": "+ 章节",
  "+ Empty branch": "+ 空分支",
  "Append a new scene": "追加一个新场景",
  "Append a new scene and select it": "追加新场景并选中",
  "Duplicate this scene": "复制这个场景",
  "Duplicate the selected scene": "复制选中的场景",
  "Delete this scene": "删除这个场景",
  "Delete chapter": "删除章节",
  "Chapter settings": "章节设置",
  "Chapter title": "章节标题",
  "Chapter notes": "章节备注",
  "Chapter resolution": "章节分辨率",
  "Untitled chapter": "未命名章节",
  "Play chapter": "播放本章",
  "Drag to reorder": "拖动可排序",
  "Final shot": "最后一个镜头",
  "Missing source scene": "缺少源场景",
  "Source scene": "源场景",

  // ===== 下拉选项 =====
  "Video · preserve motion": "视频 · 保留运动",
  "Video clip": "视频片段",
  "Picture only": "仅图片",
  "Frames · still anchors": "帧 · 静帧锚点",
  "Resize to canvas": "缩放到画布",
  "Resize directly": "直接改尺寸",
  "Preserve aspect + center crop": "保持比例 + 居中裁切",
  "Preserve ratio + center crop": "保持比例 + 居中裁切",
  "Fit": "适配",
  "Full": "完整",
  "On": "开",
  "Off": "关",
  "Auto": "自动",
  "Auto · H3 mode": "自动 · H3 模式",
  "Head (tested)": "开头锚定（已验证）",
  "Tail (default)": "结尾锚定（默认）",
  "Masked AV": "遮罩续接（画面+音频）",
  "Masked AV · same shot": "遮罩续接 · 同一镜头",
  "Guide · new shot": "引导 · 新镜头",
  "Feathered AV": "羽化续接（画面+音频）",
  "Latent Guide": "latent 引导",
  "Detail Guide": "细节引导",
  "Detail Guide · color injection": "细节引导 · 注入色彩",
  "Tone Carry Guide": "色调延续引导",
  "Black gap": "黑场间隔",
  "Wipe": "划像",
  "Generated audio": "生成音频",
  "Dialogue over project track": "对白叠加在项目音轨上",
  "Source track": "源音轨",
  "Source track (scene muted)": "源音轨（本场景静音）",
  "Audio": "音频",
  "Dialogue": "对白",
  "Dialogue + voice": "对白 + 人声",
  "Navigate": "导航",
  "Normalize": "标准化",
  "Separate frames": "分离帧",
  "Player": "播放器",
  "Subtitles": "字幕",
  "Preview + SRT sidecar": "预览 + SRT 字幕文件",
  "Full timeline": "完整时间轴",
  "Project playhead": "项目播放头",
  "Timeline lock": "时间轴锁定",
  "Start at playhead": "从播放头开始",

  // ===== 提示词编辑器 =====
  "@ Reference": "@ 参考",
  "# Dialogue": "# 对白",
  "Prompt Assistant": "提示词助手",
  "Ask agent": "问助手",
  "Rich Scene Prompt Editor": "镜头提示词（增强编辑器）",
  "Scene Prompt Editor": "镜头提示词编辑器",
  "Off": "关",
  "S1 S2 multiple speakers": "S1 S2 多人说话",
  "Dialogue language marker": "对白语言标记",

  // ===== 状态条 =====
  "Editing…": "编辑中…",
  "Agent is drafting…": "助手正在写…",
  "Agent is working…": "助手正在处理…",
  "Stopping agent…": "正在停止助手…",
  "Opening…": "正在打开…",
  "Refresh": "刷新",
  "Refresh assets": "刷新资产",
  "Retry save": "重试保存",
  "Retry preview": "重试预览",
  "JSON applied": "JSON 已应用",
  "Completion saved to Plan": "补全已存进计划",
  "Saved to connected Plan": "已存进已连接的计划",
  "Synchronized with Plan": "与计划已同步",
  "Connected Plan": "已连接计划",
  "Standalone Plan Studio": "独立导演台",
};

// ===== 第二批：高级选项 / 动态状态文字 =====
Object.assign(STRICT, {
  "Base model": "基础模型",
  "Shortcuts: @ reference · # dialogue": "快捷键：@ 参考 · # 对白",
  "Visual Cut · No carried picture": "视觉切换 · 不带上一段画面",
  "Hard AV · Protected 39-frame AV prefix": "硬衔接 · 锁住前 39 帧画面+声音",
  "Guide · 22-frame RGB continuation": "引导 · 22 帧画面延续（换机位保站位）",
  "Soft AV · Hard picture with a short audio release": "软衔接 · 画面硬接 + 声音轻放",
  "Inherit · Off": "继承 · 关",
  "Custom · Advanced controls": "自定义 · 高级覆盖",
  "Inherit Chain Policy · Hard AV": "继承链路策略 · 硬衔接",
  "Inherit Chain Policy · Soft AV": "继承链路策略 · 软衔接",
  "Inherit Chain Policy · Guide": "继承链路策略 · 引导",
  "Inherit Chain Policy · Visual Cut": "继承链路策略 · 视觉切换",
  "Inherit Chain Policy · Off": "继承链路策略 · 关",
  "Inherit Chain Policy · On": "继承链路策略 · 开",
  "Rounded up to 17k+5.": "自动向上取整到合法帧数（17k+5）",
  "Inherit Chain Policy · off": "继承链路策略 · 关",
  "Inherit Chain Policy · on": "继承链路策略 · 开",
  "On · vocals drive this scene": "开 · 人声驱动本场景",
  "Off · no source-audio guidance": "关 · 不用源音频引导",
  "Custom · advanced audio controls": "自定义 · 高级音频控制",
  "On · use this source-track window as Ref2VA audio": "开 · 把这段源音轨当作 Ref2VA 音频",
  "Off · no source audio reference": "关 · 不引用源音频",
  "On · continue prior generated audio": "开 · 延续上一段生成的音频",
  "Off · generate an independent audio stream": "关 · 独立生成一条音频",
  "On · protect this exact source window": "开 · 保护这段精确的源窗口",
  "Off · leave target audio denoisable": "关 · 目标音频可继续去噪",
  "Off · native context": "关 · 原生上下文",
  "Off · one context block": "关 · 只用 1 个上下文块",
  "Existing Video Context (if connected)": "已有视频上下文（若已连接）",
  "0 · new visual": "0 · 新画面",
  "Plan default · masked_av": "计划默认 · 遮罩续接",
  "Tone Carry Guide · corrected RGB context": "色调延续引导 · 校正后的 RGB 上下文",
  "Latent Guide · direct generated latent": "latent 引导 · 直接用生成的 latent",
  "Detail AV · experimental latent taper": "实验性细节 AV · latent 过渡",
  "Drift-Control AV · schedule-matched mask": "漂移控制 AV · 调度匹配遮罩",
  "Color-Stable Drift AV · tapered scene-one latent delta": "色彩稳定漂移 AV · 场景一 latent 渐变量",
  "Feathered AV · experimental dual-stream feather": "羽化 AV · 实验性双流羽化",
  "Audio Feather AV · hard picture, soft sound": "音频羽化 AV · 画面硬接、声音柔和",
  "Low-grid 5/6 proxy · Guide": "低网格 5/6 代理 · 引导",
  "Latent 5/6 proxy · AV": "latent 5/6 代理 · AV",
  "Edits are serialized into plan_json; connect plan_json_input for an external override.":
    "编辑内容会写进 plan_json；要用外部覆盖就接 plan_json_input。",
  "UI inspiration: nkxx188": "界面灵感：nkxx188",
  "Scene settings": "场景设置",
  "Raw JSON navigation": "原始 JSON 导航",
  "Sections": "分区",
});

// ===== 第三批：214 片段审核门（H3 Segment Review）=====
Object.assign(STRICT, {
  "H3 Segment Review": "H3 片段审核",
  "waiting for segment…": "等待片段…",
  "waiting for segment...": "等待片段…",
  "Capture frame…": "抓取画面…",
  "Review the synchronized picture and sound, then choose an action.": "先看同步的画面和声音，再选择操作。",
  "Edit prompts in Scene Prompt Editor or Rich Scene Prompt Editor, then Retry or Reroll here.":
    "先到「镜头提示词编辑器」里改提示词，再回到这里重跑或换种子。",
  "Approve & continue": "通过并继续",
  "Retry scene / seed / length": "重跑本段（提示词 / 种子 / 时长）",
  "Reroll seed": "换种子重抽",
  "Approve & stop": "通过并停止",
  "Use this take & continue": "采用这一条并继续",
  "Use this take & stop batch": "采用这一条并停止本批",
  "Use this take & prepare resume": "采用这一条并准备续跑",
  "Accept now & continue": "立即采用并继续",
  "Keep saved": "保留存档",
  "Load checkpoint": "载入检查点",
  "Checkpoint history": "检查点历史",
  "Candidate": "候选",
  "Pending candidate reviews": "待审候选",
  "Generate next candidate": "生成下一条候选",
  "Pause candidate run": "暂停候选批次",
  "Resume from saved checkpoint": "从存档检查点续跑",
  "Restore & load": "恢复并载入",
  "Preview the next saved candidate.": "预览下一条已存候选。",
  "Preview the previous saved candidate.": "预览上一条已存候选。",
  "Drag vertically to resize the video preview. Double-click to reset.": "上下拖动调整预览高度，双击复位。",
  "Resize video preview": "调整预览大小",
  "Resizable saved-scene preview.": "可调整大小的已存片段预览。",
  "unknown time": "未知时间",
  "The loop will pause here after each saved segment.": "每存完一段，循环会在这里暂停。",
  "The loop will pause after each saved segment.": "每存完一段，循环会在这里暂停。",
  "Sending approval…": "正在提交“通过”…",
  "Sending retry decision…": "正在提交“重跑”…",
  "Sending stop decision…": "正在提交“停止”…",
  "Approval received — workflow resumed.": "已收到通过 — 工作流继续。",
  "Approval received — workflow is resuming and reloading the model stack.":
    "已收到通过 — 正在继续并重新载入模型。",
  "Stop accepted — assembling the partial video…": "已停止 — 正在合成部分成片…",
  "Stop accepted — assembling the partial video...": "已停止 — 正在合成部分成片…",
  "Stopped at the accepted checkpoint.": "已停在通过的检查点。",
  "This was the final scene.": "这是最后一段。",
  "Seed must be an integer.": "种子必须是整数。",
  "Duration must be a finite positive number of seconds.": "时长必须是大于 0 的秒数。",
  "Retry requires a scene prompt or shared prompt.": "重跑需要段提示词或共享提示词。",
  "No pending review is available for this project yet.": "这个项目还没有待审片段。",
  "No pending candidate batch was found for this run.": "本次运行没有待审候选批次。",
  "Refresh to discover saved scenes for this run.": "刷新以发现本次已存的片段。",
  "Refresh to find batches saved for later review.": "刷新以查找延迟审核的批次。",
  "Loading tags…": "正在载入标签…",
  "No tags yet.": "还没有标签。",
  "No matching tags.": "没有匹配的标签。",
  "Choose from existing tags": "从已有标签里选",
  "Save to Carousel": "保存到轮播",
  "Carousel project": "轮播项目",
  "Connect this Review Gate to an H3 Chain Plan and Loop Start.":
    "把审核门接到「H3 生产计划」和「循环开始」。",
  "No live review token is attached. Checking the server…": "没有实时审核令牌，正在检查服务端…",
  "Continuation submission was not confirmed. Check the queue before submitting again.":
    "续接提交未确认，再次提交前先看队列。",
  "Activating the selected saved lineage…": "正在启用选中的存档血统…",
  "Activating this checkpoint and cancelling the speculative take…": "正在启用该检查点并取消预跑的那一条…",
  "Resuming to generate the next candidate…": "继续生成下一条候选…",
  "Queuing a pause after the in-flight candidate…": "已安排在当前离线候选跑完后暂停…",
  "The Plan editor was updated.": "计划编辑器已更新。",
  "The Plan seed was updated.": "计划种子已更新。",
  // 审核门 - 续跑/存档相关的零散文字
  "Refresh": "刷新",
  "Review": "审核",
  "Cancel": "取消",
  "Delete": "删除",
  "This cannot be undone.": "此操作不可撤销。",
  "Refresh the Carousel to see it.": "刷新轮播就能看到。",
  "All saved scenes are listed. Only scenes before the selected resume position are restored.":
    "所有已存片段都列在这里；只会恢复所选续跑位置之前的片段。",
  "No usable predecessor checkpoint was found for a later scene.": "找不到可用于后续场景的前序检查点。",
  "Resume scene 2 — checkpoint 1 · s01": "续跑场景 2 — 检查点 1 · s01",
  "2 saved checkpoints found. Select the scene to resume.": "找到 2 个已存检查点，选择要续跑的场景。",
});

// 片段级翻译：处理「A · B」这种组合标签，以及 N frames / N total · a + b
function trPart(p) {
  const hit = STRICT[p];
  if (hit) return hit;
  let m;
  if ((m = p.match(/^(\d+) frames?$/))) return m[1] + " 帧";
  if ((m = p.match(/^(\d+)-frame (.+)$/))) {
    const tail = trPart(m[2]);
    return m[1] + " 帧" + (/^[A-Za-z]/.test(tail) ? " " : "") + tail;
  }
  if (p === "Plan default") return "计划默认";
  if (p === "Inherit Chain Policy") return "继承链路策略";
  if (p === "Hard AV") return "硬衔接";
  if (p === "Soft AV") return "软衔接";
  if (p === "Visual Cut") return "视觉切换";
  if (p === "Guide") return "引导";
  return p;
}

const SCOPE_SEL = '[class*="dom-widget"],[class*="h3c-"],[class*="h3studio-"],[class*="h3sp-"],[class*="h3pc-"],[class*="h3-"],[class*="h3r-"]';

// 动态文本：帧数、时长、场景数
const PATTERNS = [
  [/^(\d+)\s+raw\s*\/\s*(\d+)\s+delivered\s*·\s*([\d.]+)s$/, "原始 $1 / 交付 $2 · $3 秒"],
  [/^(\d+)\s+scenes?\s*·\s*(\d+)\s+delivered\s+frames\s*·\s*([\d.]+)s$/, "$1 个场景 · $2 交付帧 · $3 秒"],
  [/^Scene\s+(\d+)$/, "场景 $1"],
  [/^Chapter\s+(\d+)$/, "章节 $1"],
  [/^Shared prompt\s*—\s*(.+)$/, "共享提示词 —— $1"],
  [/^(\d+)\s+scenes?$/, "$1 个场景"],
  [/^Derived seed:\s*(\d+)$/, "派生种子：$1"],
  [/^(\d+)\s+total\s*·\s*(\d+)\s*\+\s*(\d+)$/, "共 $1 · $2 + $3"],
  [/^Scene\s+(\d+)\s*·\s*(s\d+)\s*·\s*same scene, separate window$/, "场景 $1 · $2 · 同场景另开窗口"],
  [/^Previous scene\s*·\s*(\d+)\s*(s\d+)$/, "上一场景 · $1 $2"],
  [/^Inherit Chain Policy\s*·\s*(.+)$/, "继承链路策略 · $1"],
  [/^Plan default\s*·\s*(.+)$/, "计划默认 · $1"],
  // 审核门（214）动态文字
  [/^Resume scene\s+(\d+)\s*—\s*checkpoint\s+(\d+)\s*·\s*(s\d+)$/, "续跑场景 $1 — 检查点 $2 · $3"],
  [/^(\d+)\s+saved checkpoints? found\. Select the scene to resume\.$/, "找到 $1 个已存检查点，选择要续跑的场景。"],
  [/^Candidate\s+(\d+)\s*\/\s*(\d+)$/, "候选 $1 / $2"],
];

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "INPUT", "TEXTAREA", "CODE", "PRE"]);

const zh = /[\u4e00-\u9fa5]/;

function translateText(raw) {
  const s = raw.trim();
  if (!s || zh.test(s)) return null;
  let out = STRICT[s];
  if (!out) {
    for (const [re, rep] of PATTERNS) {
      if (re.test(s)) {
        out = s.replace(re, rep);
        break;
      }
    }
  }
  if (!out && s.includes(" · ")) {
    const parts = s.split(" · ").map(trPart);
    const joined = parts.join(" · ");
    if (joined !== s) out = joined;
  }
  if (!out) {
    const one = trPart(s);
    if (one !== s) out = one;
  }
  if (!out || out === s) return null;
  return { from: raw, to: raw.replace(s, out) };
}

function inScope(el) {
  try {
    return !!(el && el.closest && el.closest(SCOPE_SEL));
  } catch {
    return false;
  }
}

function fixText(node) {
  const p = node.parentElement;
  if (!p || SKIP_TAGS.has(p.tagName)) return;
  if (p.closest?.("code,pre,.p1-zh-skip")) return;
  const r = translateText(node.nodeValue ?? "");
  if (!r) return;
  if (!inScope(p)) return;
  node.nodeValue = r.to;
}

function fixAttrs(el) {
  if (!el.getAttribute || !inScope(el)) return;
  for (const a of ["placeholder", "title"]) {
    const v = el.getAttribute(a);
    if (!v || zh.test(v)) continue;
    const r = translateText(v);
    if (r && r.to !== v) el.setAttribute(a, r.to);
  }
}

function walk(root) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    fixText(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  if (SKIP_TAGS.has(root.tagName)) return;
  if (root.hasAttribute?.("data-p1zh-done")) {
    // 已处理过的子树仍可能有新内容，继续往下但成本很低
  }
  fixAttrs(root);
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (SKIP_TAGS.has(n.parentElement?.tagName ?? "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  let t;
  while ((t = tw.nextNode())) fixText(t);
  for (const el of root.querySelectorAll?.("[placeholder],[title]") ?? []) fixAttrs(el);
}

let scheduled = false;
const pending = [];
function flush() {
  scheduled = false;
  const batch = pending.splice(0);
  for (const m of batch) {
    if (m.type === "characterData") fixText(m.target);
    else for (const n of m.addedNodes ?? []) walk(n);
  }
}
function enqueue(muts) {
  for (const m of muts) pending.push(m);
  if (scheduled) return;
  scheduled = true;
  // 用 setTimeout 而不是 requestAnimationFrame：标签页不可见时 rAF 会被浏览器节流甚至不触发
  setTimeout(flush, 20);
}

const obs = new MutationObserver(enqueue);

function start() {
  walk(document.body);
  obs.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  // 面板是异步渲染的，前 30 秒再补扫几次（成本极低，全是精确字符串比对）
  let n = 0;
  const iv = setInterval(() => {
    walk(document.body);
    if (++n > 20) clearInterval(iv);
  }, 1500);
  window.__P1_ZH_WALK = () => {
    walk(document.body);
    return "walked";
  };
  console.log("[P1中文] 面板文字层已启用（严格范围内替换）");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => setTimeout(start, 800));
} else {
  setTimeout(start, 800);
}

window.__P1_ZH_DOM = "v1";
