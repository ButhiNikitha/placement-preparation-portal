package com.placement.repository;

import com.placement.entity.AptitudeQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AptitudeQuestionRepository
        extends JpaRepository<AptitudeQuestion, Integer> {
}