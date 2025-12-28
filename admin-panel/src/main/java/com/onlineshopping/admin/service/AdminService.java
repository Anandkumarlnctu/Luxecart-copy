package com.onlineshopping.admin.service;

import com.onlineshopping.admin.entity.Product;
import com.onlineshopping.admin.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class AdminService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CloudinaryService cloudinaryService;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public void saveProduct(Product product, MultipartFile imageFile) throws IOException {
        // 1. Save product first to generate ID
        Product savedProduct = productRepository.save(product);

        // 2. Upload image if present
        if (imageFile != null && !imageFile.isEmpty()) {
            String imageUrl = cloudinaryService.uploadImage(imageFile, savedProduct.getId());
            savedProduct.setImageUrl(imageUrl);
            productRepository.save(savedProduct); // Update with URL
        }
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}
