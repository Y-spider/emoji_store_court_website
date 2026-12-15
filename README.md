# 表情法庭

表情便利店的独立玩家网页。当前版本提供 Vue 3 项目骨架、移动端首页和生产构建。好友房与对局同步后续接入 Java 服务。

## 本地开发

需要 Node.js 20.19 或更高版本。

```bash
npm ci
npm run dev
```

打开 [本地预览](http://localhost:5180/court/)。

## 服务器拉取和打包

```bash
git clone https://github.com/Y-spider/emoji_store_court_website.git
cd emoji_store_court_website
bash deploy.sh
```

后续更新时再次运行 `bash deploy.sh`。它只允许快进拉取，并使用锁文件安装依赖。产物在 `dist/`。服务器需要能访问 GitHub 和 npm 源。私有仓库上线前需要为服务器配置只读凭据。

默认访问路径是 `/court/`。如需发布在独立子域名根路径，可以使用 `COURT_BASE_PATH=/ bash deploy.sh`。

Nginx 可在已有站点中增加以下配置，并把示例目录改成实际的构建产物路径。

```nginx
location = /court {
    return 301 /court/;
}

location ^~ /court/ {
    alias /www/wwwroot/emoji_store_court_website/dist/;
    index index.html;
}
```

打包脚本只生成静态文件。首次上线需要配置并重载 Nginx。
