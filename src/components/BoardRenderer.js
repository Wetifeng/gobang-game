/**
 * 棋盘渲染器 - 负责渲染棋盘和棋子
 */
export class BoardRenderer {
  constructor(container, cellSize = 30) {
    this.container = container;
    this.cellSize = cellSize;
    this.canvas = null;
    this.ctx = null;
  }

  /**
   * 初始化棋盘渲染
   * @param {number} boardSize - 棋盘大小
   */
  init(boardSize) {
    this.container.innerHTML = '';

    // 创建 canvas
    this.canvas = document.createElement('canvas');
    const padding = this.cellSize;
    this.baseSize = (boardSize - 1) * this.cellSize + padding * 2;

    // 处理高分屏(Retina) - 根据 devicePixelRatio 缩放 canvas
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.baseSize * dpr;
    this.canvas.height = this.baseSize * dpr;
    this.canvas.style.width = `${this.baseSize}px`;
    this.canvas.style.height = `${this.baseSize}px`;
    this.canvas.style.cssText = `
      display: block;
      margin: 0 auto;
      background-color: #f0c878;
      cursor: pointer;
    `;

    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');

    // 缩放上下文以匹配 devicePixelRatio
    this.ctx.scale(dpr, dpr);
    this.dpr = dpr;
  }

  /**
   * 绘制整个棋盘
   * @param {number[][]} grid - 棋盘网格数据
   */
  drawBoard(grid) {
    const boardSize = grid.length;
    const padding = this.cellSize;

    // 清空画布 - 使用逻辑尺寸
    this.ctx.clearRect(0, 0, this.baseSize, this.baseSize);

    // 绘制背景 - 使用逻辑尺寸
    this.ctx.fillStyle = '#f0c878';
    this.ctx.fillRect(0, 0, this.baseSize, this.baseSize);

    // 绘制网格线
    this.ctx.strokeStyle = '#000';
    this.ctx.lineWidth = 1;

    for (let i = 0; i < boardSize; i++) {
      // 横线
      this.ctx.beginPath();
      this.ctx.moveTo(padding, padding + i * this.cellSize);
      this.ctx.lineTo(padding + (boardSize - 1) * this.cellSize, padding + i * this.cellSize);
      this.ctx.stroke();

      // 竖线
      this.ctx.beginPath();
      this.ctx.moveTo(padding + i * this.cellSize, padding);
      this.ctx.lineTo(padding + i * this.cellSize, padding + (boardSize - 1) * this.cellSize);
      this.ctx.stroke();
    }

    // 绘制天元和星位 (标准 15 路棋盘的星位)
    if (boardSize === 15) {
      this.drawStarPoints(padding);
    }

    // 绘制所有棋子
    for (let i = 0; i < boardSize; i++) {
      for (let j = 0; j < boardSize; j++) {
        if (grid[i][j] !== 0) {
          this.drawStone(i, j, grid[i][j]);
        }
      }
    }
  }

  /**
   * 绘制星位
   * @param {number} padding - 边距
   */
  drawStarPoints(padding) {
    const starPoints = [3, 7, 11];

    this.ctx.fillStyle = '#000';
    for (const row of starPoints) {
      for (const col of starPoints) {
        const x = padding + col * this.cellSize;
        const y = padding + row * this.cellSize;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 4, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }
  }

  /**
   * 绘制单个棋子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @param {number} player - 玩家 (1=黑子，2=白子)
   */
  drawStone(row, col, player) {
    const padding = this.cellSize;
    const x = padding + col * this.cellSize;
    const y = padding + row * this.cellSize;
    const radius = this.cellSize * 0.4;

    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);

    // 创建渐变效果
    const gradient = this.ctx.createRadialGradient(
      x - radius * 0.3,
      y - radius * 0.3,
      0,
      x,
      y,
      radius
    );

    if (player === 1) {
      // 黑子
      gradient.addColorStop(0, '#666');
      gradient.addColorStop(1, '#000');
    } else {
      // 白子
      gradient.addColorStop(0, '#fff');
      gradient.addColorStop(1, '#ddd');
    }

    this.ctx.fillStyle = gradient;
    this.ctx.fill();

    // 添加阴影
    this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    this.ctx.lineWidth = 1;
    this.ctx.stroke();
  }

  /**
   * 绘制最后一步的标记
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   */
  drawLastMoveMarker(row, col) {
    const padding = this.cellSize;
    const x = padding + col * this.cellSize;
    const y = padding + row * this.cellSize;

    this.ctx.strokeStyle = '#ff0000';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.arc(x, y, this.cellSize * 0.1, 0, Math.PI * 2);
    this.ctx.stroke();
  }

  /**
   * 将像素坐标转换为棋盘坐标
   * @param {number} pixelX - 像素 X 坐标
   * @param {number} pixelY - 像素 Y 坐标
   * @returns {{row: number, col: number} | null}
   */
  pixelToBoard(pixelX, pixelY) {
    const rect = this.canvas.getBoundingClientRect();

    // 计算显示尺寸和实际canvas尺寸的比例
    // dpr = 2 时: rect.width=600, canvas.width=1200, scale = 0.5
    const scale = rect.width / this.canvas.width;

    // 转换到canvas内部物理坐标
    const x = (pixelX - rect.left) / scale;
    const y = (pixelY - rect.top) / scale;

    // 因为使用了ctx.scale(dpr, dpr)，绘图用的是逻辑坐标
    // 所以需要除以dpr来得到逻辑坐标
    const logicalX = x / this.dpr;
    const logicalY = y / this.dpr;

    const padding = this.cellSize;
    const col = Math.round((logicalX - padding) / this.cellSize);
    const row = Math.round((logicalY - padding) / this.cellSize);

    return { row, col };
  }
}
