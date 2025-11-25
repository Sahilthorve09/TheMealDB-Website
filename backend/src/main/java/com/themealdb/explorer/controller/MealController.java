package com.themealdb.explorer.controller;

import com.themealdb.explorer.dto.MealDTO;
import com.themealdb.explorer.model.Category;
import com.themealdb.explorer.service.TheMealDbService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/meals")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class MealController {

    private final TheMealDbService mealDbService;

    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchMeals(@RequestParam String q) {
        Map<String, Object> response = new HashMap<>();
        try {
            List<MealDTO> meals = mealDbService.searchMealsByName(q);
            response.put("success", true);
            response.put("data", meals);
            response.put("count", meals.size());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("error", e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/categories")
    public ResponseEntity<Map<String, Object>> getAllCategories() {
        Map<String, Object> response = new HashMap<>();
        try {
            List<Category> categories = mealDbService.getAllCategories();
            response.put("success", true);
            response.put("data", categories);
            response.put("count", categories.size());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("error", e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<Map<String, Object>> getMealsByCategory(@PathVariable String category) {
        Map<String, Object> response = new HashMap<>();
        try {
            List<MealDTO> meals = mealDbService.getMealsByCategory(category);
            response.put("success", true);
            response.put("data", meals);
            response.put("count", meals.size());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("error", e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/random")
    public ResponseEntity<Map<String, Object>> getRandomMeal() {
        Map<String, Object> response = new HashMap<>();
        try {
            MealDTO meal = mealDbService.getRandomMeal();
            response.put("success", meal != null);
            response.put("data", meal);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("error", e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getMealById(@PathVariable String id) {
        Map<String, Object> response = new HashMap<>();
        try {
            MealDTO meal = mealDbService.getMealById(id);
            response.put("success", meal != null);
            response.put("data", meal);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("error", e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "TheMealDB Explorer API");
        return ResponseEntity.ok(response);
    }
}

