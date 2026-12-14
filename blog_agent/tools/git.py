"""
tools/git.py — Git 工具

对应"Git 版本控制集成"。
git_commit_push 标记 requires_approval=True，由 safety/approval 拦截。
"""
from __future__ import annotations
import re
import subprocess
from pathlib import Path

from .registry import make_tool
from ..config import AgentConfig


_IMAGES = {".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg", ".gif", ".ico"}
_ASSETS = _IMAGES | {
    ".css", ".js", ".mjs", ".json", ".mp4", ".webm", ".mp3", ".ogg", ".wav",
    ".vtt", ".woff", ".woff2", ".ttf", ".otf", ".pdf",
}


def _content_file(path: str, root: Path) -> bool:
    """只认仓库相对路径。目录、隐藏文件、符号链接和 Git 通配符均不可提交。"""
    if not isinstance(path, str) or not path.isprintable() or re.search(r'[\\:*?"<>|#]', path):
        return False
    parts = path.split("/")
    if any(not p or p.startswith(".") or p.endswith((" ", ".")) or
           p.lower() in ("__pycache__", "node_modules") for p in parts):
        return False
    target = root / path
    suffix = target.suffix.lower()
    if parts[:2] == ["source", "_posts"]:
        allowed = len(parts) == 3 and suffix == ".md"
    elif parts[:2] == ["source", "images"]:
        allowed = suffix in _IMAGES
    elif parts[:2] == ["source", "reports"] and len(parts) >= 4:
        slug = parts[2]
        if (not re.fullmatch("[a-z0-9]+(?:-[a-z0-9]+)*", slug)
                or re.fullmatch("con|prn|aux|nul|com[1-9]|lpt[1-9]", slug)):
            return False
        allowed = (len(parts) == 4 and parts[3] in ("info.yml", "index.html")) or (
            len(parts) >= 5 and parts[3] == "assets" and suffix in _ASSETS)
    else:
        return False
    if not allowed or target.is_symlink() or target.resolve() != root.resolve() / path:
        return False
    # 更新汇报时可以显式清理已删除的旧资源。实际变更由下方 Git 状态核对。
    return target.is_file() or (parts[1] == "reports" and parts[3] == "assets"
                                and not target.exists())


def _run(cmd: list[str], cwd: Path) -> subprocess.CompletedProcess:
    # Windows 上 git 默认输出可能不是 UTF-8；errors="replace" 防止解码崩溃
    return subprocess.run(
        cmd, cwd=cwd,
        capture_output=True, text=True,
        encoding="utf-8", errors="replace",
    )


def source_head(root: Path) -> str:
    """核实远端 source，避免 git push 顺带发送未审批的旧提交，或部署未备份的代码。"""
    branch = _run(["git", "branch", "--show-current"], root)
    if branch.returncode or branch.stdout.strip() != "source":
        raise ValueError("请先检查博客仓库，当前分支必须为 source。")
    local = _run(["git", "rev-parse", "HEAD"], root)
    if local.returncode or not local.stdout.strip():
        raise ValueError("无法确定本地 HEAD。")
    remote = _run(["git", "ls-remote", "--exit-code", "origin", "refs/heads/source"], root)
    if remote.returncode or not remote.stdout.strip():
        raise ValueError("无法核实远端 source 分支。请检查网络与 Git 访问权限。")
    sha = local.stdout.strip()
    if remote.stdout.split()[0] != sha:
        raise ValueError("本地 HEAD 与远端 source 不同，请先检查未推送或未同步的提交。")
    return sha


def build_git_tools(cfg: AgentConfig) -> list:

    @make_tool(
        name="git_status",
        description="查看当前 Git 仓库的修改状态（哪些文件被修改/新增）。只读。",
        input_schema={"type": "object", "properties": {}},
    )
    def git_status() -> dict:
        r = _run(["git", "-c", "core.quotepath=false", "status", "--short",
                  "--no-renames", "--untracked-files=all"], cfg.blog_root)
        if r.returncode != 0:
            return {"success": False, "error": r.stderr.strip()}
        lines = [l for l in r.stdout.splitlines() if l.strip()]
        return {"success": True, "changes": lines, "clean": not lines}

    @make_tool(
        name="git_current_sha",
        description="获取当前 HEAD 的 commit SHA，供后续核对变更。",
        input_schema={"type": "object", "properties": {}},
    )
    def git_current_sha() -> dict:
        r = _run(["git", "rev-parse", "HEAD"], cfg.blog_root)
        if r.returncode != 0:
            return {"success": False, "error": r.stderr.strip()}
        return {"success": True, "sha": r.stdout.strip()}

    @make_tool(
        name="git_commit_push",
        description=(
            "仅提交 paths 明确列出的文章、图片和公开汇报文件，推送到 origin/source。"
            "调用前必须向用户展示完整清单并获得确认。网站更新需另外审批 hexo_deploy。"
        ),
        input_schema={
            "type": "object",
            "properties": {
                "commit_message": {"type": "string", "description": "Git commit 信息（中文亦可）"},
                "paths": {
                    "type": "array", "items": {"type": "string"}, "minItems": 1,
                    "uniqueItems": True,
                    "description": "git_status 中逐个选定的仓库相对文件路径，用 / 分隔，不能传目录。",
                },
            },
            "required": ["commit_message", "paths"],
        },
        requires_approval=True,
    )
    def git_commit_push(commit_message: str, paths: list[str] | None = None) -> dict:
        root = cfg.blog_root
        if not isinstance(paths, list) or not paths or not commit_message.strip():
            return {"success": False, "stage": "selection", "error": "请提供提交信息和明确的文件清单 paths。"}
        for path in paths:
            if not _content_file(path, root):
                return {"success": False, "stage": "selection", "error": f"不允许提交该路径：{path}"}

        git = ["git", "--literal-pathspecs"]
        status = _run([*git, "status", "--porcelain=v1", "-z", "--no-renames",
                       "--untracked-files=all", "--", *paths], root)
        if status.returncode:
            return {"success": False, "stage": "status", "error": status.stderr.strip()}
        changes = {row[3:]: row[:2] for row in status.stdout.split("\0") if row}
        if not changes:
            return {"success": False, "stage": "no_changes", "error": "所选文件没有改动，未提交或推送。"}
        if changes.keys() != set(paths):
            return {"success": False, "stage": "selection", "error": "实际变动与清单不同，请核对 git_status。"}
        for path, state in changes.items():
            if state not in ("??", " M", "M ", "A ", " A", " D", "D "):
                return {"success": False, "stage": "status",
                        "error": f"所选文件存在部分暂存、冲突或类型变化，请核对：{path}"}

        try:
            base = source_head(root)
        except ValueError as exc:
            return {"success": False, "stage": "source", "error": str(exc)}

        # --only 保留其余暂存内容。新文件只需标记 intent-to-add，让 Git 能识别路径。
        new = [path for path, state in changes.items() if state == "??"]
        if new:
            r = _run([*git, "add", "--intent-to-add", "--", *new], root)
            if r.returncode:
                return {"success": False, "stage": "add", "error": r.stderr.strip()}
        r = _run([*git, "commit", "--only", "-m", commit_message, "--", *paths], root)
        if r.returncode:
            return {"success": False, "stage": "commit", "error": (r.stderr or r.stdout).strip()}

        head = _run(["git", "rev-parse", "HEAD"], root)
        sha = head.stdout.strip()
        if head.returncode or not sha or sha == base:
            return {"success": False, "stage": "verify", "error": "无法确认本地新提交，未推送。"}
        diff = _run(["git", "diff", "--name-only", "-z", "--no-renames", base, sha], root)
        if diff.returncode or set(diff.stdout.rstrip("\0").split("\0")) != set(paths):
            return {"success": False, "stage": "verify", "sha": sha,
                    "error": "本地提交的文件与审批清单不符，未推送。请检查该提交。"}
        r = _run(["git", "push", "origin", f"{sha}:refs/heads/source"], root)
        if r.returncode:
            return {"success": False, "stage": "push", "sha": sha,
                    "error": "已在本地提交，未确认远端更新，请核对后再推送。" + r.stderr.strip()}

        return {
            "success": True,
            "sha": sha,
            "paths": paths,
            "message": "源码已推送到 source 分支。网站尚未部署，请单独审批 hexo_deploy。",
        }

    return [git_status, git_current_sha, git_commit_push]
