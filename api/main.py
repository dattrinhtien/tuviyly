import os
import sys
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
PARENT_DIR = os.path.dirname(CURRENT_DIR)
for env_path in [
    os.path.join(CURRENT_DIR, ".env"),
    os.path.join(PARENT_DIR, ".env"),
    os.path.join(PARENT_DIR, ".env.local"),
]:
    if os.path.exists(env_path):
        load_dotenv(env_path, override=True)
load_dotenv(override=False)

if CURRENT_DIR not in sys.path:
    sys.path.append(CURRENT_DIR)

from tuvi import app as tuvi_app
from interpret import app as interpret_app

app = FastAPI(title="TuVi Web API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tuvi_app.router)
app.include_router(interpret_app.router)

@app.get("/")
def index():
    return {"status": "ok", "message": "TuVi API server is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
