 let usuario = "Invitado";
let estadoAnimo = "neutral"; 


function saludarUsuario() {
    alert("¡Hola " + usuario + "! Bienvenido a Oasis Mental.");
}

function cambiarEstadoAnimo(nuevoEstado) {
    estadoAnimo = nuevoEstado;
    let mensaje = "";

   
    if (estadoAnimo === "feliz") {
        mensaje = "Disfruta tu día, linda personita!.";
    } else if (estadoAnimo === "triste") {
        mensaje = "Ánimo, eres una persona increible, abrazo virtual.";
    } else if (estadoAnimo === "estresado") {
        mensaje = "Ve y da un respiro, te has esforzado un montón.";
    } else {
        mensaje = "Bienvenido, tómate un momento para ti.";
    }

    alert(mensaje);
}

document.addEventListener("DOMContentLoaded", function () {
  
    const destacado = document.querySelector(".destacado");

    const btnSaludar = document.createElement("button");
    btnSaludar.textContent = "Saludar";
    destacado.appendChild(btnSaludar);

    const btnFeliz = document.createElement("button");
    btnFeliz.textContent = "Me siento feliz ";
    destacado.appendChild(btnFeliz);

    const btnTriste = document.createElement("button");
    btnTriste.textContent = "Me siento triste";
    destacado.appendChild(btnTriste);

    const btnEstresado = document.createElement("button");
    btnEstresado.textContent = "Me siento estresado";
    destacado.appendChild(btnEstresado);


    btnSaludar.addEventListener("click", saludarUsuario);
    btnFeliz.addEventListener("click", () => cambiarEstadoAnimo("feliz"));
    btnTriste.addEventListener("click", () => cambiarEstadoAnimo("triste"));
    btnEstresado.addEventListener("click", () => cambiarEstadoAnimo("estresado"));
});
