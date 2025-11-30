package com.levelup.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class BoletaRequest {
    private Long usuarioId; // Quién compra
    private List<ProductoDetalle> productos; // Qué compra

    @Data
    public static class ProductoDetalle {
        private Long productoId;
        private Integer cantidad;
    }
}
