
# Build stage for client
FROM node:20-alpine AS client-builder
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Build stage for server
FROM node:20-alpine AS server-builder
WORKDIR /app/server
COPY server/package*.json ./
RUN npm install typescript -g
RUN npm install
COPY server/ ./
RUN tsc -b

# Production stage
FROM node:20-alpine
WORKDIR /app
# Copy built client files
COPY --from=client-builder /app/client/dist ./client/dist
# Copy server files and dependencies
COPY --from=server-builder /app/server/dist ./server/dist
COPY --from=server-builder /app/server/package*.json ./server/
WORKDIR /app/server
RUN npm install --production

ENV PORT=3000
EXPOSE 3000
CMD ["node", "dist/index.js"]