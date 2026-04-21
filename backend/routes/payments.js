const express = require('express');
const router = express.Router();
const { query } = require('../config/database');
const { protect } = require('../middleware/auth');

// Simuler les appels aux API de paiement (à remplacer par de vraies intégrations)
const paymentGateways = {
    cinetpay: {
        createPayment: async (amount, currency, orderId) => {
            // Intégration réelle : https://docs.cinetpay.com/api
            return {
                success: true,
                payment_url: `https://secure.cinetpay.com/?amount=${amount}&currency=${currency}&order_id=${orderId}`,
                provider_tx_id: `CP-${Date.now()}`
            };
        }
    },
    stripe: {
        createPayment: async (amount, currency, orderId) => {
            // Intégration réelle : https://stripe.com/docs/api
            return {
                success: true,
                client_secret: `pi_${Date.now()}_secret_${Math.random().toString(36)}`,
                provider_tx_id: `ch_${Date.now()}`
            };
        }
    },
    flexpay: {
        createPayment: async (amount, currency, orderId) => {
            return {
                success: true,
                payment_url: `https://flexpay.cd/pay?amount=${amount}&order=${orderId}`,
                provider_tx_id: `FP-${Date.now()}`
            };
        }
    },
    visapay: {
        createPayment: async (amount, currency, orderId) => {
            return {
                success: true,
                payment_url: `https://visapay.onafriq.com/pay?amount=${amount}`,
                provider_tx_id: `VP-${Date.now()}`
            };
        }
    }
};

// Créer une intention de paiement
router.post('/create', protect, async (req, res) => {
    try {
        const { method, amount_xct, amount_usd, currency } = req.body;
        const userId = req.user.id;

        // Créer un enregistrement de transaction en attente
        const orderId = `ORD-${Date.now()}-${userId}`;
        const txResult = await query(
            `INSERT INTO transactions (transaction_code, from_address, to_address, amount_xct, price_per_token, total_price_usd, status, transaction_type, created_by)
             VALUES ($1, $2, $3, $4, $5, $6, 'pending', 'purchase', $7) RETURNING id`,
            [orderId, 'PENDING_WALLET', req.user.wallet_address || 'PENDING', amount_xct, amount_usd / amount_xct, amount_usd, userId]
        );

        // Appeler la passerelle de paiement appropriée
        const gateway = paymentGateways[method];
        if (!gateway) {
            return res.status(400).json({ success: false, message: 'Méthode de paiement non supportée' });
        }

        const paymentResult = await gateway.createPayment(amount_usd, currency, orderId);

        if (paymentResult.success) {
            // Mettre à jour la transaction avec l'ID du fournisseur
            await query(
                'UPDATE transactions SET tx_hash = $1, metadata = $2 WHERE id = $3',
                [paymentResult.provider_tx_id, JSON.stringify({ gateway: method }), txResult.rows[0].id]
            );

            res.json({
                success: true,
                payment_url: paymentResult.payment_url,
                client_secret: paymentResult.client_secret,
                order_id: orderId
            });
        } else {
            res.status(500).json({ success: false, message: 'Erreur lors de la création du paiement' });
        }
    } catch (error) {
        console.error('Erreur paiement:', error);
        res.status(500).json({ success: false, message: 'Erreur serveur' });
    }
});

// Webhook pour confirmer le paiement (à exposer publiquement)
router.post('/webhook/:gateway', async (req, res) => {
    try {
        const { gateway } = req.params;
        const payload = req.body;

        console.log(`Webhook reçu de ${gateway}:`, payload);

        // Vérifier la signature (à implémenter selon chaque passerelle)
        // ...

        // Mettre à jour le statut de la transaction
        if (payload.status === 'success' || payload.status === 'completed') {
            const orderId = payload.order_id || payload.reference;
            await query(
                "UPDATE transactions SET status = 'completed', completed_at = NOW() WHERE transaction_code = $1",
                [orderId]
            );

            // Créditer les XCT à l'utilisateur (à implémenter)
            // ...
        }

        res.json({ received: true });
    } catch (error) {
        console.error('Erreur webhook:', error);
        res.status(500).json({ received: false });
    }
});

// Récupérer l'historique des paiements de l'utilisateur
router.get('/history', protect, async (req, res) => {
    try {
        const result = await query(
            `SELECT id, transaction_code, amount_xct, total_price_usd, status, created_at, completed_at
             FROM transactions
             WHERE created_by = $1 AND transaction_type = 'purchase'
             ORDER BY created_at DESC`,
            [req.user.id]
        );
        res.json({ success: true, payments: result.rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
