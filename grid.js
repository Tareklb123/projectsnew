function displayNumber(value) {
    document.getElementById('display').innerText += value;
}

function calculate() {
    let display = document.getElementById('display');
    display.innerText=eval(display.innerText);
}

function deleteit() {
    let deleteit = document.getElementById('display');
    deleteit.innerText="";

}

function clearone() {
    let deleteone = document.getElementById('display').innerText;
    document.getElementById('display').innerText= deleteone.slice(0, -1);
}