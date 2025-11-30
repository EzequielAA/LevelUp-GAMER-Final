package com.levelup.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore; // 👈 IMPORTACIÓN CLAVE

@Data
@Entity
@Table(name = "detalle_boletas")
public class DetalleBoleta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer cantidad;
    private Integer precioUnitario; 

    @ManyToOne
    @JoinColumn(name = "boleta_id")
    @JsonIgnore  // 👈 ESTO ROMPE EL BUCLE INFINITO
    private Boleta boleta;

    @ManyToOne
    @JoinColumn(name = "producto_id")
    private Producto producto;
}