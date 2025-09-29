// main.js - funciones interactivas (entrar, música y corazones)
// Asegúrate de que el botón 'Entrar' sea accionado una sola vez por visita.

const enterBtn = document.getElementById('enterBtn');
const hero = document.getElementById('hero');
const message = document.getElementById('message');
const music = document.getElementById('musica');

let heartsInterval = null;

function createHeart(){
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '❤️';
  const size = Math.random() * 26 + 18;
  heart.style.fontSize = size + 'px';
  heart.style.left = Math.random() * (window.innerWidth - 60) + 'px';
  const colors = ['#ff3b6b','#ff6f61','#ffd700'];
  heart.style.color = colors[Math.floor(Math.random()*colors.length)];
  heart.style.opacity = (Math.random() * 0.25) + 0.75;
  document.body.appendChild(heart);

  // eliminar después de la animación (7s)
  setTimeout(()=> {
    heart.remove();
  }, 7500);
}

function startHearts(){
  if (heartsInterval) return;
  createHeart(); // crear uno inmediatamente
  heartsInterval = setInterval(createHeart, 420);
}

function stopHearts(){
  if (heartsInterval){
    clearInterval(heartsInterval);
    heartsInterval = null;
  }
}

// función que ejecuta al hacer click en Entrar
function enter(){
  // prevenir doble clic
  enterBtn.disabled = true;

  // ocultar hero y mostrar mensaje (con clase activa)
  hero.style.display = 'none';
  message.classList.add('active');
  message.setAttribute('aria-hidden', 'false');

  // intentar reproducir música (al haber interacción con el usuario debe funcionar)
  if (music){
    music.currentTime = 0;
    music.play().catch(e => {
      // algunos navegadores bloquean reproducción automática; dejamos el audio listo
      console.warn('No se pudo reproducir la música automáticamente:', e);
    });
  }

  // iniciar corazones
  startHearts();
}

// atar evento
enterBtn.addEventListener('click', enter);

// también permitimos cerrar/pausar música si hacen click en el mensaje
message.addEventListener('click', (e) => {
  if (!music) return;
  if (music.paused) music.play();
  else music.pause();
});

// seguridad: cuando el usuario cambia de pestaña o recarga, detener intervalos
window.addEventListener('beforeunload', stopHearts);
