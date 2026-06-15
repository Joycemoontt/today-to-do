# 今天先做什么

一个温柔地告诉你“现在该做什么”的本地小房间。它不是 dashboard，也不是传统 todo list。

## 本地打开

最简单的方式：

1. 用 VS Code 打开这个文件夹。
2. 安装 VS Code 扩展 `Live Server`。
3. 右键 `index.html`，选择 `Open with Live Server`。

也可以在终端运行：

```bash
npm run dev
```

然后打开终端里显示的本地地址。

## 常见问题

如果你在终端看到：

```txt
sh: vite: command not found
```

说明你打开的是 Vite 版本项目，或者 `package.json` 里的 `dev` 命令被改成了 `vite`。这个静态版本不需要 Vite，正常的 `package.json` 应该是：

```json
{
  "scripts": {
    "dev": "python3 -m http.server 5173",
    "start": "python3 -m http.server 5173"
  }
}
```

如果你确实想运行 Vite 版本，请先在项目根目录运行：

```bash
npm install
npm run dev
```

如果你只是想马上预览这个项目，推荐直接用 Live Server 打开 `index.html`。

## GitHub Pages 部署

方式一：不用构建，直接部署根目录。

1. 在 GitHub 新建一个仓库。
2. 把本文件夹里的内容推送到仓库。
3. 打开仓库 `Settings` → `Pages`。
4. `Source` 选择 `Deploy from a branch`。
5. Branch 选择 `main`，Folder 选择 `/root`。
6. 保存后等待 GitHub 生成访问链接。

方式二：使用本项目自带的 GitHub Actions。

1. 打开仓库 `Settings` → `Pages`。
2. `Source` 选择 `GitHub Actions`。
3. 推送代码后，Actions 会自动发布静态站点。

## 数据存在哪里

所有数据都保存在浏览器本地：

```txt
localStorage key: today-first-do
```

换浏览器、清空缓存或换设备后，本地数据不会自动同步。

## 文件结构

```txt
.
├── index.html
├── src
│   ├── app.js
│   └── styles.css
├── package.json
├── .nojekyll
└── .github
    └── workflows
        └── pages.yml
```

## 主要功能

- 首页“现在该做什么？”
- Sidebar 今日路线同步
- WSJ、健身、学习、项目打卡
- 今日 30 秒复盘
- 自动生成周复盘
- 本地自动保存
- 移动端抽屉菜单
