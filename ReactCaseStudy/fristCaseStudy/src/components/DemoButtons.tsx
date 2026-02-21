import React from 'react'
import useNotificationStore from '../store/notificationStore'

export default function DemoButtons() {
  const addNotification = useNotificationStore(
    (state) => state.addNotification
  )
  const clearNotifications = useNotificationStore(
    (state) => state.clearNotifications
  )

  return (
    <div style={{ marginBottom: '16px' }}>
      <button
        onClick={() =>
          addNotification('Profile updated successfully', 'success')
        }
      >
        Add Success
      </button>

      <button
        onClick={() =>
          addNotification('Invalid credentials', 'error')
        }
        style={{ marginLeft: '8px' }}
      >
        Add Error
      </button>

      <button
        onClick={() =>
          addNotification('New feature available', 'info')
        }
        style={{ marginLeft: '8px' }}
      >
        Add Info
      </button>

      <button
        onClick={clearNotifications}
        style={{ marginLeft: '8px' }}
      >
        Clear All
      </button>
    </div>
  )
}
