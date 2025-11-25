package com.themealdb.explorer.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.util.List;

@Data
public class CategoryResponse {
    @JsonProperty("categories")
    private List<Category> categories;
}

