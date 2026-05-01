document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            document.querySelectorAll('.text-danger').forEach(el => el.textContent = '');
            document.querySelectorAll('.form-control').forEach(el => {
                el.classList.remove('is-invalid', 'is-valid');
            });

            const nombre = document.getElementById('nombre').value.trim();
            const apellidos = document.getElementById('apellidos').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            let isValid = true;

            if (!nombre) {
                document.getElementById('nombreError').textContent = 'El nombre es requerido';
                document.getElementById('nombre').classList.add('is-invalid');
                isValid = false;
            } else if (!/^[a-zA-ZñÑáéíóúÁÉÍÓÚ\s]{3,40}$/.test(nombre)) {
                document.getElementById('nombreError').textContent = 'Solo letras y espacios, 3 a 40 caracteres';
                document.getElementById('nombre').classList.add('is-invalid');
                isValid = false;
            } else {
                document.getElementById('nombre').classList.add('is-valid');
            }

            if (!apellidos) {
                document.getElementById('apellidosError').textContent = 'Los apellidos son requeridos';
                document.getElementById('apellidos').classList.add('is-invalid');
                isValid = false;
            } else if (!/^[a-zA-ZñÑáéíóúÁÉÍÓÚ\s]{4,60}$/.test(apellidos)) {
                document.getElementById('apellidosError').textContent = 'Solo letras y espacios, 4 a 60 caracteres';
                document.getElementById('apellidos').classList.add('is-invalid');
                isValid = false;
            } else {
                document.getElementById('apellidos').classList.add('is-valid');
            }

            if (!email) {
                document.getElementById('emailError').textContent = 'El email es requerido';
                document.getElementById('email').classList.add('is-invalid');
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById('emailError').textContent = 'Formato de email inválido';
                document.getElementById('email').classList.add('is-invalid');
                isValid = false;
            } else {
                document.getElementById('email').classList.add('is-valid');
            }

            if (!telefono) {
                document.getElementById('telefonoError').textContent = 'El teléfono es requerido';
                document.getElementById('telefono').classList.add('is-invalid');
                isValid = false;
            } else if (!/^\d{9}$/.test(telefono)) {
                document.getElementById('telefonoError').textContent = 'Solo números, exactamente 9 dígitos';
                document.getElementById('telefono').classList.add('is-invalid');
                isValid = false;
            } else {
                document.getElementById('telefono').classList.add('is-valid');
            }

            if (isValid) {
                alert('¡Formulario enviado correctamente! Nos contactaremos pronto.');
                contactForm.reset();
                document.querySelectorAll('.form-control').forEach(el => el.classList.remove('is-valid'));
            }
        });
    }

    const mapElement = document.getElementById('map');
    if (mapElement) {
        const map = L.map('map').setView([40.4168, -3.7038], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function(position) {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    map.setView([lat, lng], 13);
                    L.marker([lat, lng]).addTo(map).bindPopup('Tu ubicación actual').openPopup();
                },
                function() {
                    L.marker([40.4168, -3.7038]).addTo(map).bindPopup('Ruta Libre - Madrid').openPopup();
                }
            );
        } else {
            L.marker([40.4168, -3.7038]).addTo(map).bindPopup('Ruta Libre - Madrid').openPopup();
        }
    }
});
