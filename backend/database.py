from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import Base

# Crear base de datos SQLite
DATABASE_URL = "sqlite:///./chat.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def init_db():
    """Crear todas las tablas en la base de datos"""
    Base.metadata.create_all(bind=engine)

def get_db():
    """Dependencia para obtener la sesión de BD"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
