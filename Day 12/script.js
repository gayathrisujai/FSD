// function ajaxreq() {
//     var xhttp=new XMLHttpRequest();//create XHR object
//     xhttp.onreadystatechange=function () {
//         if(this.readyState==4 && this.status==200){
//             document.getElementById('dataset').innerHTML=this.responseText
//         }
//     }
//     xhttp.open("GET","data.json",true);
//     xhttp.send();
// }

// "use strict"
// a=10;
// console.log(a)
// delete a;

// ECMAScript 5
var str = '  This is a string  ';
console.log(str.length)
console.log(str.indexOf("string"));
console.log(str.replace('string', 'sentence'));
console.log(str.split(' '));
console.log(str.slice(2, 6));
console.log(str.trim());
console.log(str.substring(4, 10));


// Array Operations
var arr = [23, 45, 60, 22, 12]
// arr.forEach(function(item,ind,arr2){
//     arr2[ind]=item>50;
// })
arr.forEach(function (item, ind, arr2) {
    console.log(item)
})

// Filter Function
var arr2 = arr.filter(function (item) {
    return item > 50;
})
console.log(arr2);
console.log(arr)
// JSON
let person = {
    name: "Maya",
    age: 22
}
console.log(JSON.stringify(person))
console.log(JSON.parse(JSON.stringify(person)))
// ECMAScript 6
// Template literal
// function display(fname,lname) {
//     alert(`My name is ${fname} ${lname}`)
// }
// Arrow functions
var display = (fname, lname) => {
    alert(`My name is ${fname} ${lname}`)
}
var sum = (a, b) => {
    var adds = a + b;
    alert(`Sum is ${adds}`);
    console.log(adds)
}
// map function
var set = [6, 7, 8, 9]
let numbers = set.map(num => num * 2);
console.log(numbers);
// Array Destructuring
const [,,third]=[67,6,90]
// console.log(first);
console.log(third);
// Array Spread Operator
let b1=[1,2,3,4];
let b2=[22,33,44,55];
let b3=[...b1,...b2]
console.log(b3);
let [first,second,...rest]=[22,67,1,2,3]
console.log(rest);
// ES6 Classes
class Car{
    constructor(model,color,year){
        this.model=model;
        this.color=color;
        this.year=year;
    }
}
let obj1=new Car("i10","black",1998);
let obj2=new Car("Alto","blue",2000);
console.log(obj1);
console.log(obj2);
