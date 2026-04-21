const speakeasy = require('speakeasy');
const QRCode = require('qrcode');

class TwoFactorAuth {
    generateSecret(email) {
        const secret = speakeasy.generateSecret({
            name: `XERUS DRC (${email})`,
            issuer: 'XERUS DRC'
        });
        return secret;
    }
    
    async generateQRCode(secret) {
        return await QRCode.toDataURL(secret.otpauth_url);
    }
    
    verifyToken(secret, token) {
        return speakeasy.totp.verify({
            secret: secret,
            encoding: 'base32',
            token: token,
            window: 1
        });
    }
    
    generateBackupCodes() {
        const codes = [];
        for (let i = 0; i < 8; i++) {
            codes.push(Math.random().toString(36).substring(2, 8).toUpperCase());
        }
        return codes;
    }
}

module.exports = new TwoFactorAuth();
