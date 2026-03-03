package com.cubepath.backend.controller;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cubepath.backend.service.SolverService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class SolveController {

    private final SolverService solverService;

    public SolveController(SolverService solverService) {
        this.solverService = solverService;
    }

    @PostMapping("/solve")
public Map<String, Object> solve(@RequestBody Map<String, String> request) {

    long start = System.currentTimeMillis();

    String cubeState = request.get("cubeState");

    String solutionString = solverService.solveCube(cubeState);

    List<String> moves = solutionString.isEmpty()
            ? List.of()
            : Arrays.asList(solutionString.split(" "));

    long end = System.currentTimeMillis();

    Map<String, Object> response = new HashMap<>();
    response.put("solution", moves);
    response.put("length", moves.size());
    response.put("solveTimeMs", (end - start));
    response.put("timestamp", System.currentTimeMillis());

    return response;
}
}