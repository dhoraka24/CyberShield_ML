package com.defense.cyberdefensesystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.defense.cyberdefensesystem.model.FileRecord;
import org.springframework.stereotype.Repository;

@Repository
public interface FileRecordRepository extends JpaRepository<FileRecord, Long> {
}
