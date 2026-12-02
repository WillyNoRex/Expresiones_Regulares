function mostrar(idMensaje, valido, textoValido, textoInvalido) {
    let mensaje = document.getElementById(idMensaje);
    if (valido) {
        mensaje.textContent = textoValido;
        mensaje.className = "mensaje valido";
    } else {
        mensaje.textContent = textoInvalido;
        mensaje.className = "mensaje invalido";
    }
}

function validar() {
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let telefono = document.getElementById("telefono").value;
    let dui = document.getElementById("dui").value;
    let carne = document.getElementById("carne").value;
    let clave = document.getElementById("clave").value;

    let erNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{3,40}$/;
    let erCorreo = /^[\w.-]+@[\w-]+\.[a-z]{2,}$/;
    let erTelefono = /^[267]\d{3}-?\d{4}$/;
    let erDui = /^\d{8}-\d$/;
    let erCarne = /^[A-Z]{2}\d{6}$/;
    let erClave = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

    mostrar("msgNombre", erNombre.test(nombre), "Nombre válido", "Solo letras y espacios, de 3 a 40 caracteres");
    mostrar("msgCorreo", erCorreo.test(correo), "Correo válido", "Formato esperado: usuario@dominio.com");
    mostrar("msgTelefono", erTelefono.test(telefono), "Teléfono válido", "Debe iniciar con 2, 6 o 7 y tener 8 dígitos");
    mostrar("msgDui", erDui.test(dui), "DUI válido", "Formato esperado: 8 dígitos, guion y 1 dígito");
    mostrar("msgCarne", erCarne.test(carne), "Carné válido", "Formato esperado: 2 letras mayúsculas y 6 dígitos");
    mostrar("msgClave", erClave.test(clave), "Contraseña válida", "Mínimo 8 caracteres, una mayúscula y un número");
}

function limpiar() {
    let campos = ["nombre", "correo", "telefono", "dui", "carne", "clave"];
    let mensajes = ["msgNombre", "msgCorreo", "msgTelefono", "msgDui", "msgCarne", "msgClave"];
    for (let i = 0; i < campos.length; i++) {
        document.getElementById(campos[i]).value = "";
        document.getElementById(mensajes[i]).textContent = "";
    }
}

function probar() {
    let patron = document.getElementById("patron").value;
    let banderas = document.getElementById("banderas").value;
    let texto = document.getElementById("texto").value;
    let resultado = document.getElementById("resultado");
    let coincidencias = document.getElementById("coincidencias");

    try {
        let er = new RegExp(patron, banderas);
        let encontradas = texto.match(er);

        if (er.test(texto)) {
            resultado.textContent = "El texto coincide con la expresión";
            resultado.className = "mt-3 mb-1 fw-bold valido";
        } else {
            resultado.textContent = "El texto no coincide con la expresión";
            resultado.className = "mt-3 mb-1 fw-bold invalido";
        }

        if (encontradas == null) {
            coincidencias.textContent = "Coincidencias: ninguna";
        } else {
            coincidencias.textContent = "Coincidencias: " + encontradas.join(" | ");
        }
    } catch (error) {
        resultado.textContent = "La expresión no es válida";
        resultado.className = "mt-3 mb-1 fw-bold invalido";
        coincidencias.textContent = "";
    }
}

document.getElementById("btnValidar").addEventListener("click", validar);
document.getElementById("btnLimpiar").addEventListener("click", limpiar);
document.getElementById("btnProbar").addEventListener("click", probar);
