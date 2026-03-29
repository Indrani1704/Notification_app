// notificationSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type NotificationType = "success" | "error" | "info" | "warning";

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  duration: number;
}

interface NotificationState {
  notifications: Notification[];
  queue: Notification[];
}

const MAX_VISIBLE = 3;


export const notifyAsync = createAsyncThunk<
  void,
  { message: string; type?: NotificationType; duration?: number }
>("notification/notifyAsync", async (payload, { dispatch }) => {
  const id = crypto.randomUUID();
  const duration = payload.duration ?? 3000;

  dispatch(
    enqueueNotification({
      id,
      message: payload.message,
      type: payload.type ?? "info",
      duration,
    })
  );

 
  await new Promise((res) => setTimeout(res, duration));

  dispatch(removeNotification(id));
});

const initialState: NotificationState = {
  notifications: [],
  queue: [],
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
   
    enqueueNotification: (state, action: PayloadAction<Notification>) => {
      if (state.notifications.length < MAX_VISIBLE) {
        state.notifications.push(action.payload);
      } else {
        state.queue.push(action.payload);
      }
    },

    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );

      if (state.queue.length > 0) {
        const next = state.queue.shift();
        if (next) {
          state.notifications.push(next);
        }
      }
    },

  
    clearNotifications: (state) => {
      state.notifications = [];
      state.queue = [];
    },
  },
});

export const {
  enqueueNotification,
  removeNotification,
  clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;