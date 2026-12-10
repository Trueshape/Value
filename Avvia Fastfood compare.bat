@echo off
rem Starts a local server on port 5201 and opens Fastfood compare in the browser.
where python >nul 2>nul || (echo Python non trovato: scaricalo da https://www.python.org/downloads/ oppure apri index.html direttamente. & start https://www.python.org/downloads/ & pause & exit /b)
cd /d "%~dp0"
start "" http://127.0.0.1:5201/index.html
python -m http.server 5201 --bind 127.0.0.1
