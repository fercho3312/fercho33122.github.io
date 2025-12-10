document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.side-nav li');

    navLinks.forEach(item => {
        item.addEventListener('click', function(event) {
            // Previene la navegación real para este ejemplo
            event.preventDefault(); 
            
            // Remueve la clase 'active' de todos los elementos
            navLinks.forEach(link => link.classList.remove('active'));
            
            // Añade la clase 'active' al elemento clicado
            this.classList.add('active');
        });
    });
});