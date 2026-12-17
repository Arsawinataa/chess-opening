(function () {
  "use strict";

  const openings = {
    qgd: {
      name: "Queen's Gambit Declined",
      side: "w",
      description: "Pembukaan solid melawan Queen's Gambit.",
      moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3"]
    },
    qga: {
      name: "Queen's Gambit Accepted",
      side: "w",
      description: "Terima pion gambit, lalu bangun posisi yang kokoh.",
      moves: ["d4", "d5", "c4", "dxc4", "Nf3", "Nf6", "e3", "e6", "Bxc4"]
    },
    london: {
      name: "London System",
      side: "w",
      description: "Sistem fleksibel dengan gajah aktif di f4.",
      moves: ["d4", "d5", "Bf4", "Nf6", "e3", "e6", "Nf3", "c5", "c3"]
    },
    italian: {
      name: "Italian Game",
      side: "w",
      description: "Kembangkan gajah ke c4 dan kuasai pusat.",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d3"]
    },
    ruy: {
      name: "Ruy Lopez",
      side: "w",
      description: "Tekan kuda c6 dengan pembukaan klasik 1. e4.",
      moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7"]
    },
    scotch: {
      name: "Scotch Game",
      side: "w",
      description: "Buka pusat lebih awal dengan langkah d4.",
      moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nc3"]
    },
    "kings-gambit": {
      name: "King's Gambit",
      side: "w",
      description: "Korbankan pion f untuk permainan terbuka dan aktif.",
      moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5", "h4"]
    },
    vienna: {
      name: "Vienna Game",
      side: "w",
      description: "Kembangkan kuda ke c3 dan siapkan dorongan f4.",
      moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4"]
    },
    english: {
      name: "English Opening",
      side: "w",
      description: "Kuasai petak pusat dari sayap dengan pion c.",
      moves: ["c4", "e5", "Nc3", "Nf6", "g3", "d5", "cxd5", "Nxd5", "Bg2"]
    },
    reti: {
      name: "Réti Opening",
      side: "w",
      description: "Kontrol pusat secara fleksibel dengan kuda dan fianchetto.",
      moves: ["Nf3", "d5", "c4", "e6", "g3", "Nf6", "Bg2", "Be7", "O-O"]
    },
    sicilian: {
      name: "Sicilian Defense",
      side: "b",
      description: "Jawab 1. e4 dengan pertahanan aktif.",
      moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3"]
    },
    french: {
      name: "French Defense",
      side: "b",
      description: "Bangun struktur kokoh dengan 1...e6 dan serang pusat.",
      moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "e5", "Nfd7", "f4", "c5"]
    },
    caro: {
      name: "Caro-Kann Defense",
      side: "b",
      description: "Pertahanan solid melawan 1. e4, dimulai dengan 1...c6.",
      moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6"]
    },
    scandinavian: {
      name: "Scandinavian Defense",
      side: "b",
      description: "Tantang pusat Putih langsung dengan 1...d5.",
      moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3", "c6"]
    },
    "kings-indian": {
      name: "King's Indian Defense",
      side: "b",
      description: "Fianchetto gajah dan siapkan serangan balik di pusat.",
      moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5"]
    },
    pirc: {
      name: "Pirc Defense",
      side: "b",
      description: "Biarkan Putih membangun pusat, lalu serang balik.",
      moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "f4", "Bg7", "Nf3", "O-O"]
    },
    dutch: {
      name: "Dutch Defense",
      side: "b",
      description: "Rebut ruang di sayap raja dengan langkah 1...f5.",
      moves: ["d4", "f5", "c4", "Nf6", "Nc3", "e6", "Nf3", "Be7", "g3", "O-O"]
    },
    slav: {
      name: "Slav Defense",
      side: "b",
      description: "Dukung pion d5 dengan c6 dan pertahankan struktur.",
      moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "e3", "b5"]
    },
    "nimzo-indian": {
      name: "Nimzo-Indian Defense",
      side: "b",
      description: "Tekan kuda c3 dengan pin gajah ke b4.",
      moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "O-O", "Bd3", "d5"]
    },
    alekhine: {
      name: "Alekhine Defense",
      side: "b",
      description: "Pancing pion pusat Putih maju, lalu serang balik.",
      moves: ["e4", "Nf6", "e5", "Nd5", "d4", "d6", "c4", "Nb6", "f4", "dxe5"]
    }
  };

  const pieceSymbols = {
    wk: "♔", wq: "♕", wr: "♖", wb: "♗", wn: "♘", wp: "♙",
    bk: "♚", bq: "♛", br: "♜", bb: "♝", bn: "♞", bp: "♟"
  };
  const files = "abcdefgh";
  const boardElement = document.getElementById("board");
  const openingSelect = document.getElementById("opening-select");
  const sideSwitchButtons = Array.from(document.querySelectorAll(".side-switch-button"));
  const statusElement = document.getElementById("board-status");
  if (typeof Chess !== "function") {
    statusElement.textContent = "Gagal memuat chess.js. Periksa koneksi internet lalu muat ulang.";
    openingSelect.disabled = true;
    document.querySelectorAll("button").forEach(function (button) { button.disabled = true; });
    return;
  }

  const nextMoveElement = document.getElementById("next-move");
  const historyElement = document.getElementById("history-list");
  const moveCountElement = document.getElementById("move-count");
  const streakElement = document.getElementById("streak-count");
  const undoButton = document.getElementById("undo-button");
  let game = new Chess();
  let opening = openings[openingSelect.value];
  let flipped = false;
  let selectedSquare = null;
  let legalTargets = [];
  let hintedMove = null;
  let currentStreak = loadStreak();
  let responseTimer = null;

  streakElement.textContent = String(currentStreak);

  function loadStreak() {
    try {
      const saved = Number(window.localStorage.getItem("chess-opening-trainer-best-streak"));
      return Number.isFinite(saved) && saved > 0 ? Math.floor(saved) : 0;
    } catch (error) {
      return 0;
    }
  }

  function saveStreak(value) {
    try {
      window.localStorage.setItem("chess-opening-trainer-best-streak", String(value));
    } catch (error) {
      statusElement.textContent = "Skor tidak dapat disimpan di browser ini.";
    }
  }

  function renderBoard() {
    const position = game.board();
    const history = game.history({ verbose: true });
    const lastMove = history.length ? history[history.length - 1] : null;
    boardElement.replaceChildren();

    for (let rowIndex = 0; rowIndex < 8; rowIndex += 1) {
      for (let colIndex = 0; colIndex < 8; colIndex += 1) {
        const row = flipped ? 7 - rowIndex : rowIndex;
        const col = flipped ? 7 - colIndex : colIndex;
        const squareName = files[col] + (8 - row);
        const piece = position[row][col];
        const square = document.createElement("button");
        square.type = "button";
        square.className = "square " + ((row + col) % 2 === 0 ? "light" : "dark");
        square.setAttribute("role", "gridcell");
        square.setAttribute("aria-label", squareName + (piece ? ", " + piece.color + " " + piece.type : ""));
        square.dataset.square = squareName;

        if (selectedSquare === squareName) square.classList.add("selected");
        if (lastMove && (lastMove.from === squareName || lastMove.to === squareName)) square.classList.add("last-move");
        if (hintedMove && (hintedMove.from === squareName || hintedMove.to === squareName)) {
          square.classList.add(hintedMove.from === squareName ? "hint-from" : "hint-to");
        }
        const target = legalTargets.find(function (move) { return move.to === squareName; });
        if (target) square.classList.add(piece ? "legal-capture" : "legal-target");

        if (piece) {
          const glyph = document.createElement("span");
          glyph.className = "piece " + (piece.color === "w" ? "white" : "black");
          glyph.textContent = pieceSymbols[piece.color + piece.type];
          square.appendChild(glyph);
        }
        if (col === (flipped ? 7 : 0)) {
          const rank = document.createElement("span");
          rank.className = "coord rank";
          rank.textContent = String(8 - row);
          square.appendChild(rank);
        }
        if (row === (flipped ? 7 : 0)) {
          const file = document.createElement("span");
          file.className = "coord file";
          file.textContent = files[col];
          square.appendChild(file);
        }
        square.addEventListener("click", onSquareClick);
        boardElement.appendChild(square);
      }
    }

    updatePanel(history);
  }

  function currentExpectedMove() {
    return opening.moves[game.history().length] || null;
  }

  function moveSanAtIndex(index) {
    const replay = new Chess();
    const moves = game.history();
    for (let i = 0; i < index; i += 1) replay.move(moves[i]);
    return replay;
  }

  function updatePanel(history) {
    const turn = game.turn();
    document.getElementById("turn-label").textContent = "Giliran " + (turn === "w" ? "Putih" : "Hitam");
    document.getElementById("turn-dot").classList.toggle("black", turn === "b");
    document.getElementById("orientation-label").textContent = flipped ? "Hitam di bawah" : "Putih di bawah";
    const bottomColor = flipped ? "b" : "w";
    const topColor = bottomColor === "w" ? "b" : "w";
    document.getElementById("bottom-player").textContent = bottomColor === opening.side ? "Kamu" : "Teori";
    document.getElementById("top-player").textContent = topColor === opening.side ? "Kamu" : "Teori";
    document.getElementById("bottom-color").textContent = "Bidak " + (bottomColor === "w" ? "Putih" : "Hitam");
    document.getElementById("top-color").textContent = "Bidak " + (topColor === "w" ? "Putih" : "Hitam");
    document.getElementById("bottom-piece").textContent = bottomColor === "w" ? "♙" : "♟";
    document.getElementById("top-piece").textContent = topColor === "w" ? "♙" : "♟";
    document.getElementById("bottom-piece").classList.toggle("black-piece", bottomColor === "b");
    document.getElementById("top-piece").classList.toggle("black-piece", topColor === "b");
    document.getElementById("side-pill").textContent = opening.side === "w" ? "PUTIH" : "HITAM";
    document.getElementById("opening-description").textContent = opening.description;

    historyElement.replaceChildren();
    if (!history.length) {
      const empty = document.createElement("span");
      empty.className = "history-empty";
      empty.textContent = "Langkahmu akan muncul di sini";
      historyElement.appendChild(empty);
    } else {
      history.forEach(function (move, index) {
        const cell = document.createElement("span");
        cell.className = "history-ply";
        const number = document.createElement("span");
        number.className = "history-number";
        number.textContent = (Math.floor(index / 2) + 1) + (index % 2 === 0 ? "." : "…");
        const san = document.createElement("span");
        san.className = "history-san";
        san.textContent = move.san;
        cell.append(number, san);
        historyElement.appendChild(cell);
      });
    }
    moveCountElement.textContent = history.length + " langkah";

    if (history.length >= opening.moves.length) {
      nextMoveElement.innerHTML = "<strong>Opening Selesai!</strong>";
      statusElement.textContent = "Opening Selesai!";
      document.getElementById("replay-button").hidden = false;
      undoButton.disabled = false;
    } else if (turn === opening.side) {
      nextMoveElement.innerHTML = "Mainkan <strong>" + escapeHtml(opening.moves[history.length]) + "</strong>";
      document.getElementById("replay-button").hidden = true;
    } else {
      nextMoveElement.innerHTML = "Menunggu balasan teori…";
      document.getElementById("replay-button").hidden = true;
    }
    undoButton.disabled = history.length === 0;
  }

  function updateSideSwitch() {
    const side = opening.side;
    openingSelect.querySelectorAll("optgroup[data-side]").forEach(function (group) {
      group.hidden = group.dataset.side !== side;
    });
    sideSwitchButtons.forEach(function (button) {
      const active = button.dataset.side === side;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function escapeHtml(text) {
    const element = document.createElement("span");
    element.textContent = text;
    return element.innerHTML;
  }

  function onSquareClick(event) {
    if (responseTimer || game.history().length >= opening.moves.length || game.turn() !== opening.side) return;
    const squareName = event.currentTarget.dataset.square;
    const clickedPiece = game.get(squareName);
    const hadSelection = Boolean(selectedSquare);

    if (selectedSquare) {
      if (squareName === selectedSquare) {
        clearSelection();
        return;
      }
      const targetMove = legalTargets.find(function (move) { return move.to === squareName; });
      if (targetMove) {
        attemptUserMove(selectedSquare, squareName);
        return;
      }
    }

    if (clickedPiece && clickedPiece.color === opening.side) {
      selectedSquare = squareName;
      legalTargets = game.moves({ square: squareName, verbose: true });
      hintedMove = null;
      renderBoard();
    } else {
      clearSelection();
      if (hadSelection) {
        resetStreak();
        statusElement.textContent = "Langkah itu tidak legal. Coba lagi.";
      }
    }
  }

  function resetStreak() {
    currentStreak = 0;
    streakElement.textContent = "0";
    saveStreak(0);
  }

  function clearSelection() {
    selectedSquare = null;
    legalTargets = [];
    renderBoard();
  }

  function attemptUserMove(from, to) {
    const expected = currentExpectedMove();
    const move = game.move({ from: from, to: to, promotion: "q" });
    if (!move) {
      clearSelection();
      resetStreak();
      statusElement.textContent = "Langkah itu tidak legal. Coba lagi.";
      return;
    }
    if (move.san !== expected) {
      game.undo();
      selectedSquare = null;
      legalTargets = [];
      hintedMove = null;
      resetStreak();
      renderBoard();
      statusElement.textContent = "Belum sesuai teori. Streak direset—coba lagi!";
      return;
    }

    currentStreak += 1;
    streakElement.textContent = String(currentStreak);
    saveStreak(currentStreak);
    selectedSquare = null;
    legalTargets = [];
    hintedMove = null;
    renderBoard();

    if (game.history().length >= opening.moves.length) {
      statusElement.textContent = "Opening Selesai!";
      return;
    }
    statusElement.textContent = "Tepat! Menunggu balasan teori…";
    responseTimer = window.setTimeout(playTheoryReply, 300);
  }

  function playTheoryReply() {
    responseTimer = null;
    if (game.history().length >= opening.moves.length) return;
    const san = currentExpectedMove();
    const move = san ? game.move(san) : null;
    if (!move) {
      statusElement.textContent = "Tidak dapat memuat langkah teori berikutnya.";
      return;
    }
    renderBoard();
    if (game.history().length >= opening.moves.length) statusElement.textContent = "Opening Selesai!";
    else statusElement.textContent = "Giliranmu. Lanjutkan sesuai teori.";
  }

  function resetBoard(message) {
    if (responseTimer) window.clearTimeout(responseTimer);
    responseTimer = null;
    game.reset();
    selectedSquare = null;
    legalTargets = [];
    hintedMove = null;
    document.getElementById("replay-button").hidden = true;
    renderBoard();
    statusElement.textContent = message || "Pilih langkah pembukaanmu.";
    if (opening.side === "b") {
      statusElement.textContent = "Teori membuka dengan " + opening.moves[0] + "…";
      responseTimer = window.setTimeout(playTheoryReply, 300);
    }
  }

  function showHint() {
    if (game.history().length >= opening.moves.length || game.turn() !== opening.side) return;
    const expectedSan = currentExpectedMove();
    const replay = moveSanAtIndex(game.history().length);
    const move = replay.move(expectedSan);
    if (!move) {
      statusElement.textContent = "Petunjuk tidak tersedia untuk posisi ini.";
      return;
    }
    resetStreak();
    hintedMove = { from: move.from, to: move.to };
    selectedSquare = null;
    legalTargets = [];
    renderBoard();
    statusElement.textContent = "Petunjuk: " + move.from + " ke " + move.to + ". Streak direset.";
  }

  function undoMove() {
    if (responseTimer) window.clearTimeout(responseTimer);
    responseTimer = null;
    const history = game.history({ verbose: true });
    if (!history.length) return;
    let undoneUserMoves = 0;
    while (game.history().length) {
      const undone = game.undo();
      if (undone && undone.color === opening.side) {
        undoneUserMoves += 1;
        break;
      }
    }
    currentStreak = Math.max(0, currentStreak - undoneUserMoves);
    streakElement.textContent = String(currentStreak);
    saveStreak(currentStreak);
    selectedSquare = null;
    legalTargets = [];
    hintedMove = null;
    renderBoard();
    statusElement.textContent = "Langkah terakhir dibatalkan.";
    if (opening.side === "b" && !game.history().length) {
      statusElement.textContent = "Teori membuka dengan " + opening.moves[0] + "…";
      responseTimer = window.setTimeout(playTheoryReply, 300);
    }
  }

  openingSelect.addEventListener("change", function () {
    opening = openings[openingSelect.value];
    flipped = opening.side === "b";
    updateSideSwitch();
    resetBoard("Pembukaan baru siap. Ikuti langkah teorinya.");
  });
  sideSwitchButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const side = button.dataset.side;
      if (opening.side === side) return;
      const group = openingSelect.querySelector('optgroup[data-side="' + side + '"]');
      const firstOption = group.querySelector("option");
      openingSelect.value = firstOption.value;
      opening = openings[firstOption.value];
      flipped = opening.side === "b";
      updateSideSwitch();
      resetBoard("Pembukaan baru siap. Ikuti langkah teorinya.");
    });
  });
  document.getElementById("hint-button").addEventListener("click", showHint);
  undoButton.addEventListener("click", undoMove);
  document.getElementById("reset-button").addEventListener("click", function () {
    resetBoard("Papan direset. Mulai lagi!");
  });
  document.getElementById("replay-button").addEventListener("click", function () {
    resetBoard("Mulai lagi—ikuti langkah pembukaannya.");
  });
  document.getElementById("flip-button").addEventListener("click", function () {
    flipped = !flipped;
    renderBoard();
  });

  flipped = opening.side === "b";
  updateSideSwitch();
  renderBoard();
}());
