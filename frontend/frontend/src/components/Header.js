import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";

export default function Header() {
  return (
    <AppBar position="static" sx={{ background: "rgba(15,23,42,0.9)" }}>
      <Toolbar>
        <SecurityIcon sx={{ mr: 2, color: "#6366f1" }} />
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Intelligent Compliance Assistant
        </Typography>
        <Box sx={{ color: "#94a3b8" }}>
          AI-Powered OCR + Compliance Engine
        </Box>
      </Toolbar>
    </AppBar>
  );
}
