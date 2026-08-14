FROM node:18-alpine
WORKDIR /app

# Install dependencies
COPY backend/package*.json ./backend/
RUN cd backend && npm ci --only=production

COPY . .
WORKDIR /app/backend

EXPOSE 5000
CMD ["node", "index.js"]
