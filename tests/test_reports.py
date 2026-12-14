"""所有文件都在隔离临时目录，不读取或改写真正的汇报。"""
import contextlib
import io
import json
from http.client import HTTPConnection
from pathlib import Path
import tempfile
from threading import Thread
import unittest
from unittest.mock import patch

from tools.reports import Reports, inspect_report, main, preview_server
from blog_agent.config import AgentConfig
from blog_agent.tools import build_default_registry


class ReportTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.base = Path(temp.name).resolve()
        self.site = self.base / "project" / "hexo-source"
        self.site.mkdir(parents=True)
        self.store = Reports(self.site)
        self.draft = self.store.create("sample", title="A & B")
        self.index = self.draft / "index.html"
        self.assets = self.draft / "assets"
        self.target = self.store.public / "sample"

    def registry(self):
        cfg = AgentConfig(blog_root=self.site, api_key="")
        return build_default_registry(cfg, None, None, lambda: None)

    def test_agent_registry_uses_configured_site_and_returns_only_summaries(self):
        registry = self.registry()
        self.assertTrue(registry.get("report_prepare_confirm").requires_approval)
        self.assertFalse(registry.get("report_prepare").requires_approval)
        self.assertIn("A & B", registry.execute("report_list", {}))
        create = {"slug": "new-draft", "title": "新草稿"}
        self.assertTrue(json.loads(registry.execute("report_create", create))["success"])
        self.assertTrue((self.store.drafts / "new-draft/index.html").exists())
        args = {"slug": "sample"}
        self.index.write_text('<h1>私有内容</h1><img src="assets/qr.png">', "utf-8")
        (self.assets / "qr.png").write_bytes(b"PRIVATE_DATA")
        for name in ("report_validate", "report_preview"):
            output = registry.execute(name, args)
            self.assertNotIn("私有内容", output)
            self.assertNotIn("PRIVATE_DATA", output)
            self.assertEqual(json.loads(output)["review"], ["assets/qr.png"])
        self.assertEqual(json.loads(registry.execute("report_preview", args))["entry"], str(self.index))
        self.index.write_bytes(b"\xffPRIVATE_DATA")
        self.assertNotIn("PRIVATE_DATA", registry.execute("report_validate", args))
        self.assertFalse(self.target.exists())

    def test_agent_rejects_option_injection_and_unreviewed_changes(self):
        registry = self.registry()
        params = {"slug": "sample", "date": "2026-05-01"}

        def call(action="report_prepare", **extra):
            with contextlib.redirect_stdout(io.StringIO()):
                return json.loads(registry.execute(action, {**params, **extra}))

        confirm = "report_prepare_confirm"
        for extra in ({"slug": "--confirm"}, {"confirm": True}, {"update": "true"},
                      {"date": "2026-05-01 --confirm"}, {"slug": "../secret"}):
            self.assertFalse(call(**extra)["success"])
        self.assertFalse(call(confirm)["success"])
        self.assertFalse(call()["prepared"])
        self.assertFalse(call(confirm, date="2026-05-02")["success"])
        self.assertTrue(call()["success"])
        self.index.write_text("<h1>私有内容</h1>", "utf-8")
        self.assertFalse(call(confirm)["success"])
        self.assertFalse(self.target.exists())
        self.assertTrue(call()["success"])
        result = call(confirm)
        self.assertTrue(result["prepared"])
        self.assertFalse(result["deployed"])
        self.assertTrue(self.target.is_dir())
        self.assertFalse(call(confirm)["success"])
        self.assertTrue(call(update=True)["success"])
        self.assertTrue(call(confirm, update=True)["success"])

    def run_cli(self, *args, ok=True):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = main(args, site=self.site)
        self.assertEqual(0 if ok else 1, code, out.getvalue())
        return out.getvalue()

    def test_create_and_list(self):
        self.assertIn("A &amp; B", self.index.read_text("utf-8"))
        self.assertIn("A & B", self.run_cli("list"))
        self.run_cli("new", "sample", "--title", "不可覆盖", ok=False)
        self.run_cli("new", "another", "--title", "草稿", "--date", "2024-02-29")
        self.assertIn("2024-02-29", self.run_cli("check", "another"))
        self.assertFalse(self.store.public.exists())

    def test_no_implicit_copy_or_implicit_date(self):
        self.run_cli("check", "sample")
        for bad in ("2026-02-29", "2026-2-1", "20260201", ""):
            self.run_cli("prepare", "sample", "--date", bad, "--confirm", ok=False)
        self.run_cli("prepare", "sample", "--confirm", ok=False)
        self.run_cli("prepare", "sample", "--date", "2026-05-01")
        self.assertFalse(self.store.public.exists())

    def test_copy_referenced_assets_only(self):
        self.index.write_text(
            '<link href="./assets/css/theme.css?v=3"><script src="assets/main.js"></script>'
            '<img srcset="assets/a%20b.png 1x, assets/b.png 2x">'
            '<a href="#1">目录</a><a href="/reports/">返回</a>'
            '<img src="https://example.org/image"><img src="data:image/png;base64,YQ==">', "utf-8")
        (self.assets / "css").mkdir()
        (self.assets / "css/theme.css").write_text(
            """@import "font.css"; body { background: url('../photo.png') }""", "utf-8")
        (self.assets / "css/font.css").write_text("x{src:url(../main.woff2)}", "utf-8")
        (self.assets / "main.js").write_text("import { foo } from './foo.mjs';", "utf-8")
        for key in ["a b.png", "b.png", "photo.png", "main.woff2", "foo.mjs", "private.png"]:
            (self.assets / key).write_text("mock", "utf-8")
        output = self.run_cli("prepare", "sample", "--date", "2026-05-01", "--confirm")
        self.assertIn("private.png", output)
        self.assertFalse((self.target / "assets/private.png").exists())
        self.assertIn("2026-05-01", self.run_cli("check", "sample", "--public"))
        self.assertIsNone(inspect_report(self.draft).info["date"])
        self.assertEqual(len(inspect_report(self.target).files), 9)

    def test_block_missing_and_unsafe_paths(self):
        for slug in [".", "../escape", "a/b", "E:other", "x--y", "quiet.", "nul", "com2", "ABC"]:
            with self.subTest(slug=slug), self.assertRaises(ValueError):
                self.store.create(slug, title="无效目录")
        for src in ["assets/missing.png", "../x.png", "%2e%2e/x.png", "file:///C:/Users/other",
                    r"D:\other.png", "http://127.0.0.1:4000/private", "/private.png", "info.yml"]:
            with self.subTest(src=src):
                self.index.write_text(f'<img src="{src}">', "utf-8")
                self.run_cli("check", "sample", ok=False)
        self.assertFalse(self.store.public.exists())

    def test_static_references_ignore_commented_out_assets(self):
        self.index.write_text(
            '<style>/* url(assets/private.png) */ @import url("assets/a.css");</style>'
            '<script src="assets/main.js"></script>'
            '<script>fetch("assets/extra.json")</script>', "utf-8")
        (self.assets / "main.js").write_text(
            """// import "./private.png"
            const address = 'https://example.org/'; fetch("assets/data.json");
            /* new URL('./private.png', import.meta.url) */
            import("./a.mjs");""", "utf-8")
        for key in ["a.css", "private.png", "data.json", "a.mjs", "extra.json"]:
            (self.assets / key).touch()
        report = inspect_report(self.draft)
        self.assertEqual(report.unused, {"assets/private.png"})

    def test_reject_unexpected_metadata_and_files(self):
        for name in ["credentials.env", ".env", "report.pptx", "token.txt"]:
            path = self.assets / name
            path.touch()
            self.run_cli("check", "sample", ok=False)
            path.unlink()
        (self.draft / "info.yml").write_text("title: title\nprivate: note\n", "utf-8")
        self.run_cli("check", "sample", ok=False)

    def test_links_and_warning(self):
        self.index.write_text('<img src="assets/sample-qr.jpg">', "utf-8")
        image = self.assets / "sample-qr.jpg"
        image.touch()
        self.assertIn("公开前审核", self.run_cli("check", "sample"))
        outside = self.base / "outside.jpg"
        try:
            outside.hardlink_to(image)
        except OSError:
            self.skipTest("文件系统不支持硬链接")
        self.run_cli("check", "sample", ok=False)

    def test_update_and_restore_on_failed_write(self):
        args = ("prepare", "sample", "--date", "2026-05-01", "--confirm")
        self.run_cli(*args, "--update", ok=False)
        self.run_cli(*args)
        old = self.index.read_bytes()
        self.index.write_text("<h1>修改</h1>", "utf-8")
        self.run_cli(*args, ok=False)
        self.assertEqual((self.target / "index.html").read_bytes(), old)

        rename = Path.rename

        def fail_ready(path, destination):
            if path.parent.name.startswith(".report-"):
                raise OSError("模拟写入失败")
            return rename(path, destination)

        with patch.object(Path, "rename", fail_ready):
            self.run_cli(*args, "--update", ok=False)
        self.assertEqual((self.target / "index.html").read_bytes(), old)
        self.run_cli(*args, "--update")
        self.assertEqual((self.target / "index.html").read_bytes(), self.index.read_bytes())
        saved = next(self.store.backups.glob("*/sample/index.html"))
        self.assertEqual(saved.read_bytes(), old)

    def test_preview_only_the_selected_files(self):
        (self.assets / "spare.png").touch()
        with preview_server(inspect_report(self.draft), 0) as server:
            self.assertEqual(server.server_address[0], "127.0.0.1")
            thread = Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                for url in ["/", "/index.html?x=1", "/info.yml", "/assets/spare.png", "/%2e%2e/"]:
                    with contextlib.closing(HTTPConnection(*server.server_address, timeout=3)) as conn:
                        conn.request("GET", url)
                        response = conn.getresponse()
                        self.assertEqual(response.status, 200 if url in ("/", "/index.html?x=1") else 404)
                        response.read()
            finally:
                server.shutdown()
                thread.join(timeout=2)


if __name__ == "__main__":
    unittest.main()
