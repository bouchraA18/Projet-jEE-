package com.example.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;
import lombok.Data;

@Data
@Table("meteo")
public class Meteo {

    @Id
    private Integer id;

    private String ville;

    private Double temperature;
}
