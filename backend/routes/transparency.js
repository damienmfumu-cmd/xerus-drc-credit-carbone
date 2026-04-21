/**
 * @swagger
 * tags:
 *   name: Transparence
 *   description: Registre public des transactions XCT
 * 
 * /api/transparency/transactions:
 *   get:
 *     summary: Récupère les 1000 dernières transactions XCT
 *     tags: [Transparence]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Nombre maximum de transactions (défaut 1000)
 *     responses:
 *       200:
 *         description: Liste des transactions
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 transactions:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Transaction'
 *                 stats:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     volume:
 *                       type: number
 *                     retired:
 *                       type: number
 */

const express = require('express');
const router = express.Router();
const { query } = require('../config/database');

// GET /api/transparency/transactions
router.get('/transactions', async (req, res) => {
    try {
        const transactions = await query(`
            SELECT id, transaction_code, project_id, from_address, to_address, amount_xct as amount, 
                   tx_hash, status, transaction_type as type, created_at 
            FROM transactions 
            WHERE status = 'completed' 
            ORDER BY created_at DESC 
            LIMIT 1000
        `);
        
        // Statistiques
        const stats = await query(`
            SELECT 
                COUNT(*) as total,
                COALESCE(SUM(amount_xct),0) as volume,
                COALESCE(SUM(CASE WHEN transaction_type = 'retirement' THEN amount_xct ELSE 0 END),0) as retired
            FROM transactions WHERE status = 'completed'
        `);
        
        res.json({ 
            success: true, 
            transactions: transactions.rows,
            stats: stats.rows[0]
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;

