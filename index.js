let submitbtn = document.getElementById("mysubmit");
let inputValue = document.getElementById("myinput");
let convertToFahrenheit = document.getElementById("ToFahrenheit");
let convertToCelsius = document.getElementById("toCelsius");
let message = document.getElementById("myp");



function Convert(){
    let tempValue = Number(inputValue.value);
    console.log("clicked");

    if (convertToFahrenheit.checked){
        console.log("checked to f");
        tempValue = (tempValue * (9/5)) + 32;
        tempValue = tempValue.toFixed(2);
        message.textContent = `your temperature in Fahrenheit is ${tempValue}°F.`;
    }
    else if (convertToCelsius.checked){
        console.log("checked to c")
        tempValue = (tempValue - 32) * (5/9);
        tempValue = tempValue.toFixed(2);
        message.textContent = `your temperature in Celsius is ${tempValue}°C.`;
    }
    else{
        console.log("nothing checked")
        message.textContent = "Please Select an option to convert your given temperature.";
    }
}