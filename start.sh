#!/bin/bash
set -e

PORT=${PORT:-8080}

echo "=== Starting TuViYLy Application on Cloud Run ==="
echo "Port: ${PORT}"

# Khởi động FastAPI backend chạy ở cổng nội bộ 8000
echo "Starting FastAPI backend on 127.0.0.1:8000..."
python3 -m uvicorn api.main:app --host 127.0.0.1 --port 8000 &
BACKEND_PID=$!

# Đợi FastAPI khởi động xong
echo "Waiting for FastAPI to initialize..."
for i in {1..30}; do
  if curl -s http://127.0.0.1:8000/docs > /dev/null 2>&1 || curl -s http://127.0.0.1:8000/api/tuvi > /dev/null 2>&1; then
    echo "FastAPI backend is ready (PID: $BACKEND_PID)!"
    break
  fi
  sleep 0.5
done

# Khởi động Next.js lắng nghe cổng PORT của Cloud Run
echo "Starting Next.js frontend on 0.0.0.0:${PORT}..."
exec npx next start -p ${PORT} -H 0.0.0.0
