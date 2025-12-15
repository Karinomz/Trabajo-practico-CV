document.addEventListener('DOMContentLoaded', () => {
  const boton = document.getElementById('modoOscuroBtn');
  const body = document.body;

  const modoOscuroGuardado = localStorage.getItem('modoOscuro') === 'true';
  if (modoOscuroGuardado) {
    body.classList.add('dark-mode');
    boton.textContent = '☀️ Modo claro';
  }

  boton.addEventListener('click', () => {
    const activar = !body.classList.contains('dark-mode');
    body.classList.toggle('dark-mode', activar);
    boton.textContent = activar ? '☀️ Modo claro' : '🌙 Modo oscuro';
    localStorage.setItem('modoOscuro', activar);
  });
});