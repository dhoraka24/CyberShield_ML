package com.defense.cyberdefensesystem.repository;

import com.defense.cyberdefensesystem.model.MlPredictionResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MlPredictionResultRepository extends JpaRepository<MlPredictionResult, Long> {
}
