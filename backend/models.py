from sqlalchemy import Column, Integer, String, DateTime, func
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class User(Base):
    """Modelo de usuario conectado"""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True)
    username = Column(String(50), unique=True, nullable=False)
    connected = Column(Integer, default=1)  # 1 = conectado, 0 = desconectado
    created_at = Column(DateTime, default=datetime.utcnow)

class Message(Base):
    """Modelo de mensajes del chat"""
    __tablename__ = "messages"
    
    id = Column(Integer, primary_key=True)
    username = Column(String(50), nullable=False)
    content = Column(String(1000), nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)
