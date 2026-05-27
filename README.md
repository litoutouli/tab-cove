# TabCove

---

[English](#features) · [中文介绍](#中文介绍)

---

TabCove is a Chrome new tab dashboard for people who keep too many browser tabs open. It groups open tabs by domain, helps you close or save them quickly, and keeps a small to-do list beside your current browsing context.

No account, no server, no build step. Everything runs locally in your browser with Chrome Manifest V3.

## Features

- Groups open tabs by domain on every new tab page
- Closes a single tab, a whole domain group, duplicate tabs, or all open tabs
- Saves tabs for later before closing them
- Keeps a local to-do list with done/archive states
- Shows quick links for Gmail, GitHub, X, and YouTube by default
- Supports light and dark themes
- Stores data locally with `chrome.storage.local`
- Uses a blue visual theme and a custom TabCove icon

## Install Locally

1. Download or clone this repository.
2. Open `chrome://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked**.
5. Select the `extension/` folder inside this project.
6. Open a new tab.

The folder you select should contain `manifest.json`. For this project, that means selecting:

```text
TabCove-main/extension
```

## Project Structure

```text
TabCove-main/
  README.md
  GITHUB_SETUP.md
  extension/
    manifest.json
    index.html
    app.js
    background.js
    settings.js
    search.js
    theme.js
    style.css
    icons/
```

## Privacy

TabCove is local-first:

- Open tabs are read through the Chrome Tabs API so the dashboard can group and close them.
- To-dos, saved-for-later items, quick links, and theme settings are stored in `chrome.storage.local`.
- No browsing data is uploaded to a server.
- Quick link and tab favicons are loaded from Google's favicon service.

## Credits

TabCove is an iteration on the Tab Out idea and codebase originally created by [Zara Zhang](https://github.com/zarazhangrui/tab-out), with additional work from the Tab Out 2.0 fork. This version focuses on a cleaner blue visual direction, simplified branding, and a local Chrome extension workflow.

## License

License is not finalized yet. Before publishing publicly, confirm the original project's license and choose the license you want for TabCove.

---

## 中文介绍

TabCove 是一个 Chrome 新标签页插件，用来整理、保存和关闭浏览器标签页。它会把当前打开的标签页按域名分组，并在新标签页中展示出来，让你可以快速关闭单个标签、关闭整组标签、清理重复标签，或者把暂时不看的页面保存到稍后再看。

### 主要功能

- 在新标签页中按域名分组显示当前打开的标签页
- 支持关闭单个标签、关闭整组标签、关闭重复标签、关闭全部标签
- 支持把标签页保存到稍后再看
- 内置本地 To-do 清单
- 默认快捷入口：Gmail、GitHub、X、YouTube
- 支持浅色 / 深色主题
- 所有数据保存在浏览器本地

### 本地安装

1. 下载或克隆这个项目。
2. 打开 `chrome://extensions`。
3. 开启右上角 **开发者模式**。
4. 点击 **加载已解压的扩展程序**。
5. 选择项目里的 `extension/` 文件夹。
6. 打开新标签页即可使用。

需要选择的目录是：

```text
TabCove-main/extension
```
