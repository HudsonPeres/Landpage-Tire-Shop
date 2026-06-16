// Database of tires for Auto Pneus Covilhã
const tiresCatalog = [
    {
        brand: 'Grenlander',
        name: 'GL868 Premium',
        size: '255/45 R18 98H',
        width: '255',
        height: '45',
        diameter: 'R18',
        price: '115.00',
        rating: '4.7',
        reviews: '218',
        category: 'ligeiros',
        image: 'sport_tire.png',
        fuel: 'C',
        grip: 'B',
        noise: '71 dB',
        badge: 'Mais Económico'
    },
    {
        brand: 'Continental',
        name: 'SportContact 6',
        size: '255/45 R18 98Y',
        width: '255',
        height: '45',
        diameter: 'R18',
        price: '158.50',
        rating: '4.9',
        reviews: '248',
        category: 'ligeiros',
        image: 'sport_tire.png',
        fuel: 'A',
        grip: 'A',
        noise: '72 dB',
        badge: 'Desempenho'
    },
    {
        brand: 'Continental',
        name: 'CrossContact 4x4',
        size: '265/65 R17 112T',
        width: '265',
        height: '65',
        diameter: 'R17',
        price: '148.00',
        rating: '4.8',
        reviews: '152',
        category: 'suv',
        image: 'suv_tire.png',
        fuel: 'C',
        grip: 'A',
        noise: '73 dB',
        badge: 'Destaque SUV'
    },
    {
        brand: 'Michelin',
        name: 'Agilis 3 Pro',
        size: '215/75 R16 113R',
        width: '215',
        height: '75',
        diameter: 'R16',
        price: '169.90',
        rating: '4.6',
        reviews: '89',
        category: 'pesados',
        image: 'sport_tire.png',
        fuel: 'B',
        grip: 'A',
        noise: '70 dB',
        badge: 'Profissional'
    },
    {
        brand: 'Yokohama',
        name: 'Geolandar A/T',
        size: '255/45 R18 103H',
        width: '255',
        height: '45',
        diameter: 'R18',
        price: '139.00',
        rating: '4.7',
        reviews: '124',
        category: 'suv',
        image: 'suv_tire.png',
        fuel: 'D',
        grip: 'B',
        noise: '72 dB',
        badge: 'Todo o Terreno'
    },
    {
        brand: 'Pirelli',
        name: 'Powergy Eco',
        size: '205/55 R16 91V',
        width: '205',
        height: '55',
        diameter: 'R16',
        price: '92.50',
        rating: '4.8',
        reviews: '312',
        category: 'ligeiros',
        image: 'sport_tire.png',
        fuel: 'B',
        grip: 'A',
        noise: '69 dB',
        badge: 'Melhor Escolha'
    }
];

let selectedCategory = 'all';
let currentFilters = { width: '', height: '', diameter: '', brand: '' };

document.addEventListener('DOMContentLoaded', () => {
    
    function renderWebCatalog() {
        const tiresGrid = document.getElementById('tires-grid');
        const activeFiltersText = document.querySelector('#active-filters-info span');
        const btnClearFilters = document.getElementById('btn-clear-filters');
        
        if (!tiresGrid) return;
        
        tiresGrid.innerHTML = '';
        
        const filtered = tiresCatalog.filter(tire => {
            if (selectedCategory !== 'all' && tire.category !== selectedCategory) {
                return false;
            }
            if (currentFilters.width && tire.width !== currentFilters.width) return false;
            if (currentFilters.height && tire.height !== currentFilters.height) return false;
            if (currentFilters.diameter && tire.diameter !== currentFilters.diameter) return false;
            if (currentFilters.brand && tire.brand !== currentFilters.brand) return false;
            return true;
        });
        
        let filterDesc = [];
        if (selectedCategory !== 'all') {
            const catName = selectedCategory === 'ligeiros' ? 'Ligeiros' : selectedCategory === 'suv' ? 'SUV / 4x4' : 'Comerciais';
            filterDesc.push(`Categoria: ${catName}`);
        }
        if (currentFilters.width || currentFilters.height || currentFilters.diameter) {
            const w = currentFilters.width || '*';
            const h = currentFilters.height || '*';
            const d = currentFilters.diameter || '*';
            filterDesc.push(`Medida: ${w}/${h} ${d}`);
        }
        if (currentFilters.brand) {
            filterDesc.push(`Marca: ${currentFilters.brand}`);
        }
        
        if (filterDesc.length > 0) {
            activeFiltersText.innerHTML = `Medidas selecionadas: <strong>${filterDesc.join(' | ')}</strong> (${filtered.length} pneus encontrados)`;
            if (btnClearFilters) btnClearFilters.style.display = 'block';
        } else {
            activeFiltersText.innerHTML = `Mostrando todos os pneus em stock (${filtered.length} modelos)`;
            if (btnClearFilters) btnClearFilters.style.display = 'none';
        }
        
        if (filtered.length === 0) {
            tiresGrid.innerHTML = `
                <div class="no-results-box" style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; border: 1px dashed var(--border-color); border-radius: 16px; background: rgba(255,255,255,0.01);">
                    <svg style="width: 60px; height: 60px; margin-bottom: 20px; color: var(--text-muted); opacity: 0.7;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path>
                    </svg>
                    <h3 style="font-size: 1.5rem; margin-bottom: 10px; font-family:'Outfit';">Nenhum pneu encontrado</h3>
                    <p style="color: var(--text-secondary); max-width: 450px; margin: 0 auto 24px; font-size: 0.95rem;">Lamentamos, mas não encontramos nenhuma medida que coincida com os critérios selecionados. Verifique as dimensões ou limpe os filtros para pesquisar novamente.</p>
                    <button class="btn-primary" onclick="resetAllFilters()">Limpar Pesquisa</button>
                </div>
            `;
            return;
        }
        
        filtered.forEach(tire => {
            const card = document.createElement('div');
            card.className = 'tire-card';
            
            const badgeHTML = tire.badge ? `<span class="tire-badge">${tire.badge}</span>` : '';
            
            card.innerHTML = `
                <div class="tire-image-wrapper">
                    ${badgeHTML}
                    <img src="${tire.image}" alt="${tire.brand} ${tire.name}">
                </div>
                <div class="tire-info-box">
                    <span class="tire-brand-name">${tire.brand}</span>
                    <h3 class="tire-model-title">${tire.name}</h3>
                    
                    <div class="tire-meta-specs">
                        <span class="tire-spec-badge">${tire.size.split(' ')[0]}</span>
                        <span class="tire-spec-badge">${tire.size.split(' ')[1] || ''}</span>
                        <div class="tire-rating-row">
                            ★ ${tire.rating} <span>(${tire.reviews})</span>
                        </div>
                    </div>
                    
                    <!-- EU Label simulator -->
                    <div class="tire-eu-labels">
                        <div class="eu-label-badge" title="Eficiência de Combustível">
                            <span class="eu-label-icon">⛽</span>
                            <span class="eu-label-val">${tire.fuel}</span>
                        </div>
                        <div class="eu-label-badge" title="Aderência em Molhado">
                            <span class="eu-label-icon">🌧️</span>
                            <span class="eu-label-val">${tire.grip}</span>
                        </div>
                        <div class="eu-label-badge" title="Ruído Exterior">
                            <span class="eu-label-icon">🔊</span>
                            <span class="eu-label-val">${tire.noise}</span>
                        </div>
                    </div>
                    
                    <div class="tire-card-bottom">
                        <div class="tire-card-price">
                            <span class="price-amount">${tire.price} €</span>
                            <span class="price-sub">c/ montagem e IVA</span>
                        </div>
                        <button class="btn-primary" onclick="pedirOrcamento('${tire.brand}', '${tire.name}', '${tire.size}')">
                            Pedir Orçamento
                        </button>
                    </div>
                </div>
            `;
            tiresGrid.appendChild(card);
        });
    }

    const finderForm = document.getElementById('main-finder-form');
    if (finderForm) {
        finderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            currentFilters.width = document.getElementById('main-width').value;
            currentFilters.height = document.getElementById('main-height').value;
            currentFilters.diameter = document.getElementById('main-diameter').value;
            currentFilters.brand = document.getElementById('main-brand').value;
            
            renderWebCatalog();
            
            const catalogSec = document.getElementById('catalogo-seccao');
            if (catalogSec) {
                catalogSec.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    const tabs = document.querySelectorAll('.catalog-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            selectedCategory = tab.getAttribute('data-cat');
            renderWebCatalog();
        });
    });

    const btnClear = document.getElementById('btn-clear-filters');
    if (btnClear) {
        btnClear.addEventListener('click', () => {
            resetAllFilters();
        });
    }

    window.resetAllFilters = function() {
        selectedCategory = 'all';
        currentFilters = { width: '', height: '', diameter: '', brand: '' };
        
        if (finderForm) finderForm.reset();
        
        tabs.forEach(t => {
            if (t.getAttribute('data-cat') === 'all') {
                t.classList.add('active');
            } else {
                t.classList.remove('active');
            }
        });
        
        renderWebCatalog();
    };

    const contactForm = document.getElementById('main-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! A equipa da Auto Pneus Covilhã irá responder-lhe com a proposta o mais breve possível.');
            contactForm.reset();
        });
    }

    renderWebCatalog();
});

window.pedirOrcamento = function(brand, name, size) {
    const messageField = document.getElementById('c-msg');
    if (messageField) {
        messageField.value = `Olá Auto Pneus Covilhã, gostaria de solicitar orçamento e verificar a disponibilidade em stock para:\n\n- Pneu: ${brand} ${name}\n- Medida: ${size}\n- Quantidade desejada: 4 unidades (indique se necessita de outra quantidade)\n\nFico a aguardar contacto para orçamento final e marcação de montagem.`;
    }
    
    const contactSection = document.getElementById('contactos');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    const formCard = document.querySelector('.contact-form-card');
    if (formCard) {
        formCard.style.outline = '2px solid var(--accent)';
        formCard.style.boxShadow = '0 0 30px var(--accent-glow)';
        setTimeout(() => {
            formCard.style.outline = 'none';
            formCard.style.boxShadow = 'none';
        }, 2000);
    }
};
