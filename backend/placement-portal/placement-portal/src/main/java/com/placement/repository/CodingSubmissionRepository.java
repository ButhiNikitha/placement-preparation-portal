package com.placement.repository;

import com.placement.entity.CodingSubmission;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CodingSubmissionRepository
        extends JpaRepository<CodingSubmission, Integer> {

    List<CodingSubmission> findByUserId(Integer userId);

    List<CodingSubmission> findByProblemId(Integer problemId);
}