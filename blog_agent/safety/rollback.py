"""只读记录任务前的 Git 提交，失败时保留工作区以供检查。"""
from __future__ import annotations
import subprocess
from pathlib import Path

from ..utils.logging import get_logger

log = get_logger(__name__)


class RollbackManager:
    """保留现有类名和 snapshot 接口。任务起始 SHA 由状态存储持久化。"""

    def __init__(self, blog_root: Path):
        self.blog_root = blog_root

    def snapshot(self) -> str | None:
        """查询当前 HEAD，Git 不可用时也保留工作区。"""
        try:
            r = subprocess.run(
                ["git", "rev-parse", "HEAD"],
                cwd=self.blog_root, capture_output=True, text=True,
                encoding="utf-8", errors="replace",
            )
        except OSError as exc:
            log.warning("无法读取 Git 提交：%s", exc)
            return None
        if r.returncode or not r.stdout.strip():
            log.warning("无法获取任务起始提交。")
            return None
        return r.stdout.strip()
