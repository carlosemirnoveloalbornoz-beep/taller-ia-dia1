#!/usr/bin/env node
const readline = require('readline');
// pracita1.js - Menú interactivo en consola (Node.js)


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(prompt) {
    return new Promise(resolve => rl.question(prompt, answer => resolve(answer)));
}

async function mostrarMenu() {
    console.log('\n=== MENÚ PRINCIPAL ===');
    console.log('1) Saludar');
    console.log('2) Mostrar fecha y hora');
    console.log('3) Sumar dos números');
    console.log('4) Salir\n');
    const choice = await question('Seleccione una opción (1-4): ');
    return choice.trim();
}

async function handleChoice(choice) {
    switch (choice) {
        case '1':
            console.log('\n> Hola! ¿Cómo estás?');
            break;
        case '2':
            console.log('\n> Fecha y hora actuales:', new Date().toString());
            break;
        case '3': {
            const a = await question('  Ingrese el primer número: ');
            const b = await question('  Ingrese el segundo número: ');
            const na = parseFloat(a);
            const nb = parseFloat(b);
            if (isNaN(na) || isNaN(nb)) {
                console.log('\n> Entrada inválida. Debes ingresar números.');
            } else {
                console.log(`\n> Resultado: ${na} + ${nb} = ${na + nb}`);
            }
            break;
        }
        case '4':
            console.log('\nSaliendo... Hasta luego.');
            return false; // terminar loop
        default:
            console.log('\n> Opción no válida. Intente nuevamente.');
    }
    return true; // continuar loop
}

(async function main() {
    console.log('Programa de ejemplo: Menú interactivo');
    let running = true;
    while (running) {
        const choice = await mostrarMenu();
        running = await handleChoice(choice);
    }
    rl.close();
})();