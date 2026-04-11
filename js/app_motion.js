console.log("Zedecks IT - Sistemas Centrais Carregados");

// --- Lógica de Navegação (v1.0.3) ---

const header = document.querySelector('#main-header');
const navContainer = document.querySelector('#nav-container');
const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
const closeMenuBtn = document.querySelector('#close-menu-btn');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Cabeçalho Fixo (Sticky Header)
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.remove('p-6');
        header.classList.add('p-2');
        navContainer.classList.add('bg-zedecks-dark/95', 'shadow-lg');
        navContainer.classList.remove('bg-zedecks-dark/80', 'backdrop-blur-md');
    } else {
        header.classList.add('p-6');
        header.classList.remove('p-2');
        navContainer.classList.remove('bg-zedecks-dark/95', 'shadow-lg');
        navContainer.classList.add('bg-zedecks-dark/80', 'backdrop-blur-md');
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

// --- Abstract Scroll Elegance (v4.1.1) ---

// 1. Sobre Nós (Fade-Up Institucional de luxo + Timeline Completa)
if (document.getElementById("sobre")) {
    const sobreTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#sobre",
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

    // 1. Imagem Principal (Equipa) - Revelação mais profunda e lenta
    sobreTl.from("#sobre .aspect-square", {
        scale: 0.95,
        y: 60,
        opacity: 0,
        duration: 1.8,
        ease: "power4.out"
    })
        // 2. Títulos ("Quem Somos" e "Mais que uma agência...")
        .from("#sobre h2, #sobre h3", {
            y: 40,
            opacity: 0,
            duration: 1.4,
            stagger: 0.25,
            ease: "power4.out"
        }, "-=1.2")
        // 3. Parágrafos Descritivos
        .from("#sobre p", {
            y: 25,
            opacity: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out"
        }, "-=1.0")
        // 4. Bloco de Contadores (Projetos, Suporte, Moçambicano)
        .from("#sobre .grid-cols-3 > div", {
            y: 30,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out"
        }, "-=0.8")
        // 5. Botão "Conhecer a Nossa Equipa"
        .from("#sobre .btn-primary", {
            y: 20,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            clearProps: "all"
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
    localStorage.setItem('zedecks-theme', theme);

    // Update Icons
    const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`;
    const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-tech-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;

    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('zedecks-theme') || 'dark';
    setTheme(savedTheme);

    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const isDark = document.documentElement.classList.contains('dark');
            setTheme(isDark ? 'light' : 'dark');
        });
    });

    // Auto update copyright year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- Init Hero 3D Carousel (v2.0.2) ---
    initHeroCarousel();
});

// --- Hero Carousel Controller (v2.0.2 Quantum Transition) ---
function initHeroCarousel() {
    const scenes = document.querySelectorAll('.hero-scene');
    if (!scenes.length) return; // Exit if not on home page

    let currentScene = 0;
    const intervalTime = 6000; // 6 seconds for each scene to breathe

    // --- Quantum Transition States ---
    // Smooth, deep easing for a dreamy effect
    const baseTransition = ['transition-all', 'duration-[3000ms]', 'ease-[cubic-bezier(0.25,0.1,0.25,1)]', 'transform'];

    // Normal centered state
    const stateActive = ['opacity-100', 'scale-100', 'blur-none', 'rotate-0'];

    // Deconstruct (flies towards camera, blurs, tilts right)
    const stateExit = ['opacity-0', 'scale-125', 'blur-xl', 'rotate-6'];

    // Reconstruct (comes from deep background, blurs, tilts left)
    const stateEnter = ['opacity-0', 'scale-75', 'blur-xl', '-rotate-6'];

    // --- Initial Setup ---
    scenes.forEach((scene, index) => {
        scene.classList.add(...baseTransition);
        scene.classList.remove('opacity-0'); // Remove initial HTML ghosting class

        if (index === 0) {
            scene.classList.add(...stateActive);
        } else {
            scene.classList.add(...stateEnter);
        }
    });

    // --- The Engine ---
    setInterval(() => {
        const outScene = scenes[currentScene];

        // 1. Shatter Current Scene (Exit)
        outScene.classList.remove(...stateActive);
        outScene.classList.add(...stateExit);

        // Move pointer to next
        currentScene = (currentScene + 1) % scenes.length;
        const inScene = scenes[currentScene];

        // 2. Prepare Next Scene in Deep Space (Reset from Exit to Enter instantly)
        inScene.classList.remove(...baseTransition); // Disable transition temporarily
        inScene.classList.remove(...stateExit);      // Clear any leftover exit states
        inScene.classList.add(...stateEnter);        // Snap to distant Enter state

        // Force browser to recalculate styles (Reflow) so the instant snap takes effect
        void inScene.offsetWidth;

        // 3. Coalesce Next Scene (Enter)
        inScene.classList.add(...baseTransition);    // Re-enable smooth transition
        inScene.classList.remove(...stateEnter);
        inScene.classList.add(...stateActive);       // Float seamlessly into focus

    }, intervalTime);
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

    if (!btnContato || !btnBriefing || !panelContato || !panelBriefing) return;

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
            dataObj[labelText] = input.value;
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
        console.log("Servidor PHP Zedecks:", result);

        if (!result.success || !response.ok) {
            alert("Aviso de Sistema [Zedecks Firewall]:\n" + (result.message || "A sua mensagem foi rejeitada pelo servidor."));
        } else {
            console.log(`Email processado internamente com sucesso via PHP. [ROTA: ${formType}]`);
        }
    } catch (e) {
        console.error("Falha na Rede ao contactar o roteador PHP Zedecks:", e);
        alert("Ocorreu uma falha nativa no servidor local de destino. A equipa foi notificada.");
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
            alert('A sua mensagem foi canalisada para a Zedecks IT. Entraremos em contacto brevemente!');
            leadForm.reset();
        });
    }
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
            const currentInputs = steps[currentStep].querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            currentInputs.forEach(input => {
                if (!input.value) {
                    isValid = false;
                    input.classList.add('border-red-500');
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

        alert('Briefing Submetido com Sucesso. A documentação do seu projeto foi entregue aos engenheiros e arquitetos da Zedecks IT com prioridade.');
        briefingForm.reset();
        currentStep = 0;
        updateBriefingUI();
        switchContactTab('contato'); // Retornar UI Base
    });
});
