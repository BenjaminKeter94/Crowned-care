// Tab Switching Logic
document.addEventListener('DOMContentLoaded', () => {
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.tab-content');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and sections
            navBtns.forEach(b => b.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding section
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(`${tabId}-section`).classList.add('active');
        });
    });

    // Chat Logic (Basic placeholder)
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');

    sendBtn.addEventListener('click', () => {
        const text = userInput.value.trim();
        if (text) {
            // Add user message
            const userMsg = document.createElement('div');
            userMsg.className = 'message user';
            userMsg.innerHTML = `<p>${text}</p>`;
            chatMessages.appendChild(userMsg);
            
            userInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Simulate bot response
            setTimeout(() => {
                const botMsg = document.createElement('div');
                botMsg.className = 'message system';
                botMsg.innerHTML = `<p>Thank you for your question about "${text}". As an AI demo, I can't browse real-time medical data yet, but I'm ready to be connected to a backend!</p>`;
                chatMessages.appendChild(botMsg);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
        }
    });

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });
});

// Calculator Logic

function calculateBMI() {
    const heightCm = parseFloat(document.getElementById('height').value);
    const weightKg = parseFloat(document.getElementById('weight').value);
    const resultDiv = document.getElementById('bmi-result');

    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
        resultDiv.innerHTML = '<span style="color: red;">Please enter valid height and weight.</span>';
        return;
    }

    const heightM = heightCm / 100;
    const bmi = (weightKg / (heightM * heightM)).toFixed(1);

    let category = '';
    let color = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#17a2b8';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = '#28a745';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = '#ffc107';
    } else {
        category = 'Obese';
        color = '#dc3545';
    }

    resultDiv.innerHTML = `
        <div>BMI: <span class="result-value">${bmi}</span></div>
        <div style="color: ${color}; font-weight: 500; margin-top: 5px;">${category}</div>
    `;
}

function calculateCrCl() {
    const age = parseFloat(document.getElementById('cr-age').value);
    const weight = parseFloat(document.getElementById('cr-weight').value);
    const scr = parseFloat(document.getElementById('cr-scr').value);
    const resultDiv = document.getElementById('crcl-result');
    const isFemale = document.querySelector('input[name="sex"]:checked').value === 'female';

    if (!age || !weight || !scr || age <= 0 || weight <= 0 || scr <= 0) {
        resultDiv.innerHTML = '<span style="color: red;">Please enter valid values.</span>';
        return;
    }

    // Cockcroft-Gault Equation
    // ((140 - Age) * Weight) / (72 * SCr)   (* 0.85 for female)
    
    let crcl = ((140 - age) * weight) / (72 * scr);

    if (isFemale) {
        crcl *= 0.85;
    }

    resultDiv.innerHTML = `
        <div>CrCl: <span class="result-value">${crcl.toFixed(1)}</span> mL/min</div>
        <div class="subtitle" style="margin-top: 5px; margin-bottom: 0;">Cockcroft-Gault Estimate</div>
    `;
}
