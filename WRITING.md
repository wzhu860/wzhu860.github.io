# 如何发文章
1. 在 VS Code 打开仓库。复制 templates/article.md 到 content/blog/任意目录/英文短文件名.md。文件名决定链接，发布后尽量别改。不要把模板原件移走。
2. 保留开头两条 --- 和中间字段。title、date（YYYY-MM-DD）、category 必填。分类可随意新建；tags 用英文逗号。cover 可删。正文用 ## 加空格写二级标题，自动进入目录。
3. 图片放 public/images/，正文写 ![说明](/images/example.png)。PDF 放 public/documents/，写 [阅读 PDF](/documents/file.pdf)。路径不含 public，注意大小写。引用前先放好文件。
4. 首次 npm ci，之后 npm run dev，打开终端网址加 #blog 检查。npm run build 检查构建。
5. 在 main 上 git add content/blog public/images public/documents，git status 核对，再 git commit -m "Publish a note" 和 git push。到 Actions 看 Publish portfolio 是否变绿。
6. 这是公开仓库。不要提交隐私信息、密钥或未获授权的课件。draft: true 只隐藏列表，不能保密。
7. 缺文章先检查 YAML 缩进、冒号后空格、日期和必填字段。
