import { useEffect, useState } from "react";
import { Paper, Typography, Box } from "@mui/material";
import axios from "axios";

export default function DocumentList({ refresh, onSelect, selected }) {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/documents")
      .then(res => setDocs(res.data));
  }, [refresh]);

  return (
    <Box mt={5}>
      <Typography variant="h6" mb={2}>
        Processed Documents
      </Typography>

      {docs.map(doc => (
        <Paper
          key={doc.id}
          onClick={() => onSelect(doc.id)}
          sx={{
            p: 2,
            mb: 2,
            background:
              selected === doc.id ? "#1e40af" : "#020617",
            border:
              selected === doc.id ? "2px solid #6366f1" : "1px solid #1e293b",
            cursor: "pointer",
            transition: "0.2s",
            "&:hover": { background: "#1e293b" },
          }}
        >
          <Typography variant="subtitle1">{doc.fileName}</Typography>
          <Typography color="secondary">{doc.status}</Typography>

          <Typography
            variant="body2"
            sx={{ mt: 1, color: "#94a3b8" }}
          >
            {doc.extractedText?.slice(0, 200)}...
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
