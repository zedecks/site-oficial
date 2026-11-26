{

const header = document.querySelector('#main-header');
const navContainer = document.querySelector('#nav-container');
const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
const closeMenuBtn = document.querySelector('#close-menu-btn');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Cabeçalho Fixo (Sticky Header) reativo a Light/Dark mode
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            if (window.scrollY > 50) {
                header.classList.remove('p-6');
                header.classList.add('p-2');
                navContainer.classList.add('bg-white/95', 'dark:bg-zedecks-dark/95', 'shadow-lg');
                navContainer.classList.remove('bg-white/80', 'dark:bg-zedecks-dark/80');
            } else {
                header.classList.add('p-6');
                header.classList.remove('p-2');
                navContainer.classList.remove('bg-white/95', 'dark:bg-zedecks-dark/95', 'shadow-lg');
                navContainer.classList.add('bg-white/80', 'dark:bg-zedecks-dark/80');
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Alternar Menu Mobile
function toggleMenu() {
    mobileMenu.classList.toggle('translate-x-full');
    document.body.classList.toggle('overflow-hidden');
}

mobileMenuBtn.addEventListener('click', toggleMenu);
closeMenuBtn.addEventListener('click', toggleMenu);

mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});

// --- Inicialização Automófila GSAP (Masterpiece v4.1.0) ---
gsap.registerPlugin(ScrollTrigger);

// Hero Animation Timeline (Premium power4.out & Ambient Parallax)
if (document.getElementById("hero")) {
    const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // 1. Ambient Tech Glow Explosion (Scale & Reveal)
    heroTl.from(".hero-glow", {
        scale: 0.5,
        opacity: 0,
        duration: 4,
        stagger: 0.3,
        ease: "power2.out"
    }, 0)
        // 2. Status Badge Drop-In (Liderança Visual Inicial)
        .from(".hero-badge", {
            y: -20,
            opacity: 0,
            duration: 2,
            ease: "power4.out"
        }, 0.2)
        // 3. Elegance Typography (Stagger nas linhas Título Principal)
        .from(".hero-line", {
            y: 50,
            opacity: 0,
            duration: 2.2,
            stagger: 0.2,
            ease: "power4.out"
        }, 0.4)
        // 4. Description Subtitle (Entrada Suave)
        .from("#hero p", {
            y: 30,
            opacity: 0,
            duration: 2,
            ease: "power4.out"
        }, 0.8)
        // 5. Asymmetrical CTA Buttons Call
        .from("#hero .btn-primary", {
            y: 20,
            opacity: 0,
            duration: 1.8,
            ease: "power4.out",
            clearProps: "all"
        }, 1.1)
        .from("#hero .btn-secondary", {
            y: 20,
            opacity: 0,
            duration: 1.8,
            ease: "power4.out",
            clearProps: "all"
        }, 1.3)
        // 6. Floating 3D Image Reveal (Surge majestosamente de trás e do fundo)
        .from(".hero-image", {
            y: 40,
            scale: 0.95,
            opacity: 0,
            duration: 3,
            ease: "power3.out"
        }, 0.6);

    // --- Loops Ambientais (Premium Background) ---
    // Infinite Floating Effect (Ethereal Vibe)
    gsap.to(".hero-image", {
        y: -15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 3
    });

    // Ambient breathing for Tech Glow
    gsap.to(".hero-glow", {
        scale: 1.05,
        opacity: 0.6,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 3.5
    });
}

// --- Abstract Scroll Elegance (v4.1.1) ---

// 1. Sobre Nós (Fade-Up Institucional de luxo + Timeline Completa)
// Defensivo: verifica cada sub-elemento antes de animar para evitar "GSAP target not found"
if (document.getElementById("sobre")) {
    const sobreSection = document.getElementById("sobre");
    const sobreTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#sobre",
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

    // Helper defensivo: só anima se o elemento existir dentro de #sobre
    const sobreAnimate = (selector, vars, position) => {
        const els = sobreSection.querySelectorAll(selector);
        if (els.length > 0) sobreTl.from(els, vars, position);
    };

    // 1. Imagem Principal (Equipa) - Revelação mais profunda e lenta
    sobreAnimate(".aspect-square", {
        scale: 0.95, y: 60, opacity: 0, duration: 1.8, ease: "power4.out"
    });
    // 2. Títulos ("Quem Somos" e "Mais que uma agência...")
    sobreAnimate("h2, h3", {
        y: 40, opacity: 0, duration: 1.4, stagger: 0.25, ease: "power4.out"
    }, "-=1.2");
    // 3. Parágrafos Descritivos
    sobreAnimate("p", {
        y: 25, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power3.out"
    }, "-=1.0");
    // 4. Bloco de Contadores (Projetos, Suporte, Moçambicano)
    sobreAnimate(".grid-cols-3 > div", {
        y: 30, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power4.out"
    }, "-=0.8");
    // 5. Botão "Conhecer a Nossa Equipa"
    sobreAnimate(".btn-primary", {
        y: 20, opacity: 0, duration: 1, ease: "power3.out", clearProps: "all"
    }, "-=0.6");
}

// 1.5. Contadores Numéricos (Contabilidade Corporate)
const counters = document.querySelectorAll('.counter-value');
if (counters.length > 0) {
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        gsap.to(counter, {
            innerHTML: target,
            duration: 3,
            snap: { innerHTML: 1 },
            ease: "power3.out",
            scrollTrigger: {
                trigger: counter,
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
    });
}

// --- SENIOR FRONTEND ARCHITECT: Animações de Alta Performance (v4.2.3 - v4.2.5) ---
// Regra 1: "Use only GPU-accelerated properties. Avoid CSS transition conflicts."
// Injetamos uma classe global que suspende transições nativas para deixar o GSAP brilhar sem Lag (asfixia de renderização).
const style = document.createElement('style');
style.innerHTML = `.gsap-lock * { transition: none !important; }`;
document.head.appendChild(style);

function initCinematicSection(triggerSelector, timelineFunc) {
    const section = document.querySelector(triggerSelector);
    if (!section) return;

    // Timeline global focada em fluidez e físicas elásticas (Spring Physics)
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: triggerSelector,
            start: "top 80%", // Dispara cedo para suavidade
            toggleActions: "play none none reverse", // Permite rever quando sobe
            onEnter: () => section.classList.add('gsap-lock'), // Bloqueia conflitos Tailwind
            onLeaveBack: () => section.classList.remove('gsap-lock'),
            onComplete: () => {
                section.classList.remove('gsap-lock');
                gsap.set(section.querySelectorAll('*'), { clearProps: "transform" }); // Devolve o 'hover' ao utiliazador
            }
        }
    });

    // Wrapper defensivo: evita "GSAP target not found" em elementos que não existem numa certa sub-página
    const safeTl = {
        from: (selector, vars, position) => {
            const elements = section.querySelectorAll(selector);
            if (elements.length > 0) tl.from(elements, vars, position);
            return safeTl;
        }
    };

    timelineFunc(safeTl, section);
}

// 2. SERVIÇOS (v4.2.3) - Reveleção de Cascada
initCinematicSection("#servicos", (tl, section) => {
    tl.from("h2, h3", {
        y: 50, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power4.out"
    })
        .from("p", {
            y: 20, opacity: 0, duration: 1, ease: "power3.out"
        }, "-=0.8")
        .from("#services-grid > div", {
            y: 80, opacity: 0, duration: 1.4, stagger: 0.12, ease: "back.out(1.2)" // Spring Physics suave
        }, "-=0.6");
});

// 3. PORTFÓLIO / VITRINE (v4.2.4) - Depth Layering
initCinematicSection("#portfolio", (tl, section) => {
    tl.from("h2, h3, p", {
        y: 40, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power4.out"
    })
        .from(".grid > div", {
            scale: 0.9, y: 100, opacity: 0, duration: 1.6, stagger: 0.2, ease: "back.out(1.4)" // Efeito impacto profundo
        }, "-=0.8")
        // Botão final
        .from("a.group", {
            y: 30, opacity: 0, duration: 1, ease: "power3.out"
        }, "-=0.6");
});

// 4. METODOLOGIA (v4.2.4) - Step-by-Step Flow
initCinematicSection("#metodologia", (tl, section) => {
    tl.from("h2, h3, p", {
        y: 40, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power4.out"
    })
        // As cards numeradas entram com escala
        .from(".grid > div", {
            scale: 0.8, y: 50, opacity: 0, duration: 1.2, stagger: 0.2, ease: "back.out(1.5)"
        }, "-=0.8");
});

// 5. CONTACTO & FOOTER (v4.2.5) - Encerramento Épico
initCinematicSection("#contato", (tl, section) => {
    // Esquerda: Textos de contacto (Stagger Rápido)
    tl.from(".md\\:w-1\\/2 .mb-12 > *", {
        x: -40, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out"
    })
        // Direita: Formulário de Briefing (Surge inteiro)
        .from("form", {
            y: 60, opacity: 0, duration: 1.4, ease: "power4.out"
        }, "-=0.8");
});

// 6. LINHA DO TEMPO (v4.3.0) - Odisseia Arquitetónica
function initTimelineOdissey() {
    const section = document.querySelector('#timeline-odyssey');
    if (!section) return;

    // A. Linha de Progresso (Desenho Vertical)
    gsap.to("#timeline-progress-line", {
        height: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: "#timeline-odyssey .relative.max-w-5xl",
            start: "top 60%",
            end: "bottom 80%",
            scrub: 1.5
        }
    });

    // B. Animação de cada Nó (Dot + Card)
    const nodes = document.querySelectorAll('.timeline-node');
    nodes.forEach((node, index) => {
        const dot = node.querySelector('.timeline-dot');
        const dotInner = node.querySelector('.dot-inner');
        const card = node.querySelector('.timeline-card');
        const isLeft = node.querySelector('.md\\:text-right'); // Identifica cartões à esquerda no desktop

        const nodeTl = gsap.timeline({
            scrollTrigger: {
                trigger: node,
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });

        // 1. Activar Dot (Expande e acende)
        nodeTl.to(dot, { 
            borderColor: "rgba(37, 99, 235, 1)", 
            duration: 0.8, 
            ease: "power2.out" 
        });
        
        if (dotInner) {
            nodeTl.to(dotInner, { 
                scale: 1, 
                opacity: 1, 
                duration: 1, 
                ease: "back.out(2)" 
            }, "-=0.4");
        }

        // 2. Revelar Card
        nodeTl.from(card, {
            x: isLeft ? -100 : 100, // Direção baseada na lateral
            opacity: 0,
            scale: 0.9,
            duration: 1.5,
            ease: "power4.out"
        }, "-=0.8");
    });
}

// Iniciar Odisseia
initTimelineOdissey();

initCinematicSection("footer", (tl, section) => {
    tl.from(".container > div > div", {
        y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out"
    })
        .from(".border-t", {
            opacity: 0, duration: 1, ease: "power2.inOut"
        }, "-=0.5");
});

// --- Custom Country Selector Logic ---
const countryTrigger = document.getElementById('country-trigger');
const countryOptions = document.getElementById('country-options');
const selectedFlag = document.getElementById('selected-flag');
const selectedCode = document.getElementById('selected-code');
const hiddenInput = document.getElementById('lead-country');

if (countryTrigger && countryOptions) {
    // Toggle Dropdown
    countryTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        countryOptions.classList.toggle('hidden');
    });

    // Select Option
    document.querySelectorAll('.country-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const value = option.getAttribute('data-value');
            const flag = option.getAttribute('data-flag');

            // Update State
            hiddenInput.value = value;
            selectedFlag.src = `https://hatscripts.github.io/circle-flags/flags/${flag}.svg`;
            selectedCode.textContent = `+${value}`;

            // Close Dropdown
            countryOptions.classList.add('hidden');
        });
    });

    // Close on Click Outside
    document.addEventListener('click', (e) => {
        if (!countryTrigger.contains(e.target) && !countryOptions.contains(e.target)) {
            countryOptions.classList.add('hidden');
        }
    });
}

// --- Limpeza de motor WhatsApp legatário executada ---

// --- Theme Toggle System (v1.12.0) ---

function setTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    try {
        localStorage.setItem('zedecks-theme', theme);
    } catch (e) {
        // Fallback defensivo para armazenamento local
    }

    // Ícones do alternador de tema
    const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`;
    const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-tech-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;

    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
        btn.setAttribute('aria-label', theme === 'dark' ? 'Ativar Modo Claro' : 'Ativar Modo Escuro');
        btn.setAttribute('title', theme === 'dark' ? 'Alternar para Modo Claro' : 'Alternar para Modo Escuro');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    let savedTheme = 'dark';
    try {
        savedTheme = localStorage.getItem('zedecks-theme') || 'dark';
    } catch (e) {
        savedTheme = 'dark';
    }
    setTheme(savedTheme);

    document.querySelectorAll('.theme-toggle').forEach(btn => {
        if (!btn.dataset.themeBound) {
            btn.dataset.themeBound = 'true';
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const isDark = document.documentElement.classList.contains('dark');
                setTheme(isDark ? 'light' : 'dark');
            });
        }
    });

    // Auto update copyright year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- Init Hero 3D Carousel (v2.0.2) ---
    initHeroCarousel();
    // --- Global Refresh (v4.3.5) ---
    // Recalcular gatilhos após ajustes de layout responsivo
    ScrollTrigger.refresh();
});

// --- Hero Carousel Controller (v2.0.2 Quantum Transition) ---
// --- Hero Carousel Controller (v3.0.0 Interativo) ---
const heroData = {
    tech: {
        index: 0,
        badge: "Parceiro Tecnológico Estratégico →",
        title: '<span class="inline-block hero-line">Ecossistema</span> <br class="hidden md:block" /> <span class="bg-gradient-to-r from-tech-blue to-emerald-400 bg-clip-text text-transparent hero-line">Inteligente</span>',
        desc: "Construímos a fundação tecnológica que sustenta o seu crescimento, desde automação avançada até Cloud Computing de elite.",
        primaryCTA: { text: "Iniciar Projeto", url: "#contato", onclick: "switchContactTab('briefing')" },
        secondaryCTA: { text: "Contacto Rápido", url: "#contato", onclick: "switchContactTab('contato')" }
    },
    acc: {
        index: 1,
        badge: "Gestão Financeira & Fiscal →",
        title: '<span class="inline-block hero-line">Contabilidade</span> <br class="hidden md:block" /> <span class="bg-gradient-to-r from-tech-blue to-blue-600 bg-clip-text text-transparent hero-line">Inteligente</span>',
        desc: "Consultoria fiscal, auditoria e outsourcing contabilístico com suporte tecnológico para máxima precisão e conformidade legal.",
        primaryCTA: { text: "Solicitar Proposta", url: "#contato", onclick: "switchContactTab('briefing')" },
        secondaryCTA: { text: "Dúvidas Fiscais", url: "#contato", onclick: "switchContactTab('contato')" }
    },
    mkt: {
        index: 2,
        badge: "Crescimento & Performance →",
        title: '<span class="inline-block hero-line">Marketing</span> <br class="hidden md:block" /> <span class="bg-gradient-to-r from-emerald-400 to-tech-blue bg-clip-text text-transparent hero-line">Estratégico</span>',
        desc: "Posicionamento digital, tráfego pago e gestão de marca para conectar o seu negócio com os clientes certos e impulsionar vendas.",
        primaryCTA: { text: "Impulsionar Agora", url: "#contato", onclick: "switchContactTab('briefing')" },
        secondaryCTA: { text: "Consultoria Grátis", url: "#contato", onclick: "switchContactTab('contato')" }
    }
};

let heroInterval;
let currentHeroScene = 0;

function initHeroCarousel() {
    const scenes = document.querySelectorAll('.hero-scene');
    if (!scenes.length) return;

    const intervalTime = 8000;
    const baseTransition = ['transition-all', 'duration-[2500ms]', 'ease-[cubic-bezier(0.25,0.1,0.25,1)]', 'transform'];
    const stateActive = ['opacity-100', 'scale-100', 'blur-none', 'rotate-0'];
    const stateExit = ['opacity-0', 'scale-125', 'blur-xl', 'rotate-6'];
    const stateEnter = ['opacity-0', 'scale-75', 'blur-xl', '-rotate-6'];

    // Setup inicial
    scenes.forEach((scene, index) => {
        scene.classList.add(...baseTransition);
        scene.classList.remove('opacity-0');
        if (index === 0) scene.classList.add(...stateActive);
        else scene.classList.add(...stateEnter);
    });

    // Função de Troca de Cena (Visual 3D)
    window.switchHeroScene = (index) => {
        const outScene = scenes[currentHeroScene];
        if (!outScene) return;
        
        outScene.classList.remove(...stateActive);
        outScene.classList.add(...stateExit);

        currentHeroScene = index;
        const inScene = scenes[currentHeroScene];

        if (inScene) {
            inScene.classList.remove(...baseTransition, ...stateExit);
            inScene.classList.add(...stateEnter);
            void inScene.offsetWidth;
            inScene.classList.add(...baseTransition);
            inScene.classList.remove(...stateEnter);
            inScene.classList.add(...stateActive);
        }
        
        // Sincronizar UI Ativa
        updateTriadeUI(index);
    };

    // Função de Loop (Garantir Rotação Infinita)
    const startLoop = () => {
        if (heroInterval) clearInterval(heroInterval);
        heroInterval = setInterval(() => {
            const types = ['tech', 'acc', 'mkt'];
            let nextIndex = (currentHeroScene + 1) % types.length;
            window.changeHeroPillar(types[nextIndex], true);
        }, intervalTime);
    };

    // Iniciar
    startLoop();

    // Expor função de troca completa
    window.changeHeroPillar = (type, isAuto = false) => {
        const data = heroData[type];
        if (!data || (currentHeroScene === data.index && !isAuto)) return;

        if (!isAuto) {
            clearInterval(heroInterval);
            // Reinicia o loop após 15s de inatividade manual se desejar, 
            // mas por agora vamos deixar parado para o user explorar.
        }

        // 1. Animar Saída de Texto
        const elements = ['#hero-badge-text', '#hero-title', '#hero-desc', '#hero-cta-primary', '#hero-cta-secondary'];
        elements.forEach(id => {
            const el = document.querySelector(id);
            if (el) {
                el.classList.add('hero-content-hidden');
            }
        });

        setTimeout(() => {
            // 2. Atualizar Conteúdo
            document.getElementById('hero-badge-text').textContent = data.badge;
            document.getElementById('hero-title').innerHTML = data.title;
            document.getElementById('hero-desc').innerHTML = data.desc;
            
            const pBtn = document.getElementById('hero-cta-primary');
            pBtn.querySelector('span').textContent = data.primaryCTA.text;
            pBtn.href = data.primaryCTA.url;

            const sBtn = document.getElementById('hero-cta-secondary');
            sBtn.textContent = data.secondaryCTA.text;
            sBtn.setAttribute('onclick', data.secondaryCTA.onclick);

            // 3. Trocar Cena 3D
            window.switchHeroScene(data.index);

            // 4. Animar Entrada de Texto
            elements.forEach(id => {
                const el = document.querySelector(id);
                if (el) {
                    el.classList.remove('hero-content-hidden');
                    // Trigger GSAP re-reveal for premium effect
                    if (id === '#hero-title') {
                         gsap.from(el.querySelectorAll('.hero-line'), {
                             y: 20, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out"
                         });
                    }
                }
            });
        }, 400);
    };

    function updateTriadeUI(index) {
        const ids = ['core-tech', 'core-acc', 'core-mkt'];
        ids.forEach((id, i) => {
            const el = document.getElementById(id);
            if (el) {
                if (i === index) el.classList.add('core-active');
                else el.classList.remove('core-active');
            }
        });
    }

    // Bind Listeners
    document.getElementById('core-tech')?.addEventListener('click', () => window.changeHeroPillar('tech'));
    document.getElementById('core-acc')?.addEventListener('click', () => window.changeHeroPillar('acc'));
    document.getElementById('core-mkt')?.addEventListener('click', () => window.changeHeroPillar('mkt'));
    
    // Set inicial
    updateTriadeUI(0);
}



// --- Animated Testimonials (v2.0.8) ---
const testimonialsData = [
    {
        name: "Carlos Bila",
        designation: "Diretor Clínico - MediCare MZ",
        quote: "A digitalização dos nossos processos internos pela Zedecks IT reduziu o nosso tempo de atendimento e otimizou a gestão local. A contabilidade e a gestão de IT estão num patamar de excelência.",
        src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Ana Lúcia",
        designation: "CEO - AgroDistribuição Lda",
        quote: "O nível de suporte corporativo que recebemos é incomparável. Desde a infraestrutura de redes até à gestão fiscal do nosso ERP, a Zedecks provou ser o parceiro tecnológico definitivo.",
        src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Amadeu Silva",
        designation: "Founder - LogisTech MZ",
        quote: "Precisávamos de uma infraestrutura robusta e segura para os nossos dados. A Zedecks entregou uma solução em cloud perfeitamente alinhada e um serviço de consultoria formidável que nos permite crescer sem limites.",
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

const testStack = document.getElementById('testimonials-image-stack');
const testName = document.getElementById('test-name');
const testDesignation = document.getElementById('test-designation');
const testQuote = document.getElementById('test-quote');
const testPrevBtn = document.getElementById('test-prevBtn');
const testNextBtn = document.getElementById('test-nextBtn');

if (testStack) {
    let activeTestIndex = 0;

    const renderTestimonials = () => {
        // Clear Stack
        testStack.innerHTML = '';

        // Loop backwards to ensure proper z-index stacking
        [...testimonialsData].reverse().forEach((test, reversedIndex) => {
            const index = testimonialsData.length - 1 - reversedIndex;
            const isActive = index === activeTestIndex;
            const randomRotate = isActive ? 0 : (Math.random() * 20 - 10); // Between -10 and 10 deg

            const imgEl = document.createElement('img');
            imgEl.src = test.src;
            imgEl.alt = test.name;
            imgEl.draggable = false;

            // Core Classes
            imgEl.className = `absolute w-64 h-80 md:w-80 md:h-96 rounded-2xl object-cover shadow-2xl border-4 border-white dark:border-gray-800 transition-all duration-700 ease-in-out cursor-pointer origin-bottom`;

            // Apply Framer-Motion like states
            if (isActive) {
                imgEl.style.zIndex = Math.max(10, testimonialsData.length + 5);
                imgEl.style.transform = `scale(1) rotate(0deg) translateY(0)`;
                imgEl.style.opacity = '1';
            } else {
                imgEl.style.zIndex = testimonialsData.length - reversedIndex;
                imgEl.style.transform = `scale(0.9) rotate(${randomRotate}deg) translateY(20px)`;
                imgEl.style.opacity = '0.4';
            }

            // On click random card, make it active
            imgEl.addEventListener('click', () => {
                activeTestIndex = index;
                renderTestimonials();
            });

            testStack.appendChild(imgEl);
        });

        // Split text animation effect for content
        const activeTest = testimonialsData[activeTestIndex];

        testName.style.opacity = '0';
        testDesignation.style.opacity = '0';
        testQuote.style.opacity = '0';
        testQuote.style.transform = 'translateY(10px)';

        setTimeout(() => {
            testName.textContent = activeTest.name;
            testDesignation.textContent = activeTest.designation;
            testQuote.textContent = `"${activeTest.quote}"`;

            testName.style.transition = 'opacity 0.4s ease';
            testDesignation.style.transition = 'opacity 0.4s ease 0.1s';
            testQuote.style.transition = 'all 0.5s ease 0.2s';

            testName.style.opacity = '1';
            testDesignation.style.opacity = '1';
            testQuote.style.transform = 'translateY(0)';
            testQuote.style.opacity = '1';
        }, 300);
    };

    // Controls
    if (testNextBtn && testPrevBtn) {
        testNextBtn.addEventListener('click', () => {
            activeTestIndex = (activeTestIndex + 1) % testimonialsData.length;
            renderTestimonials();
        });

        testPrevBtn.addEventListener('click', () => {
            activeTestIndex = (activeTestIndex - 1 + testimonialsData.length) % testimonialsData.length;
            renderTestimonials();
        });
    }

    // Init
    renderTestimonials();
}

// --- Tabs Contato vs Briefing (v3.1.5) ---
window.switchContactTab = function (tabId) {
    const btnContato = document.getElementById('tab-btn-contato');
    const btnBriefing = document.getElementById('tab-btn-briefing');
    const panelContato = document.getElementById('panel-contato');
    const panelBriefing = document.getElementById('panel-briefing');

    if (!btnContato || !btnBriefing || !panelContato || !panelBriefing) {
        console.warn('Elements for switchContactTab not found. This is expected if not on the Homepage.');
        return;
    }

    if (tabId === 'contato') {
        btnContato.className = "tab-contact-btn px-6 py-2 rounded-full text-sm font-bold bg-tech-blue text-white shadow-md transition-all active:scale-95";
        btnBriefing.className = "tab-contact-btn px-6 py-2 rounded-full text-sm font-bold bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-tech-blue transition-all active:scale-95";

        panelContato.classList.remove('hidden');
        panelBriefing.classList.add('hidden');
    } else {
        btnBriefing.className = "tab-contact-btn px-6 py-2 rounded-full text-sm font-bold bg-tech-blue text-white shadow-md transition-all active:scale-95";
        btnContato.className = "tab-contact-btn px-6 py-2 rounded-full text-sm font-bold bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-tech-blue transition-all active:scale-95";

        panelBriefing.classList.remove('hidden');
        panelContato.classList.add('hidden');
    }
};

// Event Listeners Default para as Tabs
document.addEventListener('DOMContentLoaded', () => {
    const btnContato = document.getElementById('tab-btn-contato');
    const btnBriefing = document.getElementById('tab-btn-briefing');
    if (btnContato) btnContato.addEventListener('click', () => switchContactTab('contato'));
    if (btnBriefing) btnBriefing.addEventListener('click', () => switchContactTab('briefing'));

    // Suporte para redirecionamento externo (v4.2.0)
    // Exemplo: index.html?contact=briefing#contato
    const urlParams = new URLSearchParams(window.location.search);
    const contactParam = urlParams.get('contact');
    if (contactParam) {
        setTimeout(() => {
            switchContactTab(contactParam);
        }, 500); // Delay para garantir renderização do DOM
    }
});

// --- Motor Core de Roteamento de Formulários (Email: FormSubmit + Notificação Webhook WPP Silenciosa) ---
window.sendZedecksForm = async function (formType, formElement) {
    const submitBtn = formElement.querySelector('button[type="submit"]');
    const ogText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>A processar envio...</span>';
    submitBtn.disabled = true;

    // Recolha e Serialização Inteligente do Formulário
    const dataObj = {
        _subject: `Zedecks IT - Nova Lead ${formType}`,
        _cc: "iradoweck@gmail.com",
        _captcha: "false"
    };

    const inputs = formElement.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if (input.type === 'submit' || input.type === 'button') return;

        // Identificar Nomes das Labels
        let labelText = input.name || input.placeholder || 'Campo Requerido';

        // Estratégias de deteção de label (Tenta encontrar a etiqueta do Tailwind parent block)
        const labelEl = input.closest('div') ? input.closest('div').querySelector('label') : null;
        if (labelEl) labelText = labelEl.innerText.trim();

        if (input.type === 'checkbox') {
            if (input.checked) {
                const labelParent = input.closest('label');
                const span = labelParent ? labelParent.querySelector('span.font-bold') : null;
                const val = span ? span.innerText.trim() : input.value;
                if (!dataObj['ServicosSelecionados']) dataObj['ServicosSelecionados'] = [];
                dataObj['ServicosSelecionados'].push(val);
            }
        } else if (input.value) {
            let finalValue = input.value;
            
            // Validação e normalização UX Frontend
            if (labelText.toLowerCase().includes('nome')) {
                // Remove números do nome e força Title Case
                finalValue = finalValue.replace(/[0-9]/g, '')
                                       .split(' ')
                                       .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
                                       .join(' ')
                                       .trim();
            }
            dataObj[labelText] = finalValue;
        }
    });

    if (dataObj['ServicosSelecionados']) {
        dataObj['ServicosSelecionados'] = dataObj['ServicosSelecionados'].join(', ');
    }

    // Caso de uso: o prefixo do país no form Contacto Regular
    const phoneInput = formElement.querySelector('#lead-phone');
    if (phoneInput && formType === 'Contato Rapido') {
        const countryCode = document.getElementById('selected-code') ? document.getElementById('selected-code').innerText : '+258';
        dataObj['Telefone'] = countryCode + ' ' + phoneInput.value;
    }

    try {
        // 1. Backend PHP Nativo Zedecks (Seguro & Anti-Spam)
        const response = await fetch('./php/process_mail.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(dataObj)
        });
        const result = await response.json();

        if (!result.success || !response.ok) {
            window.ZedecksNotifier.error("Zedecks Firewall", result.message || "A sua mensagem foi rejeitada pelos protocolos de segurança.");
        } else {

        }
    } catch (e) {
        window.ZedecksNotifier.error("Falha de Conexão", "Ocorreu uma falha na comunicação com o servidor. A nossa equipa técnica foi alertada automaticamente.");
    }

    submitBtn.innerHTML = ogText;
    submitBtn.disabled = false;
    return true;
}

// Handler de Ligação: Formulário Mensagem Rápida
document.addEventListener('DOMContentLoaded', () => {
    const leadForm = document.getElementById('lead-form');
    if (leadForm) {
        leadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await sendZedecksForm('Contato Rapido', leadForm);
            window.ZedecksNotifier.success("Mensagem Recebida", "A sua mensagem foi canalisada para o nosso ecossistema. Entraremos em contacto brevemente!");
            leadForm.reset();
        });
    }
});

// UX em Tempo Real: Limpeza Imediata de Inputs (Silent Masking)
document.addEventListener('DOMContentLoaded', () => {
    const allInputs = document.querySelectorAll('input');
    
    allInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const nameLabel = (input.name || input.id || '').toLowerCase();
            const parentLabel = input.closest('div') ? input.closest('div').innerText.toLowerCase() : '';
            
            // Campo de Nome Pessoal (ignorar campos de empresa)
            const isPersonalName = (nameLabel.includes('nome') || parentLabel.includes('nome')) && !nameLabel.includes('empresa') && !parentLabel.includes('empresa');
            
            if (isPersonalName) {
                // Remove qualquer coisa que não seja letra ou espaço (sem avisos)
                let cleanVal = e.target.value.replace(/[^A-Za-zÀ-ú\s]/g, '');
                
                // Formatar para Iniciais Maiúsculas enquanto escreve
                e.target.value = cleanVal.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
            }
            
            // Campo de Telefone: Remover letras instantaneamente
            if (nameLabel.includes('phone') || nameLabel.includes('telefone') || input.type === 'tel' || parentLabel.includes('whatsapp')) {
                e.target.value = e.target.value.replace(/[^0-9+\s]/g, '');
            }
        });
    });
});

// --- Briefing Multi-Step Form Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const briefingForm = document.getElementById('briefing-form');
    if (!briefingForm) return;

    const steps = document.querySelectorAll('.briefing-step');
    const nextBtns = document.querySelectorAll('.next-step-btn');
    const prevBtns = document.querySelectorAll('.prev-step-btn');
    const progressBar = document.getElementById('briefing-progress');
    let currentStep = 0;

    function updateBriefingUI() {
        steps.forEach((step, index) => {
            if (index === currentStep) {
                step.classList.remove('hidden');
                step.classList.add('animate-fade-in-up');
            } else {
                step.classList.add('hidden');
                step.classList.remove('animate-fade-in-up');
            }
        });

        // Progresso: 16%, 33%, 50%, 66%, 83%, 100%
        const percentages = ['16%', '33%', '50%', '66%', '83%', '100%'];
        if (progressBar) progressBar.style.width = percentages[currentStep];

        // Scroll Smooth back to form top
        if (currentStep > 0) {
            briefingForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentInputs = steps[currentStep].querySelectorAll('input[required], select[required], textarea[required]');
            let isValid = true;
            
            currentInputs.forEach(input => {
                if (!input.value || !input.checkValidity()) {
                    isValid = false;
                    input.classList.add('border-red-500');
                    if (!input.value) {
                        // Empty field error
                    } else {
                        // Let the browser show native invalid format alert (like missing @ in email)
                        input.reportValidity();
                    }
                } else {
                    input.classList.remove('border-red-500');
                }
            });

            if (isValid && currentStep < steps.length - 1) {
                currentStep++;
                updateBriefingUI();
            }
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                updateBriefingUI();
            }
        });
    });

    // Submissão do Briefing Complexo
    briefingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        await window.sendZedecksForm('Briefing Multistep', briefingForm);

        window.ZedecksNotifier.success("Architectural Odyssey", "Briefing submetido com sucesso. Os nossos arquitetos já iniciaram a análise de viabilidade do seu projeto.");
        briefingForm.reset();
        currentStep = 0;
        updateBriefingUI();
        switchContactTab('contato'); // Retornar UI Base
    });
});

// --- DOGMA v0.0.4: MOTOR DE PARTÍCULAS (Sistema de Background Global) ---
// Comentários em Português MZ: Garantindo consistência e performance.

function initDogmaParticles() {
    if (typeof particlesJS === 'undefined') {
        return;
    }

    const isMobile = window.innerWidth < 768;
    const particleDensity = isMobile ? 40 : 80;

    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": particleDensity,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#00c2ff"
            },
            "shape": {
                "type": "circle"
            },
            "opacity": {
                "value": 0.5,
                "random": false
            },
            "size": {
                "value": 3,
                "random": true
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#00c2ff",
                "opacity": 0.4,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 2,
                "direction": "none",
                "random": false,
                "straight": false,
                "out_mode": "out",
                "bounce": false
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "grab"
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },
            "modes": {
                "grab": {
                    "distance": 140,
                    "line_linked": {
                        "opacity": 1
                    }
                },
                "push": {
                    "particles_nb": 4
                }
            }
        },
        "retina_detect": true
    });
}

// Inicializar Dogma quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    initDogmaParticles();
    
    // Iniciar Motor de Portfólio se estivermos na página correta
    if (document.getElementById('projects-grid')) {
        initPortfolioExperience();
    }
});

/**
 * --- PORTFOLIO EXPERIENCE ENGINE (v5.0.0) ---
 * Gestão de filtragem dinâmica e animações imersivas GSAP.
 */
function initPortfolioExperience() {
    const grid = document.getElementById('projects-grid');
    const cards = document.querySelectorAll('.portfolio-card');
    const filters = document.querySelectorAll('.portfolio-filter');

    // 1. Reveal Inicial Portfólio
    const portTl = gsap.timeline({ defaults: { ease: "power4.out" } });
    
    portTl.from(".hero-badge", { y: -20, opacity: 0, duration: 1.2 })
          .from(".hero-line", { y: 50, opacity: 0, duration: 1.5, stagger: 0.2 }, "-=0.8")
          .from("#hero-desc", { y: 30, opacity: 0, duration: 1.2 }, "-=1")
          .from(".portfolio-filter", { y: 20, opacity: 0, duration: 0.8, stagger: 0.05 }, "-=0.8")
          .from(cards, { 
              y: 60, opacity: 0, duration: 1.2, stagger: 0.1, 
              scrollTrigger: {
                  trigger: grid,
                  start: "top 85%"
              }
          }, "-=0.4");

    // 2. Lógica de Filtragem (Dogma Fast-Switch)
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            // Atualizar UI de Botões
            filters.forEach(f => f.classList.remove('active', 'bg-tech-blue', 'text-white'));
            filters.forEach(f => f.classList.add('border-gray-200', 'dark:border-white/10', 'dark:text-gray-400'));
            
            btn.classList.add('active', 'bg-tech-blue', 'text-white');
            btn.classList.remove('border-gray-200', 'dark:border-white/10', 'dark:text-gray-400');

            // Animar Saída -> Filtrar -> Animar Entrada
            gsap.to(cards, {
                scale: 0.9,
                opacity: 0,
                duration: 0.3,
                stagger: 0.02,
                onComplete: () => {
                    cards.forEach(card => {
                        const categories = card.getAttribute('data-category').split(' ');
                        if (filter === 'all' || categories.includes(filter)) {
                            card.classList.remove('hidden');
                        } else {
                            card.classList.add('hidden');
                        }
                    });

                    // Reveal dos itens filtrados
                    const visibleCards = Array.from(cards).filter(c => !c.classList.contains('hidden'));
                    gsap.to(visibleCards, {
                        scale: 1,
                        opacity: 1,
                        duration: 0.6,
                        stagger: 0.08,
                        ease: "back.out(1.2)"
                    });
                }
            });
        });
    });

    // 3. ScrollReveal para Case Highlight & CTA
    initCinematicSection("section.bg-gray-50", (tl) => {
        tl.from(".pipeline-stage h2, .pipeline-stage p", {
            y: 40, opacity: 0, duration: 1.2, stagger: 0.2
        })
        .from(".grid-cols-2 > div", {
            scale: 0.8, opacity: 0, duration: 1, stagger: 0.2
        }, "-=0.8")
        .from(".relative.pipeline-stage", {
            x: 50, opacity: 0, duration: 1.5
        }, "-=1");
    });
    
    // 4. Iniciar Interações Ultra-Premium (v0.1.8)
    initUltraPremiumInteractions();
}

/**
 * --- ULTRA-PREMIUM INTERACTION ENGINE ---
 * Lógica para Magnetic Buttons, Spotlight Glow e Paralaxe de Fundo.
 */
function initUltraPremiumInteractions() {
    // A. Magnetic Effect (Dogma Physics)
    const magneticElements = document.querySelectorAll('.magnetic-target');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const speed = el.getAttribute('data-magnetic-speed') || 0.35;
            const rect = el.getBoundingClientRect();
            // Usar coordenadas relativas consistentes
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (e.clientX - centerX) * speed;
            const deltaY = (e.clientY - centerY) * speed;
            
            gsap.to(el, {
                x: deltaX,
                y: deltaY,
                duration: 0.8, // Damping aumentado para v0.1.8-fix
                ease: "power2.out", // Suavidade extra para ecrãs High-Refresh
                overwrite: "auto"
            });
        });

        el.addEventListener('mouseleave', () => {
            gsap.to(el, {
                x: 0,
                y: 0,
                duration: 1.2, // Retorno mais elegante (Dogma Physics)
                ease: "elastic.out(1.1, 0.4)",
                overwrite: "auto"
            });
        });
    });

    // B. Spotlight Glow for Cards
    const glowContainers = document.querySelectorAll('.glow-container');
    
    glowContainers.forEach(container => {
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            container.style.setProperty('--x', `${x}px`);
            container.style.setProperty('--y', `${y}px`);
        });
    });

    // C. Digital Ether Background Parallax
    const orbs = document.querySelectorAll(".ether-orb");
    if (orbs.length > 0) {
        gsap.to(orbs, {
            y: (i) => (i + 1) * 80,
            x: (i) => (i % 2 === 0) ? 30 : -30,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 2 // Scrub mais lento para efeito flutuante
            }
        });
    }

    // D. Cinematic Case Parallax
    if (document.querySelector('.aspect-video')) {
        gsap.to(".aspect-video span", {
            y: -30,
            opacity: 0.3,
            scrollTrigger: {
                trigger: ".aspect-video",
                start: "top 80%",
                scrub: true
            }
        });
    }
}

    // E. GSAP Global Cleanup (UX Audit Memory Leak Fix)
    window.addEventListener('beforeunload', () => {
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.killAll();
        }
        if (typeof gsap !== 'undefined') {
            gsap.killTweensOf('*');
        }
    });
}
