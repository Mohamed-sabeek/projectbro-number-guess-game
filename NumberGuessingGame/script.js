(function () {
    'use strict';

    // ============================================
    //  Number Guessing Game — Senior Refactored
    // ============================================

    // --- Private State ---
    let secretNumber;
    let attempts;
    let previousGuesses;
    let gameOver;
    let bestScore = parseInt(localStorage.getItem('guess_best_score')) || null;

    // --- DOM References ---
    const gameForm = document.getElementById('game-form');
    const guessInput = document.getElementById('guess-input');
    const guessBtn = document.getElementById('guess-btn');
    const feedbackCard = document.getElementById('feedback-card');
    const feedbackEmoji = document.getElementById('feedback-emoji');
    const feedbackText = document.getElementById('feedback-text');
    const attemptsCount = document.getElementById('attempts-count');
    const bestScoreEl = document.getElementById('best-score');
    const guessesArea = document.getElementById('guesses-area');
    const guessesList = document.getElementById('guesses-list');
    const playAgainBtn = document.getElementById('play-again-btn');

    /**
     * Initializes a new game state and resets the UI.
     */
    function startNewGame() {
        secretNumber = Math.floor(Math.random() * 100) + 1;
        attempts = 0;
        previousGuesses = [];
        gameOver = false;

        // Reset UI
        guessInput.value = '';
        guessInput.disabled = false;
        guessBtn.disabled = false;
        attemptsCount.textContent = '0';
        bestScoreEl.textContent = bestScore ? bestScore : '—';

        // Reset feedback (A11y: aria-live will announce this)
        feedbackCard.className = 'feedback-card';
        feedbackEmoji.textContent = '🤔';
        feedbackText.textContent = 'Take your best shot!';

        // Clear guesses
        guessesList.innerHTML = '';
        guessesArea.classList.remove('visible');

        // Hide play again
        playAgainBtn.classList.remove('visible');

        // Focus input
        guessInput.focus();
    }

    /**
     * Handles the guess logic and validation.
     */
    function handleGuess(e) {
        if (e) e.preventDefault();
        if (gameOver) return;

        const rawValue = guessInput.value;
        const trimmedValue = rawValue.trim();

        // 1. Mandatory Presence Check
        if (trimmedValue === '') {
            showFeedback('😅', 'Please enter a number!', '');
            shakeInput();
            return;
        }

        // 2. Strict Integer Validation
        // Prevents: "1e2", "1.5", "+", "-", etc.
        const isStrictInteger = /^\d+$/.test(trimmedValue);
        const guess = parseInt(trimmedValue, 10);

        if (!isStrictInteger || isNaN(guess) || guess < 1 || guess > 100) {
            showFeedback('🚫', 'Whole numbers between 1 and 100 only!', '');
            shakeInput();
            guessInput.value = '';
            return;
        }

        // 3. Duplicate Guess Check
        if (previousGuesses.includes(guess)) {
            showFeedback('🔁', `You already guessed ${guess}! Try another.`, '');
            shakeInput();
            guessInput.value = '';
            return;
        }

        // 4. Record Attempt
        attempts++;
        attemptsCount.textContent = attempts;
        previousGuesses.push(guess);

        // 5. Success/Failure Logic
        if (guess === secretNumber) {
            onCorrectGuess(guess);
        } else if (guess > secretNumber) {
            showFeedback('📈', `${guess} is too high! Go lower.`, 'too-high');
            addGuessTag(guess, 'high');
        } else {
            showFeedback('📉', `${guess} is too low! Go higher.`, 'too-low');
            addGuessTag(guess, 'low');
        }

        // Clear input for next guess
        guessInput.value = '';
        guessInput.focus();
    }

    /**
     * Handles the winning state.
     */
    function onCorrectGuess(guess) {
        gameOver = true;

        if (!bestScore || attempts < bestScore) {
            bestScore = attempts;
            localStorage.setItem('guess_best_score', bestScore.toString());
            bestScoreEl.textContent = bestScore;
        }

        let message;
        if (attempts === 1) message = '🤯 INCREDIBLE! First try!';
        else if (attempts <= 3) message = `🌟 Amazing! Only ${attempts} tries!`;
        else if (attempts <= 7) message = `🎉 Great job! ${attempts} attempts!`;
        else message = `✅ You got it in ${attempts} attempts!`;

        showFeedback('🏆', message, 'correct');
        addGuessTag(guess, 'correct');

        feedbackCard.classList.add('confetti-burst');
        guessInput.disabled = true;
        guessBtn.disabled = true;
        playAgainBtn.classList.add('visible');
    }

    /**
     * UI Helper: Updates the feedback card visually and textually.
     */
    function showFeedback(emoji, text, cardClass) {
        feedbackEmoji.textContent = emoji;
        feedbackText.textContent = text;
        feedbackCard.className = 'feedback-card';
        if (cardClass) feedbackCard.classList.add(cardClass);

        // Re-trigger CSS animation
        feedbackCard.style.animation = 'none';
        feedbackCard.offsetHeight; // force reflow
        feedbackCard.style.animation = '';
    }

    /**
     * UI Helper: Adds a visual tag for previous guesses.
     */
    function addGuessTag(number, type) {
        guessesArea.classList.add('visible');
        const tag = document.createElement('span');
        tag.className = `guess-tag ${type}`;
        const arrow = type === 'high' ? '↓' : type === 'low' ? '↑' : '✓';
        tag.textContent = `${number} ${arrow}`;
        guessesList.appendChild(tag);
    }

    /**
     * UI Helper: Shakes the input on validation error.
     */
    function shakeInput() {
        const wrapper = document.querySelector('.input-wrapper');
        wrapper.classList.add('shake');
        setTimeout(() => wrapper.classList.remove('shake'), 500);
    }

    // --- Event Listeners ---
    gameForm.addEventListener('submit', handleGuess);
    playAgainBtn.addEventListener('click', startNewGame);

    // --- Initialize ---
    startNewGame();

})();
