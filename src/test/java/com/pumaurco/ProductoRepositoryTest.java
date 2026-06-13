package com.pumaurco;

import com.pumaurco.model.entity.Producto;
import com.pumaurco.repository.ProductoRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
public class ProductoRepositoryTest {

	@Autowired
	private ProductoRepository productoRepository;

	@Test
	public void testGuardarYBuscarProducto() {
		// Arrange (Preparar los datos de prueba)
		Producto nuevoProducto = new Producto();
		nuevoProducto.setNombre("Camiseta Puma TDD");
		nuevoProducto.setPrecio(new BigDecimal("50.00"));
		nuevoProducto.setStock(10);

		// Act (Ejecutar la acción en la Base de Datos H2)
		Producto productoGuardado = productoRepository.save(nuevoProducto);
		Producto productoEncontrado = productoRepository.findById(productoGuardado.getId()).orElse(null);

		// Assert (Verificar el resultado)
		assertThat(productoEncontrado).isNotNull();
		assertThat(productoEncontrado.getNombre()).isEqualTo("Camiseta Puma TDD");
	}
}