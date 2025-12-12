// ========== CARROSSEL HERO ==========
document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    const arrowLeft = document.querySelector('.carousel-arrow.left');
    const arrowRight = document.querySelector('.carousel-arrow.right');
    
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 6000; // 6 segundos

    // Criar indicadores
    if (indicatorsContainer && slides.length > 0) {
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('indicator');
            if (index === 0) dot.classList.add('active');
            
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                goToSlide(index);
                startAutoSlide();
            });
            
            indicatorsContainer. appendChild(dot);
        });
    }

    // Funções do carrossel
    function showSlide(index) {
        // Remover classe active de todos os slides
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Remover classe active de todos os indicadores
        const indicators = document.querySelectorAll('.carousel-indicators .indicator');
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Adicionar classe active ao slide e indicador atual
        slides[index].classList. add('active');
        if (indicators[index]) {
            indicators[index].classList. add('active');
        }

        currentSlide = index;
    }

    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }

    function prevSlide() {
        const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }

    function goToSlide(index) {
        showSlide(index);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, slideDuration);
    }

    // Event listeners das setas
    if (arrowLeft) {
        arrowLeft.addEventListener('click', () => {
            clearInterval(slideInterval);
            prevSlide();
            startAutoSlide();
        });
    }

    if (arrowRight) {
        arrowRight.addEventListener('click', () => {
            clearInterval(slideInterval);
            nextSlide();
            startAutoSlide();
        });
    }

    // Iniciar carrossel
    showSlide(0);
    startAutoSlide();

    // Pausar ao passar mouse
    const carousel = document.querySelector('.hero-carousel');
    if (carousel) {
        carousel. addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });

        carousel.addEventListener('mouseleave', () => {
            startAutoSlide();
        });
    }
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== FORMULÁRIO CONTATO ==========
const form = document.querySelector('.contato-form');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        
        const inputs = form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#FF1493';
            } else {
                input.style.borderColor = '';
            }
        });

        if (isValid) {
            alert('Obrigado!  Sua mensagem foi enviada com sucesso.  Entraremos em contato em breve! ');
            form.reset();
        } else {
            alert('Por favor, preencha todos os campos! ');
        }
    });
}

// ========== EFEITO AO ROLAR PÁGINA ==========
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style. boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ========== ANIMAÇÕES AO CARREGAR ==========
window.addEventListener('load', function () {
    const cards = document.querySelectorAll('.servico-card, .depoimento-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.animation = 'fadeInUp 0.6s ease-out';
        }, index * 100);
    });
});

// Adicionar keyframes de animação
const style = document. createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    . servico-card, .depoimento-card {
        opacity: 0;
    }
`;
document.head.appendChild(style);


// ========== MAPA COM LEAFLET ==========
document.addEventListener('DOMContentLoaded', function() {
    // Verificar se o elemento do mapa existe
    const mapaElement = document.getElementById('mapa');
    
    if (mapaElement && typeof L !== 'undefined') {
        // Coordenadas do salão (São Paulo - Centro)
        const latitude = -23.550519;
        const longitude = -46.633309;
        const coordenadas = [latitude, longitude];

        // Inicializar mapa
        const mapa = L.map('mapa').setView(coordenadas, 16);

        // Adicionar tiles do OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19,
        }).addTo(mapa);

        // Criar marker customizado em rosa
        const markerHTML = `
            <div style="
                background: linear-gradient(135deg, #FF1493, #E60C8F);
                color: white;
                padding: 10px 15px;
                border-radius:  20px;
                box-shadow: 0 4px 12px rgba(255, 20, 147, 0.3);
                font-weight: bold;
                white-space: nowrap;
                border: 3px solid white;
            ">
                📍 Beleza & Luxo
            </div>
        `;

        // Adicionar marker com pop-up
        const marker = L.marker(coordenadas, {
            title: 'Beleza & Luxo - Salão de Beleza',
        }).addTo(mapa);

        // Pop-up ao clicar no marker
        marker.bindPopup(`
            <div style="text-align: center; font-family: 'Segoe UI', sans-serif;">
                <h3 style="color: #FF1493; margin:  10px 0;">Beleza & Luxo</h3>
                <p style="margin: 5px 0; color: #333;">
                    <strong>Rua da Beleza, 123</strong><br>
                    Centro - São Paulo, SP
                </p>
                <p style="margin: 10px 0; color: #666;">
                    <i class="fas fa-phone"></i> (11) 3456-7890<br>
                    <i class="fas fa-clock"></i> Seg-Sex: 09h - 19h
                </p>
                <a href="https://www.google.com/maps/search/Rua+da+Beleza,+123" target="_blank" 
                   style="color: #FF1493; text-decoration:  none; font-weight: bold;">
                    Abrir no Google Maps →
                </a>
            </div>
        `, {
            maxWidth: 300,
            className: 'mapa-popup'
        });

        // Abrir pop-up por padrão
        marker.openPopup();

        // Adicionar um círculo ao redor do marker
        L.circleMarker(coordenadas, {
            radius: 8,
            fillColor: '#FF1493',
            color: 'white',
            weight: 3,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(mapa);
    }
});

// Customizar pop-ups do Leaflet
const style2 = document.createElement('style');
style2.textContent = `
    .leaflet-popup-content-wrapper {
        border-radius: 12px !important;
        box-shadow:  0 8px 24px rgba(255, 20, 147, 0.2) !important;
        border: 2px solid #FFB6D9 !important;
    }

    .leaflet-popup-tip {
        background-color: white !important;
        border: 2px solid #FFB6D9 !important;
    }

    .leaflet-container a.leaflet-popup-close-button {
        color: #FF1493 !important;
        font-weight: bold;
    }
`;
document.head.appendChild(style2);