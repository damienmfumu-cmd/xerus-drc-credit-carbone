const nodemailer = require('nodemailer');

class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: process.env.SMTP_PORT || 587,
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });
    }
    
    async sendWelcome(email, name) {
        return this.send({
            to: email,
            subject: 'Bienvenue sur XERUS DRC !',
            html: `<h1>Bienvenue ${name} !</h1><p>Votre compte XERUS DRC a été créé avec succès.</p><p>Commencez dès maintenant à acheter des crédits carbone XCT et participez à la protection du Bassin du Congo.</p><a href="http://localhost:5001/plateforme.html" style="background:#ffd700;color:#000;padding:10px 20px;text-decoration:none;border-radius:50px;">Accéder à la plateforme</a>`
        });
    }
    
    async sendTransactionConfirmation(email, amount, type) {
        return this.send({
            to: email,
            subject: `Confirmation de ${type} - XERUS DRC`,
            html: `<h1>Transaction confirmée</h1><p>Votre ${type} de ${amount} XCT a été effectuée avec succès.</p><p>Consultez votre dashboard pour plus de détails.</p>`
        });
    }
    
    async sendAlert(email, alert) {
        return this.send({
            to: email,
            subject: `⚠️ Alerte XERUS DRC - ${alert.title}`,
            html: `<h2>${alert.title}</h2><p>${alert.message}</p><a href="http://localhost:5001">Voir les détails</a>`
        });
    }
    
    async send(options) {
        return this.transporter.sendMail({
            from: '"XERUS DRC" <noreply@xerusdrc.cd>',
            ...options
        });
    }
}

module.exports = new EmailService();
