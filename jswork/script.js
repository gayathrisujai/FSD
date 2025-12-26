var nm = document.getElementById('name');
var phn = document.getElementById('number');
var pass = document.getElementById('password');
var error1 = document.getElementById('err1');
var error2 = document.getElementById('err2');
var error3 = document.getElementById('err3');

let regexN = /^[A-Za-z\s]+$/;  
let regexPh = /^[0-9]{10}$/;  
let regexpa = /^[A-Za-z0-9]{8,}$/; 

function validate() {
    let isValid = true;  
   
    if (regexN.test(nm.value)) {
        error1.innerText = 'valid format';
        error1.style.color = 'green';
    } else {
        error1.innerText = 'Invalid format: Enter alphabets alone';
        error1.style.color = 'red';
        isValid = false;  
    }

    
    if (regexPh.test(phn.value)) {
        error2.innerText = 'valid format';
        error2.style.color = 'green';
    } else {
        error2.innerText = 'Invalid format: Enter numbers alone';
        error2.style.color = 'red';
        isValid = false;  
    }


    if (regexpa.test(pass.value)) {
        error3.innerText = 'valid format';
        error3.style.color = 'green';
    } else {
        error3.innerText = 'Invalid format: Enter numbers and alphabets alone';
        error3.style.color = 'red';
        isValid = false;  
    }

    return isValid;  
}
