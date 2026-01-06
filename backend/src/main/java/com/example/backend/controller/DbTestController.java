package com.example.backend.controller;
import org.springframework.r2dbc.core.DatabaseClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

@RestController
public class DbTestController {

    private final DatabaseClient databaseClient;

    public DbTestController(DatabaseClient databaseClient) {
        this.databaseClient = databaseClient;
    }

    @GetMapping("/db/test")
    public Mono<String> testDbConnection() {
        return databaseClient
                .sql("SELECT 1")
                .fetch()
                .first()
                .map(row -> "✅ Connexion PostgreSQL OK")
                .onErrorReturn("❌ Erreur de connexion PostgreSQL");
    }
}

