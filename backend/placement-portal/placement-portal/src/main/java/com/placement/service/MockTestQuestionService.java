package com.placement.service;

import com.placement.entity.MockTestQuestion;
import com.placement.repository.MockTestQuestionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MockTestQuestionService {

    private final MockTestQuestionRepository mockTestQuestionRepository;

    public MockTestQuestionService(
            MockTestQuestionRepository mockTestQuestionRepository) {

        this.mockTestQuestionRepository = mockTestQuestionRepository;
    }

    // Get all mock test questions
    public List<MockTestQuestion> getAllQuestions() {
        return mockTestQuestionRepository.findAll();
    }

    // Add a new mock test question
    public MockTestQuestion addQuestion(
            MockTestQuestion question) {

        return mockTestQuestionRepository.save(question);
    }

    // Update an existing mock test question
    public MockTestQuestion updateQuestion(
            Integer id,
            MockTestQuestion updatedQuestion) {

        MockTestQuestion existingQuestion =
                mockTestQuestionRepository.findById(id)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Question not found"
                                )
                        );

        existingQuestion.setQuestion(
                updatedQuestion.getQuestion()
        );

        existingQuestion.setOptionA(
                updatedQuestion.getOptionA()
        );

        existingQuestion.setOptionB(
                updatedQuestion.getOptionB()
        );

        existingQuestion.setOptionC(
                updatedQuestion.getOptionC()
        );

        existingQuestion.setOptionD(
                updatedQuestion.getOptionD()
        );

        existingQuestion.setCorrectAnswer(
                updatedQuestion.getCorrectAnswer()
        );

        existingQuestion.setCategory(
                updatedQuestion.getCategory()
        );

        return mockTestQuestionRepository.save(
                existingQuestion
        );
    }

    // Delete a mock test question
    public void deleteQuestion(Integer id) {

        if (!mockTestQuestionRepository.existsById(id)) {

            throw new RuntimeException(
                    "Question not found"
            );
        }

        mockTestQuestionRepository.deleteById(id);
    }
}