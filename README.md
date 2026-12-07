# iNotes Pro — 官网 / 隐私政策页

纯静态站点：没有构建步骤、没有 npm 依赖、没有 CDN 请求（字体用系统字体栈），
亮色/暗色自动跟随系统。直接把 `website/` 目录丢到任何静态托管上就能跑。

## 文件

| 文件 | 说明 |
| --- | --- |
| `index.html` | 落地页（hero、卖点、特性网格、Google 数据说明、NCII 声明、联系 CTA） |
| `privacy.html` | 隐私政策（含 Google API Limited Use 声明，用于 OAuth 验证 / Play 审核） |
| `assets/styles.css` | 全部样式，语义色令牌 + `prefers-color-scheme` |
| `assets/app-icon.png` | 应用图标，取自 `iwishlo/src/main/res/mipmap-xxxhdpi/logo.png`（192×192） |

## 本地预览

直接双击 `index.html` 即可；想用 HTTP 环境：

```powershell
cd website
python -m http.server 8080
```

## 部署

- **GitHub Pages**：把 `website/` 内容推到一个仓库，Settings → Pages → 选分支根目录。
- **Netlify / Cloudflare Pages**：拖拽 `website/` 目录，不需要 build command，publish 目录填 `/`。

## 上线前必做（TODO）

- [ ] 把 `index.html` 与 `privacy.html` 里的 `https://example.com/...`（`canonical`、`og:image`）换成真实域名；`og:image` 必须是绝对地址。
- [ ] 把 CTA 里的 `mailto:` 换成真实联系邮箱（`index.html` 末尾），隐私政策里的联系方式也一起改。
- [ ] 隐私政策里的 “Last updated” 改成实际发布日，并让法务/自己再核一遍措辞。
- [ ] 上架后取消 `index.html` 里被注释掉的 Google Play 按钮，填入真实包名。
- [ ] 建议从 App 资源重新导出 512×512 图标作 `favicon`/`apple-touch-icon`，再补一张 1200×630 的 `og:image`；当前 192×192 只够做 favicon。
- [ ] Play Console → App content → Privacy policy 填 `https://你的域名/privacy.html`。

## 关于原站

原来那份 `app/page.tsx` + `app/privacy/page.tsx` 是 Next.js + Tailwind 项目，
但这个页面没有任何动态逻辑（纯静态文案 + 锚点 + 一个 mailto 链接），
用 Next.js 跑意味着为了一个页面引入 SSR/构建/依赖。所以这里保留原有信息架构
和视觉语言（同一套 neutral 配色、同样的 6/10 条卖点、同样的分区顺序），
改写成 3 个静态文件，构建时间、依赖漏洞面和托管成本都归零。
