# Étape 1 : compilation du build Vite
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Étape 2 : image d'exécution minimale
FROM node:24-alpine
RUN echo "os-refresh 2026-12-10" && apk upgrade --no-cache
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY --from=build /app/dist ./dist
COPY server.js ./
USER node
EXPOSE 3000
CMD ["node", "server.js"]
