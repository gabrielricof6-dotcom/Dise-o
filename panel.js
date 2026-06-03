/* ============================================
   CAREXPRESS — Panel de usuario (JavaScript)
   Navegación entre vistas + simulaciones
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ====== 1. NAVEGACIÓN ENTRE VISTAS ======
       Al hacer clic en el menú lateral, muestra
       la sección correspondiente y oculta las demás */
    const links = document.querySelectorAll('.side-link');
    const vistas = document.querySelectorAll('.vista');

    links.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Quitar la clase activo de todos los links
            links.forEach(function (l) { l.classList.remove('activo'); });
            this.classList.add('activo');

            // Mostrar solo la vista seleccionada
            const vista = this.dataset.vista;
            vistas.forEach(function (v) { v.classList.remove('activa'); });
            document.getElementById('vista-' + vista).classList.add('activa');
        });
    });


    /* ====== 2. SEGUIMIENTO DEL TURNO EN TIEMPO REAL ======
       La fila avanza sola cada pocos segundos */
    let faltan = 3;
    let progreso = 30;
    const turnoInfo = document.getElementById('panel-turno-info');
    const barra = document.getElementById('panel-progreso');

    const intervaloTurno = setInterval(function () {
        faltan--;
        progreso += 23;

        if (faltan > 0) {
            turnoInfo.textContent = 'Faltan ' + faltan + ' turnos · tiempo estimado ' + (faltan * 5) + ' min';
            barra.style.width = progreso + '%';
        } else {
            turnoInfo.textContent = '¡Es tu turno! Dirígete al consultorio.';
            barra.style.width = '100%';
            clearInterval(intervaloTurno);
        }
    }, 3000);


    /* ====== 3. MODAL AGENDAR CITA ====== */
    const modalAgendar = document.getElementById('modal-agendar');
    const btnNuevaCita = document.getElementById('btn-nueva-cita');
    const modalMsg = document.getElementById('modal-msg');

    if (btnNuevaCita) {
        btnNuevaCita.addEventListener('click', function () {
            modalAgendar.classList.add('activo');
        });
    }

    document.querySelectorAll('[data-cerrar]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            modalAgendar.classList.remove('activo');
        });
    });

    modalAgendar.addEventListener('click', function (e) {
        if (e.target === modalAgendar) {
            modalAgendar.classList.remove('activo');
        }
    });


    /* ====== 4. CONFIRMAR CITA (simulación) ====== */
    const btnConfirmar = document.getElementById('btn-confirmar-cita');

    btnConfirmar.addEventListener('click', function () {
        const fecha = document.getElementById('cita-fecha').value;
        const especialidad = document.getElementById('cita-especialidad').value;

        if (fecha === '') {
            modalMsg.style.color = '#FF6B6B';
            modalMsg.textContent = 'Por favor selecciona una fecha.';
            return;
        }

        modalMsg.style.color = '#00BFA5';
        modalMsg.textContent = '¡Cita de ' + especialidad + ' agendada con éxito!';

        // Cerrar el modal después de 1.5 segundos
        setTimeout(function () {
            modalAgendar.classList.remove('activo');
            modalMsg.textContent = '';
        }, 1800);
    });

});
