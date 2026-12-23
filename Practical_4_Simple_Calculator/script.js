// Read and validate the two numbers entered by the user.
function getNumbers() {
    const firstValue = document.getElementById("number1").value;
    const secondValue = document.getElementById("number2").value;

    if (firstValue === "" || secondValue === "") {
        showResult("Please enter both numbers.");
        return null;
    }

    return [Number(firstValue), Number(secondValue)];
}

// Display the answer on the webpage using a DOM method.
function showResult(answer) {
    document.getElementById("result").textContent = "Result: " + answer;
}

function addNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;
    showResult(numbers[0] + numbers[1]);
}

function subtractNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;
    showResult(numbers[0] - numbers[1]);
}

function multiplyNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;
    showResult(numbers[0] * numbers[1]);
}

function divideNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;

    // Conditional statement prevents division by zero.
    if (numbers[1] === 0) {
        showResult("Cannot divide by zero.");
    } else {
        showResult(numbers[0] / numbers[1]);
    }
}

// addEventListener() handles each calculator button click.
document.getElementById("addButton").addEventListener("click", addNumbers);
document.getElementById("subtractButton").addEventListener("click", subtractNumbers);
document.getElementById("multiplyButton").addEventListener("click", multiplyNumbers);
document.getElementById("divideButton").addEventListener("click", divideNumbers);
