# Портфолио Максима Кирсанова

`site/` — опубликованный сайт (статические файлы). Сделан в Claude Design, разложен из одного HTML
в обычные файлы скриптами из `tools/`: картинки, постеры, петли и полные ролики 720p лежат отдельно,
шрифты в WOFF2, React и рантайм Claude Design локально, без внешних CDN.

Публикация: пуш в `main` → GitHub Actions → Yandex Object Storage (`.github/workflows/deploy-yandex.yml`).
Нужны переменные репозитория `YC_SA_ID` (сервисный аккаунт) и `YC_BUCKET` (имя бакета = домен сайта).
Ключей и токенов в репозитории нет: вход через GitHub OIDC и Workload Identity Federation Yandex Cloud.

Обновить сайт после правок в Claude Design:
1. Сохранить свежий HTML из artifact и разобрать его: `python3 -I tools/unpack.py source.html /tmp/unpacked`
2. Собрать: `python3 -I tools/build.py /tmp/unpacked <папка с роликами 720p> site tools/head-extra.html`
3. Проверить локально (`python3 -m http.server` в `site/`, затем `node tools/check.js .`) и запушить.
