# Dockerfile
FROM node:20-alpine

# Рабочая директория внутри контейнера
WORKDIR /app

# Сначала только package*.json — чтобы кешировалась установка зависимостей
COPY package*.json ./

# Установка только прод-зависимостей
RUN npm install --only=production

# Копируем остальной код
COPY . .

# Порт, который слушает наше приложение
EXPOSE 8080

# Переменная окружения по умолчанию (можно переопределить при запуске)
ENV MONGODB_URI=mongodb://mongo:27017/phonebook

# Старт приложения
CMD ["node", "server.js"]
