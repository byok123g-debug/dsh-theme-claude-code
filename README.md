# dsh-theme-claude-code

[![License: MIT](https://img.shields.io/badge/license-MIT-D97757.svg)](LICENSE)
![DSH plugin](https://img.shields.io/badge/DSH-plugin-8A6E58.svg)

给 DeepSeek Harness（DSH）换一套 Claude 画风：默认米白纸底 + 近黑字 + 赤陶橙强调，一键切到夜间暖炭模式。

A Claude-flavored theme plugin for DeepSeek Harness: daylight paper by default, one-click night mode, terracotta accent, Claude brand marks, corner-dots running indicator, and a clearly-labeled fake subscription UI.

> **新版：三态皮肤 + 设置页切换** — 见 [dsh-theme-duo](https://github.com/byok123g-debug/dsh-theme-duo)（Claude Code / Codex / DeepSeek Harness 原生）。

> 非官方粉丝主题，与 Anthropic、DeepSeek 均无关联。Claude 是 Anthropic 的商标，DeepSeek Harness 是 DeepSeek 的产品。**「假装订阅」是纯 UI 演示，不会发起支付，也不会创建真实订阅。**

## 效果

日间（默认）与夜间两种外观，截图来自 desktop profile，已裁掉对话和工作区内容。

<table>
  <tr>
    <td><img src="assets/day-sidebar.png" width="300" alt="日间侧栏：Claude Code 品牌与假订阅卡片"></td>
    <td><img src="assets/day-composer.png" width="620" alt="日间输入区：> 提示符与模型别名"></td>
  </tr>
</table>

<img src="assets/day-hero.png" width="460" alt="日间新会话 hero">

夜间模式：

<table>
  <tr>
    <td><img src="assets/sidebar.png" width="300" alt="夜间侧栏"></td>
    <td><img src="assets/composer.png" width="520" alt="夜间输入区"></td>
  </tr>
</table>

<img src="assets/subscription.png" width="640" alt="假订阅三档弹窗">

## 外观切换

- 默认米白纸底。右下角圆形按钮在 ☾ / ☀ 之间切换，也可以按 `Ctrl+Shift+L`。
- 选择写进 `localStorage` 的 `dsh-cc-appearance`（`light` / `dark`），刷新后保留。

## 特性

- **配色**：日间是中性纸阶（`#F7F6F3` 底 / `#211F1C` 字 / `#D97757` 强调），夜间回到暖炭；覆盖 `--dsw-static-*` 色阶和一批 alias token。
- **字体与形状**：界面用系统无衬线栈，代码和输入区保留 Cascadia Mono；圆角收紧，选区用赤陶色。
- **终端细节**：输入卡左侧赤陶色 `>` 提示符，锚在输入行上；终端绿光标。
- **品牌换皮**：侧栏品牌、折叠 rail、新会话 hero 的鲸鱼都换成赤陶色 Claude 星芒，字标换成 "Claude Code"；文档标题同步替换。
- **模型别名**：`4 Pro` 显示为 "Claude Haiku 5"，`4.1 Flash` 显示为 "Claude Opus 5.5"；**仅显示层**，真实模型切换和下拉菜单不变。
- **侧栏简化**：除固定「插件」入口外，其他面板入口收进「更多」。
- **思考指示器**：接入 [corner-dots](https://github.com/sentacraft/corner-dots) 的六种状态（think / search / write / read / code / default），按最近一个动作自动切换，带 watchdog 防止 rAF 停摆。
- **假装订阅**：新会话下方的 Claude Pro 卡片，Free / Pro / Max 三档 $0，状态写进 `localStorage`，随时可取消。

## 安装

### 从本仓库安装

```bash
git clone https://github.com/byok123g-debug/dsh-theme-claude-code.git
```

然后在 DSH 的插件管理器里选择「从目录安装」，指向克隆下来的目录；或把目录放进 profile 的 `node_modules`，并在 `cordis.patch.yml` 里加：

```yaml
- insert:
    - id: theme-claude-code
      name: 'dsh-theme-claude-code'
```

装完刷新或重开窗口即可。停用插件会立即恢复原主题和官方品牌。

## 卸载 / 停用

在插件管理器里禁用或移除 `dsh-theme-claude-code`。插件通过 `ctx.effect` 注册的所有样式、slot、观察器和监听器都会在停用时清理。

## 隐私

本插件只读写两个 `localStorage` key：`dsh-claude-fake-plan`（假订阅状态）和 `dsh-cc-appearance`（日间/夜间选择）。不发起网络请求，不采集遥测，不读取或上传消息正文。

## 实现细节

- 通过 `ctx.theme.overrideTokens('dsh-theme-claude-code', ...)` 叠一层 token 覆盖，不改注册表；外观模式写 `localStorage`，通过 `data-ds-dark-theme` 与 `color-scheme` 生效，插件停用即还原。
- 覆盖 `--dsw-static-*` 暖色阶（alias 层会跟着解析），再补一批 rgba 字面量与 diff / JSON / toast 的 alias。
- 字体、圆角、选区颜色用一段全局 CSS 注入（`html body` 覆盖 `:root` 的默认值）。
- 品牌用 `ctx.slots.register(..., { priority: -1 })` 以更低优先级遮住官方的鲸鱼 + 字标；侧栏折叠 rail 和新会话 hero 的 mark 走同一个品牌 slot。停用后自动还原。
- 模型 chip 只在显示层替换文本，`data-provider-id` / `data-model-id` 和真实 provider/model 都不动。
- 侧栏简化用 CSS 收行，不点 DOM、不依赖 CSS Module 哈希；固定「插件」入口保留，避免把插件管理藏进「更多」。
- corner-dots 的参数方程直接嵌在 `client.js` 里，不引 ESM、不用 eval，避开 CSP；用 `MutationObserver` 盯 `[data-chat-running]`，保留原图标容器做尺寸，隐藏鲸鱼帧和静态 SVG，塞入 48×48 SVG；另加 1 秒 watchdog。
- 假订阅卡片和弹窗由 `installSubscription()` 注入，纯前端状态；关闭弹窗、取消订阅、折叠侧栏都做了处理。
- 如果宿主没有 `overrideTokens`（旧版），自动退化为在 `body` / `body[data-ds-dark-theme]` 上写同样的 CSS 变量。

## 兼容性

在 DSH 0.3.x 的 desktop profile 上开发和测试；`package.json` 的 `engines.dsh` 声明最低 0.2.2-rc.1，其他版本未逐一验证。

## 开发

`client.js` 是直接加载的浏览器 bundle，没有构建步骤。改完 `node --check client.js`（或 `npm run check`），在 DSH 里刷新页面看效果。

## 许可证

[MIT](LICENSE) © 2026 byok123g-debug

第三方组件与素材的许可见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)：

- [corner-dots](https://github.com/sentacraft/corner-dots)：MIT，© 2026 SentaCraft。
- [Simple Icons](https://simpleicons.org/)：CC0 1.0，Claude 星芒 path。
