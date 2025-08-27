// File: js/script.js

document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('gameBoard');
    const movesDisplay = document.getElementById('moves');
    const pairsDisplay = document.getElementById('pairs');
    const restartBtn = document.getElementById('restartBtn');
    const winMessage = document.getElementById('winMessage');
    const finalMoves = document.getElementById('finalMoves');

    // Tambahkan elemen baru untuk pesan kalah
    const loseMessage = document.createElement('div');
    loseMessage.className = 'win-message'; // Re-use win-message style for now
    loseMessage.id = 'loseMessage';
    loseMessage.style.display = 'none';
    loseMessage.innerHTML = '<h2>😭 Game Over!</h2><p>You ran out of moves!</p>';
    document.querySelector('.game-container').insertBefore(loseMessage, winMessage); // Insert before win message

    let moves = 0;
    let pairsFound = 0;
    let flippedCards = [];
    let canFlip = true;
    
    // --- Tambahan untuk sistem kalah ---
    const MAX_MOVES = 25; // Tentukan batas gerakan Anda di sini
    let movesRemainingDisplay; // Untuk menampilkan sisa gerakan

    // Card symbols (8 pairs)
    const symbols = ['⭐', '🚀', '🎮', '💎', '🎯', '🔑', '🎨', '🌟'];

    // --- Tambahan untuk suara ---
    const clickSound = new Audio('assets/klik.mp3'); // Memuat suara klik
    const winSound = new Audio('assets/winner.mp3'); // Memuat suara menang
    const loseSound = new Audio('assets/loser.mp3'); // Memuat suara kalah
    
    function initializeGame() {
        gameBoard.innerHTML = '';
        moves = 0;
        pairsFound = 0;
        flippedCards = [];
        canFlip = true;
        
        movesDisplay.textContent = moves;
        pairsDisplay.textContent = pairsFound;
        winMessage.style.display = 'none';
        loseMessage.style.display = 'none'; // Pastikan pesan kalah juga disembunyikan

        // --- Tambahan untuk sistem kalah ---
        // Tambahkan display untuk sisa gerakan jika belum ada
        if (!document.getElementById('movesRemaining')) {
            const gameStats = document.querySelector('.game-stats');
            const movesRemainingStat = document.createElement('div');
            movesRemainingStat.className = 'stat';
            movesRemainingStat.innerHTML = `Remaining: <span id="movesRemaining">${MAX_MOVES}</span>`;
            gameStats.appendChild(movesRemainingStat);
            movesRemainingDisplay = document.getElementById('movesRemaining');
        } else {
            movesRemainingDisplay = document.getElementById('movesRemaining');
            movesRemainingDisplay.textContent = MAX_MOVES;
        }
        // --- Akhir tambahan ---
        
        // Create duplicate symbols array and shuffle
        let cardSymbols = [...symbols, ...symbols];
        cardSymbols = shuffleArray(cardSymbols);
        
        // Create cards
        cardSymbols.forEach((symbol, index) => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.symbol = symbol;
            card.dataset.index = index;
            
            const cardFront = document.createElement('div');
            cardFront.className = 'card-front';
            cardFront.textContent = symbol;
            
            const cardBack = document.createElement('div');
            cardBack.className = 'card-back';
            cardBack.textContent = '?';
            
            card.appendChild(cardFront);
            card.appendChild(cardBack);
            
            card.addEventListener('click', () => flipCard(card));
            gameBoard.appendChild(card);
        });
    }
    
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    function flipCard(card) {
        if (!canFlip || card.classList.contains('flipped') || flippedCards.length >= 2) {
            return;
        }
        
        card.classList.add('flipped');
        flippedCards.push(card);
        
        // Mainkan suara saat kartu diklik
        clickSound.play();
        
        if (flippedCards.length === 2) {
            canFlip = false;
            moves++;
            movesDisplay.textContent = moves;
            
            // --- Tambahan untuk sistem kalah ---
            movesRemainingDisplay.textContent = MAX_MOVES - moves;
            // --- Akhir tambahan ---

            setTimeout(checkMatch, 1000);
        }
    }
    
    function checkMatch() {
        const [card1, card2] = flippedCards;
        
        if (card1.dataset.symbol === card2.dataset.symbol) {
            // Match found
            pairsFound++;
            pairsDisplay.textContent = pairsFound;
            
            // Add matched class
            card1.classList.add('matched');
            card2.classList.add('matched');
            
            // Check win condition
            if (pairsFound === 8) {
                setTimeout(showWinMessage, 500);
            }
        } else {
            // No match - flip back
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
        }
        
        flippedCards = [];
        canFlip = true;

        // --- Tambahan untuk sistem kalah ---
        // Periksa kondisi kalah setelah setiap pasangan diperiksa (baik cocok atau tidak)
        if (pairsFound < 8 && moves >= MAX_MOVES) {
            setTimeout(showLoseMessage, 500);
        }
        // --- Akhir tambahan ---
    }
    
    function showWinMessage() {
        finalMoves.textContent = moves;
        winMessage.style.display = 'block';
        winSound.play(); // Mainkan suara menang
        canFlip = false; // Nonaktifkan flipping setelah menang
    }

    // --- Tambahan untuk sistem kalah ---
    function showLoseMessage() {
        loseMessage.style.display = 'block';
        loseSound.play(); // Mainkan suara kalah
        canFlip = false; // Nonaktifkan flipping setelah kalah
    }
    // --- Akhir tambahan ---
    
    // Event listeners
    restartBtn.addEventListener('click', initializeGame);
    
    // Initialize game
    initializeGame();
});
