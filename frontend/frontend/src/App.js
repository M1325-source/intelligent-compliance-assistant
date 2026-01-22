import { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Box, Container } from "@mui/material";
import { motion } from "framer-motion";

import Header from "./components/Header";
import UploadSection from "./components/UploadSection";
import DocumentList from "./components/DocumentList";
import CompliancePanel from "./components/CompliancePanel";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#6366f1" },
    secondary: { main: "#ec4899" },
    background: {
      default: "#0f172a",
      paper: "#1e293b",
    },
  },
  typography: {
    fontFamily: "Inter, Roboto, Arial",
  },
});

export default function App() {
  const [refresh, setRefresh] = useState(0);
  const [selectedDoc, setSelectedDoc] = useState(null);

  const handleUploadSuccess = () => {
    setRefresh(r => r + 1);
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />

      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#667eea,#764ba2)",
          position: "relative",
        }}
      >
        <Box
          component={motion.div}
          animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle, rgba(99,102,241,0.35), transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
          <Header />

          <UploadSection onUploadSuccess={handleUploadSuccess} />

          <DocumentList
            refresh={refresh}
            onSelect={setSelectedDoc}
            selected={selectedDoc}
          />

          <CompliancePanel documentId={selectedDoc} />
        </Container>
      </Box>
    </ThemeProvider>
  );
}
