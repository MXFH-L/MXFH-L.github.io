---
triggers: ["汇报", "演示文稿", "report-drafts", "wecom-team"]
tools: ["report_list", "report_create", "report_preview", "report_validate", "report_prepare", "report_prepare_confirm"]
---

# HTML 汇报

只有草稿、公开两种状态。草稿保存在仓库外，公开源在 `source/reports/<slug>/`。文章和汇报由本地 fanhua 主题统一归档。

- 用户只想浏览时，使用 `report_list` 或 `report_preview`。只返回本地路径，无须部署。
- 明确要求新建时，用 `report_create` 建立独立草稿，保留用户给出的标题与资料。未给发布日期时留空。
- 校验入口和引用时使用 `report_validate`。检查公开源需传入 `public=true`。
- 只有用户明确要求准备公开才调用 `report_prepare`。缺少日期时请用户指定。更新已有公开源使用 `update=true`。
- 展示本次完整清单、未引用文件数量、需要核实的截图或二维码，用户确认后用相同参数请求 `report_prepare_confirm`。有变更时重新预演。
- 准备公开只会写入本地公开源。仍需按发布流程分别确认源码推送和部署，不能把草稿目录加入 Git。
