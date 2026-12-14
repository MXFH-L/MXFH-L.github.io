"""
tools/hexo.py — Hexo 编译与部署

完整的发布链路：
  hexo clean      → 清空旧产物
  hexo generate --bail → 构建静态网站，构建失败即停止
  hexo deploy     → 推到 GitHub Pages 部署分支
"""
from __future__ import annotations
import subprocess
from pathlib import Path

from .registry import make_tool
from .git import _run, source_head
from ..config import AgentConfig


_SITE_INPUTS = (
    "source", "themes", "scripts", "lib",
    ":(top,glob)_config*.yml", ":(top,glob)package*.json",
)


def _checked_source(root: Path) -> str:
    """发布使用整个站点，不能让其他暂存、未暂存或未跟踪的站点输入随之上线。"""
    status = _run(["git", "-c", "core.quotepath=false", "status", "--short",
                   "--no-renames", "--untracked-files=all", "--ignored=matching",
                   "--", *_SITE_INPUTS], root)
    if status.returncode:
        raise ValueError("无法检查网站源码。" + status.stderr.strip())
    if status.stdout:
        raise ValueError("网站源码还有未备份的改动，请先核对并提交推送。\n" + status.stdout[:1000])
    return source_head(root)


def _run_hexo(args: list[str], cwd: Path) -> subprocess.CompletedProcess:
    """使用项目安装的 Hexo，避免依赖全局 CLI 版本或平台特定的 shell。"""
    return subprocess.run(
        ["node", "node_modules/hexo/bin/hexo", *args],
        cwd=cwd,
        capture_output=True, text=True,
        encoding="utf-8", errors="replace",
    )


def build_hexo_tools(cfg: AgentConfig) -> list:

    @make_tool(
        name="hexo_deploy",
        description=(
            "将整个网站（包括文章与公开汇报）构建并部署到 GitHub Pages。"
            "执行前必须确保网站源码无额外改动，source 已推送到上游，且用户已单独确认此次部署。"
        ),
        input_schema={"type": "object", "properties": {}},
        requires_approval=True,
    )
    def hexo_deploy() -> dict:
        log_steps: list[str] = []
        try:
            sha = _checked_source(cfg.blog_root)
        except ValueError as exc:
            return {"success": False, "stage": "preflight", "error": str(exc), "steps": log_steps}

        # 1. clean
        r = _run_hexo(["clean"], cfg.blog_root)
        log_steps.append(f"clean: {'OK' if r.returncode == 0 else 'FAIL'}")
        if r.returncode != 0:
            return {
                "success": False,
                "stage": "clean",
                "error": (r.stderr or r.stdout)[:500],
                "steps": log_steps,
            }

        # 2. generate
        r = _run_hexo(["generate", "--bail"], cfg.blog_root)
        log_steps.append(f"generate: {'OK' if r.returncode == 0 else 'FAIL'}")
        if r.returncode != 0:
            return {
                "success": False,
                "stage": "generate",
                "error": (r.stderr or r.stdout)[:500],
                "steps": log_steps,
            }

        # 构建过程中可能有人编辑了内容或切换了提交。
        try:
            if _checked_source(cfg.blog_root) != sha:
                raise ValueError("构建期间 source 已变更，取消部署。")
        except ValueError as exc:
            return {"success": False, "stage": "recheck", "error": str(exc), "steps": log_steps}

        # 3. deploy
        r = _run_hexo(["deploy"], cfg.blog_root)
        log_steps.append(f"deploy: {'OK' if r.returncode == 0 else 'FAIL'}")
        if r.returncode != 0:
            return {
                "success": False,
                "stage": "deploy",
                "error": (r.stderr or r.stdout)[:500],
                "steps": log_steps,
            }

        return {
            "success": True,
            "sha": sha,
            "steps": log_steps,
            "message": (
                f"Hexo 部署完成！约 1~2 分钟后可访问 {cfg.site_url} 查看更新。"
            ),
        }

    @make_tool(
        name="hexo_generate",
        description=(
            "在本地构建文章和公开汇报（不部署），用于检查页面渲染是否正常。"
            "产物在 public/ 目录下。"
        ),
        input_schema={"type": "object", "properties": {}},
    )
    def hexo_generate() -> dict:
        r = _run_hexo(["generate", "--bail"], cfg.blog_root)
        if r.returncode != 0:
            return {
                "success": False,
                "error": (r.stderr or r.stdout)[:500],
            }
        # 提取关键信息（generated 文件数）
        return {
            "success": True,
            "output_tail": r.stdout.splitlines()[-10:] if r.stdout else [],
        }

    return [hexo_deploy, hexo_generate]
