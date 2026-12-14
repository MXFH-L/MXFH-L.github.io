"""Exercises production approval gates and commands without running Git, Hexo or a network client."""
import io
import subprocess
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

from blog_agent.config import AgentConfig
from blog_agent.safety.approval import CLIApprovalGate
from blog_agent.tools.git import build_git_tools
from blog_agent.tools.hexo import build_hexo_tools


POST = "source/_posts/2026-10-20-fan-yue.md"
IMAGE = "source/images/图 1.png"
REPORT = "source/reports/wecom-team/"
OLD = "1" * 40
NEW = "2" * 40
HEXO = ["node", "node_modules/hexo/bin/hexo"]


def result(stdout="", error=""):
    return subprocess.CompletedProcess([], 1 if error else 0, stdout, error)


class PublishTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        self.files = [POST, IMAGE, REPORT + "info.yml", REPORT + "index.html",
                      REPORT + "assets/figures/1.webp"]
        for path in self.files + [".env", ".agent/state.json", REPORT + "assets/.cache/secret.json"]:
            (root / path).parent.mkdir(parents=True, exist_ok=True)
            (root / path).touch()
        cfg = AgentConfig(blog_root=root, api_key="")
        tools = {t.name: t for t in build_git_tools(cfg) + build_hexo_tools(cfg)}
        self.assertTrue(tools["git_commit_push"].requires_approval)
        self.assertTrue(tools["hexo_deploy"].requires_approval)
        self.publish = tools["git_commit_push"].func
        self.deploy = tools["hexo_deploy"].func
        self.generate = tools["hexo_generate"].func
        self.status = tools["git_status"].func
        fake_run = patch("subprocess.run")
        self.run = fake_run.start()
        self.addCleanup(fake_run.stop)

    @property
    def commands(self):
        return [call.args[0] for call in self.run.call_args_list]

    def test_only_explicit_paths_including_deletion_of_old_report_asset(self):
        deleted = REPORT + "assets/old.png"
        paths = self.files + [deleted]
        changes = "M  " + POST + "\0" + "".join("?? " + p + "\0" for p in paths[1:-1]) + " D " + deleted + "\0"
        self.run.side_effect = [
            result(changes), result("source"), result(OLD), result(OLD + "\trefs/heads/source\n"),
            result(), result(), result(NEW), result("\0".join(paths) + "\0"), result(),
        ]
        outcome = self.publish("测试", paths)
        self.assertTrue(outcome["success"])
        self.assertEqual(self.commands[4], ["git", "--literal-pathspecs", "add", "--intent-to-add",
                                            "--", *paths[1:-1]])
        self.assertEqual(self.commands[5], ["git", "--literal-pathspecs", "commit", "--only",
                                            "-m", "测试", "--", *paths])
        self.assertEqual(self.commands[-1], ["git", "push", "origin", f"{NEW}:refs/heads/source"])
        self.assertIn("尚未部署", outcome["message"])

    def test_declines_unscoped_and_invalid_selections_without_commands(self):
        for paths in (None, [], POST, [POST, ".env"], [".agent/state.json"], [REPORT],
                      ["source/_posts/"], ["source/_posts/*.md"], ["source/images/../.env"],
                      [r"source\images\..\private.jpg"], ["source/_posts/removed.md"],
                      ["report-drafts/wecom-team/index.html"], [REPORT + "assets/.cache/secret.json"],
                      [REPORT + "assets/keys.env"], ["source/reports/aux/assets/chart.png"]):
            with self.subTest(paths=paths):
                self.assertFalse(self.publish("测试", paths)["success"])
        self.run.assert_not_called()

    def test_no_changes_partial_staging_or_conflict_prevent_commit(self):
        for state in ("", "MM ", "UU ", "AM "):
            self.run.return_value = result(state + POST + "\0" if state else "")
            self.assertFalse(self.publish("测试", [POST])["success"])
        self.assertTrue(all("status" in cmd for cmd in self.commands))

    def test_failed_commit_is_not_reported_as_success(self):
        self.run.side_effect = [result(" M " + POST + "\0"), result("source"),
                                result(OLD), result(OLD), result("nothing to commit", "failed")]
        outcome = self.publish("测试", [POST])
        self.assertFalse(outcome["success"])
        self.assertEqual(outcome["stage"], "commit")
        self.assertFalse(any("push" in cmd for cmd in self.commands))

    def test_extra_file_in_new_commit_blocks_push(self):
        self.run.side_effect = [result(" M " + POST + "\0"), result("source"),
                                result(OLD), result(OLD), result(), result(NEW),
                                result(POST + "\0.agent/state.json\0")]
        self.assertEqual(self.publish("测试", [POST])["stage"], "verify")
        self.assertFalse(any("push" in cmd for cmd in self.commands))

    def test_unpushed_history_blocks_new_commit_and_deploy(self):
        mismatch = [result("source"), result(NEW), result(OLD)]
        self.run.side_effect = [result(" M " + POST + "\0"), *mismatch]
        self.assertEqual(self.publish("测试", [POST])["stage"], "source")
        self.run.side_effect = [result(), *mismatch]
        self.assertEqual(self.deploy()["stage"], "preflight")
        self.assertFalse(any("commit" in cmd or cmd[:2] == HEXO for cmd in self.commands))

    def test_push_failure_keeps_local_sha_and_no_automatic_retry(self):
        self.run.side_effect = [result(" M " + POST + "\0"), result("source"), result(OLD),
                                result(OLD), result(), result(NEW), result(POST + "\0"),
                                result(error="network error")]
        outcome = self.publish("测试", [POST])
        self.assertFalse(outcome["success"])
        self.assertEqual(outcome["stage"], "push")
        self.assertEqual(outcome["sha"], NEW)
        self.assertEqual(sum("push" in cmd for cmd in self.commands), 1)

    def test_wrong_branch_or_unreachable_origin_blocks_deploy(self):
        self.run.side_effect = [result(), result("main")]
        self.assertEqual(self.deploy()["stage"], "preflight")
        self.run.side_effect = [result(), result("source"), result(OLD), result(error="offline")]
        self.assertEqual(self.deploy()["stage"], "preflight")
        self.assertFalse(any(cmd[:2] == HEXO for cmd in self.commands))

    def test_approval_lists_all_paths_and_status_lists_untracked_files(self):
        self.run.return_value = result("?? " + IMAGE + "\n")
        self.assertEqual(self.status()["changes"], ["?? " + IMAGE])
        self.assertIn("--untracked-files=all", self.commands[0])
        paths = [REPORT + f"assets/{i}.jpg" for i in range(30)]
        output = io.StringIO()
        with redirect_stdout(output), patch("builtins.input", return_value="n"):
            self.assertFalse(CLIApprovalGate().request("git_commit_push", {"paths": paths}))
        self.assertIn(paths[-1], output.getvalue())

    def test_dirty_site_prevents_even_clean(self):
        self.run.return_value = result("?? themes/fanhua/file\n")
        self.assertEqual(self.deploy()["stage"], "preflight")
        self.assertEqual(len(self.commands), 1)
        cmd = self.commands[0]
        self.assertEqual(set(cmd[cmd.index("--") + 1:]), {
            "source", "themes", "scripts", "lib", ":(top,glob)_config*.yml", ":(top,glob)package*.json",
        })

    def test_clean_deploy_checks_upstream_and_rechecks_after_build(self):
        check = [result(), result("source"), result(OLD), result(OLD)]
        self.run.side_effect = [*check, result(), result(), *check, result()]
        self.assertTrue(self.deploy()["success"])
        self.assertEqual([cmd[2:] for cmd in self.commands if cmd[:2] == HEXO],
                         [["clean"], ["generate", "--bail"], ["deploy"]])

    def test_cancel_deploy_if_build_fails_or_source_changes_during_build(self):
        check = [result(), result("source"), result(OLD), result(OLD)]
        self.run.side_effect = [*check, result(), result(error="invalid report")]
        self.assertEqual(self.deploy()["stage"], "generate")
        self.run.side_effect = [*check, result(), result(), result(" M " + POST)]
        self.assertEqual(self.deploy()["stage"], "recheck")
        self.assertNotIn([*HEXO, "deploy"], self.commands)

    def test_local_generation_needs_no_publish_checks(self):
        self.run.return_value = result()
        self.assertTrue(self.generate()["success"])
        self.assertEqual(self.commands, [[*HEXO, "generate", "--bail"]])


if __name__ == "__main__":
    unittest.main()
