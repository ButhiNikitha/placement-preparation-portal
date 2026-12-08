package com.placement.controller;

import com.placement.entity.TestResult;
import com.placement.entity.User;
import com.placement.repository.UserRepository;
import com.placement.service.TestResultService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(
    origins = "http://localhost:5173",
    methods = {
        RequestMethod.GET,
        RequestMethod.POST,
        RequestMethod.OPTIONS
    }
)
public class TestResultController {

    private final TestResultService testResultService;
    private final UserRepository userRepository;

    public TestResultController(
            TestResultService testResultService,
            UserRepository userRepository) {

        this.testResultService = testResultService;
        this.userRepository = userRepository;
    }


    // Save result
    @PostMapping
    public TestResult saveResult(
            @RequestBody TestResult testResult,
            Authentication authentication) {

        // JWT subject contains the user's email
        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(
                    () -> new RuntimeException(
                        "Authenticated user not found"
                    )
                );

        return testResultService.saveResult(
                testResult,
                user.getId()
        );
    }


    // Get results for a user
    @GetMapping("/user/{userId}")
    public List<TestResult> getUserResults(
            @PathVariable Integer userId,
            Authentication authentication) {

        // Get logged-in user's email from JWT
        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(
                    () -> new RuntimeException(
                        "Authenticated user not found"
                    )
                );

        // Prevent one user from viewing another user's results
        if (!user.getId().equals(userId)) {

            throw new RuntimeException(
                "You are not authorized to view these results"
            );
        }

        return testResultService.getResultsByUserId(
                userId
        );
    }
}