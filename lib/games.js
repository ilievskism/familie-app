// Familie-arkade: Snake og Ping Pong. Ren logikk som testene kan kjøre uten skjerm.

export const SNAKE_COLS = 16;
export const SNAKE_ROWS = 16;

export function snakeStart(rng) {
  const rand = rng || Math.random;
  const mid = { x: 8, y: 8 };
  return {
    snake: [mid, { x: 7, y: 8 }, { x: 6, y: 8 }],
    dir: { x: 1, y: 0 },
    next: { x: 1, y: 0 },
    food: placeFood([mid, { x: 7, y: 8 }, { x: 6, y: 8 }], rand),
    score: 0,
    alive: true,
    speed: 140,
    gold: false,
  };
}

export function placeFood(snake, rng) {
  const rand = rng || Math.random;
  const taken = {};
  (snake || []).forEach((p) => { taken[p.x + ',' + p.y] = 1; });
  const free = [];
  for (let y = 0; y < SNAKE_ROWS; y++) {
    for (let x = 0; x < SNAKE_COLS; x++) {
      if (!taken[x + ',' + y]) free.push({ x, y });
    }
  }
  if (!free.length) return { x: 0, y: 0, gold: false };
  const cell = free[Math.floor(rand() * free.length)];
  return { x: cell.x, y: cell.y, gold: rand() < 0.18 };
}

export function snakeTurn(state, dir) {
  if (!state || !dir) return state;
  if (state.dir.x + dir.x === 0 && state.dir.y + dir.y === 0) return state;
  return { ...state, next: { x: dir.x, y: dir.y } };
}

export function snakeStep(state, rng) {
  if (!state || !state.alive) return state;
  const dir = state.next || state.dir;
  const head = state.snake[0];
  const nx = head.x + dir.x;
  const ny = head.y + dir.y;
  if (nx < 0 || ny < 0 || nx >= SNAKE_COLS || ny >= SNAKE_ROWS) {
    return { ...state, dir, alive: false };
  }
  for (let i = 0; i < state.snake.length; i++) {
    if (state.snake[i].x === nx && state.snake[i].y === ny) return { ...state, dir, alive: false };
  }
  const ate = state.food && state.food.x === nx && state.food.y === ny;
  const body = [{ x: nx, y: ny }].concat(state.snake);
  if (!ate) body.pop();
  let score = state.score;
  let food = state.food;
  let speed = state.speed;
  if (ate) {
    score += state.food.gold ? 3 : 1;
    food = placeFood(body, rng);
    speed = Math.max(70, state.speed - 3);
  }
  return { ...state, snake: body, dir, food, score, speed, alive: true };
}

export function swipeDir(dx, dy) {
  if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return null;
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 };
  return dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 };
}

export function pongStart(mode, difficulty) {
  return {
    mode: mode === '2p' ? '2p' : '1p',
    difficulty: difficulty === 'pro' ? 'pro' : 'kid',
    ball: { x: 0.5, y: 0.5, vx: 0.012, vy: 0.009 },
    left: 0.5,
    right: 0.5,
    scoreL: 0,
    scoreR: 0,
    over: false,
    winner: null,
  };
}

export function pongPaddle(state, side, y) {
  const v = Math.max(0.08, Math.min(0.92, y));
  if (side === 'left') return { ...state, left: v };
  return { ...state, right: v };
}

export function pongAi(state) {
  if (!state || state.mode !== '1p') return state;
  const target = state.ball.y;
  const skill = state.difficulty === 'pro' ? 0.045 : 0.022;
  let right = state.right;
  if (target > right + 0.02) right += skill;
  else if (target < right - 0.02) right -= skill;
  return { ...state, right: Math.max(0.08, Math.min(0.92, right)) };
}

export function pongStep(state) {
  if (!state || state.over) return state;
  let { x, y, vx, vy } = state.ball;
  x += vx; y += vy;
  if (y <= 0.03 || y >= 0.97) { vy = -vy; y = Math.max(0.03, Math.min(0.97, y)); }
  const paddleH = 0.18;
  if (x <= 0.06 && Math.abs(y - state.left) < paddleH / 2 && vx < 0) {
    vx = Math.abs(vx) * 1.04;
    vy += (y - state.left) * 0.04;
    x = 0.06;
  }
  if (x >= 0.94 && Math.abs(y - state.right) < paddleH / 2 && vx > 0) {
    vx = -Math.abs(vx) * 1.04;
    vy += (y - state.right) * 0.04;
    x = 0.94;
  }
  let scoreL = state.scoreL, scoreR = state.scoreR, over = false, winner = null;
  if (x < 0) { scoreR += 1; x = 0.5; y = 0.5; vx = 0.012; vy = 0.009; }
  if (x > 1) { scoreL += 1; x = 0.5; y = 0.5; vx = -0.012; vy = 0.009; }
  if (scoreL >= 7 || scoreR >= 7) { over = true; winner = scoreL > scoreR ? 'left' : 'right'; }
  return { ...state, ball: { x, y, vx, vy }, scoreL, scoreR, over, winner };
}

export function topScores(rows, game, n) {
  return (rows || [])
    .filter((r) => r.game === game)
    .slice()
    .sort((a, b) => b.score - a.score || String(a.created_at).localeCompare(String(b.created_at)))
    .slice(0, n || 3);
}

export function mergeLocalScore(list, row) {
  const next = (list || []).concat([row]);
  return next.sort((a, b) => b.score - a.score).slice(0, 20);
}
