/* ========================================
   PORTFÓLIO - ARQUIVO JAVASCRIPT PRINCIPAL
   Desenvolvido com HTML, CSS e JavaScript puro
   ======================================== */

// ========================================
// 1. CONFIGURAÇÕES E VARIÁVEIS GLOBAIS
// ========================================

/**
 * Array com os textos que serão mostrados no efeito de digitação
 * Você pode adicionar ou remover profissões aqui
 */
const typingTexts = [
    'Desenvolvedor Java',
    'Backend Developer',
    'Analista de Dados',
    'Spring Boot Developer',
    'Entusiasta de Tecnologia'
];

/**
 * Configurações do efeito de digitação
 */
const typingConfig = {
    typeSpeed: 100,    // Velocidade de digitação (ms por caractere)
    deleteSpeed: 50,   // Velocidade de apagar (ms por caractere)
    pauseTime: 2000    // Tempo de pausa após digitar completamente
};

// ========================================
// 2. ELEMENTOS DO DOM
// Selecionamos todos os elementos que precisamos manipular
// ========================================

const elements = {
    // Header e navegação
    header: document.getElementById('header'),
    navMenu: document.getElementById('nav-menu'),
    navToggle: document.getElementById('nav-toggle'),
    navLinks: document.querySelectorAll('.nav__link'),
    
    // Efeito de digitação
    typingText: document.getElementById('typing-text'),
    
    // Formulário de contato
    contactForm: document.getElementById('contact-form'),
    
    // Contadores de estatísticas
    statNumbers: document.querySelectorAll('.stat__number'),
    
    // Elementos para animação de scroll
    animatedElements: document.querySelectorAll('.about__card, .timeline__item, .stack__category, .project__card')
};

// ========================================
// 3. FUNÇÕES DO HEADER
// ========================================

/**
 * Adiciona/remove classe 'scrolled' no header baseado na posição do scroll
 * Isso permite mudar o visual do header quando o usuário rola a página
 */
function handleHeaderScroll() {
    // Se o scroll for maior que 100px, adiciona a classe
    if (window.scrollY > 100) {
        elements.header.classList.add('scrolled');
    } else {
        elements.header.classList.remove('scrolled');
    }
}

/**
 * Atualiza o link ativo na navegação baseado na seção visível
 * Isso mostra ao usuário em qual seção ele está
 */
function updateActiveNavLink() {
    // Pega todas as seções que têm um ID
    const sections = document.querySelectorAll('section[id]');
    
    // Posição atual do scroll + um offset para melhor UX
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        // Verifica se o scroll está dentro desta seção
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Remove 'active' de todos os links
            elements.navLinks.forEach(link => link.classList.remove('active'));
            
            // Adiciona 'active' no link correspondente à seção atual
            const activeLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// ========================================
// 4. MENU MOBILE
// ========================================

/**
 * Alterna a visibilidade do menu mobile
 */
function toggleMobileMenu() {
    elements.navMenu.classList.toggle('active');
    elements.navToggle.classList.toggle('active');
    
    // Previne scroll do body quando menu está aberto
    document.body.style.overflow = elements.navMenu.classList.contains('active') ? 'hidden' : '';
}

/**
 * Fecha o menu mobile
 */
function closeMobileMenu() {
    elements.navMenu.classList.remove('active');
    elements.navToggle.classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// 5. EFEITO DE DIGITAÇÃO (TYPEWRITER)
// ========================================

/**
 * Classe que gerencia o efeito de digitação
 * Usa async/await para controle assíncrono das animações
 */
class TypeWriter {
    constructor(element, texts, config) {
        this.element = element;
        this.texts = texts;
        this.config = config;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
    }
    
    /**
     * Inicia o efeito de digitação
     */
    start() {
        this.type();
    }
    
    /**
     * Função principal que controla a digitação
     */
    type() {
        // Texto atual sendo digitado
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            // Modo de apagar: remove um caractere
            this.charIndex--;
            this.element.textContent = currentText.substring(0, this.charIndex);
            
            // Se apagou tudo, muda para o próximo texto
            if (this.charIndex === 0) {
                this.isDeleting = false;
                this.textIndex = (this.textIndex + 1) % this.texts.length;
            }
        } else {
            // Modo de digitar: adiciona um caractere
            this.charIndex++;
            this.element.textContent = currentText.substring(0, this.charIndex);
            
            // Se terminou de digitar, aguarda e começa a apagar
            if (this.charIndex === currentText.length) {
                setTimeout(() => {
                    this.isDeleting = true;
                    this.type();
                }, this.config.pauseTime);
                return;
            }
        }
        
        // Define a velocidade baseada no modo (digitar ou apagar)
        const speed = this.isDeleting ? this.config.deleteSpeed : this.config.typeSpeed;
        
        // Chama a função novamente após o delay
        setTimeout(() => this.type(), speed);
    }
}

// ========================================
// 6. CONTADOR DE ESTATÍSTICAS
// ========================================

/**
 * Anima um número de 0 até o valor alvo
 * @param {HTMLElement} element - Elemento que contém o número
 * @param {number} target - Valor final da animação
 * @param {number} duration - Duração da animação em ms
 */
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        // Calcula o progresso (0 a 1)
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Função de easing para suavizar a animação
        // Usa easeOutQuart para desacelerar no final
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        // Calcula o valor atual
        const currentValue = Math.round(start + (target - start) * easeOutQuart);
        
        // Atualiza o elemento
        element.textContent = currentValue;
        
        // Continua a animação se não terminou
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

/**
 * Inicializa a animação dos contadores quando entram na viewport
 */
function initCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-target'));
                animateCounter(element, target);
                
                // Remove o observer depois que a animação começa
                // Isso evita que a animação rode novamente
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.5 // Ativa quando 50% do elemento está visível
    });
    
    // Observa todos os elementos de número
    elements.statNumbers.forEach(number => observer.observe(number));
}

// ========================================
// 7. ANIMAÇÕES DE SCROLL (Intersection Observer)
// ========================================

/**
 * Inicializa animações de elementos quando entram na viewport
 * Usa a API Intersection Observer para performance
 */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe que ativa a animação
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,     // Ativa quando 10% do elemento está visível
        rootMargin: '0px 0px -50px 0px' // Margem para ativar um pouco antes
    });
    
    // Adiciona a classe base e observa cada elemento
    elements.animatedElements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
}

// ========================================
// 8. FORMULÁRIO DE CONTATO
// ========================================

/**
 * Gerencia o envio do formulário de contato
 * Por enquanto, apenas simula o envio (você pode integrar com um backend depois)
 * @param {Event} event - Evento de submit do formulário
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Pega os valores do formulário
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Validação básica
    if (!data.name || !data.email || !data.message) {
        showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }
    
    // Validação de email
    if (!isValidEmail(data.email)) {
        showNotification('Por favor, insira um email válido.', 'error');
        return;
    }
    
    // Aqui você pode integrar com um serviço de email
    // Por exemplo: EmailJS, Formspree, ou seu próprio backend
    console.log('Dados do formulário:', data);
    
    // Simula envio bem-sucedido
    showNotification('Mensagem enviada com sucesso! Entrarei em contato em breve.', 'success');
    
    // Limpa o formulário
    event.target.reset();
}

/**
 * Valida se um email tem formato válido
 * @param {string} email - Email a ser validado
 * @returns {boolean}
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Exibe uma notificação temporária
 * @param {string} message - Mensagem a ser exibida
 * @param {string} type - Tipo: 'success' ou 'error'
 */
function showNotification(message, type = 'success') {
    // Cria o elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    // Estilos inline para a notificação
    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        padding: '16px 24px',
        backgroundColor: type === 'success' ? '#22c55e' : '#ef4444',
        color: '#ffffff',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        zIndex: '9999',
        transform: 'translateY(100px)',
        opacity: '0',
        transition: 'all 0.3s ease'
    });
    
    // Adiciona ao DOM
    document.body.appendChild(notification);
    
    // Anima a entrada
    requestAnimationFrame(() => {
        notification.style.transform = 'translateY(0)';
        notification.style.opacity = '1';
    });
    
    // Remove após 4 segundos
    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ========================================
// 9. SMOOTH SCROLL PARA LINKS INTERNOS
// ========================================

/**
 * Implementa scroll suave para links de âncora
 * Complementa o scroll-behavior: smooth do CSS
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(event) {
            event.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Calcula a posição considerando o header fixo
                const headerHeight = elements.header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                // Faz o scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Fecha o menu mobile se estiver aberto
                closeMobileMenu();
            }
        });
    });
}

// ========================================
// 10. PARALLAX SUAVE (OPCIONAL)
// ========================================

/**
 * Efeito parallax suave no hero
 * Desabilitado em mobile para melhor performance
 */
function initParallax() {
    // Só ativa em telas maiores
    if (window.innerWidth <= 768) return;
    
    const heroImage = document.querySelector('.hero__image');
    if (!heroImage) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.3;
        
        // Aplica o efeito apenas se estiver na área do hero
        if (scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    }, { passive: true });
}

// ========================================
// 11. INICIALIZAÇÃO
// Função principal que inicia tudo quando o DOM está pronto
// ========================================

/**
 * Inicializa todas as funcionalidades do site
 */
function init() {
    console.log('Portfólio inicializado!');
    
    // Inicia o efeito de digitação
    if (elements.typingText) {
        const typewriter = new TypeWriter(elements.typingText, typingTexts, typingConfig);
        typewriter.start();
    }
    
    // Inicia os contadores
    initCounters();
    
    // Inicia animações de scroll
    initScrollAnimations();
    
    // Inicia smooth scroll
    initSmoothScroll();
    
    // Inicia parallax (opcional)
    initParallax();
}

// ========================================
// 12. EVENT LISTENERS
// ========================================

// Scroll - atualiza header e navegação
window.addEventListener('scroll', () => {
    handleHeaderScroll();
    updateActiveNavLink();
}, { passive: true });

// Menu mobile toggle
if (elements.navToggle) {
    elements.navToggle.addEventListener('click', toggleMobileMenu);
}

// Fecha menu ao clicar em um link
elements.navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// Formulário de contato
if (elements.contactForm) {
    elements.contactForm.addEventListener('submit', handleFormSubmit);
}

// Fecha menu mobile ao pressionar ESC
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeMobileMenu();
    }
});

// Fecha menu mobile ao clicar fora
document.addEventListener('click', (event) => {
    const isMenuOpen = elements.navMenu.classList.contains('active');
    const isClickInsideMenu = elements.navMenu.contains(event.target);
    const isClickOnToggle = elements.navToggle.contains(event.target);
    
    if (isMenuOpen && !isClickInsideMenu && !isClickOnToggle) {
        closeMobileMenu();
    }
});

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', init);

// ========================================
// 13. UTILITÁRIOS EXTRAS
// ========================================

/**
 * Debounce - limita a frequência de execução de uma função
 * Útil para eventos como resize e scroll
 * @param {Function} func - Função a ser limitada
 * @param {number} wait - Tempo de espera em ms
 */
function debounce(func, wait = 100) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

/**
 * Throttle - garante que uma função execute no máximo uma vez a cada X ms
 * @param {Function} func - Função a ser limitada
 * @param {number} limit - Intervalo mínimo entre execuções em ms
 */
function throttle(func, limit = 100) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Verifica se o dispositivo é mobile
 * @returns {boolean}
 */
function isMobile() {
    return window.innerWidth <= 768;
}

/**
 * Verifica se o elemento está na viewport
 * @param {HTMLElement} element
 * @returns {boolean}
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ========================================
// FIM DO ARQUIVO
// Desenvolvido por Artur
// ========================================
