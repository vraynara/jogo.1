// Variáveis de Estado do Jogo
let gameState = {
    coins: 0,
    cpc: 1, // Moedas por clique
    cps: 0, // Moedas por segundo
    costs: {
        clicker: 10,
        auto1: 50,
        auto5: 150
    }
};

// Referências do DOM
const coinDisplay = document.getElementById('coin-count');
const cpcDisplay = document.getElementById('cpc-count');
const cpsDisplay = document.getElementById('cps-count');

// Carregar progresso ao iniciar
function loadGame() {
    const savedData = localStorage.getItem('clickerSave');
    if (savedData) {
        gameState = JSON.parse(savedData);
        updateDisplay();
    }
}

// Salvar progresso
function saveGame() {
    localStorage.setItem('clickerSave', JSON.stringify(gameState));
}

// Atualiza todos os textos da tela
function updateDisplay() {
    coinDisplay.innerText = Math.floor(gameState.coins);
    cpcDisplay.innerText = gameState.cpc;
    cpsDisplay.innerText = gameState.cps;
    
    document.getElementById('cost-clicker').innerText = Math.floor(gameState.costs.clicker);
    document.getElementById('cost-auto1').innerText = Math.floor(gameState.costs.auto1);
    document.getElementById('cost-auto5').innerText = Math.floor(gameState.costs.auto5);

    // Desabilitar botões se não houver dinheiro suficiente
    document.getElementById('buy-clicker').disabled = gameState.coins < gameState.costs.clicker;
    document.getElementById('buy-auto1').disabled = gameState.coins < gameState.costs.auto1;
    document.getElementById('buy-auto5').disabled = gameState.coins < gameState.costs.auto5;
}

// Lógica de Clique Manual
document.getElementById('click-btn').addEventListener('click', () => {
    gameState.coins += gameState.cpc;
    updateDisplay();
});

// Lógica de Compra de Upgrades
function setupUpgrade(id, costKey, cpcAdd, cpsAdd) {
    document.getElementById(id).addEventListener('click', () => {
        if (gameState.coins >= gameState.costs[costKey]) {
            gameState.coins -= gameState.costs[costKey];
            gameState.cpc += cpcAdd;
            gameState.cps += cpsAdd;
            
            // Aumento progressivo de custo (1.5x por compra)
            gameState.costs[costKey] *= 1.5;
            
            updateDisplay();
            saveGame();
        }
    });
}

// Inicializar Upgrades
setupUpgrade('buy-clicker', 'clicker', 1, 0);
setupUpgrade('buy-auto1', 'auto1', 0, 1);
setupUpgrade('buy-auto5', 'auto5', 0, 5);

// Loop de Ganho Automático (Roda a cada 1 segundo)
setInterval(() => {
    if (gameState.cps > 0) {
        gameState.coins += gameState.cps;
        updateDisplay();
        saveGame(); // Opcional: salvar a cada segundo
    }
}, 1000);

// Botão Reset
document.getElementById('reset-btn').addEventListener('click', () => {
    if(confirm("Deseja mesmo resetar todo seu progresso?")) {
        localStorage.removeItem('clickerSave');
        location.reload();
    }
});

// Início do Jogo
loadGame();
updateDisplay();
