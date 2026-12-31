// P1 中文化 · 投递层（v4）
// ---------------------------------------------------------------------------
// 翻译表只有一份：custom_nodes/P1_ZhLang/locales/zh/nodeDefs.json
// （ComfyUI 官方 /i18n 端点读它；界面语言选「中文」时由官方自动应用）
//
// 本文件只补两种官方管不到的场景：
//   1) 客户界面语言不是中文 —— 官方不会应用 zh 表，这里把同一份表补上去；
//   2) 没有自定义标题的节点 —— 补中文标题。
// 它不内联任何中文词条；词条都在 locales/zh/nodeDefs.json。
//
// 不改第三方插件任何文件；删除本目录即完全恢复英文。
// ---------------------------------------------------------------------------

import { app } from "../../scripts/app.js";
import { api } from "../../scripts/api.js";

const EN_DISPLAY = {}; // class -> 插件自己的英文显示名（用来判断标题是不是默认值）
let TABLE = null;

async function table() {
  if (TABLE) return TABLE;
  TABLE = {};
  try {
    const res = await api.fetchApi("/i18n", { cache: "no-store" });
    if (res.ok) {
      const all = await res.json();
      TABLE = all?.zh?.nodeDefs ?? all?.["zh-CN"]?.nodeDefs ?? {};
    }
  } catch (e) {
    console.warn("[P1中文] 读取 /i18n 失败（ComfyUI 版本过旧？）", e);
  }
  const n = Object.keys(TABLE).length;
  if (n) console.log("[P1中文] v4 已启用，翻译表覆盖 " + n + " 种节点");
  else console.warn("[P1中文] 翻译表为空：检查 locales/zh/nodeDefs.json");
  return TABLE;
}

function apply(node, tbl) {
  if (!node) return;
  const key = node.comfyClass || node.type;
  const t = tbl[key];
  if (!t) return;
  try {
    const own = node.title;
    const isDefault = !own || own === node.type || own === EN_DISPLAY[key];
    if (t.display_name && isDefault) node.title = t.display_name;
    for (const w of node.widgets ?? []) {
      const zh = t.inputs?.[w.name]?.name;
      if (!zh) continue;
      w.label = zh;
      if (w.options) w.options.label = zh;
    }
    for (const slot of node.inputs ?? []) {
      const zh = t.inputs?.[slot?.name]?.name;
      if (zh) slot.localized_name = zh;
    }
    node.setDirtyCanvas?.(true, true);
  } catch (e) {
    console.warn("[P1中文] 应用失败", key, e);
  }
}

async function applyNode(node) {
  apply(node, await table());
}

function patchProto(proto) {
  if (!proto || proto.__p1zh) return;
  proto.__p1zh = true;
  for (const hook of ["onNodeCreated", "onConfigure"]) {
    const orig = proto[hook];
    proto[hook] = function (...args) {
      const r = orig?.apply(this, args);
      queueMicrotask(() => applyNode(this));
      return r;
    };
  }
}

app.registerExtension({
  name: "P1.ZhLang.ChainAndRefPacks",
  async beforeRegisterNodeDef(nodeType, nodeData) {
    const key = nodeData?.name;
    if (!key) return;
    EN_DISPLAY[key] = nodeData?.display_name ?? key;
    const tbl = await table();
    if (key in tbl) patchProto(nodeType.prototype);
  },
  nodeCreated(node) {
    queueMicrotask(() => applyNode(node));
    setTimeout(() => applyNode(node), 300);
  },
  loadedGraphNode(node) {
    applyNode(node);
    setTimeout(() => applyNode(node), 300);
  },
  async setup() {
    const tbl = await table();
    // 兜底 1：给已注册类型的原型补打补丁
    const reg = globalThis.LiteGraph?.registered_node_types ?? {};
    for (const [name, def] of Object.entries(reg)) {
      if (name in tbl) patchProto(def?.prototype ?? def);
    }
    // 兜底 2：画布上已有的节点
    const sweep = () => {
      for (const node of app.graph?._nodes ?? []) apply(node, tbl);
    };
    sweep();
    setTimeout(sweep, 800);
    setTimeout(sweep, 2000);
    window.__P1_ZH = "v4";
  },
});
