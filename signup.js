
const formulario = document.getElementById("signupForm");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", async (event) => {

    event.preventDefault();

    const usuario = {

        firstName: document.getElementById("firstName").value.trim(),

        lastName: document.getElementById("lastName").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        username: document.getElementById("username").value.trim(),

        password: document.getElementById("password").value,

        birthDate: document.getElementById("birthDate").value

    };

    try {

        const respuesta = await fetch("https://dummyjson.com/users/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(usuario)
        });

        const datos = await respuesta.json();

        if (respuesta.ok) {

            mensaje.textContent =
                "Usuario registrado exitosamente. ID: " + datos.id;

            formulario.reset();

        } else {

            mensaje.textContent =
                "No se pudo registrar el usuario.";

        }

    } catch (error) {

        mensaje.textContent =
            "Error al conectar con el servidor.";

    }

});
