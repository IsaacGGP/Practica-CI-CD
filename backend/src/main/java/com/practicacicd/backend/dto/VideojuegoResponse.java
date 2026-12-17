package com.practicacicd.backend.dto;

import com.practicacicd.backend.entity.Videojuego;

import java.math.BigDecimal;
import java.time.LocalDate;

public record VideojuegoResponse(
        Long id,
        String titulo,
        String desarrolladora,
        String plataforma,
        String genero,
        BigDecimal precio,
        Integer stock,
        LocalDate fechaLanzamiento
) {
    public static VideojuegoResponse fromEntity(Videojuego videojuego) {
        return new VideojuegoResponse(
                videojuego.getId(),
                videojuego.getTitulo(),
                videojuego.getDesarrolladora(),
                videojuego.getPlataforma(),
                videojuego.getGenero(),
                videojuego.getPrecio(),
                videojuego.getStock(),
                videojuego.getFechaLanzamiento()
        );
    }
}
