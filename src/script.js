// ==================== SMOOTH SCROLL Y EFECTOS ==================== 

// Añadir clase activa al navegar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Efecto de scroll en navbar
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > lastScrollTop) {
    // Scrolling DOWN
    navbar.style.boxShadow = '0 2px 20px rgba(102, 126, 234, 0.2)';
  } else {
    // Scrolling UP
    navbar.style.boxShadow = 'none';
  }
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Animación de entrada para elementos (Intersection Observer)
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Aplicar observer a elementos
document.querySelectorAll('.card, .skill-card, .stat').forEach(element => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(20px)';
  element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
  observer.observe(element);
});

// Efecto parallax suave
window.addEventListener('mousemove', (e) => {
  const floating = document.querySelector('.floating-box');
  if (floating) {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    floating.style.transform = `translateY(${y * 20 - 10}px) translateX(${x * 20 - 10}px)`;
  }
});

// Contador de estadísticas animado
const animateCounter = (element, target) => {
  let count = 0;
  const increment = target / 30;
  
  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(count);
    }
  }, 50);
};

// Observar elementos de estadísticas
const statObserver = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const h3 = entry.target.querySelector('h3');
      if (h3 && !h3.classList.contains('animated')) {
        h3.classList.add('animated');
        const number = parseInt(h3.textContent);
        animateCounter(h3, number);
      }
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat').forEach(stat => {
  statObserver.observe(stat);
});

// Efecto de ripple en botones
document.querySelectorAll('.cta-button, .card-button').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Efecto de brillo en cards al pasar el ratón
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--y', y + 'px');
  });
});

console.log('✨ Portafolio cargado correctamente');
