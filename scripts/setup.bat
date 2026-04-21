@echo off
chcp 65001 >nul
echo ================================================
echo    XERUS DRC - Installation Automatique
echo ================================================
echo.

:: Verification de Node.js
echo [1/5] Verification de Node.js...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ? Node.js n'est pas installe.
    echo ?? Telechargez-le depuis: https://nodejs.org
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ? Node.js est installe (%NODE_VERSION%)

:: Verification de npm
echo.
echo [2/5] Verification de npm...
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo ? npm est installe (%NPM_VERSION%)

:: Installation des dependances backend
echo.
echo [3/5] Installation des dependances backend...
cd backend
if not exist package.json (
    echo Creation de package.json...
    call npm init -y
)
echo Installation des packages...
call npm install express pg dotenv cors bcryptjs jsonwebtoken express-validator helmet morgan express-rate-limit
if %errorlevel% neq 0 (
    echo ? Erreur lors de l'installation des dependances
    cd ..
    pause
    exit /b 1
)
cd ..
echo ? Dependances backend installees

:: Creation du fichier .env
echo.
echo [4/5] Configuration de l'environnement...
if not exist backend\.env (
    (
        echo PORT=5000
        echo NODE_ENV=development
        echo DB_USER=postgres
        echo DB_HOST=localhost
        echo DB_NAME=xerus_drc_db
        echo DB_PASSWORD=admin123
        echo DB_PORT=5432
        echo JWT_SECRET=XerusDRC_Secret_Presidentiel_2024
        echo JWT_EXPIRE=7d
    ) > backend\.env
    echo ? Fichier .env cree
) else (
    echo ?? Fichier .env existe deja
)

:: Creation du fichier server.js
echo.
echo [5/5] Creation du serveur...
if not exist backend\server.js (
    (
        echo const express = require('express'^);
        echo const cors = require('cors'^);
        echo const helmet = require('helmet'^);
        echo const morgan = require('morgan'^);
        echo const path = require('path'^);
        echo require('dotenv'^).config(^);
        echo.
        echo const app = express(^);
        echo const PORT = process.env.PORT ^|^| 5000;
        echo.
        echo // Middlewares
        echo app.use(helmet({
        echo     contentSecurityPolicy: false,
        echo }^)^);
        echo app.use(morgan('dev'^)^);
        echo app.use(cors(^)^);
        echo app.use(express.json(^)^);
        echo app.use(express.urlencoded({ extended: true }^)^);
        echo.
        echo // Servir les fichiers statiques du frontend
        echo app.use(express.static(path.join(__dirname, '../frontend'^)^)^);
        echo.
        echo // Route de test API
        echo app.get('/api/health', (req, res^) =^> {
        echo     res.json({ 
        echo         status: 'OK', 
        echo         message: 'XERUS DRC API is running',
        echo         timestamp: new Date(^).toISOString(^)
        echo     }^);
        echo }^);
        echo.
        echo // Route principale
        echo app.get('/', (req, res^) =^> {
        echo     res.sendFile(path.join(__dirname, '../frontend/index.html'^)^);
        echo }^);
        echo.
        echo // Demarrage du serveur
        echo app.listen(PORT, (^) =^> {
        echo     console.log(''^);
        echo     console.log('??????????????????????????????????????????????????'^);
        echo     console.log('?                                                ?'^);
        echo     console.log('?   ?? XERUS DRC - Registre National Carbone    ?'^);
        echo     console.log('?   ?? Serveur demarre sur le port ' + PORT + '          ?'^);
        echo     console.log('?   ?? http://localhost:' + PORT + '                   ?'^);
        echo     console.log('?                                                ?'^);
        echo     console.log('?   ???? Republique Democratique du Congo         ?'^);
        echo     console.log('?                                                ?'^);
        echo     console.log('??????????????????????????????????????????????????'^);
        echo     console.log(''^);
        echo }^);
    ) > backend\server.js
    echo ? server.js cree
) else (
    echo ?? server.js existe deja
)

echo.
echo ================================================
echo    ? INSTALLATION TERMINEE AVEC SUCCES !
echo ================================================
echo.
echo ?? Pour demarrer le serveur :
echo    cd backend
echo    npm start
echo.
echo ?? Acces :
echo    - Site principal : http://localhost:5000
echo    - API Health     : http://localhost:5000/api/health
echo.
echo ?? Identifiants demo (a configurer plus tard) :
echo    Email    : president@xerusdrc.cd
echo    Password : RDC2024!
echo.
echo ================================================
pause
