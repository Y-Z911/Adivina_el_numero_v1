let number = 0;
let intentos = 0;
let intentosmaximos = 5;
let numeromaximo = 10;
let listaNumerosSorteados = [];
let contadorIntentos = intentosmaximos;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;   
}

function VerificarUSR(){
    let numUSR = parseInt(document.getElementById('ValUSR').value);
    let resultado = (numUSR === number) ? 'Adivino el numero' : 'No adivino el numero';
    console.log(resultado);
    console.log('Datos:\n'+'Numero Usuario: '+numUSR+'\nTipo: '+typeof(numUSR)+'\nNumero secreto: '+number+'\ntipo: '+typeof(number))+'\nCondición: '+(numUSR==number);
    console.log(`intentos: ${intentos}`);
    if(intentos <= intentosmaximos){
        if(numUSR === number){
            asignarTextoElemento('p',`Acertaste el número despues de realizar ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
            document.getElementById('reiniciar').removeAttribute('disabled');
        }else{
            //Valor no acertado
            if(numUSR > number){
                asignarTextoElemento('p',`Intentos: ${intentos},El numero es menor`);
            }else{
                asignarTextoElemento('p',`Intentos: ${intentos}, El numero es mayor`);
            }
            intentos++;
            limpiar();
        }
    }else{
        asignarTextoElemento('p','Se te agotaron los intentos, reinicia la pagina')
    }
    return;
}

function limpiar() {
    document.querySelector('#ValUSR').value = '';
}

function numRandom(){
    let numerogenerado = Math.floor(Math.random()*numeromaximo)+1;
    console.log(listaNumerosSorteados);

    if(listaNumerosSorteados.length == numeromaximo){
        asignarTextoElemento('p','Ya se sortearon todos los números');
    }else{

        if(listaNumerosSorteados.includes(numerogenerado)){
            return numRandom();
        }else{
            listaNumerosSorteados.push(numerogenerado);
            return numerogenerado;
        }
    }
}

function CondicionesIniciales(){
    asignarTextoElemento('h1','Adivina el número secreto');
    asignarTextoElemento('p',`Tienes ${intentosmaximos} intentos, Digita un numero del 1 al ${numeromaximo} :D`);
    number = numRandom();
    intentos = 1;
    console.log(number);
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

function reiniciarJuego() {
    limpiar();
    CondicionesIniciales();
}

CondicionesIniciales();
