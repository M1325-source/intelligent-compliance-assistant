package com.compliance.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.Map;

@Document(collection = "processed_documents")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProcessedDocument {

    @Id
    private String id;

    private Long documentId; // Reference to PostgreSQL document

    private String fileName;

    private LocalDateTime processedAt;

    private Map<String, Object> extractedEntities; // Name, Date, Amount, etc.

    private Map<String, String> metadata; // Additional info

    private String fullText;

    private Double confidenceScore;

    private String documentCategory;

    private Boolean complianceStatus;

    private String complianceNotes;
}