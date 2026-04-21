// Widget Chatbot XERUS DRC
(function() {
    document.addEventListener('DOMContentLoaded', function() {
        // Créer le bouton flottant
        const chatBtn = document.createElement('div');
        chatBtn.id = 'chatbot-widget';
        chatBtn.innerHTML = `<i class="fas fa-comment-dots"></i>`;
        chatBtn.style.cssText = `
            position: fixed; bottom: 30px; right: 30px; z-index: 9999;
            width: 60px; height: 60px; background: #ffd700; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; box-shadow: 0 0 20px rgba(255,215,0,0.5);
            font-size: 28px; color: #0a0a1a; transition: 0.3s;
        `;
        document.body.appendChild(chatBtn);

        // Créer la fenêtre de chat (cachée par défaut)
        const chatWindow = document.createElement('div');
        chatWindow.id = 'chatbot-window';
        chatWindow.style.cssText = `
            position: fixed; bottom: 100px; right: 30px; z-index: 9998;
            width: 350px; height: 500px; background: #0a0a1a; border: 1px solid #ffd700;
            border-radius: 20px; display: none; flex-direction: column;
            overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.5);
        `;
        chatWindow.innerHTML = `
            <div style="background:#1a4d1a; padding:15px; color:white; display:flex; justify-content:space-between; align-items:center;">
                <span><i class="fas fa-robot" style="color:#ffd700;"></i> Assistant XERUS</span>
                <button id="close-chat" style="background:none; border:none; color:white; cursor:pointer; font-size:20px;">&times;</button>
            </div>
            <div id="chat-messages" style="flex:1; padding:15px; overflow-y:auto; color:white;">
                <div style="background:#1a4d1a; padding:10px; border-radius:10px; margin-bottom:10px;">👋 Bonjour ! Je suis l'assistant XERUS DRC. Posez-moi vos questions.</div>
            </div>
            <div style="padding:15px; border-top:1px solid #333; display:flex;">
                <input type="text" id="chat-input" placeholder="Votre message..." style="flex:1; background:#222; border:1px solid #444; color:white; padding:10px; border-radius:20px;">
                <button id="send-chat" style="margin-left:10px; background:#ffd700; border:none; width:40px; height:40px; border-radius:50%; cursor:pointer;"><i class="fas fa-paper-plane"></i></button>
            </div>
        `;
        document.body.appendChild(chatWindow);

        // Ajouter Font Awesome si absent
        if (!document.querySelector('link[href*="font-awesome"]')) {
            const fa = document.createElement('link');
            fa.rel = 'stylesheet';
            fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
            document.head.appendChild(fa);
        }

        // Logique d'ouverture/fermeture
        chatBtn.addEventListener('click', () => {
            chatWindow.style.display = 'flex';
            chatBtn.style.display = 'none';
        });
        document.getElementById('close-chat').addEventListener('click', () => {
            chatWindow.style.display = 'none';
            chatBtn.style.display = 'flex';
        });

        // Envoi de message (simulation)
        const input = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-chat');
        const msgContainer = document.getElementById('chat-messages');
        
        function addMessage(text, sender) {
            const msgDiv = document.createElement('div');
            msgDiv.style.marginBottom = '10px';
            msgDiv.style.textAlign = sender === 'user' ? 'right' : 'left';
            msgDiv.innerHTML = `<span style="background:${sender==='user'?'#ffd700':'#1a4d1a'}; color:${sender==='user'?'#000':'#fff'}; padding:8px 12px; border-radius:15px; display:inline-block; max-width:80%;">${text}</span>`;
            msgContainer.appendChild(msgDiv);
            msgContainer.scrollTop = msgContainer.scrollHeight;
        }

        function botReply(userMsg) {
            const msg = userMsg.toLowerCase();
            if (msg.includes('prix') || msg.includes('xct')) return "💰 Le prix actuel du XCT est de $4.12. Volume 24h : $2.1M.";
            if (msg.includes('acheter')) return "🛒 Pour acheter des XCT, allez sur la Plateforme de trading et connectez votre wallet.";
            if (msg.includes('staking')) return "💰 Le staking XCT offre jusqu'à 25% APY ! Allez dans Staking pour bloquer vos XCT.";
            if (msg.includes('projet')) return "🌳 Nous avons 37 projets actifs. Consultez la carte ou la page Forêts.";
            return "Je suis là pour vous aider ! Demandez-moi sur le prix XCT, l'achat, le staking ou les projets.";
        }

        sendBtn.addEventListener('click', () => {
            const text = input.value.trim();
            if (!text) return;
            addMessage(text, 'user');
            input.value = '';
            setTimeout(() => {
                addMessage(botReply(text), 'bot');
            }, 800);
        });
        input.addEventListener('keypress', (e) => { if(e.key==='Enter') sendBtn.click(); });
    });
})();
