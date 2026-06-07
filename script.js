function celsiusToFahrenheit(c) { return (c * 9/5) + 32; }
function fahrenheitToCelsius(f) { return (f - 32) * 5/9; }

// Перша пара
const celsiusInput = document.getElementById('celsius');
const toFahrBtn = document.getElementById('toFahrenheit');
const resultCtoF = document.getElementById('resultCtoF');

toFahrBtn.addEventListener('click', () => {
    let val = parseFloat(celsiusInput.value);
    if (isNaN(val)) resultCtoF.textContent = "❌ Введіть число";
    else resultCtoF.textContent = `${val}°C = ${celsiusToFahrenheit(val).toFixed(1)}°F`;
});

// Друга пара
const fahrInput = document.getElementById('fahrenheit');
const toCelsBtn = document.getElementById('toCelsius');
const resultFtoC = document.getElementById('resultFtoC');

toCelsBtn.addEventListener('click', () => {
    let val = parseFloat(fahrInput.value);
    if (isNaN(val)) resultFtoC.textContent = "❌ Введіть число";
    else resultFtoC.textContent = `${val}°F = ${fahrenheitToCelsius(val).toFixed(1)}°C`;
});