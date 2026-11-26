
"use strict";

// ======================================
// XOX ARENA
// ======================================

// OYUN DEĞİŞKENLERİ

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";

let gameActive = true;

let gameMode = "twoPlayer";

let scores = {
    X: 0,
    O: 0,
    draw: 0
};


// ======================================
// HTML ELEMENTLERİ
// ======================================

const cells = document.querySelectorAll(".cell");

const turnIcon = document.getElementById("turnIcon");
const turnText = document.getElementById("turnText");
const turnIndicator = document.getElementById("turnIndicator");

const resultMessage = document.getElementById("resultMessage");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const scoreDraw = document.getElementById("scoreDraw");

const playerXName = document.getElementById("playerXName");
const playerOName = document.getElementById("playerOName");

const twoPlayerBtn = document.getElementById("twoPlayerBtn");
const computerBtn = document.getElementById("computerBtn");

const restartBtn = document.getElementById("restartBtn");
const resetScoreBtn = document.getElementById("resetScoreBtn");


// ======================================
// KAZANMA KOMBİNASYONLARI
// ======================================

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


// ======================================
// KAREYE TIKLAMA
// ======================================

cells.forEach(cell => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (!gameActive) return;

        if (board[index] !== "") return;

        // Bilgisayar modunda O oyuncusu bilgisayar
        if (gameMode === "computer" && currentPlayer === "O") {
            return;
        }

        makeMove(index, currentPlayer);

    });

});


// ======================================
// HAMLE YAP
// ======================================

function makeMove(index, player) {

    if (!gameActive) return;

    if (board[index] !== "") return;

    board[index] = player;

    cells[index].textContent = player === "X" ? "✕" : "○";

    cells[index].classList.add("taken");

    cells[index].classList.add(
        player === "X" ? "x" : "o"
    );

    // Kazanan kontrolü
    const winningCombination = checkWinner();

    if (winningCombination) {

        endGame(player, winningCombination);

        return;
    }

    // Beraberlik kontrolü
    if (!board.includes("")) {

        endGame("draw");

        return;
    }

    // Sıra değiştir
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateTurn();

    // Bilgisayar hamlesi
    if (gameMode === "computer" && currentPlayer === "O") {

        gameActive = false;

        turnText.textContent = "Bilgisayar düşünüyor...";

        turnIcon.textContent = "🤖";

        setTimeout(() => {

            const computerMove = findBestMove();

            gameActive = true;

            makeMove(computerMove, "O");

        }, 500);

    }
}


// ======================================
// KAZANAN KONTROLÜ
// ======================================

function checkWinner() {

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            return combination;

        }
    }

    return null;
}


// ======================================
// OYUNU BİTİR
// ======================================

function endGame(result, combination = null) {

    gameActive = false;

    if (result === "draw") {

        scores.draw++;

        resultTitle.textContent = "🤝 Beraberlik!";

        resultText.textContent = "Bu turda kazanan olmadı.";

        turnIcon.textContent = "🤝";

        turnText.textContent = "Oyun berabere bitti";

        turnIndicator.classList.add("winner");

    } else {

        scores[result]++;

        // Kazanan çizgiyi göster
        combination.forEach(index => {

            cells[index].classList.add("winning");

        });

        if (gameMode === "computer") {

            if (result === "X") {

                resultTitle.textContent = "🎉 Kazandın!";

                resultText.textContent = "Bilgisayarı yendin!";

            } else {

                resultTitle.textContent = "🤖 Bilgisayar Kazandı!";

                resultText.textContent = "Tekrar dene, bu kez kazanabilirsin!";

            }

        } else {

            resultTitle.textContent =
                "🎉 " + result + " Oyuncusu Kazandı!";

            resultText.textContent =
                "Harika oynadın! Yeni tur başlatabilirsin.";

        }

        turnIcon.textContent = result === "X" ? "✕" : "○";

        turnText.textContent = result + " Kazandı!";

        turnIndicator.classList.add("winner");

    }

    resultMessage.classList.remove("hidden");

    updateScores();

}


// ======================================
// SIRA GÜNCELLE
// ======================================

function updateTurn() {

    turnIndicator.classList.remove("winner", "o-turn");

    if (currentPlayer === "X") {

        turnIcon.textContent = "✕";

        if (gameMode === "computer") {
            turnText.textContent = "Senin Sıran";
        } else {
            turnText.textContent = "X Oyuncusunun Sırası";
        }

    } else {

        turnIcon.textContent = "○";

        if (gameMode === "computer") {
            turnText.textContent = "Bilgisayarın Sırası";
        } else {
            turnText.textContent = "O Oyuncusunun Sırası";
        }

        turnIndicator.classList.add("o-turn");

    }

}


// ======================================
// SKORLARI GÜNCELLE
// ======================================

function updateScores() {

    scoreX.textContent = scores.X;

    scoreO.textContent = scores.O;

    scoreDraw.textContent = scores.draw;

}


// ======================================
// YENİ TUR
// ======================================

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "taken",
            "x",
            "o",
            "winning"
        );

    });

    resultMessage.classList.add("hidden");

    turnIndicator.classList.remove("winner", "o-turn");

    updateTurn();

}


// ======================================
// SKORLARI SIFIRLA
// ======================================

function resetScores() {

    scores = {
        X: 0,
        O: 0,
        draw: 0
    };

    updateScores();

    restartGame();

}


// ======================================
// 2 OYUNCU MODU
// ======================================

twoPlayerBtn.addEventListener("click", () => {

    gameMode = "twoPlayer";

    twoPlayerBtn.classList.add("active");

    computerBtn.classList.remove("active");

    playerXName.textContent = "Oyuncu X";

    playerOName.textContent = "Oyuncu O";

    restartGame();

});


// ======================================
// BİLGİSAYAR MODU
// ======================================

computerBtn.addEventListener("click", () => {

    gameMode = "computer";

    computerBtn.classList.add("active");

    twoPlayerBtn.classList.remove("active");

    playerXName.textContent = "Sen";

    playerOName.textContent = "Bilgisayar";

    restartGame();

});


// ======================================
// BUTONLAR
// ======================================

restartBtn.addEventListener("click", restartGame);

resetScoreBtn.addEventListener("click", resetScores);


// ======================================
// BİLGİSAYAR YAPAY ZEKÂSI
// MINIMAX ALGORİTMASI
// ======================================

function findBestMove() {

    let bestScore = -Infinity;

    let bestMove = null;

    for (let i = 0; i < board.length; i++) {

        if (board[i] === "") {

            board[i] = "O";

            const score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {

                bestScore = score;

                bestMove = i;

            }

        }

    }

    return bestMove;

}


// ======================================
// MINIMAX
// ======================================

function minimax(tempBoard, depth, isMaximizing) {

    const winner = checkWinner();

    if (winner) {

        const winningPlayer = tempBoard[winner[0]];

        if (winningPlayer === "O") {
            return 10 - depth;
        }

        if (winningPlayer === "X") {
            return depth - 10;
        }

    }

    if (!tempBoard.includes("")) {
        return 0;
    }


    // BİLGİSAYARIN HAMLESİ
    if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < tempBoard.length; i++) {

            if (tempBoard[i] === "") {

                tempBoard[i] = "O";

                const score = minimax(
                    tempBoard,
                    depth + 1,
                    false
                );

                tempBoard[i] = "";

                bestScore = Math.max(bestScore, score);

            }

        }

        return bestScore;

    }


    // OYUNCUNUN HAMLESİ
    else {

        let bestScore = Infinity;

        for (let i = 0; i < tempBoard.length; i++) {

            if (tempBoard[i] === "") {

                tempBoard[i] = "X";

                const score = minimax(
                    tempBoard,
                    depth + 1,
                    true
                );

                tempBoard[i] = "";

                bestScore = Math.min(bestScore, score);

            }

        }

        return bestScore;

    }

}


// ======================================
// OYUN BAŞLANGICI
// ======================================

updateTurn();

updateScores();
