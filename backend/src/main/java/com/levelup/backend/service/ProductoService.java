package com.levelup.backend.service;

import com.levelup.backend.model.Producto;
import com.levelup.backend.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductoService {

    @Autowired
    private ProductoRepository productoRepository;

    public List<Producto> listarTodos() {
        return productoRepository.findAll();
    }

    public Producto guardar(Producto producto) {
        return productoRepository.save(producto);
    }

    public void eliminar(Long id) {
        productoRepository.deleteById(id);
    }
    
    // Método actualizado: Lanza error si no existe (vital para editar)
    public Producto obtenerPorId(Long id) {
        return productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    // Nuevo método para actualizar productos existentes
    public Producto actualizar(Long id, Producto nuevosDatos) {
        Producto producto = obtenerPorId(id);
        
        producto.setNombre(nuevosDatos.getNombre());
        producto.setDescripcion(nuevosDatos.getDescripcion());
        producto.setPrecio(nuevosDatos.getPrecio());
        producto.setStock(nuevosDatos.getStock());
        producto.setImagenUrl(nuevosDatos.getImagenUrl());
        
        // Actualizar categoría si viene en los datos
        if(nuevosDatos.getCategoria() != null) {
            producto.setCategoria(nuevosDatos.getCategoria());
        }

        return productoRepository.save(producto);
    }
}