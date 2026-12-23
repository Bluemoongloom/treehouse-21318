# 树屋漫游 · 21318

**[▶ 在线游玩树屋漫游](https://bluemoongloom.github.io/treehouse-21318/)** · 无需下载或登录，用支持 WebGL 的浏览器打开即可。

以 [LEGO Ideas 21318 树屋](https://www.lego.com/en-us/product/tree-house-21318) 为灵感的非官方第一人称漫游。站在人仔的高度，从林间小路走上弯梯，穿过木桥，探索主卧、浴室和儿童房。

[![第一人称视角下的树屋、秋千和弯梯，点击进入游戏](images/Treehouse-View.png)](https://bluemoongloom.github.io/treehouse-21318/)

## 开始游玩

**在线游玩**　打开 [树屋网站](https://bluemoongloom.github.io/treehouse-21318/)，点击画面后用鼠标环顾，按 **WASD** 移动。按 **Esc** 释放鼠标。

**离线游玩**　打开 [index.html](index.html)，点击 **Download raw file** 下载文件，再用 Chrome 或 Edge 打开。所有运行资源都已内嵌。

第一次玩可以按 **2** 前往弯梯起点，再按 **E** 自动上楼。主卧的门会在靠近时打开。想看远处的热气球，可以按 **6** 到观星露台，再按 **E** 使用望远镜。

| 操作 | 按键 |
| --- | --- |
| 移动、奔跑、跳跃 | WASD、Shift、空格 |
| 环顾 | 点击画面后移动鼠标，或直接拖动、使用方向键 |
| 释放鼠标 | Esc |
| 上下弯梯、坐秋千、升降吊篮、使用望远镜 | 靠近后按 E |
| 地点菜单、快速前往 | M、数字键 1 至 8 |
| 切换夏叶和秋叶 | T |
| 切换整树预览与第一人称 | V |
| 掀开或复原树冠与屋顶 | 整树预览中按 B |
| 隐藏界面、返回入口 | H、R |

触屏设备可以用左侧区域移动、右侧区域环顾，点按交互提示进行操作。

## 整树与内饰

| 秋季树冠 | 掀顶俯视 |
| --- | --- |
| ![秋季树冠](images/Treehouse-Autumn.png) | ![主卧、浴室和儿童房](images/Treehouse-Interior.png) |

为了让人仔能穿过门洞和栈桥，模型调整了部分尺寸。可以在主卧里寻找瓶中船、挂钟和床下的剪刀，也可以在儿童房里找显微镜和迷你小屋。

## 修改与打包

使用 Python 3 在仓库根目录运行以下命令。脚本只使用标准库，会重新生成单文件版 index.html。

```sh
python build.py
```

网站由 GitHub Pages 从 `main` 分支根目录发布。修改源码后，请重新打包并将生成的 `index.html` 一起提交到 `main`，网站会自动更新。

| 文件 | 内容 |
| --- | --- |
| src/oak.html | 界面、样式与操作说明 |
| src/engine.js | 积木几何、材质、灯光和实例化渲染 |
| src/oak.js | 树屋、房间、移动、碰撞与互动 |
| src/extra.js | 热气球、溪流小鸭和植物等装饰 |
| src/ao.js | 屏幕空间环境光遮蔽和渲染流程 |
| vendor/ | Three.js r160 和 [MIT 许可](vendor/three.LICENSE) |

本项目为独立制作的交互模型，与 LEGO 集团无隶属或授权关系。外观与室内细节也参考了 [Brickset 的实物评测](https://brickset.com/article/44619/review-21318-treehouse/)。
