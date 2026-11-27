# backend/Dockerfile
FROM node:18-slim AS base
WORKDIR /usr/src/app
ENV NODE_ENV=production

# Install dependencies
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --production

# Copy app source
FROM base AS runner
COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY . .

# Expose backend port
EXPOSE 5002

# Start backend
CMD ["node", "src/index.js"]
