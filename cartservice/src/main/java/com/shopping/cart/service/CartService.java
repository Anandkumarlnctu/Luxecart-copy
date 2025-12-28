package com.shopping.cart.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.shopping.cart.model.CartItem;
import com.shopping.cart.repository.CartRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class CartService {

    @Autowired
    private CartRepository repo;

    // Return active cart items using explicit JPQL repository method
    public List<CartItem> getActiveCart(Long userId) {
        return repo.findActiveByUserId(userId);
    }

    public CartItem addItem(CartItem item) {
        CartItem existing = repo.findActiveItem(item.getUserId(), item.getProductId());
        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + item.getQuantity());
            return repo.save(existing);
        }
        return repo.save(item);
    }

    public void clearCart(Long userId) {
        repo.deleteAll(getActiveCart(userId));
    }

    public void deleteItem(Long itemId) {
        repo.deleteById(itemId);
    }

    // Update a single cart item by id. Only non-null fields from 'changes' are
    // applied.
    public CartItem updateItem(Long itemId, CartItem changes) {
        Optional<CartItem> opt = repo.findById(itemId);
        CartItem existing = opt.orElseThrow(() -> new EntityNotFoundException("CartItem not found: " + itemId));

        if (changes.getQuantity() != null) {
            existing.setQuantity(changes.getQuantity());
        }
        if (changes.getSavedForLater() != null) {
            existing.setSavedForLater(changes.getSavedForLater());
        }
        // apply other mutable fields the same way if present (price, attributes, etc.)
        return repo.save(existing);
    }

    // Batch update: updates each item present in the list by id, returns saved
    // items.
    public List<CartItem> updateItems(List<CartItem> items) {
        List<CartItem> updated = items.stream().map(item -> updateItem(item.getId(), item))
                .collect(Collectors.toList());
        // updateItem already saves each item, so just return the list
        return updated;
    }
}