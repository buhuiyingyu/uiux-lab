# 主题快照

`platform-default.json` 是组件库 0.1.0 的平台默认方案。快照包含 kind、schemaVersion、libraryVersion、name 与 config。

产品在工作台确认视觉后选择“导出 → 导出主题快照”，将新文件保存在这里，以该文件与组件库版本作为 Demo 和前端页面的共同依据。工作台可导入快照，也继续支持原 version: 1 参数 JSON。

消费前使用 parseThemeSnapshot 校验，随后将 config 传给 ThemeScope。浏览器 localStorage 仍只保存本地工作台状态，不作为 skill 的跨工程数据来源。
