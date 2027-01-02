# Lannes 的作品集

个人作品集和笔记，纯静态网站，不需要服务器和数据库。

## 内容放在哪

| 想改什么 | 改哪个文件 |
|---|---|
| 站名、简介、GitHub 链接、主题 | `src/config/site-content.json` |
| 项目作品 | `src/app/projects/list.json`，配图在 `public/images/projects/` |
| 文章笔记 | `public/blogs/<文章名>/index.md`，并在 `public/blogs/index.json` 加一条，`category` 填“阅读笔记”或“项目复盘” |
| 推荐阅读 | `src/app/blog/reading.json` |
| 开源工具 | `src/app/share/list.json`，`level` 填 `deep` 或 `light` |
| 游戏经历 | `src/app/games/list.json`，`hours` 留空表示没有时长记录；`cover` 是 Steam 官方宣传图的地址，打不开时显示 `fallback` 插画 |
| 个人简介 | `src/app/about/about.json` |

主题由 `themeId` 决定，现在用的是暖冬主题 `warm-winter`，还可以换成 `glass-sky`、`glass-spring`、`lotus-moonlight`、`monochrome-grid`。

暖冬主题的柿子树、雪坡、小村、热饮、针织头像和游戏插画都由 `scripts/art/` 里的代码画出，用浏览器打开 `render.html?scene=<场景名>` 就能重画。

## 本地运行

需要 Node.js 20.9 以上和 pnpm。

```bash
pnpm install
pnpm dev      # http://localhost:2025
pnpm build    # 成品在 out/，可以放到任何静态托管上
```

上线时设置环境变量 `SITE_URL` 为正式网址，站点地图和 RSS 会用到。

## 致谢

改自 [YYsuni/2025-blog-public](https://github.com/YYsuni/2025-blog-public)，MIT 许可。去掉了在线编辑、点赞和统计，改成静态导出。文章由我和 AI 协作整理。
