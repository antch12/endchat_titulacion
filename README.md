# Chat Interno - Aplicación Web en Tiempo Real

Aplicación de chat interno construida con **FastAPI** (backend) y **React** (frontend).

## Estructura del Proyecto

```
chat-interno/
├── backend/
│   ├── main.py           # FastAPI app con WebSockets
│   ├── models.py         # Modelos SQLAlchemy
│   ├── database.py       # Configuración de BD
│   └── requirements.txt  # Dependencias Python
└── frontend/
    ├── src/
    │   ├── components/   # Componentes React
    │   ├── App.jsx       # Componente principal
    │   ├── main.jsx      # Entry point
    │   └── style.css     # Estilos globales
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Configuración e Instalación

### Backend (Python)

1. **Navega a la carpeta backend:**
```bash
cd backend
```

2. **Crear entorno virtual:**
```bash
python -m venv venv
```

3. **Activar el entorno virtual:**

   - **Windows (Command Prompt):**
   ```bash
   venv\Scripts\activate.bat
   ```

   - **Windows (PowerShell):**
   ```bash
   venv\Scripts\Activate.ps1
   ```

   - **Linux/macOS:**
   ```bash
   source venv/bin/activate
   ```

4. **Instalar dependencias:**
```bash
pip install -r requirements.txt
```

5. **Ejecutar el servidor:**
```bash
python main.py
```

El backend estará disponible en `http://localhost:8000`

**Endpoints principales:**
- `POST /api/login` - Login de usuario
- `GET /api/users` - Lista de usuarios conectados
- `GET /api/messages` - Obtener últimos mensajes
- `WS /ws/{username}` - WebSocket para mensajería en tiempo real

---

### Frontend (Node.js)

1. **Navega a la carpeta frontend (en otra terminal):**
```bash
cd frontend
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Ejecutar en modo desarrollo:**
```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

**Construir para producción:**
```bash
npm run build
```

---

## Cómo Usar

1. **Abre el navegador** en `http://localhost:5173` (o la URL que muestre Vite)

2. **Ingresa un username** y presiona "Conectar"

3. **Abre otras pestañas/ventanas** con nombres de usuario diferentes para probar el chat en tiempo real

4. **Escribe mensajes** y verás que aparecen instantáneamente en todas las ventanas conectadas

5. **Los usuarios conectados** se muestran en la barra lateral derecha

---

## Tecnologías Utilizadas

### Backend
- **FastAPI** - Framework web ligero
- **Python 3.11+**
- **SQLAlchemy** - ORM para base de datos
- **SQLite** - Base de datos local
- **Uvicorn** - Servidor ASGI
- **WebSockets** - Comunicación en tiempo real

### Frontend
- **React 18** - Librería de UI
- **Vite** - Build tool moderno
- **Axios** - Cliente HTTP
- **JavaScript (ES6+)**

---

## Características

✅ **Login simple** (sin contraseña, solo username)
✅ **Chat en tiempo real** con WebSockets
✅ **Lista de usuarios conectados** actualizada en vivo
✅ **Persistencia de mensajes** en SQLite
✅ **Interfaz responsive** (funciona en móvil y desktop)
✅ **Auto-scroll** en área de mensajes
✅ **Timestamps** en cada mensaje
✅ **Notificaciones** cuando usuarios se conectan/desconectan

---

## Notas Importantes

- El chat está configurado para la **red local** (0.0.0.0)
- Las conexiones WebSocket en navegadores requieren HTTP (no HTTPS local con WebSocket)
- Los cambios en código se actualizan automáticamente en Vite (Hot Module Replacement)
- La base de datos SQLite se crea automáticamente en `backend/chat.db`

---

## Solución de Problemas

**Error: "Connection refused" en frontend**
- Verifica que el backend está ejecutándose en `localhost:8000`

**Error: CORS en la consola**
- El CORS está configurado para aceptar todas las origins. Si necesitas restringir, edita `main.py`

**WebSocket no conecta**
- Asegúrate de que el backend está corriendo
- Verifica que usas HTTP (no HTTPS) en desarrollo local

**Puerto 5173 en uso**
- Cambia el puerto en `vite.config.js` bajo `server.port`

---

## Próximos Pasos (Opcionales para Producción)

- Agregar autenticación con tokens (JWT)
- Implementar salas de chat
- Guardar historial más completo
- Agregar notificaciones de escritura
- Desplegar en servidor real
- Cambiar a PostgreSQL para producción

---

Desarrollado con 🚀
