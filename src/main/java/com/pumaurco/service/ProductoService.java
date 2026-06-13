package com.pumaurco.service;

import com.google.common.base.Joiner;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
@Slf4j
public class ProductoService {

    public String obtenerResumen() {
        log.info("Generando resumen de productos...");
        List<String> productos = Arrays.asList("Camiseta", "Pantalón", "Zapatos");
        return Joiner.on(", ").join(productos);
    }
}
