/* Tema clar/fosc i menú mòbil */
const arrel = document.documentElement;
try { if (localStorage.getItem('tema') === 'fosc') arrel.dataset.tema = 'fosc'; } catch (e) { }

document.addEventListener('DOMContentLoaded', () => {
  const botoTema = document.querySelector('.boto-tema');
  const botoMenu = document.querySelector('.boto-menu');
  const menu = document.getElementById('menu');

  // Mostra el sol en tema fosc i la lluna en tema clar
  const pintaBoto = () => botoTema.textContent = arrel.dataset.tema === 'fosc' ? '☀' : '☾';
  pintaBoto();

  botoTema.addEventListener('click', () => {
    const fosc = arrel.dataset.tema !== 'fosc';
    if (fosc) arrel.dataset.tema = 'fosc'; else delete arrel.dataset.tema;
    try { localStorage.setItem('tema', fosc ? 'fosc' : 'clar'); } catch (e) { }
    pintaBoto();
  });

  // Obre i tanca el menú en pantalles petites
  botoMenu.addEventListener('click', () => {
    const obert = menu.classList.toggle('obert');
    botoMenu.setAttribute('aria-expanded', obert);
    botoMenu.textContent = obert ? 'Tanca' : 'Menú';
  });
});
