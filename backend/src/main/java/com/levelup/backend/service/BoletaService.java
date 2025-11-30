package com.levelup.backend.service;

import com.levelup.backend.dto.BoletaRequest;
import com.levelup.backend.model.*;
import com.levelup.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class BoletaService {

    @Autowired
    private BoletaRepository boletaRepository;
    @Autowired
    private DetalleBoletaRepository detalleBoletaRepository;
    @Autowired
    private ProductoRepository productoRepository;
    @Autowired
    private UsuarioRepository usuarioRepository;

    @Transactional
    public Boleta generarVenta(BoletaRequest request) {
        Usuario usuario = usuarioRepository.findById(request.getUsuarioId())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Boleta boleta = new Boleta();
        boleta.setUsuario(usuario);
        boleta.setFecha(LocalDateTime.now());

        List<DetalleBoleta> detalles = new ArrayList<>();
        int totalBoleta = 0;

        for (BoletaRequest.ProductoDetalle item : request.getProductos()) {
            Producto producto = productoRepository.findById(item.getProductoId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            // Descontar stock (Opcional, pero recomendado)
            if (producto.getStock() < item.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para: " + producto.getNombre());
            }
            producto.setStock(producto.getStock() - item.getCantidad());
            productoRepository.save(producto);

            // Calcular Precio
            int precioUnitario = producto.getPrecio();
            
            // 🔥 APLICAR DESCUENTO DUOC (30%)
            if (usuario.isEsDuoc()) {
                precioUnitario = (int) (precioUnitario * 0.7); 
            }

            int subtotal = precioUnitario * item.getCantidad();
            totalBoleta += subtotal;

            // Crear Detalle
            DetalleBoleta detalle = new DetalleBoleta();
            detalle.setBoleta(boleta);
            detalle.setProducto(producto);
            detalle.setCantidad(item.getCantidad());
            detalle.setPrecioUnitario(precioUnitario); // Precio final cobrado

            detalles.add(detalle);
        }

        boleta.setTotal(totalBoleta);
        boleta.setDetalles(detalles);

        return boletaRepository.save(boleta);
    }
    
    public List<Boleta> obtenerBoletasPorUsuario(Long usuarioId) {
        return boletaRepository.findByUsuarioId(usuarioId);
    }
}