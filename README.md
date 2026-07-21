# 品牌海外营销日历管理工具

这是一个可切换本地模式与Supabase实时协作模式的2026年海外营销日历。未配置Supabase时，数据保存在当前浏览器；配置后，不同电脑会读取并实时更新同一份共享数据。

## 运行方式

### 方式一：直接打开

双击 `index.html`，使用 Chrome、Edge、Firefox 或 Safari 打开。

### 方式二：本地静态服务器（推荐）

在本文件夹打开终端并运行：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 功能

- 2026 年 1–12 月全年视图，按国家/地区分组
- “国家/地区 × 1–12月”年度矩阵总览，跨月事件显示为连续横条
- 事件添加、编辑和删除
- 事件中英文名称映射，切换界面时同步切换事件名称
- 支持“仅月份”或具体起止日期
- 国家/地区新增、重命名和删除；关联事件自动同步
- 中英文界面与国家名称切换
- 深色/浅色主题
- 关键词、国家、标签和月份范围筛选
- 标签名称及颜色自定义
- Excel、CSV，以及PPT 16:9／A4横向两种规格的PDF和PNG导出
- JSON 数据备份和恢复
- Supabase多电脑实时同步（配置后启用）

## 启用多人实时协作

1. 登录 [Supabase](https://supabase.com/) 并创建一个项目。
2. 打开Supabase项目的 **SQL Editor**，复制并运行 `supabase-schema.sql` 的全部内容。
3. 在 **Settings → API** 中复制：
   - Project URL
   - anon public key（不要使用service_role key）
4. 打开 `supabase-config.js`，填写：

```js
window.CALENDAR_SUPABASE_CONFIG = {
  url: '你的 Project URL',
  anonKey: '你的 anon public key',
  workspaceId: 'jomoo-global-marketing-calendar-2026'
};
```

5. 将配置相同的完整文件夹发给同事，或之后部署到统一网址。页面显示“实时同步已连接”后，任何一台电脑的修改都会同步到其他已打开页面。

当前按照已确认需求采用免登录共享模式，因此任何获得网页文件及配置的人都可以修改数据。免费Supabase项目连续一周无活动可能暂停，且不含自动备份，请定期导出JSON备份。

## 数据说明

- 初始事件的月份与国家分组以附件 `【待修改】2026营销日历.pptx` 中卡片的实际位置为准。
- PPT 未提供具体日期，因此初始事件均使用“仅月份”模式。
- 跨月卡片会在覆盖到的每个月份中显示。
- Excel与CSV始终导出全部事件；PDF与PNG统一导出“国家/地区 × 月份”全年矩阵，不受当前筛选条件影响。
- PPT版按照16:9画布生成；A4版按照横向A4比例生成，可分别选择PDF或PNG。

## 数据安全

本地模式的数据不会上传。Supabase模式会把事件、国家和标签同步到共享数据库，但语言、主题及当前视图仍保留为每位使用者自己的浏览器偏好。请定期通过“导出 → 导出JSON备份”保存数据。

## 代码结构

- `index.html`：页面结构与对话框
- `styles.css`：主题、响应式布局和组件样式
- `app.js`：数据模型、增删改、筛选、双语、导出和备份逻辑
- `supabase-config.js`：共享项目连接配置
- `supabase-schema.sql`：数据库表、权限与实时同步初始化脚本
- `vendor/`：Excel、PDF 和图片导出所需的本地前端依赖

所有业务数据字段和初始事件都集中在 `app.js` 顶部，便于后续扩展。
