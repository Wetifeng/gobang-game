/**
 * 胜负判断器 - 负责判断游戏是否结束
 */
export class GameRule {
  constructor(board) {
    this.board = board;
  }

  /**
   * 检查指定位置是否形成五连
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @param {number} player - 玩家 (1=黑子，2=白子)
   * @returns {boolean}
   */
  checkWin(row, col, player) {
    // 四个方向：水平、垂直、左斜、右斜
    const directions = [
      [0, 1],   // 水平
      [1, 0],   // 垂直
      [1, 1],   // 右斜 (\)
      [1, -1],  // 左斜 (/)
    ];

    for (const [dr, dc] of directions) {
      if (this.countConsecutive(row, col, dr, dc, player) >= 5) {
        return true;
      }
    }
    return false;
  }

  /**
   * 计算某方向上连续的同色棋子数
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @param {number} dr - 行方向增量
   * @param {number} dc - 列方向增量
   * @param {number} player - 玩家
   * @returns {number} 连续棋子数
   */
  countConsecutive(row, col, dr, dc, player) {
    let count = 1; // 包含当前棋子

    // 正方向计数
    count += this.countDirection(row, col, dr, dc, player);
    // 反方向计数
    count += this.countDirection(row, col, -dr, -dc, player);

    return count;
  }

  /**
   * 计算单个方向上的连续棋子数
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @param {number} dr - 行方向增量
   * @param {number} dc - 列方向增量
   * @param {number} player - 玩家
   * @returns {number}
   */
  countDirection(row, col, dr, dc, player) {
    let count = 0;
    let r = row + dr;
    let c = col + dc;

    while (
      this.board.isValidPosition(r, c) &&
      this.board.getStone(r, c) === player
    ) {
      count++;
      r += dr;
      c += dc;
    }

    return count;
  }

  /**
   * 检查棋盘是否已满
   * @returns {boolean}
   */
  isBoardFull() {
    for (let i = 0; i < this.board.getSize(); i++) {
      for (let j = 0; j < this.board.getSize(); j++) {
        if (this.board.getStone(i, j) === 0) {
          return false;
        }
      }
    }
    return true;
  }
}
