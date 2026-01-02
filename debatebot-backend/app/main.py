from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

from .api import debates, votes

load_dotenv()

app = FastAPI(
    title="DebateBot Arena API",
    description="AI vs AI Debate Platform API",
    version="1.0.0",
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_URL", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(debates.router)
app.include_router(votes.router)


@app.get("/")
def root():
    return {"message": "Welcome to DebateBot Arena API", "docs": "/docs"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
