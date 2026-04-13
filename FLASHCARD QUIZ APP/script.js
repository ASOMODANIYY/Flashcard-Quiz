let deck = JSON.parse(localStorage.getItem('flashcards')) || [
    { question: "What is the capital of France?", answer: "Paris" },
    { question: "What is 5 + 5?", answer: "10" }
];

let currentIndex = 0;

// Initialize View
function updateQuiz() {
    const cardContainer = document.getElementById('card-container');
    cardContainer.classList.remove('flipped'); // Reset flip state
    
    if (deck.length === 0) {
        document.getElementById('card-question').innerText = "Deck is empty!";
        document.getElementById('card-answer').innerText = "Add cards in the Manage tab.";
        document.getElementById('card-index').innerText = "0 / 0";
        return;
    }

    document.getElementById('card-question').innerText = deck[currentIndex].question;
    document.getElementById('card-answer').innerText = deck[currentIndex].answer;
    document.getElementById('card-index').innerText = `${currentIndex + 1} / ${deck.length}`;
}

// Navigation
document.getElementById('next-btn').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % deck.length;
    updateQuiz();
});

document.getElementById('prev-btn').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + deck.length) % deck.length;
    updateQuiz();
});

// Manage Deck
function addCard() {
    const q = document.getElementById('new-question').value;
    const a = document.getElementById('new-answer').value;
    if (q && a) {
        deck.push({ question: q, answer: a });
        saveAndRefresh();
        document.getElementById('new-question').value = '';
        document.getElementById('new-answer').value = '';
    }
}

function deleteCard(index) {
    deck.splice(index, 1);
    if (currentIndex >= deck.length) currentIndex = Math.max(0, deck.length - 1);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('flashcards', JSON.stringify(deck));
    renderManageList();
    updateQuiz();
}

function renderManageList() {
    const list = document.getElementById('deck-list');
    list.innerHTML = deck.map((card, i) => 
        <div class="deck-item">
            <span>${card.question.substring(0, 20)}...</span>
            <button onclick="deleteCard(${i})" style="background:#ff4757">Delete</button>
        </div>
    ).join('');
}

// View Toggling
function showView(view) {
    document.getElementById('quiz-view').classList.toggle('hidden', view !== 'quiz');
    document.getElementById('manage-view').classList.toggle('hidden', view !== 'manage');
}

// Startup
updateQuiz();
renderManageList();