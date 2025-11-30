package com.levelup.backend.controller;

import com.levelup.backend.model.Producto;
import com.levelup.backend.service.ProductoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
@Tag(name = "Productos", description = "Operaciones para gestionar el inventario")
public class ProductoController {

    @Autowired
    private ProductoService productoService;

    @GetMapping
    @Operation(summary = "Listar productos", description = "Obtiene el catálogo completo. Público para todos.")
    public List<Producto> listar() {
        return productoService.listarTodos();
    }

    // 🔥 NUEVO: Obtener por ID
    @GetMapping("/{id}")
    @Operation(summary = "Obtener producto", description = "Busca un producto específico por su ID.")
    public Producto obtener(@PathVariable Long id) {
        return productoService.obtenerPorId(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Crear producto", description = "Agrega un nuevo producto al inventario. Solo para ADMIN.")
    public Producto crear(@RequestBody Producto producto) {
        return productoService.guardar(producto);
    }

    // 🔥 NUEVO: Editar producto
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Actualizar producto", description = "Modifica un producto existente. Solo para ADMIN.")
    public Producto editar(@PathVariable Long id, @RequestBody Producto producto) {
        return productoService.actualizar(id, producto);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Eliminar producto", description = "Borra un producto por su ID. Solo para ADMIN.")
    public void eliminar(@PathVariable Long id) {
        productoService.eliminar(id);
    }
}