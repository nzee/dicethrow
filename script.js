// State for manual mode
let rolls = [];
let pattern56Found = false;
let pattern66Found = false;
let winningPattern = null;

// DOM elements
const rollBtn = document.getElementById('rollBtn');
const resetBtn = document.getElementById('resetBtn');
const simulateBtn = document.getElementById('simulateBtn');
const trialsInput = document.getElementById('trialsInput');
const currentRollDisplay = document.getElementById('currentRoll');
const totalRollsDisplay = document.getElementById('totalRolls');
const historyDisplay = document.getElementById('historyDisplay');
const manualResult = document.getElementById('manualResult');
const simulationProgress = document.getElementById('simulationProgress');
const simulationResults = document.getElementById('simulationResults');

// Roll a die (returns 1-6)
function rollDie() {
    return Math.floor(Math.random() * 6) + 1;
}

// Check if the last two rolls match a specific pattern
function checkPattern(rollsArray, pattern) {
    if (rollsArray.length < 2) return false;
    return rollsArray[rollsArray.length - 2] === pattern[0] && 
           rollsArray[rollsArray.length - 1] === pattern[1];
}

// Update the roll history display
function updateHistoryDisplay() {
    if (rolls.length === 0) {
        historyDisplay.textContent = 'Start rolling to see history...';
        return;
    }

    historyDisplay.innerHTML = '';
    rolls.forEach((roll, index) => {
        const span = document.createElement('span');
        span.className = 'roll-item';
        span.textContent = roll;
        
        // Highlight the last two rolls if they form the winning pattern
        if (winningPattern && index >= rolls.length - 2) {
            span.classList.add('highlight');
        }
        
        historyDisplay.appendChild(span);
    });
    
    // Auto-scroll to the end
    historyDisplay.scrollTop = historyDisplay.scrollHeight;
}

// Handle manual roll
function handleRoll() {
    if (winningPattern) {
        return; // Game already finished
    }

    const roll = rollDie();
    rolls.push(roll);
    
    // Update displays
    currentRollDisplay.textContent = roll;
    totalRollsDisplay.textContent = rolls.length;
    updateHistoryDisplay();
    
    // Check for patterns
    if (!pattern56Found && checkPattern(rolls, [5, 6])) {
        pattern56Found = true;
        if (!pattern66Found) {
            winningPattern = '5-6';
            showManualResult();
        }
    }
    
    if (!pattern66Found && checkPattern(rolls, [6, 6])) {
        pattern66Found = true;
        if (!pattern56Found) {
            winningPattern = '6-6';
            showManualResult();
        }
    }
    
    // Check if both patterns appeared on the same roll (unlikely but possible)
    if (pattern56Found && pattern66Found && !winningPattern) {
        // Determine which one appeared first by checking earlier in the sequence
        for (let i = 1; i < rolls.length; i++) {
            const check56 = rolls[i-1] === 5 && rolls[i] === 6;
            const check66 = rolls[i-1] === 6 && rolls[i] === 6;
            
            if (check56 && !check66) {
                winningPattern = '5-6';
                break;
            } else if (check66 && !check56) {
                winningPattern = '6-6';
                break;
            } else if (check56 && check66) {
                // Both appeared at same position (e.g., roll sequence ends in 5,6,6)
                // The 5-6 appears first
                winningPattern = '5-6';
                break;
            }
        }
        showManualResult();
    }
}

// Show the result of manual mode
function showManualResult() {
    rollBtn.disabled = true;
    updateHistoryDisplay(); // Update to show highlighting
    
    let resultText = `🎉 Pattern "${winningPattern}" appeared first after ${rolls.length} rolls!`;
    
    if (pattern56Found && pattern66Found) {
        resultText += ` (Both patterns found, but ${winningPattern} came first)`;
    }
    
    manualResult.textContent = resultText;
    manualResult.classList.remove('hidden');
}

// Reset manual mode
function handleReset() {
    rolls = [];
    pattern56Found = false;
    pattern66Found = false;
    winningPattern = null;
    
    currentRollDisplay.textContent = '-';
    totalRollsDisplay.textContent = '0';
    historyDisplay.textContent = 'Start rolling to see history...';
    manualResult.classList.add('hidden');
    rollBtn.disabled = false;
}

// Run a single trial for a specific pattern
function runSingleTrial(targetPattern) {
    const trialRolls = [];
    
    while (true) {
        const roll = rollDie();
        trialRolls.push(roll);
        
        if (checkPattern(trialRolls, targetPattern)) {
            return trialRolls.length;
        }
        
        // Safety limit to prevent infinite loops (very unlikely to need this)
        if (trialRolls.length > 10000) {
            return trialRolls.length;
        }
    }
}

// Run simulation
async function handleSimulation() {
    const trials = parseInt(trialsInput.value);
    
    if (isNaN(trials) || trials < 10 || trials > 10000) {
        alert('Please enter a number of trials between 10 and 10,000');
        return;
    }
    
    // Disable button and show progress
    simulateBtn.disabled = true;
    simulationProgress.classList.remove('hidden');
    simulationResults.classList.add('hidden');
    
    // Use setTimeout to allow UI to update
    setTimeout(() => {
        // Run trials for 5-6 pattern
        const results56 = [];
        for (let i = 0; i < trials; i++) {
            results56.push(runSingleTrial([5, 6]));
        }
        
        // Run trials for 6-6 pattern
        const results66 = [];
        for (let i = 0; i < trials; i++) {
            results66.push(runSingleTrial([6, 6]));
        }
        
        // Calculate statistics
        const avg56 = (results56.reduce((a, b) => a + b, 0) / trials).toFixed(2);
        const min56 = Math.min(...results56);
        const max56 = Math.max(...results56);
        
        const avg66 = (results66.reduce((a, b) => a + b, 0) / trials).toFixed(2);
        const min66 = Math.min(...results66);
        const max66 = Math.max(...results66);
        
        // Display results
        document.getElementById('avg56').textContent = avg56;
        document.getElementById('min56').textContent = min56;
        document.getElementById('max56').textContent = max56;
        
        document.getElementById('avg66').textContent = avg66;
        document.getElementById('min66').textContent = min66;
        document.getElementById('max66').textContent = max66;
        
        // Comparison text
        const difference = Math.abs(avg66 - avg56).toFixed(2);
        const faster = avg56 < avg66 ? '5-6' : '6-6';
        const slower = avg56 < avg66 ? '6-6' : '5-6';
        
        document.getElementById('comparisonText').innerHTML = 
            `Based on ${trials.toLocaleString()} trials:<br>` +
            `Pattern "<strong>${faster}</strong>" appears about <strong>${difference}</strong> rolls faster on average than "<strong>${slower}</strong>"`;
        
        // Hide progress, show results
        simulationProgress.classList.add('hidden');
        simulationResults.classList.remove('hidden');
        simulateBtn.disabled = false;
    }, 100);
}

// Event listeners
rollBtn.addEventListener('click', handleRoll);
resetBtn.addEventListener('click', handleReset);
simulateBtn.addEventListener('click', handleSimulation);

// Allow Enter key to trigger simulation
trialsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSimulation();
    }
});

