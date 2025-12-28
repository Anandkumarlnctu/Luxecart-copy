package com.shopping.cart.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.shopping.cart.model.CartItem;
import com.shopping.cart.service.CartService;

import jakarta.persistence.EntityNotFoundException;

@RestController
@RequestMapping("/cart")
@CrossOrigin(origins = "http://localhost:4200")
public class CartController {

	@Autowired
	private CartService service;

	@GetMapping("/{userId}")
	public ResponseEntity<List<CartItem>> getActiveCart(@PathVariable Long userId) {
		return ResponseEntity.ok(service.getActiveCart(userId));
	}

	@PostMapping("/add")
	public ResponseEntity<CartItem> addItem(@RequestBody CartItem item) {
		return ResponseEntity.ok(service.addItem(item));
	}

	@PutMapping("/items/{id}")
	public ResponseEntity<CartItem> updateItem(@PathVariable("id") Long id, @RequestBody CartItem changes) {
		try {
			CartItem updated = service.updateItem(id, changes);
			return ResponseEntity.ok(updated);
		} catch (EntityNotFoundException ex) {
			return ResponseEntity.notFound().build();
		}
	}

	@PutMapping("/items")
	public ResponseEntity<List<CartItem>> updateItems(@RequestBody List<CartItem> items) {
		return ResponseEntity.ok(service.updateItems(items));
	}

	@DeleteMapping("/{userId}")
	public ResponseEntity<Void> clearCart(@PathVariable Long userId) {
		service.clearCart(userId);
		return ResponseEntity.noContent().build();
	}

	@DeleteMapping("/items/{itemId}")
	public ResponseEntity<Void> deleteItem(@PathVariable Long itemId) {
		service.deleteItem(itemId);
		return ResponseEntity.noContent().build();
	}
}