# 远山来信 · Sonja 的 Vno 博客分享版

点一下封面的 **There's nothing here.**，山水退到左边，文章目录从右边展开。

![原站首页，故宫山水画上的明暗斜切封面与猫咪头像](docs/screenshots/cover.jpg)

![展开目录后，封面留在左侧，右侧列出音乐与读书笔记](docs/screenshots/index.jpg)

截图来自 Sonja 的原博客「遠い声と想像」。封面选用故宫博物院的清代李诂《仿米友仁山水横轴》。分享版使用示例文章和默认头像，你可以换成自己的内容。

## 在本机打开

1. 安装 Hugo。附带预编译样式，日常使用无需安装 Dart Sass。测试版本为 Windows 版 0.145.0 Extended 和 0.173.2。
2. 下载并解压仓库，或用 Git 克隆到本地，进入包含 hugo.toml 的文件夹，打开终端，运行 `hugo server`。
3. 浏览器访问终端显示的地址（通常为 http://localhost:1313/）。按 Ctrl+C 结束。无需 npm 或单独安装主题。

## 换成你的内容

- 在 hugo.toml 中改站名、副标题、作者、按钮和菜单。头像默认取标题首字。也可以放入 static/images/avatar.jpg，再设 avatar = "/images/avatar.jpg"。
- 示例文章在 content 下。照着复制 Markdown 即可，thumb 可填自己的缩略图路径，myseries 可设系列名。发布前删除示例文章。
- coverColor 为 slash 时使用原版 130° 明暗斜切，slash-gradual 为柔和渐变。
- coverlib 可选 gugong-painting 或 gugong，使用 static/js 下的同名 JSON，直接向故宫博物院请求壁纸，一小时内保持同一幅。图片不在压缩包内，离线或加载失败显示渐变底色。设为空字符串可关闭外链。建议公开建站时换成自有或获得许可的图片。可用自己的 JSON，形如 {"images":[{"url":"/images/cover.jpg","title":"山中","wp":"摄影者"}]}。
- 评论默认关闭。需要时去 https://giscus.app/ 配置自己的 GitHub Discussions，把页面给出的 repo、repo-id、category、category-id 依次填到 params.comments 的 repo、repoid、category、categoryid，再将 enabled 设为 true。
- 部署前修改 hugo.toml 的 baseURL，末尾保留斜线。独立域名示例为 https://example.org/，GitHub Pages 项目站示例为 https://用户名.github.io/仓库名/（用实际地址替换）。在项目根目录运行 hugo，发布 public 目录中的内容。不要把 public 写进网址。
- 头像、thumb 和 JSON 的本地图片路径从 static 目录算起，例如 /images/cover.jpg，无需手动添加仓库名。文章正文建议用相对链接。
- 默认样式为 assets/theme.css，原 SCSS 仍在 assets/scss。修改 SCSS 后，可以用 Hugo Extended 0.145.0 在临时目录把 layouts/partials/head.html 的 resources.Get "theme.css" 替换为 resources.Get "scss/main.scss" | css.Sass | minify，运行 hugo，将 public/scss 下生成的 CSS 文件复制回正式目录的 assets/theme.css。

## 来源及修改

原版 Vno Jekyll 由 onevcat 制作，https://github.com/onevcat/vno-jekyll 。Hugo 移植由 Shanli Xing（xslings）完成，见 https://github.com/xslings/Vno-Hugo 。本包基于 Sonja 的 2023 年自用改版，按原目录所附 LICENSE 保留 CC BY-NC-SA 4.0 署名、非商业、相同方式共享条款。Bourbon 的许可另见 BOURBON-LICENSE.md。外链图片权利归各自权利人。

这是整理后的独立示例站。沿用斜切样式、封面与文章模板，重写了轮换与滑动脚本，移除了统计、私人文章、个人照片和账号配置。未附 Hugo 程序。
