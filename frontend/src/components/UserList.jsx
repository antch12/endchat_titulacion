function UserList({ users, currentUser }) {
  return (
    <div className="user-list">
      {users.map((user) => (
        <div 
          key={user.id}
          className={`user-item ${user.username === currentUser ? 'current' : ''}`}
        >
          <span className="online-indicator"></span>
          {user.username}
          {user.username === currentUser && <span className="badge">(Tú)</span>}
        </div>
      ))}
      {users.length === 0 && <p className="empty">Sin usuarios</p>}
    </div>
  )
}

export default UserList
