# 双语博客发文指南
1. 在 VS Code 打开仓库，新建 content/blog/ai/langchain/。每篇文章用一个文件夹，目录决定链接，发布后不要随意改名。
2. 复制 [中文模板](templates/zh.md) 到该目录，文件名保持 zh.md。只写中文即可发布。以后将 [英文模板](templates/en.md) 复制到同一目录，填上译文，就会自动配对，无需改 React。不要把空模板当译文提交。网站不调用翻译 API。
3. 保留顶部两行 --- 及中间字段，title、date（YYYY-MM-DD）、category 必填。两个版本保持相同日期、分类和标签，翻译标题、摘要、正文和图片说明。可删除 cover。用 ## 加空格写小标题。技术标签保留原文，新分类原样显示。
4. 默认英文，导航栏可切换，浏览器记住选择。单语文章仍显示原文；双语文章可对照。搜索同时匹配两种语言。旧的单文件文章仍可用，在头部加 lang: zh 或 lang: en 指定语言；迁移时将原文件移入同名目录，避免重复。
5. 图片放 public/images/，正文写 ![说明](/images/example.png)。PDF 放 public/documents/，写 [阅读 PDF](/documents/file.pdf)。路径不含 public，注意大小写。引用前先放好文件。
6. 首次 npm ci，之后 npm run dev，打开终端网址加 #blog 检查。npm run build 检查构建。
7. 在 main 上 git add content/blog public/images public/documents，git status 核对，再 git commit -m "Publish a note" 和 git push。到 Actions 看 Publish portfolio 是否变绿。
8. 这是公开仓库。不要提交隐私信息、密钥或未获授权的课件。draft: true 只隐藏列表，不能保密。
9. 缺文章先检查 YAML 缩进、冒号后空格、日期和必填字段。
