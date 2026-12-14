"""
subagents/publisher.py — 发布专员

只能调用只读工具检查文件与 Git 状态，
真正的 git_commit_push 由主协调者直接执行（受审批门拦截）。
这样设计是为了让"决定是否发布"始终由主流程统一控制。
"""
from __future__ import annotations

from .base import Subagent


class PublisherSubagent(Subagent):

    @property
    def name(self) -> str:
        return "publisher"

    @property
    def allowed_tools(self) -> list[str]:
        # 发布动作由主协调者集中控制
        return ["git_status", "git_current_sha", "list_posts", "report_validate"]

    @property
    def system_prompt(self) -> str:
        return (
            "你是「梦醒繁花落」博客的发布专员。\n"
            "只负责发布前的检查与摘要。\n\n"
            "## 工作流程\n"
            "1. 用 git_status 核对改动，按用户要求逐个选择 source/_posts 中的文章、"
            "source/images 中的配图和 source/reports 中的公开汇报文件。"
            "将全部选中的文件路径写入 artifacts，使用仓库相对路径和 / 分隔符，禁止目录或通配符。\n"
            "2. 文章用 list_posts 核实，汇报用 report_validate 指定 slug 和 public=true 核对公开源的入口和资源清单。"
            "列出本次未选择的其他网站改动，这些改动会阻止整站部署。\n"
            "3. 用 git_current_sha 记录当前 SHA，供核对变更使用。\n"
            "4. 摘要写明待推送内容、删除的旧资源和建议的 commit 信息。\n"
            "5. 主智能体需展示完整文件清单并获确认，才能传入 paths 调用 git_commit_push。"
            "源码推送成功后须另外确认 hexo_deploy，未确认不得上线。\n\n"
            "## 禁止\n"
            "- 不能调用 git_commit_push（发布动作由主协调者集中控制）\n"
        )
