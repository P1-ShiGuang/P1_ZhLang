"""P1 中文化扩展（前端 JS + 官方 locales 词条，不含任何节点逻辑）。

结构：
  locales/zh/nodeDefs.json  唯一翻译表（节点名 + 输入标签），走 ComfyUI 官方 /i18n 端点，
                            界面语言选「中文」时由官方自动应用；
  web/p1_zh_chain.js        投递层：界面不是中文、或节点没有自定义标题时，把同一份表补上；
  web/p1_zh_dom.js          面板文字层：插件自绘 HTML 面板（生产计划/导演台等）官方管不到，
                            只能在 DOM 上整串替换。

不改动第三方插件源码，删掉本目录即完全恢复英文。
维护：新增/修改翻译只改 locales/zh/nodeDefs.json 一处。
"""

NODE_CLASS_MAPPINGS = {}
NODE_DISPLAY_NAME_MAPPINGS = {}

WEB_DIRECTORY = "./web"

__all__ = ["NODE_CLASS_MAPPINGS", "NODE_DISPLAY_NAME_MAPPINGS", "WEB_DIRECTORY"]
