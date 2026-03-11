/**
 * 棋盘类 - 负责管理棋盘状态
 */
export class Board {
  constructor(size = 15) {
    this.size = size;
    this.grid = this.createEmptyBoard();
    this.history = []; // 记录落子历史，用于悔棋
  }

  /**
   * 创建空棋盘
   * @returns {number[][]} 二维数组，0=空，1=黑子，2=白子
   */
  createEmptyBoard() {
    return Array.from({ length: this.size }, () =>
      Array(this.size).fill(0)
    );
  }

  /**
   * 在指定位置落子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @param {number} player - 玩家 (1=黑子，2=白子)
   * @returns {boolean} 是否成功落子
   */
  placeStone(row, col, player) {
    if (this.isValidPosition(row, col) && this.grid[row][col] === 0) {
      this.grid[row][col] = player;
      this.history.push({ row, col, player }); // 记录到历史
      return true;
    }
    return false;
  }

  /**
   * 撤销上一步落子（悔棋）
   * @returns {{row: number, col: number, player: number} | null} 被撤销的落子，如果没有则返回null
   */
  undo() {
    if (this.history.length === 0) {
      return null;
    }
    const lastMove = this.history.pop();
    this.grid[lastMove.row][lastMove.col] = 0;
    return lastMove;
  }

  /**
   * 获取是否有可撤销的落子
   * @returns {boolean}
   */
  canUndo() {
    return this.history.length > 0;
  }

  /**
   * 检查位置是否有效
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @returns {boolean}
   */
  isValidPosition(row, col) {
    return row >= 0 && row < this.size && col >= 0 && col < this.size;
  }

  /**
   * 获取指定位置的玩家
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @returns {number} 0=空，1=黑子，2=白子
   */
  getStone(row, col) {
    return this.grid[row][col];
  }

  /**
   * 重置棋盘
   */
  reset() {
    this.grid = this.createEmptyBoard();
    this.history = []; // 清空历史记录
  }

  /**
   * 获取棋盘大小
   * @returns {number}
   */
  getSize() {
    return this.size;
  }
}
