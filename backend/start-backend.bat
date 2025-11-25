@echo off
echo Starting TheMealDB Explorer Backend...
cd /d %~dp0
mvn spring-boot:run
pause

