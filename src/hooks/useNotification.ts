import { useAppDispatch } from "../hooks/reduxHooks";
import { notifyAsync } from "../slices/notificationSlice";
import type { NotificationType } from "../slices/notificationSlice";

export const useNotification = () => {
  const dispatch = useAppDispatch();

  return {
    notify: (
      msg: string,
      type: NotificationType = "info" 
    ) => dispatch(notifyAsync({ message: msg, type })),
  };
};