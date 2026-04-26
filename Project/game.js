const word = "CLOUD";
let score = 0;
let lives = 3;
let guessedWord = Array(word.length).fill("_");

// Alert for winning
function win_message() {
    alert("Congratulations! You guessed the word!");
}

// Baştan oluşturmak için
function initializeGameBoard(){
  const wordContainer = document.getElementById("word_container");
  wordContainer.innerHTML = "";

  word.split("").forEach((_, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.index = index;

    // kartın önü ve arkası (dönme efekti için)
    card.innerHTML = `
      <div class="card_inner">
        <div class="card_front"></div>
        <div class="card_back" style="background-image: url('${word[index]}.svg');"></div>
      </div>
    `;

    wordContainer.appendChild(card);
  });
}



function flipCard(index) {
  const card = document.querySelector(`.card[data-index="${index}"]`);
  if (card) {
    card.classList.add("flipped");
  }
} 

function updateDisplay() {
    document.getElementById("score").textContent = `Score: ${score}`;
    document.getElementById("lives").textContent = `Lives: ${"❤️".repeat(lives)}`;
}

document.getElementById("submit_btn").addEventListener("click", () => {
    const guess = document.getElementById("guess_input").value.toUpperCase();
    document.getElementById("guess_input").value = "";
  
  if (score < 100 && lives > 0) {
      //UYARI
      if (!guess || (guess.length !== 1 && guess.length !== word.length)) {
        alert("Please enter a single letter or the full word.");
        return;
      }
  
    
      if (guess.length === 1) {
        // Single letter guess
        if (word.includes(guess)) {
          word.split("").forEach((letter, index) => {
            if (letter === guess) {
              guessedWord[index] = guess;
              flipCard(index);
            }
          });
          if (score < 100){
            score += 20;
          }
        } else {
          lives--;
        }
      } else if (guess.length === word.length) {
        if (guess === word) {
          score = 100;
          //TÜM KARTLARI ÇEVİRMEK
          for (let i = 0; i < 5; i++) {
            flipCard(i);
          }
          win_message();
        
        } else {
          lives = 0;
        }
      }
  
      if (!guessedWord.includes("_")) {
        for (let i = 0; i < 5; i++) {
          flipCard(i);
        }
        win_message();
      }
  
      if (lives <= 0) {
        alert("Game Over! Try again.");
      }
  
      updateDisplay();
  }
});

document.getElementById("reset_btn").addEventListener("click", resetGame);

function resetGame() {
  score = 0;
  lives = 3;
  guessedWord = Array(word.length).fill("_");
  initializeGameBoard();
  updateDisplay();
}


//
initializeGameBoard();
updateDisplay();

