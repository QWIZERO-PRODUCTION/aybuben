# Aybuben — Այբուբեն

Приложение для изучения армянского алфавита (Windows, Electron).

## Запуск локально
    npm install
    npm start

## Сборка exe через GitHub
1. Создайте публичный репозиторий и загрузите все файлы.
2. Actions → Build Windows exe → Run workflow (или `git tag v0.1.0 && git push --tags`).
3. Готовые .exe — в Artifacts или в Releases.

## SmartScreen / Defender
- Автозапуск и трей включаются только по вашему тумблеру в «Прогресс → Напоминания».
- Подпишите exe через SignPath Foundation (бесплатно для open-source: публичный репозиторий + лицензия MIT, нужна заявка на signpath.org).
- Пока не подписано: «Подробнее → Выполнить в любом случае».
- Отправьте exe на проверку: https://www.microsoft.com/wdsi/filesubmission
