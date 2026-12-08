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

# Container-level health check. Probe 127.0.0.1 (not "localhost", which can
# resolve to IPv6 ::1 where nginx — listening only on IPv4 :80 — isn't bound).
# busybox wget, body discarded.
HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
