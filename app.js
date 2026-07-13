// Hardcoded Credentials
const VALID_ID = "GDFCSVSF19";
const VALID_PASS = "ADITYA VERMA";

// Hardcoded Presentation Details
const PARTNER_NAME = "AQSA";
const PROMISE_MESSAGE = "I promise to always be by your side, forever and always.";

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const presentationScreen = document.getElementById('presentation-screen');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');

// Helper to switch screens
function showScreen(screenElement) {
    document.querySelectorAll('.screen').forEach(s => {
        if (s !== screenElement) {
            s.classList.remove('active');
            setTimeout(() => {
                if (!s.classList.contains('active')) {
                    s.classList.add('hidden');
                }
            }, 800); // Wait for fade out
        }
    });
    
    screenElement.classList.remove('hidden');
    // small delay to allow display block to apply before opacity transition
    setTimeout(() => {
        screenElement.classList.add('active');
    }, 50);
}

// --- Login Flow ---
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    
    const pairId = document.getElementById('pair-id').value;
    const pass = document.getElementById('passphrase').value;
    
    const submitBtn = loginForm.querySelector('button');
    submitBtn.textContent = "Checking...";
    submitBtn.disabled = true;

    // Simulate slight network delay for effect
    setTimeout(() => {
        if (pairId === VALID_ID && pass === VALID_PASS) {
            showPresentation(PARTNER_NAME, PROMISE_MESSAGE);
        } else {
            loginError.textContent = "Incorrect ID or Passphrase";
            loginError.classList.remove('hidden');
        }
        submitBtn.textContent = "Unlock";
        submitBtn.disabled = false;
    }, 800);
});

// --- Presentation Flow ---
function showPresentation(name, promise) {
    document.getElementById('display-name').textContent = name;
    document.getElementById('display-promise').textContent = `"${promise}"`;
    showScreen(presentationScreen);
}
