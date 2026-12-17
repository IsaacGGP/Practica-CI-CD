package com.practicacicd.backend.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public record VideojuegoRequest(
        @NotBlank(message = "El titulo es obligatorio")
        @Size(max = 150, message = "El titulo no puede superar los 150 caracteres")
        String titulo,

        @NotBlank(message = "La desarrolladora es obligatoria")
        @Size(max = 150, message = "La desarrolladora no puede superar los 150 caracteres")
        String desarrolladora,

        @NotBlank(message = "La plataforma es obligatoria")
        @Size(max = 100, message = "La plataforma no puede superar los 100 caracteres")
        String plataforma,

        @NotBlank(message = "El genero es obligatorio")
        @Size(max = 100, message = "El genero no puede superar los 100 caracteres")
        String genero,

        @NotNull(message = "El precio es obligatorio")
        @DecimalMin(value = "0.00", message = "El precio no puede ser negativo")
        BigDecimal precio,

        @NotNull(message = "El stock es obligatorio")
        @Min(value = 0, message = "El stock no puede ser negativo")
        Integer stock,

        @NotNull(message = "La fecha de lanzamiento es obligatoria")
        @PastOrPresent(message = "La fecha de lanzamiento no puede ser futura")
        LocalDate fechaLanzamiento
) {
}
