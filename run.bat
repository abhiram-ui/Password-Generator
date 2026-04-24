@echo off
echo Starting Password Generator Server...
echo Opening in your default browser...

:: Open the browser
start http://localhost:8080

:: Start the Python HTTP Server
python -m http.server 8080
