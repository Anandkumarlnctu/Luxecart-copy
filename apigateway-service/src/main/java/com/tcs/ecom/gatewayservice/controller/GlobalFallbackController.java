package com.tcs.ecom.gatewayservice.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class GlobalFallbackController {

	@RequestMapping("/userfallback")
	public ResponseEntity<String> userFallback() {
		return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("User Service is unavailable");
	}

	@RequestMapping("/productfallback")
	public ResponseEntity<String> productFallback() {
		return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("Product Service is unavailable");
	}

	@RequestMapping("/cartfallback")
	public ResponseEntity<String> cartFallback() {
		return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("Cart Service is unavailable");
	}

	@RequestMapping("/orderfallback")
	public ResponseEntity<String> orderFallback() {
		return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("Order Service is unavailable");
	}

	@RequestMapping("/paymentfallback")
	public ResponseEntity<String> paymentFallback() {
		return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("Payment Service is unavailable");
	}
}
