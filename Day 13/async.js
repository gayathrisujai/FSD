// setInterval

// setInterval(()=>{
//     console.log('Hi');
// },3000)
// console.log('I am after setInterval');

// setTimeout(()=>{
//     console.log('Hlo');
// },4000)
// console.log('Timeout');

// Before a callback
var p = document.getElementById('result')
// function addsum(a,b) {
//     var sum=a+b;
//     return sum;
// }
// function display(val) {
//     p.innerText=`The Result is ${val}`
// }
// var res=addsum(7,8);
// display(res);

// After callback
// function addsum(a,b,callback) {
//     var sum=a+b;
//     callback(sum)
// }
// function display(val) {
//     p.innerText=`The Result is ${val}`
// }
// addsum(22,34,display);

// promise
function addsum(a, b) {
    return new Promise(function (resolve, reject) {
        var sum = a + b;
        if (sum > 50) {
            resolve(sum);
        } else {
            reject(`The sum is ${sum}`);
        }
    })
}
// addsum(22,12).then(val=>{
//     p.innerText=`The sum is ${val}`
// }).catch((err)=>{
//     p.innerText=err;
// })

// Async-await
async function display() {
    try {
        const data = await addsum(23, 12);
        p.innerText = `The sum is ${data}`
    } catch (error) {
        p.innerText = `Value not expected`;
    }

}
// display()
async function products() {
    const data = await fetch('https://dummyjson.com/products');
    const fin_data=await data.json();
    console.log(fin_data);
}
products();