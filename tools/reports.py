"""管理一份独立 HTML 汇报。只操作本地文件，绝不调用 Git 或 Hexo。"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import html
import mimetypes
import re
import shutil
import stat
import sys
import tempfile
from dataclasses import dataclass
from html.parser import HTMLParser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit

import yaml

SITE = Path(__file__).resolve().parents[1]
ASSETS = set("""
.css .js .mjs .json .svg .png .jpg .jpeg .webp .avif .gif .ico .mp4 .webm
.mp3 .ogg .wav .vtt .woff .woff2 .ttf .otf .pdf
""".split())
RESERVED = re.compile(r"(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?", re.I)
REVIEW = re.compile(r"二维码|截图|内部|聊天|成员|(?:^|[^\w]|_)(?:qr(?:-?code)?|dashboard|chat|private|screenshot)(?:$|[^\w]|_)", re.I)
SECRET = re.compile(r"-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|file://(?:/|[\w.-]+/)|[a-z]:\\(?:Users|Windows)\\", re.I)
CSS = re.compile(r"""/\*.*?\*/|(?:url\(\s*|@import\s+(?!url\())["']?([^)'"]+?)["')];?""", re.I | re.S)
JS = re.compile(r"""
    //[^\r\n]* | /\*.*?\*/
    | (?:\b(?:import|export)\s*(?:[^;'"]*?\bfrom\s*)? | \b(?:import|new\s+URL)\s*\(\s*)
        ['"]([^'"]+)['"] (?!\s*\+)
    | \bfetch\s*\(\s*['"]([^'"]+)['"] (?!\s*\+)
    | "(?:\\.|[^"\\])*" | '(?:\\.|[^'\\])*'
""", re.X | re.S)


def validate_slug(slug):
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug) or RESERVED.fullmatch(slug):
        raise ValueError("目录名只接受小写英文字母和数字，可用单个短横线分隔，不能使用设备名")


def safe_path(path: Path):
    # Windows junctions are not symlinks on Python 3.11.
    if path.resolve() != path.absolute() or path.is_symlink():
        raise ValueError(f"拒绝链接路径 {path}")
    if path.exists():
        info = path.lstat()
        if getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT:
            raise ValueError(f"拒绝重解析点 {path}")
        if path.is_file() and info.st_nlink > 1:
            raise ValueError(f"拒绝硬链接 {path}")
    return path


def metadata(values, *, public=False, date=None):
    if not isinstance(values, dict):
        raise ValueError("info.yml 应包含汇报信息")
    fields = ("title", "date", "type", "description")
    if set(values).difference(fields):
        raise ValueError("info.yml 仅支持 title、date、type 和 description")
    raw = {**values, "date": date if date is not None else values.get("date")}
    if type(raw["date"]) is dt.date:
        raw["date"] = raw["date"].isoformat()
    for key in fields:
        value = raw.get(key)
        if value is not None and not isinstance(value, str):
            raise ValueError(f"{key} 需要文本")
        raw[key] = (value or "").strip()
    if not raw["title"]:
        raise ValueError("请填写标题 title")
    if public and not raw["date"]:
        raise ValueError("公开前请填写 date 或指定 --date YYYY-MM-DD")
    if raw["date"]:
        try:
            if dt.date.fromisoformat(raw["date"]).isoformat() != raw["date"]:
                raise ValueError
        except ValueError:
            raise ValueError("日期应为有效的 YYYY-MM-DD") from None
    if any(SECRET.search(value) for value in raw.values()):
        raise ValueError("请从 info.yml 移除本机路径或私钥")
    return {k: raw[k] or None for k in fields}


def read_info(folder: Path, **kwargs):
    path = safe_path(folder / "info.yml")
    return metadata(yaml.safe_load(path.read_text("utf-8-sig")), **kwargs)


def write_info(folder: Path, values):
    text = yaml.safe_dump(values, allow_unicode=True, sort_keys=False)
    (folder / "info.yml").write_text(text, encoding="utf-8")


class Links(HTMLParser):
    """收集浏览器会加载的静态引用，不执行草稿中的脚本。"""

    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        if tag == "base":
            raise ValueError("请移除 <base>，汇报需使用相对资源路径")
        for name, value in attrs:
            if not value:
                continue
            if name == "style":
                self.urls.extend(CSS.findall(value))
            elif name == "srcset" and not value.startswith("data:"):
                self.urls.extend(item.strip().split()[0] for item in value.split(",") if item.strip())
            elif name in ("src", "href", "poster", "xlink:href") or (tag == "object" and name == "data"):
                if tag == "a" and value.startswith(("/", "mailto:", "tel:")):
                    continue
                self.urls.append(value)

    def handle_data(self, data):
        if self.cdata_elem == "style":
            self.urls.extend(CSS.findall(data))
        if self.cdata_elem == "script":
            self.urls.extend(module or request for module, request in JS.findall(data))


def dependency(parent: str, url: str):
    parsed = urlsplit(url.strip())
    if parsed.scheme in ("http", "https", "data", "blob") or (not parsed.scheme and parsed.netloc):
        if parsed.hostname in ("localhost", "127.0.0.1", "::1"):
            raise ValueError(f"{parent} 引用了本机地址")
        return None
    if not parsed.path:
        return None
    name = unquote(parsed.path)
    if parsed.scheme or name.startswith("/") or "\\" in name or ":" in name:
        raise ValueError(f"{parent} 需要相对资源路径，发现 {name}")
    # 正常支持 assets/css/style.css 中的 ../images/photo.jpg，但不越出本汇报。
    parts = list(PurePosixPath(parent).parent.parts)
    for part in PurePosixPath(name).parts:
        if part == "..":
            if not parts:
                raise ValueError(f"{parent} 引用了汇报外文件 {name}")
            parts.pop()
        else:
            parts.append(part)
    return "/".join(parts)


def inventory(folder):
    resources = set()
    for path in folder.rglob("*"):
        safe_path(path)
        key = path.relative_to(folder).as_posix()
        if key in ("index.html", "info.yml") and path.is_file():
            continue
        if (key.split("/")[0] != "assets" or path.name.startswith(".")
                or not path.name.isprintable() or re.search(r'[\\:*?"<>|#]', path.name)
                or path.name.lower() in ("__pycache__", "node_modules")
                or path.name.endswith((" ", ".")) or RESERVED.fullmatch(path.name)):
            raise ValueError(f"不允许的文件或目录 {key}")
        if path.is_dir():
            continue
        if not path.is_file() or path.suffix.lower() not in ASSETS:
            raise ValueError(f"不支持的资源 {key}")
        resources.add(key)
    return resources


@dataclass
class Report:
    folder: Path
    info: dict
    files: set[str]
    unused: set[str]

    def signature(self):
        """绑定给智能体预演的元数据与各个文件，不向模型返回内容。"""
        digest = hashlib.sha256(yaml.safe_dump(self.info).encode())
        for name in sorted(self.files):
            digest.update(name.encode() + b"\0")
            part = hashlib.sha256()
            with safe_path(self.folder / name).open("rb") as stream:
                for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                    part.update(chunk)
            digest.update(part.digest())
        return digest.digest()


def inspect_report(folder: Path, *, public=False):
    safe_path(folder)
    info = read_info(folder, public=public)
    resources = inventory(folder)
    files = set()
    pending = ["index.html"]
    while pending:
        name = pending.pop()
        if name in files:
            continue
        if name != "index.html" and name not in resources:
            raise ValueError(f"缺少资源或大小写有误 {name}")
        path = folder / name
        files.add(name)
        ext = path.suffix.lower()
        if ext not in (".css", ".js", ".mjs", ".html", ".svg", ".json"):
            continue
        text = path.read_text("utf-8-sig")
        if SECRET.search(text):
            raise ValueError(f"{name} 中发现本机路径或私钥")
        if ext in (".html", ".svg"):
            parser = Links()
            parser.feed(text)
            parser.close()
            if ext == ".html" and not text.strip():
                raise ValueError("index.html 内容为空")
            urls = parser.urls
        elif ext == ".css":
            urls = CSS.findall(text)
        elif ext in (".mjs", ".js"):
            # fetch 的相对路径从网页开始，模块导入从当前模块开始。
            urls = []
            for module, request in JS.findall(text):
                if request:
                    urls.append(request)
                elif module:
                    dep = dependency(name, module)
                    if dep:
                        pending.append(dep)
            name = "index.html"
        else:
            continue
        for url in urls:
            dep = dependency(name, url)
            if dep:
                pending.append(dep)
    unused = resources - files
    if public and unused:
        raise ValueError("公开目录中有未引用的素材，请先核实 " + ", ".join(sorted(unused)))
    return Report(folder, info, files, unused)


class Reports:
    def __init__(self, site=SITE):
        self.site = site.resolve()
        self.public = self.site / "source" / "reports"
        self.drafts = self.site.parents[1] / "report-drafts"
        self.backups = self.site.parents[1] / "report-backups"

    def folder(self, slug, public=False):
        validate_slug(slug)
        root = self.public if public else self.drafts
        safe_path(root)
        return safe_path(root / slug)

    def create(self, slug, **fields):
        folder = self.folder(slug)
        info = metadata(fields)
        title = html.escape(info["title"])
        folder.mkdir(parents=True, exist_ok=False)
        (folder / "assets").mkdir()
        write_info(folder, info)
        (folder / "index.html").write_text(
            f'<!doctype html>\n<html lang="zh-CN">\n<meta charset="utf-8">\n'
            f'<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            f'<title>{title}</title>\n'
            '<style>body{margin:0;font-family:system-ui;color:#183f35;background:#faf9f4}'
            'section{min-height:100svh;display:grid;place-content:center;padding:5vw;'
            'box-sizing:border-box}h1{font-size:clamp(2rem,5vw,5rem)}</style>\n'
            f'<main><section><h1>{title}</h1></section></main>\n</html>\n', encoding="utf-8")
        return folder

    def listing(self):
        for root, label in [(self.drafts, "草稿"), (self.public, "公开源")]:
            safe_path(root)
            for folder in sorted(root.glob("*")):
                if not folder.is_dir():
                    continue
                try:
                    validate_slug(folder.name)
                    info = read_info(safe_path(folder), public=root == self.public)
                    yield f"{label}\t{folder.name}\t{info['date'] or '日期未定'}\t{info['title']}"
                except (OSError, ValueError, yaml.YAMLError):
                    yield f"{label}\t{folder.name}\t请在本地检查 info.yml 和目录"

    def prepare(self, slug, *, date=None, confirm=False, update=False, expected=None):
        report = inspect_report(self.folder(slug))
        report.info = metadata(report.info, public=True, date=date)
        target = self.folder(slug, public=True)
        if target.exists() and not update:
            raise ValueError("该目录已存在，确认更新请加 --update")
        if update and not (target / "index.html").is_file():
            raise ValueError("公开源中没有可更新的汇报")
        if update:
            inventory(target)
        describe(report)
        print("目标", target)
        if not confirm:
            print("仅预览。核对信息、二维码、截图及链接后加 --confirm 写入公开源。")
            return report

        # 在 source 外组装并复检新目录。更新时先将原目录移到仓库外，失败恢复。
        target.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=self.site, prefix=".report-") as temp:
            ready = Path(temp) / slug
            ready.mkdir()
            write_info(ready, report.info)
            for name in sorted(report.files):
                (ready / name).parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(safe_path(report.folder / name), ready / name)
            staged = inspect_report(ready, public=True)
            if expected is not None and staged.signature() != expected:
                raise ValueError("汇报内容已经变化，请重新预演")
            if update:
                safe_path(self.backups).mkdir(exist_ok=True)
                saved = Path(tempfile.mkdtemp(prefix=slug + "-", dir=self.backups)) / slug
                target.rename(saved)
                print("上一版备份", saved)
            try:
                ready.rename(target)
            except OSError:
                if update:
                    saved.rename(target)
                raise
        print("已准备本地公开源，尚未推送或部署。")
        return report


def describe(report):
    print(report.info["title"], report.info["date"] or "日期未定")
    print("引用文件", ", ".join(sorted(report.files)))
    for name in sorted(report.files):
        if REVIEW.search(name):
            print("请在公开前审核截图、二维码及访问权限", name)
    if report.unused:
        print("未识别到静态引用，不复制", ", ".join(sorted(report.unused)))


def agent_request(site, pending, action, arguments):
    """工具层只返回摘要，校验、预演与写入均复用本地流程。"""
    store = Reports(site)
    try:
        if action == "list":
            return {"success": True, "reports": list(store.listing())}
        slug = arguments["slug"]
        if action in ("prepare", "prepare_confirm"):
            key = (slug, arguments.get("date"), arguments.get("update", False))
            expected = pending.get(key)
            pending.clear()
            confirm = action == "prepare_confirm"
            if confirm and expected is None:
                return {"success": False, "error": "请先以相同参数调用 report_prepare 预演"}
            report = store.prepare(**arguments, confirm=confirm, expected=expected if confirm else None)
            if not confirm:
                pending[key] = report.signature()
            result = {"prepared": confirm, "deployed": False}
        else:
            if action == "create":
                store.create(**arguments)
            public = arguments.get("public", False)
            report = inspect_report(store.folder(slug, public), public=public)
            result = {"public_source": public}
            if action == "preview":
                result["entry"] = str(report.folder / "index.html")
        result.update(success=True, slug=slug, title=report.info["title"], date=report.info["date"],
                      files=sorted(report.files), unused_count=len(report.unused),
                      review=[name for name in sorted(report.files) if REVIEW.search(name)])
        return result
    except (OSError, ValueError, yaml.YAMLError):
        # 解析错误可能包含私有原文或路径。详细诊断仅在本地命令行显示。
        return {"success": False, "error": "请在本机检查目录、日期、资源和更新选项。若文件有修改，请重新预演。"}


def preview_server(report, port):
    """只开放入口和可达资源，不列目录、不暴露元数据或相邻草稿。"""
    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            name = unquote(urlsplit(self.path).path[1:]) or "index.html"
            if name not in report.files:
                self.send_error(404)
                return
            try:
                path = safe_path(report.folder / name)
                size = path.stat().st_size
                stream = path.open("rb")
            except (ValueError, OSError):
                self.send_error(404)
                return
            with stream:
                self.send_response(200)
                self.send_header("Content-Type", mimetypes.guess_type(name)[0] or "application/octet-stream")
                self.send_header("Content-Length", str(size))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                shutil.copyfileobj(stream, self.wfile)

    if not 0 <= port <= 65535:
        raise ValueError("端口范围为 0 至 65535")
    return ThreadingHTTPServer(("127.0.0.1", port), Handler)


def main(argv=None, site=SITE):
    parser = argparse.ArgumentParser(description=__doc__)
    cmds = parser.add_subparsers(dest="action", required=True)
    cmds.add_parser("list", help="列出草稿和公开源")
    new = cmds.add_parser("new", help="创建本地草稿")
    new.add_argument("--title", required=True)
    new.add_argument("--type")
    new.add_argument("--description")
    check = cmds.add_parser("check", help="检查汇报及其资源")
    preview = cmds.add_parser("preview", help="在本机预览单个汇报")
    preview.add_argument("--port", type=int, default=8767, help="默认 8767，0 由系统分配")
    for cmd in (check, preview):
        cmd.add_argument("--public", action="store_true", help="改为读取公开源")
    prepare = cmds.add_parser("prepare", help="从一份草稿准备公开源，默认仅预览")
    prepare.add_argument("--update", action="store_true", help="整份替换已有的同名公开源")
    prepare.add_argument("--confirm", action="store_true", help="确认已审核公开范围，实际写入公开源")
    for cmd in (prepare, new):
        cmd.add_argument("--date", help="YYYY-MM-DD")
    for cmd in (new, check, preview, prepare):
        cmd.add_argument("slug", help="如 wecom-team")
    args = vars(parser.parse_args(argv))
    action = args.pop("action")
    store = Reports(site)
    try:
        if action == "list":
            print("\n".join(store.listing()) or "暂无汇报")
        elif action == "new":
            print("已创建草稿", store.create(**args))
        elif action == "prepare":
            store.prepare(**args)
        else:
            folder = store.folder(args["slug"], args["public"])
            report = inspect_report(folder, public=args["public"])
            describe(report)
            if action == "preview":
                with preview_server(report, args["port"]) as server:
                    print(f"本机预览 http://127.0.0.1:{server.server_port}/ ，按 Ctrl+C 停止", flush=True)
                    server.serve_forever()
    except KeyboardInterrupt:
        return 130
    except (OSError, ValueError, yaml.YAMLError) as e:
        print(f"汇报操作失败 {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    if sys.platform == "win32":
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    sys.exit(main())
