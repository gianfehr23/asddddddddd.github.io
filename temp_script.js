let deck = [];

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function initDeck(excludeNames = []) {
    const uniqueItems = [...new Set(items.map(item => JSON.stringify(item)))].map(str => JSON.parse(str));
    const availableItems = uniqueItems.filter(item => !excludeNames.includes(item.name));
    return shuffle([...availableItems]);
}

function startGame() {
    endScreen.classList.add('hidden');
    score = 0;
    scoreText.textContent = `Score: ${score}`;
    currentArtists = [];
    deck = initDeck();
    generateCards();
}

function generateCards() {
    // Inicializar o reponer el deck si está vacío
    if (deck.length < 2) {
        deck = initDeck(currentArtists.map(a => a.name));
    }
    
    // Si es la primera ronda, toma dos artistas del deck
    if (currentArtists.length === 0) {
        currentArtists = [deck.pop(), deck.pop()];
    } else {
        // En rondas siguientes, la segunda tarjeta se convierte en la primera
        currentArtists = [currentArtists[1], deck.pop()];
    }

    updateUI(currentArtists[0], currentArtists[1]);
}