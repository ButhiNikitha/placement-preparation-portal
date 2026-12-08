package com.placement.repository;

import com.placement.entity.CodingProblem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CodingProblemRepository
        extends JpaRepository<CodingProblem, Integer> {
}