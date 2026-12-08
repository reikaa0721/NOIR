# NOIR

**网站** [noir-darkroom.vercel.app](https://noir-darkroom.vercel.app/)

**源码** [reikaa0721/NOIR](https://github.com/reikaa0721/NOIR)

NOIR 是虚构的独立奢侈品牌与互动商城。首发系列《暗室》（The Darkroom）包括 Arc 01 手提包、Eclipse 太阳镜、Veil 羊绒围巾、Fold 卡夹、Trace 耳饰与 Afterlight 淡香精。品牌视觉以墨黑、暖灰与古金色为基调，采用 Instrument Serif、Inter 和系统中文字体。产品与工坊图像为本项目生成的原创视觉资产。

## 商城体验

- 系列与商品独立网址，支持类别筛选、价格排序、中文与英文关键词搜索。
- 商品详情含设计介绍、材质、尺寸与保养方式。收藏和购物袋在页面刷新后保留。
- 购物袋支持调整数量、移除与实时小计。提交演示订单后可查阅明细和历史记录。
- 订单、收藏与购物袋使用浏览器 localStorage。数据按浏览器和站点隔离，清除站点数据会移除记录。演示结账只记录所选地区与订单明细，无付款和配送。

## 本地运行

需要 Node.js 22.12 或更新版本。

```sh
npm ci
npm run dev
```

开发服务使用端口 3000。生产构建输出到 `dist/`。

```sh
npm run build
npm run preview
```

## 浏览器测试

```sh
npx playwright install chromium
npm test
```

测试使用 Playwright 的桌面 Chrome 与 Pixel 7 移动配置。覆盖系列、商品深链接、搜索、收藏、购物袋、结账、订单持久化与自动化可访问性检查。可设置 `CHROMIUM_PATH` 指向已安装的 Chromium，或设置 `BASE_URL` 对已部署站点运行同一套测试。

## 部署

托管于 Vercel Hobby，使用免费的 `vercel.app` 子域名。构建命令为 `npm run build`，输出目录为 `dist`。`vercel.json` 为商品、工坊和订单等前端路由提供深链接支持。项目无外部运行时密钥或付费服务。
