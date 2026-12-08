package com.placement.repository;

import com.placement.entity.TestResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestResultRepository
        extends JpaRepository<TestResult, Integer> {

    List<TestResult> findByUserId(Integer userId);
}
