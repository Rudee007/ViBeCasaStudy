import { useDesignHubStore } from "../store/DesginHubStore";
import { useEffect } from "react";


const fakeNotifications = [
  { id: "1", message: "Design approved", read: false },
  { id: "2", message: "New collaborator added", read: false },
  { id: "3", message: "Export completed", read: true },
];

export default function NotificationsPanel() {
  const notification = useDesignHubStore((s) => s.notification);
  const markAsRead = useDesignHubStore((s) => s.markAsRead);
  const addNotification = useDesignHubStore((s) => s.addNotification);


useEffect(() => {
  if (notification && notification.length > 0) return;

  addNotification(
    fakeNotifications.map(({ id, message }) => ({ id, message }))
  );
}, [notification]);


  if (!notification?.length) return <p>No notifications is there</p>;

  const unread = notification.filter((n) => !n.read);



  return (
    <div className="p-4 border rounded space-y-2">
      <h3>Unread</h3>

      {unread.map((n) => (
        <div key={n.id} className="flex justify-between">
          <span>{n.message}</span>
          <button
            onClick={() => markAsRead({ id: n.id, read: true })}
            className="text-blue-600"
          >
            Mark read
          </button>
        </div>
      ))}
    </div>
  );
}
