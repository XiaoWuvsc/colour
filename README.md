# 色历 · CHROMATIC ALMANAC

一个面向设计师的年度色配色网站。收录 PANTONE 2000—2027 全部年度代表色，并把每一年的颜色重新编排成可直接使用的五色样板；同时提供一套在浏览器内运行的自定义配色实验室。共 28 个年份、30 种年度色、140 枚屏幕色值。

## 打开方式

无需安装、无需构建。直接双击 `index.html`，或在本目录启动一个静态文件服务器：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

建议使用较新的 Chrome、Edge、Safari 或 Firefox。网站使用 CSS `color-mix()`、原生 `<dialog>`、`:has()` 等现代特性。

## 预览

![色历首页](preview/desktop-hero.png)

![配色实验室](preview/desktop-lab.png)

## 功能

- **年度色谱**：2000—2027 共二十八组五色配色、三十种年度色，包含色值、角色、面积配比与使用建议；2016 与 2021 双年度色分别标注。
- **查看配方**：任意年度样板可打开详情，查看色彩比例、文字对比度（WCAG）并复制单色、全部 HEX 或 CSS 变量。
- **筛选与收藏**：按自然、未来、温度、中性筛选，也可只看已收藏的年度样板。
- **配色实验室**：以任意基准色生成五色调和，支持邻近、互补、三分、分裂互补、单色五种规则。
- **锁定与微调**：锁住喜欢的颜色再重新生成；点击色块中央调用系统取色器手动调色。
- **导出**：复制 CSS 变量，或导出一张 1600 × 1000 的配色 PNG。
- **我的色谱**：年度收藏和自定义配色保存在浏览器 `localStorage`，刷新后仍可继续编辑。

## 目录

```text
index.html              页面结构
styles.css              视觉系统与响应式样式
app.js                  年度色数据、配色算法与交互
assets/fonts/           本站实际使用的字体子集与 OFL 授权
```

## 数据说明

- 年度色名称、色号及日期参考 PANTONE Color of the Year 官方发布信息：
  https://www.pantone.com/color-of-the-year
- 2000—2026 的历史年度色屏幕色值交叉参考 Color Combinations 的公开清单：
  https://colorcombinations.org/trends/pantone-color-of-the-year/
- 最新收录 2027 年度色 Aqua Splash / 水漾蓝（PANTONE 14-4812，屏幕参考 #85CED1），官方于 2026 年 12 月 1 日公布：
  https://www.pantone.com/na/en-us/articles/press-releases/pantone-announces-color-of-the-year-2027-aqua-splash
- 页面中的十六进制色值为屏幕使用的 sRGB 近似值，适合数字设计示意，不等同于纺织或印刷色值。
- 每组中的辅助色、深浅色、面积比例和使用建议为本站的编辑性再设计，并非 PANTONE 官方配色方案。
- PANTONE® 是 Pantone LLC 的注册商标。本站为非官方独立项目。
- 2016 年与 2021 年为双年度色，因此时间轴和页脚中使用了双色标识：
  2016 年为 Rose Quartz（13-1520）与 Serenity（15-3919）；2021 年为 Ultimate Gray（17-5104）与 Illuminating（13-0647）。

## 字体

字体文件存放于 `assets/fonts/`，均为 SIL Open Font License 1.1 授权的开源字体：

- Instrument Serif
- DM Sans
- DM Mono
- Noto Serif SC
- Noto Sans SC

中文与拉丁字体经过了字符子集化处理，只包含本站页面实际使用的字符，以减小加载体积。如果修改页面中文文案，需要重新生成中文子集，否则新增汉字会回退到系统字体。对应授权原文见 `assets/fonts/OFL-*.txt`。

## 本地数据

- `chromatic-almanac:saved:v1`：我的色谱收藏
- `chromatic-almanac:lab:v1`：实验室最后一次配色状态

清除浏览器站点数据即可重置。
