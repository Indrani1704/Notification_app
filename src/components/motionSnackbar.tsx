import { Alert, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { AlertColor } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import type { Notification } from "../types/notification.types";
import { useAppDispatch } from "../hooks/reduxHooks";
import { removeNotification } from "../slices/notificationSlice";

interface Props {
  notification: Notification;
}

export default function MotionSnackbar({ notification }: Props) {
  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(removeNotification(notification.id));
  };

  return (
    <AnimatePresence>
      <motion.div
        layout
        initial={{ opacity: 0, x: 120, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 120, scale: 0.95 }}
        transition={{ duration: 0.3 }}
      >
        <Alert
          severity={notification.type as AlertColor}
          variant="filled"
          sx={{
            minWidth: 320,
            borderRadius: 2,
            boxShadow: 3,
            display: "flex",
            alignItems: "center",
          }}
          action={
            <IconButton
              size="small"
              color="inherit"
              onClick={handleClose}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          }
        >
          {notification.message}
        </Alert>
      </motion.div>
    </AnimatePresence>
  );
}