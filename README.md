# 远山来信 · Sonja 的 Vno 博客分享版

每次来访，都有机会遇见一幅故宫藏画。点一下封面的 **There's nothing here.**，山水退到左边，文章目录从右边展开。

![原站首页，故宫山水画上的明暗斜切封面与猫咪头像](docs/screenshots/cover.jpg)

![展开目录后，封面留在左侧，右侧列出音乐与读书笔记](docs/screenshots/index.jpg)

截图来自 Sonja 的原博客「遠い声と想像」。这次抽到的是清代李诂《仿米友仁山水横轴》。分享版使用示例文章和默认头像，你可以换成自己的内容。

## 在本机打开

1. 安装 Hugo。附带预编译样式，日常使用无需安装 Dart Sass。测试版本为 Windows 版 0.145.0 Extended 和 0.173.2。
2. 下载并解压仓库，或用 Git 克隆到本地，进入包含 hugo.toml 的文件夹，打开终端，运行 `hugo server`。
3. 浏览器访问终端显示的地址（通常为 http://localhost:1313/）。按 Ctrl+C 结束。无需 npm 或单独安装主题。

## 随机封面，每次来访都有机会遇见另一幅画

![同一个首页，换上宋代米友仁《潇湘奇观图卷》后的水墨山色](docs/screenshots/xiaoxiang.jpg)

同一扇窗，这次是宋代米友仁的《潇湘奇观图卷》。封面右下角会显示画名和出处。

**怎么轮换？** 第一次打开页面时，浏览器从当前图库随机抽取一幅，记住这次选择一小时。期间刷新或翻阅文章，看到的仍是同一幅。一小时后，下次打开或刷新页面时才会重新抽取，也可能抽到上一幅。一直停在页面上，画面不会自行切换。

仓库附带两份故宫博物院壁纸清单，各有 9 张图片的地址、题名和出处。浏览器直接从故宫网站加载图片，原图没有打包。离线或图片加载失败时，封面会保留渐变底色。

在 [hugo.toml](hugo.toml) 的 `[params.cover]` 下修改 `coverlib`，即可切换图库。

| `coverlib` 的值 | 封面 |
| --- | --- |
| `"gugong-painting"` | [故宫古画](static/js/gugong-painting.json)，默认图库 |
| `"gugong"` | [故宫文物](static/js/gugong.json) |
| `"my-covers"` | 你自己的图库，按下面的步骤添加 |
| `""` | 关闭图片轮换，只用渐变底色 |

### 把自己的照片放上封面

1. 新建 `static/images/`，放入自己的照片。例如 `mountain.jpg` 和 `cat.jpg`。
2. 把 [示例清单](docs/my-covers.json) 复制到 `static/js/my-covers.json`，按实际文件名填写 `url`，用 `title` 写标题、`wp` 写署名。想固定一张封面，就只留一项。

```json
{
  "images": [
    { "url": "/images/mountain.jpg", "title": "雨后远山", "wp": "摄影：小林" },
    { "url": "/images/cat.jpg", "title": "阳台上的猫", "wp": "摄影：小林" }
  ]
}
```

3. 在 `hugo.toml` 中找到已有的 `[params.cover]`，把这一段改为

```toml
[params.cover]
coverlib = "my-covers"
```

保存后打开首页即可。图片路径从 `static/` 下面开始写，部署到 GitHub Pages 项目站也不用加仓库名。使用本地图库时，封面不再向故宫网站请求图片。公开建站时请使用自己拍摄或获准使用的图片。

## 换成你的内容

- 在 hugo.toml 中改站名、副标题、作者、按钮和菜单。头像默认取标题首字。也可以放入 static/images/avatar.jpg，再设 avatar = "/images/avatar.jpg"。
- 示例文章在 content 下。照着复制 Markdown 即可，thumb 可填自己的缩略图路径，myseries 可设系列名。发布前删除示例文章。
- coverColor 为 slash 时使用原版 130° 明暗斜切，slash-gradual 为柔和渐变。
- 评论默认关闭。需要时去 https://giscus.app/ 配置自己的 GitHub Discussions，把页面给出的 repo、repo-id、category、category-id 依次填到 params.comments 的 repo、repoid、category、categoryid，再将 enabled 设为 true。
- 部署前修改 hugo.toml 的 baseURL，末尾保留斜线。独立域名示例为 https://example.org/，GitHub Pages 项目站示例为 https://用户名.github.io/仓库名/（用实际地址替换）。在项目根目录运行 hugo，发布 public 目录中的内容。不要把 public 写进网址。
- 头像、thumb 和 JSON 的本地图片路径从 static 目录算起，例如 /images/cover.jpg，无需手动添加仓库名。文章正文建议用相对链接。
- 默认样式为 assets/theme.css，原 SCSS 仍在 assets/scss。修改 SCSS 后，可以用 Hugo Extended 0.145.0 在临时目录把 layouts/partials/head.html 的 resources.Get "theme.css" 替换为 resources.Get "scss/main.scss" | css.Sass | minify，运行 hugo，将 public/scss 下生成的 CSS 文件复制回正式目录的 assets/theme.css。

## 来源及修改

原版 Vno Jekyll 由 onevcat 制作，https://github.com/onevcat/vno-jekyll 。Hugo 移植由 Shanli Xing（xslings）完成，见 https://github.com/xslings/Vno-Hugo 。本包基于 Sonja 的 2023 年自用改版，按原目录所附 LICENSE 保留 CC BY-NC-SA 4.0 署名、非商业、相同方式共享条款。Bourbon 的许可另见 BOURBON-LICENSE.md。外链图片权利归各自权利人。

这是整理后的独立示例站。沿用斜切样式、封面与文章模板，重写了轮换与滑动脚本，移除了统计、私人文章、个人照片和账号配置。未附 Hugo 程序。
