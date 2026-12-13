# DIMENSION · 维度智能装备

企业官网：https://www.dimensiontech.cn/

网站采用静态HTML、CSS和JavaScript，包含公司介绍、业务领域、项目案例和联系页面。项目照片和原有哔哩哔哩视频在案例页展示，公开联系入口统一为邮箱。

## 部署

- Cloudflare Pages项目：dimension
- 生产分支：main，已启用自动部署
- 发布目录：仓库根目录，入口为index.html
- 无需前端框架构建或额外CDN依赖
- sitemap.xml和robots.txt随网站发布

## 2026-12-13改版

采用五项主导航与独立案例详情，更新13个项目案例及对应照片，保留原站4个项目视频。页面适配电脑和手机。

发布前旧版保留在分支codex/backup-before-website-20261213，原提交为8361104a138e0f2ae286af9024ddae7e6dbc4364。

需要恢复时，可在Cloudflare Pages部署记录选择旧成功生产部署回退，并撤销对应的发布提交，保留Git历史。
