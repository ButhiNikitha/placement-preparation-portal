package com.placement.controller;

import com.placement.entity.CodingProblem;
import com.placement.service.CodingProblemService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/coding")
@CrossOrigin(
    origins = "http://localhost:5173",
    methods = {
        RequestMethod.GET,
        RequestMethod.POST,
        RequestMethod.PUT,
        RequestMethod.DELETE,
        RequestMethod.OPTIONS
    }
)
public class CodingProblemController {

    private final CodingProblemService codingProblemService;

    public CodingProblemController(
            CodingProblemService codingProblemService) {

        this.codingProblemService = codingProblemService;
    }

    // Get all coding problems
    @GetMapping("/problems")
    public List<CodingProblem> getAllProblems() {

        return codingProblemService.getAllProblems();
    }

    // Add a new coding problem
    @PostMapping("/problems")
    public CodingProblem addProblem(
            @RequestBody CodingProblem problem) {

        return codingProblemService.addProblem(problem);
    }

    // Update a coding problem
    @PutMapping("/problems/{id}")
    public CodingProblem updateProblem(
            @PathVariable Integer id,
            @RequestBody CodingProblem problem) {

        return codingProblemService.updateProblem(
                id,
                problem
        );
    }

    // Delete a coding problem
    @DeleteMapping("/problems/{id}")
    public String deleteProblem(
            @PathVariable Integer id) {

        codingProblemService.deleteProblem(id);

        return "Coding problem deleted successfully";
    }
}