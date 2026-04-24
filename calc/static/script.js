let display = document.getElementById('display');
let history = document.getElementById('history');

function appendNumber(num) {
    display.value += num;
}

function appendOperator(op) {
    if (display.value === '') return;
    display.value += ' ' + op + ' ';
}

function appendFunction(func) {
    if (func === 'sqrt') {
        display.value += 'sqrt(';
    } else if (func === 'pow') {
        display.value += '^';
    } else {
        display.value += func;
    }
}

function clearDisplay() {
    display.value = '';
    history.textContent = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function toggleSign() {
    if (display.value === '') return;
    if (display.value.startsWith('-')) {
        display.value = display.value.slice(1);
    } else {
        display.value = '-' + display.value;
    }
}

async function calculate() {
    const expression = display.value.trim();
    
    if (expression === '') return;
    
    try {
        history.textContent = 'Calculating...';
        
        const response = await fetch('/api/calc', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ expression: expression })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            // Format the result
            let result = data.result;
            if (typeof result === 'number') {
                // Round to avoid floating point precision issues
                result = Math.round(result * 100000000) / 100000000;
            }
            
            history.textContent = `${expression} = ${result}`;
            display.value = result;
        } else {
            history.textContent = `Error: ${data.error}`;
        }
    } catch (error) {
        history.textContent = `Error: ${error.message}`;
    }
}

// Allow Enter key to calculate
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculate();
    } else if (event.key === 'Backspace') {
        deleteLast();
    } else if (event.key === 'Escape') {
        clearDisplay();
    }
});