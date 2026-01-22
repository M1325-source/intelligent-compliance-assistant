import { useState } from "react";
import { Box, Button, Typography, Paper } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import axios from "axios";

export default function UploadSection({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const upload = async () => {
    if (!file) return;
    setLoading(true);

    const form = new FormData();
    form.append("file", file);

    await axios.post("http://localhost:8080/api/documents/upload", form);
    setLoading(false);
    setFile(null);
    onUploadSuccess();
  };

  return (
    <Paper sx={{ p: 4, mt: 4, textAlign: "center", background: "#1e293b" }}>
      <Typography variant="h5" mb={2}>
        Upload Document for Compliance Check
      </Typography>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ marginBottom: 20 }}
      />

      <br />

      <Button
        variant="contained"
        startIcon={<CloudUploadIcon />}
        onClick={upload}
        disabled={loading}
      >
        {loading ? "Processing..." : "Upload & Analyze"}
      </Button>
    </Paper>
  );
}
