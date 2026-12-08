package com.placement.repository;

import com.placement.entity.MockTestQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MockTestQuestionRepository
        extends JpaRepository<MockTestQuestion, Integer> {
}