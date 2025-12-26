// var filename = require('./greeting');
// var osdetails = require('os');
// var colors = require('colors');
// const eventEmitter = require('events');
// const buttonevent = new eventEmitter();

// // var buttonevent=require('events');
// filename.display('Gayathri');
// console.log('hello'.rainbow);
// console.log(osdetails.hostname());
// buttonevent.on('Danger', () => {
//     console.log('Beware !!! You are in danger zone');
// })
// buttonevent.emit('Danger');

// Http module
const http = require('http');
const server = http.createServer((req, res) => {
    if (req.url=='/') {
        res.write('This is my home page');
        res.end();
    }else{
        res.write('Path not found');
        res.end();
    }
})
server.listen(3000);