document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const emojiContainer = document.querySelector('.emoji-container');

    // --- Animación de Emojis ---
    const emojis = ["🎁", "🎉", "🎈", "✨", "🎊", "💝", "💖", "😃", "😁", "😊"];

    function createEmoji() {
        const emoji = document.createElement('div');
        emoji.classList.add('emoji');
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = `${Math.random() * 100}vw`;
        emoji.style.animationDuration = `${Math.random() * 5 + 5}s`; // Duración entre 5 y 10 segundos
        emoji.style.fontSize = `${Math.random() * 1.5 + 1}rem`; // Tamaño entre 1 y 2.5rem

        emojiContainer.appendChild(emoji);

        setTimeout(() => {
            emoji.remove();
        }, 10000); // Remueve el emoji después de 10 segundos para no sobrecargar el DOM
    }

    setInterval(createEmoji, 300); // Crea un nuevo emoji cada 300 milisegundos

    // --- Lógica del Formulario de WhatsApp ---
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Evita que el formulario se envíe de la manera tradicional

        // Obtiene los valores del formulario
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Número de teléfono al que se enviará el mensaje
        const phoneNumber = '543816235651';

        // Construye el mensaje de WhatsApp. [4]
        let whatsappMessage = `¡Hola! 👋 Te contacto desde la landing page. \n\n`;
        whatsappMessage += `*Nombre:* ${name}\n`;
        whatsappMessage += `*Email:* ${email}\n`;
        whatsappMessage += `*Mensaje:* ${message}\n\n`;
        whatsappMessage += `¡Quiero mi regalo! 🎁`;

        // Codifica el mensaje para que sea parte de una URL.
        const encodedMessage = encodeURIComponent(whatsappMessage);

        // Crea el enlace de WhatsApp. [4, 5]
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        // Abre el enlace en una nueva pestaña.
        window.open(whatsappUrl, '_blank');
    });
});