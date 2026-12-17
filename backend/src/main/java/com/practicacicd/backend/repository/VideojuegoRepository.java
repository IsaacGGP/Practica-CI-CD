package com.practicacicd.backend.repository;

import com.practicacicd.backend.entity.Videojuego;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideojuegoRepository extends JpaRepository<Videojuego, Long> {
}
