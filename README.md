# 🔧 DevToolBox — Free Developer & Productivity Tools

> 12+ 免费在线工具，无需注册，即开即用。

**在线访问：** `https://454095ee911267.lhr.life` （临时隧道地址）

## 🛠️ 包含工具

| 工具 | 说明 | API 端点 |
|------|------|----------|
| 📱 QR 码生成器 | 文本/URL → 二维码图片 | `POST /api/qr` |
| { } JSON 格式化 | 美化/压缩/验证 JSON | 纯前端 |
| 🔐 Base64 编解码 | 文本 ↔ Base64 | 纯前端 |
| #️⃣ 哈希生成器 | MD5/SHA1/SHA256/SHA512 | `POST /api/hash` |
| 🆔 UUID 生成器 | 批量 UUID v4 | `GET /api/uuid/:count` |
| 🔑 密码生成器 | 高强度随机密码 | 纯前端 |
| 🎨 颜色转换器 | HEX ↔ RGB ↔ HSL | `POST /api/color` |
| ⏰ 时间戳转换 | Unix ↔ 日期时间 | `POST /api/timestamp` |
| 📝 Lorem Ipsum | 随机占位文本 | `GET /api/lorem/:paragraphs` |
| 🔗 URL 编解码 | URL Encode/Decode | 纯前端 |
| 📊 文本对比 | Diff 两个文本 | 纯前端 |
| 🔤 大小写转换 | UPPER/lower/camel/snake/kebab | 纯前端 |

## 🚀 快速开始

```bash
# 克隆
git clone <repo-url> && cd devtoolbox

# 安装
npm install

# 启动
npm start
# 访问 http://localhost:3000
```

## 📡 API 使用示例

```bash
# 生成 QR 码
curl -X POST http://localhost:3000/api/qr \
  -H "Content-Type: application/json" \
  -d '{"text":"https://example.com","size":300}'

# 生成 UUID
curl http://localhost:3000/api/uuid/5

# 哈希
curl -X POST http://localhost:3000/api/hash \
  -H "Content-Type: application/json" \
  -d '{"text":"hello","algorithm":"sha256"}'

# 颜色转换
curl -X POST http://localhost:3000/api/color \
  -H "Content-Type: application/json" \
  -d '{"input":"#6c5ce7"}'

# 时间戳转换
curl -X POST http://localhost:3000/api/timestamp \
  -H "Content-Type: application/json" \
  -d '{"input":"1700000000","type":"unix"}'
```

## 💰 变现路径

1. **Google AdSense** — 页面已预留广告位，接入后自动展示
2. **Buy Me a Coffee / 爱发电** — 捐赠按钮已集成
3. **GitHub Sponsors** — 开源项目可申请
4. **高级 API** — 速率限制免费版 + 付费无限制 API
5. **白标/嵌入** — 企业可购买嵌入式工具组件

## 🏗️ 技术栈

- **后端:** Node.js + Express
- **前端:** 纯 HTML/CSS/JS（零依赖，极速加载）
- **部署:** 任何支持 Node.js 的平台
- **依赖:** qrcode, nanoid（最小依赖）

## 📄 License

MIT
