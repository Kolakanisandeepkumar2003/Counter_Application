let stopLightElement = document.getElementById("stopLight");
let readyLightElement = document.getElementById("readyLight");
let goLightElement  = document.getElementById("goLight");

let stopLightButtonElement = document.getElementById("stopButton");
let readyLightButtonElement = document.getElementById("readyButton");
let goLightButtonElement  = document.getElementById("goButton");

function turnOnRed() {
    stopLightElement.style.backgroundColor = "#cf1124";
    stopLightButtonElement.style.backgroundColor = "#cf1124";

    goLightButtonElement.style.backgroundColor = "#4b5069"
    goLightElement.style.backgroundColor = "#4b5069"

    readyLightElement.style.backgroundColor = "#4b5069";
    readyLightButtonElement.style.backgroundColor = "#4b5069";
}
function turnOnGreen(){

    stopLightElement.style.backgroundColor = "#4b5069";
    stopLightButtonElement.style.backgroundColor = "#4b5069";

    goLightButtonElement.style.backgroundColor = "#199473"
    goLightElement.style.backgroundColor = "#199473"

    readyLightElement.style.backgroundColor = "#4b5069";
    readyLightButtonElement.style.backgroundColor = "#4b5069";
}

function turnOnYellow(){

    stopLightElement.style.backgroundColor ="#4b5069" ;
    stopLightButtonElement.style.backgroundColor ="#4b5069" ;

    goLightButtonElement.style.backgroundColor = "#4b5069"
    goLightElement.style.backgroundColor = "#4b5069"

    readyLightElement.style.backgroundColor = "#f7c948";
    readyLightButtonElement.style.backgroundColor = "#f7c948";
}