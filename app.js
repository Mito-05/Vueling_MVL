(() => {
    const POPUP_ID = 'vy-newsletter-popup';
    const NEWSLETTER_URL = 'https://www.vueling.com/es/servicios-vueling/mas-servicios-vueling/newsletter-vuela';
    const DELAY_MS = 3000;

    // Evita duplicados
     if (document.getElementById(POPUP_ID)) return;

    // Estilos
    const style = document.createElement('style');
    style.textContent = `
        #${POPUP_ID} {
            position: fixed;
            right: 24px;
            bottom: 24px;
            z-index: 2147483647;
            box-sizing: border-box;
            width: 340px;
            max-width: calc(100vw - 48px);
            padding: 28px 24px 24px;
            background: #fff;
            color: #333;
            border-top: 8px solid #ffcc00;
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
            font-family: ${getComputedStyle(document.body).fontFamily};
            transform: translateX(calc(100% + 60px));
            visibility: hidden;
            transition: transform 0.6s ease-out, visibility 0.6s;
    }
        #${POPUP_ID}.vy-visible {
            transform: translateX(0);
            visibility: visible;
        }
        #${POPUP_ID} h2 { margin: 0 0 8px; font-size: 22px; line-height: 1.25; color: #333; }
        #${POPUP_ID} p { margin: 0 0 16px; font-size: 14px; line-height: 1.5; }
        #${POPUP_ID} input,
        #${POPUP_ID} button[type="submit"] {
            box-sizing: border-box;
            width: 100%;
            height: 44px;
            border-radius: 8px;
            font: inherit;
            font-size: 14px;
        }
        #${POPUP_ID} input { margin-bottom: 10px; padding: 0 12px; border: 1px solid #bbb; }
        #${POPUP_ID} button[type="submit"] {
            border: 0;
            background: #ffcc00;
            color: #333;
            font-weight: bold;
            cursor: pointer;
        }
        #${POPUP_ID} .vy-close {
            position: absolute;
            top: 8px;
            right: 12px;
            border: 0;
            background: none;
            font-size: 24px;
            color: #333;
            cursor: pointer;
        }
        #${POPUP_ID} .vy-error {
            display: block;
            margin-bottom: 8px;
            font-size: 12px;
            color: #c00;
        }
        #${POPUP_ID} .vy-error:empty { display: none; }
    `;
    document.head.appendChild(style);

    // Estructura
    const popup = document.createElement('div');
    popup.id = POPUP_ID;
    popup.innerHTML = `
        <button type="button" class="vy-close" aria-label="Cerrar">×</button>
        <h2>¡Tu próximo viaje empieza aquí!</h2>
        <p>Apúntate y recibe ofertas y novedades antes que nadie.</p>
        <form novalidate>
        <input type="email" placeholder="tu@email.com" aria-label="Email">
        <span class="vy-error" role="alert"></span>
        <button type="submit">Suscribirme</button>
        </form>
    `;
    document.body.appendChild(popup);

    // Elementos
    const form = popup.querySelector('form');
    const input = popup.querySelector('input');
    const error = popup.querySelector('.vy-error');
    const closeButton = popup.querySelector('.vy-close');

     // Cerrar
    closeButton.addEventListener('click', () => {
        popup.remove();
        style.remove();
    });

    // Validar y redirigir
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = input.value.trim();
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!isValid) {
            error.textContent = 'Introduce un email válido.';
            input.focus();
            return;
        }

        error.textContent = '';
        window.location.href = NEWSLETTER_URL;
    });

    // Aparición con retardo
    setTimeout(() => popup.classList.add('vy-visible'), DELAY_MS);
})();