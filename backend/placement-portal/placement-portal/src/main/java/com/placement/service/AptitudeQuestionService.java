package com.placement.service;

import com.placement.entity.AptitudeQuestion;
import com.placement.repository.AptitudeQuestionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AptitudeQuestionService {

    private final AptitudeQuestionRepository aptitudeQuestionRepository;

    public AptitudeQuestionService(
            AptitudeQuestionRepository aptitudeQuestionRepository) {

        this.aptitudeQuestionRepository = aptitudeQuestionRepository;
    }


    // =========================
    // Get All Questions
    // =========================

    public List<AptitudeQuestion> getAllQuestions() {

        return aptitudeQuestionRepository.findAll();
    }


    // =========================
    // Add Question
    // =========================

    public AptitudeQuestion addQuestion(
            AptitudeQuestion question) {

        return aptitudeQuestionRepository.save(question);
    }


    // =========================
    // Update Question
    // =========================

    public AptitudeQuestion updateQuestion(
            Integer id,
            AptitudeQuestion updatedQuestion) {

        AptitudeQuestion existingQuestion =
                aptitudeQuestionRepository.findById(id)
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


        return aptitudeQuestionRepository.save(
                existingQuestion
        );
    }


    // =========================
    // Delete Question
    // =========================

    public void deleteQuestion(Integer id) {

        if (!aptitudeQuestionRepository.existsById(id)) {

            throw new RuntimeException(
                    "Question not found"
            );
        }

        aptitudeQuestionRepository.deleteById(id);
    }
}