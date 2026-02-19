import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import MessageArea from './components/MessageArea'
import UserList from './components/UserList'
import MessageInput from './components/MessageInput'

const API_BASE = 'http://localhost:8000'
const WS_BASE = 'ws://localhost:8000'

function App() {
  const [username, setUsername] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginInput, setLoginInput] = useState('')
  const [messages, setMessages] = useState([])
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const ws = useRef(null)

  // Conectar WebSocket cuando el usuario inicia sesión
  useEffect(() => {
    if (!isLoggedIn) return

    const connectWebSocket = () => {
      ws.current = new WebSocket(`${WS_BASE}/ws/${username}`)

      ws.current.onmessage = (event) => {
        const data = JSON.parse(event.data)
        
        if (data.type === 'message') {
          setMessages(prev => [...prev, {
            username: data.username,
            content: data.content,
            timestamp: data.timestamp
          }])
        } else if (data.type === 'user_joined') {
          fetchUsers()
        } else if (data.type === 'user_left') {
          fetchUsers()
        }
      }

      ws.current.onerror = () => {
        setError('Error en conexión WebSocket')
      }
    }

    connectWebSocket()

    return () => {
      if (ws.current) ws.current.close()
    }
  }, [isLoggedIn, username])

  // Obtener mensajes y usuarios al conectarse
  useEffect(() => {
    if (isLoggedIn) {
      fetchMessages()
      fetchUsers()
      // Refrescar lista de usuarios cada 5 segundos
      const interval = setInterval(fetchUsers, 5000)
      return () => clearInterval(interval)
    }
  }, [isLoggedIn])

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!loginInput.trim()) {
      setError('Ingresa un nombre de usuario')
      return
    }

    try {
      const response = await axios.post(`${API_BASE}/api/login`, null, {
        params: { username: loginInput }
      })
      setUsername(loginInput)
      setIsLoggedIn(true)
      setLoginInput('')
      setError('')
    } catch (err) {
      setError('Error al conectar. Intenta otro nombre.')
    }
  }

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/messages`)
      setMessages(response.data)
    } catch (err) {
      console.error('Error al obtener mensajes', err)
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/users`)
      setUsers(response.data)
    } catch (err) {
      console.error('Error al obtener usuarios', err)
    }
  }

  const handleSendMessage = (content) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ content }))
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h1>Chat Interno</h1>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              className="input"
            />
            <button type="submit" className="btn-login">Conectar</button>
          </form>
          {error && <p className="error">{error}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className="chat-container">
      <div className="chat-main">
        <div className="chat-header">
          <h1>Chat Interno</h1>
          <p className="user-badge">Usuario: {username}</p>
        </div>
        
        <div className="chat-content">
          <MessageArea messages={messages} currentUser={username} />
          <MessageInput onSendMessage={handleSendMessage} />
        </div>
      </div>

      <aside className="sidebar">
        <h2>Usuarios Conectados</h2>
        <UserList users={users} currentUser={username} />
      </aside>
    </div>
  )
}

export default App
