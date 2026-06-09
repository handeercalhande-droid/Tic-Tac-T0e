const cells = document.querySelectorAll('.cell');
let currentPlayer = 'X'; // Start with X

cells.forEach(cell => {
    cell.addEventListener('click', () => {
        // Only allow clicking if the cell is empty
        if (cell.innerText === "") {
            cell.innerText = currentPlayer;
            
            // Toggle color for visibility
            cell.style.backgroundColor = currentPlayer === 'X' ? '#ff4d4d' : '#4dff4d';

            // Check for a winner (logic can be added here)
            
            // Switch player
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        }
    });
});