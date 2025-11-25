package com.themealdb.explorer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class TheMealDbExplorerApplication {
    public static void main(String[] args) {
        SpringApplication.run(TheMealDbExplorerApplication.class, args);
    }
}

