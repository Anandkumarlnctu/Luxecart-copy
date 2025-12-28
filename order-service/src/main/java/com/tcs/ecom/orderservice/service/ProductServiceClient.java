package com.tcs.ecom.orderservice.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.tcs.ecom.orderservice.dto.ProductResponse;

@Service
public class ProductServiceClient {

	private final RestTemplate restTemplate;

	public ProductServiceClient(RestTemplate restTemplate) {
		this.restTemplate = restTemplate;
	}

	public double getPrice(Long productId) {
	    String url = "http://product-service/api/products/{id}";
	    ProductResponse product = restTemplate.getForObject(url, ProductResponse.class, productId);
	    if (product == null) {
	        throw new RuntimeException("Product not found");
	    }
	    return product.getPrice(); // get price from the response
	}


	public boolean isAvailable(Long productId, int quantity) {
	    String url = "http://product-service/api/products/{id}";
	    ProductResponse product = restTemplate.getForObject(url, ProductResponse.class, productId);
	    if (product == null) return false;
	    return product.getStock() >= quantity; // check availability locally
	}

}