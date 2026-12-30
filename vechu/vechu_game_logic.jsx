// ===== 주사위 =====
function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}

function rollTwoDice() {
  return [rollDie(), rollDie()];
}

function isDouble(dice) {
  return dice[0] === dice[1];
}

function diceProduct(dice) {
  return dice[0] * dice[1];
}

// ===== 토큰 =====
// tokens: 굴리기 전 토큰 개수
// dice: 굴린 결과 [a, b]
// 반환: 굴린 뒤 토큰 개수. 더블이 아니면 1개 줄어든다.
// 토큰 개수가 다시 굴릴 수 있는 최대 주사위 개수다.
function nextTokenCount(tokens, dice) {
  return isDouble(dice) ? tokens : tokens - 1;
}

// ===== 다시 굴리기 수행 =====
// dice: 현재 [a, b]
// selected: 선택된 주사위 인덱스 배열 (예: [0], [1], [0, 1])
// 반환: newDice
function performReroll(dice, selected) {
  const newDice = [...dice];
  for (const idx of selected) {
    newDice[idx] = rollDie();
  }
  return newDice;
}

// ===== 점수 계산 =====
function applyScore(currentScore, dice, isAdd) {
  const product = diceProduct(dice);
  return isAdd ? currentScore + product : currentScore - product;
}

// ===== 추가 턴 순서 계산 =====
// achieverIndex: 달성자의 플레이어 인덱스
// playerCount: 총 플레이어 수
// 반환: 추가 턴을 수행할 플레이어 인덱스 배열 (달성자 제외)
function getExtraTurnOrder(achieverIndex, playerCount) {
  const order = [];
  for (let i = 1; i < playerCount; i++) {
    order.push((achieverIndex + i) % playerCount);
  }
  return order;
}

// ===== 턴 기록 엔트리 생성 =====
function createTurnRecord(turnNumber, playerName, dice, isAdd, scoreBefore, scoreAfter) {
  return { turnNumber, playerName, dice: [...dice], isAdd, scoreBefore, scoreAfter };
}
