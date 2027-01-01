import React, { useState } from "react";
import { Bell } from "lucide-react";

interface NotificationItem {
    id: number | string;
    message: string;
    date: string | Date;
    read?: boolean;
}

const formatDate = (date: string | Date) => {
    const d = typeof date === "string" ? new Date(date) : date;
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const Notification: React.FC = () => {
    const [notifications, setNotifications] = useState<NotificationItem[]>([
        { id: 1, message: "New order received", date: new Date(), read: false },
        { id: 2, message: "Stock is low for product X", date: new Date(), read: false },
        { id: 3, message: "Payment confirmed", date: new Date(), read: true },
    ]);

    const unreadCount = notifications.filter((n) => !n.read).length;

    const markAsRead = (id: number | string) => {
        setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        );
    };

    return (
        <div className="fixed top-16 right-4 z-50 w-80 max-w-[calc(100vw-2rem)]">
            <div className="rounded-xl border border-gray-200 bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                    <div className="flex items-center gap-2">
                        <Bell size={15} className="text-blue-600" />
                        <h3 className="text-sm font-semibold text-gray-900">
                            Notifications
                        </h3>
                        {unreadCount > 0 && (
                            <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                {unreadCount}
                            </span>
                        )}
                    </div>
                    {notifications.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setNotifications([])}
                            className="text-[11px] font-medium text-gray-400 hover:text-gray-700 cursor-pointer px-1.5 py-1 rounded"
                        >
                            Clear all
                        </button>
                    )}
                </div>

                <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                            <Bell size={20} className="mx-auto text-gray-300 mb-2" />
                            <p className="text-xs text-gray-400">No notifications</p>
                        </div>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {notifications.map((n) => (
                                <li
                                    key={n.id}
                                    onClick={() => markAsRead(n.id)}
                                    className={`flex items-start gap-3 px-4 py-3 transition-colors cursor-pointer ${
                                        n.read
                                            ? "bg-white hover:bg-gray-50"
                                            : "bg-blue-50/40 hover:bg-blue-50/70"
                                    }`}
                                >
                                    <span
                                        className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                                            n.read ? "bg-gray-300" : "bg-blue-600"
                                        }`}
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p
                                            className={`text-xs break-words ${
                                                n.read
                                                    ? "text-gray-600"
                                                    : "text-gray-900 font-medium"
                                            }`}
                                        >
                                            {n.message}
                                        </p>
                                        <p className="mt-1 text-[10px] text-gray-400">
                                            {formatDate(n.date)}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Notification;