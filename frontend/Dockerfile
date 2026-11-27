# frontend/Dockerfile
# Stage 1 — build with Node
FROM node:18-slim AS build
WORKDIR /app

# Accept build-time argument for Vite env (will be baked into the static build)
ARG VITE_API_BASE
ENV VITE_API_BASE=${VITE_API_BASE}

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy source
COPY . .

# Build the app (Vite reads VITE_* envs at build time)
RUN npm run build

# Stage 2 — serve with nginx
FROM nginx:stable-alpine AS prod
# Remove default nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy built files from previous stage
COPY --from=build /app/dist /usr/share/nginx/html

# Copy custom nginx config (optional but recommended for SPA routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
