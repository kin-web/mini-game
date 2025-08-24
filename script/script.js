document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('gameBoard');
    const movesDisplay = document.getElementById('moves');
    const pairsDisplay = document.getElementById('pairs');
    const restartBtn = document.getElementById('restartBtn');
    const winMessage = document.getElementById('winMessage');
    const finalMoves = document.getElementById('finalMoves');

    let moves = 0;
    let pairsFound = 0;
    let flippedCards = [];
    let canFlip = true;
    
    // Card symbols (8 pairs)
    const symbols = ['⭐', '🚀', '🎮', '💎', '🎯', '🔑', '🎨', '🌟'];
    
    function initializeGame() {
        gameBoard.innerHTML = '';
        moves = 0;
        pairsFound = 0;
        flippedCards = [];
        canFlip = true;
        
        movesDisplay.textContent = moves;
        pairsDisplay.textContent = pairsFound;
        winMessage.style.display = 'none';
        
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
        
        if (flippedCards.length === 2) {
            canFlip = false;
            moves++;
            movesDisplay.textContent = moves;
            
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
    }
    
    function showWinMessage() {
        finalMoves.textContent = moves;
        winMessage.style.display = 'block';
    }
    
    // Event listeners
    restartBtn.addEventListener('click', initializeGame);
    
    // Initialize game
    initializeGame();
});
