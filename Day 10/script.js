var heading=document.getElementById('head1')
heading.style.color='blue';
heading.style.backgroundColor='lightblue';
heading.style.fontStyle='italic';
heading.style.fontFamily='cursive';
var para=document.getElementById('para')
// para.innerText='Extensive mock interviews, resume building and mock assessments with detailed interview prep sprints to ace top tech jobs.'
para.innerHTML=`<b>I am bold</b>`;

var listitem=document.getElementsByClassName('lists')
listitem[0].style.backgroundColor='beige';
listitem[0].style.fontStyle='italic';

var h2t=document.getElementsByTagName('h2');
h2t[0].style.fontFamily='cursive';
h2t[1].style.fontFamily='cursive';
h2t[1].innerHTML=`<i>JS DOM LEARNING</i>`;

var p1=document.querySelector('#para1');
p1.innerText=('Extensive mock interviews, resume building and mock assessments with detailed interview prep sprints to ace top tech jobs.');

let text=document.querySelector('input[type="text"]');
text.style.fontFamily='fantasy';
text.value='name';
var sec_item=document.querySelector('.list:nth-child(2)');
sec_item.style.color='cadetblue';
// events
// onclick
function show() {
    alert('I am clicked');
}
// onmouseover
function set() {
    p1.style.backgroundColor='cadetblue';
}
// onmouseout
function change() {
    p1.style.backgroundColor='white';
}
// onkeypress
// function capture(event) {
//     console.log(event.target.value);
// }
var keyp=document.getElementById('txtf');
keyp.addEventListener('keypress',function capture(event){
    console.log(event.target.value)
})
