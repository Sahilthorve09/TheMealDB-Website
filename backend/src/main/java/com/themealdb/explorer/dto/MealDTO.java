package com.themealdb.explorer.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MealDTO {
    private String id;
    private String name;
    private String category;
    private String area;
    private String instructions;
    private String thumbnail;
    private String youtubeUrl;
    private String tags;
    private List<Map<String, String>> ingredients; // [{ingredient: "Tomato", measure: "2 cups"}]
}

