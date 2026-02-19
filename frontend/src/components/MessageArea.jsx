import { useEffect, useRef } from 'react'

function MessageArea({ messages, currentUser }) {
  const messagesEndRef = useRef(null)

  // Auto-scroll al final cuando llegan nuevos mensajes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="message-area">
      {messages.length === 0 ? (
        <div className="empty-state">No hay mensajes aún</div>
      ) : (
        messages.map((msg, idx) => (
          <div 
            key={idx}
            className={`message ${msg.username === currentUser ? 'own' : 'other'}`}
          >
            <strong>{msg.username}</strong>
            <p>{msg.content}</p>
            <span className="timestamp">
              {new Date(msg.timestamp).toLocaleTimeString()}
            </span>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default MessageArea
