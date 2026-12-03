(() => {
  const POPUP_ID = 'vy-newsletter-popup';

  // Si ya existe, no creamos otro
  if (document.getElementById(POPUP_ID)) return;

  const popup = document.createElement('div');
  popup.id = POPUP_ID;
  popup.innerHTML = `
    <button type="button" class="vy-close" aria-label="Cerrar">×</button>
    <h2>¡Tu próximo viaje empieza aquí!</h2>
    <p>Apúntate y recibe ofertas y novedades antes que nadie.</p>
    <form novalidate>
      <input type="email" placeholder="tu@email.com" aria-label="Email">
      <button type="submit">Suscribirme</button>
    </form>
  `;

  document.body.appendChild(popup);
})();