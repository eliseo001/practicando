let name = "";  
let age = "";  

function validateName(inputName) {
    return inputName.length >= 2 && /^[a-zA-Z]+$/.test(inputName) && /[aeiouAEIOU]/.test(inputName);
}


function saveName() {
    let inputName = prompt("Ingrese su nombre");

    if (!validateName(inputName)) {
        alert("Introduzca un nombre válido");
        saveName();  
    } else {
        name = inputName;  
    }
}


function validateAge(inputAge) {
    return /^\d+$/.test(inputAge) && parseInt(inputAge) > 0;
}

function saveAge() {
    let inputAge = prompt("Introduzca su edad");

    if (!validateAge(inputAge)) {
        alert("Introduzca una edad válida");
        saveAge();  
    } else {
        age = inputAge; 
    }
}

function greet() {
    saveName();

    saveAge(); 

    if (name && age) {
        alert("Hola, soy " + name + " y tengo " + age + " años.");
    } else {
        alert("Faltan datos para saludar.");
    }
}

greet();
