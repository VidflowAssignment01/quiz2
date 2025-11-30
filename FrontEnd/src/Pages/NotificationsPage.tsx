import { useState } from "react";

// Define types for the notification
type Notification = {
  id: number; // You can change it to string if you're using string IDs
  title: string;
  description: string;
  timeAgo: string;
  read: boolean;
};

// Sample notifications data
const notifications: Notification[] = [
  {
    id: 1,
    title: "New Comment on Your Video",
    description: "Your video 'Master React JS — Complete Beginner to Pro Course' received a new comment.",
    timeAgo: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    title: "New Subscriber",
    description: "You have a new subscriber, John Doe, on your channel.",
    timeAgo: "1 day ago",
    read: true,
  },
  {
    id: 3,
    title: "Video Liked",
    description: "Your video 'Minimal UI Design with Figma' was liked by 20 users.",
    timeAgo: "3 days ago",
    read: true,
  },
  {
    id: 4,
    title: "New Subscriber",
    description: "You have a new subscriber, Jane Smith, on your channel.",
    timeAgo: "5 days ago",
    read: false,
  },
];

export default function NotificationsPage() {
  const [notificationsState, setNotificationsState] = useState<Notification[]>(notifications);

  // Function to mark a notification as read, ensuring the type for `id` is correctly handled
  const markAsRead = (id: number) => { // Explicitly define the type for `id`
    setNotificationsState(
      notificationsState.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-neutral-800">
      {/* Sidebar */}
      {/* <aside className="w-64 bg-neutral-900 text-white shadow-lg">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
          <ul>
            <li className="mb-4">
              <a href="/dashboard" className="hover:text-orange-500">Overview</a>
            </li>
            <li className="mb-4">
              <a href="/profile" className="hover:text-orange-500">Profile</a>
            </li>
            <li className="mb-4">
              <a href="/settings" className="hover:text-orange-500">Settings</a>
            </li>
            <li className="mb-4">
              <a href="/notifications" className="hover:text-orange-500">Notifications</a>
            </li>
            <li className="mb-4">
              <a href="/messages" className="hover:text-orange-500">Messages</a>
            </li>
          </ul>
        </div>
      </aside> */}

      {/* Main content area */}
      <main className="flex-1 p-8">
        {/* Top Navigation Bar */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-semibold text-gray-900 dark:text-gray-100">
            Notifications
          </h1>
        </div>

        {/* Notifications List */}
        <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow-lg space-y-4">
          {notificationsState.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">No notifications yet.</p>
          ) : (
            notificationsState.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border ${
                  notification.read ? "border-gray-300 bg-gray-100 dark:bg-neutral-800" : "border-orange-500 bg-orange-50 dark:bg-neutral-700"
                }`}
              >
                <div className="flex justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {notification.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {notification.description}
                    </p>
                  </div>
                  <div className="ml-4 text-sm text-gray-500 dark:text-gray-400">
                    {notification.timeAgo}
                  </div>
                </div>
                {!notification.read && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="mt-2 text-xs text-orange-500 hover:underline"
                  >
                    Mark as Read
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
