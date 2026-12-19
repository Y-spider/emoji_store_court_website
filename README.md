# 捞图鸭官网

沿用表情法庭仓库，原游戏源码保留在 src/App.vue、Bench.vue、Judge.vue 和 style.css，当前入口为 src/Home.vue。

Node 20.19+，npm ci 后 npm run dev 本地预览，npm run build 输出 dist。服务器运行 bash deploy.sh 拉取当前分支并构建。默认部署在根目录，子路径可指定 SITE_BASE_PATH，兼容原 COURT_BASE_PATH。

同域 /emoji/duck/version/ 需代理至 Java 服务并移除 /emoji 前缀。下载时查询 release 渠道，基准版本为 1，仅能获取高于 1 且满足放量策略的版本。优先使用下载票据，否则使用接口返回的 HTTPS 链接。官网不模拟客户端完成下载回执。独立 Vite 预览未连接 Java 时会显示重试提示。

演示仅使用本地样图，不采集网页访客屏幕。
