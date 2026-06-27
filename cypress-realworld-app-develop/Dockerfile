# --- cypress-realworld-app-develop/Dockerfile ---
# Cypress RealWorld App Docker Image
# Builds and runs a full-stack Express/React application

FROM node:22-bookworm-slim

LABEL maintainer="Cypress RealWorld App"
LABEL description="Cypress RealWorld App - A full-stack payment application"

# Install git (required for husky's postinstall hook) and curl (for health checks)
RUN apt-get update \
    && apt-get install -y --no-install-recommends git curl \
    && rm -rf /var/lib/apt/lists/*

# Install Yarn Classic (v1) - required, NOT compatible with Yarn Modern (v2+)
RUN npm install -g yarn@1 --force

WORKDIR /app

# Environment variables to skip unnecessary binary downloads during install
ENV CYPRESS_INSTALL_BINARY=0
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV NODE_ENV=development

# Copy the entire project (patch-package needs /patches folder at install time)
COPY . .

# Initialize git repo for husky and install dependencies with frozen lockfile
RUN git init -q . \
    && yarn install --frozen-lockfile

# Expose frontend (3000) and backend (3001) ports
EXPOSE 3000 3001

# Health check for the application
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:3001 || exit 1

# Start the application (prestart hook handles database seeding automatically)
# Runs both frontend (React/Vite) and backend (Express) services
CMD ["yarn", "start"]
