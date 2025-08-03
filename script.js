
      window.addEventListener('load', () => {
      setTimeout(() => {
        const el = document.getElementById('preloader');
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 600);
      }, 2000);
    });