package com.example.backend.repository;

import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import com.example.backend.model.Meteo;
import reactor.core.publisher.Flux;

public interface MeteoRepository extends ReactiveCrudRepository<Meteo, Integer> {

    // Recherche réactive : ville contenant une chaîne (insensible à la casse)
    Flux<Meteo> findByVilleContainingIgnoreCase(String ville);
}
