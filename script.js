// Script para la interactividad
document.addEventListener('DOMContentLoaded', function () {
    // Navegación suave
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Interactividad del calendario
    const calendarDates = document.querySelectorAll('.calendar-date');
    calendarDates.forEach(date => {
        date.addEventListener('click', function () {
            calendarDates.forEach(d => d.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Interactividad de los horarios
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function () {
            timeSlots.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Formulario de suscripción
    document.querySelector('.newsletter-form').addEventListener('submit', function (e) {
        e.preventDefault();
        alert('¡Gracias por suscribirte!');
        this.reset();
    });

    // Formulario de cita
    document.querySelector('.appointment-form form').addEventListener('submit', function (e) {
        e.preventDefault();
        alert('¡Cita reservada exitosamente! Te contactaremos pronto.');
        this.reset();
    });

    // Botón Sign Up
    document.querySelector('.signup-btn').addEventListener('click', function () {
        alert('Sign Up functionality coming soon!');
    });

    // Botones Choose Plan
    document.querySelectorAll('.package-btn').forEach(button => {
        button.addEventListener('click', function () {
            const packageName = this.closest('.package-card').querySelector('.package-header h3').textContent;
            alert(`You selected: ${packageName}`);
        });
    });
});