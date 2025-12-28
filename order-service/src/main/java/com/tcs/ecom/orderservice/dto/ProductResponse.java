package com.tcs.ecom.orderservice.dto;

public class ProductResponse {
	private Long id;
	private double price;
	private int stock;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public double getPrice() {
		return price;
	}

	public void setPrice(double price) {
		this.price = price;
	}

	public int getStock() {
		return stock;
	}

	public void setStock(int stock) {
		this.stock = stock;
	}

	public ProductResponse(Long id, double price, int stock) {
		super();
		this.id = id;
		this.price = price;
		this.stock = stock;
	}

	public ProductResponse() {
		super();
	}

}
