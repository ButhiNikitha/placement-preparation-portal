package com.placement.service;

import com.placement.entity.TestResult;
import com.placement.repository.TestResultRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TestResultService {

    private final TestResultRepository testResultRepository;

    public TestResultService(
            TestResultRepository testResultRepository) {

        this.testResultRepository = testResultRepository;
    }

    // Save a result for the authenticated user
    public TestResult saveResult(
            TestResult testResult,
            Integer authenticatedUserId) {

        // Never trust the userId sent by the frontend
        testResult.setUserId(authenticatedUserId);

        return testResultRepository.save(testResult);
    }

    // Get results for a specific user
    public List<TestResult> getResultsByUserId(
            Integer userId) {

        return testResultRepository.findByUserId(userId);
    }
}