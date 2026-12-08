package com.placement.controller;

import com.placement.entity.CodingSubmission;
import com.placement.entity.User;
import com.placement.repository.UserRepository;
import com.placement.service.CodingSubmissionService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/coding/submissions")
@CrossOrigin(
    origins = "http://localhost:5173",
    methods = {
        RequestMethod.GET,
        RequestMethod.POST,
        RequestMethod.OPTIONS
    }
)
public class CodingSubmissionController {

    private final CodingSubmissionService codingSubmissionService;
    private final UserRepository userRepository;


    public CodingSubmissionController(
            CodingSubmissionService codingSubmissionService,
            UserRepository userRepository) {

        this.codingSubmissionService =
                codingSubmissionService;

        this.userRepository =
                userRepository;
    }


    // =========================
    // Submit Code
    // =========================

    @PostMapping
    public CodingSubmission submitCode(
            @RequestBody CodingSubmission submission,
            Authentication authentication) {

        // JWT contains authenticated user's email
        String email =
                authentication.getName();


        User user =
                userRepository.findByEmail(email)
                        .orElseThrow(
                            () -> new RuntimeException(
                                "Authenticated user not found"
                            )
                        );


        return codingSubmissionService.saveSubmission(
                submission,
                user.getId()
        );
    }


    // =========================
    // Get My Submissions
    // =========================

    @GetMapping("/user/{userId}")
    public List<CodingSubmission> getUserSubmissions(
            @PathVariable Integer userId,
            Authentication authentication) {

        String email =
                authentication.getName();


        User user =
                userRepository.findByEmail(email)
                        .orElseThrow(
                            () -> new RuntimeException(
                                "Authenticated user not found"
                            )
                        );


        // A student can only view their own submissions
        if (!user.getId().equals(userId)) {

            throw new RuntimeException(
                "You are not authorized to view these submissions"
            );
        }


        return codingSubmissionService
                .getSubmissionsByUserId(userId);
    }


    // =========================
    // Get submissions for problem
    // =========================

    @GetMapping("/problem/{problemId}")
    public List<CodingSubmission> getProblemSubmissions(
            @PathVariable Integer problemId,
            Authentication authentication) {

        // This endpoint is intended for authenticated users.
        // SecurityConfig will restrict it further if needed.

        return codingSubmissionService
                .getSubmissionsByProblemId(problemId);
    }
}