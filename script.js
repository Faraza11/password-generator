/* ---------------------- SELECTORS ---------------------- */
const passwordEl = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const lengthSlider = document.getElementById("length");
const lenVal = document.getElementById("lenVal");
const generateBtn = document.getElementById("generate");

const bars = [
  document.getElementById("bar1"),
  document.getElementById("bar2"),
  document.getElementById("bar3"),
  document.getElementById("bar4")
];

const upper = document.getElementById("upper");
const lower = document.getElementById("lower");
const number = document.getElementById("number");
const symbol = document.getElementById("symbol");

/* ---------------------- PASSWORD CHARS ---------------------- */
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-={}[]<>?/";

/* ---------------------- GENERATE PASSWORD ---------------------- */
function generatePassword() {
  let length = lengthSlider.value;
  let chars = "";

  if (upper.checked) chars += UPPERCASE;
  if (lower.checked) chars += LOWERCASE;
  if (number.checked) chars += NUMBERS;
  if (symbol.checked) chars += SYMBOLS;

  if (chars.length === 0) return "Select Options!";

  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  updateStrength(password);
  return password;
}

/* ---------------------- UPDATE STRENGTH ---------------------- */
function updateStrength(pwd) {
  let score = 0;
  if (pwd.length > 8) score++;
  if (pwd.length > 12) score++;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd)) score++;

  bars.forEach((bar, i) => {
    if (i < score) bar.style.background = "#00e1ff";
    else bar.style.background = "rgba(255,255,255,0.2)";
  });
}

/* ---------------------- COPY ---------------------- */
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(passwordEl.textContent);
  copyBtn.textContent = "✔";
  setTimeout(() => copyBtn.textContent = "📋", 900);
});

/* ---------------------- SLIDER UPDATE ---------------------- */
lengthSlider.addEventListener("input", () => {
  lenVal.textContent = lengthSlider.value;
});

/* ---------------------- GENERATE BUTTON ---------------------- */
generateBtn.addEventListener("click", () => {
  passwordEl.textContent = generatePassword();
});
