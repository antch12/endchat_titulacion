import { useState, useRef } from 'react'

function MessageInput({ onSendMessage }) {
  const [input, setInput] = useState('')
  const inputRef = useRef(null)

  const handleSend = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onSendMessage(input)
      setInput('')
      inputRef.current?.focus()
    }
  }

  return (
    <form className="message-input" onSubmit={handleSend}>
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Escribe un mensaje..."
        className="input"
      />
      <button type="submit" className="btn-send">Enviar</button>
    </form>
  )
}

export default MessageInput
