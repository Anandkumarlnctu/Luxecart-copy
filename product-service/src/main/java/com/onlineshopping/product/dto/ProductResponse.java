package com.onlineshopping.product.dto;

import com.onlineshopping.product.entity.Category;
import com.onlineshopping.product.entity.Review;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class ProductResponse {
    private Long id;
    private String name;
    private BigDecimal price;
    private String description;
    private Category category;
    private String subCategory;
    private String brand;
    private String imageUrl;
    private Integer stockQuantity;
    private List<Review> reviews; // For simplicity, we keep using Review entity, could be ReviewDTO later
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public BigDecimal getPrice() {
		return price;
	}
	public void setPrice(BigDecimal price) {
		this.price = price;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public Category getCategory() {
		return category;
	}
	public void setCategory(Category category) {
		this.category = category;
	}
	public String getSubCategory() {
		return subCategory;
	}
	public void setSubCategory(String subCategory) {
		this.subCategory = subCategory;
	}
	public String getBrand() {
		return brand;
	}
	public void setBrand(String brand) {
		this.brand = brand;
	}
	public String getImageUrl() {
		return imageUrl;
	}
	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}
	public Integer getStockQuantity() {
		return stockQuantity;
	}
	public void setStockQuantity(Integer stockQuantity) {
		this.stockQuantity = stockQuantity;
	}
	public List<Review> getReviews() {
		return reviews;
	}
	public void setReviews(List<Review> reviews) {
		this.reviews = reviews;
	}
	public ProductResponse(Long id, String name, BigDecimal price, String description, Category category,
			String subCategory, String brand, String imageUrl, Integer stockQuantity, List<Review> reviews) {
		super();
		this.id = id;
		this.name = name;
		this.price = price;
		this.description = description;
		this.category = category;
		this.subCategory = subCategory;
		this.brand = brand;
		this.imageUrl = imageUrl;
		this.stockQuantity = stockQuantity;
		this.reviews = reviews;
	}
	public ProductResponse() {
		super();
	}
    
    
}
