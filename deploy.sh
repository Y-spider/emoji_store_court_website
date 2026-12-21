#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
cd -- "$project_dir"

for command_name in git node npm; do
    if ! command -v "$command_name" >/dev/null 2>&1; then
        printf '缺少依赖 %s\n' "$command_name" >&2
        exit 1
    fi
done

if ! node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 20 || (major === 20 && minor >= 19) ? 0 : 1)'; then
    printf '请使用 Node.js 20.19 或更高版本，当前为 %s\n' "$(node --version)" >&2
    exit 1
fi

printf '拉取当前分支\n'
GIT_TERMINAL_PROMPT=0 git pull --ff-only

printf '按锁文件安装构建依赖\n'
npm ci --include=dev

printf '构建捞图鸭官网\n'
# 与 Nginx 的 /duck/ 映射一致，其他部署可显式指定 SITE_BASE_PATH。
SITE_BASE_PATH="${SITE_BASE_PATH:-/duck/}"
SITE_BASE_PATH="${SITE_BASE_PATH%/}/"
export SITE_BASE_PATH
npm run build
test -f dist/index.html

# 同时检查脚本和样式是否使用了部署前缀。
if ! grep -Fq "src=\"${SITE_BASE_PATH}assets/" dist/index.html ||
   ! grep -Fq "href=\"${SITE_BASE_PATH}assets/" dist/index.html; then
    printf '错误：静态资源前缀不匹配，请检查 SITE_BASE_PATH=%s\n' "$SITE_BASE_PATH" >&2
    exit 1
fi

printf '构建完成\n提交 %s\n产物 %s/dist\n部署路径 %s\n' \
    "$(git rev-parse --short HEAD)" "$project_dir" "$SITE_BASE_PATH"
