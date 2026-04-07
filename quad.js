const calc = document.querySelector('.calc');
const quad = document.querySelector('.quad');

let a = document.getElementById('a');
let b = document.getElementById('b');
let c = document.getElementById('c');

calc.addEventListener('click', () => {
    localStorage.setItem('mode', 'calc');
    window.location.href = 'calculator.html';
});

quad.addEventListener('click', () => {
    localStorage.setItem('mode', 'quad');
    window.location.href = 'quad.html';
});

window.addEventListener('DOMContentLoaded', () => {
    const mode = localStorage.getItem('mode');

    if (mode === 'calc') {
        calc.style.background = "rgb(9, 20, 119)";
    } else if (mode === 'quad') {
        quad.style.background = "rgb(9, 20, 119)";
    }
});

const root = () => {
    const result = document.querySelector('.result');

    let aval = Number(a.value);
    let bval = Number(b.value);
    let cval = Number(c.value);

    if (a.value === "" || b.value === "" || c.value === "") {
        result.innerHTML = "Fill all inputs";
        return;
    }

    if (aval === 0) {
        result.innerHTML = "a cannot be 0";
        return;
    }

    let discriminant = bval ** 2 - 4 * aval * cval;

    if (discriminant < 0) {
        result.innerHTML = "No real roots";
        return;
    }

    let x1 = (-bval + Math.sqrt(discriminant)) / (2 * aval);
    let x2 = (-bval - Math.sqrt(discriminant)) / (2 * aval);

    result.innerHTML = `x₁ = ${x1}, x₂ = ${x2}`;
};

document.getElementById('equal').addEventListener('click', root);
