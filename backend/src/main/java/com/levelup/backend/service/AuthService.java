package com.levelup.backend.service;

import com.levelup.backend.dto.*;
import com.levelup.backend.model.*;
import com.levelup.backend.repository.UsuarioRepository;
import com.levelup.backend.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    public String register(RegisterRequest request) {
        String emailLimpio = request.getEmail().trim();

        if (usuarioRepository.existsByEmail(emailLimpio)) {
            throw new RuntimeException("El correo ya está registrado");
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre());
        usuario.setEmail(emailLimpio);
        usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        usuario.setRole(Role.CLIENTE);

        if (emailLimpio.toLowerCase().endsWith("@duocuc.cl")) {
            usuario.setEsDuoc(true);
        } else {
            usuario.setEsDuoc(false);
        }

        usuarioRepository.save(usuario);
        return "Usuario registrado con éxito";
    }

    // Método LOGIN existente
    public AuthResponse login(String email, String password) {
        // 1. Limpieza
        String emailLimpio = email.trim(); 

        // 2. Búsqueda
        Usuario usuario = usuarioRepository.findByEmail(emailLimpio)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        // 3. Comparación
        if (!passwordEncoder.matches(password, usuario.getPassword())) {
            throw new RuntimeException("Contraseña incorrecta");
        }

        // 4. Generación de Token y retorno
        String token = jwtTokenProvider.generateToken(usuario.getEmail(), usuario.getRole().name());
        return new AuthResponse(token, usuario.getRole().name(), usuario.getId());
    }

    // 🔥 NUEVOS MÉTODOS PARA PERFIL 🔥

    // 1. Obtener usuario por ID
    public Usuario obtenerPorId(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }

    // 2. Actualizar datos
    public Usuario actualizarPerfil(Long id, Usuario datosNuevos) {
        Usuario usuario = obtenerPorId(id);
        
        usuario.setNombre(datosNuevos.getNombre());
        usuario.setEmail(datosNuevos.getEmail());
        
        // Solo actualizamos password si el usuario escribió algo nuevo
        if (datosNuevos.getPassword() != null && !datosNuevos.getPassword().isEmpty()) {
            usuario.setPassword(passwordEncoder.encode(datosNuevos.getPassword()));
        }
        
        return usuarioRepository.save(usuario);
    }
}