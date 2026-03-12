// Esperamos a que todo el HTML esté cargado
document.addEventListener('DOMContentLoaded', () => {
    
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');

    // Al hacer clic en el botón de hamburguesa, agregamos/quitamos la clase "active"
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

});