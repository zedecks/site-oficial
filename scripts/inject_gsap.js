const fs = require('fs');

const gsapCode = `

// --- SENIOR FRONTEND ARCHITECT: Zedecks IT - v2.2 (Sobre Nós Premium GSAP) ---
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('sobre-nos-main')) {
        // 1. Reveal Elements (Textos e Títulos)
        gsap.utils.toArray('.sn-reveal, .sn-reveal-title').forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                y: 40,
                opacity: 0,
                duration: 1.2,
                ease: 'power4.out'
            });
        });

        // 2. Metrics Stagger (Números Massivos)
        gsap.from('.sn-stagger', {
            scrollTrigger: {
                trigger: '#manifesto',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            x: 30,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'back.out(1.2)'
        });

        // 3. Culture Pillars Stagger (Missão, Visão, Valores)
        gsap.from('.sn-stagger-pillar', {
            scrollTrigger: {
                trigger: '#cultura',
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // 4. Imagens e Fotos de Fundo com Reveal Profundo
        gsap.from('.sn-foto', {
            scrollTrigger: {
                trigger: '#cultura',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 60,
            opacity: 0,
            duration: 1.5,
            stagger: 0.2,
            ease: 'power4.out'
        });

        // 5. Liderança (Equipa Reveal)
        gsap.from('.sn-team', {
            scrollTrigger: {
                trigger: '#lideranca',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 1.4,
            stagger: 0.25,
            ease: 'power4.out'
        });

        // 6. Contadores Massivos (Animar numerais de +3 a +10)
        const snCounters = document.querySelectorAll('.sn-numero');
        snCounters.forEach(counter => {
            let text = counter.innerHTML;
            let isPlusStart = text.startsWith('+');
            let isPlusEnd = text.endsWith('+');
            let target = parseInt(text.replace('+', ''));
            if(target){
                gsap.fromTo(counter, 
                    { innerHTML: 0 },
                    {
                        innerHTML: target,
                        duration: 2.5,
                        snap: { innerHTML: 1 },
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: counter,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse'
                        },
                        onUpdate: function() {
                            let current = Math.round(this.targets()[0].innerHTML);
                            this.targets()[0].innerHTML = (isPlusStart ? '+' : '') + current + (isPlusEnd ? '+' : '');
                        }
                    }
                );
            }
        });
    }
});
`;

fs.appendFileSync(path.join(__dirname, '..', 'js', 'app_motion.js'), gsapCode, 'utf8');
console.log('GSAP injetado via script seguro.');
