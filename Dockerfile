# Use Cypress base image
FROM cypress/browsers:node-24.22.1-chrome-156.0.8078.73-1-ff-159.0-edge-156.0.4314.50-1

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./
COPY cypress.config.js ./

# Install dependencies
RUN npm ci

# Copy other project files
COPY . .

# Default command to run Cypress UI tests
CMD ["npm", "run", "test:ui-dev"]