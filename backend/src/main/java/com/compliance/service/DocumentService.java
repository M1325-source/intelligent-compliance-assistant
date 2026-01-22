package com.compliance.service;

import com.compliance.model.Document;
import com.compliance.repository.DocumentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DocumentService {

    private final DocumentRepository documentRepository;
    private static final String UPLOAD_DIR = "data/uploads/";

    public Document uploadDocument(MultipartFile file, String uploadedBy, String extractedText) throws IOException {

        Path uploadPath = Paths.get(UPLOAD_DIR);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String originalFilename = file.getOriginalFilename();
        String uniqueFilename = UUID.randomUUID() + "_" + originalFilename;
        Path filePath = uploadPath.resolve(uniqueFilename);

        Files.copy(file.getInputStream(), filePath);

        Document document = new Document();
        document.setFileName(originalFilename);
        document.setFileType(file.getContentType());
        document.setFilePath(filePath.toString());
        document.setFileSize(file.getSize());
        document.setUploadedBy(uploadedBy);
        document.setUploadedAt(LocalDateTime.now());
        document.setStatus("UPLOADED");

        document.setExtractedText(extractedText);   // 👈 AI output

        return documentRepository.save(document);
    }


    public List<Document> getAllDocuments() {
        return documentRepository.findAll();
    }

    public Document getDocumentById(Long id) {
        return documentRepository.findById(id).orElse(null);
    }

    public List<Document> getDocumentsByUser(String username) {
        return documentRepository.findByUploadedBy(username);
    }

    public Document updateDocumentStatus(Long id, String status) {
        Document document = documentRepository.findById(id).orElse(null);
        if (document != null) {
            document.setStatus(status);
            return documentRepository.save(document);
        }
        return null;
    }
}