package com.levelup.backend.controller;

import com.levelup.backend.dto.BoletaRequest;
import com.levelup.backend.model.Boleta;
import com.levelup.backend.service.BoletaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/boletas")
public class BoletaController {

    @Autowired
    private BoletaService boletaService;

    // Generar una compra (Cualquiera autenticado)
    @PostMapping
    public ResponseEntity<?> crearBoleta(@RequestBody BoletaRequest request) {
        try {
            Boleta nuevaBoleta = boletaService.generarVenta(request);
            return ResponseEntity.ok(nuevaBoleta);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Ver historial de compras (Por usuario)
    @GetMapping("/usuario/{usuarioId}")
    public List<Boleta> obtenerPorUsuario(@PathVariable Long usuarioId) {
        return boletaService.obtenerBoletasPorUsuario(usuarioId);
    }
}