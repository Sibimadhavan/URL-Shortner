@echo off
echo Creating frontend build...

REM Create the dist directory if it doesn't exist
if not exist "frontend\dist" mkdir frontend\dist

REM Copy the HTML file to dist
if exist "frontend\dist\index.html" (
    echo Frontend dist folder already exists
) else (
    echo ^<!DOCTYPE html^> > frontend\dist\index.html
    echo ^<html^> >> frontend\dist\index.html
    echo ^<head^> >> frontend\dist\index.html
    echo     ^<meta charset="utf-8"^> >> frontend\dist\index.html
    echo     ^<title^>Mini URL Shortener^</title^> >> frontend\dist\index.html
    echo     ^<link rel="stylesheet" href="../src/styles/App.css"^> >> frontend\dist\index.html
    echo ^</head^> >> frontend\dist\index.html
    echo ^<body^> >> frontend\dist\index.html
    echo     ^<div id="root"^>^</div^> >> frontend\dist\index.html
    echo     ^<script type="module" src="../src/main.jsx"^>^</script^> >> frontend\dist\index.html
    echo ^</body^> >> frontend\dist\index.html
    echo ^</html^> >> frontend\dist\index.html
    echo Frontend build created
)

echo Frontend prepared in dist/ folder