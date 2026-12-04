FROM node:20-bookworm-slim

# Install Python 3, pip, venv, curl and ca-certificates
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    python3-pip \
    python3-venv \
    ca-certificates \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Set up Python virtual environment
RUN python3 -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

# Install Python dependencies
COPY api/requirements.txt ./api/requirements.txt
RUN pip install --no-cache-dir -r api/requirements.txt

# Install Node dependencies
COPY package*.json ./
RUN npm ci

# Copy application source code
COPY . .

# Build Next.js
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
RUN npm run build

# Make start script executable
RUN chmod +x ./start.sh

# Cloud Run default port
EXPOSE 8080

CMD ["./start.sh"]
