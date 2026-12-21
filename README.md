# Jessica Zhu · Portfolio
安装 Node.js 22.12+，进入包含 package.json 的目录，依次运行 npm ci 和 npm run dev。打开终端打印的网址。

## 先读什么
1. index.html 的 root 是入口，src/main.tsx 最后一行把 App 放进去。
2. 看 projects 数组，再找 projects.map。试着改一条 summary，观察页面变化。key 用项目名，因此名称不要重复。
3. 找 toggle：useState 让页面重新渲染，localStorage 负责刷新后保留选择。试着解释为什么需要两者。
4. src/style.css 的 .night 改写颜色变量。md:grid-cols-2 是 Tailwind 的响应式工具类。
5. 发文请读 [中文写作指南](WRITING.md)。src/posts.ts 读取 Markdown，Blog.tsx 负责筛选，Article.tsx 渲染正文。src/Harbour.tsx 是 SVG 插画。

## 部署
将本目录的内容（包括隐藏的 .github 文件夹）放在 GitHub 仓库根目录。个人主页仓库名为 用户名.github.io。先核对个人资料及文章，再到 Settings → Pages → Source 选择 GitHub Actions。推送到 main 或在 Actions 手动运行 Publish portfolio。构建命令 npm run build；本地检查用 npm run preview。

