import Square from "./Square";

function Board({ board, handleClick, winningLine }) {
    const renderSquare = (index) => {
        const isWinningSquare = winningLine ? winningLine.includes(index) : false;

        return (
            <Square
                key={index}
                value={board[index]}
                onClick={() => handleClick(index)}
                isWinningSquare={isWinningSquare}
            />
        );
    };

    return (
        <div className="board">
            {[...Array(25).keys()].map(i => renderSquare(i))}
        </div>
    );
}

export default Board;