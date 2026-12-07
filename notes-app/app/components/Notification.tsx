"use client";

import { useNotification } from "./NotificationContext";

export default function Notification() {
  const { message, type } = useNotification();

  if (!message) {
    return null;
  }

  const styles =
    type === "success"
      ? "border-green-500 bg-green-100 text-green-800"
      : "border-red-500 bg-red-100 text-red-800";

  return (
    <div
      data-testid="notification"
      role={type === "error" ? "alert" : "status"}
      className={`my-4 rounded-md border-l-4 px-4 py-3 font-medium ${styles}`}
    >
      {message}
    </div>
  );
}