package com.placement.controller;

import com.placement.entity.AptitudeQuestion;
import com.placement.service.AptitudeQuestionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/aptitude")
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
public class AptitudeQuestionController {

    private final AptitudeQuestionService aptitudeQuestionService;

    public AptitudeQuestionController(
            AptitudeQuestionService aptitudeQuestionService) {

        this.aptitudeQuestionService = aptitudeQuestionService;
    }


    // =========================
    // Get All Questions
    // =========================

    @GetMapping("/questions")
    public List<AptitudeQuestion> getAllQuestions() {

        return aptitudeQuestionService.getAllQuestions();
    }


    // =========================
    // Add Question
    // =========================

    @PostMapping("/questions")
    public AptitudeQuestion addQuestion(
            @RequestBody AptitudeQuestion question) {

        return aptitudeQuestionService.addQuestion(question);
    }


    // =========================
    // Update Question
    // =========================

    @PutMapping("/questions/{id}")
    public AptitudeQuestion updateQuestion(
            @PathVariable Integer id,
            @RequestBody AptitudeQuestion question) {

        return aptitudeQuestionService.updateQuestion(
                id,
                question
        );
    }


    // =========================
    // Delete Question
    // =========================

    @DeleteMapping("/questions/{id}")
    public String deleteQuestion(
            @PathVariable Integer id) {

        aptitudeQuestionService.deleteQuestion(id);

        return "Question deleted successfully";
    }
}