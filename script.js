// Initialize Lucide Icons
lucide.createIcons();

// DOM Elements
const passwordDisplay = document.getElementById('passwordDisplay');
const copyBtn = document.getElementById('copyBtn');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const uppercaseCb = document.getElementById('uppercase');
const lowercaseCb = document.getElementById('lowercase');
const numbersCb = document.getElementById('numbers');
const symbolsCb = document.getElementById('symbols');
const generateBtn = document.getElementById('generateBtn');
const strengthMeter = document.getElementById('strengthMeter');
const strengthText = document.getElementById('strengthText');
const toast = document.getElementById('toast');

// Character Sets
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

// Update Slider Value
lengthSlider.addEventListener('input', (e) => {
    lengthValue.textContent = e.target.value;
});

// Generate Password Function
function generatePassword() {
    const length = +lengthSlider.value;
    const hasUpper = uppercaseCb.checked;
    const hasLower = lowercaseCb.checked;
    const hasNumbers = numbersCb.checked;
    const hasSymbols = symbolsCb.checked;

    let allowedChars = '';
    let password = '';

    if (hasUpper) allowedChars += uppercaseChars;
    if (hasLower) allowedChars += lowercaseChars;
    if (hasNumbers) allowedChars += numberChars;
    if (hasSymbols) allowedChars += symbolChars;

    if (allowedChars.length === 0) {
        passwordDisplay.textContent = 'Select an option!';
        passwordDisplay.style.color = 'var(--strength-weak)';
        updateStrength(0);
        return;
    }

    // Ensure at least one character of each selected type is included
    const requiredChars = [];
    if (hasUpper) requiredChars.push(getRandomChar(uppercaseChars));
    if (hasLower) requiredChars.push(getRandomChar(lowercaseChars));
    if (hasNumbers) requiredChars.push(getRandomChar(numberChars));
    if (hasSymbols) requiredChars.push(getRandomChar(symbolChars));

    // Fill the rest of the password
    for (let i = requiredChars.length; i < length; i++) {
        password += getRandomChar(allowedChars);
    }

    // Combine and shuffle
    password = shuffleString(password + requiredChars.join(''));
    
    passwordDisplay.textContent = password;
    passwordDisplay.style.color = 'var(--text-primary)';
    
    // Calculate and update strength
    updateStrength(calculateStrength(length, hasUpper, hasLower, hasNumbers, hasSymbols));
}

// Helper: Get random character from string
function getRandomChar(str) {
    return str[Math.floor(Math.random() * str.length)];
}

// Helper: Shuffle string
function shuffleString(str) {
    let arr = str.split('');
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join('');
}

// Calculate Password Strength
function calculateStrength(length, upper, lower, number, symbol) {
    let strength = 0;
    let typesCount = upper + lower + number + symbol;

    if (length >= 8) strength += 1;
    if (length >= 12) strength += 1;
    if (length >= 16) strength += 1;

    if (typesCount === 2) strength += 1;
    if (typesCount === 3) strength += 2;
    if (typesCount === 4) strength += 3;

    return Math.min(strength, 5); // Max strength 5
}

// Update Strength UI
function updateStrength(strength) {
    let color = 'transparent';
    let width = '0%';
    let text = '';

    if (strength === 0) {
        width = '0%';
        text = '';
    } else if (strength <= 2) {
        color = 'var(--strength-weak)';
        width = '33%';
        text = 'Weak';
    } else if (strength <= 4) {
        color = 'var(--strength-medium)';
        width = '66%';
        text = 'Medium';
    } else {
        color = 'var(--strength-strong)';
        width = '100%';
        text = 'Strong';
    }

    strengthMeter.style.backgroundColor = color;
    strengthMeter.style.width = width;
    strengthText.textContent = text;
    strengthText.style.color = color === 'transparent' ? 'var(--text-secondary)' : color;
    
    // Add glow effect to meter
    if (color !== 'transparent') {
        strengthMeter.style.boxShadow = `0 0 10px ${color}`;
    } else {
        strengthMeter.style.boxShadow = 'none';
    }
}

// Copy to Clipboard Function
async function copyToClipboard() {
    const password = passwordDisplay.textContent;
    if (!password || password === 'Select an option!') return;

    try {
        await navigator.clipboard.writeText(password);
        showToast();
    } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = password;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
        showToast();
    }
}

// Show Toast Notification
function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Event Listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Auto-generate on load
generatePassword();
