document.addEventListener('DOMContentLoaded', () => {
    const analyzeBtn = document.getElementById('analyze-btn');
    const clearBtn = document.getElementById('clear-btn');
    const emailInput = document.getElementById('email-input');
    const resultCard = document.getElementById('result-card');
    const resultLabel = document.getElementById('result-label');
    const confidenceText = document.getElementById('confidence-text');
    const confidenceBar = document.getElementById('confidence-bar');
    const statusIcon = document.getElementById('status-icon');
    const resultMessage = document.getElementById('result-message');

    const API_URL = 'http://127.0.0.1:5000/predict';

    analyzeBtn.addEventListener('click', async () => {
        const text = emailInput.value.trim();
        if (!text) {
            alert('Please enter some text to analyze.');
            return;
        }

        // UI State: Loading
        analyzeBtn.classList.add('loading');
        analyzeBtn.disabled = true;
        resultCard.classList.add('hidden');

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: text }),
            });

            if (!response.ok) throw new Error('Prediction failed');

            const data = await response.json();
            
            // UI State: Success
            updateResult(data);
        } catch (error) {
            console.error('Error:', error);
            alert('Error connecting to the backend. Make sure the Flask server is running.');
        } finally {
            analyzeBtn.classList.remove('loading');
            analyzeBtn.disabled = false;
        }
    });

    clearBtn.addEventListener('click', () => {
        emailInput.value = '';
        resultCard.classList.add('hidden');
    });

    function updateResult(data) {
        const isSpam = data.prediction === 'spam';
        const confidence = (data.confidence * 100).toFixed(1);

        resultCard.classList.remove('hidden');
        resultCard.className = 'result-card ' + (isSpam ? 'spam' : 'ham');
        
        resultLabel.textContent = isSpam ? 'Spam Detected' : 'Legitimate (Ham)';
        statusIcon.textContent = isSpam ? '🚫' : '✅';
        statusIcon.className = 'status-icon ' + (isSpam ? 'spam' : 'ham');
        
        confidenceText.textContent = `Confidence: ${confidence}%`;
        
        // Truncate message for display if too long
        const displayMsg = data.message.length > 150 ? data.message.substring(0, 150) + '...' : data.message;
        resultMessage.textContent = `Analyzed: "${displayMsg}"`;

        // Animate bar
        setTimeout(() => {
            confidenceBar.style.width = `${confidence}%`;
        }, 100);
    }
});
