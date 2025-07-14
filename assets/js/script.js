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