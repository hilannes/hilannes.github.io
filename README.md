# Lannes 的作品集

个人作品集和笔记，纯静态网站，不需要服务器和数据库。

## 内容放在哪

| 想改什么 | 改哪个文件 |
|---|---|
| 站名、简介、GitHub 链接、主题 | `src/config/site-content.json` |
| 我的项目 | `src/app/projects/list.json`，配图在 `public/images/projects/` |
| 文章 | `public/blogs/<文章名>/index.md`，并在 `public/blogs/index.json` 加一条 |
| 推荐分享 | `src/app/share/list.json`，`level` 填 `deep` 或 `light` |
| 关于我 | `src/app/about/about.json` |

主题把 `themeId` 改成 `bamboo-ink`（现在用的朱红色"朱竹"）、`glass-sky`、`glass-spring`、`lotus-moonlight`、`monochrome-grid` 之一。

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
