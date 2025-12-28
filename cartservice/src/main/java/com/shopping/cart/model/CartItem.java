package com.shopping.cart.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter

public class CartItem {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Long productId;
    // use wrapper types so we can detect "not provided" values during updates
    private Integer quantity;
    private double price;
    private double discount;
    private Boolean savedForLater;
    

    public CartItem() {
		super();
	}


	public CartItem(Long id, Long userId, Long productId, Integer quantity, double price, double discount,
			Boolean savedForLater) {
		super();
		this.id = id;
		this.userId = userId;
		this.productId = productId;
		this.quantity = quantity;
		this.price = price;
		this.discount = discount;
		this.savedForLater = savedForLater;
	}


	public Long getId() {
		return id;
	}


	public void setId(Long id) {
		this.id = id;
	}


	public Long getUserId() {
		return userId;
	}


	public void setUserId(Long userId) {
		this.userId = userId;
	}


	public Long getProductId() {
		return productId;
	}


	public void setProductId(Long productId) {
		this.productId = productId;
	}


	public Integer getQuantity() {
		return quantity;
	}


	public void setQuantity(Integer quantity) {
		this.quantity = quantity;
	}


	public double getPrice() {
		return price;
	}


	public void setPrice(double price) {
		this.price = price;
	}


	public double getDiscount() {
		return discount;
	}


	public void setDiscount(double discount) {
		this.discount = discount;
	}


	public Boolean getSavedForLater() {
		return savedForLater;
	}


	public void setSavedForLater(Boolean savedForLater) {
		this.savedForLater = savedForLater;
	}


	public double finalPrice() {
        int q = (quantity == null) ? 0 : quantity;
        return (price * q) - (discount / 100) * price * q;
    }
}