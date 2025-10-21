var link1 = "https://www.google.com/maps/embed?pb=!4v1761009606922!6m8!1m7!1snajAPTYEAE0KFPisUhgDfg!2m2!1d-34.43501561677473!2d-57.4435262923772!3f298.4930869430277!4f0.4688973541196617!5f0.7820865974627469";
var link2 = "https://www.google.com/maps/embed?pb=!4v1761009510451!6m8!1m7!1sXhKYT7bDRG7XLnDnVUFi1A!2m2!1d-34.43862650752407!2d-57.43137827493788!3f159.1592060794523!4f-9.089162349334615!5f0.7820865974627469";
var link3 = "https://www.google.com/maps/embed?pb=!4v1761009434890!6m8!1m7!1s2x4KZRKyMs5R8eds2GlQrA!2m2!1d-34.43872815695928!2d-57.44253977915772!3f241.50438130215707!4f-9.07422711639849!5f0.7820865974627469";
var link4 = "https://www.google.com/maps/embed?pb=!4v1761009199882!6m8!1m7!1sDjjpZfxljlO8Vv7CKtplWg!2m2!1d-34.42826325230961!2d-57.44423759572205!3f174.8214360937033!4f-16.229718898930358!5f0.7820865974627469";

var numero = 1;
var puntos = 0;
var correcta = "";

window.onload = function() {
    cargar();
};

function cargar() {
    document.getElementById("resultado").style.display = "none";
    document.getElementById("btnSiguiente").style.display = "none";
    
    var botones = document.querySelectorAll("button");
    for (var i = 0; i < 4; i++) {
        botones[i].disabled = false;
        botones[i].className = "btn btn-primary w-100 mb-2";
    }

    if (numero == 1) {
        document.getElementById("mapa").src = link1;
        correcta = "Playa Verde";
        document.getElementById("btn1").innerHTML = "Playa Verde";
        document.getElementById("btn2").innerHTML = "Playa Charrúa";
        document.getElementById("btn3").innerHTML = "Puerto Sauce";
        document.getElementById("btn4").innerHTML = "Entrada con el Sábalo";
    }
    if (numero == 2) {
        document.getElementById("mapa").src = link2;
        correcta = "Playa Charrúa";
        document.getElementById("btn1").innerHTML = "Puerto Sauce";
        document.getElementById("btn2").innerHTML = "Playa Charrúa";
        document.getElementById("btn3").innerHTML = "Playa Verde";
        document.getElementById("btn4").innerHTML = "Entrada con el Sábalo";
    }
    if (numero == 3) {
        document.getElementById("mapa").src = link3;
        correcta = "Puerto Sauce";
        document.getElementById("btn1").innerHTML = "Playa Verde";
        document.getElementById("btn2").innerHTML = "Entrada con el Sábalo";
        document.getElementById("btn3").innerHTML = "Puerto Sauce";
        document.getElementById("btn4").innerHTML = "Playa Charrúa";
    }
    if (numero == 4) {
        document.getElementById("mapa").src = link4;
        correcta = "Entrada con el Sábalo";
        document.getElementById("btn1").innerHTML = "Playa Charrúa";
        document.getElementById("btn2").innerHTML = "Puerto Sauce";
        document.getElementById("btn3").innerHTML = "Playa Verde";
        document.getElementById("btn4").innerHTML = "Entrada con el Sábalo";
    }
}

function verificar(num) {
    var boton = document.getElementById("btn" + num);
    var texto = boton.innerHTML;
    
    var botones = document.querySelectorAll("button");
    for (var i = 0; i < 4; i++) {
        botones[i].disabled = true;
    }

    if (texto == correcta) {
        boton.className = "btn btn-success w-100 mb-2";
        document.getElementById("resultado").innerHTML = "✓ Correcto!";
        puntos++;
        document.getElementById("puntos").innerHTML = puntos;
    } else {
        boton.className = "btn btn-danger w-100 mb-2";
        document.getElementById("resultado").innerHTML = "✗ Incorrecto. Era: " + correcta;
        
        for (var i = 1; i <= 4; i++) {
            if (document.getElementById("btn" + i).innerHTML == correcta) {
                document.getElementById("btn" + i).className = "btn btn-success w-100 mb-2";
            }
        }
    }

    document.getElementById("resultado").style.display = "block";
    document.getElementById("btnSiguiente").style.display = "block";
}

function cargarSiguiente() {
    if (numero == 4) {
        alert("Juego terminado! Puntos: " + puntos + " de 4");
        numero = 1;
        puntos = 0;
        document.getElementById("puntos").innerHTML = 0;
    } else {
        numero++;
    }
    cargar();
}