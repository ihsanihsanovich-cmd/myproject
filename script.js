class Calculator {
    constructor() {
        this.displayValue = '0';
        this.previousValue = null;
        this.operation = null;
        this.waitingForOperand = false;
        this.display = document.getElementById('display');
        this.initEventListeners();
        this.updateDisplay();
    }

    initEventListeners() {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const target = e.currentTarget;
                
                if (target.dataset.number !== undefined) {
                    this.inputNumber(target.dataset.number);
                } else if (target.dataset.action) {
                    this.performAction(target.dataset.action, target);
                }
            });
        });
    }

    inputNumber(num) {
        if (this.waitingForOperand) {
            this.displayValue = String(num);
            this.waitingForOperand = false;
        } else {
            this.displayValue = this.displayValue === '0' ? String(num) : this.displayValue + num;
        }
        this.updateDisplay();
    }

    performAction(action, button) {
        const operations = ['add', 'subtract', 'multiply', 'divide'];
        
        if (action === 'clear') {
            this.clear();
        } else if (action === 'decimal') {
            this.inputDecimal();
        } else if (action === 'toggle-sign') {
            this.toggleSign();
        } else if (action === 'percent') {
            this.percent();
        } else if (operations.includes(action)) {
            this.handleOperation(action, button);
        } else if (action === 'equals') {
            this.equals();
        }
    }

    clear() {
        this.displayValue = '0';
        this.previousValue = null;
        this.operation = null;
        this.waitingForOperand = false;
        this.clearActiveOperation();
        this.updateDisplay();
    }

    inputDecimal() {
        if (this.waitingForOperand) {
            this.displayValue = '0.';
            this.waitingForOperand = false;
        } else if (this.displayValue.indexOf('.') === -1) {
            this.displayValue += '.';
        }
        this.updateDisplay();
    }

    toggleSign() {
        const value = parseFloat(this.displayValue);
        if (value !== 0) {
            this.displayValue = String(value * -1);
            this.updateDisplay();
        }
    }

    percent() {
        const value = parseFloat(this.displayValue);
        this.displayValue = String(value / 100);
        this.updateDisplay();
    }

    handleOperation(nextOperation, button) {
        const inputValue = parseFloat(this.displayValue);

        if (this.previousValue === null) {
            this.previousValue = inputValue;
        } else if (this.operation) {
            const result = this.calculate(this.previousValue, inputValue, this.operation);
            
            if (result === null) {
                this.clear();
                this.displayValue = 'Ошибка';
                this.updateDisplay();
                return;
            }
            
            this.displayValue = String(result);
            this.previousValue = result;
            this.updateDisplay();
        }

        this.waitingForOperand = true;
        this.operation = nextOperation;
        this.setActiveOperation(button);
    }

    equals() {
        const inputValue = parseFloat(this.displayValue);

        if (this.previousValue !== null && this.operation) {
            const result = this.calculate(this.previousValue, inputValue, this.operation);
            
            if (result === null) {
                this.clear();
                this.displayValue = 'Ошибка';
                this.updateDisplay();
                return;
            }
            
            this.displayValue = String(result);
            this.previousValue = null;
            this.operation = null;
            this.waitingForOperand = true;
            this.clearActiveOperation();
            this.updateDisplay();
        }
    }

    calculate(firstOperand, secondOperand, operation) {
        let result;
        
        switch (operation) {
            case 'add':
                result = firstOperand + secondOperand;
                break;
            case 'subtract':
                result = firstOperand - secondOperand;
                break;
            case 'multiply':
                result = firstOperand * secondOperand;
                break;
            case 'divide':
                if (secondOperand === 0) {
                    return null;
                }
                result = firstOperand / secondOperand;
                break;
            default:
                return secondOperand;
        }

        return Math.round(result * 100000000) / 100000000;
    }

    setActiveOperation(button) {
        this.clearActiveOperation();
        if (button) {
            button.classList.add('active');
        }
    }

    clearActiveOperation() {
        const activeButtons = document.querySelectorAll('.btn-orange.active');
        activeButtons.forEach(btn => btn.classList.remove('active'));
    }

    updateDisplay() {
        let displayText = this.displayValue;
        
        if (displayText.length > 9) {
            const num = parseFloat(displayText);
            if (!isNaN(num)) {
                if (Math.abs(num) >= 1e9 || (Math.abs(num) < 1e-6 && num !== 0)) {
                    displayText = num.toExponential(5);
                } else {
                    displayText = displayText.substring(0, 9);
                }
            }
        }
        
        this.display.textContent = displayText;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
