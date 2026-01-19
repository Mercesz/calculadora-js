const previousOperationText = document.querySelector('#previous-operation');
const currentOperationsText = document.querySelector('#current-operation');
const buttons = document.querySelectorAll('#buttons-container button');

class Calculator {
    constructor(previousOperationText, currentOperationsText) {
        this.previousOperationText = previousOperationText;
        this.currentOperationsText = currentOperationsText;
        this.currentOperation = "";
    }

    // Add digit to calculator screen
    addDigit(digit) {
        //Check if current operation alredy has a dot
        if (digit === "." && currentOperationsText.innerText.includes(".")) {
            return;
        }

        this.currentOperation = digit;

        this.updateScreen();
    }

    // Process all calcultaor operations
    processOperation(operation) {
        // Check if current is empty
        if (this.currentOperationsText.innerText === "" && operation !== "C") {
            // Change operation
            if (this.previousOperationText.innerText !== "") {
                this.changeOperation(operation);
            }
            return;
        }

        //GET current and previous value
        let operationValue
        const previous = +this.previousOperationText.innerText.split(" ")[0];
        const current = +this.currentOperationsText.innerText;

        switch (operation) {
            case "+":
                operationValue = previous + current
                this.updateScreen(operationValue, operation, current, previous);
                break;
            case "-":
                operationValue = previous - current
                this.updateScreen(operationValue, operation, current, previous);
                break;
            case "÷":
                operationValue = previous / current
                this.updateScreen(operationValue, operation, current, previous);
                break;
            case "X":
                operationValue = previous * current
                this.updateScreen(operationValue, operation, current, previous);
                break;
            case "DEL":
                this.processDelOperator();
                break;
            case "CE":
                this.processClearCurrentOperation();
                break;
            case "C":
                this.processClearAllOperation();
                break;
            case "=":
                this.processEqualOperation();
                break;
            default:
                return;
        }
    }

    //Change values of the calculator screen
    updateScreen(
        operationValue = null,
        operation = null,
        current = null,
        previous = null) {

        if (operationValue === null) {
            this.currentOperationsText.innerText += this.currentOperation;
        } else {
            // Chekc if value is zero, if it is just add current value
            if (previous === 0) {
                operationValue = current;
            }

            // Add current value to preivous
            this.previousOperationText.innerText = `${operationValue} ${operation}`;
            this.currentOperationsText.innerText = "";
        }
    }

    // Change math operation
    changeOperation(operation) {
        const mathOperation = ["X", "÷", "+", "-"]

        if (!mathOperation.includes(operation)) {
            return;
        }

        this.previousOperationText.innerText =
            this.previousOperationText.innerText.slice(0, -1) + operation;

    }

    // Delete the last digit
    processDelOperator() {
        this.currentOperationsText.innerText =
            this.currentOperationsText.innerText.slice(0, -1);
    }

    //Clear current operation
    processClearCurrentOperation() {
        this.currentOperationsText.innerText = "";
    }

    //Clear all operation
    processClearAllOperation() {
        this.currentOperationsText.innerText = "";
        this.previousOperationText.innerText = "";
    }

    // Process an operation
    processEqualOperation() {
        const operation = previousOperationText.innerHTML.split(" ")[1];

        this.processOperation(operation);
    }

}

const calc = new Calculator(previousOperationText, currentOperationsText);

buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const value = e.target.innerText;

        if (+value >= 0 || value === ".") {
            calc.addDigit(value);
        } else {
            calc.processOperation(value);
        }

    });
});