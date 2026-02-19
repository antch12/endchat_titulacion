# Quick Start Guide - Chat Interno

## Inicio Rápido (Windows)

### Terminal 1 - Backend

```bash
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno (PowerShell)
venv\Scripts\Activate.ps1
# O en CMD:
venv\Scripts\activate.bat

# Instalar dependencias
pip install -r requirements.txt

# Ejecutar servidor
python main.py
```

Verás: `INFO:     Uvicorn running on http://0.0.0.0:8000`

---

### Terminal 2 - Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

Verás: `Local: http://localhost:5173/`

---

### ¡Listo! 🎉

1. Abre el navegador en `http://localhost:5173`
2. Ingresa un username
3. Abre otra pestaña con otro username
4. ¡Prueba el chat!

---

## Comando Completo de Inicio (One-Liner)

Si los puertos están libres, desde la carpeta raíz:

```bash
# Terminal 1
cd backend && python -m venv venv && venv\Scripts\activate.bat && pip install -r requirements.txt && python main.py

# Terminal 2 (simultáneamente)
cd frontend && npm install && npm run dev
```

---

## URLs de Acceso

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs Interactivos**: http://localhost:8000/docs
- **WebSocket**: ws://localhost:8000/ws/{username}

---

## Archivos Importantes

| Archivo | Descripción |
|---------|-------------|
| `backend/main.py` | Servidor FastAPI con WebSockets |
| `frontend/src/App.jsx` | Componente principal React |
| `backend/models.py` | Modelos de base de datos |
| `backend/database.py` | Configuración SQLite|
| `frontend/src/components/` | Componentes reutilizables |

---

## Requisitos Previos

- Python 3.11+ (para backend)
- Node.js 16+ (para frontend)
- Un navegador moderno

Verifica con:
```bash
python --version
node --version
npx --version
```

---

## Tips

- 💡 Abre http://localhost:8000/docs para ver documentación interactiva de la API
- 📌 Puedes conectarte desde diferentes PCs en la red si cambias `localhost` por la IP local
- 🔄 El frontend se actualiza automáticamente con cambios (HMR)
- 💾 Los mensajes se guardan en `backend/chat.db`

