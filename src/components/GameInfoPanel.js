/**
 * 游戏信息显示组件 - 负责显示当前玩家、游戏状态等信息
 */
export class GameInfoPanel {
  constructor(container) {
    this.container = container;
    this.element = null;
  }

  /**
   * 初始化信息面板
   */
  init() {
    this.element = document.createElement('div');
    this.element.className = 'game-info';
    this.element.innerHTML = `
      <div class="current-player">
        <span>当前玩家：</span>
        <span class="player-indicator black"></span>
        <span class="player-text">黑方</span>
      </div>
      <div class="game-status"></div>
    `;
    this.container.appendChild(this.element);
  }

  /**
   * 更新当前玩家显示
   * @param {number} player - 玩家 (1=黑子，2=白子)
   */
  updateCurrentPlayer(player) {
    const indicator = this.element.querySelector('.player-indicator');
    const text = this.element.querySelector('.player-text');

    indicator.className = `player-indicator ${player === 1 ? 'black' : 'white'}`;
    text.textContent = player === 1 ? '黑方' : '白方';
  }

  /**
   * 显示游戏状态消息
   * @param {string} message - 状态消息
   * @param {string} type - 消息类型 (info/win/draw)
   */
  showStatus(message, type = 'info') {
    const statusEl = this.element.querySelector('.game-status');
    statusEl.textContent = message;
    statusEl.className = `game-status ${type}`;
  }

  /**
   * 清除状态消息
   */
  clearStatus() {
    const statusEl = this.element.querySelector('.game-status');
    statusEl.textContent = '';
    statusEl.className = 'game-status';
  }
}
