@echo off
chcp 65001 >nul
title XERUS DRC - Démarrage

echo.
echo ================================================
echo    🚀 XERUS DRC - DÉMARRAGE (PORT 5001)
echo ================================================
echo.

echo 📌 Démarrage du backend...
start "XERUS DRC - Backend" cmd /k "cd /d C:\Users\Damien\xerus-drc-credit-carbone\backend && npm start"

echo ⏳ Attente de 6 secondes...
timeout /t 6 /nobreak >nul

echo 🌐 Ouverture du navigateur...
start chrome "http://localhost:5001"

echo.
echo ================================================
echo    ✅ PLATEFORME DÉMARRÉE !
echo    🌍 http://localhost:5001
echo ================================================
echo.
pause