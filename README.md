# 梦醒繁花落 · 博客智能体（工程化版）

基于 Harness Engineering 的个人博客写作与发布智能体。

## 本地开发和预览

在 `blog_agent_v2/hexo-source` 运行，安装依赖需 Node.js 22、npm 和 Python 3.10+。
网站预览、构建和独立汇报工具都不需要模型 API 密钥。

```powershell
npm ci
python -m pip install -r requirements.txt
npm run preview -- --port 4127
```

访问 [本机预览](http://127.0.0.1:4127/)，在终端用 Ctrl+C 停止。若该端口正被预览占用，直接打开链接即可。

| 命令 | 用途 |
| --- | --- |
| `npm run preview` | 仅在本机预览，汇报列表还包含仓库外的草稿。未指定端口时为 4000。 |
| `npm run server` | 在本机查看公开版，无草稿。 |
| `npm run build` | 生成公开静态文件到 `public/`，不会部署。 |
| `npm test` | 验证页面链接、动态排序、汇报原样输出与草稿隔离。 |
| `python -B -m unittest discover -s tests` | 本地汇报管理、发布审批和异常处理测试。 |

文章仍放在 `source/_posts/`。汇报有草稿和公开两种状态，详见[本地汇报管理](docs/reports.md)。
改动草稿的元数据、增删汇报或调整主题配置后，重新启动预览以刷新目录。

独立主题位于 `themes/fanhua/`，首页寄语、个人介绍和外部链接在该目录的 `_config.yml`。
首页只展示最新三条公开内容，可调整 `latest_count`。模板在 `layout/`，样式和浏览器脚本在 `source/`。
旧 Butterfly 配置保留。标题优先使用本机行楷，备用字形来自
[Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng)，字体许可在 `themes/fanhua/source/media/OFL.txt`。

## 发布边界

工程源码首次上线前，需单独核对主题、配置、生成脚本、工具与测试的变更，并在获得授权后将源码推送到 `source`。
日常内容备份由 `git_commit_push` 处理经确认的指定文件。核实远端备份后，另行审批 `hexo_deploy` 才更新线上网站。
不要手动把草稿、运行状态、密钥或 `public/` 添加到源码提交中。自动化工具报错时保留工作区，先核对 `git status`。

## 模块架构

```
blog_agent/
├── config.py            # 全局配置（dataclass，唯一真理来源）
├── main.py              # CLI 入口
│
├── core/                # 主控
│   ├── coordinator.py   # 顶层协调者（任务级生命周期）
│   └── loop.py          # Agentic Loop 引擎
│
├── harness/             # 状态层
│   ├── state.py         # AgentState + 持久化
│   ├── memory.py        # AGENTS.md / MEMORY.md 管理
│   ├── todo.py          # 显性任务清单
│   ├── prompt.py        # 动态 System Prompt 组装
│   └── compaction.py    # 上下文压缩 + 卸载
│
├── tools/               # 工具层
│   ├── registry.py      # 装饰器注册表
│   ├── post.py          # 文章 CRUD
│   ├── report.py        # 本地草稿、预览、检查与准备公开
│   ├── git.py           # 版本控制
│   ├── todo.py          # Todo 操作
│   ├── filesystem.py    # 受限文件读
│   └── verify.py        # 验证钩子
│
├── subagents/           # 子智能体（上下文隔离）
│   ├── base.py          # ABC 基类
│   ├── writer.py        # 写作专员
│   ├── editor.py        # 编辑专员
│   └── publisher.py     # 发布专员
│
├── safety/              # 安全
│   ├── approval.py      # 人工审批门
│   └── rollback.py      # 记录起始提交，失败时保留工作区
│
├── skills/              # 技能渐进披露
│   └── loader.py
│
└── utils/               # 横切
    ├── exceptions.py    # 异常体系
    └── logging.py       # 结构化日志
```

## 设计能力对照表

| 设计文档要求 | 实现位置 |
|---|---|
| 显性任务清单（Todo List） | `harness/todo.py` + `tools/todo.py` |
| 反思与验证钩子 | `tools/verify.py` |
| 规划/执行模式切换 | `harness/state.py::AgentMode` + `prompt.py` |
| AGENTS.md 宪法 | `harness/memory.py` |
| 进度持久化 | `harness/state.py::StateStore` |
| Git 集成 | `tools/git.py` |
| 主从架构（Coordinator） | `core/coordinator.py` |
| 上下文隔离子智能体 | `subagents/*.py` |
| 结果摘要接口 | `subagents/base.py::SubagentResult` |
| 动态 System Prompt | `harness/prompt.py::PromptBuilder` |
| 工具输出卸载 | `harness/compaction.py::OffloadStore` |
| 运行时上下文压缩 | `harness/compaction.py::compact_messages` |
| 长期记忆库 | `harness/memory.py::MemoryStore` |
| 强制审批节点 | `safety/approval.py::CLIApprovalGate` |
| 失败时保留工作区和起始提交记录 | `safety/rollback.py::RollbackManager` |
| 技能渐进披露 | `skills/loader.py::SkillLoader` |

## 安装

```powershell
pip install -r requirements.txt
copy .env.example .env
# 编辑 .env，填入 ANTHROPIC_API_KEY
```

本仓库已包含 `blog_agent/` 和 `skills/`。直接从 Hexo 博客根目录启动，勿用外部旧副本覆盖。

## 启动

```powershell
python -m blog_agent
```

## 运行时产生的文件

启动后会在博客根目录自动创建：

```
hexo-source/
├── AGENTS.md            # 智能体宪法（首次自动生成，可手动编辑）
├── MEMORY.md            # 长期偏好库（首次自动生成，会逐渐积累）
└── .agent/              # 运行时数据
    ├── state.json       # 持久化状态
    ├── todo.json        # 当前任务清单
    ├── agent.log        # 完整调试日志
    └── offload/         # 卸载的大输出
```

记得把这些路径加进 `.gitignore`：
```
.agent/
.env
```

`AGENTS.md` 和 `MEMORY.md` 是否提交到仓库由你决定（提交可以让博客本身解释自己的"操作宪法"，是个有趣的元层）。
