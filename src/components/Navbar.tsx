import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
} from "@mui/material";
import { useNotification } from "../hooks/useNotification";

export default function Navbar() {
  const { notify } = useNotification();

  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        ml: "240px",
        width: "calc(100% - 240px)",
        background: "#ffffff",
        color: "#111",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight={600}>
          Dashboard
        </Typography>

        <Box display="flex" alignItems="center" gap={2}>
          <Button
            variant="contained"
            color="success"
            onClick={() => notify("Success!", "success")}
          >
            Success
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={() => notify("Error!", "error")}
          >
            Error
          </Button>
          <Button
            variant="contained"
            color="warning"
            onClick={() => notify("Warning!", "warning")}
          >
            Warning
          </Button>

          <Button
            variant="contained"
            color="info"
            onClick={() => notify("Info!", "info")}
          >
            Info
          </Button>

          <Avatar sx={{ bgcolor: "#6366f1" }}>I</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
