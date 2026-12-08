package com.placement.controller;

import com.placement.entity.MockTestQuestion;
import com.placement.service.MockTestQuestionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mock-test")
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
public class MockTestQuestionController {

    private final MockTestQuestionService mockTestQuestionService;

    public MockTestQuestionController(
            MockTestQuestionService mockTestQuestionService) {

        this.mockTestQuestionService = mockTestQuestionService;
    }

    // Get all questions
    @GetMapping("/questions")
    public List<MockTestQuestion> getAllQuestions() {

        return mockTestQuestionService.getAllQuestions();
    }

    // Add new question
    @PostMapping("/questions")
    public MockTestQuestion addQuestion(
            @RequestBody MockTestQuestion question) {

        return mockTestQuestionService.addQuestion(question);
    }

    // Update question
    @PutMapping("/questions/{id}")
    public MockTestQuestion updateQuestion(
            @PathVariable Integer id,
            @RequestBody MockTestQuestion question) {

        return mockTestQuestionService.updateQuestion(
                id,
                question
        );
    }

    // Delete question
    @DeleteMapping("/questions/{id}")
    public String deleteQuestion(
            @PathVariable Integer id) {

        mockTestQuestionService.deleteQuestion(id);

        return "Question deleted successfully";
    }
}