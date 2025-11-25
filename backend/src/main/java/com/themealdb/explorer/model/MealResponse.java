package com.themealdb.explorer.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.util.List;

@Data
public class MealResponse {
    @JsonProperty("meals")
    private List<Meal> meals;
}

