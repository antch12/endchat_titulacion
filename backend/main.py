import json
from fastapi import FastAPI, WebSocket, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import desc
from database import init_db, get_db, SessionLocal
from models import User, Message
import uvicorn

app = FastAPI(title="Chat Interno API")

# Configurar CORS para permitir conexiones desde el frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En producción, especificar origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Almacenar conexiones WebSocket activas
connected_clients: dict[str, WebSocket] = {}

@app.on_event("startup")
def startup_event():
    """Inicializar BD al arrancar"""
    init_db()

@app.post("/api/login")
def login(username: str):
    """Login básico - registrar usuario en BD"""
    db = SessionLocal()
    try:
        # Verificar si usuario ya existe
        user = db.query(User).filter(User.username == username).first()
        if user:
            user.connected = 1
        else:
            user = User(username=username, connected=1)
            db.add(user)
        db.commit()
        return {"username": username, "status": "logged_in"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        db.close()

@app.get("/api/users")
def get_users():
    """Obtener lista de usuarios conectados"""
    db = SessionLocal()
    try:
        users = db.query(User).filter(User.connected == 1).all()
        return [{"id": u.id, "username": u.username} for u in users]
    finally:
        db.close()

@app.get("/api/messages")
def get_messages(limit: int = 50):
    """Obtener últimos mensajes"""
    db = SessionLocal()
    try:
        messages = db.query(Message).order_by(desc(Message.timestamp)).limit(limit).all()
        messages.reverse()  # Mostrar del más antiguo al más nuevo
        return [
            {
                "id": m.id,
                "username": m.username,
                "content": m.content,
                "timestamp": m.timestamp.isoformat()
            }
            for m in messages
        ]
    finally:
        db.close()

@app.websocket("/ws/{username}")
async def websocket_endpoint(websocket: WebSocket, username: str):
    """WebSocket para chat en tiempo real"""
    await websocket.accept()
    connected_clients[username] = websocket
    
    # Notificar a todos que usuario se conectó
    await broadcast({
        "type": "user_joined",
        "username": username
    })
    
    try:
        while True:
            # Recibir mensaje del cliente
            data = await websocket.receive_text()
            message_data = json.loads(data)
            
            # Guardar mensaje en BD
            db = SessionLocal()
            try:
                message = Message(username=username, content=message_data["content"])
                db.add(message)
                db.commit()
            finally:
                db.close()
            
            # Enviar a todos los clientes conectados
            await broadcast({
                "type": "message",
                "username": username,
                "content": message_data["content"],
                "timestamp": message.timestamp.isoformat()
            })
    except Exception as e:
        print(f"Error: {e}")
    finally:
        # Usuario desconectado
        del connected_clients[username]
        await broadcast({
            "type": "user_left",
            "username": username
        })

async def broadcast(message: dict):
    """Enviar mensaje a todos los clientes conectados"""
    for client in connected_clients.values():
        try:
            await client.send_text(json.dumps(message))
        except Exception:
            pass

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
