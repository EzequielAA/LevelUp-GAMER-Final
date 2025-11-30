package com.levelup.backend.config;

import com.levelup.backend.model.Role;
import com.levelup.backend.model.Usuario;
import com.levelup.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner initAdmin() {
        return args -> {
            String adminEmail = "admin@levelup.cl";
            if (!usuarioRepository.existsByEmail(adminEmail)) {
                Usuario admin = new Usuario();
                admin.setNombre("Administrador Vendedor");
                admin.setEmail(adminEmail);
                admin.setPassword(passwordEncoder.encode("admin123")); // Password del Admin
                admin.setRole(Role.ADMIN);
                admin.setEsDuoc(false); // Admin no compra, no necesita descuento
                
                usuarioRepository.save(admin);
                System.out.println("🚀 ADMIN CREADO: " + adminEmail);
            }
        };
    }
}