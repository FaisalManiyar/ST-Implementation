@echo off
cd /d "%~dp0"
echo Implementation Studio - local development server
echo.
where py >nul 2>&1
if %errorlevel%==0 (
    py -3 server.py
) else (
    python server.py
)
echo.
echo Server has stopped. Press any key to close.
pause >nul
