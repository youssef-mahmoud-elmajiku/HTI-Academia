@echo off
chcp 65001 > nul
title تشغيل منظومة المعهد التكنولوجي العالي ببني سويف - HTI BNS

echo =========================================================================
echo    المعهد التكنولوجي العالي ببني سويف - المنظومة الذكية (React + Laravel)
echo =========================================================================
echo.

echo [1/2] جاري تشغيل خادم الباك إند (Laravel API) على المنفذ 8000...
start "HTI Backend - Laravel" cmd /k "cd /d "%~dp0backend" && "C:\xampp\php\php.exe" artisan serve --host=127.0.0.1 --port=8000"

echo [2/2] جاري تشغيل خادم الواجهة الأمامية (React Vite) على المنفذ 5173...
start "HTI Frontend - React" cmd /k "cd /d "%~dp0frontend" && npm run dev -- --host 127.0.0.1 --port 5173"

echo.
echo =========================================================================
echo    تم تشغيل المنظومة بنجاح!
echo    - الموقع والبوابة (React): http://localhost:5173
echo    - الخادم والـ API (Laravel): http://localhost:8000
echo    - حساب الطالب التجريبي: كود 202410101 / كلمة المرور: student123456
echo    - حساب إدارة المعهد: admin@hightech.edu.eg / كلمة المرور: admin123456
echo =========================================================================
echo.
pause

