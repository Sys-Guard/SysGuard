const botonGenerar = document.getElementById('btn-generar');
const pantallaContrasena = document.getElementById('pantalla-contrasena');

const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
const longitudContrasena = 16;

function crearClaveAleatoria() {
    let claveGenerada = "";
    for (let i = 0; i < longitudContrasena; i++) {
        let numeroAlAzar = Math.floor(Math.random() * caracteres.length);
        claveGenerada += caracteres.charAt(numeroAlAzar);
    }
    // Verificamos que la pantalla exista antes de inyectarle texto
    if (pantallaContrasena) {
        pantallaContrasena.textContent = claveGenerada;
    }
}

// 1. PRIMER SEGURO: Verificamos si el botón existe antes de "escucharlo"
if (botonGenerar) {
    botonGenerar.addEventListener('click', crearClaveAleatoria);
}

// 2. SEGUNDO SEGURO: Verificamos si la pantalla de la contraseña existe antes de "escucharla"
if (pantallaContrasena) {
    pantallaContrasena.addEventListener('click', function() {
        let contrasenaActual = pantallaContrasena.textContent;
        if (contrasenaActual === "") {
            return;
        }
        navigator.clipboard.writeText(contrasenaActual).then(() => {
            pantallaContrasena.style.color = "#28a745";
            pantallaContrasena.textContent = "¡Copiada al portapapeles!";
            setTimeout(() => {
                pantallaContrasena.style.color = "#0dcaf0";
                pantallaContrasena.textContent = contrasenaActual;
            }, 1500);
        });
    });
}


// --- Lógica del Auditor POSTGRESQL ---
// 1. Seleccionamos los nuevos elementos
const inputSql = document.getElementById('input-sql');
const pantallaAuditoria = document.getElementById('pantalla-auditoria');
const btnAuditar = document.getElementById('btn-auditar');

// 2. Función de análisis
function analizarSQL() {
    // Tomamos el texto del input y lo pasamos a mayúsculas
    let consulta = inputSql.value.toUpperCase();
    // Prevención de errores si esta vacío, avisamos
    if (consulta === "") {
        pantallaAuditoria.style.color = "#ffc107"; // Amarillo (Precaución)
        pantallaAuditoria.textContent = "🚨⛔ Ingrese una secuencia SQL para evaluar.";
        return; // Detenemos la función aquí
    }


 // 3. Evaluamos la vulnerabilidad usando el método .includes()

 //Detectar actualización masiva sin filtro WHERE
if (consulta.includes("UPDATE") && !consulta.includes("WHERE")) {
    pantallaAuditoria.style.color = "#dc3545"; // ROJO peligro
    pantallaAuditoria.textContent = "🚨 RIESGO CRÍTICO: Actualización de tabla sin cláusula WHERE. Esto sobreescribirá todos los registros.";
}
//Detectar asignación de roles excesiva
else if (consulta.includes("GRANT ALL PRIVILEGES") || consulta.includes("SUPERUSER")) {
    pantallaAuditoria.style.color = "#dc3545";
    pantallaAuditoria.textContent = "🚨 RIESGO ALTO: Asignación excesiva de permisos detectada. Verifique la política de roles.";
}
// Detectar borrado de tablas
else if (consulta.includes("DROP TABLE")) {
    pantallaAuditoria.style.color = "#dc3545";
    pantallaAuditoria.textContent = "🚨 ALERTA: Intento de destrucción de estructura. Acción bloqueada por seguridad.";
}
// Si no detecta nada peligroso
else {
    pantallaAuditoria.style.color = "#28a745"; // verde éxito
    pantallaAuditoria.textContent = "✅ Sintaxis evaluada. No se detectaron vulnerabilidades críticas de nivel 1.";
}
}
// 4. Escuchamos el clic del botón
if (btnAuditar) {
btnAuditar.addEventListener('click', analizarSQL);
}




// --- LÓGICA DE INICIO DE SESIÓN (SIMULACIÓN) ---

// 1. Simulamos nuestra tabla de base de datos con Arreglo de Objetos
const baseDeDatosUsuarios = [
    {email: "tobi@sysguard.com", password: "123", nombre: "Tobias"},
    {email: "profesor@sysguard.com", password: "123", nombre: "Profesor"}
];

// 2. Seleccionamos los elementos del HTML
const btnIngresar = document.getElementById('btn-ingresar');
const inputEmail = document.getElementById('emailInput');
const inputPassword = document.getElementById('passwordInput');

// 3. Verificamos que el botón exista en la página actual para evitar errores 
if (btnIngresar) {
    btnIngresar.addEventListener('click', function() {
        const emailEscrito = inputEmail.value;
        const passwordEscrita = inputPassword.value;

        // Buscamos si hay una coincidencia exacta en nuestra "base de datos" 
        const usuarioValido = baseDeDatosUsuarios.find( usuario =>
            usuario.email === emailEscrito && usuario.password === passwordEscrita 
        );

        if(usuarioValido) {
            // Éxito: Guardamos el nombre del usuario en la memoria del navegador
            localStorage.setItem('usuarioActivo', usuarioValido.nombre);

            // Redirigimos al usuario a la pagina del Dashboard
            window.location.href = 'dashboard.html';
        } else {
            // ERROR: Credenciales incorrectas
            alert("🚨 Acceso denegado: Correo o contraseña incorrectos.");
        }
    });
}

// -- LÓGICA DE REGISTRO (SIMULACIÓN) ---

// 1. Seleccionamos los elementos de la tarjeta de registro
const btnRegistrar = document.getElementById('btn-registrar');
const regNombre = document.getElementById('regNombre');
const regEmail = document.getElementById('regEmail');
const regPassword = document.getElementById('regPassword');

// 2. Nuestro seguro para no romper el código en otras páginas
if (btnRegistrar) {
    btnRegistrar.addEventListener('click', function() {
        // Capturamos lo que el usuario escribió 
        const nombre = regNombre.value;
        const email = regEmail.value;
        const password = regPassword.value;

        // Validación: Revisamos que ningún compo esté vacío
        if (nombre === "" || email === "" || password === "") {
            alert("🚨 Por favor, complete todos los campos obligatorios.");
            return; // Detenemos la función si falta información
        }

        // Simulamos que el registro fue un éxito 
        // (En tu proyecto real, aquí conectarías con PostgreSQL usando un INSERT)
        alert(`✅ ¡Registro exitoso para ${nombre}! El usuario ha sido creado con el sistema.`);

        // Redirigimos al usuario automáticamente a la pantalla de Login
        window.location.href = 'login.html';
    });
    
}

// FORMULARIO DE CONTACTO 
const formContacto = document.getElementById('form-contacto');

if (formContacto) {
    formContacto.addEventListener('submit', function(event) {
        // Evitamos que la página se recargue por defecto
        event.preventDefault();
        
        // Simulamos el envío exitoso mostrando una alerta nativa elegante
        alert('🛡️ SysGuard Notification:\n\nMensaje enviado con éxito. Nuestro equipo de auditoría evaluará su infraestructura y se pondrá en contacto a la brevedad.');
        
        // Limpiamos los campos del formulario para que quede listo otra vez
        formContacto.reset();
    });
}



// --- Lógica de ScrollSpy para el menú de navegación ---

// Capturamos todas las secciones que tienen un ID (inicio, servicios, contacto)
const secciones = document.querySelectorAll('div[id]'); 
const enlacesMenu = document.querySelectorAll('.navbar-nav .nav-link');

window.addEventListener('scroll', () => {
    let seccionActual = '';

    // Revisamos cada sección para ver cuál está visible en la pantalla
    secciones.forEach(seccion => {
        const seccionTop = seccion.offsetTop;
        
        // Restamos 150px para compensar el espacio que ocupa tu menú fijo transparente
        if (pageYOffset >= seccionTop - 150) {
            seccionActual = seccion.getAttribute('id');
        }
    });

    // Removemos la clase 'active' de todos los enlaces y se la damos al correcto
    enlacesMenu.forEach(enlace => {
        enlace.classList.remove('active');
        // Si el href del enlace coincide con el ID de la sección visible (#inicio, #contacto, etc.)
        if (enlace.getAttribute('href') === `#${seccionActual}`) {
            enlace.classList.add('active');
        }
    });
});

