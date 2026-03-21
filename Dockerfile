FROM node:18-alpine

WORKDIR /app

# Copy backend files
COPY backend/ ./backend/
WORKDIR /app/backend

# Install dependencies
RUN npm install --production

# Expose port
EXPOSE 3001

# Start server
CMD ["npm", "start"]
