// main.js - plain JS, no imports
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('service-worker.js')
      .then((registration) => console.log('ServiceWorker registered:', registration.scope))
      .catch((error) => console.log('ServiceWorker registration failed:', error));
  });
}

// Splash screen
function initSplashScreen() {
  const app = document.getElementById('app');

  app.innerHTML = `
    <div id="splash-screen" class="fixed inset-0 bg-primary flex items-center justify-center z-50 transition-opacity duration-700">
      <div class="text-center animate-fade-in">
        <h1 class="text-5xl md:text-6xl font-playfair font-bold text-white tracking-wide">
          Priya's Collection
        </h1>
        <p class="text-white/80 text-lg md:text-xl mt-4 font-light tracking-widest">FASHION CATALOGUE</p>
      </div>
    </div>
  `;

  setTimeout(() => {
    const splash = document.getElementById('splash-screen');
    splash.style.opacity = '0';

    setTimeout(() => {
      showHomepage();
    }, 700);
  }, 1500);
}

// Homepage rendering
function showHomepage() {
  const app = document.getElementById('app');
  app.innerHTML = initHomepage(); // call homepage function
}

// Start splash
initSplashScreen();
