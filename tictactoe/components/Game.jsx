import { useEffect, useState, useRef } from "react";
import Board from "./Board";
import calculateWinner from "../utils/gameLogic";

function Game() {
    const [board, setBoard] = useState(Array(25).fill(0));
    const [player, setPlayer] = useState(null);
    const [winner, setWinner] = useState(null);
    const [winningLine, setWinningLine] = useState(null);
    const [isStarting, setIsStarting] = useState(false);
    const wsRef = useRef(null);


    useEffect(() => {
        if (wsRef.current) return;

        const ws = new WebSocket('ws://localhost:8080');
        wsRef.current = ws;

        ws.onopen = () => {
            console.log("Connected to server!");
            ws.send(JSON.stringify({ type: 'PREPARE' }));
        };

        ws.onmessage = (event) => {
            const { type, data } = JSON.parse(event.data);

            switch (type) {
                case 'PENDING':
                    console.log(`You are player: ${data.player}`);
                    setPlayer(data.player);
                    break;
                case 'START':
                    console.log("Game is starting!");
                    setIsStarting(true);
                    break;
                case 'UPDATE':
                    setBoard(data.board);
                    break;
                default:
                    break;
            }
        };
    }, []);

    useEffect(() => {
        const line = calculateWinner(board);
        if (line) {
            setWinningLine(line);
            const firstCell = board[line[0]];

            if (firstCell % 2 !== 0) {
                setWinner("ODD");
            } else if (firstCell % 2 === 0 && firstCell !== 0) {
                setWinner("EVEN");
            }
        }
    }, [board]);

    const handleClick = (index) => {
        if (winner || !isStarting) {
            return;
        }
        const newBoard = [...board];
        newBoard[index] += 1;

        setBoard(newBoard);

        wsRef.current.send(JSON.stringify({
            type: 'INCREMENT',
            data: {
                board: newBoard
            }
        }));
    };

    const handleReplay = () => {
        setBoard(Array(25).fill(0));
        setWinner(null);
        setWinningLine(null);
        setIsStarting(false);
        setPlayer(null);

        wsRef.current.send(JSON.stringify({ type: 'PREPARE' }));
    };

    return (
        <div className="game">
            <h1>{winner ? `Winner: ${winner}` : 'Caro Game'}</h1>
            <h2>You are: {player || 'Waiting...'}</h2>

            <div className={`game-box ${isStarting ? 'starting' : 'pending'}`}>
                <Board
                    board={board}
                    handleClick={handleClick}
                    winningLine={winningLine}
                />

            </div>
            {winner && (
                <button className="replay-button" onClick={handleReplay}>
                    Play Again
                </button>
            )}
        </div>
    );
}

export default Game;