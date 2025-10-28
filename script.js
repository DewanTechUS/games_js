    // Step 1: Define an Object to Store Game Data
let game = {
  secretNumber: Math.floor(Math.random() * 50) + 1,
  maxGuesses: 10,
  currentGuesses: 0,
};
// for my own reference https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object


// 
function playGame() {
let guess = parseInt(document.getElementById("guess").value); // reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
    let message = makeGuess(guess);
   // reference: https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById
    document.getElementById("msg").textContent = message; 
    
    document.getElementById("used").textContent = game.currentGuesses;


    if (game.currentGuesses >= game.maxGuesses) {
        document.getElementById("guessBtn").disabled = true;
    }
}

    // step 2 + 3:
function makeGuess(guess) {
         // check if the player has used all guesses
  if (game.currentGuesses >= game.maxGuesses) {
    return "No more guesses left! Game over.";
  }

               // count guess
  game.currentGuesses++; // Increment the guess count

               // check guess

 // reference for if else statements: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else
  if (guess === game.secretNumber) {
    return "Congratulations! You guessed the secret number.";
  } else if (guess > game.secretNumber) {
    return "Too high! Try again.";
  } else {
    return "Too low! Try again.";
  }
}
 
