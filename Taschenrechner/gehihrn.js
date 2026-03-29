const display = document.getElementById('display');
let history = [];

function appendNumber(num) {
    display.value += num;
    animateButton(event.target);
}

function appendOperator(op) {
    if (display.value && !display.value.endsWith(op) && !display.value.endsWith('+') && !display.value.endsWith('-') && !display.value.endsWith('*') && !display.value.endsWith('/')) {
        display.value += op;
        animateButton(event.target);
    }
}

function clearDisplay() {
    display.value = '';
    animateButton(event.target);
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    animateButton(event.target);
}

function calculate() {
    try {
        const result = eval(display.value);
        history.push(`${display.value} = ${result}`);
        display.value = result;
        animateButton(event.target);
        showNotification(`✓ ${result}`);
    } catch {
        display.value = 'Fehler';
        showNotification('❌ Ungültige Eingabe');
    }
}

function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 100);
}

function showNotification(msg) {
    const notif = document.createElement('div');
    notif.textContent = msg;
    notif.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #51cf66; color: white; padding: 10px 20px; border-radius: 5px; animation: slideIn 0.3s ease;';
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

function toggleHistory() {
    const historyDiv = document.getElementById('history') || createHistoryPanel();
    historyDiv.style.display = historyDiv.style.display === 'none' ? 'block' : 'none';
}

function createHistoryPanel() {
    const panel = document.createElement('div');
    panel.id = 'history';
    panel.style.cssText = 'position: fixed; right: 20px; top: 100px; background: white; padding: 15px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.2); max-height: 300px; overflow-y: auto; display: none; min-width: 250px;';
    panel.innerHTML = '<h3>Verlauf</h3>' + (history.length ? history.map(h => `<div>${h}</div>`).join('') : '<p>Leer</p>');
    document.body.appendChild(panel);
    return panel;
}