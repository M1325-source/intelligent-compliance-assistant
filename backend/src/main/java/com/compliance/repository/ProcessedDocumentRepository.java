package com.compliance.repository;

import com.compliance.model.ProcessedDocument;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProcessedDocumentRepository extends MongoRepository<ProcessedDocument, String> {

    Optional<ProcessedDocument> findByDocumentId(Long documentId);

    List<ProcessedDocument> findByDocumentCategory(String category);

    List<ProcessedDocument> findByComplianceStatus(Boolean status);
}