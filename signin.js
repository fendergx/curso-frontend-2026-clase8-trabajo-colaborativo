
const formulario = document.getElementById("signinForm");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", async (event) => {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    try {

        const respuesta = await fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const datos = await respuesta.json();

        if (respuesta.ok) {

            mensaje.textContent =
                "Inicio de sesión exitoso. Bienvenido " + datos.firstName;

            formulario.reset();

        } else {

            mensaje.textContent =
                "Usuario o contraseña incorrectos.";

        }

    } catch (error) {

        mensaje.textContent =
            "Error al conectar con el servidor.";

    }

});
