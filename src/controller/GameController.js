/**
 * 游戏控制器 - 连接核心逻辑和 UI，处理游戏流程
 */
import { Board } from '../core/Board.js';
import { GameRule } from '../core/GameRule.js';

export class GameController {
  constructor(boardRenderer, gameInfoPanel) {
    this.board = new Board(15);
    this.gameRule = new GameRule(this.board);
    this.boardRenderer = boardRenderer;
    this.gameInfoPanel = gameInfoPanel;

    this.currentPlayer = 1; // 1=黑子，2=白子
    this.isGameOver = false;
    this.lastMove = null;

    this.onGameEndCallback = null;
  }

  /**
   * 初始化游戏
   */
  init() {
    this.boardRenderer.init(this.board.getSize());
    this.gameInfoPanel.init();
    this.render();

    // 绑定点击事件
    this.boardRenderer.canvas.addEventListener('click', (e) => {
      this.handleClick(e);
    });
  }

  /**
   * 处理点击事件
   * @param {MouseEvent} e
   */
  handleClick(e) {
    if (this.isGameOver) {
      return;
    }

    const { row, col } = this.boardRenderer.pixelToBoard(e.clientX, e.clientY);

    if (this.board.isValidPosition(row, col)) {
      this.attemptPlaceStone(row, col);
    }
  }

  /**
   * 尝试落子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   */
  attemptPlaceStone(row, col) {
    if (this.board.placeStone(row, col, this.currentPlayer)) {
      this.lastMove = { row, col };
      this.render();

      // 检查胜负
      if (this.gameRule.checkWin(row, col, this.currentPlayer)) {
        this.endGame(this.currentPlayer);
        return;
      }

      // 检查平局
      if (this.gameRule.isBoardFull()) {
        this.endGame(0);
        return;
      }

      // 切换玩家
      this.switchPlayer();
    }
  }

  /**
   * 切换当前玩家
   */
  switchPlayer() {
    this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
    this.gameInfoPanel.updateCurrentPlayer(this.currentPlayer);
  }

  /**
   * 结束游戏
   * @param {number} winner - 获胜者 (0=平局，1=黑方，2=白方)
   */
  endGame(winner) {
    this.isGameOver = true;

    if (winner === 0) {
      this.gameInfoPanel.showStatus('游戏结束 - 平局！', 'draw');
    } else {
      const winnerText = winner === 1 ? '黑方' : '白方';
      this.gameInfoPanel.showStatus(`游戏结束 - ${winnerText}获胜！`, 'win');
    }

    if (this.onGameEndCallback) {
      this.onGameEndCallback(winner);
    }
  }

  /**
   * 渲染游戏画面
   */
  render() {
    const grid = this.board.grid;
    this.boardRenderer.drawBoard(grid);

    // 标记最后一步
    if (this.lastMove) {
      this.boardRenderer.drawLastMoveMarker(this.lastMove.row, this.lastMove.col);
    }
  }

  /**
   * 重置游戏
   */
  reset() {
    this.board.reset();
    this.currentPlayer = 1;
    this.isGameOver = false;
    this.lastMove = null;
    this.gameInfoPanel.clearStatus();
    this.gameInfoPanel.updateCurrentPlayer(1);
    this.render();
  }

  /**
   * 悔棋 - 撤销上一步落子
   * @returns {boolean} 是否成功悔棋
   */
  undo() {
    // 游戏结束或没有可撤销的落子时不能悔棋
    if (this.isGameOver || !this.board.canUndo()) {
      return false;
    }

    // 撤销落子
    const undoneMove = this.board.undo();
    if (!undoneMove) {
      return false;
    }

    // 切换回之前的玩家
    this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;

    // 更新最后一步标记
    if (this.board.canUndo()) {
      // 获取倒数第二步的位置
      const history = this.board.history;
      const prevMove = history[history.length - 1];
      this.lastMove = { row: prevMove.row, col: prevMove.col };
    } else {
      this.lastMove = null;
    }

    // 清除游戏结束状态
    this.isGameOver = false;
    this.gameInfoPanel.clearStatus();
    this.gameInfoPanel.updateCurrentPlayer(this.currentPlayer);

    this.render();
    return true;
  }

  /**
   * 设置游戏结束回调
   * @param {Function} callback
   */
  onGameEnd(callback) {
    this.onGameEndCallback = callback;
  }
}
