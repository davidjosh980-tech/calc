const sin = document.getElementById('sin');
const tan = document.getElementById('tan');
let screen = document.querySelector('.screen');
const cos = document.getElementById('cos');
const bracket1 = document.getElementById('bracket1');
const bracket2 = document.getElementById('bracket2');
const log = document.getElementById('log');
const square = document.getElementById('square');
const abs = document.getElementById('abs');
const sqrt = document.getElementById('sqrt');
const sin1 = document.getElementById('sin1');
const cos1 = document.getElementById('cos1');
const tan1 = document.getElementById('tan1');
const one = document.getElementById('one');
const two = document.getElementById('two');
const three = document.getElementById('three');
const four = document.getElementById('four');
const five = document.getElementById('five');
const six = document.getElementById('six');
const seven = document.getElementById('seven');
const eight = document.getElementById('eight');
const nine = document.getElementById('nine');
const zero = document.getElementById('zero');
const dot = document.getElementById('dot');
const cls = document.getElementById('cls');
const plus = document.getElementById('plus');
const minus = document.getElementById('minus');
const times = document.getElementById('times');
const divide = document.getElementById('divide');
const power = document.getElementById('power');
const equal = document.getElementById('equal');

sin.addEventListener('click', () => {
    screen.append('sin(');
});
cos.addEventListener('click', () => {
     screen.append('cos(');
});
tan.addEventListener('click', () => {
     screen.append('tan(');
});
bracket1.addEventListener('click', () => {
     screen.append('(');
});
bracket2.addEventListener('click', () => {
     screen.append(')');
});
log.addEventListener('click', () => {
     screen.append('log(');
});
square.addEventListener('click', () => {
     screen.append('²');
});

sqrt.addEventListener('click', () => {
    screen.append('√');
});
abs.addEventListener('click', () => {
    screen.append('abs(');
});
sin1.addEventListener('click', () => {
    screen.append('arcsin(');
});
cos1.addEventListener('click', () => {
    screen.append('arccos(');
});
tan1.addEventListener('click', () => {
    screen.append('arctan(');
});
one.addEventListener('click', () => {
    screen.append('1');
});
two.addEventListener('click', () => {
    screen.append('2');
});
three.addEventListener('click', () => {
    screen.append('3');
});
four.addEventListener('click', () => {
    screen.append('4');
});
five.addEventListener('click', () => {
    screen.append('5');
});
six.addEventListener('click', () => {
    screen.append('6');
});
seven.addEventListener('click', () => {
    screen.append('7');
});
eight.addEventListener('click', () => {
    screen.append('8');
});
nine.addEventListener('click', () => {
    screen.append('9');
});
zero.addEventListener('click', () => {
    screen.append('0');
});
dot.addEventListener('click', () => {
    screen.append('.');
});
cls.addEventListener('click', () => {
    screen.innerText = "";
});
plus.addEventListener('click', () => {
    screen.append('+');
});
minus.addEventListener('click', () => {
    screen.append('-');
});
times.addEventListener('click', () => {
    screen.append('×');
});
divide.addEventListener('click', () => {
    screen.append('÷');
});
power.addEventListener('click', () => {
    screen.append('^(');
});
equal.addEventListener('click', () => {
    try {
        let expression = screen.innerText;

        expression = expression

            // basic operators
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/²/g, '**2')

            // trig
            .replace(/sin\(([^)]+)\)/g, 'Math.sin(($1)*Math.PI/180)')
            .replace(/cos\(([^)]+)\)/g, 'Math.cos(($1)*Math.PI/180)')
            .replace(/tan\(([^)]+)\)/g, 'Math.tan(($1)*Math.PI/180)')

            // inverse trig
            .replace(/arcsin\(([^)]+)\)/g, '(Math.asin($1)*180/Math.PI)')
            .replace(/arccos\(([^)]+)\)/g, '(Math.acos($1)*180/Math.PI)')
            .replace(/arctan\(([^)]+)\)/g, '(Math.atan($1)*180/Math.PI)')

            // log, sqrt, abs
            .replace(/log\(([^)]+)\)/g, 'Math.log10($1)')
            .replace(/sqrt\(([^)]+)\)/g, 'Math.sqrt($1)')
            .replace(/abs\(([^)]+)\)/g, 'Math.abs($1)');

        let result = eval(expression);

        screen.innerText = result;
    } catch (error) {
        screen.innerText = "Error";
    }
});