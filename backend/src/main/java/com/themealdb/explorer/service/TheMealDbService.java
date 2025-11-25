package com.themealdb.explorer.service;

import com.themealdb.explorer.config.TheMealDbConfig;
import com.themealdb.explorer.dto.MealDTO;
import com.themealdb.explorer.model.Category;
import com.themealdb.explorer.model.CategoryResponse;
import com.themealdb.explorer.model.Meal;
import com.themealdb.explorer.model.MealResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class TheMealDbService {

    private final WebClient webClient;

    @Cacheable(value = "meals", key = "#name")
    public List<MealDTO> searchMealsByName(String name) {
        log.info("Searching meals by name: {}", name);
        try {
            MealResponse response = webClient.get()
                    .uri("/search.php?s={name}", name)
                    .retrieve()
                    .bodyToMono(MealResponse.class)
                    .block();

            if (response == null || response.getMeals() == null) {
                return Collections.emptyList();
            }

            return response.getMeals().stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error searching meals by name: {}", e.getMessage());
            return Collections.emptyList();
        }
    }

    @Cacheable(value = "categories")
    public List<Category> getAllCategories() {
        log.info("Fetching all categories");
        try {
            CategoryResponse response = webClient.get()
                    .uri("/categories.php")
                    .retrieve()
                    .bodyToMono(CategoryResponse.class)
                    .block();

            if (response == null || response.getCategories() == null) {
                return Collections.emptyList();
            }

            return response.getCategories();
        } catch (Exception e) {
            log.error("Error fetching categories: {}", e.getMessage());
            return Collections.emptyList();
        }
    }

    @Cacheable(value = "mealsByCategory", key = "#category")
    public List<MealDTO> getMealsByCategory(String category) {
        log.info("Fetching meals by category: {}", category);
        try {
            MealResponse response = webClient.get()
                    .uri("/filter.php?c={category}", category)
                    .retrieve()
                    .bodyToMono(MealResponse.class)
                    .block();

            if (response == null) {
                log.error("MealResponse is null for category: {}", category);
                return Collections.emptyList();
            }
            if (response.getMeals() == null) {
                log.error("MealResponse.getMeals() is null for category: {}", category);
                return Collections.emptyList();
            }
            log.info("Found {} meals for category: {}", response.getMeals().size(), category);

            return response.getMeals().stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Error fetching meals by category: {}", e.getMessage());
            return Collections.emptyList();
        }
    }

    @Cacheable(value = "randomMeal")
    public MealDTO getRandomMeal() {
        log.info("Fetching random meal");
        try {
            MealResponse response = webClient.get()
                    .uri("/random.php")
                    .retrieve()
                    .bodyToMono(MealResponse.class)
                    .block();

            if (response == null || response.getMeals() == null || response.getMeals().isEmpty()) {
                return null;
            }

            Meal meal = response.getMeals().get(0);
            // Fetch full details
            return getMealById(meal.getIdMeal());
        } catch (Exception e) {
            log.error("Error fetching random meal: {}", e.getMessage());
            return null;
        }
    }

    @Cacheable(value = "mealById", key = "#id")
    public MealDTO getMealById(String id) {
        log.info("Fetching meal by id: {}", id);
        try {
            MealResponse response = webClient.get()
                    .uri("/lookup.php?i={id}", id)
                    .retrieve()
                    .bodyToMono(MealResponse.class)
                    .block();

            if (response == null || response.getMeals() == null || response.getMeals().isEmpty()) {
                return null;
            }

            return convertToDTO(response.getMeals().get(0));
        } catch (Exception e) {
            log.error("Error fetching meal by id: {}", e.getMessage());
            return null;
        }
    }

    private MealDTO convertToDTO(Meal meal) {
        if (meal == null) {
            return null;
        }

        List<Map<String, String>> ingredients = new ArrayList<>();

        // Extract ingredients and measures directly using getters
        try {
            String[] ingredientGetters = {
                    meal.getIngredient1(), meal.getIngredient2(), meal.getIngredient3(), meal.getIngredient4(),
                    meal.getIngredient5(), meal.getIngredient6(), meal.getIngredient7(), meal.getIngredient8(),
                    meal.getIngredient9(), meal.getIngredient10(), meal.getIngredient11(), meal.getIngredient12(),
                    meal.getIngredient13(), meal.getIngredient14(), meal.getIngredient15(), meal.getIngredient16(),
                    meal.getIngredient17(), meal.getIngredient18(), meal.getIngredient19(), meal.getIngredient20()
            };

            String[] measureGetters = {
                    meal.getMeasure1(), meal.getMeasure2(), meal.getMeasure3(), meal.getMeasure4(),
                    meal.getMeasure5(), meal.getMeasure6(), meal.getMeasure7(), meal.getMeasure8(),
                    meal.getMeasure9(), meal.getMeasure10(), meal.getMeasure11(), meal.getMeasure12(),
                    meal.getMeasure13(), meal.getMeasure14(), meal.getMeasure15(), meal.getMeasure16(),
                    meal.getMeasure17(), meal.getMeasure18(), meal.getMeasure19(), meal.getMeasure20()
            };

            for (int i = 0; i < ingredientGetters.length; i++) {
                String ingredient = ingredientGetters[i];
                if (ingredient != null && !ingredient.trim().isEmpty()) {
                    Map<String, String> item = new HashMap<>();
                    item.put("ingredient", ingredient.trim());
                    String measure = measureGetters[i];
                    item.put("measure", measure != null && !measure.trim().isEmpty() ? measure.trim() : "");
                    ingredients.add(item);
                }
            }
        } catch (Exception e) {
            log.error("Error extracting ingredients: {}", e.getMessage());
        }

        return MealDTO.builder()
                .id(meal.getIdMeal())
                .name(meal.getStrMeal())
                .category(meal.getStrCategory())
                .area(meal.getStrArea())
                .instructions(meal.getStrInstructions())
                .thumbnail(meal.getStrMealThumb())
                .youtubeUrl(meal.getStrYoutube())
                .tags(meal.getStrTags())
                .ingredients(ingredients)
                .build();
    }

}
