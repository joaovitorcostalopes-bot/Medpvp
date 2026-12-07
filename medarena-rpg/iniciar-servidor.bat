@echo off
title MedArena RPG - Servidor Local
echo Iniciando MedArena RPG em http://localhost:8080 ...
start "" "http://localhost:8080"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8080
pause
