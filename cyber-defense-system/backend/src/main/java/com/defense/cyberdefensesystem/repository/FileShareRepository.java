package com.defense.cyberdefensesystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.defense.cyberdefensesystem.model.FileShare;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FileShareRepository extends JpaRepository<FileShare, Long> {
    List<FileShare> findBySharedWithUserId(Long userId);

    List<FileShare> findByFileId(Long fileId);
}
