@echo off
title MTR GAMING-16 - Update YouTube Data
echo Updating latest videos, live streams, shorts and views from YouTube...
echo.
python "%~dp0scripts\update_data.py"
echo.
if %errorlevel%==0 (
  echo SUCCESS! Refresh your browser (F5) to see the latest views and live streams.
) else (
  echo Update failed. Please check your internet connection or Python/yt-dlp installation.
)
echo.
pause
