(() => {
  const board = document.querySelector("#game-board");
  if (!board) return;

  const size = 5;
  const totalBerries = 3;
  const scoreElement = document.querySelector("#berry-score");
  const statusElement = document.querySelector("#game-status");
  const directions = [
    { x: 0, y: -1 },
    { x: 0, y: 1 },
    { x: -1, y: 0 },
    { x: 1, y: 0 },
  ];
  let player;
  let berries;
  let rocks;
  let finished;

  const keyOf = ({ x, y }) => `${x},${y}`;
  const reachableCells = (blocked) => {
    const found = new Set([keyOf(player)]);
    const queue = [player];
    for (let cursor = 0; cursor < queue.length; cursor += 1) {
      for (const delta of directions) {
        const next = { x: queue[cursor].x + delta.x, y: queue[cursor].y + delta.y };
        const key = keyOf(next);
        if (next.x >= 0 && next.x < size && next.y >= 0 && next.y < size && !blocked.has(key) && !found.has(key)) {
          found.add(key);
          queue.push(next);
        }
      }
    }
    return found;
  };

  const newGame = () => {
    player = { x: 2, y: 2 };
    rocks = new Set();
    berries = new Set();
    finished = false;

    while (rocks.size < 4) {
      const point = { x: Math.floor(Math.random() * size), y: Math.floor(Math.random() * size) };
      const key = keyOf(point);
      if (key === keyOf(player) || rocks.has(key)) continue;
      rocks.add(key);
      if (reachableCells(rocks).size < totalBerries + 1) rocks.delete(key);
    }
    const availableCells = [...reachableCells(rocks)].filter((key) => key !== keyOf(player));
    while (berries.size < totalBerries) berries.add(availableCells.splice(Math.floor(Math.random() * availableCells.length), 1)[0]);
    statusElement.textContent = "Etsi marjat nuolinäppäimillä tai alla olevilla painikkeilla.";
    draw();
  };

  const draw = () => {
    board.replaceChildren();
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const key = keyOf({ x, y });
        const cell = document.createElement("div");
        cell.className = "game-cell";
        cell.setAttribute("role", "gridcell");
        if (key === keyOf(player)) {
          cell.classList.add("player");
          cell.textContent = "●";
          cell.setAttribute("aria-label", "Sinä");
        } else if (berries.has(key)) {
          cell.classList.add("berry");
          cell.textContent = "✿";
          cell.setAttribute("aria-label", "Marja");
        } else if (rocks.has(key)) {
          cell.classList.add("rock");
          cell.textContent = "◆";
          cell.setAttribute("aria-label", "Kivi");
        } else {
          cell.setAttribute("aria-label", "Metsäpolku");
        }
        board.append(cell);
      }
    }
    scoreElement.textContent = `${totalBerries - berries.size} / ${totalBerries}`;
  };

  const move = (direction) => {
    if (finished) return;
    const delta = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 },
    }[direction];
    if (!delta) return;
    const next = { x: player.x + delta.x, y: player.y + delta.y };
    if (next.x < 0 || next.x >= size || next.y < 0 || next.y >= size) {
      statusElement.textContent = "Polku päättyy tähän — kokeile toista suuntaa.";
      return;
    }
    if (rocks.has(keyOf(next))) {
      statusElement.textContent = "Edessä on kivi. Kiertäisitkö sen?";
      return;
    }
    player = next;
    if (berries.delete(keyOf(player))) {
      if (berries.size === 0) {
        statusElement.textContent = "Hienoa! Löysit kaikki marjat. Lähde uudelle retkelle!";
        finished = true;
      } else {
        statusElement.textContent = `Löysit marjan! Vielä ${berries.size} jäljellä.`;
      }
    } else {
      statusElement.textContent = "Jatka matkaa ja etsi marjat.";
    }
    draw();
  };

  document.querySelectorAll("[data-move]").forEach((button) => {
    button.addEventListener("click", () => move(button.dataset.move));
  });
  document.querySelector(".game-restart").addEventListener("click", newGame);
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest("button, a, input, textarea, select")) return;
    const keyDirections = { ArrowUp: "up", w: "up", ArrowDown: "down", s: "down", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" };
    const direction = keyDirections[event.key];
    if (direction) {
      event.preventDefault();
      move(direction);
    }
  });

  newGame();
})();
