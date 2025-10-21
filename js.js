var link1 = "https://www.google.com/maps/embed?pb=!4v1761009606922!6m8!1m7!1snajAPTYEAE0KFPisUhgDfg!2m2!1d-34.43501561677473!2d-57.4435262923772!3f298.4930869430277!4f0.4688973541196617!5f0.7820865974627469";
var link2 = "https://www.google.com/maps/embed?pb=!4v1761009510451!6m8!1m7!1sXhKYT7bDRG7XLnDnVUFi1A!2m2!1d-34.43862650752407!2d-57.43137827493788!3f159.1592060794523!4f-9.089162349334615!5f0.7820865974627469";
var link3 = "https://www.google.com/maps/embed?pb=!4v1761009434890!6m8!1m7!1s2x4KZRKyMs5R8eds2GlQrA!2m2!1d-34.43872815695928!2d-57.44253977915772!3f241.50438130215707!4f-9.07422711639849!5f0.7820865974627469";
var link4 = "https://www.google.com/maps/embed?pb=!4v1761009199882!6m8!1m7!1sDjjpZfxljlO8Vv7CKtplWg!2m2!1d-34.42826325230961!2d-57.44423759572205!3f174.8214360937033!4f-16.229718898930358!5f0.7820865974627469";

var puntos = 0;
var actual = 1;

window.onload = function() {
    document.getElementById("mapa").src = link1;
};

function responder(pregunta, nombre, correcto) {
    if (correcto == true) {
        puntos = puntos + 1;
        document.getElementById("puntos").innerHTML = puntos;
        document.getElementById("resultado").innerHTML = "Correcto!";
        document.getElementById("resultado").style.color = "green";
    } else {
        document.getElementById("resultado").innerHTML = "Incorrecto";
        document.getElementById("resultado").style.color = "red";
    }

    document.getElementById("resultado").style.display = "block";
    document.getElementById("btnSiguiente").style.display = "block";
    
    document.getElementById("pregunta" + pregunta).style.display = "none";
}

function siguiente() {
    document.getElementById("resultado").style.display = "none";
    document.getElementById("btnSiguiente").style.display = "none";
    
    actual = actual + 1;
    
    if (actual == 2) {
        document.getElementById("mapa").src = link2;
        document.getElementById("pregunta2").style.display = "block";
    }
    if (actual == 3) {
        document.getElementById("mapa").src = link3;
        document.getElementById("pregunta3").style.display = "block";
    }
    if (actual == 4) {
        document.getElementById("mapa").src = link4;
        document.getElementById("pregunta4").style.display = "block";
    }
    if (actual == 5) {
        alert("Juego terminado! Puntos: " + puntos + " de 4");
        actual = 1;
        puntos = 0;
        document.getElementById("puntos").innerHTML = 0;
        document.getElementById("mapa").src = link1;
        document.getElementById("pregunta1").style.display = "block";
    }
}