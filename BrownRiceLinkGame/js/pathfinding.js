// ===== 棋盤設定 =====
const ROWS = 6;
const COLS = 6;

// ===== 取得卡片位置 =====
function getPos(index) {
  return {
    x: index % COLS,
    y: Math.floor(index / COLS)
  };
}

// ===== 檢查某格是否空的（已消除）=====
function isEmpty(index) {
  const el = document.querySelector(`[data-index="${index}"]`);
  return el.classList.contains("matched");
}

// ===== 直線檢查（水平/垂直）=====
function isStraight(a, b) {
  return a.x === b.x || a.y === b.y;
}

// ===== 檢查路徑是否乾淨 =====
function clearPath(a, b) {
  if (a.x === b.x) {
    // 垂直
    const min = Math.min(a.y, b.y);
    const max = Math.max(a.y, b.y);

    for (let y = min + 1; y < max; y++) {
      const idx = y * COLS + a.x;
      if (!isEmpty(idx)) return false;
    }
    return true;
  }

  if (a.y === b.y) {
    // 水平
    const min = Math.min(a.x, b.x);
    const max = Math.max(a.x, b.x);

    for (let x = min + 1; x < max; x++) {
      const idx = a.y * COLS + x;
      if (!isEmpty(idx)) return false;
    }
    return true;
  }

  return false;
}

// ===== 兩次轉彎檢查 =====
function canConnect(indexA, indexB) {
  if (indexA === indexB) return false;

  const a = getPos(indexA);
  const b = getPos(indexB);

  // 1️⃣ 直線
  if (isStraight(a, b) && clearPath(a, b)) {
    return true;
  }

  // 2️⃣ 一次轉彎（L 型）
  const mid1 = { x: a.x, y: b.y };
  const mid2 = { x: b.x, y: a.y };

  const idx1 = mid1.y * COLS + mid1.x;
  const idx2 = mid2.y * COLS + mid2.x;

  if (
    (clearPath(a, mid1) && clearPath(mid1, b)) ||
    (clearPath(a, mid2) && clearPath(mid2, b))
  ) {
    return true;
  }

  // 3️⃣ 兩次轉彎（簡化版：外框繞路）
  for (let x = 0; x < COLS; x++) {
    const midA = { x, y: a.y };
    const midB = { x, y: b.y };

    const iA = midA.y * COLS + midA.x;
    const iB = midB.y * COLS + midB.x;

    if (
      clearPath(a, midA) &&
      clearPath(midA, midB) &&
      clearPath(midB, b)
    ) {
      return true;
    }
  }

  return false;
}