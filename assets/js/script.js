/* /assets/js/script.js */

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Hotkey Dictionary Filters & Search ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const hotkeyCategories = document.querySelectorAll('.hotkey-category');
    const searchInput = document.getElementById('search-input');

    if (filterBtns.length && hotkeyCategories.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const cat = this.dataset.category;
                hotkeyCategories.forEach(catDiv => {
                    if (cat === 'all' || catDiv.dataset.category === cat) {
                        catDiv.style.display = '';
                    } else {
                        catDiv.style.display = 'none';
                    }
                });
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const val = this.value.trim().toLowerCase();
            document.querySelectorAll('.hotkey-item').forEach(item => {
                const text = item.innerText.toLowerCase();
                if (text.includes(val)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // --- Busca principal da index.html ---
    const mainSearchInput = document.getElementById('main-search-input');
    const mainSearchBtn = document.getElementById('main-search-btn');
    if (mainSearchInput && mainSearchBtn) {
        function goToSearch() {
            const val = mainSearchInput.value.trim();
            if (val) {
                window.location.href = `dicionario.html?busca=${encodeURIComponent(val)}`;
            }
        }
        mainSearchBtn.addEventListener('click', goToSearch);
        mainSearchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') goToSearch();
        });
    }

    // --- Preencher busca automática no dicionario.html se houver query ---
    if (window.location.pathname.endsWith('dicionario.html')) {
        const params = new URLSearchParams(window.location.search);
        const busca = params.get('busca');
        if (busca) {
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.value = busca;
                // Disparar evento para filtrar
                const event = new Event('input', { bubbles: true });
                searchInput.dispatchEvent(event);
            }
        }
    }
});

// Copy to Clipboard Function
function copyCode(button) {
    const codeBlock = button.parentElement;
    const codeElement = codeBlock.querySelector('code');
    const codeText = codeElement.innerText;
    
    // Modern approach using Clipboard API
    navigator.clipboard.writeText(codeText).then(() => {
        const originalText = button.innerText;
        button.innerText = 'Copiado!';
        setTimeout(() => {
            button.innerText = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Falha ao copiar o texto: ', err);
        // Fallback for older browsers or insecure contexts
        fallbackCopyTextToClipboard(codeText, button);
    });
}

function fallbackCopyTextToClipboard(text, button) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    
    // Avoid scrolling to bottom
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";

    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        const successful = document.execCommand('copy');
        if (successful) {
            const originalText = button.innerText;
            button.innerText = 'Copiado!';
            setTimeout(() => {
                button.innerText = originalText;
            }, 2000);
        } else {
             alert('Não foi possível copiar o código.');
        }
    } catch (err) {
        console.error('Fallback: Falha ao copiar', err);
        alert('Não foi possível copiar o código.');
    }

    document.body.removeChild(textArea);
}