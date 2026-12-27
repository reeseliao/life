# Reese / life — After Hours

> 潮汐、暗房，与不急着收尾的思考。  
> 线上地址：`https://reeseliao.github.io/life/` · Academic 主站：`https://reeseliao.github.io/`

基于 **Astro 5 + Tailwind CSS v4 + 原生 Canvas / Web Audio + KaTeX** 构建，部署于 GitHub Pages（GitHub Actions 自动构建）。

## 日常怎么写内容？

不需要碰代码，只需编辑 `src/content/` 里的 Markdown 文件：

- **随笔 / 断章**：放到 `src/content/writing/*.md`
  - `status: "finished"` → 完篇杂志排版（首字下沉 + 边注）
  - `status: "fragmented"` → 断章体（罗马数字分节 + 留白 + 生长中提示，无需强行收尾）
  - 正文里用 `<span class="annotated-phrase" data-note="你的id">某句话</span>` 即可关联右侧点击边注。
- **电影放映室**：放到 `src/content/cinema/*.md`
  - 在 frontmatter 里填 `scenes`（胶片场景条）、`pauseLogs`（时间码切片）、`motifs`、`palette`，正文直接写观后感。
- **思辨与建模**：放到 `src/content/thinking/*.md`
  - 支持标准 LaTeX 数学公式（`$...$` 与 `$$...$$`）；设 `hasInteractiveModel: true` 可自动挂载交互推演沙盒。
- **午夜书桌与此刻页**：分别编辑 `src/data/desk.ts` 与 `src/data/now.ts`。

## 本地命令

```bash
npm install
npm run dev      # 本地预览 (http://localhost:4321/life/)
npm run build    # 生成静态站点至 dist/
```

## 首次切到 GitHub Actions 部署的设置

1. 将当前仓库推送到 `https://github.com/reeseliao/life.git` 的 `main` 分支（旧 Hexo 文件保存在本地 `_legacy_hexo_backup/`，已被 `.gitignore` 忽略）。
2. 在 GitHub 仓库打开 **Settings → Pages → Build and deployment → Source**，切换为 **GitHub Actions**。
3. 之后每次 `git push`，GitHub Actions 都会自动构建并发布到 `https://reeseliao.github.io/life/`。
