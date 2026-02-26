# Инструкция по деплою в продакшн

## Предварительные требования

1. Docker и Docker Compose установлены на сервере
2. Nginx Proxy Manager настроен и работает
3. Создана сеть `proxy-network` для Nginx Proxy Manager

## Создание сети (если не создана)

```bash
docker network create proxy-network
```

## Деплой приложения

### Вариант 1: Автоматический деплой

```bash
# Делаем скрипт исполняемым
chmod +x deploy.sh

# Запускаем деплой
./deploy.sh
```

### Вариант 2: Ручной деплой

```bash
# Собираем и запускаем контейнер
docker-compose up -d --build

# Проверяем статус
docker-compose ps
```

## Настройка Nginx Proxy Manager

1. Откройте веб-интерфейс Nginx Proxy Manager
2. Перейдите в "Proxy Hosts"
3. Нажмите "Add Proxy Host"
4. Заполните поля:
   - **Domain Names**: `hello-olzhas.kz` (можно добавить и `www.hello-olzhas.kz`)
   - **Scheme**: `http`
   - **Forward Hostname/IP**: `resume-portfolio` (имя контейнера)
   - **Forward Port**: `80`
5. Во вкладке "SSL" включите SSL и выберите "Request a new SSL Certificate"
6. Сохраните настройки

## Полезные команды

```bash
# Просмотр логов
docker-compose logs -f

# Остановка контейнера
docker-compose down

# Перезапуск
docker-compose restart

# Обновление (пересборка)
docker-compose up -d --build --force-recreate
```

## Структура файлов

- `Dockerfile` - конфигурация Docker образа
- `docker-compose.yml` - конфигурация сервисов
- `nginx.conf` - конфигурация Nginx
- `.dockerignore` - файлы, исключаемые из образа
- `deploy.sh` - скрипт автоматического деплоя

## Порты

- Приложение будет доступно на порту 3000
- Nginx Proxy Manager перенаправит трафик с `hello-olzhas.kz` на этот порт

## Важные моменты для домена hello-olzhas.kz

1. Убедитесь, что DNS записи домена указывают на IP вашего сервера:
   - A запись: `hello-olzhas.kz` → IP сервера
   - A запись: `www.hello-olzhas.kz` → IP сервера (опционально)

2. В Nginx Proxy Manager в поле "Domain Names" укажите:
   ```
   hello-olzhas.kz
   www.hello-olzhas.kz
   ```

3. После настройки сайт будет доступен по адресу: https://hello-olzhas.kz