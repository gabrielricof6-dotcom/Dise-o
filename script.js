/* ============================================
   CAREXPRESS — JavaScript
   Interactividad + simulaciones
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ====== 1. ANIMACIÓN AL HACER SCROLL ====== */
    const elementosRevelar = document.querySelectorAll(
        '.card-paso, .card-servicio, .stat, .title-dark, .title-light, .registro-info, .registro-form'
    );

    elementosRevelar.forEach(function (el) {
        el.classList.add('reveal');
    });

    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    elementosRevelar.forEach(function (el) {
        observador.observe(el);
    });


    /* ====== 2. SCROLL SUAVE EN EL MENÚ ====== */
    document.querySelectorAll('.nav-links a').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const destino = document.querySelector(this.getAttribute('href'));
            if (destino) {
                destino.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    /* ====== 3. CONTADOR ANIMADO EN ESTADÍSTICAS ====== */
    const numeros = document.querySelectorAll('.stat-num');
    let contadorIniciado = false;

    const observadorStats = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting && !contadorIniciado) {
                contadorIniciado = true;
                numeros.forEach(animarNumero);
            }
        });
    }, { threshold: 0.5 });

    if (numeros.length > 0) {
        observadorStats.observe(numeros[0]);
    }

    function animarNumero(num) {
        const valorFinal = parseInt(num.dataset.final);
        const prefijo = num.dataset.prefijo || '';
        const sufijo = num.dataset.sufijo || '';
        let actual = 0;
        const incremento = Math.ceil(valorFinal / 40);

        const intervalo = setInterval(function () {
            actual += incremento;
            if (actual >= valorFinal) {
                actual = valorFinal;
                clearInterval(intervalo);
            }
            num.textContent = prefijo + actual + sufijo;
        }, 25);
    }


    /* ====== 4. REGISTRO (simulación) ====== */
    const btnRegistro = document.getElementById('btn-registro');
    const formMsg = document.getElementById('form-msg');

    btnRegistro.addEventListener('click', function () {
        const nombre = document.getElementById('reg-nombre').value.trim();
        const correo = document.getElementById('reg-correo').value.trim();
        const telefono = document.getElementById('reg-telefono').value.trim();

        // Validación simple
        if (nombre === '' || correo === '' || telefono === '') {
            formMsg.style.color = '#FF6B6B';
            formMsg.textContent = 'Por favor completa todos los campos.';
            return;
        }
        if (!correo.includes('@') || !correo.includes('.')) {
            formMsg.style.color = '#FF6B6B';
            formMsg.textContent = 'Escribe un correo válido.';
            return;
        }

        // Registro exitoso (simulado)
        formMsg.style.color = '#00BFA5';
        formMsg.textContent = '¡Bienvenido, ' + nombre + '! Entrando a tu panel...';
        document.getElementById('reg-nombre').value = '';
        document.getElementById('reg-correo').value = '';
        document.getElementById('reg-telefono').value = '';

        // Llevar al panel después de 1.5 segundos
        setTimeout(function () {
            window.location.href = 'panel.html';
        }, 1500);
    });


    /* ====== 5. MODALES — abrir y cerrar ====== */
    const modalAgendar = document.getElementById('modal-agendar');
    const modalTurno = document.getElementById('modal-turno');

    // Abrir modal de agendar al hacer clic en "Agenda tu cita"
    document.querySelectorAll('[data-accion="agendar"]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            modalAgendar.classList.add('activo');
        });
    });

    // Cerrar cualquier modal con la X
    document.querySelectorAll('[data-cerrar]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            modalAgendar.classList.remove('activo');
            modalTurno.classList.remove('activo');
        });
    });

    // Cerrar al hacer clic fuera del modal
    [modalAgendar, modalTurno].forEach(function (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) {
                overlay.classList.remove('activo');
            }
        });
    });


    /* ====== 6. CONFIRMAR CITA → mostrar turno (simulación) ====== */
    const btnConfirmar = document.getElementById('btn-confirmar-cita');

    btnConfirmar.addEventListener('click', function () {
        const especialidad = document.getElementById('cita-especialidad').value;
        const medico = document.getElementById('cita-medico').value;
        const fecha = document.getElementById('cita-fecha').value;
        const hora = document.getElementById('cita-hora').value;

        if (fecha === '') {
            alert('Por favor selecciona una fecha.');
            return;
        }

        // Cerramos el modal de agendar y abrimos el de turno
        modalAgendar.classList.remove('activo');

        document.getElementById('turno-resumen').textContent =
            especialidad + ' con ' + medico + ' · ' + fecha + ' a las ' + hora;

        modalTurno.classList.add('activo');

        // Iniciamos la simulación del turno avanzando
        simularTurno();
    });


    /* ====== 7. SEGUIMIENTO DEL TURNO EN TIEMPO REAL (simulación) ======
       El turno va bajando solo, como si la fila avanzara */
    function simularTurno() {
        let faltan = 3;
        const textoFaltan = document.getElementById('turno-faltan');
        const barra = document.getElementById('turno-progreso');
        let progreso = 30;

        const intervalo = setInterval(function () {
            faltan--;
            progreso += 23;

            if (faltan > 0) {
                textoFaltan.textContent = 'Faltan ' + faltan + ' turnos · ~' + (faltan * 5) + ' min';
                barra.style.width = progreso + '%';
            } else {
                textoFaltan.textContent = '¡Es tu turno! Dirígete al consultorio.';
                barra.style.width = '100%';
                clearInterval(intervalo);
            }
        }, 2500);
    }

});
