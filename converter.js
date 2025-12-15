function convertTemp() {
  const input = document.getElementById("inputTemp").value;
  const unit = document.getElementById("unitSelect").value;
  const resultBox = document.getElementById("result");

  if (input === "" || isNaN(input)) {
    resultBox.textContent = "Please enter a valid number.";
    return;
  }

  const temp = parseFloat(input);
  let result = "";

  if (unit === "celsius") {
    result = `Fahrenheit: ${(temp * 9/5 + 32).toFixed(2)} °F | Kelvin: ${(temp + 273.15).toFixed(2)} K`;
  } else if (unit === "fahrenheit") {
    result = `Celsius: ${((temp - 32) * 5/9).toFixed(2)} °C | Kelvin: ${(((temp - 32) * 5/9) + 273.15).toFixed(2)} K`;
  } else if (unit === "kelvin") {
    result = `Celsius: ${(temp - 273.15).toFixed(2)} °C | Fahrenheit: ${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F`;
  }

  resultBox.textContent = result;
}