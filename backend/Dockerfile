
# Stage 1: Build dependencies
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Remove development dependencies
RUN npm prune --omit=dev


# Stage 2: Production image
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Copy only production dependencies
COPY --from=build --chown=node:node /app/node_modules ./node_modules

# Copy application files
COPY --from=build --chown=node:node /app/package*.json ./
COPY --from=build --chown=node:node /app/server.js ./
COPY --from=build --chown=node:node /app/src ./src

# Run as non-root user
USER node

EXPOSE 5000

CMD ["npm", "start"]
