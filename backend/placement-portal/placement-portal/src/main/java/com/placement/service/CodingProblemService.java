package com.placement.service;

import com.placement.entity.CodingProblem;
import com.placement.repository.CodingProblemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CodingProblemService {

    private final CodingProblemRepository codingProblemRepository;

    public CodingProblemService(
            CodingProblemRepository codingProblemRepository) {

        this.codingProblemRepository = codingProblemRepository;
    }

    // Get all coding problems
    public List<CodingProblem> getAllProblems() {
        return codingProblemRepository.findAll();
    }

    // Add a new coding problem
    public CodingProblem addProblem(
            CodingProblem problem) {

        return codingProblemRepository.save(problem);
    }

    // Update an existing coding problem
    public CodingProblem updateProblem(
            Integer id,
            CodingProblem updatedProblem) {

        CodingProblem existingProblem =
                codingProblemRepository.findById(id)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Coding problem not found"
                                )
                        );

        existingProblem.setTitle(
                updatedProblem.getTitle()
        );

        existingProblem.setDescription(
                updatedProblem.getDescription()
        );

        existingProblem.setDifficulty(
                updatedProblem.getDifficulty()
        );

        existingProblem.setExampleInput(
                updatedProblem.getExampleInput()
        );

        existingProblem.setExampleOutput(
                updatedProblem.getExampleOutput()
        );

        return codingProblemRepository.save(
                existingProblem
        );
    }

    // Delete a coding problem
    public void deleteProblem(Integer id) {

        if (!codingProblemRepository.existsById(id)) {

            throw new RuntimeException(
                    "Coding problem not found"
            );
        }

        codingProblemRepository.deleteById(id);
    }
}