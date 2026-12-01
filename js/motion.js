/**
 * Motion controller using GSAP + ScrollTrigger with reduced-motion support.
 */
export async function initMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    return;
  }

  try {
    let gsap, ScrollTrigger;
    try {
      const [g, st] = await Promise.all([
        import('/node_modules/gsap/index.js'),
        import('/node_modules/gsap/ScrollTrigger.js'),
      ]);
      gsap = g.default;
      ScrollTrigger = st.ScrollTrigger;
    } catch {
      const [g, st] = await Promise.all([
        import('https://cdn.jsdelivr.net/npm/gsap@3.14.2/+esm'),
        import('https://cdn.jsdelivr.net/npm/gsap@3.14.2/ScrollTrigger/+esm'),
      ]);
      gsap = g.default;
      ScrollTrigger = st.ScrollTrigger;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance choreography
    const heroItems = document.querySelectorAll('[data-hero-animate]');
    if (heroItems.length > 0) {
      gsap.from(heroItems, {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // Section reveal animations
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      });
    });

    // Staggered card grids
    document.querySelectorAll('[data-stagger]').forEach((container) => {
      const children = container.children;
      if (!children.length) return;

      gsap.from(children, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          once: true,
        },
      });
    });

    // Subtle floating motion on Hero wave SVG
    const heroWave = document.querySelector('#hero svg');
    if (heroWave) {
      gsap.to(heroWave, {
        y: -10,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    // Interactive spotlight tracking on cards (desktop hover)
    if (window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.solution-card, .eco-node, #essencia [data-stagger] > div').forEach((card) => {
        card.classList.add('spotlight-card');
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--sx', `${e.clientX - rect.left}px`);
          card.style.setProperty('--sy', `${e.clientY - rect.top}px`);
        }, { passive: true });
      });
    }

    // Lightweight Hero particles (shared across all pages with #hero-particles)
    const heroCanvas = document.getElementById('hero-particles');
    if (heroCanvas) {
      const ctx = heroCanvas.getContext('2d');
      let raf = null;
      let onScreen = false;
      const dots = Array.from({ length: 28 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0005,
        vy: (Math.random() - 0.5) * 0.0005,
        r: Math.random() * 1.6 + 0.8,
      }));
      const resize = () => {
        heroCanvas.width = heroCanvas.offsetWidth;
        heroCanvas.height = heroCanvas.offsetHeight;
      };
      const tick = () => {
        if (!onScreen) return;
        const w = heroCanvas.width;
        const h = heroCanvas.height;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(14, 165, 233, 0.45)';
        dots.forEach((d) => {
          d.x = (d.x + d.vx + 1) % 1;
          d.y = (d.y + d.vy + 1) % 1;
          ctx.beginPath();
          ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
          ctx.fill();
        });
        raf = requestAnimationFrame(tick);
      };
      resize();
      window.addEventListener('resize', resize);
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        if (onScreen && !raf) tick();
        if (!onScreen && raf) {
          cancelAnimationFrame(raf);
          raf = null;
        }
      }).observe(heroCanvas);
    }
  } catch (err) {
    console.warn('Motion initialization skipped:', err);
  }
}
