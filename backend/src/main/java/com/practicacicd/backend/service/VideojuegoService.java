package com.practicacicd.backend.service;

import com.practicacicd.backend.dto.VideojuegoRequest;
import com.practicacicd.backend.dto.VideojuegoResponse;
import com.practicacicd.backend.entity.Videojuego;
import com.practicacicd.backend.exception.RecursoNoEncontradoException;
import com.practicacicd.backend.repository.VideojuegoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class VideojuegoService {

    private final VideojuegoRepository repository;

    public VideojuegoService(VideojuegoRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<VideojuegoResponse> listar() {
        return repository.findAll().stream()
                .map(VideojuegoResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public VideojuegoResponse obtenerPorId(Long id) {
        return VideojuegoResponse.fromEntity(buscarEntidad(id));
    }

    @Transactional
    public VideojuegoResponse crear(VideojuegoRequest request) {
        Videojuego videojuego = new Videojuego(
                request.titulo(),
                request.desarrolladora(),
                request.plataforma(),
                request.genero(),
                request.precio(),
                request.stock(),
                request.fechaLanzamiento()
        );
        return VideojuegoResponse.fromEntity(repository.save(videojuego));
    }

    @Transactional
    public VideojuegoResponse actualizar(Long id, VideojuegoRequest request) {
        Videojuego videojuego = buscarEntidad(id);
        videojuego.setTitulo(request.titulo());
        videojuego.setDesarrolladora(request.desarrolladora());
        videojuego.setPlataforma(request.plataforma());
        videojuego.setGenero(request.genero());
        videojuego.setPrecio(request.precio());
        videojuego.setStock(request.stock());
        videojuego.setFechaLanzamiento(request.fechaLanzamiento());
        return VideojuegoResponse.fromEntity(repository.save(videojuego));
    }

    @Transactional
    public void eliminar(Long id) {
        Videojuego videojuego = buscarEntidad(id);
        repository.delete(videojuego);
    }

    private Videojuego buscarEntidad(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "No se encontro el videojuego con id " + id));
    }
}
