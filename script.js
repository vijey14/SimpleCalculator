function calculate(operator){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let result;

    switch(operator){
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if(num2 !== 0){
                result = num1 / num2;
            } else {
                result = "Error: Division by zero";
            }
            break;
    }
    result.toFixed(2);
    document.getElementById("result").textContent = "Result: " + (result);
}