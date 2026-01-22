package com.compliance.controller;

import com.compliance.ai.AiClient;
import com.compliance.model.Document;
import com.compliance.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;
    @Autowired
    private AiClient aiClient;


    @PostMapping("/upload")
    public ResponseEntity<?> upload(@RequestParam MultipartFile file) {

        String extractedText = aiClient.extractText(file);

        Document doc;
        try {
            doc = documentService.uploadDocument(file, "system", extractedText);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Upload failed");
        }

        return ResponseEntity.ok(
                Map.of(
                        "id", doc.getId(),
                        "status", "UPLOADED",
                        "textPreview", extractedText.substring(0, Math.min(300, extractedText.length()))
                )
        );
    }

    @GetMapping
    public ResponseEntity<List<Document>> getAllDocuments() {
        return ResponseEntity.ok(documentService.getAllDocuments());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Document> getDocumentById(@PathVariable Long id) {
        Document document = documentService.getDocumentById(id);
        if (document != null) {
            return ResponseEntity.ok(document);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/user/{username}")
    public ResponseEntity<List<Document>> getDocumentsByUser(@PathVariable String username) {
        return ResponseEntity.ok(documentService.getDocumentsByUser(username));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Document> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        Document document = documentService.updateDocumentStatus(id, status);
        if (document != null) {
            return ResponseEntity.ok(document);
        }
        return ResponseEntity.notFound().build();
    }
}