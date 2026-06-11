# backend/Dockerfile
FROM node:18-alpine

WORKDIR /usr/src/app

# Install dependencies first (caching benefit)
COPY package*.json ./
RUN npm install

# Copy rest of code
COPY . .

# Expose port
EXPOSE 3000

# Run in development mode
CMD ["npm", "run", "start:dev"]