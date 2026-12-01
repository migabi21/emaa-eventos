/*==================================================
=            UTILIDADES GENERALES
==================================================*/

/**
 * Formatea un número al formato monetario usado por EMAA.
 * Ejemplo: 150000 -> $150.000
 */
function formatMoney(amount) {
    return "$" + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}