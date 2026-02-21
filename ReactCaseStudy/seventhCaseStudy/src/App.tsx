import './App.css'
import CollaboratorsList from './components/CollaboratorsList'
import { useSessionStore } from './store/sessionStore'
import { useHistoryStore } from './store/historyStore'

function App() {
  const { userId, setSession, clearSession } = useSessionStore()
  const { history, addHistoryEntry, clearHistory } = useHistoryStore()

  return (
    <div style={{ padding: 20 }}>

      <h1>📝 CollabNotes State Demo</h1>

      {/* SESSION */}
      <section>
        <h2>Session</h2>

        {userId ? (
          <>
            <p>Logged in as: {userId}</p>
            <button onClick={clearSession}>Logout</button>
          </>
        ) : (
          <button
            onClick={() =>
              setSession('user-123', 'token-abc', Date.now() + 3600000)
            }
          >
            Login
          </button>
        )}
      </section>

      <hr />

      {/* HISTORY */}
      <section>
        <h2>History Log</h2>

        <button
          onClick={() =>
            addHistoryEntry('note-1', 'edited')
          }
        >
          Add Edit Entry
        </button>

        <button onClick={clearHistory}>Clear History</button>

        <ul>
          {history.map((h, i) => (
            <li key={i}>
              {h.noteId} — {h.action} — {new Date(h.timestamp).toLocaleTimeString()}
            </li>
          ))}
        </ul>
      </section>

      <hr />

      {/* COLLABORATORS */}
      <section>
        <h2>Collaborators (React Query + Zustand)</h2>
        <CollaboratorsList />
      </section>

    </div>
  )
}

export default App
