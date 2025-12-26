// var email = document.getElementById('Email');
// var password = document.getElementById('Password');

// // function validate(){
// //     if (email.value==''||password.value=='') {
// //         alert('Fields cannot be empty')
// //     } 
// //     else if('password.value.length<7'){
// //         alert('minimum 7 characters')
// //     }
// //     else {
// //         alert('Form submitted');
// //     }
// // }

// var error1 = document.getElementById('err1');
// var error2 = document.getElementById('err2');
// let regex = /^([A-Za-z0-9\-#_.]+)@([A_Za-z\-]+).([a-z]{2,3})(.[a-z]{2})?$/
// let regex1 = /^([A-za-z0-9]{8,}+)$/

// function validate() {
//     if (regex.test(email.value)) {
//         error1.innerText = 'Email is valid';
//         error1.style.color = 'green';
        
//         if (regex1.test(password.value)) {
//             error2.innerText = 'password valid';
//             error2.style.color = 'green';
//             return true;
//         } else {
//             error2.innerText = 'minimum 8 characters';
//             error2.style.color = 'red';
//             return false;
//         }
//     } else {
//         error1.innerText = 'Email is invalid';
//         error1.style.color = 'red';
//         return false;
//     }
// }
var er1=document.getElementById('warning')
function show() {
    try {
        alerrt('Hi I am here');
    } catch (error) {
        er1.innerText=error;
    }
    
}
var txt=document.getElementById('inp');
var err3=document.getElementById('warning');
function show() {
try {
    let x=txt.value
    if(isNaN(x)) throw 'Please enter a number';
    if(x<50) throw 'Number must be greater than 50';
} catch (error) {
    err3.innerText=error;
}
finally{
    txt.value=0;
}
}