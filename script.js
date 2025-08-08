
let targetWord = words[Math.floor(Math.random() * words.length)];
let currentGuess = '';
let guessRow = 0;
const maxGuesses = 6;
const gameBoard = document.getElementById('game-board');
const feedback = document.getElementById('feedback');
const definitionDisplay = document.getElementById('definition');

// Definitions map
const definitions = {
  "honor": "Showing deep respect for others' identities",
  "pride": "Affirmation and celebration of LGBTQ+ identity",
  "voice": "Empowerment through self-expression",
  "power": "Capacity to influence systems or change",
  "equal": "Ensuring fairness and equity in outcomes",
  "trust": "Confidence in inclusive and safe spaces",
  "unity": "Coming together across differences",
  "aware": "Conscious of privilege, bias, and inequity",
  "value": "Recognizing the worth of all people",
  "truth": "Centering lived experiences and realities",
  "heart": "Leading with empathy and compassion",
  "brave": "Willingness to stand up for justice",
  "norms": "Social rules that can include or exclude",
  "speak": "Using your voice for advocacy",
  "space": "A place that fosters inclusion and belonging",
  "heard": "Being recognized and acknowledged",
  "share": "Equitable distribution of power or resources",
  "group": "Community working together for equity",
  "learn": "Engaging in growth and unlearning",
  "world": "A global view on inclusion and equity",
  "peace": "Active presence of justice and equity",
  "grace": "Extending empathy in difficult conversations",
  "fight": "Resisting injustice and inequity",
  "civic": "Participation in community and democracy",
  "exist": "Being seen and accepted authentically",
  "right": "Entitlement to fairness and justice",
  "union": "Collective action and solidarity",
  "claim": "Asserting your identity or rights",
  "ethic": "Moral foundation for equity and inclusion",
  "faith": "Hope and belief in equitable systems",
  "build": "Creating inclusive systems and spaces",
  "homes": "Safe places where people feel they belong",
  "reach": "Extending support and opportunity to all",
  "worth": "Acknowledging the dignity of all people",
  "grant": "Providing access or opportunity equitably",
  "reset": "Rebuilding systems to be more just",
  "align": "Bringing values and actions into harmony",
  "cares": "Centering the needs of others compassionately",
  "roots": "Cultural and ancestral identity",
  "teach": "Educating for change and awareness",
  "bonds": "Connection and solidarity",
  "stand": "Taking a position for what’s right",
  "equip": "Providing tools for empowerment",
  "story": "Honoring lived experience through narrative",
  "means": "Resources needed to reach equity",
  "alive": "Thriving, not just surviving"
};

function createBoard() {
  for (let i = 0; i < maxGuesses * 5; i++) {
    const tile = document.createElement('div');
    tile.className = 'tile';
    gameBoard.appendChild(tile);
  }
}

function handleKey(e) {
  if (e.key === 'Enter') {
    if (currentGuess.length !== 5) return;
    checkGuess();
  } else if (e.key === 'Backspace') {
    currentGuess = currentGuess.slice(0, -1);
    updateBoard();
  } else if (/^[a-zA-Z]$/.test(e.key) && currentGuess.length < 5) {
    currentGuess += e.key.toLowerCase();
    updateBoard();
  }
}

function updateBoard() {
  const tiles = document.querySelectorAll('.tile');
  for (let i = 0; i < 5; i++) {
    tiles[guessRow * 5 + i].textContent = currentGuess[i] || '';
  }
}

function checkGuess() {
  const tiles = document.querySelectorAll('.tile');
  const guess = currentGuess;
  for (let i = 0; i < 5; i++) {
    let className = 'absent';
    if (guess[i] === targetWord[i]) {
      className = 'correct';
    } else if (targetWord.includes(guess[i])) {
      className = 'present';
    }
    tiles[guessRow * 5 + i].classList.add(className);
  }

  if (guess === targetWord) {
    feedback.textContent = "🎉 Correct! The word was " + targetWord.toUpperCase();
    definitionDisplay.textContent = definitions[targetWord];
    document.removeEventListener('keydown', handleKey);
  } else {
    guessRow++;
    if (guessRow >= maxGuesses) {
      feedback.textContent = "❌ Out of tries! The word was " + targetWord.toUpperCase();
      definitionDisplay.textContent = definitions[targetWord];
      document.removeEventListener('keydown', handleKey);
    }
  }
  currentGuess = '';
}

createBoard();
document.addEventListener('keydown', handleKey);
