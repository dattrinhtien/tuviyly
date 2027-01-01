#!/bin/bash
set -e

PORT=${PORT:-8080}

echo "=== Starting Vi An Y Quan (tuviyly) on Cloud Run (Port ${PORT}) ==="

# Khởi động FastAPI backend song song ở cổng nội bộ 8000 (không chặn Next.js)
python3 -m uvicorn api.main:app --host 127.0.0.1 --port 8000 &

# Khởi động ngay Next.js standalone server (không qua npx, boot ~0.2s)
exec env PORT="${PORT}" HOSTNAME="0.0.0.0" node server.js
