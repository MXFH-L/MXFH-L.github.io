"""将本地汇报管理接入智能体。使用同一个 Python 模块，不将模型参数拼接成命令。"""
from functools import lru_cache
from pathlib import Path
import runpy

from .registry import make_tool


def build_report_tools(cfg):
    pending = {}
    base = Path(__file__).resolve().parents[2]

    @lru_cache(maxsize=1)
    def load():
        # 仓库内和同级部署副本共用实现，实际数据目录始终由 cfg.blog_root 决定。
        for parent in (base, base.parent / "hexo-source", cfg.blog_root):
            script = parent / "tools" / "reports.py"
            if script.is_file():
                return runpy.run_path(str(script))["agent_request"]
        raise FileNotFoundError

    def tool(action, help_text, fields="", required=()):
        schema = {key: {"type": "boolean" if key in ("public", "update") else "string"}
                  for key in fields.split()}

        @make_tool(name="report_" + action, description=help_text,
                   input_schema={"type": "object", "properties": schema, "required": list(required),
                                 "additionalProperties": False},
                   requires_approval=action == "prepare_confirm")
        def invoke(**kwargs):
            if (not set(required).issubset(kwargs) or set(kwargs) - set(schema)
                    or any(type(value) is not (bool if schema[key]["type"] == "boolean" else str)
                           for key, value in kwargs.items())):
                return {"success": False, "error": "请检查参数名称和类型"}
            try:
                request = load()
            except (FileNotFoundError, ImportError):
                return {"success": False, "error": "请检查 tools/reports.py 和 PyYAML 安装"}
            return request(cfg.blog_root, pending, action, kwargs)

        return invoke

    slug = ("slug",)
    return [
        tool("list", "列出草稿和公开源的目录名、日期与标题。"),
        tool("create", "在仓库外创建 HTML 草稿，不覆盖已有目录。slug 用小写字母、数字和短横线。",
             "slug title date type description", ("slug", "title")),
        tool("validate", "校验引用文件，review 是需人工核对的截图和二维码。public=true 检查公开源。",
             "slug public", slug),
        tool("preview", "返回已检查的本地 HTML 入口路径。public=true 查看公开源。不会启动服务器。",
             "slug public", slug),
        tool("prepare", "仅预演公开源清单。日期 YYYY-MM-DD，更新加 update=true。向用户说明清单与 review 风险。",
             "slug date update", slug),
        tool("prepare_confirm", "经审批后用上次预演的相同参数写入公开源。更新会备份旧版。不会推送或部署。",
             "slug date update", slug),
    ]
