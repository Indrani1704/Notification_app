import { Box } from "@mui/material";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Layout({ children }: any) {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box sx={{ flexGrow: 1, background: "#f9fafb", minHeight: "100vh" }}>
        <Navbar />

        <Box sx={{ mt: 10, p: 3 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}