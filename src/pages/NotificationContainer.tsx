// NotificationContainer.tsx
import { Box } from "@mui/material";
import { useAppSelector } from "../hooks/reduxHooks";
import MotionSnackbar from "../components/motionSnackbar";

export default function NotificationContainer() {
  const notifications = useAppSelector(
    (state) => state.notification.notifications
  );

  return (
    <Box
      sx={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      {notifications.map((n) => (
        <MotionSnackbar key={n.id} notification={n} />
      ))}
    </Box>
  );
}