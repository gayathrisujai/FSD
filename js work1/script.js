var nm = document.getElementById('name');
var phn = document.getElementById('number');
var pass = document.getElementById('password');
var error1 = document.getElementById('err1');
var error2 = document.getElementById('err2');
var error3 = document.getElementById('err3');

let regexN = /^[A-Za-z\s]+$/;  // Correct regex for name validation
let regexPh = /^[0-9]{10,}$/;  // Correct regex for phone number validation
let regexpa = /^[A-Za-z0-9]{8,}$/; // Correct regex for password validation

function validate() {
    let isValid = true;  // This variable will track the overall form validity

    // Name validation
   
    if (regexN.test(nm.value)) {
        error1.innerText = 'valid';
        error1.style.color = 'green';
    } else {
        error1.innerText = 'invalid';
        error1.style.color = 'red';
        isValid = false;  // Mark form as invalid
    }

    // Phone number validation
    
    if (regexPh.test(phn.value)) {
        error2.innerText = 'phn is valid';
        error2.style.color = 'green';
    } else {
        error2.innerText = 'phn is invalid';
        error2.style.color = 'red';
        isValid = false;  // Mark form as invalid
    }

    // Password validation

    if (regexpa.test(pass.value)) {
        error3.innerText = 'password is valid';
        error3.style.color = 'green';
    } else {
        error3.innerText = 'password is invalid';
        error3.style.color = 'red';
        isValid = false;  // Mark form as invalid
    }

    return isValid;  // Only return false if any validation failed
}