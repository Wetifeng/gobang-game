# 五子棋游戏

一个使用原生 JavaScript 实现的五子棋小游戏，采用模块化设计，完全解耦。

## 项目结构

```
gobang-game/
├── index.html              # 入口 HTML 文件
├── package.json            # 项目配置
├── vite.config.js          # Vite 构建配置
├── src/
│   ├── core/               # 核心逻辑层
│   │   ├── Board.js        # 棋盘类，管理棋盘状态
│   │   └── GameRule.js     # 游戏规则类，处理胜负判断
│   ├── components/         # UI 组件层
│   │   ├── BoardRenderer.js    # 棋盘渲染器，负责绘制棋盘和棋子
│   │   └── GameInfoPanel.js    # 游戏信息面板，显示当前玩家和游戏状态
│   ├── controller/         # 控制器层
│   │   └── GameController.js # 游戏控制器，连接核心逻辑和 UI
│   └── styles/             # 样式层
│       └── main.css        # 主样式文件
└── public/                 # 静态资源目录
```

## 架构设计

项目采用经典的 MVC 分层架构：

- **Model（核心逻辑层）**: `Board` 和 `GameRule` 类负责处理游戏数据和规则
- **View（UI 组件层）**: `BoardRenderer` 和 `GameInfoPanel` 负责渲染和展示
- **Controller（控制器层）**: `GameController` 负责协调模型和视图，处理用户输入

## 功能特性

- ✅ 标准的 15x15 棋盘
- ✅ 黑子先手，交替落子
- ✅ 自动判断胜负（五连珠）
- ✅ 平局检测
- ✅ 最后落子位置标记
- ✅ 重新开始功能
- ✅ 精美的 UI 设计

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 游戏规则

1. 黑子先手，双方交替落子
2. 先形成五子连珠（横、竖、斜均可）的一方获胜
3. 如果棋盘下满仍未分出胜负，则为平局
