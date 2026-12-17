package com.practicacicd.backend.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.practicacicd.backend.repository.VideojuegoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class VideojuegoControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private VideojuegoRepository repository;

    @BeforeEach
    void cleanDatabase() {
        repository.deleteAll();
    }

    private Map<String, Object> validRequest() {
        return Map.of(
                "titulo", "The Legend of Zelda: Tears of the Kingdom",
                "desarrolladora", "Nintendo",
                "plataforma", "Nintendo Switch",
                "genero", "Aventura",
                "precio", 69.99,
                "stock", 10,
                "fechaLanzamiento", "2023-05-12"
        );
    }

    @Test
    void createsAndListsVideojuegos() throws Exception {
        mockMvc.perform(post("/api/videojuegos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest())))
                .andExpect(status().isCreated())
                .andExpect(header().exists("Location"))
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.titulo").value("The Legend of Zelda: Tears of the Kingdom"))
                .andExpect(jsonPath("$.desarrolladora").value("Nintendo"));

        mockMvc.perform(get("/api/videojuegos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void getsUpdatesAndDeletesVideojuego() throws Exception {
        String createdJson = mockMvc.perform(post("/api/videojuegos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest())))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        long id = objectMapper.readTree(createdJson).get("id").asLong();

        mockMvc.perform(get("/api/videojuegos/{id}", id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.precio").value(69.99));

        Map<String, Object> updated = Map.of(
                "titulo", "The Legend of Zelda: Tears of the Kingdom",
                "desarrolladora", "Nintendo",
                "plataforma", "Nintendo Switch",
                "genero", "Aventura",
                "precio", 59.99,
                "stock", 5,
                "fechaLanzamiento", "2023-05-12"
        );
        mockMvc.perform(put("/api/videojuegos/{id}", id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.precio").value(59.99))
                .andExpect(jsonPath("$.stock").value(5));

        mockMvc.perform(delete("/api/videojuegos/{id}", id))
                .andExpect(status().isNoContent());

        assertThat(repository.existsById(id)).isFalse();
    }

    @Test
    void returnsNotFoundWhenVideojuegoDoesNotExist() throws Exception {
        mockMvc.perform(get("/api/videojuegos/{id}", 999))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("No se encontro el videojuego con id 999"));

        mockMvc.perform(delete("/api/videojuegos/{id}", 999))
                .andExpect(status().isNotFound());
    }

    @Test
    void returnsBadRequestWithFieldErrorsWhenValidationFails() throws Exception {
        Map<String, Object> invalid = Map.of(
                "titulo", "",
                "desarrolladora", "Nintendo",
                "plataforma", "Nintendo Switch",
                "genero", "Aventura",
                "precio", -1,
                "stock", -5,
                "fechaLanzamiento", "2099-01-01"
        );

        mockMvc.perform(post("/api/videojuegos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.fieldErrors.titulo").exists())
                .andExpect(jsonPath("$.fieldErrors.precio").exists())
                .andExpect(jsonPath("$.fieldErrors.stock").exists())
                .andExpect(jsonPath("$.fieldErrors.fechaLanzamiento").exists());
    }

    @Test
    void returnsBadRequestWhenBodyIsMalformed() throws Exception {
        mockMvc.perform(post("/api/videojuegos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{invalid-json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }
}
