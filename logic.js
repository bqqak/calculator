
function getValues() {
    let values = [];
    const selectValues = document.getElementsByClassName('values');
    for(let i = 0; i < selectValues.length; i++) {
        values.push(+selectValues[i].value);
    }
    const selectOperation = document.getElementById('operation');
    let flag = true;
    let result;
    if(selectOperation.value === '+') {
        result = values[0] + values[1];
    } else if(selectOperation.value === '-') {
        result = values[0] - values[1];
    } else if(selectOperation.value === '*') {
        result = values[0] * values[1];
    } else if(selectOperation.value === '/') {
        result = values[0] / values[1];
    } else {
        flag = false;
        alert("It's not supported operation");
    }
    if(flag) {
        const pathIfExists = document.getElementById('resultElements');
        if(pathIfExists) {
            pathIfExists.innerText = "The result is: " + result;

        } else {
            const resultElement = document.createElement("h1");
            resultElement.id = "resultElements";
            resultElement.innerText = "The result is: " + result;
            document.body.appendChild(resultElement);

        }
    }

}


