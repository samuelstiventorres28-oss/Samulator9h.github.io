// Simulación de Inicio de Sesión
document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.querySelector('a[href*="sesion"]');
    
    if(loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const usuario = prompt("Ingresa tu usuario:");
            if(usuario) {
                alert(`¡Bienvenido de nuevo, ${usuario}!`);
            }
        });
    }
});

// Mensaje de consola para verificar carga
console.log("Sistema de ExpertLens cargado correctamente.");
const logoutBtn = document.querySelector(".btn-logout");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        alert("Has cerrado sesión de forma segura en ExpertLens. ¡Vuelve pronto!");
    });
}
const formulario = document.getElementById("formulario");

if(formulario){

    formulario.addEventListener("submit", function(event){

        let nombre = document.getElementById("nombrecompleto").value;
        let correo = document.getElementById("correoelectronico").value;
        let telefono = document.getElementById("telefono").value;
        let password = document.getElementById("contraseña").value;

        if(nombre.length < 3){
            alert("El nombre debe tener mínimo 3 letras");
            event.preventDefault();
            return;
        }

        if(isNaN(telefono) || telefono.length != 10){
            alert("El teléfono debe tener exactamente 10 números");
            event.preventDefault();
            return;
        }

        if(password.length < 6){
            alert("La contraseña debe tener mínimo 6 caracteres");
            event.preventDefault();
            return;
        }

    });

}