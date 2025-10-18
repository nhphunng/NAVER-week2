function Square({ value, onClick, isWinningSquare }) {
    const colorClass = value > 0 ? (value % 2 !== 0 ? 'odd' : 'even') : '';
    const winningClass = isWinningSquare ? 'winning' : '';
    const classNames = `square ${colorClass} ${winningClass}`.trim();

    return (
        <button className={classNames} onClick={onClick}>
            {value > 0 ? value : 0}
        </button>
    );
}

export default Square;