# LGY923 · 博客

一个纯静态的个人博客。没有框架，没有构建步骤，也没有数据库 —— 只有 HTML、CSS、JavaScript，以及一个放文章的文件夹。

## 页面

- 首页：文章列表，支持关键词搜索和标签筛选
- 文章页：长文排版、阅读进度条、上一篇 / 下一篇
- 关于页
- 404 页
- RSS 订阅：`feed.xml`
- 顶部「联系我」指向 `assets/about-me.mp4`

其他细节：明暗主题切换（记忆偏好、跟随系统）、响应式布局、无障碍焦点样式、`prefers-reduced-motion` 支持。

## 目录结构

```text
.
├── index.html              # 首页
├── about.html              # 关于
├── 404.html                # 404
├── feed.xml                # RSS
├── assets/
│   ├── css/style.css       # 全部样式
│   ├── js/main.js          # 主题 / 菜单 / 搜索 / 进度条
│   ├── favicon.svg
│   └── about-me.mp4        # 联系我视频
└── posts/                  # 文章页
    ├── ep1.html
    ├── ep2.html
    ├── ep3.html
    └── ep4.html
```

## 本地预览

任选一种方式，在仓库根目录运行：

```bash
# Python
python -m http.server 8000

# 或者 Node
npx serve .
```

然后打开 <http://localhost:8000>。

## 新增一篇文章

1. 复制 `posts/ep1.html`，重命名为新的文件名，例如 `posts/hello-2027.html`。
2. 修改 `<title>`、`<h1>`、`.post-meta` 中的日期与标签，以及 `.prose` 里的正文。
3. 更新 `.post-nav` 中的上一篇 / 下一篇链接（可选）。
4. 在 `index.html` 的 `<ul id="post-list">` 中复制一个 `li.post-item`，更新：
   - `data-tags`：标签，逗号分隔，用于筛选；
   - `data-search`：可被搜索的文本；
   - 日期、标题、摘要、标签和链接。
5. 同步更新 `feed.xml`（可选，但推荐）。

## 发布到 GitHub Pages

在 GitHub 仓库的 **Settings → Pages** 中：

- Source 选择 **Deploy from a branch**
- Branch 选择 **main**，目录选择 **/ (root)**
- 保存后等待片刻

站点地址：<https://lgyhappy.github.io/lgy/>

`.nojekyll` 已包含在仓库中，GitHub Pages 会直接按静态文件发布。

## 说明

- 站点没有任何第三方依赖，也不包含统计或追踪脚本。
- 页面与脚本由 AI 协助完成，内容持续更新。
