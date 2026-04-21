const express = require('express');
const router = express.Router();
const { query } = require('../config/database');
const { protect, authorize } = require('../middleware/auth');

// GET /api/blog/posts - Récupérer tous les articles (publiés)
router.get('/posts', async (req, res) => {
    try {
        const result = await query(
            `SELECT p.*, u.full_name as author_name 
             FROM blog_posts p 
             LEFT JOIN users u ON p.author_id = u.id 
             WHERE p.published = true 
             ORDER BY p.created_at DESC`
        );
        res.json({ success: true, posts: result.rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET /api/blog/posts/:slug - Récupérer un article par son slug
router.get('/posts/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const result = await query(
            `SELECT p.*, u.full_name as author_name 
             FROM blog_posts p 
             LEFT JOIN users u ON p.author_id = u.id 
             WHERE p.slug = $1 AND p.published = true`,
            [slug]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Article non trouvé' });
        }
        // Incrémenter les vues
        await query('UPDATE blog_posts SET views = views + 1 WHERE id = $1', [result.rows[0].id]);
        res.json({ success: true, post: result.rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET /api/blog/posts/:slug/comments - Récupérer les commentaires d'un article
router.get('/posts/:slug/comments', async (req, res) => {
    try {
        const { slug } = req.params;
        const post = await query('SELECT id FROM blog_posts WHERE slug = $1', [slug]);
        if (post.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Article non trouvé' });
        }
        const result = await query(
            `SELECT c.id, c.content, c.author_name, c.created_at, u.full_name as user_name 
             FROM blog_comments c 
             LEFT JOIN users u ON c.user_id = u.id 
             WHERE c.post_id = $1 AND c.approved = true 
             ORDER BY c.created_at ASC`,
            [post.rows[0].id]
        );
        res.json({ success: true, comments: result.rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// POST /api/blog/posts/:slug/comments - Ajouter un commentaire
router.post('/posts/:slug/comments', async (req, res) => {
    try {
        const { slug } = req.params;
        const { author_name, author_email, content } = req.body;
        if (!content || content.trim() === '') {
            return res.status(400).json({ success: false, message: 'Le commentaire ne peut pas être vide' });
        }
        const post = await query('SELECT id FROM blog_posts WHERE slug = $1', [slug]);
        if (post.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Article non trouvé' });
        }
        let userId = null;
        if (req.user) userId = req.user.id;
        
        const result = await query(
            `INSERT INTO blog_comments (post_id, user_id, author_name, author_email, content) 
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [post.rows[0].id, userId, author_name || 'Anonyme', author_email || null, content.trim()]
        );
        res.status(201).json({ success: true, comment: result.rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Routes admin (protégées)
router.post('/posts', protect, authorize('admin'), async (req, res) => {
    try {
        const { title, slug, excerpt, content, category, featured_image, published } = req.body;
        const result = await query(
            `INSERT INTO blog_posts (title, slug, excerpt, content, category, featured_image, published, author_id) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
            [title, slug, excerpt, content, category, featured_image, published, req.user.id]
        );
        res.status(201).json({ success: true, post: result.rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.put('/posts/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const { id } = req.params;
        const { title, slug, excerpt, content, category, featured_image, published } = req.body;
        const result = await query(
            `UPDATE blog_posts SET title=$1, slug=$2, excerpt=$3, content=$4, category=$5, featured_image=$6, published=$7, updated_at=NOW() 
             WHERE id=$8 RETURNING *`,
            [title, slug, excerpt, content, category, featured_image, published, id]
        );
        res.json({ success: true, post: result.rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.delete('/posts/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await query('DELETE FROM blog_posts WHERE id=$1', [req.params.id]);
        res.json({ success: true, message: 'Article supprimé' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
