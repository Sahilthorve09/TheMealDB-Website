package com.themealdb.explorer.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import lombok.Data;

@Data
@Configuration
public class TheMealDbConfig {
    
    @Value("${themealdb.api.base-url}")
    private String baseUrl;
    
    @Value("${themealdb.api.test-key}")
    private String apiKey;
    
    public String getApiUrl() {
        return baseUrl.replace("/1", "/" + apiKey);
    }
}

