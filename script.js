function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

const btn = document.getElementById('convertBtn');
const celsiusInput = document.getElementById('celsius');
const resultPara = document.getElementById('result');

btn.addEventListener('click', () => {
    const celsius = parseFloat(celsiusInput.value);
    if (isNaN(celsius)) {
        resultPara.textContent = "❌ Будь ласка, введіть число!";
        return;
    }
    const fahrenheit = celsiusToFahrenheit(celsius);
    resultPara.textContent = `${celsius}°C = ${fahrenheit.toFixed(1)}°F`;
});