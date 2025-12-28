package com.onlineshopping.product.mapper;

import com.onlineshopping.product.dto.ProductResponse;
import com.onlineshopping.product.entity.Product;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public ProductResponse toProductResponse(Product product) {
        if (product == null) {
            return null;
        }

        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setImageUrl(product.getImageUrl());
        response.setPrice(product.getPrice());
        response.setDescription(product.getDescription());
        response.setCategory(product.getCategory());
        response.setSubCategory(product.getSubCategory());
        response.setBrand(product.getBrand());
        response.setStockQuantity(product.getStockQuantity());
        response.setReviews(product.getReviews());

        return response;
    }
}
