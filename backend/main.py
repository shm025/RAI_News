from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from routes import auth, articles, interactions, recommendations

# Create tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="RAI News - Sample Client", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(articles.router)
app.include_router(interactions.router)
app.include_router(recommendations.router)


@app.get("/api/health")
def health():
    return {"status": "ok"}
