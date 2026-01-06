package com.example.backend.controller;
import com.example.backend.repository.MeteoRepository;
import com.example.backend.model.Meteo;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
public class TestController {

    private final MeteoRepository repo;
    public TestController(MeteoRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/test-db")
    public Flux<Meteo> testDB() {
        return repo.findAll();
    }

    @GetMapping("/add-test-data")
    public Mono<Meteo> addTestData() {
        Meteo meteo = new Meteo();
        meteo.setVille("TestVille");
        meteo.setTemperature(25.5);
        return repo.save(meteo);
    }
}
