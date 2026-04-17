/**
 * ZEDECKS NOTIFIER (v1.0.0)
 * Ultra-Premium Notification System for Zedecks IT
 * Alinhado ao Dogma Zedecks: Glassmorphism, Performance e Elegância.
 */

class ZedecksNotifier {
    constructor() {
        this.container = null;
        // Não inicializamos no constructor para garantir que o DOM esteja pronto
    }

    _ensureContainer() {
        if (!this.container) {
            this.container = document.getElementById('zedecks-notifier-container');
            if (!this.container) {
                this.container = document.createElement('div');
                this.container.id = 'zedecks-notifier-container';
                this.container.className = 'zedecks-notification-container';
                document.body.appendChild(this.container);
            }
        }
    }

    show({ type = 'info', title, message, duration = 6000 }) {
        this._ensureContainer();

        const toast = document.createElement('div');
        toast.className = `zedecks-toast zedecks-toast-${type}`;
        
        const icons = {
            success: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>`,
            error: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>`,
            info: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
        };

        toast.innerHTML = `
            <div class="zedecks-toast-icon">
                ${icons[type]}
            </div>
            <div class="zedecks-toast-content">
                <h4 class="zedecks-toast-title text-gray-900 dark:text-white">${title}</h4>
                <p class="zedecks-toast-message">${message}</p>
            </div>
            <button class="zedecks-toast-close" aria-label="Fechar">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div class="zedecks-toast-progress"></div>
        `;

        // Pre-inserção: Adicionar ao topo para ordem de leitura correta
        if (this.container.firstChild) {
            this.container.insertBefore(toast, this.container.firstChild);
        } else {
            this.container.appendChild(toast);
        }

        // Animação de Entrada (via GSAP se disponível, senão fallback classes)
        if (window.gsap) {
            gsap.to(toast, {
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power4.out"
            });

            // Progress Bar
            const progressBar = toast.querySelector('.zedecks-toast-progress');
            gsap.fromTo(progressBar, { width: '0%' }, {
                width: '100%',
                duration: duration / 1000,
                ease: "linear",
                onComplete: () => this.dismiss(toast)
            });
        } else {
            // Fallback classes se GSAP falhar por algum motivo
            setTimeout(() => {
                toast.style.transform = 'translateX(0)';
                toast.style.opacity = '1';
            }, 10);
            setTimeout(() => this.dismiss(toast), duration);
        }

        // Close Button
        toast.querySelector('.zedecks-toast-close').addEventListener('click', () => {
            this.dismiss(toast);
        });
    }

    dismiss(toast) {
        if (window.gsap) {
            gsap.to(toast, {
                x: 50,
                opacity: 0,
                scale: 0.95,
                duration: 0.5,
                ease: "power3.in",
                onComplete: () => toast.remove()
            });
        } else {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }
    }

    success(title, message) {
        this.show({ type: 'success', title, message });
    }

    error(title, message) {
        this.show({ type: 'error', title, message, duration: 10000 });
    }

    info(title, message) {
        this.show({ type: 'info', title, message });
    }
}

// Global Singleton Instance
window.ZedecksNotifier = new ZedecksNotifier();
