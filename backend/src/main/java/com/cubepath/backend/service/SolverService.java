package com.cubepath.backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class SolverService {

    private static final Logger logger =
            LoggerFactory.getLogger(SolverService.class);

    private static final String SOLVED_STATE =
            "UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB";

    /**
     * Solves a given cube state.
     *
     * @param cubeState 54-character cube representation
     * @return solution move sequence (space separated)
     */
    public String solveCube(String cubeState) {

        long startTime = System.currentTimeMillis();

        // 🔎 Validation
        validateCubeState(cubeState);

        logger.info("Received cube state for solving: {}", cubeState);

        // ✅ If already solved
        if (cubeState.equals(SOLVED_STATE)) {
            logger.info("Cube already solved. No moves required.");
            return "";
        }

        // 🔥 Simulated solver logic (Demo Mode)
        String solution = "R U R' U' F2 L D R2 U'";

        long endTime = System.currentTimeMillis();

        logger.info("Solution generated: {}", solution);
        logger.info("Solve time: {} ms", (endTime - startTime));

        return solution;
    }

    /**
     * Validates cube state format.
     */
    private void validateCubeState(String cubeState) {

        if (cubeState == null) {
            throw new IllegalArgumentException("Cube state cannot be null");
        }

        if (cubeState.length() != 54) {
            throw new IllegalArgumentException("Cube state must be 54 characters");
        }

        if (!cubeState.matches("[URFDLB]+")) {
            throw new IllegalArgumentException(
                    "Cube state must contain only U, R, F, D, L, B characters");
        }
    }
}