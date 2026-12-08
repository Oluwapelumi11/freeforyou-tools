# freeforyou.tools — Astro static hub
# Build stage: compile the Astro site to static files in /app/dist
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve stage: nginx serves the static output
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80

# Container-level health check (safe busybox-wget form; discards the body).
# Makes the image report its own health to Coolify/Docker regardless of any
# orchestrator-side probe config.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://localhost/healthz || exit 1
