
const formulario = document.getElementById("forgotForm");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    mensaje.classList.remove("error", "exito");

    if (!formatoValido) {

        mensaje.textContent = "Ingrese un correo válido.";
        mensaje.classList.add("error");

    } else {

        mensaje.textContent =
            "Si el correo está registrado, recibirás instrucciones para recuperar tu contraseña.";
        mensaje.classList.add("exito");

        formulario.reset();

    }

});
