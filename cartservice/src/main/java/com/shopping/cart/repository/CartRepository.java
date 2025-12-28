package com.shopping.cart.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.shopping.cart.model.CartItem;

@Repository
public interface CartRepository extends JpaRepository<CartItem, Long> {
	List<CartItem> findByUserIdAndSavedForLaterFalse(Long userId);

	// include rows where savedForLater is NULL (treat null as not saved for later)
	List<CartItem> findByUserIdAndSavedForLaterFalseOrSavedForLaterIsNull(Long userId);

	// Explicit JPQL to avoid derived query parsing ambiguity and ensure NULLs are
	// included
	@Query("SELECT c FROM CartItem c WHERE c.userId = :userId AND (c.savedForLater = false OR c.savedForLater IS NULL)")
	List<CartItem> findActiveByUserId(@Param("userId") Long userId);

	@Query("SELECT c FROM CartItem c WHERE c.userId = :userId AND c.productId = :productId AND (c.savedForLater = false OR c.savedForLater IS NULL)")
	CartItem findActiveItem(@Param("userId") Long userId, @Param("productId") Long productId);
}