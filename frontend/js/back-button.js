// Bouton Retour unifié – XERUS DRC
(function() {
    if (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) return;

    const backBtn = document.createElement('button');
    backBtn.id = 'global-back-btn';
    backBtn.innerHTML = '<i class="fas fa-arrow-left"></i> Retour';
    backBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        z-index: 9998;
        background: rgba(10,10,26,0.8);
        backdrop-filter: blur(8px);
        border: 1px solid #ffd700;
        color: #ffd700;
        padding: 10px 20px;
        border-radius: 50px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        transition: all 0.2s;
    `;
    backBtn.onmouseover = () => { backBtn.style.background = '#ffd700'; backBtn.style.color = '#0a0a1a'; };
    backBtn.onmouseout = () => { backBtn.style.background = 'rgba(10,10,26,0.8)'; backBtn.style.color = '#ffd700'; };
    backBtn.onclick = () => window.history.back();
    
    document.body.appendChild(backBtn);
})();
