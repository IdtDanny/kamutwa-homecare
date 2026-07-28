# backend/Dockerfile
# FROM node:18-alpine

# WORKDIR /usr/src/app

# # Install dependencies first (caching benefit)
# COPY package*.json ./
# RUN npm install

# # Copy rest of code
# COPY . .

# # Expose port
# EXPOSE 3000

# # Run in development mode
# CMD ["npm", "run", "start:dev"]

### ---------------------------------------- -------------------- 

#################################################################

# FROM node:18-alpine

# WORKDIR /usr/src/app

# # Install pnpm globally
# RUN npm install -g pnpm

# # Copy package files
# COPY package*.json ./

# # WARNING: Do NOT copy pnpm-lock.yaml if it's missing or out of sync.

# # Install dependencies from scratch (with no existing lockfile)
# RUN pnpm install --strict-peer-dependencies=false --no-frozen-lockfile

# # Copy rest of source code
# COPY . .

# EXPOSE 3000
# CMD ["pnpm", "run", "start:dev"]

### ------------------------------

#################################################################

# FROM node:18-alpine
# FROM node:18-slim
FROM node:18

WORKDIR /usr/src/app

# Install pnpm globally
RUN npm install -g pnpm

# Copy built dist from your host
COPY dist ./dist

# Copy package files
COPY package*.json pnpm-lock.yaml ./

# Install only production dependencies
RUN pnpm install --strict-peer-dependencies=false --prod

EXPOSE 3000

CMD ["node", "dist/main"]

###########################################################

### Bullseye - Dockerfile

# FROM node:18-bullseye

# WORKDIR /usr/src/app

# # Install pnpm globally
# RUN npm install -g pnpm

# # Copy all source code
# COPY . .

# # Install all dependencies (including dev, so the build works)
# RUN pnpm install --strict-peer-dependencies=false

# # Build the application INSIDE the container
# RUN pnpm build

# EXPOSE 3000

# # Run the compiled output
# CMD ["node", "dist/main"]