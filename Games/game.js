// Keep Score

let playerScore = 0;
let computerScore = 0;

// make the computer choose randomly

function getComputerChoice() {
    // get a random number between 0 and 1
    let randomChoice = Math.random();

    //split into 3 equal parts for rock.paper.scissors
    if (randomChoice < 0.33) return "rock";
    if (randomChoice < 0.66) return "paper";
    return "scissors";
}

//Get the player's choice

function getPlayerChoice() {
    // ask the player for their choice
    let choice = prompt("Choose rock, paper, or scissors:");
    // Make it lowercase to handle any input (Rock, ROCK, etc.)
    return choice.toLowerCase();
}

//Play One Round

function playRound(playerChoice, computerChoice) {
    console.log("You:", playerChoice, "| computer:", computerChoice);

    // First check for a tie
    if (playerChoice === computerChoice) {
        console.log("It's a tie!");
        return;
    }

    // Check who wins
    if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper") 
    ) {
        playerScore++;
        console.log("You win!", playerChoice, "beats", computerChoice);
    } else {
        computerScore++;
        console.log("You lose!", computerChoice, "beats", playerChoice);
    }
}

// Play a Full Game (5 Rounds)

function playGame() {
    console.log("Starting the game! First to 5 points wins.");

    for (let round = 1; round <= 5; round++) {
        console.log(`\nRound ${round}:`);
        playRound(getPlayerChoice(), getComputerChoice());
    }

    console.log("\nFinal score:");
    console.log(`You: ${playerScore} | Computer: ${computerScore}`);

    if (playerScore > computerScore) {
        console.log("You won the game!");
    } else if (computerScore > playerScore) {
        console.log("Computer won the game!");
    } else {
        console.log("The game is a tie!");
    }
}

// Start the game
playGame();

