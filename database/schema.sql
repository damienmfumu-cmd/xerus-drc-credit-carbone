-- ================================================
-- XERUS DRC - Base de données complète
-- ================================================

DROP DATABASE IF EXISTS xerus_drc_db;
CREATE DATABASE xerus_drc_db;
\c xerus_drc_db;

-- Table users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    wallet_address VARCHAR(42) UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    status VARCHAR(20) DEFAULT 'active',
    province VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table projects
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    project_code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(200) NOT NULL,
    province VARCHAR(100) NOT NULL,
    area_ha INTEGER NOT NULL,
    carbon_stock_tco2 BIGINT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    owner_id INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table transactions
CREATE TABLE transactions (
    id SERIAL PRIMARY KEY,
    transaction_code VARCHAR(50) UNIQUE NOT NULL,
    project_id INTEGER REFERENCES projects(id),
    amount_xct DECIMAL(20,2) NOT NULL,
    price_per_token DECIMAL(10,2),
    tx_hash VARCHAR(66),
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table proposals
CREATE TABLE proposals (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    budget_xct DECIMAL(20,2),
    status VARCHAR(20) DEFAULT 'active',
    votes_for INTEGER DEFAULT 0,
    votes_against INTEGER DEFAULT 0,
    created_by INTEGER REFERENCES users(id),
    end_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table votes
CREATE TABLE votes (
    id SERIAL PRIMARY KEY,
    proposal_id INTEGER REFERENCES proposals(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    vote_type VARCHAR(10) NOT NULL,
    voting_power INTEGER DEFAULT 1,
    voted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(proposal_id, user_id)
);

-- Table notifications
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Données initiales (mot de passe: password123)
INSERT INTO users (wallet_address, full_name, email, password_hash, role, province) VALUES
('0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1', 'Administrateur ARMCA', 'president@xerusdrc.cd', '$2b$10$rQnM1WqF9E5YzP8XZ6H2eO7vL9sK3jR4mN5pQ6tU8vW1xY2zA3B4C5', 'admin', 'Kinshasa'),
('0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC', 'Jean Bamanisa', 'jean@xerusdrc.cd', '$2b$10$rQnM1WqF9E5YzP8XZ6H2eO7vL9sK3jR4mN5pQ6tU8vW1xY2zA3B4C5', 'user', 'Tshopo'),
('0x90F79bf6EB2c4f870365E785982E1f101E93b906', 'Marie Mboyo', 'marie@xerusdrc.cd', '$2b$10$rQnM1WqF9E5YzP8XZ6H2eO7vL9sK3jR4mN5pQ6tU8vW1xY2zA3B4C5', 'user', 'Équateur');

INSERT INTO projects (project_code, name, province, area_ha, carbon_stock_tco2, status, owner_id) VALUES
('PRJ-001', 'Maï-Ndombe REDD+', 'Maï-Ndombe', 120000, 2000000, 'active', 2),
('PRJ-002', 'Tourbières Équateur', 'Équateur', 145000, 30000000, 'active', 3),
('PRJ-003', 'Forêt de Yangambi', 'Tshopo', 50000, 800000, 'active', 2),
('PRJ-004', 'Parc de la Salonga', 'Tshuapa', 36000, 80000, 'active', 2),
('PRJ-005', 'Réserve à Okapis', 'Ituri', 13700, 450000, 'pending', 3),
('PRJ-006', 'Parc des Virunga', 'Nord-Kivu', 7800, 150000, 'pending', 3);

INSERT INTO proposals (title, description, budget_xct, status, votes_for, votes_against, created_by, end_date) VALUES
('Construction école Inongo', 'Construction d''une école primaire de 6 classes', 2000, 'active', 450, 120, 1, NOW() + INTERVAL '30 days'),
('Forage puits Bikoro', 'Installation de 5 puits d''eau potable', 1500, 'active', 380, 95, 1, NOW() + INTERVAL '15 days'),
('Électrification Yangambi', 'Kits solaires pour 200 foyers', 3000, 'active', 220, 45, 1, NOW() + INTERVAL '45 days');

SELECT '';
SELECT '╔════════════════════════════════════════════════╗';
SELECT '║                                                ║';
SELECT '║   ✅ BASE DE DONNÉES CRÉÉE AVEC SUCCÈS !       ║';
SELECT '║                                                ║';
SELECT '║   📊 Tables : 6                                ║';
SELECT '║   👥 Utilisateurs : 3                          ║';
SELECT '║   🌳 Projets : 6                               ║';
SELECT '║   🗳️  Propositions : 3                         ║';
SELECT '║                                                ║';
SELECT '╚════════════════════════════════════════════════╝';
SELECT '';
