// src/datos/notificaciones.js

const notificacionesIniciales = [
    {
        id: 1,
        titulo: "¡Oferta Especial de Aniversario! 💎",
        mensaje: "Disfruta de un 20% de descuento en todas las cadenas de oro. Usa el código PROMO20.",
        fecha: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        leida: false,
        icon: 'sale'
    },
    {
        id: 2,
        titulo: "Nueva Colección de Pulseras",
        mensaje: "Descubre nuestros nuevos diseños de pulseras tejidas. ¡Unidades limitadas!",
        fecha: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        leida: false,
        icon: 'diamond-stone' // ✅ ÍCONO CORREGIDO
    },
    {
        id: 3,
        titulo: "Tu pedido ha sido enviado",
        mensaje: "Tu pedido #pedido-168... está en camino. ¡Gracias por tu compra!",
        fecha: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        leida: true,
        icon: 'truck-delivery'
    }
];

export default notificacionesIniciales;