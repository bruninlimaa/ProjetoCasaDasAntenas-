// ==========================
// Scroll suave e atualização do rodapé
// ==========================

document.querySelectorAll('a[href^="#"], .footer-menu a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();

        // Usa data-key ou fallback para texto do link
        const key = link.dataset.key || link.textContent.trim().toLowerCase();

        const headerHeight = document.querySelector('header')?.offsetHeight || 0;

        if (key === 'contato') {
            // Scroll para o rodapé inferior considerando header sticky
            const footerBottom = document.querySelector('.footer-bottom');
            if (footerBottom) {
                const topPos = footerBottom.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: topPos, behavior: 'smooth' });
            }
        } else {
            // Scroll normal para Produtos ou Serviços
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                const topPos = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: topPos, behavior: 'smooth' });
            }

            // Atualiza conteúdo do rodapé direito
            const footerRight = document.querySelector('.footer-right');
            const textsRight = {
                produtos: `<h3>Nossos Produtos</h3><ul>
                    <li>Controles Universais - Compatível com diversas marcas</li>
                    <li>Antenas Digitais - Cobertura HD completa</li>
                    <li>Antena por Satélite - Para os melhores pacotes</li>
                    <li>Cabos de Rede - Para sua internet rápida</li>
                </ul>`,
                servicos: `<h3>Serviços</h3><ul>
                    <li>Serviço Técnico Residencial - Instalamos antenas em sua casa com profissionalismo</li>
                    <li>Orçamento Gratuito - Faça seu orçamento sem compromisso</li>
                    <li>Instalação de Cabos e Antenas - Rede e antena com materiais de qualidade</li>
                    <li>Venda Direta - Todos os produtos disponíveis em nossa loja física</li>
                </ul>`,
                localizacao: `<h3>Localização</h3><p>Endereço completo da loja</p>`
            };
            if (footerRight && textsRight[key]) {
                footerRight.innerHTML = textsRight[key];
            }
        }

        // Destaque temporário do link
        link.classList.add('active');
        setTimeout(() => link.classList.remove('active'), 300);

        // Fecha menu mobile se aberto
        const navUl = document.querySelector('nav ul');
        if (navUl && navUl.classList.contains('show')) {
            navUl.classList.remove('show');
        }
    });
});

// ==========================
// Toggle menu mobile
// ==========================
const mobileBtn = document.querySelector('.mobile-menu-btn');
if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        const navUl = document.querySelector('nav ul');
        if (navUl) navUl.classList.toggle('show');
    });
}
