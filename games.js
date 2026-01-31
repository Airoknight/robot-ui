// Voice Controlled Games
class GameSystem {
    constructor() {
        this.activeGame = null;
        this.container = document.getElementById('face-game-container');
    }

    startGame(gameName) {
        this.activeGame = gameName;
        window.robot.setMode('game');

        if (gameName === 'RPS') {
            this.startRPS();
        }
    }

    closeGame() {
        this.activeGame = null;
        window.robot.setMode('idle');
        this.container.innerHTML = '';
        window.terminal.log(`Game session ended.`, 'info');
    }

    // --- RPS ---
    startRPS() {
        this.container.innerHTML = `
            <div style="font-size: 1.2rem; margin-bottom: 5px;">ROCK PAPER SCISSORS</div>
            <div id="rps-status" style="font-size: 3rem;">?</div>
            <div style="font-size: 0.8rem; color: #aaa;">Say "Rock", "Paper", or "Scissors"</div>
        `;
    }

    handleVoiceCommand(text) {
        if (!this.activeGame) return;

        if (text.includes('quit') || text.includes('stop')) {
            this.closeGame();
            window.app.speak("Closing Game.");
            return;
        }

        if (this.activeGame === 'RPS') {
            if (text.includes('rock')) this.playRPS('rock');
            else if (text.includes('paper')) this.playRPS('paper');
            else if (text.includes('scissors')) this.playRPS('scissors');
        }
    }

    playRPS(playerChoice) {
        const moves = ['rock', 'paper', 'scissors'];
        const botChoice = moves[Math.floor(Math.random() * moves.length)];
        const emojiMap = { 'rock': '🪨', 'paper': '📄', 'scissors': '✂️' };

        let result = '';
        let color = '#fff';

        if (playerChoice === botChoice) {
            result = "TIE";
        } else if (
            (playerChoice === 'rock' && botChoice === 'scissors') ||
            (playerChoice === 'paper' && botChoice === 'rock') ||
            (playerChoice === 'scissors' && botChoice === 'paper')
        ) {
            result = "WIN";
            color = '#0aff0a';
        } else {
            result = "LOSE";
            color = '#FF4757';
        }

        document.getElementById('rps-status').innerHTML = emojiMap[botChoice];
        document.getElementById('rps-status').style.color = color;

        window.terminal.log(`RPS: ${playerChoice} vs ${botChoice} -> ${result}`, 'info');
        window.app.speak(result === "WIN" ? "You won!" : result === "LOSE" ? "I won!" : "Draw.");

        // Reset after delay
        setTimeout(() => {
            if (this.activeGame) this.startRPS();
        }, 2000);
    }
}
