/*==================================================
=               NAVEGACIÓN
==================================================*/

/**
 * Muestra u oculta una sección de la página.
 *
 * @param {string} targetId ID de la sección a mostrar.
 */
function toggleSection(targetId) {

    const secciones = [
        'Quienes-somos',
        'Servicios',
        'Productos',
        'Cotiza'
    ];

    const target = document.getElementById(targetId);

    if (!target) return;

    const yaVisible = !target.classList.contains('oculto');

    // Ocultar las secciones del menú
    secciones.forEach(id => {

        const seccion = document.getElementById(id);

        if (seccion) {
            seccion.classList.add('oculto');
            seccion.style.display = 'none';
        }

    });

    // Si ya estaba visible, simplemente la dejamos cerrada
    if (yaVisible) {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        return;
    }

    // Mostrar la sección seleccionada
    target.classList.remove('oculto');
    target.style.display = 'block';

    // Dejar la sección debajo del header fijo, incluso si este cambia de altura.
    const header = document.querySelector('.navbar');
    const headerOffset = (header?.offsetHeight || 0) + 20;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth'
    });
}
