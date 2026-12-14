"""Failure tests never run Git or contact a model."""
import subprocess
import tempfile
from types import SimpleNamespace
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

from blog_agent.config import AgentConfig
from blog_agent.core.coordinator import Coordinator
from blog_agent.harness.state import AgentState, StateStore
from blog_agent.safety.rollback import RollbackManager
from blog_agent.tools.git import build_git_tools
from blog_agent.subagents.publisher import PublisherSubagent
from blog_agent.utils.exceptions import AgentError


class FailureTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.coord = Coordinator.__new__(Coordinator)
        self.coord.state_store = StateStore(self.root / "state.json")
        self.coord.rollback = RollbackManager(self.root)
        self.coord.loop = Mock()
        self.coord.todo_store = Mock()

    @patch("subprocess.run")
    def test_failure_keeps_both_preexisting_and_new_work(self, run):
        sha = "9" * 40
        run.return_value = subprocess.CompletedProcess([], 0, sha + "\n", "")
        original = self.root / "_config.yml"
        original.write_text("local edits")
        draft = self.root / "source/_posts/unfinished.md"

        def fail(*args):
            self.assertEqual(self.coord.state_store.load().last_safe_commit, sha)
            draft.parent.mkdir(parents=True)
            draft.write_text("new draft")
            raise AgentError("test error")

        self.coord.loop.run.side_effect = fail
        with self.assertLogs(level="ERROR"):
            outcome = self.coord.handle_task("test")
        self.assertFalse(outcome.success)
        self.assertIn("未自动回滚", outcome.final_message)
        self.assertIn(sha, outcome.final_message)
        state = self.coord.state_store.load()
        self.assertEqual(state.last_safe_commit, sha)
        self.assertEqual(state.task_history[-1].status, "failed")
        self.assertEqual(original.read_text(), "local edits")
        self.assertEqual(draft.read_text(), "new draft")
        self.coord.todo_store.clear.assert_not_called()
        self.assertEqual([c.args[0] for c in run.call_args_list], [["git", "rev-parse", "HEAD"]])

    @patch("subprocess.run")
    def test_missing_git_does_not_reuse_a_stale_anchor(self, run):
        self.coord.state_store.save(AgentState(last_safe_commit="stale"))
        run.side_effect = FileNotFoundError("git")
        self.coord.loop.run.side_effect = AgentError("test error")
        with self.assertLogs(level="WARNING"):
            outcome = self.coord.handle_task("test")
        self.assertIn("未取得任务开始时的提交", outcome.final_message)
        self.assertNotIn("stale", outcome.final_message)
        self.assertIsNone(self.coord.state_store.load().last_safe_commit)
        run.assert_called_once()

    def test_model_has_no_hard_reset_tool(self):
        tools = build_git_tools(AgentConfig(blog_root=self.root, api_key=""))
        self.assertNotIn("git_reset_hard", {tool.name for tool in tools})

    def test_publisher_cannot_write_or_execute_approval_tools(self):
        cfg = AgentConfig(blog_root=self.root, api_key="")
        client, registry = Mock(), Mock()
        client.messages.create.return_value = SimpleNamespace(
            stop_reason="tool_use",
            content=[SimpleNamespace(type="tool_use", id=name, name=name, input={})
                     for name in ("report_prepare_confirm", "git_commit_push", "hexo_deploy", "git_status")])
        registry.get.return_value.requires_approval = True
        PublisherSubagent(cfg, client, registry).run("test", max_iterations=1)
        registry.execute.assert_not_called()
        registry.get.assert_called_once_with("git_status")


if __name__ == "__main__":
    unittest.main()
