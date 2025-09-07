const fahrenheit = prompt('Enter Fahrenheit temperature');
const celsius = (fahrenheit - 32) * 5/9;
alert(`${fahrenheit} F = ${celsius.toFixed(1)} C`);