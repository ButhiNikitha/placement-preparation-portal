package com.placement.service;

import com.placement.entity.CodingSubmission;
import com.placement.repository.CodingSubmissionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CodingSubmissionService {

    private final CodingSubmissionRepository codingSubmissionRepository;

    public CodingSubmissionService(
            CodingSubmissionRepository codingSubmissionRepository) {

        this.codingSubmissionRepository = codingSubmissionRepository;
    }


    // Save submission for the authenticated user
    public CodingSubmission saveSubmission(
            CodingSubmission submission,
            Integer authenticatedUserId) {

        // Never trust userId sent from the frontend
        submission.setUserId(authenticatedUserId);

        String result = checkCode(
                submission.getProblemId(),
                submission.getSubmittedCode()
        );

        submission.setResult(result);

        return codingSubmissionRepository.save(submission);
    }


    // Get submissions of a specific user
    public List<CodingSubmission> getSubmissionsByUserId(
            Integer userId) {

        return codingSubmissionRepository
                .findByUserId(userId);
    }


    // Get submissions for a specific problem
    public List<CodingSubmission> getSubmissionsByProblemId(
            Integer problemId) {

        return codingSubmissionRepository
                .findByProblemId(problemId);
    }


    // Simple code checking for current project
    private String checkCode(
            Integer problemId,
            String code) {

        if (code == null || code.trim().isEmpty()) {
            return "Wrong Answer";
        }

        String normalizedCode =
                code.replaceAll("\\s+", "")
                    .toLowerCase();


        switch (problemId) {

            case 1:

                // Two Sum
                if (
                    normalizedCode.contains(
                        "int[]nums={2,7,11,15}"
                    )
                    &&
                    normalizedCode.contains(
                        "target=9"
                    )
                    &&
                    normalizedCode.contains(
                        "nums[i]+nums[j]==target"
                    )
                    &&
                    normalizedCode.contains(
                        "system.out.println"
                    )
                ) {
                    return "Accepted";
                }

                break;


            case 2:

                // Reverse a String
                if (
                    normalizedCode.contains("string")
                    &&
                    (
                        normalizedCode.contains("reverse")
                        ||
                        normalizedCode.contains(
                            "stringbuilder"
                        )
                    )
                ) {
                    return "Accepted";
                }

                break;


            case 3:

                // Find Maximum Element
                if (
                    normalizedCode.contains("int[]nums")
                    &&
                    (
                        normalizedCode.contains("max")
                        ||
                        normalizedCode.contains(
                            "maximum"
                        )
                    )
                ) {
                    return "Accepted";
                }

                break;


            case 4:

                // Palindrome Number
                if (
                    normalizedCode.contains(
                        "palindrome"
                    )
                    ||
                    normalizedCode.contains(
                        "reverse"
                    )
                ) {
                    return "Accepted";
                }

                break;


            case 5:

                // Fibonacci Number
                if (
                    normalizedCode.contains(
                        "fibonacci"
                    )
                    ||
                    normalizedCode.contains(
                        "fib"
                    )
                ) {
                    return "Accepted";
                }

                break;


            default:
                return "Wrong Answer";
        }


        return "Wrong Answer";
    }
}