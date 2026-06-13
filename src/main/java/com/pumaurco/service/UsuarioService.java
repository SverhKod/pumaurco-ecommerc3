package com.pumaurco.service;

import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    public boolean validarNombre(String nombre) {
        return !StringUtils.isBlank(nombre);
    }
}
