import useNotificationStore from '../store/notificationStore'

export default function NotificationList() {
  const notifications = useNotificationStore(
    (state) => state.notifications
  )

  const markAsRead = useNotificationStore(
    (state) => state.markAsRead
  )

  const unreadNotifications = notifications.filter(
    (n) => !n.read
  )

  if (unreadNotifications.length === 0) {
    return <p>No new notifications 🎉</p>
  }

  return (
    <ul>
      {unreadNotifications.map((n) => (
        <li key={n.id}>
          <strong>[{n.type.toUpperCase()}]</strong> {n.message}
          <button onClick={() => markAsRead(n.id)}>
            Mark as read
          </button>
        </li>
      ))}
    </ul>
  )
}
