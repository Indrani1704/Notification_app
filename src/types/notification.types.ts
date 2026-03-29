// notification.types.ts
export type NotificationType = "success" | "error" | "info" | "warning";

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  duration: number;
}

export interface NotificationState {
  notifications: Notification[];
}