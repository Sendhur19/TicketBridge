FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=development

# Copy package files first for better layer caching
COPY package.json package-lock.json* ./

# Install all dependencies (including devDependencies for Vite)
RUN npm install --legacy-peer-deps

# Copy the rest of the source code
COPY . .

EXPOSE 5173

# Run Vite dev server, binding to all interfaces so Docker port mapping works
CMD ["npx", "vite", "--host", "0.0.0.0", "--port", "5173"]
