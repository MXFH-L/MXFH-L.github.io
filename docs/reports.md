# HTML 汇报管理

在 `blog_agent_v2/hexo-source` 中运行。使用 Python 3.10+ 和 PyYAML 6，依赖已列入 `requirements.txt`。命令行独立于模型与 API 密钥。`npm run reports --` 后面的参数原样传给 `python tools/reports.py`。

## 预览与编辑

```powershell
npm run reports -- list
npm run reports -- check wecom-team
npm run reports -- preview wecom-team
```

单份预览默认地址为 [http://127.0.0.1:8767/](http://127.0.0.1:8767/)。按 Ctrl+C 停止。端口占用时加 `--port 0` 自动分配。它只提供指定汇报的入口和识别到的资源，不提供目录、元数据或别的草稿。修改现有文件后刷新，增减资源后重启。检查或预览已经准备好的公开源时加 `--public`。

要连同首页、文章和其他页面一起看，执行 `npm run preview`，打开本机的汇报列表。普通 `npm run server` 和 `npm run build` 不包含草稿。

## 新建草稿

```text
npm run reports -- new <slug> --title "<标题>" --type "<汇报类型>" --description "<简短摘要>"
```

替换尖括号里的内容及尖括号。`slug` 用小写英文字母、数字和单个连字符，排除系统设备名。它决定日后的网址 `/reports/<slug>/`，更新同一份汇报时请沿用。`new` 不覆盖已有目录。

- **草稿**放在 `个人网页/report-drafts/<slug>/`，位于 Git 仓库之外。
- **公开源**放在 `hexo-source/source/reports/<slug>/`，下一次正式生成时将进入网站。
- 更新旧的公开源会将上一版备份至 `个人网页/report-backups/`。草稿仍留在原处，可继续修改。

每份汇报独占一个目录，包含以下内容。

| 路径 | 用途 |
| --- | --- |
| `index.html` | 独立网页入口。样式、动画和交互由汇报自行决定。 |
| `info.yml` | UTF-8。必填 `title`，选填 `type`、`description`。草稿可留空 `date`，公开源要求有效的 `YYYY-MM-DD`。 |
| `assets/` | CSS、JS、图片、视频、字体等。使用相对路径，例如 `assets/stage.css`。 |

## 准备公开与更新

```text
npm run reports -- prepare <slug> --date YYYY-MM-DD
npm run reports -- prepare <slug> --date YYYY-MM-DD --confirm
```

1. 先执行第一条，仅显示目标和会复制的文件。若 `info.yml` 已写日期可省略 `--date`。命令行指定的日期只写入公开源，不改草稿。
2. 核对姓名、聊天记录、内部仪表盘、二维码、表单权限和链接。工具会提示部分风险文件名，无法识别图片中的具体信息。请只在确定整份内容可以公开时使用 `--confirm`。这会把文件写入仓库，尚未推送或部署。
3. 更新已存在的同名公开源时，在两条命令后都添加 `--update`。会整份替换，旧版不再使用的资源一并移出，备份位置见终端。
4. 运行 `npm run reports -- check <slug> --public`，再用普通 `npm run server` 复核。先单独确认源码备份到 `source`，再单独确认 Hexo 部署。仅执行汇报命令不会调用 Git 或部署网站。

## 检查范围

检查并复制入口、规范化元数据及可追溯的静态资源，包括 HTML 的常用媒体与样式引用、CSS 的 `url()` 和 `@import`、JS 的静态模块路径和字面量 `fetch()`。拒绝越界路径、隐藏文件、链接及不支持的文件类型。未识别到引用的素材列出名称，不复制。

动态拼接路径、复杂脚本和远程服务需要在公开源预览中另外验证。对动态加载的本地资源，可在入口使用标准 `<link rel="preload" href="assets/…" as="…">` 明确声明依赖。网络资源不会下载或检查可用性。

运行隔离测试可用 `python -B -m unittest discover -s tests -p test_reports.py`。

## 博客智能体中的操作

从网站根目录启动 `python -m blog_agent`。另一份工具副本也会使用 `HEXO_BLOG_ROOT` 指向的网站和同一套汇报实现。两者都需要 PyYAML。

| 工具 | 作用 |
| --- | --- |
| `report_list` | 列出草稿和公开源的名称、日期及标题。 |
| `report_create` | 根据 `slug` 和 `title` 创建空白草稿。 |
| `report_validate` | 检查单份汇报，列出引用文件和需核实的截图、二维码。 |
| `report_preview` | 返回校验过的本地 HTML 路径。不会自动开启服务。 |
| `report_prepare` | 预演公开源清单。更新同名汇报时指定 `update=true`。 |
| `report_prepare_confirm` | 通过终端审批后，使用相同参数将已预演的版本写入本地公开源。 |

例如，可以输入「检查 wecom-team 草稿，告诉我哪些图片需要核实，返回本地预览路径」。校验和预览默认为草稿，指定 `public=true` 才读取公开源。工具不会将汇报正文或图片传给模型。

每次写入前，先核对最近一次预演的参数和清单。预演仅保存在当前智能体会话中，写入时会再检查元数据和引用文件的内容。修改后请重新预演。写入本地公开源不包含推送和部署。
