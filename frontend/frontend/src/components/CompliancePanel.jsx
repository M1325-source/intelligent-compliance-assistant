import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Paper } from "@mui/material";

export default function CompliancePanel({ documentId }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!documentId) return;

    axios
      .get(`http://localhost:8080/api/compliance/${documentId}`)
      .then(res => setResults(res.data));
  }, [documentId]);

  return (
    <Box mt={4}>
      <Typography variant="h6">Compliance Report</Typography>

      {results.map(r => (
        <Paper key={r.id} sx={{ p: 2, my: 1, background: "#020617" }}>
          <b>{r.fieldName}</b> → {r.status}  
          <br />
          <span style={{ color: "#94a3b8" }}>{r.extractedValue}</span>
        </Paper>
      ))}
    </Box>
  );
}
