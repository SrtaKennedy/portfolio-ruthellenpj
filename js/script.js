// 2. Dark Mode 
// 1. Seleção dos elementos (Desktop e Mobile)
// const toggleBtn = document.getElementById('theme-toggle');
// const htmlElement = document.documentElement;
// const icon = toggleBtn.querySelector('i');

// // 1. Verificação Inicial (Ao carregar a página)
// const savedTheme = localStorage.getItem('theme');

// if (savedTheme === 'dark') {
//     htmlElement.setAttribute('dark-theme', 'dark');
//     icon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
// }

// // 2. Evento de Clique
// toggleBtn.addEventListener('click', () => {
//     const isDark = htmlElement.getAttribute('dark-theme') === 'dark';
    
//     if (isDark) {
//         // Mudar para Light
//         htmlElement.setAttribute('dark-theme', 'light');
//         icon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
//         localStorage.setItem('theme', 'light');
//     } else {
//         // Mudar para Dark
//         htmlElement.setAttribute('dark-theme', 'dark');
//         icon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
//         localStorage.setItem('theme', 'dark');
//     }
// });

const toggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const icon = toggleBtn.querySelector('i');

// Função para aplicar o tema e trocar o ícone
function applyTheme(theme) {
    htmlElement.setAttribute('dark-theme', theme);
    localStorage.setItem('theme', theme);
    icon.className = (theme === 'dark') ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
}

// Inicialização
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

// Evento de Clique
toggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('dark-theme');
    const newTheme = (currentTheme === 'dark') ? 'light' : 'dark';
    applyTheme(newTheme);
});

// Fechar o menu automaticamente ao clicar em um link (UX Mobile)
const navLinks = document.querySelectorAll('.nav-link');
const menuCollapse = document.getElementById('navbarContent');
const bsCollapse = new bootstrap.Collapse(menuCollapse, {toggle:false});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 992) { // Só fecha se estiver no mobile
            bsCollapse.hide();
        }
    });
});

// 2. Animação de Digitação (Typed.js)
// Documentação: https://github.com/mattboldt/typed.js/
var typed = new Typed('#typed-text', {
    strings: [
        "Desenvolvedora Full Stack Jr", 
        "Criando soluções web completas e inovadoras"
    ],
    typeSpeed: 60,      // Velocidade para digitar
    backSpeed: 30,      // Velocidade para apagar
    backDelay: 2000,    // Tempo de espera antes de começar a apagar (2 segundos)
    loop: true,         // Faz a animação recomeçar infinitamente
    cursorChar: '|',    // O caractere que imita o cursor do terminal
});

// 3. ScrollReveal (Animação ao rolar a página - alternativa ao AOS)
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
    reset: true // Anima toda vez que passa (pode tirar se quiser só uma vez)
});

sr.reveal('#home h1', {}); 
sr.reveal('#sobre .row', {delay: 400}); 
sr.reveal('.card-custom', {interval: 200}); // Anima um card após o outro

particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 50,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#faf6c2"
        }, // Cor das bolinhas
        "shape": {
            "type": "circle"
        },
        "opacity": {
            "value": 0.2,
            "random": true,
        },
        "size": {
            "value": 6,
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#689195",
            "opacity": 0.3,
            "width": 1
                },
                    "move": {
                        "enable": true,
                        "speed": 1,
                        "direction": "none",
                        "outMode": "bounce",
                    }
    },
    // "interactivity": {
    //     "detect_on": "canvas",
    //     "events": {
    //         "onhover": { "enable": true, "mode": "repulse" },
    //         "onclick": { "enable": true, "mode": "push" }
    //     }
    // },
});

// Inicialização do Tilt.js
VanillaTilt.init(document.querySelectorAll(".skill-card"), {
    max: 25,           // Máxima inclinação (graus)
    speed: 400,        // Velocidade da transição
    glare: true,       // Efeito de brilho/reflexo
    "max-glare": 0.5,  // Intensidade do brilho
});

VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 10,           // Inclinação máxima em graus
    speed: 400,        // Velocidade da transição
    glare: true,       // Efeito de brilho/reflexo
    "max-glare": 0.5,  // Intensidade do brilho (0 a 1)
    perspective: 1000  // Perspectiva para o efeito 3D
});