# Nestie · 晴窗
第一关《搬来第一天》是一个可离线运行的 WebGL 3D 小屋。打开 public/index.html，或将 public 作为静态网站根目录。

按住左键依次拖地、擦玻璃，再选色刷满两面墙。刷漆中途换色会同步更新已刷区域。展开分类箱后可直接拖动每件物品的缩略图到房间。挂画可放地上或两面墙。选中物品后，滚轮、Z/C 或屏幕按钮每次旋转 15°。收回家具时，承载的物件一起收回。拍照时导出画面。布置进度保存在当前浏览器本地。

## 开发
在仓库根目录执行
```
npm install --no-save three@0.170.0 esbuild@0.28.2
npx esbuild source.js --bundle --minify --legal-comments=inline --outfile=public/game.js
```
source.js 包含当前关卡的几何模型、程序化纹理和交互。public/game.js 已打包，可直接运行。public/art、objects.blend、objects.glb 与 build.py 是首版存档，未参与新版本渲染。
