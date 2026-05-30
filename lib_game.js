"use strict";

class Game { // create Game class
    constructor(canvas) { // automatically run when new Game(canvas) is created

        this.canvas = canvas; // save the canvas element

        this.ctx = canvas.getContext("2d"); // get the drawing context

        this.currentPlayer = "X"; // current player starts as X

        this.winner = null; // no winner yet

        this.gameOver = false; // Game is not over

        // create 3x3 board
        this.board = [
            ["", "", ""],
            ["", "", ""],
            ["", "", ""]
        ];

        this.drawBoard(); // draw the board
    }

    drawBoard() { // create method to draw the board

        const ctx = this.ctx; // create shortcut

        ctx.clearRect(0, 0, 300, 300); // clear canvas

        // make vertical lines
        ctx.beginPath();
        ctx.moveTo(100, 0);
        ctx.lineTo(100, 300);

        ctx.moveTo(200, 0);
        ctx.lineTo(200, 300);

        // make horizontal lines
        ctx.moveTo(0, 100);
        ctx.lineTo(300, 100);

        ctx.moveTo(0, 200);
        ctx.lineTo(300, 200);

        ctx.stroke(); // draw the lines
    }

    get isDraw() { // create isDraw getter

        if (this.winner) { // if someone won, not a draw
            return false;
        }

        // check if every square is filled
        for (let row = 0; row < 3; row++) { // loop through rows
            for (let col = 0; col < 3; col++) { // loop through columns

                if (this.board[row][col] === "") { // check if a square is empty
                    return false;
                }
            }
        }

        return true;
    }

    takeTurn(x, y) { // handle x y coordinates for player clicking the board

        // ignore any clicks after game ends
        if (this.gameOver) {
            return;
        }

        // convert mouse coordinates to row and column
        const row = Math.floor(y / 100);
        const col = Math.floor(x / 100);

        // ignore any occupied squares
        if (this.board[row][col] !== "") {
            return;
        }

        // store the players mark
        this.board[row][col] = this.currentPlayer;

        // draw the players mark
        this.drawMark(row, col, this.currentPlayer);

        // check if there is a winner
        if (this.checkWinner()) {
            this.gameOver = true;
            return;
        }

        // check if it is a draw
        if (this.isDraw) {
            this.gameOver = true;
            return;
        }

        // switch the player
        this.currentPlayer =
            this.currentPlayer === "X" ? "O" : "X";
    }

    drawMark(row, col, mark) { // draw x or o

        const ctx = this.ctx;

        // center position of square
        const centerX = col * 100 + 50;
        const centerY = row * 100 + 50;

        ctx.font = "60px Times New Roman";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(mark, centerX, centerY);
    }

    checkWinner() { // create all possible winning combinations

        const b = this.board; // make board access shorter

        const winningLines = [ // store all ways to win

            // rows
            [b[0][0], b[0][1], b[0][2]],
            [b[1][0], b[1][1], b[1][2]],
            [b[2][0], b[2][1], b[2][2]],

            // columns
            [b[0][0], b[1][0], b[2][0]],
            [b[0][1], b[1][1], b[2][1]],
            [b[0][2], b[1][2], b[2][2]],

            // diagonals
            [b[0][0], b[1][1], b[2][2]],
            [b[0][2], b[1][1], b[2][0]]
        ];

        for (const line of winningLines) { // loop through all winning combos

            // check for first square not empty, first = second, second = third
            if (
                line[0] !== "" &&
                line[0] === line[1] &&
                line[1] === line[2]
            ) {
                this.winner = line[0]; // save winner
                return true;
            }
        }

        return false;
    }
}