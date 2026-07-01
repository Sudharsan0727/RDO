@echo off
echo Pushing files to GitHub...
git add .
git commit -m "Update project files"
git branch -M main
git remote remove origin
git remote add origin https://github.com/Sudharsan0727/RDO.git
git push -u origin main
echo Done.
pause
