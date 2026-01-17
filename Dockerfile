# Multi-stage build for production

# Stage 1: Build client
FROM node:18-alpine AS client-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Server
FROM node:18-alpine
WORKDIR /app

# Copy server files
COPY package*.json ./
COPY server/ ./server/

# Install production dependencies
RUN npm install --production

# Copy built client files
COPY --from=client-build /app/client/build ./client/build

# Expose port
EXPOSE 5000

# Start server
CMD ["node", "server/index.js"]
