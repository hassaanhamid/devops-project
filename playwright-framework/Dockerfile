# --- playwright-framework/Dockerfile ---
# Place this file directly inside the playwright-framework folder.
#
# IMPORTANT: PLAYWRIGHT_VERSION below must match the @playwright/test
# version already installed in this project, or you'll get a
# "browser binaries don't match" error at runtime. Check yours with:
#   npx playwright --version
# (run from inside playwright-framework, where it's installed)

ARG PLAYWRIGHT_VERSION=1.61.0
FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble

WORKDIR /usr/src/app

# Default to CI mode and assume tests will run against the app container
# when `DOCKER=1` is set (playwright.config.js already checks this).
ENV CI=true
ENV DOCKER=1

# Install dependencies (use package-lock.json when present).
COPY package*.json ./
RUN npm ci --silent

# Copy project files
COPY . .

# Use the default test command. You can override this at `docker run` time
# (for example to run a single test or different reporter).
CMD ["npx", "playwright", "test"]
