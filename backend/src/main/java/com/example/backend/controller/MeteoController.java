package com.example.backend.controller;

import com.example.backend.model.Meteo;
import com.example.backend.repository.MeteoRepository;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/meteo")
@CrossOrigin(origins = "http://localhost:5173")
public class MeteoController {

    private final MeteoRepository repo;

    public MeteoController(MeteoRepository repo) {
        this.repo = repo;
    }

    // Liste complète
    @GetMapping
    public Flux<Meteo> getAll() {
        return repo.findAll();
    }

    // Ajouter
    @PostMapping
    public Mono<Meteo> create(@RequestBody Meteo meteo) {
        return repo.save(meteo);
    }

    // 🔍 Recherche par ville
    @GetMapping("/search")
    public Flux<Meteo> search(@RequestParam String ville) {
        return repo.findByVilleContainingIgnoreCase(ville);
    }
}
