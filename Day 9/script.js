console.log('Welcome');
// Variable Declaration
// var a=9;
// console.log(a);
let b=22;
console.log(b);
{
    var a=90;
    let b=80;
    console.log(b);
}
console.log(b);
console.log(typeof(b))

// Datatypes
let firstName='Miya'
console.log(typeof(firstName))
let c=true;
console.log(typeof(c))
let unKnown;
console.log(typeof(unKnown))
let d=null;
console.log(typeof(null))
let arr=[23,34,55,'krishna'];
arr.push(80);
arr.pop();
console.log(arr)
// javascript Objects
let person={
    fName:'Maya',
    age:20,
    gender:'Female'
}
console.log(person.fName)
// Second Object
let car= new Object();
car.model='i10';
car.color='grey';
car.company='Hyundai';
console.log(car)
// Array of objects
let arr_obj=[{fName:'Kiara',age:22},{fName:'Meera',age:21}]
console.log(arr_obj[1].fName)
// assignment operators
let h=7;
h+=3;
console.log(h);
// increment operator
let t=12;
// let t1=t++;
console.log(t);
// comparison operator
let s='90';
if (t==s) {
    console.log('Yes it is');
} else if(t>s) {
    console.log('t is greater than s');
}
else{
    console.log('t is less than s')
}
// logical operators
// precedence
// functions
function add_s(s,t) {
    var result=s+t;
    // console.log('The result is '+result);
    return result;
}
var sum=add_s(22,30);
console.log('The result is '+sum);

function sub(m,n) {
    var result=m-n
    console.log('The result is '+result)
}
sub(50,30)
// Loops
// for loop
for (let i = 1; i <11; i++) {
    console.log(i);
}
// for-in loop
for (const key in car) {
    console.log(car[key])
}
// for-of loop
for (const item of arr) {
    console.log(item)
}
// while loop
let i=0
// while (i<10) {
//     console.log(i+1);
//     i++;
// }
// do while loop

do {
    console.log(i+1);
    i++
} while (i<10);