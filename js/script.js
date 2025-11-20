document.addEventListener('DOMContentLoaded', function () {
    // Menú responsive para móviles
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i> Menú';
    document.querySelector('nav').prepend(menuToggle);

    const navList = document.querySelector('nav ul');

    // Función para alternar el menú
    function toggleMenu() {
        const isExpanded = navList.style.display === 'flex';
        navList.style.display = isExpanded ? 'none' : 'flex';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
    }

    menuToggle.addEventListener('click', toggleMenu);

    // Cerrar menú al hacer clic en un enlace (en móviles)
    navList.addEventListener('click', function (e) {
        if (window.innerWidth <= 768 && e.target.closest('a')) {
            navList.style.display = 'none';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // Ajustar el menú al cambiar el tamaño de la ventana
    function adjustMenu() {
        if (window.innerWidth > 768) {
            navList.style.display = 'flex';
            menuToggle.setAttribute('aria-expanded', 'true');
        } else {
            navList.style.display = 'none';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }

    window.addEventListener('resize', adjustMenu);
    adjustMenu(); // Ajustar al cargar la página

    // Validación del formulario de contacto
    const contactoForm = document.querySelector('.formulario-contacto form');
    if (contactoForm) {
        contactoForm.addEventListener('submit', function (e) {
            const email = document.getElementById('email').value;
            const mensaje = document.getElementById('mensaje').value;

            if (!email.includes('@') || !email.includes('.')) {
                alert('Por favor ingresa un email válido');
                e.preventDefault();
                return;
            }

            if (mensaje.length < 10) {
                alert('El mensaje debe tener al menos 10 caracteres');
                e.preventDefault();
                return;
            }
        });
    }

    // Mostrar año actual en el footer
    const yearSpan = document.createElement('span');
    yearSpan.textContent = new Date().getFullYear();
    document.querySelector('footer').querySelector('p').prepend(yearSpan);

    // Efecto hover para las tarjetas de artistas
    document.querySelectorAll('.artista, .dj').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1 + 0.3}s`;
        
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
});