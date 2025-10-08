const form = document.querySelector (".contact-form form");

form.addEventListener("submit", (Event)=>{
    Event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const mensaje = document.getElementById("mensaje").value;

    alert("Hola"+nombre + "su correo es:" + email + "y su motivo de contacto es:\n" + descripcion)

});
